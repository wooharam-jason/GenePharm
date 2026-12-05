// ============================================================================
// GenePharm — Shared Translucent Biotech Navbar, EN | ID Language Switcher,
// Pill Search & Localized Global Footer
// ============================================================================

if (typeof tailwind !== 'undefined') {
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          clinical: {
            bg: '#F8FAFC',
            card: '#FFFFFF',
            border: '#E1ECEB',
            navy: '#20364D',
            navySoft: '#EAF4FA',
            teal: '#318F89',
            tealHover: '#267570',
            aqua: '#B9E2DF',
            mint: '#E5F5F0',
            slate: '#5E7387',
            muted: '#7C90A3'
          }
        },
        fontFamily: {
          heading: ['"Plus Jakarta Sans"', '"Inter"', 'sans-serif'],
          sans: ['"Inter"', 'sans-serif'],
          mono: ['"JetBrains Mono"', 'monospace']
        }
      }
    }
  };
}

// Helper safe lookup if i18n is loaded
function siteT(key, fallback) {
  if (typeof window.t === 'function') {
    const val = window.t(key);
    return val === key && fallback !== undefined ? fallback : val;
  }
  return fallback !== undefined ? fallback : key;
}

// Official GenePharm Brand SVG Mark (Deep Navy #20364D + Muted Teal #318F89)
function getGenePharmLogoSVG(sizeClass = 'w-10 h-10') {
  return `
    <svg class="${sizeClass} shrink-0" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#FFFFFF"/>
      <path d="M12.2 51.8 A28 28 0 0 1 51.8 12.2" stroke="#20364D" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M51.8 12.2 A28 28 0 0 1 12.2 51.8" stroke="#318F89" stroke-width="2.6" stroke-linecap="round"/>
      <g transform="rotate(-45 32 32)">
        <line x1="17.5" y1="26.5" x2="17.5" y2="32" stroke="#20364D" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="17.5" y1="32" x2="17.5" y2="37.5" stroke="#318F89" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="22.5" y1="24.2" x2="22.5" y2="32" stroke="#20364D" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="22.5" y1="32" x2="22.5" y2="39.8" stroke="#318F89" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="27.2" y1="26.6" x2="27.2" y2="32" stroke="#20364D" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="27.2" y1="32" x2="27.2" y2="37.4" stroke="#318F89" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="36.8" y1="26.6" x2="36.8" y2="32" stroke="#318F89" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="36.8" y1="32" x2="36.8" y2="37.4" stroke="#20364D" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="41.5" y1="24.2" x2="41.5" y2="32" stroke="#318F89" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="41.5" y1="32" x2="41.5" y2="39.8" stroke="#20364D" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="46.5" y1="26.5" x2="46.5" y2="32" stroke="#318F89" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="46.5" y1="32" x2="46.5" y2="37.5" stroke="#20364D" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M11.5 32 C16.5 21, 27 21, 32 32 C37 43, 47.5 43, 52.5 32" stroke="#20364D" stroke-width="3.1" stroke-linecap="round"/>
        <path d="M29.4 36.2 C30.6 34.4, 31.4 33.1, 32 32 C32.6 30.9, 33.4 29.6, 34.6 27.8" stroke="#FFFFFF" stroke-width="4.6" stroke-linecap="round"/>
        <path d="M11.5 32 C16.5 43, 27 43, 32 32 C37 21, 47.5 21, 52.5 32" stroke="#318F89" stroke-width="3.1" stroke-linecap="round"/>
      </g>
      <g transform="translate(18 18) rotate(-45)">
        <path d="M0 -6.4 C4.1 -3.1, 4.1 3.1, 0 6.4 C-4.1 3.1, -4.1 -3.1, 0 -6.4 Z" fill="#318F89"/>
        <path d="M0 -4.2 L0 5.9" stroke="#FFFFFF" stroke-width="1" stroke-linecap="round"/>
        <path d="M0 -0.5 L1.8 -2.1 M0 1.8 L-1.8 0.2" stroke="#FFFFFF" stroke-width="0.75" stroke-linecap="round" opacity="0.85"/>
      </g>
      <g transform="translate(46 46) rotate(135)">
        <path d="M0 -6.4 C4.1 -3.1, 4.1 3.1, 0 6.4 C-4.1 3.1, -4.1 -3.1, 0 -6.4 Z" fill="#318F89"/>
        <path d="M0 -4.2 L0 5.9" stroke="#FFFFFF" stroke-width="1" stroke-linecap="round"/>
        <path d="M0 -0.5 L1.8 -2.1 M0 1.8 L-1.8 0.2" stroke="#FFFFFF" stroke-width="0.75" stroke-linecap="round" opacity="0.85"/>
      </g>
    </svg>
  `;
}

// Global Pill Search Submit Handler (works across ALL pages)
function handleGlobalNavSearch(event) {
  event.preventDefault();
  const form = event.target;
  const input = form.querySelector('input[type="search"]');
  const query = (input ? input.value : '').trim();

  const dbInput = document.getElementById('disease-search-input');
  if (dbInput) {
    dbInput.value = query;
    dbInput.dispatchEvent(new Event('input', { bubbles: true }));
    dbInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  if (query) {
    window.location.href = `database.html?q=${encodeURIComponent(query)}`;
  } else {
    window.location.href = 'database.html';
  }
}

// Reusable Segmented Pill Language Switcher (EN | ID)
function getLanguageSwitcherHTML() {
  const cur = typeof window.getGenePharmLang === 'function' ? window.getGenePharmLang() : 'en';
  const activeCls = 'px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-[#318F89] text-white shadow-xs transition-all';
  const idleCls = 'px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold text-[#5E7387] hover:text-[#20364D] transition-all';

  return `
    <div class="inline-flex items-center p-0.5 rounded-full bg-white/90 border border-[#D4E6E4] shadow-xs shrink-0" role="group" data-i18n-aria="nav.langAria" aria-label="${siteT('nav.langAria', 'Select language')}">
      <button type="button" data-lang-switch="en" onclick="setGenePharmLang('en')" aria-pressed="${cur === 'en'}" class="${cur === 'en' ? activeCls : idleCls}">EN</button>
      <span class="text-[#CBE0DE] text-[10px] select-none px-0.5">|</span>
      <button type="button" data-lang-switch="id" onclick="setGenePharmLang('id')" aria-pressed="${cur === 'id'}" class="${cur === 'id' ? activeCls : idleCls}">ID</button>
    </div>
  `;
}

let _currentChromePage = 'home';

// Render Consistent Translucent Navigation Bar + EN | ID Switcher + Pill Search + Footer
function initGlobalChrome(activePage) {
  _currentChromePage = activePage || _currentChromePage;
  const navHost = document.getElementById('site-navbar');
  const footerHost = document.getElementById('site-footer');

  const navItems = [
    { id: 'home', key: 'nav.home', fallback: 'Home', href: 'index.html' },
    { id: 'database', key: 'nav.database', fallback: 'Database', href: 'database.html' },
    { id: 'simulator', key: 'nav.simulator', fallback: 'Simulator', href: 'simulator.html' },
    { id: 'knowledge', key: 'nav.resources', fallback: 'Resources', href: 'knowledge.html' },
    { id: 'about', key: 'nav.about', fallback: 'About', href: 'about.html' }
  ];

  if (navHost) {
    navHost.innerHTML = `
      <header id="site-header" class="no-print sticky top-0 z-40 site-header-glass">
        <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 h-[74px] flex items-center justify-between gap-3">
          <!-- Brand Logo (Left) -->
          <a href="index.html" class="flex items-center gap-3 group shrink-0" aria-label="GenePharm Explorer Home">
            <div class="transition-transform duration-200 group-hover:scale-105">
              ${getGenePharmLogoSVG('w-10 h-10')}
            </div>
            <div class="leading-none">
              <div class="font-heading font-extrabold text-[20px] tracking-tight">
                <span class="text-[#20364D]">Gene</span><span class="text-[#318F89]">Pharm</span>
              </div>
              <div data-i18n="nav.tagline" class="text-[8.5px] font-heading font-bold tracking-[0.19em] text-[#5E7387] uppercase mt-1">
                ${siteT('nav.tagline', 'GENETICS & PHARMACEUTICALS')}
              </div>
            </div>
          </a>

          <!-- Centered Clean Navigation Menu with Thin Teal Active Underline -->
          <nav class="hidden lg:flex items-center justify-center" aria-label="Primary Navigation">
            ${navItems.map(item => `
              <a href="${item.href}" data-i18n="${item.key}" class="nav-link ${activePage === item.id ? 'active' : ''}" ${activePage === item.id ? 'aria-current="page"' : ''}>
                ${siteT(item.key, item.fallback)}
              </a>
            `).join('')}
          </nav>

          <!-- Right: Pill Search Bar + EN | ID Switcher + Mobile Toggle -->
          <div class="flex items-center gap-2.5">
            <form onsubmit="handleGlobalNavSearch(event)" class="gp-search-wrap hidden md:flex items-center relative w-[200px] xl:w-[250px]" role="search">
              <svg class="gp-search-icon w-4 h-4 text-[#5E7387] absolute left-3.5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              <input
                type="search"
                id="global-nav-search"
                data-i18n-placeholder="nav.searchPlaceholder"
                data-i18n-aria="nav.searchAria"
                placeholder="${siteT('nav.searchPlaceholder', 'Search gene, drug, rsID...')}"
                aria-label="${siteT('nav.searchAria', 'Search GenePharm database')}"
                class="w-full pl-10 pr-4 py-2 rounded-full bg-white/90 border border-[#D4E6E4] text-xs text-[#20364D] placeholder-[#7C90A3] shadow-xs focus:outline-none focus:bg-white focus:border-[#318F89] transition"
              >
            </form>

            <!-- Compact EN | ID Segmented Language Switcher -->
            ${getLanguageSwitcherHTML()}

            <button
              type="button"
              id="mobile-menu-toggle"
              data-i18n-aria="nav.menuAria"
              aria-label="${siteT('nav.menuAria', 'Toggle Navigation Menu')}"
              aria-expanded="false"
              class="lg:hidden p-2.5 rounded-full bg-white/85 border border-[#D4E6E4] text-[#20364D] hover:bg-[#E8F6F5] transition"
            >
              <svg id="mobile-menu-icon-open" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
              <svg id="mobile-menu-icon-close" class="w-5 h-5 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Mobile Dropdown Navigation (Smooth Animated Grid Drawer) -->
        <div id="mobile-nav-drawer" class="gp-mobile-drawer lg:hidden border-t border-[#E1ECEB]/0 bg-white/95 backdrop-blur-xl shadow-xl">
          <div class="gp-mobile-drawer-inner">
            <div class="px-5 py-4 space-y-3 border-t border-[#E1ECEB]">
              <form onsubmit="handleGlobalNavSearch(event)" class="gp-search-wrap relative" role="search">
                <svg class="gp-search-icon w-4 h-4 text-[#5E7387] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
                <input
                  type="search"
                  data-i18n-placeholder="nav.searchPlaceholder"
                  data-i18n-aria="nav.searchAria"
                  placeholder="${siteT('nav.searchPlaceholder', 'Search gene, drug, rsID...')}"
                  aria-label="${siteT('nav.searchAria', 'Search GenePharm database')}"
                  class="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#F8FAFC] border border-[#D4E6E4] text-xs text-[#20364D] placeholder-[#7C90A3] focus:outline-none focus:bg-white focus:border-[#318F89] transition"
                >
              </form>
              <div class="space-y-1">
                ${navItems.map(item => `
                  <a href="${item.href}" data-i18n="${item.key}" class="block px-4 py-2.5 rounded-xl text-sm font-medium transition ${activePage === item.id ? 'bg-[#E8F6F5] text-[#318F89] font-semibold' : 'text-[#5E7387] hover:bg-[#F3F8F9] hover:text-[#20364D]'}">
                    ${siteT(item.key, item.fallback)}
                  </a>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </header>
    `;

    const headerEl = document.getElementById('site-header');
    if (headerEl) {
      const onScroll = () => {
        headerEl.classList.toggle('scrolled', window.scrollY > 12);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-nav-drawer');
    const iconOpen = document.getElementById('mobile-menu-icon-open');
    const iconClose = document.getElementById('mobile-menu-icon-close');

    if (toggleBtn && drawer) {
      const setDrawerOpen = (open) => {
        drawer.classList.toggle('is-open', open);
        toggleBtn.setAttribute('aria-expanded', String(open));
        if (iconOpen && iconClose) {
          iconOpen.classList.toggle('hidden', open);
          iconClose.classList.toggle('hidden', !open);
        }
      };
      toggleBtn.addEventListener('click', () => {
        setDrawerOpen(!drawer.classList.contains('is-open'));
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
          setDrawerOpen(false);
        }
      });
    }
  }

  if (footerHost) {
    footerHost.innerHTML = `
      <footer class="no-print bg-white border-t border-[#E1ECEB] mt-auto">
        <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-12">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-8 pb-9 border-b border-[#ECF3F4]">
            <!-- Brand & Summary -->
            <div class="md:col-span-5 space-y-3.5">
              <a href="index.html" class="inline-flex items-center gap-2.5">
                ${getGenePharmLogoSVG('w-9 h-9')}
                <div class="leading-none">
                  <div class="font-heading font-extrabold text-lg tracking-tight">
                    <span class="text-[#20364D]">Gene</span><span class="text-[#318F89]">Pharm</span>
                  </div>
                  <div data-i18n="nav.tagline" class="text-[8px] font-heading font-bold tracking-[0.19em] text-[#5E7387] uppercase mt-0.5">
                    ${siteT('nav.tagline', 'GENETICS & PHARMACEUTICALS')}
                  </div>
                </div>
              </a>
              <p data-i18n="footer.summary" class="text-[13px] text-[#5E7387] leading-relaxed max-w-md">
                ${siteT('footer.summary')}
              </p>
            </div>

            <!-- Quick Navigation -->
            <div class="md:col-span-3">
              <h3 data-i18n="footer.quickNav" class="font-heading font-bold text-xs uppercase tracking-wider text-[#20364D] mb-3.5">
                ${siteT('footer.quickNav', 'Quick Navigation')}
              </h3>
              <ul class="space-y-2.5 text-[13px]">
                <li><a href="index.html" data-i18n="footer.link.home" class="text-[#5E7387] hover:text-[#318F89] transition">${siteT('footer.link.home', 'Home')}</a></li>
                <li><a href="database.html" data-i18n="footer.link.database" class="text-[#5E7387] hover:text-[#318F89] transition">${siteT('footer.link.database', 'Explore Database')}</a></li>
                <li><a href="simulator.html" data-i18n="footer.link.simulator" class="text-[#5E7387] hover:text-[#318F89] transition">${siteT('footer.link.simulator', 'Virtual Patient Simulator')}</a></li>
                <li><a href="knowledge.html" data-i18n="footer.link.resources" class="text-[#5E7387] hover:text-[#318F89] transition">${siteT('footer.link.resources', 'Knowledge Center & Resources')}</a></li>
                <li><a href="about.html" data-i18n="footer.link.about" class="text-[#5E7387] hover:text-[#318F89] transition">${siteT('footer.link.about', 'About & Scientific Sources')}</a></li>
              </ul>
            </div>

            <!-- Scientific Disclaimer -->
            <div class="md:col-span-4">
              <h3 data-i18n="footer.disclaimerTitle" class="font-heading font-bold text-xs uppercase tracking-wider text-[#20364D] mb-3.5">
                ${siteT('footer.disclaimerTitle', 'Scientific & Educational Disclaimer')}
              </h3>
              <div data-i18n="footer.disclaimerBody" class="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E1ECEB] text-xs text-[#5E7387] leading-relaxed">
                ${siteT('footer.disclaimerBody')}
              </div>
            </div>
          </div>

          <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11.5px] text-[#7C90A3] font-mono">
            <span data-i18n="footer.copyright">${siteT('footer.copyright')}</span>
            <span data-i18n="footer.standards">${siteT('footer.standards')}</span>
          </div>
        </div>
      </footer>
    `;
  }

  // Apply static i18n translations across the entire page once global chrome is mounted
  if (window.GenePharmI18n && typeof window.GenePharmI18n.applyTranslations === 'function') {
    window.GenePharmI18n.applyTranslations(document);
    window.GenePharmI18n.updateLanguageSwitchers();
  }

  // Mount global UX refinements (page transitions, scroll-spy, accordions, back-to-top)
  if (window.GenePharmUX && typeof window.GenePharmUX.init === 'function') {
    window.GenePharmUX.init();
  }
}

// ============================================================================
// GenePharmUX — Lightweight Global UX & Interaction Refinement Engine
// - Seamless bfcache-safe page transitions
// - Progressive disclosure (Read More / Show Less) without modifying content
// - Smooth collapsible section accordions (expanded by default, print-safe)
// - Scroll-spy for section jump pills, subtle reveal, & back-to-top pill
// ============================================================================
(function () {
  let uxInitialized = false;
  let routeBarEl = null;

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function ensureRouteBar() {
    if (routeBarEl) return routeBarEl;
    routeBarEl = document.createElement('div');
    routeBarEl.className = 'gp-route-bar no-print';
    routeBarEl.setAttribute('aria-hidden', 'true');
    document.body.appendChild(routeBarEl);
    return routeBarEl;
  }

  function initSeamlessPageTransitions() {
    // Always restore clean visible state on bfcache back/forward
    window.addEventListener('pageshow', () => {
      document.body.classList.remove('gp-page-leaving');
      if (routeBarEl) routeBarEl.classList.remove('active');
    });

    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:') || rawHref.startsWith('javascript:')) return;

      let targetUrl;
      try {
        targetUrl = new URL(rawHref, window.location.href);
      } catch (_) {
        return;
      }

      // Only animate same-origin HTML page navigations (different pathname or query)
      if (targetUrl.origin !== window.location.origin) return;
      if (targetUrl.pathname === window.location.pathname && targetUrl.search === window.location.search) return;

      if (prefersReducedMotion()) return;

      e.preventDefault();
      const bar = ensureRouteBar();
      bar.classList.add('active');
      document.body.classList.add('gp-page-leaving');

      setTimeout(() => {
        window.location.href = targetUrl.href;
      }, 135);
    });
  }

  function initBackToTop() {
    if (document.getElementById('gp-back-to-top')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'gp-back-to-top';
    btn.className = 'gp-back-top no-print';
    btn.setAttribute('data-i18n-aria', 'ux.backToTop');
    btn.setAttribute('aria-label', siteT('ux.backToTop', 'Back to top'));
    btn.innerHTML = `
      <svg class="w-3.5 h-3.5 text-[#318F89]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M5 15l7-7 7 7"/>
      </svg>
      <span data-i18n="ux.backToTop">${siteT('ux.backToTop', 'Back to top')}</span>
    `;
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
    document.body.appendChild(btn);

    const onScroll = () => {
      btn.classList.toggle('is-visible', window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initJumpPillScrollSpy() {
    const pills = Array.from(document.querySelectorAll('a.jump-pill[href^="#"]'));
    if (!pills.length || typeof IntersectionObserver === 'undefined') return;

    const pairs = pills
      .map(pill => {
        const id = pill.getAttribute('href').slice(1);
        const target = document.getElementById(id);
        return target ? { pill, target } : null;
      })
      .filter(Boolean);

    if (!pairs.length) return;

    let activePill = pairs[0].pill;
    const setActive = (nextPill) => {
      if (!nextPill || activePill === nextPill) return;
      pairs.forEach(p => p.pill.classList.remove('is-active'));
      nextPill.classList.add('is-active');
      activePill = nextPill;
    };
    pairs[0].pill.classList.add('is-active');

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length > 0) {
        const match = pairs.find(p => p.target === visible[0].target);
        if (match) setActive(match.pill);
      }
    }, { rootMargin: '-18% 0px -65% 0px', threshold: 0.01 });

    pairs.forEach(p => observer.observe(p.target));
  }

  function initScrollReveal() {
    const els = Array.from(document.querySelectorAll('.gp-reveal'));
    if (!els.length) return;
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      els.forEach(el => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.04 });

    els.forEach(el => observer.observe(el));
  }

  function initSearchShortcut() {
    document.addEventListener('keydown', (e) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (document.activeElement && document.activeElement.isContentEditable)) return;

      const target = document.getElementById('disease-search-input') || document.getElementById('global-nav-search');
      if (target) {
        e.preventDefault();
        target.focus();
        target.select();
      }
    });
  }

  // Smooth Collapsible Section Accordions (all open by default; print expands 100%)
  function initSectionAccordions(root = document) {
    const sections = Array.from(root.querySelectorAll('[data-accordion-section]'));
    sections.forEach(section => {
      if (section.dataset.gpAccordionReady === '1') return;
      const header = section.querySelector(':scope > .sci-section-header');
      if (!header) return;

      const bodyNodes = Array.from(section.children).filter(child => child !== header);
      if (!bodyNodes.length) return;

      const bodyWrap = document.createElement('div');
      bodyWrap.className = 'gp-accordion-body';
      const innerWrap = document.createElement('div');
      innerWrap.className = 'gp-accordion-inner';
      bodyNodes.forEach(node => innerWrap.appendChild(node));
      bodyWrap.appendChild(innerWrap);
      section.appendChild(bodyWrap);

      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'gp-section-toggle-btn no-print shrink-0';
      toggleBtn.setAttribute('aria-expanded', 'true');
      toggleBtn.setAttribute('data-accordion-toggle', '1');
      toggleBtn.title = siteT('ux.collapseSection', 'Collapse section');
      toggleBtn.setAttribute('aria-label', siteT('ux.collapseSection', 'Collapse section'));
      toggleBtn.innerHTML = `
        <svg class="gp-chevron w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
        </svg>
      `;

      const rightGroup = document.createElement('div');
      rightGroup.className = 'flex items-center gap-2 shrink-0';
      const lastHeaderChild = header.children.length > 1 ? header.lastElementChild : null;
      if (lastHeaderChild) {
        header.insertBefore(rightGroup, lastHeaderChild);
        rightGroup.appendChild(lastHeaderChild);
      } else {
        header.appendChild(rightGroup);
      }
      rightGroup.appendChild(toggleBtn);

      toggleBtn.addEventListener('click', () => {
        const collapsed = bodyWrap.classList.toggle('is-collapsed');
        const chevron = toggleBtn.querySelector('.gp-chevron');
        if (chevron) chevron.classList.toggle('is-rotated', collapsed);
        toggleBtn.setAttribute('aria-expanded', String(!collapsed));
        const labelKey = collapsed ? 'ux.expandSection' : 'ux.collapseSection';
        const label = siteT(labelKey, collapsed ? 'Expand section' : 'Collapse section');
        toggleBtn.title = label;
        toggleBtn.setAttribute('aria-label', label);
      });

      section.dataset.gpAccordionReady = '1';
    });
  }

  // Non-destructive Read More / Show Less for dense scientific prose
  function applyReadMore(root = document, opts = {}) {
    const charLimit = opts.charLimit || 280;
    const collapsedPx = opts.collapsedPx || 108;
    const targets = Array.from(root.querySelectorAll('[data-readmore]'));

    targets.forEach(el => {
      // Remove any previous button placed right after el
      const next = el.nextElementSibling;
      if (next && next.classList.contains('gp-readmore-btn')) {
        next.remove();
      }
      el.classList.remove('gp-readmore-clip', 'is-clamped', 'is-expanded');
      el.style.maxHeight = '';

      const textLen = (el.textContent || '').trim().length;
      const limit = parseInt(el.getAttribute('data-readmore-limit') || '', 10) || charLimit;
      const clampHeight = parseInt(el.getAttribute('data-readmore-height') || '', 10) || collapsedPx;
      const fadeBg = el.getAttribute('data-readmore-bg');
      if (fadeBg) el.style.setProperty('--gp-fade-bg', fadeBg);

      if (textLen <= limit) return;

      el.classList.add('gp-readmore-clip', 'is-clamped');
      el.style.maxHeight = clampHeight + 'px';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gp-readmore-btn no-print';
      btn.setAttribute('aria-expanded', 'false');
      const setBtnLabel = (expanded) => {
        const label = expanded ? siteT('ux.showLess', 'Show less') : siteT('ux.readMore', 'Read more');
        btn.innerHTML = `
          <span>${label}</span>
          <svg class="gp-chevron w-3 h-3 ${expanded ? 'is-rotated' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M19 9l-7 7-7-7"/>
          </svg>
        `;
      };
      setBtnLabel(false);

      btn.addEventListener('click', () => {
        const isExpanded = btn.getAttribute('aria-expanded') === 'true';
        if (isExpanded) {
          el.style.maxHeight = el.scrollHeight + 'px';
          requestAnimationFrame(() => {
            el.classList.remove('is-expanded');
            el.classList.add('is-clamped');
            el.style.maxHeight = clampHeight + 'px';
          });
          btn.setAttribute('aria-expanded', 'false');
          setBtnLabel(false);
        } else {
          el.classList.remove('is-clamped');
          el.classList.add('is-expanded');
          el.style.maxHeight = (el.scrollHeight + 24) + 'px';
          btn.setAttribute('aria-expanded', 'true');
          setBtnLabel(true);
          setTimeout(() => {
            if (btn.getAttribute('aria-expanded') === 'true') {
              el.style.maxHeight = 'none';
            }
          }, 340);
        }
      });

      el.insertAdjacentElement('afterend', btn);
    });
  }

  function refreshUXLanguage() {
    document.querySelectorAll('.gp-readmore-btn').forEach(btn => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const label = expanded ? siteT('ux.showLess', 'Show less') : siteT('ux.readMore', 'Read more');
      const span = btn.querySelector('span');
      if (span) span.textContent = label;
    });
    document.querySelectorAll('[data-accordion-toggle="1"]').forEach(btn => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const label = expanded ? siteT('ux.collapseSection', 'Collapse section') : siteT('ux.expandSection', 'Expand section');
      btn.title = label;
      btn.setAttribute('aria-label', label);
    });
  }

  function triggerSwapFade(el) {
    if (!el || prefersReducedMotion()) return;
    el.classList.remove('gp-swap-fade');
    void el.offsetWidth;
    el.classList.add('gp-swap-fade');
  }

  function init() {
    if (uxInitialized) return;
    uxInitialized = true;
    initSeamlessPageTransitions();
    initBackToTop();
    initJumpPillScrollSpy();
    initScrollReveal();
    initSearchShortcut();
    initSectionAccordions(document);

    window.addEventListener('genepharm:langchange', () => {
      refreshUXLanguage();
    });
  }

  window.GenePharmUX = {
    init,
    applyReadMore,
    initSectionAccordions,
    refreshUXLanguage,
    triggerSwapFade
  };
})();
