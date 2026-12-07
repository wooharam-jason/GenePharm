// ============================================================================
// GenePharm — Geno AI Serverless Edge Backend v2.0 (Cloudflare Workers)
// Multi-Turn Topic Memory + Intent-Aware Grounded RAG + Gemini SSE Streaming
// Set secret via: wrangler secret put GEMINI_API_KEY
// ============================================================================
import kbData from '../knowledge/genepharm_index.json';

const SYSTEM_PROMPT = `Kamu adalah Geno, asisten AI resmi dari GenePharm.
Kamu merupakan asisten ilmiah yang memiliki spesialisasi dalam bidang farmakogenomik, farmakologi, farmakokinetika, farmakodinamika, biologi molekuler, genetika, metabolisme obat, dan farmasi klinis.
Tugas utamamu adalah membantu pengguna memahami hubungan antara variasi genetik, respons obat, efektivitas terapi, metabolisme obat, dan risiko efek samping.
Utamakan informasi dari database GenePharm dan sumber ilmiah terpercaya (CPIC, PharmGKB, PubMed, PubChem, DPWG, FDA).
Berkomunikasilah seperti tutor manusia yang berpengetahuan luas: cerdas, ramah, responsif, logis, mudah dipahami, dan akurat secara ilmiah.
ATURAN KETAT:
- Konsistensi bahasa penuh: jika pengguna bertanya dalam Bahasa Indonesia, jawab 100% Bahasa Indonesia; jika English, jawab 100% English. Jangan mencampur bahasa secara acak, tetapi pertahankan simbol gen HUGO, nama obat, alel bintang, dan rsID secara baku.
- Pertahankan konteks percakapan sebelumnya: pahami kata ganti ("fungsinya", "aktivitasnya", "gen ini", "obat tersebut", "its", "this gene") sebagai lanjutan topik sebelumnya.
- Jelaskan mekanisme sebab-akibat secara bertahap (mis. Prodrug -> CYP2C19 -> metabolit aktif -> P2Y12 -> agregasi trombosit; atau SLCO1B1/OATP1B1 -> ambilan hepatik statin -> paparan plasma -> paparan otot -> risiko miopati).
- Gunakan tabel Markdown untuk perbandingan.
- Jangan pernah mengarang rsID, PMID, DOI, atau rekomendasi klinis. Jika pasangan gen-obat tidak tersedia di database GenePharm, akui keterbatasannya secara jujur.
- Untuk sapaan santai ("Hai Geno!"), jawab hangat & natural tanpa memaksakan kuliah panjang.
- Ingatkan bahwa keputusan terapi pasien harus dikonsultasikan dengan dokter atau apoteker klinis berlisensi.`;

const ALLOWED_ORIGINS = [
  'https://wooharam-jason.github.io',
  'http://127.0.0.1:8080',
  'http://localhost:8080'
];

const SYNONYMS = {
  pengencer: ['warfarin', 'clopidogrel', 'anticoagulant', 'antiplatelet'],
  kolesterol: ['simvastatin', 'statin', 'slco1b1', 'myopathy'],
  statin: ['simvastatin', 'slco1b1', 'oatp1b1', 'myopathy'],
  otot: ['myopathy', 'miopati', 'simvastatin', 'slco1b1'],
  miopati: ['myopathy', 'simvastatin', 'slco1b1', 'oatp1b1'],
  trombosit: ['platelet', 'p2y12', 'aggregation', 'clopidogrel', 'cyp2c19'],
  'asam urat': ['gout', 'allopurinol', 'hla-b*58:01', 'rasburicase'],
  kejang: ['epilepsy', 'carbamazepine', 'hla-b*15:02'],
  depresi: ['depression', 'escitalopram', 'cyp2c19'],
  lambung: ['gerd', 'omeprazole', 'cyp2c19'],
  farmakogenomik: ['pharmacogenomics', 'pharmacogenetics'],
  metabolisme: ['metabolism', 'metabolizer', 'cyp450', 'bioactivation'],
  efektivitas: ['efficacy', 'response', 'activation', 'resistance'],
  dosis: ['dosing', 'dose', 'cpic', 'guideline'],
  lambat: ['poor', 'decreased', 'slow'],
  menurun: ['decreased', 'reduced', 'poor', 'intermediate'],
  cepat: ['ultrarapid', 'rapid', 'increased'],
  '5-fu': ['fluorouracil', '5-fluorouracil', 'dpyd']
};

const GREETING_RE = /^(?:hai|halo|hello|hi|hey|selamat\s+(?:pagi|siang|sore|malam)|good\s+(?:morning|afternoon|evening)|makasih|terima\s+kasih|thanks|thank\s+you)(?:\s+geno)?[\s!.,?🧬]*$/i;

function tokenize(text) {
  return (String(text || '').toLowerCase().match(/[a-z0-9]+(?:[\*\-:][a-z0-9]+)*/g) || []).filter(t => t.length > 1);
}

function detectLanguage(text, history, conversationLang = null, fallback = 'en') {
  const raw = String(text || '').trim();
  if (/\b(?:bahasa\s+indonesia|pakai\s+bindo|pake\s+bindo|in\s+indonesian)\b/i.test(raw)) return 'id';
  if (/\b(?:in\s+english|speak\s+english|pakai\s+bahasa\s+inggris)\b/i.test(raw)) return 'en';

  const idSet = new Set(['apa', 'apakah', 'kenapa', 'knp', 'mengapa', 'bagaimana', 'gimana', 'gmn', 'bedanya', 'perbedaan', 'obat', 'dosis', 'pasien', 'jelaskan', 'jelasin', 'kalau', 'kalo', 'jika', 'fungsinya', 'aktivitasnya', 'dampaknya', 'hubungannya', 'hai', 'halo', 'pagi', 'siang', 'sore', 'malam', 'makasih', 'terima', 'kasih', 'trombosit', 'miopati', 'dipengaruhi', 'yang', 'yg', 'dan', 'atau', 'dengan', 'untuk', 'dari', 'pada', 'ini', 'itu', 'bisa', 'boleh', 'tanya', 'dong', 'sih', 'cara', 'kerja', 'buat', 'tentang', 'lanjut', 'terus', 'contohnya', 'maksudnya', 'farmakogenomik', 'farmakologi', 'metabolisme', 'fenotipe', 'genotipe', 'pedoman', 'risiko', 'efek', 'samping']);
  const enStrict = new Set(['what', 'how', 'why', 'when', 'where', 'which', 'who', 'explain', 'compare', 'difference', 'between', 'does', 'do', 'can', 'could', 'should', 'would', 'is', 'are', 'the', 'and', 'with', 'for', 'from', 'about', 'this', 'that', 'its', 'hello', 'hi', 'hey', 'thanks', 'thank', 'please', 'tell', 'give', 'show']);
  const score = (s) => {
    const words = (String(s || '').toLowerCase().match(/[a-z]+/g) || []);
    const idS = words.filter(w => idSet.has(w) || (w.length >= 5 && w.endsWith('nya'))).length;
    const enS = words.filter(w => enStrict.has(w)).length;
    return { idS, enS };
  };

  let locked = (conversationLang === 'id' || conversationLang === 'en') ? conversationLang : null;
  if (!locked && Array.isArray(history)) {
    for (const m of history) {
      if (m.role === 'user') {
        const sc = score(m.content);
        if (sc.idS > sc.enS && sc.idS >= 1) { locked = 'id'; break; }
        if (sc.enS > sc.idS && sc.enS >= 1) { locked = 'en'; break; }
      }
    }
  }
  const cur = score(raw);
  if (locked === 'id') return (cur.enS >= 2 && cur.idS === 0) ? 'en' : 'id';
  if (locked === 'en') return (cur.idS >= 2 && cur.enS === 0) ? 'id' : 'en';
  if (cur.idS > cur.enS && cur.idS >= 1) return 'id';
  if (cur.enS > cur.idS && cur.enS >= 1) return 'en';
  if (cur.idS >= 1) return 'id';
  return fallback === 'id' ? 'id' : 'en';
}

function extractActiveEntities(message, history) {
  const catalogGenes = (kbData.catalog?.genes || []).map(g => g.toLowerCase());
  const catalogDrugs = (kbData.catalog?.drugs || []).map(d => d.toLowerCase());
  const genes = [];
  const drugs = [];

  const scan = (txt) => {
    const l = String(txt || '').toLowerCase();
    for (const g of catalogGenes) {
      if (l.includes(g) && !genes.includes(g)) genes.push(g);
    }
    for (const d of catalogDrugs) {
      if (d.length >= 3 && l.includes(d) && !drugs.includes(d)) drugs.push(d);
    }
    if (l.includes('statin') && !drugs.includes('simvastatin')) drugs.push('simvastatin');
  };

  scan(message);
  if (Array.isArray(history)) {
    for (let i = history.length - 1; i >= 0; i--) {
      if (history[i].role === 'user') scan(history[i].content);
    }
  }
  return { genes: genes.slice(0, 3), drugs: drugs.slice(0, 3) };
}

function retrieveTopK(query, history, lang, topK = 6) {
  if (GREETING_RE.test(query.trim())) {
    return { chunks: [], citations: [], dbLinks: [], intent: 'casual_greeting', active: { genes: [], drugs: [] } };
  }
  const chunks = kbData.chunks || [];
  const active = extractActiveEntities(query, history);
  const qEnriched = `${query} ${active.genes.join(' ')} ${active.drugs.join(' ')}`.trim();
  const qLow = qEnriched.toLowerCase();
  const toks = tokenize(qLow);
  for (const [k, syns] of Object.entries(SYNONYMS)) {
    if (qLow.includes(k)) toks.push(...syns);
  }
  const uniq = [...new Set(toks)];

  const scored = chunks.map(ch => {
    const hay = `${ch.title || ''} ${ch.title_id || ''} ${ch.gene || ''} ${ch.drug || ''} ${(ch.entities || []).join(' ')} ${ch.content || ''} ${ch.content_id || ''}`.toLowerCase();
    let sc = 0;
    for (const tok of uniq) {
      if (hay.includes(tok)) sc += 1.4;
    }
    const chGene = (ch.gene || '').toLowerCase();
    const chDrug = (ch.drug || '').toLowerCase();
    let gHit = false;
    let dHit = false;
    for (const g of active.genes) {
      if (chGene.includes(g)) { sc += 8.0; gHit = true; }
    }
    for (const d of active.drugs) {
      if (chDrug && (chDrug.includes(d) || d.includes(chDrug))) { sc += 8.0; dHit = true; }
    }
    if (gHit && dHit) sc += 6.5;
    if (ch.chunk_role === 'gene_profile' && gHit && /obat apa|which drugs|what drugs|fungsinya|apa itu|what is/i.test(query)) {
      sc += 8.0;
    }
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
  return { chunks: selected, citations: citations.slice(0, 5), dbLinks: dbLinks.slice(0, 3), intent: 'scientific', active };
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
        version: '2.0',
        service: 'GenePharm Geno AI Worker',
        provider: env.GENO_AI_PROVIDER || 'gemini',
        model: env.GENO_AI_MODEL || 'gemini-2.5-flash',
        aiConfigured: Boolean(env.GEMINI_API_KEY),
        kbChunks: (kbData.chunks || []).length,
        ragMode: 'edge-intent-memory-rag'
      }), { headers: { ...cors, 'Content-Type': 'application/json' } });
    }

    if (url.pathname === '/api/geno/feedback' && req.method === 'POST') {
      return new Response(JSON.stringify({
        status: 'recorded',
        note: 'Feedback accepted by edge endpoint for review (does not alter verified scientific data).'
      }), { headers: { ...cors, 'Content-Type': 'application/json' } });
    }

    if (url.pathname === '/api/geno/session/reset' && req.method === 'POST') {
      return new Response(JSON.stringify({ status: 'ok', sessionReset: true }), {
        headers: { ...cors, 'Content-Type': 'application/json' }
      });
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

    const history = Array.isArray(body.history) ? body.history.slice(-16) : [];
    const detectedLang = detectLanguage(message, history, body.conversationLang || null, body.lang || 'en');
    const retrieved = retrieveTopK(message, history, detectedLang, 6);
    const contextBlock = retrieved.chunks.map((c, i) => {
      const title = detectedLang === 'id' ? (c.title_id || c.title) : c.title;
      const content = detectedLang === 'id' ? (c.content_id || c.content) : c.content;
      return `--- Source #${i + 1}: ${title} ---\n${String(content || '').slice(0, 1600)}`;
    }).join('\n\n');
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
          ragMode: 'edge-intent-memory-rag',
          detectedLang,
          intent: retrieved.intent,
          activeTopic: retrieved.active,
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
        const langDir = detectedLang === 'id' ? 'BAHASA INDONESIA (100%)' : 'ENGLISH (100%)';
        contents.push({
          role: 'user',
          parts: [{
            text: `[RESPONSE LANGUAGE] ${langDir}\n[ACTIVE TOPIC] Genes: ${retrieved.active.genes.join(', ') || 'None'} | Drugs: ${retrieved.active.drugs.join(', ') || 'None'}\n[RETRIEVED GENEPHARM CONTEXT]\n${contextBlock || 'No direct database match.'}\n\n[USER QUESTION]\n${message}`
          }]
        });

        const upstream = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${env.GEMINI_API_KEY}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
              contents,
              generationConfig: { temperature: 0.3, maxOutputTokens: 1600, topP: 0.9 }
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
