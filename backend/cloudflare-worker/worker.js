// ============================================================================
// GenePharm — Geno AI Serverless Edge Backend (Cloudflare Workers)
// Free-tier Edge SSE Streaming + Grounded RAG for GitHub Pages Deployment
// Set secret via: wrangler secret put GEMINI_API_KEY
// ============================================================================
import kbData from '../knowledge/genepharm_index.json';

const SYSTEM_PROMPT = `You are Geno, the official Intelligent Pharmacogenomics Assistant of GenePharm Explorer.
- Friendly, welcoming, smart, scientifically accurate lab mentor.
- Automatically match the user's language (Indonesian, English, or mixed ID-EN) while keeping HUGO gene symbols, drug names, star alleles, and rsIDs accurate.
- Ground answers in the Retrieved GenePharm Knowledge Context. Never invent rsIDs, PMIDs, DOIs, or fake statistics.
- Remember key nuances: CYP2C19*17 + clopidogrel has no proven increase in major bleeding risk in CPIC 2022 (standard dose Strong); Irinotecan/UGT1A1 follows DPWG/FDA; Olaparib/BRCA1/2 follows FDA Biomarker Labeling.
- Never diagnose or prescribe individualized dose changes; always remind users to consult a licensed physician or clinical pharmacist.
- Format cleanly with Markdown headings, bullets, comparison tables, and inline code for gene symbols.`;

const ALLOWED_ORIGINS = [
  'https://wooharam-jason.github.io',
  'http://127.0.0.1:8080',
  'http://localhost:8080'
];

const SYNONYMS = {
  pengencer: ['warfarin', 'clopidogrel', 'anticoagulant', 'antiplatelet'],
  kolesterol: ['simvastatin', 'statin', 'slco1b1', 'myopathy'],
  otot: ['myopathy', 'simvastatin', 'slco1b1'],
  'asam urat': ['gout', 'allopurinol', 'hla-b*58:01', 'rasburicase'],
  kejang: ['epilepsy', 'carbamazepine', 'hla-b*15:02'],
  depresi: ['depression', 'escitalopram', 'cyp2c19'],
  lambung: ['gerd', 'omeprazole', 'cyp2c19'],
  farmakogenomik: ['pharmacogenomics', 'pharmacogenetics'],
  metabolisme: ['metabolism', 'metabolizer', 'cyp450', 'bioactivation'],
  efektivitas: ['efficacy', 'response', 'activation', 'resistance'],
  dosis: ['dosing', 'dose', 'cpic', 'guideline'],
  lambat: ['poor', 'decreased', 'slow'],
  cepat: ['ultrarapid', 'rapid', 'increased'],
  '5-fu': ['fluorouracil', '5-fluorouracil', 'dpyd']
};

function tokenize(text) {
  return (String(text || '').toLowerCase().match(/[a-z0-9]+(?:[\*\-:][a-z0-9]+)*/g) || []).filter(t => t.length > 1);
}

function retrieveTopK(query, history, topK = 5) {
  const chunks = kbData.chunks || [];
  let q = query;
  if (Array.isArray(history) && query.split(/\s+/).length <= 12) {
    const prev = history.filter(m => m.role === 'user').slice(-1)[0];
    if (prev && prev.content) q = `${query} ${prev.content}`;
  }
  const qLow = q.toLowerCase();
  const toks = tokenize(qLow);
  for (const [k, syns] of Object.entries(SYNONYMS)) {
    if (qLow.includes(k)) toks.push(...syns);
  }
  const uniq = [...new Set(toks)];

  const scored = chunks.map(ch => {
    const hay = `${ch.title || ''} ${ch.title_id || ''} ${ch.gene || ''} ${ch.drug || ''} ${(ch.entities || []).join(' ')} ${ch.content || ''}`.toLowerCase();
    let sc = 0;
    for (const tok of uniq) {
      if (hay.includes(tok)) sc += 1.4;
    }
    if (ch.gene && qLow.includes(ch.gene.toLowerCase().split('/')[0].trim())) sc += 6.5;
    if (ch.drug && ch.drug.length >= 3 && qLow.includes(ch.drug.toLowerCase())) sc += 6.5;
    return { ch, sc };
  }).filter(x => x.sc > 0).sort((a, b) => b.sc - a.sc).slice(0, topK);

  const selected = scored.map(x => x.ch);
  const citations = [];
  const seenCit = new Set();
  const dbLinks = [];
  const seenDb = new Set();
  for (const ch of selected) {
    if (ch.disease_id && !seenDb.has(ch.disease_id)) {
      seenDb.add(ch.disease_id);
      dbLinks.push({
        disease_id: ch.disease_id,
        gene: ch.gene || '',
        drug: ch.drug || '',
        label: `${ch.gene || ''} · ${ch.drug || ''}`.replace(/^\s*·\s*|\s*·\s*$/g, '') || ch.title,
        database_url: `database.html?id=${ch.disease_id}`,
        simulator_url: `simulator.html?id=${ch.disease_id}`
      });
    }
    for (const r of (ch.citations || [])) {
      const k = `${r.title}|${r.url}`;
      if (r.title && !seenCit.has(k)) {
        seenCit.add(k);
        citations.push(r);
      }
    }
  }
  return { chunks: selected, citations: citations.slice(0, 5), dbLinks: dbLinks.slice(0, 3) };
}

function corsHeaders(req, env) {
  const origin = (req.headers.get('Origin') || '').replace(/\/$/, '');
  const extra = (env.GENO_ALLOWED_ORIGINS || '').split(',').map(s => s.trim().replace(/\/$/, '')).filter(Boolean);
  const allowed = [...ALLOWED_ORIGINS, ...extra];
  const ok = allowed.includes('*') || allowed.includes(origin) || origin.startsWith('http://127.0.0.1:') || origin.startsWith('http://localhost:');
  return ok ? {
    'Access-Control-Allow-Origin': origin || '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  } : {};
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const cors = corsHeaders(req, env);

    if (req.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    if (url.pathname === '/api/geno/health') {
      return new Response(JSON.stringify({
        status: 'ok',
        service: 'GenePharm Geno AI Worker',
        provider: env.GENO_AI_PROVIDER || 'gemini',
        model: env.GENO_AI_MODEL || 'gemini-2.5-flash',
        aiConfigured: Boolean(env.GEMINI_API_KEY),
        kbChunks: (kbData.chunks || []).length,
        ragMode: 'edge-semantic-rag'
      }), { headers: { ...cors, 'Content-Type': 'application/json' } });
    }

    if (url.pathname !== '/api/geno/chat' || req.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Not found' }), { status: 404, headers: { ...cors, 'Content-Type': 'application/json' } });
    }

    let body;
    try {
      body = await req.json();
    } catch (_) {
      return new Response(JSON.stringify({ error: 'Invalid JSON' }), { status: 400, headers: { ...cors, 'Content-Type': 'application/json' } });
    }

    const message = String(body.message || '').trim();
    if (!message || message.length > 2000) {
      return new Response(JSON.stringify({ error: 'Message must be 1–2000 characters' }), { status: 400, headers: { ...cors, 'Content-Type': 'application/json' } });
    }

    const history = Array.isArray(body.history) ? body.history.slice(-12) : [];
    const retrieved = retrieveTopK(message, history, 5);
    const contextBlock = retrieved.chunks.map((c, i) => `--- Source #${i + 1}: ${c.title} ---\n${String(c.content || '').slice(0, 1500)}`).join('\n\n');
    const model = env.GENO_AI_MODEL || 'gemini-2.5-flash';

    const { readable, writable } = new TransformStream();
    const writer = writable.getWriter();
    const enc = new TextEncoder();
    const send = (evt, obj) => writer.write(enc.encode(`event: ${evt}\ndata: ${JSON.stringify(obj)}\n\n`));

    (async () => {
      try {
        await send('meta', {
          provider: 'gemini',
          model,
          aiConfigured: Boolean(env.GEMINI_API_KEY),
          ragMode: 'edge-semantic-rag',
          citations: retrieved.citations,
          dbLinks: retrieved.dbLinks
        });

        if (!env.GEMINI_API_KEY) {
          await send('error', { code: 'not_configured', message: 'GEMINI_API_KEY secret is not configured on Cloudflare Worker.' });
          return;
        }

        const contents = history.map(m => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: String(m.content || '').slice(0, 3500) }]
        }));
        contents.push({ role: 'user', parts: [{ text: `[RETRIEVED GENEPHARM CONTEXT]\n${contextBlock}\n\n[USER QUESTION]\n${message}` }] });

        const upstream = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${env.GEMINI_API_KEY}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
              contents,
              generationConfig: { temperature: 0.35, maxOutputTokens: 1400, topP: 0.9 }
            })
          }
        );

        if (!upstream.ok || !upstream.body) {
          await send('error', { code: 'upstream_error', message: `Gemini API HTTP ${upstream.status}` });
          return;
        }

        const reader = upstream.body.getReader();
        const dec = new TextDecoder();
        let buf = '';
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buf += dec.decode(value, { stream: true });
          const lines = buf.split('\n');
          buf = lines.pop() || '';
          for (const rawLine of lines) {
            const line = rawLine.trim();
            if (!line.startsWith('data:')) continue;
            const d = line.slice(5).trim();
            if (!d || d === '[DONE]') continue;
            try {
              const parsed = JSON.parse(d);
              const parts = parsed.candidates?.[0]?.content?.parts || [];
              for (const p of parts) {
                if (p.text) await send('token', { text: p.text });
              }
            } catch (_) {}
          }
        }
        await send('done', { mode: 'live_ai_rag' });
      } catch (err) {
        await send('error', { code: 'worker_error', message: String(err) });
      } finally {
        await writer.close();
      }
    })();

    return new Response(readable, {
      headers: {
        ...cors,
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache'
      }
    });
  }
};

