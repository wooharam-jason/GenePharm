// ==========================================================
// GenePharm Explorer — Shared Navigation, Logo & Site Chrome
// ==========================================================

// Tailwind shared palette configuration
if (typeof tailwind !== 'undefined') {
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          clinical: {
            bg: '#F5F8FA',
            card: '#FFFFFF',
            border: '#D8E4EA',
            navy: '#0F3B5C',
            navySoft: '#EDF3F7',
            teal: '#168C75',
            tealHover: '#11705D',
            mint: '#E8F5F2',
            slate: '#4A6572',
            muted: '#647C88'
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

// Reusable Official GenePharm Inline SVG Mark (Circle + Diagonal Navy/Teal DNA + 2 Small Leaves, No Capsule)
function getGenePharmLogoSVG(sizeClass = 'w-10 h-10') {
  return `
    <svg class="${sizeClass} shrink-0" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#FFFFFF"/>
      <path d="M12.2 51.8 A28 28 0 0 1 51.8 12.2" stroke="#0F3B5C" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M51.8 12.2 A28 28 0 0 1 12.2 51.8" stroke="#168C75" stroke-width="2.6" stroke-linecap="round"/>
      <g transform="rotate(-45 32 32)">
        <line x1="17.5" y1="26.5" x2="17.5" y2="32" stroke="#0F3B5C" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="17.5" y1="32" x2="17.5" y2="37.5" stroke="#168C75" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="22.5" y1="24.2" x2="22.5" y2="32" stroke="#0F3B5C" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="22.5" y1="32" x2="22.5" y2="39.8" stroke="#168C75" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="27.2" y1="26.6" x2="27.2" y2="32" stroke="#0F3B5C" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="27.2" y1="32" x2="27.2" y2="37.4" stroke="#168C75" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="36.8" y1="26.6" x2="36.8" y2="32" stroke="#168C75" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="36.8" y1="32" x2="36.8" y2="37.4" stroke="#0F3B5C" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="41.5" y1="24.2" x2="41.5" y2="32" stroke="#168C75" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="41.5" y1="32" x2="41.5" y2="39.8" stroke="#0F3B5C" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="46.5" y1="26.5" x2="46.5" y2="32" stroke="#168C75" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="46.5" y1="32" x2="46.5" y2="37.5" stroke="#0F3B5C" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M11.5 32 C16.5 21, 27 21, 32 32 C37 43, 47.5 43, 52.5 32" stroke="#0F3B5C" stroke-width="3.1" stroke-linecap="round"/>
        <path d="M29.4 36.2 C30.6 34.4, 31.4 33.1, 32 32 C32.6 30.9, 33.4 29.6, 34.6 27.8" stroke="#FFFFFF" stroke-width="4.6" stroke-linecap="round"/>
        <path d="M11.5 32 C16.5 43, 27 43, 32 32 C37 21, 47.5 21, 52.5 32" stroke="#168C75" stroke-width="3.1" stroke-linecap="round"/>
      </g>
      <g transform="translate(18 18) rotate(-45)">
        <path d="M0 -6.4 C4.1 -3.1, 4.1 3.1, 0 6.4 C-4.1 3.1, -4.1 -3.1, 0 -6.4 Z" fill="#168C75"/>
        <path d="M0 -4.2 L0 5.9" stroke="#FFFFFF" stroke-width="1" stroke-linecap="round"/>
        <path d="M0 -0.5 L1.8 -2.1 M0 1.8 L-1.8 0.2" stroke="#FFFFFF" stroke-width="0.75" stroke-linecap="round" opacity="0.85"/>
      </g>
      <g transform="translate(46 46) rotate(135)">
        <path d="M0 -6.4 C4.1 -3.1, 4.1 3.1, 0 6.4 C-4.1 3.1, -4.1 -3.1, 0 -6.4 Z" fill="#168C75"/>
        <path d="M0 -4.2 L0 5.9" stroke="#FFFFFF" stroke-width="1" stroke-linecap="round"/>
        <path d="M0 -0.5 L1.8 -2.1 M0 1.8 L-1.8 0.2" stroke="#FFFFFF" stroke-width="0.75" stroke-linecap="round" opacity="0.85"/>
      </g>
    </svg>
  `;
}

// Render Consistent Global Navigation Bar + Mobile Drawer
function initGlobalChrome(activePage) {
  const navHost = document.getElementById('site-navbar');
  const footerHost = document.getElementById('site-footer');

  const navItems = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'database', label: 'Explore Database', href: 'database.html' },
    { id: 'simulator', label: 'Simulator', href: 'simulator.html' },
    { id: 'knowledge', label: 'Knowledge Center', href: 'knowledge.html' },
    { id: 'about', label: 'About', href: 'about.html' }
  ];

  if (navHost) {
    navHost.innerHTML = `
      <header class="no-print sticky top-0 z-40 bg-white border-b border-[#D8E4EA]">
        <div class="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <!-- Brand Logo -->
          <a href="index.html" class="flex items-center gap-2.5 group shrink-0" aria-label="GenePharm Explorer Home">
            ${getGenePharmLogoSVG('w-10 h-10')}
            <div class="leading-none">
              <div class="font-heading font-extrabold text-[19px] tracking-tight">
                <span class="text-[#0F3B5C]">Gene</span><span class="text-[#168C75]">Pharm</span>
              </div>
              <div class="text-[8.5px] font-heading font-bold tracking-[0.17em] text-[#4A6572] uppercase mt-1">
                GENETICS &amp; PHARMACEUTICALS
              </div>
            </div>
          </a>

          <!-- Desktop Horizontal Navigation -->
          <nav class="hidden md:flex items-center gap-1" aria-label="Primary Navigation">
            ${navItems.map(item => `
              <a href="${item.href}" class="nav-link ${activePage === item.id ? 'active' : ''}" ${activePage === item.id ? 'aria-current="page"' : ''}>
                ${item.label}
              </a>
            `).join('')}
          </nav>

          <!-- Right CTA + Mobile Menu Button -->
          <div class="flex items-center gap-2.5">
            <a href="database.html" class="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#168C75] hover:bg-[#11705D] text-white text-xs font-semibold transition-colors">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"/>
              </svg>
              <span>Explore Database</span>
            </a>

            <button
              type="button"
              id="mobile-menu-toggle"
              aria-label="Toggle Navigation Menu"
              aria-expanded="false"
              class="md:hidden p-2 rounded-lg border border-[#D8E4EA] text-[#0F3B5C] hover:bg-[#F5F8FA] transition"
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

        <!-- Mobile Dropdown Navigation -->
        <div id="mobile-nav-drawer" class="hidden md:hidden border-t border-[#D8E4EA] bg-white px-4 py-3 space-y-1.5">
          ${navItems.map(item => `
            <a href="${item.href}" class="block px-3 py-2 rounded-lg text-sm font-medium transition ${activePage === item.id ? 'bg-[#E8F5F2] text-[#168C75] font-semibold' : 'text-[#4A6572] hover:bg-[#F5F8FA] hover:text-[#0F3B5C]'}">
              ${item.label}
            </a>
          `).join('')}
          <div class="pt-2 border-t border-[#E7EFF3]">
            <a href="database.html" class="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#168C75] hover:bg-[#11705D] text-white text-xs font-semibold transition">
              Explore Database
            </a>
          </div>
        </div>
      </header>
    `;

    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-nav-drawer');
    const iconOpen = document.getElementById('mobile-menu-icon-open');
    const iconClose = document.getElementById('mobile-menu-icon-close');

    if (toggleBtn && drawer) {
      toggleBtn.addEventListener('click', () => {
        const isHidden = drawer.classList.toggle('hidden');
        toggleBtn.setAttribute('aria-expanded', String(!isHidden));
        if (iconOpen && iconClose) {
          iconOpen.classList.toggle('hidden', !isHidden);
          iconClose.classList.toggle('hidden', isHidden);
        }
      });
    }
  }

  if (footerHost) {
    footerHost.innerHTML = `
      <footer class="no-print bg-white border-t border-[#D8E4EA] mt-auto">
        <div class="max-w-[1440px] mx-auto px-4 sm:px-6 py-10">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#E7EFF3]">
            <!-- Brand & Summary -->
            <div class="md:col-span-5 space-y-3">
              <a href="index.html" class="inline-flex items-center gap-2.5">
                ${getGenePharmLogoSVG('w-9 h-9')}
                <div class="leading-none">
                  <div class="font-heading font-extrabold text-lg tracking-tight">
                    <span class="text-[#0F3B5C]">Gene</span><span class="text-[#168C75]">Pharm</span>
                  </div>
                  <div class="text-[8px] font-heading font-bold tracking-[0.17em] text-[#4A6572] uppercase mt-0.5">
                    GENETICS &amp; PHARMACEUTICALS
                  </div>
                </div>
              </a>
              <p class="text-xs text-[#4A6572] leading-relaxed max-w-md">
                GenePharm Explorer adalah portal ilmiah terintegrasi untuk menelusuri hubungan variasi genetik, respons obat, dan implikasi klinis berbasis bukti farmakogenomik (CPIC, PharmGKB, dan dbSNP/HGVS).
              </p>
            </div>

            <!-- Quick Navigation -->
            <div class="md:col-span-3">
              <h3 class="font-heading font-bold text-xs uppercase tracking-wider text-[#0F3B5C] mb-3">Quick Navigation</h3>
              <ul class="space-y-2 text-xs">
                <li><a href="index.html" class="text-[#4A6572] hover:text-[#168C75] transition">Home</a></li>
                <li><a href="database.html" class="text-[#4A6572] hover:text-[#168C75] transition">Explore Database</a></li>
                <li><a href="simulator.html" class="text-[#4A6572] hover:text-[#168C75] transition">Virtual Patient Simulator</a></li>
                <li><a href="knowledge.html" class="text-[#4A6572] hover:text-[#168C75] transition">Knowledge Center &amp; Quiz</a></li>
                <li><a href="about.html" class="text-[#4A6572] hover:text-[#168C75] transition">About &amp; Scientific Sources</a></li>
              </ul>
            </div>

            <!-- Scientific Disclaimer -->
            <div class="md:col-span-4">
              <h3 class="font-heading font-bold text-xs uppercase tracking-wider text-[#0F3B5C] mb-3">Scientific &amp; Educational Disclaimer</h3>
              <div class="p-3.5 rounded-lg bg-[#F5F8FA] border border-[#D8E4EA] text-[11.5px] text-[#4A6572] leading-relaxed">
                Seluruh informasi farmakogenomik pada platform ini disusun semata-mata sebagai referensi edukasi dan ilmiah, bukan pengganti diagnosis medis, pertimbangan klinis dokter penanggung jawab (DPJP), maupun keputusan apoteker profesional.
              </div>
            </div>
          </div>

          <div class="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#647C88] font-mono">
            <span>&copy; 2026 GenePharm Explorer — Genetics &amp; Pharmaceuticals Portal</span>
            <span>Standards: CPIC v2024.1 · PharmGKB · HGVS / dbSNP</span>
          </div>
        </div>
      </footer>
    `;
  }
}
