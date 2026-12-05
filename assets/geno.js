// ============================================================================
// GENO — Official GenePharm Floating Mascot & Interactive Lab Guide
// Preserves original mascot artwork (assets/geno-mascot.png), lightweight CSS
// character animations, glassmorphism website guide panel, bilingual EN/ID,
// and optional Web Audio feedback (OFF by default, never auto-plays).
// ============================================================================
(function () {
  const MASCOT_SRC = 'assets/geno-mascot.png?v=3';
  const STORAGE_MINIMIZED = 'genepharm_geno_minimized';
  const STORAGE_SOUND = 'genepharm_geno_sound';
  const SESSION_GREETED = 'genepharm_geno_greeted';

  // Compact curated index of all 20 GenePharm monographs for instant navigation from ANY page
  const CURATED_INDEX = [
    { id: 'clopidogrel-resistance', gene: 'CYP2C19', drug: 'Clopidogrel', keywords: 'clopidogrel plavix cyp2c19 antiplatelet acs stent' },
    { id: 'breast-ovarian-cancer', gene: 'BRCA1 / BRCA2', drug: 'Olaparib', keywords: 'olaparib lynparza brca1 brca2 parp breast ovarian cancer' },
    { id: 'cystic-fibrosis', gene: 'CFTR', drug: 'Ivacaftor', keywords: 'ivacaftor kalydeco cftr cystic fibrosis g551d f508del' },
    { id: 'warfarin-sensitivity', gene: 'VKORC1 / CYP2C9', drug: 'Warfarin', keywords: 'warfarin coumadin vkorc1 cyp2c9 inr bleeding anticoagulant' },
    { id: 'fluorouracil-toxicity', gene: 'DPYD', drug: '5-Fluorouracil', keywords: 'fluorouracil 5-fu 5fu capecitabine dpyd dpd toxicity' },
    { id: 'abacavir-hypersensitivity', gene: 'HLA-B*57:01', drug: 'Abacavir', keywords: 'abacavir ziagen hla-b*57:01 hla 5701 hypersensitivity hiv' },
    { id: 'simvastatin-myopathy', gene: 'SLCO1B1', drug: 'Simvastatin', keywords: 'simvastatin zocor statin slco1b1 myopathy muscle' },
    { id: 'epilepsy-carbamazepine', gene: 'HLA-B*15:02', drug: 'Carbamazepine', keywords: 'carbamazepine tegretol hla-b*15:02 1502 sjs ten epilepsy' },
    { id: 'gout-allopurinol', gene: 'HLA-B*58:01', drug: 'Allopurinol', keywords: 'allopurinol zyloprim hla-b*58:01 5801 gout scar' },
    { id: 'depression-escitalopram', gene: 'CYP2C19', drug: 'Escitalopram', keywords: 'escitalopram lexapro ssri depression cyp2c19' },
    { id: 'gerd-omeprazole', gene: 'CYP2C19', drug: 'Omeprazole', keywords: 'omeprazole prilosec ppi gerd ulcer cyp2c19' },
    { id: 'breast-cancer-tamoxifen', gene: 'CYP2D6', drug: 'Tamoxifen', keywords: 'tamoxifen nolvadex cyp2d6 endoxifen breast cancer' },
    { id: 'pain-codeine', gene: 'CYP2D6', drug: 'Codeine', keywords: 'codeine morphine cyp2d6 analgesic pain opioid' },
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
  let isMinimized = false;
  let soundEnabled = false; // Strictly OFF by default
  let audioCtx = null;
  let bubbleTimer = null;
  let lastReactAt = 0;
  let typingTimer = null;

  function gt(key, params) {
    if (typeof window.t === 'function') {
      return window.t(key, params);
    }
    return key;
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadPrefs() {
    try {
      isMinimized = localStorage.getItem(STORAGE_MINIMIZED) === '1';
      soundEnabled = localStorage.getItem(STORAGE_SOUND) === 'on';
    } catch (_) {
      isMinimized = false;
      soundEnabled = false;
    }
  }

  // Gentle synthesized Web Audio tones (ONLY played after explicit user unmute)
  function playSoftTone(type) {
    if (!soundEnabled) return;
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    try {
      if (!audioCtx) audioCtx = new AudioCtor();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;

      const scheduleNote = (freq, startOffset, duration, peakGain) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + startOffset);
        gain.gain.setValueAtTime(0.0001, now + startOffset);
        gain.gain.exponentialRampToValueAtTime(peakGain, now + startOffset + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + startOffset);
        osc.stop(now + startOffset + duration + 0.02);
      };

      if (type === 'greet' || type === 'open') {
        scheduleNote(587.33, 0, 0.16, 0.045);    // D5 soft bell
        scheduleNote(880.0, 0.08, 0.22, 0.04);   // A5 harmonic
      } else {
        scheduleNote(740.0, 0, 0.09, 0.032);     // Subtle click blip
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
      bubbleTimer = setTimeout(() => {
        bubble.classList.remove('is-visible');
      }, autoHideMs);
    }
  }

  function hideSpeechBubble() {
    const bubble = document.getElementById('geno-speech-bubble');
    if (bubble) bubble.classList.remove('is-visible');
    if (bubbleTimer) clearTimeout(bubbleTimer);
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
    try {
      localStorage.setItem(STORAGE_SOUND, soundEnabled ? 'on' : 'off');
    } catch (_) {}
    updateSoundButtonUI();
    if (soundEnabled) playSoftTone('open');
    if (typeof window.showToast === 'function') {
      window.showToast(soundEnabled ? gt('geno.soundEnabledToast') : gt('geno.soundMutedToast'), 'info');
    }
  }

  function setMinimized(minimized) {
    isMinimized = Boolean(minimized);
    try {
      localStorage.setItem(STORAGE_MINIMIZED, isMinimized ? '1' : '0');
    } catch (_) {}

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
      const msgBox = document.getElementById('geno-messages');
      if (msgBox && msgBox.children.length === 0) {
        appendBotMessage(gt('geno.chatGreeting'));
      }
      setTimeout(() => {
        const input = document.getElementById('geno-guide-input');
        if (input && window.innerWidth >= 768) input.focus();
      }, 220);
    }
  }

  function appendUserMessage(text) {
    const msgBox = document.getElementById('geno-messages');
    if (!msgBox) return;
    const div = document.createElement('div');
    div.className = 'geno-msg geno-msg-user';
    div.textContent = text;
    msgBox.appendChild(div);
    msgBox.scrollTop = msgBox.scrollHeight;
  }

  function appendBotMessage(text, actions = []) {
    const msgBox = document.getElementById('geno-messages');
    if (!msgBox) return;
    const wrap = document.createElement('div');
    wrap.className = 'geno-msg geno-msg-bot space-y-2';

    const p = document.createElement('div');
    p.textContent = text;
    wrap.appendChild(p);

    if (actions.length > 0) {
      const btnRow = document.createElement('div');
      btnRow.className = 'flex flex-wrap gap-1.5 pt-1';
      actions.forEach(act => {
        const a = document.createElement('a');
        a.href = act.href;
        a.className = 'inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#318F89] hover:bg-[#267570] text-white text-[11px] font-semibold transition shadow-xs';
        a.textContent = act.label;
        if (act.onClick) {
          a.addEventListener('click', (e) => {
            act.onClick(e);
          });
        }
        btnRow.appendChild(a);
      });
      wrap.appendChild(btnRow);
    }

    msgBox.appendChild(wrap);
    msgBox.scrollTop = msgBox.scrollHeight;
  }

  function showTypingThenReply(replyFn) {
    const msgBox = document.getElementById('geno-messages');
    if (!msgBox) return;
    if (typingTimer) clearTimeout(typingTimer);

    const existing = document.getElementById('geno-typing-bubble');
    if (existing) existing.remove();

    const typingEl = document.createElement('div');
    typingEl.id = 'geno-typing-bubble';
    typingEl.className = 'geno-msg geno-msg-bot inline-flex items-center gap-1.5 py-2.5';
    typingEl.setAttribute('aria-label', gt('geno.typing'));
    typingEl.innerHTML = '<span class="geno-typing-dot"></span><span class="geno-typing-dot"></span><span class="geno-typing-dot"></span>';
    msgBox.appendChild(typingEl);
    msgBox.scrollTop = msgBox.scrollHeight;

    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    typingTimer = setTimeout(() => {
      typingEl.remove();
      replyFn();
    }, reduced ? 40 : 320);
  }

  function handleQuickAction(actionKey) {
    playSoftTone('click');
    triggerBounce('is-clicked', 400);

    const map = {
      database: {
        userLabel: gt('geno.qa.database'),
        reply: gt('geno.reply.database'),
        actions: [{ label: gt('geno.reply.databaseCta'), href: 'database.html' }]
      },
      learn: {
        userLabel: gt('geno.qa.learn'),
        reply: gt('geno.reply.learn'),
        actions: [{ label: gt('geno.reply.learnCta'), href: 'knowledge.html' }]
      },
      simulator: {
        userLabel: gt('geno.qa.simulator'),
        reply: gt('geno.reply.simulator'),
        actions: [{ label: gt('geno.reply.simulatorCta'), href: 'simulator.html' }]
      },
      about: {
        userLabel: gt('geno.qa.about'),
        reply: gt('geno.reply.about'),
        actions: [{ label: gt('geno.reply.aboutCta'), href: 'about.html' }]
      },
      howTo: {
        userLabel: gt('geno.qa.howTo'),
        reply: gt('geno.reply.howTo'),
        actions: []
      },
      findDrug: {
        userLabel: gt('geno.qa.findDrug'),
        reply: gt('geno.reply.findDrug'),
        actions: [{ label: gt('geno.reply.databaseCta'), href: 'database.html' }]
      }
    };

    const item = map[actionKey];
    if (!item) return;
    appendUserMessage(item.userLabel);
    showTypingThenReply(() => appendBotMessage(item.reply, item.actions));
  }

  function handleGuideSubmit(event) {
    event.preventDefault();
    const input = document.getElementById('geno-guide-input');
    const raw = (input ? input.value : '').trim();
    if (!raw) return;
    if (input) input.value = '';

    playSoftTone('click');
    triggerBounce('is-clicked', 380);
    appendUserMessage(raw);

    const q = raw.toLowerCase();
    showTypingThenReply(() => {
      // 1. Search across all 20 curated monographs
      const matches = CURATED_INDEX.filter(item =>
        item.gene.toLowerCase().includes(q) ||
        item.drug.toLowerCase().includes(q) ||
        item.keywords.includes(q) ||
        q.split(/\s+/).some(tok => tok.length >= 3 && item.keywords.includes(tok))
      );

      if (matches.length > 0) {
        const top = matches.slice(0, 4);
        const actions = top.map(m => ({
          label: `${m.gene} · ${m.drug} →`,
          href: `database.html?id=${encodeURIComponent(m.id)}`,
          onClick: (e) => {
            if (detectCurrentPage() === 'database' && typeof window.selectDisease === 'function') {
              e.preventDefault();
              window.selectDisease(m.id, true);
              setOpen(false, true);
            }
          }
        }));
        appendBotMessage(gt('geno.reply.matchFound', { count: matches.length }), actions);
        return;
      }

      // 2. Match platform feature keywords
      if (/\b(sim|simulator|simulasi|pasien|patient|pathway|jalur)\b/i.test(q)) {
        appendBotMessage(gt('geno.reply.simulator'), [{ label: gt('geno.reply.simulatorCta'), href: 'simulator.html' }]);
        return;
      }
      if (/\b(quiz|kuis|case|kasus|learn|belajar|knowledge|pengetahuan|cpic|snp|metabolizer)\b/i.test(q)) {
        appendBotMessage(gt('geno.reply.learn'), [{ label: gt('geno.reply.learnCta'), href: 'knowledge.html' }]);
        return;
      }
      if (/\b(3d|2d|smiles|pubchem|database|basis data|molekul|molecule|api|print|export)\b/i.test(q)) {
        appendBotMessage(gt('geno.reply.database'), [{ label: gt('geno.reply.databaseCta'), href: 'database.html' }]);
        return;
      }
      if (/\b(about|tentang|source|sumber|pmid|doi|disclaimer)\b/i.test(q)) {
        appendBotMessage(gt('geno.reply.about'), [{ label: gt('geno.reply.aboutCta'), href: 'about.html' }]);
        return;
      }
      if (/\b(help|cara|how|guide|panduan|shortcut|bahasa|language)\b/i.test(q)) {
        appendBotMessage(gt('geno.reply.howTo'));
        return;
      }

      // 3. Honest fallback (clearly pre-configured guide, not AI)
      appendBotMessage(gt('geno.reply.noMatch'), [
        { label: gt('geno.qa.database'), href: 'database.html' },
        { label: gt('geno.qa.simulator'), href: 'simulator.html' }
      ]);
    });
  }

  function renderQuickActionChips() {
    const container = document.getElementById('geno-quick-actions');
    if (!container) return;
    const chips = [
      { key: 'database', label: gt('geno.qa.database') },
      { key: 'learn', label: gt('geno.qa.learn') },
      { key: 'simulator', label: gt('geno.qa.simulator') },
      { key: 'about', label: gt('geno.qa.about') },
      { key: 'howTo', label: gt('geno.qa.howTo') },
      { key: 'findDrug', label: gt('geno.qa.findDrug') }
    ];
    container.innerHTML = chips.map(ch => `
      <button type="button" data-geno-qa="${ch.key}" class="geno-qa-chip">
        <span>${esc(ch.label)}</span>
      </button>
    `).join('');
    container.querySelectorAll('[data-geno-qa]').forEach(btn => {
      btn.addEventListener('click', () => handleQuickAction(btn.getAttribute('data-geno-qa')));
    });
  }

  function refreshLanguage() {
    const roleEl = document.getElementById('geno-panel-role');
    if (roleEl) roleEl.textContent = gt('geno.role');
    const noteEl = document.getElementById('geno-guide-note');
    if (noteEl) noteEl.textContent = gt('geno.guideNote');
    const input = document.getElementById('geno-guide-input');
    if (input) input.placeholder = gt('geno.inputPlaceholder');
    const minBtn = document.getElementById('geno-minimize-trigger');
    if (minBtn) {
      minBtn.title = gt('geno.minimizeAria');
      minBtn.setAttribute('aria-label', gt('geno.minimizeAria'));
    }
    const miniBtn = document.getElementById('geno-mini-launcher');
    if (miniBtn) {
      miniBtn.title = gt('geno.restoreAria');
      miniBtn.setAttribute('aria-label', gt('geno.restoreAria'));
    }
    const closeBtn = document.getElementById('geno-panel-close');
    if (closeBtn) {
      closeBtn.title = gt('geno.closeAria');
      closeBtn.setAttribute('aria-label', gt('geno.closeAria'));
    }
    updateSoundButtonUI();
    renderQuickActionChips();

    // Update initial greeting message if conversation only has the initial welcome message
    const msgBox = document.getElementById('geno-messages');
    if (msgBox && msgBox.children.length === 1 && msgBox.firstElementChild.classList.contains('geno-msg-bot')) {
      const firstText = msgBox.firstElementChild.firstElementChild;
      if (firstText) firstText.textContent = gt('geno.chatGreeting');
    }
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
    loadPrefs();

    const page = detectCurrentPage();
    const dock = document.createElement('div');
    dock.id = 'geno-assistant-dock';
    dock.className = `geno-dock no-print${page === 'home' ? ' geno-home' : ''}`;
    dock.innerHTML = `
      <!-- Glassmorphism Interactive Lab Guide Panel -->
      <section id="geno-chat-panel" class="geno-panel" role="dialog" aria-label="Geno Lab Assistant">
        <div class="geno-panel-header">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="geno-header-avatar">
              <img src="${MASCOT_SRC}" alt="Geno" loading="lazy" decoding="async" />
            </div>
            <div class="min-w-0">
              <div class="flex items-center gap-1.5">
                <span class="font-heading font-extrabold text-sm text-[#20364D]">Geno</span>
                <span class="w-2 h-2 rounded-full bg-[#318F89]"></span>
              </div>
              <div id="geno-panel-role" class="text-[10.5px] font-mono text-[#5E7387] truncate">${esc(gt('geno.role'))}</div>
            </div>
          </div>

          <div class="flex items-center gap-1 shrink-0">
            <button id="geno-sound-toggle" type="button" class="w-7 h-7 rounded-full inline-flex items-center justify-center text-[#5E7387] hover:text-[#1D5E5A] hover:bg-white/80 transition" aria-pressed="false">
              <svg data-sound-on class="hidden w-3.5 h-3.5 text-[#318F89]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072M18.364 5.636a9 9 0 010 12.728M11 5L6 9H3v6h3l5 4V5z"/>
              </svg>
              <svg data-sound-off class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"/>
              </svg>
            </button>
            <button id="geno-panel-min" type="button" class="w-7 h-7 rounded-full inline-flex items-center justify-center text-[#5E7387] hover:text-[#20364D] hover:bg-white/80 transition" title="${esc(gt('geno.minimizeAria'))}" aria-label="${esc(gt('geno.minimizeAria'))}">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M20 12H4"/>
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

        <div class="px-3.5 pt-2.5 pb-2 border-t border-[#E6F1F0] bg-[#F8FCFC]/85 space-y-2">
          <div id="geno-quick-actions" class="flex flex-wrap gap-1.5"></div>
          <form id="geno-guide-form" class="flex items-center gap-1.5">
            <input
              id="geno-guide-input"
              type="text"
              autocomplete="off"
              placeholder="${esc(gt('geno.inputPlaceholder'))}"
              class="flex-1 min-w-0 px-3 py-1.5 rounded-full bg-white border border-[#CFE6E4] text-xs text-[#20364D] placeholder-[#7C90A3] focus:outline-none focus:border-[#318F89] transition"
            />
            <button type="submit" aria-label="${esc(gt('geno.sendAria'))}" class="w-8 h-8 rounded-full bg-[#318F89] hover:bg-[#267570] text-white inline-flex items-center justify-center shrink-0 shadow-xs transition">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M5 12h14M13 5l7 7-7 7"/>
              </svg>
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

      <!-- Full Floating Geno Mascot Stage -->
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
              <img src="${MASCOT_SRC}" alt="Geno — GenePharm Lab Assistant" class="geno-img" decoding="async" />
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
        <span>Geno</span>
        <span class="w-2 h-2 rounded-full bg-[#318F89]"></span>
      </button>
    `;

    document.body.appendChild(dock);

    // Wire events
    document.getElementById('geno-mascot-trigger').addEventListener('click', () => {
      setOpen(!isOpen);
    });
    document.getElementById('geno-minimize-trigger').addEventListener('click', (e) => {
      e.stopPropagation();
      setMinimized(true);
    });
    document.getElementById('geno-panel-min').addEventListener('click', () => {
      setMinimized(true);
    });
    document.getElementById('geno-panel-close').addEventListener('click', () => {
      setOpen(false, true);
    });
    document.getElementById('geno-mini-launcher').addEventListener('click', () => {
      setMinimized(false);
    });
    document.getElementById('geno-sound-toggle').addEventListener('click', toggleSound);
    document.getElementById('geno-guide-form').addEventListener('submit', handleGuideSubmit);

    document.getElementById('geno-bubble-close').addEventListener('click', (e) => {
      e.stopPropagation();
      hideSpeechBubble();
    });
    document.getElementById('geno-speech-bubble').addEventListener('click', () => {
      setOpen(true);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) {
        setOpen(false, true);
      }
    });

    updateSoundButtonUI();
    renderQuickActionChips();

    // Welcoming greeting wave + speech bubble (always welcomes on Homepage; once per session on inner pages)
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
    react,
    refreshLanguage
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();

