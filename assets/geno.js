// ============================================================================
// GENO — Official GenePharm Intelligent Pharmacogenomics AI Assistant
// - Exact HD mascot (assets/geno-mascot.png?v=3) & lightweight animations
// - Real-time SSE Streaming connected to Geno AI + Hybrid RAG Backend
// - Chat history across pages, New/Clear chat, Copy & Regenerate responses
// - Safe Markdown (headings, bullets, inline code, comparison tables)
// - Verified source citations & direct GenePharm Database / Simulator links
// - Bilingual EN/ID + graceful offline guide fallback + optional Web Audio
// ============================================================================
(function () {
  const MASCOT_SRC = 'assets/geno-mascot.png?v=3';
  const STORAGE_MINIMIZED = 'genepharm_geno_minimized';
  const STORAGE_SOUND = 'genepharm_geno_sound';
  const SESSION_GREETED = 'genepharm_geno_greeted';
  const SESSION_HISTORY = 'genepharm_geno_history_v2';
  const SESSION_ID_KEY = 'genepharm_geno_session_id_v2';
  const SESSION_CHAT_LANG = 'genepharm_geno_chat_lang_v2';
  const LOCAL_FEEDBACK_KEY = 'genepharm_geno_feedback_log_v1';

  // Compact curated index of all 20 monographs for offline fallback & instant navigation
  const CURATED_INDEX = [
    { id: 'clopidogrel-resistance', gene: 'CYP2C19', drug: 'Clopidogrel', keywords: 'clopidogrel plavix cyp2c19 antiplatelet acs stent' },
    { id: 'breast-ovarian-cancer', gene: 'BRCA1 / BRCA2', drug: 'Olaparib', keywords: 'olaparib lynparza brca1 brca2 parp breast ovarian cancer' },
    { id: 'cystic-fibrosis', gene: 'CFTR', drug: 'Ivacaftor', keywords: 'ivacaftor kalydeco cftr cystic fibrosis g551d f508del' },
    { id: 'warfarin-sensitivity', gene: 'VKORC1 / CYP2C9', drug: 'Warfarin', keywords: 'warfarin coumadin vkorc1 cyp2c9 inr bleeding anticoagulant pengencer' },
    { id: 'fluorouracil-toxicity', gene: 'DPYD', drug: '5-Fluorouracil', keywords: 'fluorouracil 5-fu 5fu capecitabine dpyd dpd toxicity' },
    { id: 'abacavir-hypersensitivity', gene: 'HLA-B*57:01', drug: 'Abacavir', keywords: 'abacavir ziagen hla-b*57:01 hla 5701 hypersensitivity hiv' },
    { id: 'simvastatin-myopathy', gene: 'SLCO1B1', drug: 'Simvastatin', keywords: 'simvastatin zocor statin slco1b1 myopathy muscle otot kolesterol' },
    { id: 'epilepsy-carbamazepine', gene: 'HLA-B*15:02', drug: 'Carbamazepine', keywords: 'carbamazepine tegretol hla-b*15:02 1502 sjs ten epilepsy kejang' },
    { id: 'gout-allopurinol', gene: 'HLA-B*58:01', drug: 'Allopurinol', keywords: 'allopurinol zyloprim hla-b*58:01 5801 gout scar asam urat' },
    { id: 'depression-escitalopram', gene: 'CYP2C19', drug: 'Escitalopram', keywords: 'escitalopram lexapro ssri depression depresi cyp2c19' },
    { id: 'gerd-omeprazole', gene: 'CYP2C19', drug: 'Omeprazole', keywords: 'omeprazole prilosec ppi gerd ulcer lambung maag cyp2c19' },
    { id: 'breast-cancer-tamoxifen', gene: 'CYP2D6', drug: 'Tamoxifen', keywords: 'tamoxifen nolvadex cyp2d6 endoxifen breast cancer' },
    { id: 'pain-codeine', gene: 'CYP2D6', drug: 'Codeine', keywords: 'codeine morphine cyp2d6 analgesic pain opioid nyeri' },
    { id: 'adhd-atomoxetine', gene: 'CYP2D6', drug: 'Atomoxetine', keywords: 'atomoxetine strattera adhd cyp2d6' },
    { id: 'all-mercaptopurine', gene: 'TPMT / NUDT15', drug: '6-Mercaptopurine', keywords: 'mercaptopurine 6-mp thiopurine tpmt nudt15 leukemia all' },
    { id: 'ibd-azathioprine', gene: 'NUDT15 / TPMT', drug: 'Azathioprine', keywords: 'azathioprine imuran nudt15 tpmt ibd crohn thiopurine' },
    { id: 'transplant-tacrolimus', gene: 'CYP3A5', drug: 'Tacrolimus', keywords: 'tacrolimus prograf cyp3a5 transplant immunosuppressant' },
    { id: 'hiv-efavirenz', gene: 'CYP2B6', drug: 'Efavirenz', keywords: 'efavirenz sustiva cyp2b6 hiv cns' },
    { id: 'g6pd-rasburicase', gene: 'G6PD', drug: 'Rasburicase', keywords: 'rasburicase elitek g6pd hemolysis biologic tumor lysis' },
    { id: 'colorectal-irinotecan', gene: 'UGT1A1', drug: 'Irinotecan', keywords: 'irinotecan camptosar ugt1a1 sn-38 colorectal neutropenia' }
  ];

  let mounted = false;
  let isOpen = false;
  let isExpanded = false;
  let isMinimized = false;
  let soundEnabled = false;
  let audioCtx = null;
  let bubbleTimer = null;
  let lastReactAt = 0;
  let isStreaming = false;
  let activeAbortCtrl = null;
  let backendStatus = { checked: false, online: false, aiConfigured: false, model: '' };
  let conversation = []; // [{ role: 'user'|'assistant', content, citations?, dbLinks?, messageId?, intent?, feedbackRating? }]
  let sessionId = '';
  let chatLang = null; // Sticky per-conversation language ('id' | 'en' | null)

  function setChatLang(lang) {
    if (lang !== 'id' && lang !== 'en') return;
    chatLang = lang;
    try { sessionStorage.setItem(SESSION_CHAT_LANG, lang); } catch (_) {}
  }

  function getActiveChatLang() {
    return chatLang || getLang();
  }

  // Translate chat-internal controls using the active conversation language (so starting in ID adapts all chat UI labels to ID!)
  function gtChat(key, params) {
    const lang = getActiveChatLang();
    const dict = lang === 'id' ? window.GENEPHARM_I18N_ID : window.GENEPHARM_I18N_EN;
    let str = (dict && dict[key]) || gt(key, params);
    if (params && typeof str === 'string') {
      Object.keys(params).forEach(p => {
        str = str.replace(new RegExp(`\\{${p}\\}`, 'g'), String(params[p]));
      });
    }
    return str;
  }

  function generateSessionId() {
    return 'gp-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }

  function ensureSessionId() {
    if (sessionId) return sessionId;
    try {
      const existing = sessionStorage.getItem(SESSION_ID_KEY);
      if (existing && existing.trim()) {
        sessionId = existing.trim();
        return sessionId;
      }
      sessionId = generateSessionId();
      sessionStorage.setItem(SESSION_ID_KEY, sessionId);
    } catch (_) {
      sessionId = generateSessionId();
    }
    return sessionId;
  }

  function gt(key, params) {
    return typeof window.t === 'function' ? window.t(key, params) : key;
  }

  function getLang() {
    return typeof window.getGenePharmLang === 'function' ? window.getGenePharmLang() : 'en';
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url) {
    const s = String(url || '').trim();
    if (/^(https?:\/\/|database\.html|simulator\.html|knowledge\.html|about\.html|index\.html)/i.test(s)) return s;
    return '#';
  }

  // Resolve backend API base URL (never holds API keys!)
  function getApiBaseUrl() {
    if (typeof window.GENEPHARM_GENO_API_URL === 'string' && window.GENEPHARM_GENO_API_URL.trim()) {
      return window.GENEPHARM_GENO_API_URL.trim().replace(/\/$/, '');
    }
    const meta = document.querySelector('meta[name="geno-api-url"]');
    if (meta && meta.content && meta.content.trim()) {
      return meta.content.trim().replace(/\/$/, '');
    }
    try {
      const saved = localStorage.getItem('genepharm_geno_api_url');
      if (saved && saved.trim()) return saved.trim().replace(/\/$/, '');
    } catch (_) {}
    // Same-origin when served by backend/server.py locally or custom domain
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      if (!window.location.hostname.endsWith('github.io')) {
        return '';
      }
    }
    return null;
  }

  // Strictly XSS-safe Markdown Renderer (headings, bold, italic, code, lists, blockquotes, tables)
  function renderSafeMarkdown(mdText) {
    const src = esc(mdText || '');
    const lines = src.split('\n');
    const out = [];
    let inUl = false;
    let inOl = false;
    let tableRows = [];

    const fmtInline = (s) => s
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*\n]+)\*/g, '<em>$1</em>');

    const closeLists = () => {
      if (inUl) { out.push('</ul>'); inUl = false; }
      if (inOl) { out.push('</ol>'); inOl = false; }
    };

    const flushTable = () => {
      if (!tableRows.length) return;
      const parseCells = (row) => row.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      const header = parseCells(tableRows[0]);
      const bodyRows = tableRows.slice(1).filter(r => !/^\|?[\s:-]+(\|[\s:-]+)+\|?$/.test(r));
      let html = '<div class="geno-md-table-wrap"><table><thead><tr>';
      header.forEach(h => { html += `<th>${fmtInline(h)}</th>`; });
      html += '</tr></thead><tbody>';
      bodyRows.forEach(r => {
        const cells = parseCells(r);
        html += '<tr>';
        header.forEach((_, idx) => { html += `<td>${fmtInline(cells[idx] || '')}</td>`; });
        html += '</tr>';
      });
      html += '</tbody></table></div>';
      out.push(html);
      tableRows = [];
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();

      if (trimmed.startsWith('|') && trimmed.includes('|')) {
        closeLists();
        tableRows.push(trimmed);
        continue;
      } else {
        flushTable();
      }

      if (!trimmed) {
        closeLists();
        continue;
      }

      const hm = trimmed.match(/^(#{1,4})\s+(.+)$/);
      if (hm) {
        closeLists();
        const tag = hm[1].length <= 3 ? 'h3' : 'h4';
        out.push(`<${tag}>${fmtInline(hm[2])}</${tag}>`);
        continue;
      }

      if (trimmed.startsWith('&gt;')) {
        closeLists();
        out.push(`<blockquote>${fmtInline(trimmed.replace(/^&gt;\s?/, ''))}</blockquote>`);
        continue;
      }

      const ulm = trimmed.match(/^[-*•]\s+(.+)$/);
      if (ulm) {
        if (inOl) { out.push('</ol>'); inOl = false; }
        if (!inUl) { out.push('<ul>'); inUl = true; }
        out.push(`<li>${fmtInline(ulm[1])}</li>`);
        continue;
      }

      const olm = trimmed.match(/^\d+\.\s+(.+)$/);
      if (olm) {
        if (inUl) { out.push('</ul>'); inUl = false; }
        if (!inOl) { out.push('<ol>'); inOl = true; }
        out.push(`<li>${fmtInline(olm[1])}</li>`);
        continue;
      }

      closeLists();
      out.push(`<p>${fmtInline(trimmed)}</p>`);
    }

    flushTable();
    closeLists();
    return out.join('');
  }

  function loadPrefsAndHistory() {
    ensureSessionId();
    try {
      isMinimized = localStorage.getItem(STORAGE_MINIMIZED) === '1';
      soundEnabled = localStorage.getItem(STORAGE_SOUND) === 'on';
      const savedLang = sessionStorage.getItem(SESSION_CHAT_LANG);
      if (savedLang === 'id' || savedLang === 'en') chatLang = savedLang;
      const savedHist = sessionStorage.getItem(SESSION_HISTORY);
      if (savedHist) {
        const parsed = JSON.parse(savedHist);
        if (Array.isArray(parsed)) conversation = parsed.slice(-30);
      }
    } catch (_) {
      conversation = [];
    }
  }

  function saveHistory() {
    try {
      sessionStorage.setItem(SESSION_HISTORY, JSON.stringify(conversation.slice(-30)));
    } catch (_) {}
  }

  // Gentle synthesized Web Audio tones (strictly OFF by default)
  function playSoftTone(type) {
    if (!soundEnabled) return;
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    try {
      if (!audioCtx) audioCtx = new AudioCtor();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const tone = (freq, offset, dur, gainPeak) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + offset);
        gain.gain.setValueAtTime(0.0001, now + offset);
        gain.gain.exponentialRampToValueAtTime(gainPeak, now + offset + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + dur + 0.02);
      };
      if (type === 'open') {
        tone(587.33, 0, 0.16, 0.045);
        tone(880.0, 0.08, 0.22, 0.04);
      } else {
        tone(740.0, 0, 0.09, 0.03);
      }
    } catch (_) {}
  }

  function detectCurrentPage() {
    const p = (window.location.pathname || '').toLowerCase();
    if (p.includes('database')) return 'database';
    if (p.includes('simulator')) return 'simulator';
    if (p.includes('knowledge')) return 'knowledge';
    if (p.includes('about')) return 'about';
    return 'home';
  }

  function triggerBounce(cls = 'is-clicked', duration = 450) {
    const btn = document.getElementById('geno-mascot-trigger');
    if (!btn) return;
    btn.classList.remove('is-clicked', 'is-greeting');
    void btn.offsetWidth;
    btn.classList.add(cls);
    setTimeout(() => btn.classList.remove(cls), duration);
  }

  function showSpeechBubble(text, autoHideMs = 8500) {
    if (isOpen || isMinimized) return;
    const bubble = document.getElementById('geno-speech-bubble');
    const textEl = document.getElementById('geno-speech-text');
    if (!bubble || !textEl) return;
    textEl.textContent = text;
    bubble.classList.add('is-visible');
    if (bubbleTimer) clearTimeout(bubbleTimer);
    if (autoHideMs > 0) {
      bubbleTimer = setTimeout(() => bubble.classList.remove('is-visible'), autoHideMs);
    }
  }

  function hideSpeechBubble() {
    const bubble = document.getElementById('geno-speech-bubble');
    if (bubble) bubble.classList.remove('is-visible');
    if (bubbleTimer) clearTimeout(bubbleTimer);
  }

  async function probeBackendHealth() {
    const base = getApiBaseUrl();
    if (base === null) {
      backendStatus = { checked: true, online: false, aiConfigured: false, model: '' };
      updateStatusBadge();
      return;
    }
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 3500);
      const resp = await fetch(`${base}/api/geno/health`, { signal: ctrl.signal });
      clearTimeout(timer);
      if (resp.ok) {
        const data = await resp.json();
        backendStatus = {
          checked: true,
          online: true,
          aiConfigured: Boolean(data.aiConfigured),
          model: data.model || ''
        };
      } else {
        backendStatus = { checked: true, online: false, aiConfigured: false, model: '' };
      }
    } catch (_) {
      backendStatus = { checked: true, online: false, aiConfigured: false, model: '' };
    }
    updateStatusBadge();
  }

  function updateStatusBadge() {
    const pill = document.getElementById('geno-status-pill');
    if (!pill) return;
    if (backendStatus.online && backendStatus.aiConfigured) {
      pill.textContent = gt('geno.statusAiLive');
      pill.className = 'px-2 py-0.5 rounded-full text-[9.5px] font-mono font-bold bg-[#E8F6F5] text-[#1D5E5A] border border-[#B9E2DF]';
    } else if (backendStatus.online) {
      pill.textContent = gt('geno.statusRagLocal');
      pill.className = 'px-2 py-0.5 rounded-full text-[9.5px] font-mono font-bold bg-[#EAF4FA] text-[#20364D] border border-[#CFE4F2]';
    } else {
      pill.textContent = gt('geno.statusGuideFallback');
      pill.className = 'px-2 py-0.5 rounded-full text-[9.5px] font-mono font-semibold bg-[#FEF7E6] text-[#9A5B06] border border-[#F3D58D]';
    }
  }

  function updateSoundButtonUI() {
    const btn = document.getElementById('geno-sound-toggle');
    if (!btn) return;
    const onIcon = btn.querySelector('[data-sound-on]');
    const offIcon = btn.querySelector('[data-sound-off]');
    if (onIcon) onIcon.classList.toggle('hidden', !soundEnabled);
    if (offIcon) offIcon.classList.toggle('hidden', soundEnabled);
    btn.setAttribute('aria-pressed', String(soundEnabled));
    const label = soundEnabled ? gt('geno.soundOnAria') : gt('geno.soundOffAria');
    btn.title = label;
    btn.setAttribute('aria-label', label);
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    try { localStorage.setItem(STORAGE_SOUND, soundEnabled ? 'on' : 'off'); } catch (_) {}
    updateSoundButtonUI();
    if (soundEnabled) playSoftTone('open');
    if (typeof window.showToast === 'function') {
      window.showToast(soundEnabled ? gt('geno.soundEnabledToast') : gt('geno.soundMutedToast'), 'info');
    }
  }

  function setMinimized(minimized) {
    isMinimized = Boolean(minimized);
    try { localStorage.setItem(STORAGE_MINIMIZED, isMinimized ? '1' : '0'); } catch (_) {}
    if (isMinimized) {
      setOpen(false, true);
      hideSpeechBubble();
    }
    const fullWrap = document.getElementById('geno-full-stage');
    const miniBtn = document.getElementById('geno-mini-launcher');
    if (fullWrap) fullWrap.classList.toggle('hidden', isMinimized);
    if (miniBtn) miniBtn.classList.toggle('hidden', !isMinimized);
    if (!isMinimized) {
      triggerBounce('is-greeting', 900);
      playSoftTone('open');
    }
  }

  function setOpen(open, silent = false) {
    isOpen = Boolean(open);
    const panel = document.getElementById('geno-chat-panel');
    const trigger = document.getElementById('geno-mascot-trigger');
    if (panel) panel.classList.toggle('is-open', isOpen);
    if (trigger) trigger.setAttribute('aria-expanded', String(isOpen));

    if (isOpen) {
      hideSpeechBubble();
      if (!silent) {
        triggerBounce('is-clicked', 440);
        playSoftTone('open');
      }
      if (!backendStatus.checked) probeBackendHealth();
      renderConversationUI();
      setTimeout(() => {
        const input = document.getElementById('geno-guide-input');
        if (input && window.innerWidth >= 768) input.focus();
      }, 200);
    }
  }

  function copyTextToClipboard(text, btnEl) {
    const done = () => {
      if (btnEl) {
        const sp = btnEl.querySelector('span');
        if (sp) sp.textContent = gtChat('geno.copiedReply');
        setTimeout(() => { if (sp) sp.textContent = gtChat('geno.copyReply'); }, 1600);
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => {});
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (_) {}
      ta.remove();
    }
  }

  function buildDeepLinksRow(dbLinks) {
    if (!Array.isArray(dbLinks) || !dbLinks.length) return null;
    const row = document.createElement('div');
    row.className = 'flex flex-wrap gap-1.5 mt-2';
    dbLinks.forEach(item => {
      const dbA = document.createElement('a');
      dbA.href = safeUrl(item.database_url);
      dbA.className = 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#318F89] hover:bg-[#267570] text-white text-[10.5px] font-semibold transition shadow-xs';
      dbA.textContent = `${item.label} (${gtChat('geno.openInDb')}) →`;
      if (detectCurrentPage() === 'database' && typeof window.selectDisease === 'function' && item.disease_id) {
        dbA.addEventListener('click', (e) => {
          e.preventDefault();
          window.selectDisease(item.disease_id, true);
        });
      }
      row.appendChild(dbA);

      if (item.simulator_url) {
        const simA = document.createElement('a');
        simA.href = safeUrl(item.simulator_url);
        simA.className = 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EAF4FA] hover:bg-[#DCEEF8] text-[#20364D] border border-[#CFE4F2] text-[10.5px] font-semibold transition';
        simA.textContent = `${gtChat('geno.openInSim')} →`;
        row.appendChild(simA);
      }
    });
    return row;
  }

  function buildCitationsBox(citations) {
    if (!Array.isArray(citations) || !citations.length) return null;
    const details = document.createElement('details');
    details.className = 'geno-citations-box';
    const summary = document.createElement('summary');
    summary.className = 'cursor-pointer font-mono font-semibold text-[#1D5E5A] flex items-center justify-between select-none';
    summary.innerHTML = `<span>${esc(gtChat('geno.sourcesTitle', { count: citations.length }))}</span><span class="text-[#5E7387]">▾</span>`;
    details.appendChild(summary);

    const ul = document.createElement('ul');
    ul.className = 'mt-1.5 space-y-1 text-[10.5px] text-[#33485E]';
    citations.forEach(c => {
      const li = document.createElement('li');
      const org = c.organization ? `${c.organization} — ` : '';
      const yr = c.year ? ` (${c.year})` : '';
      const pmid = c.pmid && c.pmid !== 'Not Applicable' && c.pmid !== 'Data Not Available' ? ` · PMID: ${c.pmid}` : '';
      const doi = c.doi && c.doi !== 'Not Applicable' && c.doi !== 'Data Not Available' ? ` · DOI: ${c.doi}` : '';
      const label = `${org}${c.title}${yr}${pmid}${doi}`;
      if (c.url) {
        li.innerHTML = `<a href="${esc(safeUrl(c.url))}" target="_blank" rel="noopener noreferrer" class="text-[#20364D] hover:text-[#318F89] hover:underline font-medium">${esc(label)} ↗</a>`;
      } else {
        li.textContent = label;
      }
      ul.appendChild(li);
    });
    details.appendChild(ul);
    return details;
  }

  async function submitFeedback(msgIndex, rating) {
    const msg = conversation[msgIndex];
    if (!msg || msg.role !== 'assistant') return;
    msg.feedbackRating = rating;
    saveHistory();

    // Find preceding user question for evaluation context
    let userQ = '';
    for (let i = msgIndex - 1; i >= 0; i--) {
      if (conversation[i] && conversation[i].role === 'user') {
        userQ = conversation[i].content || '';
        break;
      }
    }

    const payload = {
      rating,
      sessionId: ensureSessionId(),
      messageId: msg.messageId || `local-${msgIndex}`,
      userQuestion: userQ.slice(0, 400),
      assistantExcerpt: (msg.content || '').slice(0, 400),
      intent: msg.intent || '',
      lang: getLang()
    };

    // Always record a lightweight local evaluation record (never alters verified KB data)
    try {
      const existing = JSON.parse(localStorage.getItem(LOCAL_FEEDBACK_KEY) || '[]');
      existing.push({ ...payload, timestamp: new Date().toISOString() });
      localStorage.setItem(LOCAL_FEEDBACK_KEY, JSON.stringify(existing.slice(-60)));
    } catch (_) {}

    const base = getApiBaseUrl();
    if (base !== null) {
      try {
        await fetch(`${base}/api/geno/feedback`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } catch (_) {}
    }

    renderConversationUI();
  }

  function createBotBubbleElement(msg, isLastAssistant, msgIndex = -1) {
    const wrap = document.createElement('div');
    wrap.className = 'geno-msg geno-msg-bot';

    const mdDiv = document.createElement('div');
    mdDiv.className = 'geno-md';
    mdDiv.innerHTML = renderSafeMarkdown(msg.content || '');
    wrap.appendChild(mdDiv);

    const linksEl = buildDeepLinksRow(msg.dbLinks);
    if (linksEl) wrap.appendChild(linksEl);

    const citEl = buildCitationsBox(msg.citations);
    if (citEl) wrap.appendChild(citEl);

    if (!msg.isGreeting && msg.content) {
      const actions = document.createElement('div');
      actions.className = 'geno-msg-actions';

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'geno-action-btn';
      copyBtn.innerHTML = `<span>${esc(gtChat('geno.copyReply'))}</span>`;
      copyBtn.addEventListener('click', () => copyTextToClipboard(msg.content, copyBtn));
      actions.appendChild(copyBtn);

      if (isLastAssistant) {
        const regenBtn = document.createElement('button');
        regenBtn.type = 'button';
        regenBtn.className = 'geno-action-btn';
        regenBtn.innerHTML = `<span>${esc(gtChat('geno.regenerate'))}</span>`;
        regenBtn.addEventListener('click', () => regenerateLastReply());
        actions.appendChild(regenBtn);
      }

      wrap.appendChild(actions);

      // Safe User Feedback Evaluation Row (helpful / inaccurate / irrelevant / incomplete)
      if (msgIndex >= 0 && msg.intent !== 'casual_greeting') {
        const fbRow = document.createElement('div');
        fbRow.className = 'geno-feedback-row';

        const lbl = document.createElement('span');
        lbl.className = 'geno-fb-label';
        lbl.textContent = gtChat('geno.fb.label');
        fbRow.appendChild(lbl);

        const options = [
          { code: 'helpful', key: 'geno.fb.helpful', neg: false },
          { code: 'inaccurate', key: 'geno.fb.inaccurate', neg: true },
          { code: 'irrelevant', key: 'geno.fb.irrelevant', neg: true },
          { code: 'incomplete', key: 'geno.fb.incomplete', neg: true }
        ];
        options.forEach(opt => {
          const btn = document.createElement('button');
          btn.type = 'button';
          const selected = msg.feedbackRating === opt.code;
          btn.className = `geno-fb-btn${selected ? ' is-selected' : ''}${selected && opt.neg ? ' is-negative' : ''}`;
          btn.textContent = gtChat(opt.key);
          btn.setAttribute('aria-pressed', String(selected));
          btn.addEventListener('click', () => submitFeedback(msgIndex, opt.code));
          fbRow.appendChild(btn);
        });

        if (msg.feedbackRating) {
          const thanks = document.createElement('span');
          thanks.className = 'geno-fb-thanks';
          thanks.textContent = `✓ ${gtChat('geno.fb.thanks')}`;
          fbRow.appendChild(thanks);
        }
        wrap.appendChild(fbRow);
      }
    }

    return wrap;
  }

  function renderSuggestedQuestionsBox() {
    const box = document.createElement('div');
    box.className = 'space-y-1.5 pt-1';
    const lbl = document.createElement('div');
    lbl.className = 'text-[10.5px] font-mono font-semibold text-[#5E7387]';
    lbl.textContent = gt('geno.suggestedLabel');
    box.appendChild(lbl);

    const list = document.createElement('div');
    list.className = 'flex flex-wrap gap-1.5';
    ['geno.sq1', 'geno.sq2', 'geno.sq3', 'geno.sq4', 'geno.sq5'].forEach(k => {
      const qText = gt(k);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'geno-qa-chip text-left';
      btn.textContent = qText;
      btn.addEventListener('click', () => sendMessage(qText));
      list.appendChild(btn);
    });
    box.appendChild(list);
    return box;
  }

  function renderConversationUI() {
    const msgBox = document.getElementById('geno-messages');
    if (!msgBox) return;
    msgBox.innerHTML = '';

    // Welcome bubble at top
    msgBox.appendChild(createBotBubbleElement({ content: gtChat('geno.chatGreeting'), isGreeting: true }, false));

    if (conversation.length === 0) {
      msgBox.appendChild(renderSuggestedQuestionsBox());
    } else {
      let lastAsstIdx = -1;
      for (let i = conversation.length - 1; i >= 0; i--) {
        if (conversation[i].role === 'assistant') { lastAsstIdx = i; break; }
      }
      conversation.forEach((msg, idx) => {
        if (msg.role === 'user') {
          const u = document.createElement('div');
          u.className = 'geno-msg geno-msg-user';
          u.textContent = msg.content;
          msgBox.appendChild(u);
        } else {
          msgBox.appendChild(createBotBubbleElement(msg, idx === lastAsstIdx, idx));
        }
      });
    }
    msgBox.scrollTop = msgBox.scrollHeight;
  }

  function updateStreamingControls() {
    const sendBtn = document.getElementById('geno-send-btn');
    const stopBtn = document.getElementById('geno-stop-btn');
    const input = document.getElementById('geno-guide-input');
    if (sendBtn) sendBtn.classList.toggle('hidden', isStreaming);
    if (stopBtn) stopBtn.classList.toggle('hidden', !isStreaming);
    if (input) input.disabled = isStreaming;
  }

  function stopStreaming() {
    if (activeAbortCtrl) {
      try { activeAbortCtrl.abort(); } catch (_) {}
      activeAbortCtrl = null;
    }
    isStreaming = false;
    updateStreamingControls();
  }

  function detectClientLang(text) {
    const raw = String(text || '').trim();
    if (/\b(?:bahasa\s+indonesia|pakai\s+bindo|pake\s+bindo|in\s+indonesian)\b/i.test(raw)) return 'id';
    if (/\b(?:in\s+english|speak\s+english|pakai\s+bahasa\s+inggris)\b/i.test(raw)) return 'en';

    const words = (raw.toLowerCase().match(/[a-z]+/g) || []);
    const idSet = new Set([
      'apa', 'apakah', 'kenapa', 'knp', 'mengapa', 'bagaimana', 'gimana', 'gmn', 'bedanya', 'perbedaan',
      'hai', 'halo', 'hallo', 'pagi', 'siang', 'sore', 'malam', 'selamat', 'obat', 'dosis', 'pasien',
      'fungsinya', 'fungsi', 'aktivitasnya', 'hubungannya', 'dampaknya', 'makasih', 'terima', 'kasih',
      'jelaskan', 'jelasin', 'tolong', 'bisa', 'kalau', 'kalo', 'jika', 'yang', 'yg', 'dan', 'atau',
      'dengan', 'dgn', 'untuk', 'utk', 'dari', 'pada', 'dalam', 'adalah', 'itu', 'ini', 'saja', 'aja',
      'boleh', 'tanya', 'dong', 'sih', 'nih', 'ya', 'iya', 'nggak', 'gak', 'ga', 'tidak', 'cara', 'kerja',
      'buat', 'tentang', 'lanjut', 'terus', 'contohnya', 'maksudnya', 'efek', 'samping', 'risiko',
      'miopati', 'trombosit', 'agregasi', 'dipengaruhi', 'memengaruhi', 'menurun', 'meningkat',
      'farmakogenomik', 'farmakologi', 'metabolisme', 'fenotipe', 'genotipe', 'pedoman', 'aku', 'saya', 'kamu'
    ]);
    const enStrictSet = new Set([
      'what', 'why', 'how', 'when', 'where', 'which', 'who', 'explain', 'compare', 'difference', 'between',
      'does', 'do', 'can', 'could', 'should', 'would', 'is', 'are', 'the', 'and', 'with', 'for', 'from',
      'about', 'this', 'that', 'its', 'hello', 'hi', 'hey', 'thanks', 'thank', 'please', 'tell', 'give', 'show'
    ]);
    const idHits = words.filter(w => idSet.has(w) || (w.length >= 5 && w.endsWith('nya'))).length;
    const enHits = words.filter(w => enStrictSet.has(w)).length;

    if (chatLang === 'id') {
      if (enHits >= 2 && idHits === 0) return 'en';
      return 'id';
    }
    if (chatLang === 'en') {
      if (idHits >= 2 && enHits === 0) return 'id';
      return 'en';
    }
    if (idHits > enHits && idHits >= 1) return 'id';
    if (enHits > idHits && enHits >= 1) return 'en';
    if (idHits >= 1) return 'id';
    return getLang();
  }

  function buildOfflineFallbackReply(userText, historyForApi = []) {
    const raw = String(userText || '').trim();
    const lang = detectClientLang(raw);
    const isId = lang === 'id';

    // Friendly natural greeting handling even offline
    if (/^(?:hai|halo|hello|hi|hey|selamat\s+(?:pagi|siang|sore|malam)|good\s+(?:morning|afternoon|evening)|makasih|terima\s+kasih|thanks|thank\s+you)(?:\s+geno)?[\s!.,?🧬]*$/i.test(raw)) {
      return {
        content: isId
          ? 'Hai! Aku **Geno** 🧬, asisten lab GenePharm kamu. Senang bertemu denganmu! Ada topik gen, obat, atau fitur GenePharm yang ingin kita jelajahi hari ini?'
          : 'Hi there! I\'m **Geno** 🧬, your GenePharm lab assistant. Great to see you! Which gene, drug, or GenePharm feature would you like to explore today?',
        dbLinks: [],
        citations: [],
        intent: 'casual_greeting'
      };
    }

    // Carry forward topic from recent conversation turns so follow-ups still resolve cleanly offline
    let searchHay = raw.toLowerCase();
    const directMatches = CURATED_INDEX.filter(item =>
      item.gene.toLowerCase().includes(searchHay) ||
      item.drug.toLowerCase().includes(searchHay) ||
      searchHay.split(/\s+/).some(tok => tok.length >= 3 && item.keywords.includes(tok))
    );
    let matches = directMatches;
    if (matches.length === 0 && Array.isArray(historyForApi) && historyForApi.length > 0) {
      for (let i = historyForApi.length - 1; i >= 0; i--) {
        if (historyForApi[i].role !== 'user') continue;
        const prev = String(historyForApi[i].content || '').toLowerCase();
        const prevMatches = CURATED_INDEX.filter(item =>
          prev.split(/\s+/).some(tok => tok.length >= 3 && item.keywords.includes(tok))
        );
        if (prevMatches.length > 0) {
          matches = prevMatches;
          break;
        }
      }
    }

    const dbLinks = matches.slice(0, 3).map(m => ({
      disease_id: m.id,
      gene: m.gene,
      drug: m.drug,
      label: `${m.gene} · ${m.drug}`,
      database_url: `database.html?id=${m.id}`,
      simulator_url: `simulator.html?id=${m.id}`
    }));

    if (matches.length > 0) {
      // If DEFAULT_CPIC_DISEASES is loaded on the current page, provide a grounded snippet from it!
      if (Array.isArray(window.DEFAULT_CPIC_DISEASES)) {
        const entry = window.DEFAULT_CPIC_DISEASES.find(d => d.id === matches[0].id);
        if (entry) {
          const loc = (!isId && window.GenePharmI18n && typeof window.GenePharmI18n.localizeDisease === 'function')
            ? window.GenePharmI18n.localizeDisease(entry)
            : entry;
          const refs = (loc.references || []).slice(0, 2);
          return {
            content: (isId
              ? `### ${loc.geneSymbol} · ${loc.drugName}\n\n**Fungsi Normal Gen:** ${loc.normalGeneFunction}\n\n**Pengaruh Genetik:** ${loc.geneticInfluenceOnDrug}\n\n> ${gt('geno.errOffline')}`
              : `### ${loc.geneSymbol} · ${loc.drugName}\n\n**Normal Gene Function:** ${loc.normalGeneFunction}\n\n**Genetic Influence:** ${loc.geneticInfluenceOnDrug}\n\n> ${gt('geno.errOffline')}`),
            dbLinks,
            citations: refs,
            intent: 'gene_drug_interaction'
          };
        }
      }
      return {
        content: `${gt('geno.reply.matchFound', { count: matches.length })}\n\n> ${gt('geno.errOffline')}`,
        dbLinks,
        citations: [],
        intent: 'gene_drug_interaction'
      };
    }

    if (/\b(sim|simulator|simulasi|pasien|patient|pathway)\b/i.test(searchHay)) {
      return { content: `${gt('geno.reply.simulator')}\n\n> ${gt('geno.errOffline')}`, dbLinks: [], citations: [], intent: 'platform_database' };
    }
    if (/\b(quiz|kuis|case|kasus|learn|knowledge|cpic|snp|metabolizer|farmakogenomik|pharmacogenomics)\b/i.test(searchHay)) {
      return { content: `${gt('geno.reply.learn')}\n\n> ${gt('geno.errOffline')}`, dbLinks: [], citations: [], intent: 'general_scientific' };
    }
    return {
      content: (isId
        ? `Informasi untuk pertanyaan tersebut belum tersedia di panduan offline GenePharm saat ini, dan saya tidak akan mengarang rekomendasi klinis.\n\n> ${gt('geno.errOffline')}`
        : `Information for that query is not currently available in GenePharm's offline guide, and I will not fabricate clinical recommendations.\n\n> ${gt('geno.errOffline')}`),
      dbLinks: [],
      citations: [],
      intent: 'out_of_kb'
    };
  }

  async function sendMessage(rawText, isRegenerate = false) {
    const text = String(rawText || '').trim();
    if (!text || isStreaming) return;

    playSoftTone('click');
    triggerBounce('is-clicked', 380);

    const historyForApi = conversation.slice(-16).map(m => ({ role: m.role, content: m.content }));
    const inferredLang = detectClientLang(text);
    setChatLang(inferredLang);
    if (!isRegenerate) {
      conversation.push({ role: 'user', content: text });
      saveHistory();
    }
    renderConversationUI();

    const msgBox = document.getElementById('geno-messages');
    const liveWrap = document.createElement('div');
    liveWrap.className = 'geno-msg geno-msg-bot';
    liveWrap.innerHTML = '<div class="inline-flex items-center gap-1.5 py-1"><span class="geno-typing-dot"></span><span class="geno-typing-dot"></span><span class="geno-typing-dot"></span></div>';
    msgBox.appendChild(liveWrap);
    msgBox.scrollTop = msgBox.scrollHeight;

    const baseUrl = getApiBaseUrl();
    if (baseUrl === null) {
      await new Promise(r => setTimeout(r, 240));
      const fb = buildOfflineFallbackReply(text, historyForApi);
      conversation.push({
        role: 'assistant',
        content: fb.content,
        dbLinks: fb.dbLinks,
        citations: fb.citations,
        intent: fb.intent || '',
        messageId: 'offline-' + Date.now().toString(36)
      });
      saveHistory();
      renderConversationUI();
      return;
    }

    isStreaming = true;
    updateStreamingControls();
    activeAbortCtrl = new AbortController();
    const timeoutId = setTimeout(() => {
      if (activeAbortCtrl) activeAbortCtrl.abort();
    }, 45000);

    let fullText = '';
    let metaCitations = [];
    let metaDbLinks = [];
    let metaMessageId = '';
    let metaIntent = '';
    let streamErrored = false;

    try {
      const resp = await fetch(`${baseUrl}/api/geno/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'text/event-stream' },
        body: JSON.stringify({
          message: text,
          history: historyForApi,
          sessionId: ensureSessionId(),
          lang: getLang(),
          conversationLang: chatLang,
          page: detectCurrentPage()
        }),
        signal: activeAbortCtrl.signal
      });

      if (resp.status === 429) {
        throw new Error(gt('geno.errRateLimit'));
      }
      if (!resp.ok || !resp.body) {
        throw new Error(`HTTP ${resp.status}`);
      }

      backendStatus.online = true;
      const mdDiv = document.createElement('div');
      mdDiv.className = 'geno-md';
      liveWrap.innerHTML = '';
      liveWrap.appendChild(mdDiv);

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let sseBuf = '';
      let currentEvent = 'message';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        sseBuf += decoder.decode(value, { stream: true });
        const parts = sseBuf.split('\n\n');
        sseBuf = parts.pop() || '';

        for (const block of parts) {
          currentEvent = 'message';
          let dataStr = '';
          for (const rawLine of block.split('\n')) {
            const line = rawLine.trim();
            if (line.startsWith('event:')) currentEvent = line.slice(6).trim();
            else if (line.startsWith('data:')) dataStr += line.slice(5).trim();
          }
          if (!dataStr) continue;
          let parsed = null;
          try { parsed = JSON.parse(dataStr); } catch (_) { continue; }

          if (currentEvent === 'meta') {
            metaCitations = parsed.citations || [];
            metaDbLinks = parsed.dbLinks || [];
            metaMessageId = parsed.messageId || '';
            metaIntent = parsed.intent || '';
            if (parsed.detectedLang === 'id' || parsed.detectedLang === 'en') {
              setChatLang(parsed.detectedLang);
            }
            backendStatus.aiConfigured = Boolean(parsed.aiConfigured);
            backendStatus.model = parsed.model || '';
            updateStatusBadge();
          } else if (currentEvent === 'token' && parsed.text) {
            fullText += parsed.text;
            mdDiv.innerHTML = renderSafeMarkdown(fullText) + '<span class="geno-stream-cursor"></span>';
            msgBox.scrollTop = msgBox.scrollHeight;
          } else if (currentEvent === 'error') {
            streamErrored = true;
            throw new Error(parsed.message || 'AI error');
          }
        }
      }

      if (fullText.trim()) {
        conversation.push({
          role: 'assistant',
          content: fullText.trim(),
          citations: metaCitations,
          dbLinks: metaDbLinks,
          messageId: metaMessageId,
          intent: metaIntent
        });
        saveHistory();
        renderConversationUI();
      } else if (!streamErrored) {
        throw new Error('Empty stream');
      }
    } catch (err) {
      const wasAbort = err && err.name === 'AbortError';
      if (wasAbort && fullText.trim()) {
        conversation.push({
          role: 'assistant',
          content: fullText.trim(),
          citations: metaCitations,
          dbLinks: metaDbLinks,
          messageId: metaMessageId,
          intent: metaIntent
        });
        saveHistory();
        renderConversationUI();
      } else if (!wasAbort) {
        backendStatus.online = false;
        updateStatusBadge();
        const fb = buildOfflineFallbackReply(text, historyForApi);
        const errNote = err && err.message && !String(err.message).startsWith('HTTP') && !String(err.message).includes('Failed to fetch')
          ? `> **Error**: ${err.message}`
          : fb.content;
        conversation.push({
          role: 'assistant',
          content: errNote,
          dbLinks: fb.dbLinks,
          citations: fb.citations,
          intent: fb.intent || ''
        });
        saveHistory();
        renderConversationUI();
      } else {
        renderConversationUI();
      }
    } finally {
      clearTimeout(timeoutId);
      isStreaming = false;
      activeAbortCtrl = null;
      updateStreamingControls();
    }
  }

  function regenerateLastReply() {
    if (isStreaming || conversation.length === 0) return;
    if (conversation[conversation.length - 1].role === 'assistant') {
      conversation.pop();
    }
    const lastUser = [...conversation].reverse().find(m => m.role === 'user');
    if (!lastUser) return;
    saveHistory();
    sendMessage(lastUser.content, true);
  }

  function startNewConversation() {
    stopStreaming();
    const oldSession = sessionId;
    conversation = [];
    chatLang = null;
    sessionId = generateSessionId();
    try {
      sessionStorage.setItem(SESSION_ID_KEY, sessionId);
      sessionStorage.removeItem(SESSION_CHAT_LANG);
    } catch (_) {}
    saveHistory();
    renderConversationUI();
    playSoftTone('click');
    const base = getApiBaseUrl();
    if (base !== null && oldSession) {
      fetch(`${base}/api/geno/session/reset`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: oldSession })
      }).catch(() => {});
    }
  }

  function renderQuickActionChips() {
    const container = document.getElementById('geno-quick-actions');
    if (!container) return;
    const chips = [
      { label: gt('geno.qa.database'), href: 'database.html' },
      { label: gt('geno.qa.simulator'), href: 'simulator.html' },
      { label: gt('geno.qa.learn'), href: 'knowledge.html' },
      { label: gt('geno.qa.about'), href: 'about.html' }
    ];
    container.innerHTML = chips.map(ch => `
      <a href="${ch.href}" class="geno-qa-chip">${esc(ch.label)}</a>
    `).join('');
  }

  function refreshLanguage() {
    const roleEl = document.getElementById('geno-panel-role');
    if (roleEl) roleEl.textContent = gt('geno.role');
    const noteEl = document.getElementById('geno-guide-note');
    if (noteEl) noteEl.textContent = gt('geno.guideNote');
    const input = document.getElementById('geno-guide-input');
    if (input) input.placeholder = gt('geno.inputPlaceholder');
    const newBtn = document.getElementById('geno-new-chat-btn');
    if (newBtn) newBtn.textContent = gt('geno.newChat');
    const clrBtn = document.getElementById('geno-clear-chat-btn');
    if (clrBtn) clrBtn.textContent = gt('geno.clearChat');
    updateSoundButtonUI();
    updateStatusBadge();
    renderQuickActionChips();
    if (isOpen && !isStreaming) renderConversationUI();
  }

  function react(message, autoHideMs = 5200) {
    if (!mounted || isMinimized || isOpen || !message) return;
    const now = Date.now();
    if (now - lastReactAt < 3500) return;
    lastReactAt = now;
    triggerBounce('is-clicked', 420);
    showSpeechBubble(message, autoHideMs);
  }

  function mount() {
    if (mounted || !document.body) return;
    mounted = true;
    loadPrefsAndHistory();

    const page = detectCurrentPage();
    const dock = document.createElement('div');
    dock.id = 'geno-assistant-dock';
    dock.className = `geno-dock no-print${page === 'home' ? ' geno-home' : ''}`;
    dock.innerHTML = `
      <!-- Glassmorphism Intelligent Pharmacogenomics AI Panel -->
      <section id="geno-chat-panel" class="geno-panel" role="dialog" aria-label="Geno AI Pharmacogenomics Assistant">
        <div class="geno-panel-header">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="geno-header-avatar">
              <img src="${MASCOT_SRC}" alt="Geno" loading="lazy" decoding="async" />
            </div>
            <div class="min-w-0">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="font-heading font-extrabold text-sm text-[#20364D]">Geno</span>
                <span id="geno-status-pill" class="px-2 py-0.5 rounded-full text-[9.5px] font-mono font-semibold bg-[#E8F6F5] text-[#1D5E5A] border border-[#B9E2DF]">AI</span>
              </div>
              <div id="geno-panel-role" class="text-[10.5px] font-mono text-[#5E7387] truncate">${esc(gt('geno.role'))}</div>
            </div>
          </div>

          <div class="flex items-center gap-1 shrink-0">
            <button id="geno-new-chat-btn" type="button" class="px-2 py-1 rounded-full text-[10px] font-mono font-semibold text-[#1D5E5A] bg-white/85 hover:bg-white border border-[#C7E6E3] transition">${esc(gt('geno.newChat'))}</button>
            <button id="geno-clear-chat-btn" type="button" class="px-2 py-1 rounded-full text-[10px] font-mono font-semibold text-[#5E7387] hover:text-[#B4233C] bg-white/75 hover:bg-white border border-[#E1ECEB] transition">${esc(gt('geno.clearChat'))}</button>
            <button id="geno-expand-toggle" type="button" class="hidden sm:inline-flex w-7 h-7 rounded-full items-center justify-center text-[#5E7387] hover:text-[#20364D] hover:bg-white/80 transition" title="${esc(gt('geno.expandAria'))}" aria-label="${esc(gt('geno.expandAria'))}">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4"/>
              </svg>
            </button>
            <button id="geno-sound-toggle" type="button" class="w-7 h-7 rounded-full inline-flex items-center justify-center text-[#5E7387] hover:text-[#1D5E5A] hover:bg-white/80 transition" aria-pressed="false">
              <svg data-sound-on class="hidden w-3.5 h-3.5 text-[#318F89]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072M18.364 5.636a9 9 0 010 12.728M11 5L6 9H3v6h3l5 4V5z"/>
              </svg>
              <svg data-sound-off class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"/>
              </svg>
            </button>
            <button id="geno-panel-close" type="button" class="w-7 h-7 rounded-full inline-flex items-center justify-center text-[#5E7387] hover:text-[#20364D] hover:bg-white/80 transition" title="${esc(gt('geno.closeAria'))}" aria-label="${esc(gt('geno.closeAria'))}">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
        </div>

        <div id="geno-messages" class="geno-panel-messages custom-scroll"></div>

        <div class="px-3.5 pt-2.5 pb-2.5 border-t border-[#E6F1F0] bg-[#F8FCFC]/90 space-y-2">
          <div id="geno-quick-actions" class="flex flex-wrap gap-1.5"></div>
          <form id="geno-guide-form" class="flex items-center gap-1.5">
            <input
              id="geno-guide-input"
              type="text"
              autocomplete="off"
              placeholder="${esc(gt('geno.inputPlaceholder'))}"
              class="flex-1 min-w-0 px-3.5 py-2 rounded-full bg-white border border-[#CFE6E4] text-xs text-[#20364D] placeholder-[#7C90A3] focus:outline-none focus:border-[#318F89] transition"
            />
            <button id="geno-send-btn" type="submit" aria-label="${esc(gt('geno.sendAria'))}" class="w-8 h-8 rounded-full bg-[#318F89] hover:bg-[#267570] text-white inline-flex items-center justify-center shrink-0 shadow-xs transition">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M5 12h14M13 5l7 7-7 7"/>
              </svg>
            </button>
            <button id="geno-stop-btn" type="button" aria-label="${esc(gt('geno.stopGen'))}" class="hidden w-8 h-8 rounded-full bg-[#C83349] hover:bg-[#A62538] text-white inline-flex items-center justify-center shrink-0 shadow-xs transition">
              <span class="w-2.5 h-2.5 rounded-xs bg-white block"></span>
            </button>
          </form>
          <div id="geno-guide-note" class="text-[9.5px] font-mono text-[#7C90A3] text-center">${esc(gt('geno.guideNote'))}</div>
        </div>
      </section>

      <!-- Greeting / Contextual Reaction Speech Bubble -->
      <div id="geno-speech-bubble" class="geno-speech-bubble" role="status" aria-live="polite">
        <button id="geno-bubble-close" type="button" class="geno-bubble-close" aria-label="${esc(gt('geno.closeAria'))}">
          <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
        <div id="geno-speech-text" class="whitespace-pre-line font-medium"></div>
      </div>

      <!-- Full Floating HD Geno Mascot Stage -->
      <div id="geno-full-stage" class="geno-avatar-wrap ${isMinimized ? 'hidden' : ''}">
        <button id="geno-minimize-trigger" type="button" class="geno-minimize-btn" title="${esc(gt('geno.minimizeAria'))}" aria-label="${esc(gt('geno.minimizeAria'))}">
          <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>

        <button id="geno-mascot-trigger" type="button" class="geno-mascot-btn" aria-expanded="false" aria-controls="geno-chat-panel" aria-label="${esc(gt('geno.restoreAria'))}">
          <span class="geno-glow-ring" aria-hidden="true"></span>
          <span class="geno-float-layer">
            <span class="geno-body-layer">
              <img src="${MASCOT_SRC}" alt="Geno — GenePharm AI Assistant" class="geno-img" decoding="async" />
              <span class="geno-eyelid geno-eyelid-left" aria-hidden="true"></span>
              <span class="geno-eyelid geno-eyelid-right" aria-hidden="true"></span>
              <span class="geno-wave-sparkle" aria-hidden="true"></span>
            </span>
          </span>
        </button>
      </div>

      <!-- Minimized Compact Geno Icon Pill -->
      <button id="geno-mini-launcher" type="button" class="geno-mini-btn ${isMinimized ? '' : 'hidden'}" title="${esc(gt('geno.restoreAria'))}" aria-label="${esc(gt('geno.restoreAria'))}">
        <span class="geno-mini-avatar">
          <img src="${MASCOT_SRC}" alt="Geno" loading="lazy" decoding="async" />
        </span>
        <span>Geno AI</span>
        <span class="w-2 h-2 rounded-full bg-[#318F89]"></span>
      </button>
    `;

    document.body.appendChild(dock);

    // Wire events
    document.getElementById('geno-mascot-trigger').addEventListener('click', () => setOpen(!isOpen));
    document.getElementById('geno-minimize-trigger').addEventListener('click', (e) => { e.stopPropagation(); setMinimized(true); });
    document.getElementById('geno-panel-close').addEventListener('click', () => setOpen(false, true));
    document.getElementById('geno-mini-launcher').addEventListener('click', () => setMinimized(false));
    document.getElementById('geno-sound-toggle').addEventListener('click', toggleSound);
    document.getElementById('geno-new-chat-btn').addEventListener('click', startNewConversation);
    document.getElementById('geno-clear-chat-btn').addEventListener('click', startNewConversation);
    document.getElementById('geno-stop-btn').addEventListener('click', stopStreaming);

    document.getElementById('geno-expand-toggle').addEventListener('click', () => {
      isExpanded = !isExpanded;
      document.getElementById('geno-chat-panel')?.classList.toggle('is-expanded', isExpanded);
    });

    document.getElementById('geno-guide-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('geno-guide-input');
      const val = (input ? input.value : '').trim();
      if (!val) return;
      if (input) input.value = '';
      sendMessage(val);
    });

    document.getElementById('geno-bubble-close').addEventListener('click', (e) => { e.stopPropagation(); hideSpeechBubble(); });
    document.getElementById('geno-speech-bubble').addEventListener('click', () => setOpen(true));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) setOpen(false, true);
    });

    updateSoundButtonUI();
    renderQuickActionChips();

    // Welcoming wave + speech bubble on Homepage (and once per session on inner pages)
    if (!isMinimized) {
      let alreadyGreeted = false;
      try { alreadyGreeted = sessionStorage.getItem(SESSION_GREETED) === '1'; } catch (_) {}
      if (page === 'home' || !alreadyGreeted) {
        try { sessionStorage.setItem(SESSION_GREETED, '1'); } catch (_) {}
        setTimeout(() => {
          triggerBounce('is-greeting', 950);
          showSpeechBubble(gt('geno.bubbleGreeting'), page === 'home' ? 11000 : 8500);
        }, 550);
      }
    }

    window.addEventListener('genepharm:langchange', refreshLanguage);
  }

  window.GenePharmGeno = {
    mount,
    open: () => setOpen(true),
    close: () => setOpen(false, true),
    minimize: () => setMinimized(true),
    restore: () => setMinimized(false),
    sendMessage,
    newConversation: startNewConversation,
    react,
    refreshLanguage
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
