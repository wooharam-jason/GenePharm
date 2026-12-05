// ============================================================================
// GenePharm Explorer — Core Application Controller
// Manages navigation, backward-compatible localStorage migration, dynamic
// search/filters, dashboard statistics, workstation rendering, Chart.js
// qualitative charts, hybrid live API integration, and custom data entry.
// ============================================================================

const STORAGE_KEY = 'genepharm_master_db_v2';
let masterDiseases = [];
let activeDiseaseId = "clopidogrel-resistance";
let activeCategory = "ALL";
let activeView = "explorer";
let cpicChartInstance = null;
let lastPubChemResult = null;
let showPubChemImageMode = false;

// ----------------------------------------------------------------------------
// 1. INITIALIZATION & BACKWARD-COMPATIBLE LOCALSTORAGE MIGRATION
// ----------------------------------------------------------------------------
function isLegacyFabricatedUserVariant(v) {
  if (!v) return false;
  return (
    (v.change === "c.1A>G (Wild-Type)" && v.impact === "Fungsi Enzim Normal") ||
    (v.change === "c.510G>A (Missense)" && v.impact === "Penurunan Aktivitas Moderat") ||
    (v.change === "c.820delT (Nonsense)" && v.impact === "Loss of Function Total")
  );
}

function migrateUserAddedRecord(entry) {
  const cloned = JSON.parse(JSON.stringify(entry));
  cloned.isUserAdded = true;
  cloned.provenance = "User-Added Data";
  cloned.verificationStatus = "Not Yet Verified";
  if (!cloned.cpicLevel || cloned.cpicLevel.includes('Input Peneliti') || cloned.cpicLevel === 'Level A') {
    cloned.cpicLevel = "Not Yet Verified";
  }
  if (!cloned.guidelineAuthority) cloned.guidelineAuthority = "User-Added (Unverified)";
  if (!cloned.geneRoles || !Array.isArray(cloned.geneRoles)) {
    cloned.geneRoles = ["Data Pengguna (Peran Gen Belum Diverifikasi)"];
  }
  // Remove legacy randomly generated rsIDs if present from V2 synthetic templates
  if (Array.isArray(cloned.variants)) {
    cloned.variants = cloned.variants.map(v => {
      if (isLegacyFabricatedUserVariant(v)) {
        return {
          rsid: "Data Not Available",
          allele: v.allele || `${cloned.geneSymbol} (Belum Diverifikasi)`,
          change: "Data Not Available",
          impact: "Not Yet Verified",
          risk: "Belum Diverifikasi"
        };
      }
      return v;
    });
  }
  // Remove legacy fabricated chartData percentages
  if (cloned.chartData && !cloned.qualitativeChart) {
    delete cloned.chartData;
    cloned.qualitativeChart = null;
  }
  return cloned;
}

function initDatabase() {
  const curatedMap = new Map(DEFAULT_CPIC_DISEASES.map(d => [d.id, d]));
  let userEntries = [];

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        userEntries = parsed
          .filter(item => item && item.id && !curatedMap.has(item.id))
          .map(migrateUserAddedRecord);
      }
    }
  } catch (err) {
    console.warn('Gagal membaca localStorage, memuat database kurasi:', err);
  }

  masterDiseases = [
    ...userEntries,
    ...JSON.parse(JSON.stringify(DEFAULT_CPIC_DISEASES))
  ];
  saveDatabase();
}

function saveDatabase() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(masterDiseases));
  } catch (err) {
    console.error('Gagal menyimpan ke localStorage:', err);
  }
}

function resetToCPICDefaults() {
  const totalCurated = DEFAULT_CPIC_DISEASES.length;
  if (confirm(`Apakah Anda yakin ingin mengembalikan database ke ${totalCurated} entri kurasi ilmiah bawaan? Data tambahan pengguna akan dihapus.`)) {
    masterDiseases = JSON.parse(JSON.stringify(DEFAULT_CPIC_DISEASES));
    saveDatabase();
    activeDiseaseId = masterDiseases[0].id;
    renderDashboardStats();
    renderCategoryFilters();
    renderDiseaseList();
    selectDisease(activeDiseaseId);
    initSimulatorSection();
    showToast(`Database berhasil direset ke ${totalCurated} entri kurasi standar!`, "info");
  }
}

function exportDatabaseJSON() {
  try {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(masterDiseases, null, 2));
    const downloadAnchor = document.createElement('a');
    const timestamp = new Date().toISOString().slice(0, 10);
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `GenePharm_Database_${timestamp}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast("Database berhasil diekspor sebagai file JSON!", "success");
  } catch (err) {
    console.error('Ekspor database gagal:', err);
    showToast("Gagal mengekspor database JSON", "error");
  }
}

function handleImportDatabaseJSON(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const imported = JSON.parse(e.target.result);
      if (Array.isArray(imported) && imported.length > 0 && imported[0].id && imported[0].geneSymbol) {
        masterDiseases = imported.map(item => {
          const isCurated = DEFAULT_CPIC_DISEASES.some(c => c.id === item.id);
          return isCurated ? item : migrateUserAddedRecord(item);
        });
        saveDatabase();
        activeDiseaseId = masterDiseases[0].id;
        renderDashboardStats();
        renderCategoryFilters();
        renderDiseaseList();
        selectDisease(activeDiseaseId);
        initSimulatorSection();
        showToast(`Berhasil mengimpor ${imported.length} entri database!`, "success");
      } else {
        alert("File JSON tidak sesuai skema database GenePharm Explorer.");
      }
    } catch (err) {
      alert("Format file JSON tidak valid.");
    }
    event.target.value = '';
  };
  reader.readAsText(file);
}

// ----------------------------------------------------------------------------
// 2. NAVIGATION & DASHBOARD STATS
// ----------------------------------------------------------------------------
function switchMainView(viewName) {
  activeView = viewName;
  const views = ['explorer', 'simulator', 'learning', 'sources'];
  views.forEach(v => {
    const el = document.getElementById(`view-${v}`);
    if (el) {
      if (v === viewName) el.classList.remove('hidden');
      else el.classList.add('hidden');
    }
  });

  const searchBar = document.getElementById('search-filter-section');
  if (searchBar) {
    if (viewName === 'explorer') searchBar.classList.remove('hidden');
    else searchBar.classList.add('hidden');
  }

  document.querySelectorAll('.main-nav-btn').forEach(btn => {
    const target = btn.getAttribute('data-view');
    if (target === viewName) {
      btn.className = 'main-nav-btn px-3.5 py-2 rounded-xl text-xs font-semibold bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20 transition whitespace-nowrap flex items-center gap-1.5';
    } else {
      btn.className = 'main-nav-btn px-3.5 py-2 rounded-xl text-xs font-medium bg-[#0c1322] text-slate-300 hover:text-cyan-300 border border-slate-800 hover:border-cyan-500/40 transition whitespace-nowrap flex items-center gap-1.5';
    }
  });

  if (viewName === 'sources') {
    renderConsolidatedSourcesView();
  }
}

function renderDashboardStats() {
  const totalEl = document.getElementById('stat-total-entries');
  const catEl = document.getElementById('stat-total-categories');
  const geneEl = document.getElementById('stat-unique-genes');
  const simEl = document.getElementById('stat-sim-cases');
  const quizEl = document.getElementById('stat-quiz-questions');

  const categories = new Set(masterDiseases.map(d => d.category).filter(Boolean));
  const genes = new Set();
  masterDiseases.forEach(d => {
    (d.geneSymbol || '').split('/').forEach(part => {
      const clean = part.split('(')[0].trim().toUpperCase();
      if (clean) genes.add(clean);
    });
  });

  if (totalEl) totalEl.textContent = masterDiseases.length;
  if (catEl) catEl.textContent = categories.size;
  if (geneEl) geneEl.textContent = genes.size;
  if (simEl && typeof getSupportedSimulatorCount === 'function') simEl.textContent = getSupportedSimulatorCount();
  if (quizEl && typeof QUIZ_QUESTIONS !== 'undefined') quizEl.textContent = QUIZ_QUESTIONS.length;
}

function renderCategoryFilters() {
  const container = document.getElementById('category-filter-container');
  if (!container) return;

  const counts = {};
  masterDiseases.forEach(d => {
    const cat = d.category || 'Lainnya';
    counts[cat] = (counts[cat] || 0) + 1;
  });

  const cats = ['ALL', ...Object.keys(counts)];
  if (activeCategory !== 'ALL' && !counts[activeCategory]) {
    activeCategory = 'ALL';
  }

  container.innerHTML = cats.map(cat => {
    const isAll = cat === 'ALL';
    const label = isAll ? `Semua Kategori (${masterDiseases.length})` : `${cat} (${counts[cat]})`;
    const isActive = activeCategory === cat;
    return `
      <button type="button" onclick="setCategoryFilter('${escapeHtml(cat)}')" data-category="${escapeHtml(cat)}"
        class="category-btn px-3 py-1.5 text-xs rounded-xl transition whitespace-nowrap ${isActive ? 'active bg-cyan-500 text-slate-950 font-semibold shadow-md shadow-cyan-500/20' : 'bg-[#0c1322] text-slate-300 hover:text-cyan-400 border border-slate-800 hover:border-cyan-500/40 font-medium'}">
        ${escapeHtml(label)}
      </button>
    `;
  }).join('');
}

// ----------------------------------------------------------------------------
// 3. TOAST, UTILITIES & SEARCH/FILTER
// ----------------------------------------------------------------------------
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  const colors = {
    success: 'bg-emerald-950/90 text-emerald-200 border-emerald-700/80',
    error: 'bg-rose-950/90 text-rose-200 border-rose-700/80',
    info: 'bg-cyan-950/90 text-cyan-200 border-cyan-700/80'
  };

  toast.className = `px-4 py-2.5 rounded-xl border backdrop-blur-md shadow-xl text-xs font-medium flex items-center gap-2 transform transition-all duration-300 pointer-events-auto opacity-0 translate-y-2 ${colors[type] || colors.info}`;
  toast.innerHTML = `
    <span class="w-2 h-2 rounded-full ${type === 'success' ? 'bg-emerald-400' : type === 'error' ? 'bg-rose-400' : 'bg-cyan-400'}"></span>
    <span>${escapeHtml(message)}</span>
  `;

  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.remove('opacity-0', 'translate-y-2'));
  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Preserved utility for nomenclature compatibility
function formatAlleleName(str) {
  if (!str) return '';
  return String(str);
}

function normalizeForSearch(str) {
  return String(str || '').toLowerCase().replace(/\*/g, '').replace(/\s+/g, ' ').trim();
}

let searchDebounceTimer = null;
function handleSearchInputDebounced(e) {
  clearTimeout(searchDebounceTimer);
  const query = e.target.value;
  const clearBtn = document.getElementById('clear-search-btn');
  if (clearBtn) {
    if (query.trim().length > 0) clearBtn.classList.remove('hidden');
    else clearBtn.classList.add('hidden');
  }
  searchDebounceTimer = setTimeout(() => renderDiseaseList(), 120);
}

function clearSearchInput() {
  const input = document.getElementById('disease-search-input');
  const clearBtn = document.getElementById('clear-search-btn');
  if (input) {
    input.value = '';
    if (clearBtn) clearBtn.classList.add('hidden');
    renderDiseaseList();
  }
}

function setCategoryFilter(category) {
  activeCategory = category;
  renderCategoryFilters();
  renderDiseaseList();
}

function renderDiseaseList() {
  const container = document.getElementById('disease-list-container');
  if (!container) return;
  const searchInput = document.getElementById('disease-search-input');
  const rawQuery = (searchInput ? searchInput.value : '').toLowerCase().trim();
  const normQuery = normalizeForSearch(rawQuery);

  const filtered = masterDiseases.filter(d => {
    const matchesCategory = (activeCategory === 'ALL' || d.category === activeCategory);
    if (!rawQuery) return matchesCategory;
    const searchable = [
      d.name, d.altName, d.geneSymbol, d.officialGeneSymbol, d.drugName, d.genericDrugName, d.category, d.drugClass,
      ...(Array.isArray(d.variants) ? d.variants.map(v => `${v.rsid} ${v.allele} ${v.change}`) : [])
    ].join(' ');
    const matchesQuery = searchable.toLowerCase().includes(rawQuery) || normalizeForSearch(searchable).includes(normQuery);
    return matchesCategory && matchesQuery;
  });

  const badgeCount = document.getElementById('disease-badge-count');
  if (badgeCount) badgeCount.textContent = `${filtered.length} Entri`;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="p-6 text-center text-slate-400 glass-card rounded-2xl border border-dashed border-slate-800">
        <svg class="w-8 h-8 mx-auto mb-2 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        <p class="text-xs">Tidak ditemukan kondisi klinis, gen, atau obat yang cocok.</p>
        <button type="button" onclick="clearSearchInput(); setCategoryFilter('ALL');" class="mt-2 text-[11px] text-cyan-400 hover:underline">Reset Filter</button>
      </div>
    `;
    return;
  }

  const catBadgeStyle = (cat) => {
    if (cat === 'Onkologi') return 'bg-rose-950/60 text-rose-300 border-rose-800/40';
    if (cat === 'Kardiologi') return 'bg-cyan-950/60 text-cyan-300 border-cyan-800/40';
    if (cat === 'Metabolik & Imunologi' || cat === 'Metabolik') return 'bg-amber-950/60 text-amber-300 border-amber-800/40';
    if (cat === 'Neurologi & Psikiatri') return 'bg-indigo-950/60 text-indigo-300 border-indigo-800/40';
    if (cat === 'Infeksi/Sistemik') return 'bg-emerald-950/60 text-emerald-300 border-emerald-800/40';
    return 'bg-purple-950/60 text-purple-300 border-purple-800/40';
  };

  container.innerHTML = filtered.map(d => {
    const isActive = d.id === activeDiseaseId;
    const isUser = Boolean(d.isUserAdded);
    return `
      <div onclick="selectDisease('${escapeHtml(d.id)}')" role="button" tabindex="0"
        onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();selectDisease('${escapeHtml(d.id)}');}"
        class="group cursor-pointer rounded-2xl p-3.5 transition-all duration-200 border relative ${isActive ? 'bg-gradient-to-r from-cyan-950/60 to-[#0c1322] border-cyan-500/60 shadow-lg shadow-cyan-950/40 translate-x-1' : 'bg-[#0c1322]/90 border-slate-800 hover:border-slate-700 hover:bg-slate-850 hover:translate-x-0.5'}">
        ${isActive ? '<div class="absolute left-0 top-3 bottom-3 w-1 bg-cyan-400 rounded-r"></div>' : ''}
        <div class="flex items-center justify-between gap-2 mb-1.5 pl-1.5">
          <span class="text-[10px] font-mono px-2 py-0.5 rounded-md font-semibold border ${catBadgeStyle(d.category)}">
            ${escapeHtml(d.category)}
          </span>
          <span class="text-[10px] font-mono ${isUser ? 'text-amber-300' : 'text-slate-400 group-hover:text-cyan-400'} transition">
            ${isUser ? 'User-Added • Unverified' : escapeHtml(d.cpicLevel || 'Curated')}
          </span>
        </div>
        <div class="pl-1.5">
          <h3 class="font-heading text-xs sm:text-sm font-bold text-slate-100 group-hover:text-cyan-300 transition line-clamp-1">${escapeHtml(d.name)}</h3>
          <div class="flex items-center gap-2 mt-1 text-[11px] text-slate-400">
            <span class="font-mono text-cyan-400 font-semibold">${escapeHtml(d.geneSymbol)}</span>
            <span>•</span>
            <span class="truncate">${escapeHtml((d.drugName || '').split('(')[0])}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// ----------------------------------------------------------------------------
// 4. WORKSTATION DETAIL RENDERING
// ----------------------------------------------------------------------------
function selectDisease(id) {
  activeDiseaseId = id;
  const disease = masterDiseases.find(d => d.id === id);
  if (!disease) return;

  lastPubChemResult = null;
  showPubChemImageMode = false;

  renderDiseaseList();

  // Header & Banner
  document.getElementById('detail-disease-name').textContent = disease.name;
  document.getElementById('detail-disease-alt').textContent = disease.altName || 'Data Not Available';
  document.getElementById('detail-category-badge').textContent = disease.category || 'Data Not Available';
  document.getElementById('detail-inheritance-badge').textContent = disease.inheritance || 'Data Not Available';
  document.getElementById('detail-gene-symbol').textContent = disease.geneSymbol;
  document.getElementById('detail-gene-locus').textContent = disease.geneLocus || 'Data Not Available';
  document.getElementById('detail-drug-name-badge').textContent = (disease.drugName || '').split('(')[0].trim();

  // Provenance & Guideline Badges
  const provBadge = document.getElementById('detail-provenance-badge');
  const guideBadge = document.getElementById('detail-guideline-badge');
  const printStatus = document.getElementById('print-provenance-status');

  if (disease.isUserAdded) {
    if (provBadge) {
      provBadge.textContent = "User-Added Data • Not Yet Verified";
      provBadge.className = "px-2.5 py-0.5 rounded-full text-[10px] font-mono text-amber-300 bg-amber-950/60 border border-amber-800/60 font-semibold";
    }
    if (guideBadge) {
      guideBadge.textContent = disease.cpicLevel || "Not Yet Verified";
      guideBadge.className = "px-2.5 py-0.5 rounded-full text-[10px] font-mono text-amber-300 bg-amber-950/40 border border-amber-700/50 font-semibold";
    }
    if (printStatus) printStatus.textContent = "USER-ADDED DATA (NOT YET VERIFIED)";
  } else {
    if (provBadge) {
      provBadge.textContent = disease.provenance || "Curated Data";
      provBadge.className = "px-2.5 py-0.5 rounded-full text-[10px] font-mono text-cyan-300 bg-cyan-950/60 border border-cyan-800/60 font-semibold";
    }
    if (guideBadge) {
      guideBadge.textContent = disease.cpicLevel || disease.guidelineAuthority || "Curated Guideline";
      guideBadge.className = "px-2.5 py-0.5 rounded-full text-[10px] font-mono text-emerald-300 bg-emerald-950/60 border border-emerald-800/60 font-semibold";
    }
    if (printStatus) printStatus.textContent = `KURASI LITERATUR (${disease.guidelineAuthority || 'CPIC'})`;
  }

  // Description & Pathophysiology
  const descEl = document.getElementById('detail-description');
  if (descEl) descEl.textContent = disease.description || 'Data Not Available';
  document.getElementById('detail-pathophysiology').textContent = disease.pathophysiology || 'Data Not Available';

  // Gene Roles & Normal Function
  const rolesEl = document.getElementById('detail-gene-roles');
  if (rolesEl) {
    const roles = disease.geneRoles && disease.geneRoles.length ? disease.geneRoles : ['Data Not Available'];
    rolesEl.innerHTML = roles.map(r => `
      <span class="px-2 py-0.5 rounded-lg text-[10px] font-mono bg-slate-900 text-cyan-300 border border-cyan-800/50">${escapeHtml(r)}</span>
    `).join('');
  }
  const normalFuncEl = document.getElementById('detail-normal-gene-function');
  if (normalFuncEl) normalFuncEl.textContent = disease.normalGeneFunction || disease.targetPathway || 'Data Not Available';
  const varNoteEl = document.getElementById('detail-variant-role-note');
  if (varNoteEl) varNoteEl.textContent = disease.variantClassificationNote || 'Data Not Available';

  // Pharmacology, MoA & ADME
  document.getElementById('detail-drug-class').textContent = disease.drugClass || 'Data Not Available';
  document.getElementById('detail-indication').textContent = disease.indication || 'Data Not Available';
  document.getElementById('detail-moa').textContent = disease.moa || 'Data Not Available';
  document.getElementById('detail-target-pathway').textContent = disease.pharmacologicalTarget || disease.targetPathway || 'Data Not Available';
  document.getElementById('detail-genetic-influence').textContent = disease.geneticInfluenceOnDrug || 'Data Not Available';
  document.getElementById('detail-adr').textContent = disease.adverseReactions || 'Data Not Available';

  const pk = disease.pkAdme || {};
  document.getElementById('detail-pk-absorption').textContent = pk.absorption || 'Data Not Available';
  document.getElementById('detail-pk-distribution').textContent = pk.distribution || 'Data Not Available';
  document.getElementById('detail-pk-metabolism').textContent = pk.metabolism || 'Data Not Available';
  document.getElementById('detail-pk-excretion').textContent = pk.excretion || 'Data Not Available';

  // Phenotype Matrix
  const phenoContainer = document.getElementById('phenotype-matrix-grid');
  if (disease.phenotypes && disease.phenotypes.length > 0) {
    phenoContainer.innerHTML = disease.phenotypes.map(p => `
      <div class="bg-[#070b14]/70 p-3 rounded-xl border ${p.badge || 'border-slate-700 text-slate-300'} flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between text-[10px] font-mono mb-1">
            <span class="font-bold uppercase tracking-wider">${escapeHtml(p.score)}</span>
            <span class="opacity-75">${escapeHtml(disease.guidelineAuthority || 'PGx')}</span>
          </div>
          <h5 class="text-xs font-bold text-slate-100 mb-1 font-heading">${escapeHtml(p.name)}</h5>
          <p class="text-[11px] text-slate-300 leading-tight mb-2">${escapeHtml(p.impact)}</p>
        </div>
        <div class="text-[10px] font-mono font-semibold pt-2 border-t border-slate-800/80">
          ${escapeHtml(p.risk)}
        </div>
      </div>
    `).join('');
  } else {
    phenoContainer.innerHTML = `<div class="col-span-full text-xs text-slate-400 p-3 bg-[#070b14]/70 rounded-xl border border-slate-800">Data Not Available — Klasifikasi fenotipe tervalidasi belum tersedia untuk entri ini.</div>`;
  }

  // Clinical Pharmacy Interactions & Monitoring
  document.getElementById('detail-interactions').textContent = disease.interactions || 'Data Not Available';
  document.getElementById('detail-monitoring').textContent = disease.monitoring || 'Data Not Available';

  // Variants Table
  const tbody = document.getElementById('detail-variants-tbody');
  if (disease.variants && disease.variants.length > 0) {
    tbody.innerHTML = disease.variants.map(v => {
      const rsidStr = v.rsid || 'Data Not Available';
      const isValidRs = /^rs\d+$/i.test(rsidStr.trim());
      const rsidCell = isValidRs
        ? `<a href="https://www.ncbi.nlm.nih.gov/snp/${encodeURIComponent(rsidStr.trim())}" target="_blank" rel="noopener noreferrer" class="underline decoration-cyan-700 hover:text-cyan-300">${escapeHtml(rsidStr)} ↗</a>`
        : `<span class="text-slate-400">${escapeHtml(rsidStr)}</span>`;
      const riskText = v.risk || 'Data Not Available';
      const riskBadge = /tinggi|fatal|kontraindikasi|berat|defisiensi/i.test(riskText)
        ? 'bg-rose-950 text-rose-400 border-rose-800'
        : (/normal|aman/i.test(riskText) ? 'bg-emerald-950 text-emerald-400 border-emerald-800' : 'bg-amber-950 text-amber-400 border-amber-800');
      return `
        <tr class="hover:bg-slate-800/40 transition">
          <td class="py-2.5 px-3 font-mono font-semibold text-cyan-400 whitespace-nowrap">${rsidCell}</td>
          <td class="py-2.5 px-3 font-mono text-slate-200">${escapeHtml(v.allele || 'Data Not Available')}</td>
          <td class="py-2.5 px-3 font-mono text-slate-300">${escapeHtml(v.change || 'Data Not Available')}</td>
          <td class="py-2.5 px-3 text-slate-300">${escapeHtml(v.impact || 'Data Not Available')}</td>
          <td class="py-2.5 px-3 whitespace-nowrap">
            <span class="px-2 py-0.5 rounded text-[10px] font-mono font-semibold border ${riskBadge}">${escapeHtml(riskText)}</span>
          </td>
        </tr>
      `;
    }).join('');
  } else {
    tbody.innerHTML = `<tr><td colspan="5" class="py-3 px-3 text-center text-slate-400">Data Not Available — Tidak ada varian rsID terverifikasi yang dimasukkan.</td></tr>`;
  }

  // Medicinal Chemistry Parameters (NO fabricated defaults!)
  const params = disease.params || {};
  document.getElementById('molecule-name-tag').textContent = (disease.drugName || '').split('(')[0].trim();
  document.getElementById('param-mw').textContent = params.mw || 'Data Not Available';
  document.getElementById('param-logp').textContent = params.xlogp !== undefined && params.xlogp !== null && params.xlogp !== '' ? params.xlogp : 'Data Not Available';
  document.getElementById('param-logp-label').textContent = params.xlogpLabel || 'XLogP';
  document.getElementById('param-hbd').textContent = params.hbd !== undefined && params.hbd !== null && params.hbd !== '' ? params.hbd : 'Data Not Available';
  document.getElementById('param-hba').textContent = params.hba !== undefined && params.hba !== null && params.hba !== '' ? params.hba : 'Data Not Available';
  document.getElementById('param-formula').textContent = params.formula || 'Data Not Available';
  document.getElementById('param-smiles').textContent = params.smiles || 'Data Not Available';

  const pubchemLinkEl = document.getElementById('param-pubchem-link');
  if (pubchemLinkEl) {
    if (params.pubchemCid) {
      pubchemLinkEl.href = `https://pubchem.ncbi.nlm.nih.gov/compound/${params.pubchemCid}`;
      pubchemLinkEl.textContent = `CID ${params.pubchemCid} (PubChem) ↗`;
      pubchemLinkEl.classList.remove('hidden');
    } else {
      pubchemLinkEl.classList.add('hidden');
    }
  }

  // Toggle 2D Canvas vs PubChem image reset
  const canvasEl = document.getElementById('molecule-canvas');
  const imgEl = document.getElementById('pubchem-2d-img');
  const toggleImgBtn = document.getElementById('toggle-pubchem-2d-btn');
  if (canvasEl && imgEl) {
    canvasEl.classList.remove('hidden');
    imgEl.classList.add('hidden');
  }
  if (toggleImgBtn) toggleImgBtn.classList.add('hidden');

  draw2DChemicalCanvas(disease.moleculeType || 'generic');

  // Qualitative Chart (NO fabricated percentages!)
  renderQualitativeChart(disease.qualitativeChart);

  // Guideline Recommendations Grid
  const cpicGrid = document.getElementById('cpic-prescribing-grid');
  const guideTitle = document.getElementById('guideline-section-title');
  if (guideTitle) {
    guideTitle.textContent = disease.isUserAdded
      ? 'Ringkasan Rekomendasi (Input Pengguna — Belum Diverifikasi)'
      : `Ringkasan Edukasi Pedoman ${disease.guidelineAuthority || 'Klinis'} & Pertimbangan Terapi`;
  }

  if (disease.cpicRecs && disease.cpicRecs.length > 0) {
    cpicGrid.className = disease.cpicRecs.length === 4 || disease.cpicRecs.length === 2
      ? 'grid grid-cols-1 md:grid-cols-2 gap-3'
      : 'grid grid-cols-1 md:grid-cols-3 gap-3';
    cpicGrid.innerHTML = disease.cpicRecs.map(rec => `
      <div class="bg-[#070b14]/80 p-3.5 rounded-xl border ${rec.badgeColor || 'border-slate-700 text-slate-300'} flex flex-col justify-between">
        <div>
          <span class="inline-block text-[10px] font-mono uppercase tracking-wider font-bold mb-1 opacity-90">${escapeHtml(rec.action)}</span>
          <h5 class="text-xs font-semibold text-slate-200 mb-1.5 font-heading">${escapeHtml(rec.phenotype)}</h5>
          <p class="text-[11px] text-slate-400 leading-relaxed">${escapeHtml(rec.details)}</p>
        </div>
      </div>
    `).join('');
  } else {
    cpicGrid.className = 'grid grid-cols-1 gap-3';
    cpicGrid.innerHTML = `<div class="col-span-full text-xs text-slate-400 p-3 bg-[#070b14]/80 rounded-xl border border-slate-800">Insufficient Clinical Evidence / Data Not Available</div>`;
  }

  // Scientific References Section
  renderDiseaseReferences(disease);

  // Reset Live API Panel to on-demand state
  resetLiveApiPanels(disease);

  // Simulator quick-link & user-added delete button state
  const simJumpBtn = document.getElementById('dossier-open-sim-btn');
  if (simJumpBtn) {
    const hasSim = typeof SIMULATOR_MODELS !== 'undefined' && Boolean(SIMULATOR_MODELS[disease.id]);
    simJumpBtn.textContent = hasSim ? 'Buka di Simulator Pasien Virtual' : 'Cek Status di Simulator';
  }
  const delUserBtn = document.getElementById('dossier-delete-user-btn');
  if (delUserBtn) {
    if (disease.isUserAdded) delUserBtn.classList.remove('hidden');
    else delUserBtn.classList.add('hidden');
  }
}

function deleteUserAddedDisease(id) {
  const target = masterDiseases.find(d => d.id === id);
  if (!target || !target.isUserAdded) return;
  if (!confirm(`Hapus entri tambahan pengguna "${target.name}"?`)) return;

  masterDiseases = masterDiseases.filter(d => d.id !== id);
  saveDatabase();
  activeDiseaseId = masterDiseases[0]?.id || 'clopidogrel-resistance';
  renderDashboardStats();
  renderCategoryFilters();
  renderDiseaseList();
  selectDisease(activeDiseaseId);
  initSimulatorSection();
  showToast("Entri tambahan pengguna berhasil dihapus.", "info");
}

function renderDiseaseReferences(disease) {
  const container = document.getElementById('detail-references-list');
  if (!container) return;

  const refs = disease.references || [];
  if (refs.length === 0) {
    container.innerHTML = `<div class="text-xs text-slate-400 p-3 rounded-xl bg-[#070b14]/70 border border-slate-800">Data Not Available — Tidak ada referensi ilmiah terstruktur yang dilampirkan.</div>`;
    return;
  }

  container.innerHTML = refs.map(r => `
    <div class="p-3 rounded-xl bg-[#070b14]/75 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
      <div class="space-y-1">
        <div class="flex flex-wrap items-center gap-2">
          <span class="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-950/60 text-cyan-300 border border-cyan-800/50">${escapeHtml(r.evidenceLevel || 'Reference')}</span>
          <span class="text-[11px] font-mono text-slate-400">${escapeHtml(r.organization || 'Scientific Source')} (${escapeHtml(r.year || 'N/A')})</span>
        </div>
        <a href="${sanitizeUrl(r.url)}" target="_blank" rel="noopener noreferrer" class="font-semibold text-slate-100 hover:text-cyan-300 transition block">
          ${escapeHtml(r.title)} ↗
        </a>
        ${r.supports ? `<p class="text-[11px] text-slate-400">Mendukung: ${escapeHtml(r.supports)}</p>` : ''}
      </div>
      <div class="shrink-0 text-[10px] font-mono text-slate-400 space-y-0.5 sm:text-right">
        ${r.pmid && r.pmid !== 'Not Applicable' ? `<div>PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(r.pmid)}/" target="_blank" rel="noopener noreferrer" class="text-cyan-300 hover:underline">${escapeHtml(r.pmid)} ↗</a></div>` : ''}
        ${r.doi && r.doi !== 'Not Applicable' && r.doi !== 'Not Available' ? `<div>DOI: <a href="https://doi.org/${encodeURIComponent(r.doi).replace(/%2F/g, '/')}" target="_blank" rel="noopener noreferrer" class="text-cyan-300 hover:underline">${escapeHtml(r.doi)} ↗</a></div>` : ''}
      </div>
    </div>
  `).join('');
}

// ----------------------------------------------------------------------------
// 5. QUALITATIVE CHART.JS RENDERER (ZERO INVENTED PERCENTAGES)
// ----------------------------------------------------------------------------
function renderQualitativeChart(qualData) {
  const canvas = document.getElementById('cpic-chart');
  const emptyBox = document.getElementById('cpic-chart-empty');
  const titleEl = document.getElementById('qual-chart-title');
  const subEl = document.getElementById('qual-chart-subtitle');
  const leg1El = document.getElementById('qual-legend-1');
  const leg2El = document.getElementById('qual-legend-2');
  const refNoteEl = document.getElementById('qual-chart-ref');

  if (cpicChartInstance) {
    cpicChartInstance.destroy();
    cpicChartInstance = null;
  }

  if (!qualData || !Array.isArray(qualData.labels) || qualData.labels.length === 0) {
    if (canvas) canvas.classList.add('hidden');
    if (emptyBox) emptyBox.classList.remove('hidden');
    if (titleEl) titleEl.textContent = 'Profil Kualitatif Belum Tersedia';
    if (subEl) subEl.textContent = 'Tidak ada data persentase numerik atau profil kualitatif tervalidasi untuk entri ini.';
    if (leg1El) leg1El.textContent = 'Data Not Available';
    if (leg2El) leg2El.textContent = 'Data Not Available';
    if (refNoteEl) refNoteEl.textContent = '';
    return;
  }

  if (canvas) canvas.classList.remove('hidden');
  if (emptyBox) emptyBox.classList.add('hidden');
  if (titleEl) titleEl.textContent = qualData.title;
  if (subEl) subEl.textContent = qualData.subtitle;
  if (leg1El) leg1El.textContent = qualData.metric1Label;
  if (leg2El) leg2El.textContent = qualData.metric2Label;
  if (refNoteEl) refNoteEl.textContent = qualData.referenceNote || '';

  const tierTicks = {
    0: '',
    1: 'Rendah / Menurun',
    2: 'Moderat / Parsial',
    3: 'Normal / Standar',
    4: 'Tinggi / Meningkat'
  };

  cpicChartInstance = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: qualData.labels,
      datasets: [
        {
          label: qualData.metric1Label,
          data: qualData.levels1,
          backgroundColor: 'rgba(6, 182, 212, 0.72)',
          borderColor: '#06b6d4',
          borderWidth: 1.5,
          borderRadius: 6,
          barPercentage: 0.65
        },
        {
          label: qualData.metric2Label,
          data: qualData.levels2,
          backgroundColor: 'rgba(244, 63, 94, 0.72)',
          borderColor: '#f43f5e',
          borderWidth: 1.5,
          borderRadius: 6,
          barPercentage: 0.65
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 400 },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#070b14',
          titleColor: '#06b6d4',
          bodyColor: '#f1f5f9',
          borderColor: '#1e293b',
          borderWidth: 1,
          padding: 10,
          callbacks: {
            label: function(context) {
              const idx = context.dataIndex;
              const desc = context.datasetIndex === 0 ? qualData.text1?.[idx] : qualData.text2?.[idx];
              return `${context.dataset.label}: ${desc || tierTicks[context.raw] || 'Kualitatif'}`;
            }
          }
        }
      },
      scales: {
        x: {
          grid: { color: '#1e293b', drawBorder: false },
          ticks: { color: '#94a3b8', font: { family: '"Fira Code", monospace', size: 9 }, maxRotation: 20 }
        },
        y: {
          min: 0,
          max: 4,
          grid: { color: '#1e293b', drawBorder: false },
          ticks: {
            stepSize: 1,
            color: '#94a3b8',
            font: { family: '"Fira Code", monospace', size: 9 },
            callback: (val) => tierTicks[val] || ''
          }
        }
      }
    }
  });
}

// ----------------------------------------------------------------------------
// 6. ON-DEMAND HYBRID SCIENTIFIC API INTEGRATION
// ----------------------------------------------------------------------------
let activeApiSyncSeq = 0;

function resetLiveApiPanels(disease) {
  activeApiSyncSeq += 1;
  const btn = document.getElementById('sync-live-api-btn');
  if (btn) {
    btn.disabled = false;
    btn.textContent = 'Sinkronisasi API Live';
  }
  const pubPanel = document.getElementById('live-pubchem-panel');
  const otPanel = document.getElementById('live-opentargets-panel');
  const cpicPanel = document.getElementById('live-cpic-panel');

  if (pubPanel) {
    pubPanel.innerHTML = `<div class="text-xs text-slate-400">Klik <strong>"Sinkronisasi API Live"</strong> untuk mengambil properti PubChem terkini (${escapeHtml(disease.genericDrugName || disease.drugName)}). Data kurasi lokal tetap aktif sebagai fallback.</div>`;
  }
  if (otPanel) {
    otPanel.innerHTML = `<div class="text-xs text-slate-400">Klik <strong>"Sinkronisasi API Live"</strong> untuk mengambil asosiasi target–penyakit dan anotasi farmakogenomik dari Open Targets GraphQL API v4.</div>`;
  }
  if (cpicPanel) {
    cpicPanel.innerHTML = disease.cpicGuidelineId
      ? `<div class="text-xs text-slate-400">Klik <strong>"Sinkronisasi API Live"</strong> untuk memverifikasi pedoman, rekomendasi & publikasi terkini dari CPIC REST API.</div>`
      : `<div class="text-xs text-slate-400">Not Applicable — Pasangan ini menggunakan pedoman ${escapeHtml(disease.guidelineAuthority || 'Non-CPIC')}.</div>`;
  }
}

async function syncActiveDiseaseAPIs(forceRefresh = false) {
  const disease = masterDiseases.find(d => d.id === activeDiseaseId);
  if (!disease) return;

  const requestSeq = ++activeApiSyncSeq;
  const targetDiseaseId = disease.id;

  const btn = document.getElementById('sync-live-api-btn');
  const pubPanel = document.getElementById('live-pubchem-panel');
  const otPanel = document.getElementById('live-opentargets-panel');
  const cpicPanel = document.getElementById('live-cpic-panel');

  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Memuat API...';
  }
  const spinner = `<div class="flex items-center gap-2 text-xs text-cyan-300"><span class="w-3 h-3 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin"></span><span>Mengambil data dari server ilmiah resmi...</span></div>`;
  if (pubPanel) pubPanel.innerHTML = spinner;
  if (otPanel) otPanel.innerHTML = spinner;
  if (cpicPanel) cpicPanel.innerHTML = spinner;

  try {
    const [pubRes, otRes, cpicRes] = await Promise.all([
      fetchPubChemCompound(disease, forceRefresh),
      fetchOpenTargetsInsights(disease, forceRefresh),
      fetchCPICLiveGuideline(disease, forceRefresh)
    ]);

    // Guard against stale responses when the user switches condition rapidly
    if (requestSeq !== activeApiSyncSeq || activeDiseaseId !== targetDiseaseId) {
      return;
    }

    renderPubChemPanel(pubRes);
    renderOpenTargetsPanel(otRes);
    renderCPICLivePanel(cpicRes);

    const results = [pubRes, otRes, cpicRes];
    const okCount = results.filter(r => r.status === 'ok').length;
    const errorCount = results.filter(r => r.status === 'error' || r.status === 'offline').length;
    const missingCount = results.filter(r => r.status === 'not_found').length;

    if (errorCount === 0 && missingCount === 0 && okCount > 0) {
      showToast("Sinkronisasi seluruh API ilmiah yang berlaku berhasil.", "success");
    } else if (okCount > 0) {
      showToast(`Sinkronisasi selesai sebagian (${okCount} berhasil, ${errorCount + missingCount} tidak tersedia/gagal). Fallback kurasi lokal aktif.`, "info");
    } else {
      showToast("Gagal terhubung ke API eksternal; menampilkan data kurasi lokal sebagai fallback.", "error");
    }
  } catch (err) {
    if (requestSeq === activeApiSyncSeq && activeDiseaseId === targetDiseaseId) {
      showToast("Terjadi kendala saat sinkronisasi API eksternal.", "error");
    }
  } finally {
    if (requestSeq === activeApiSyncSeq && btn) {
      btn.disabled = false;
      btn.textContent = 'Sinkronisasi API Live';
    }
  }
}

function renderProvenanceTag(res) {
  const label = res.provenanceLabel || 'Data Not Available';
  const time = res.retrievedAt ? new Date(res.retrievedAt).toLocaleString('id-ID') : '';
  const cls = label.includes('Live')
    ? 'bg-emerald-950/70 text-emerald-300 border-emerald-700/60'
    : label.includes('Cached')
      ? 'bg-cyan-950/70 text-cyan-300 border-cyan-700/60'
      : label === 'Not Applicable'
        ? 'bg-slate-900 text-slate-300 border-slate-700'
        : 'bg-amber-950/70 text-amber-300 border-amber-700/60';
  return `<span class="px-2 py-0.5 rounded text-[10px] font-mono border ${cls}">${escapeHtml(label)}${time ? ` • ${escapeHtml(time)}` : ''}</span>`;
}

function renderPubChemPanel(res) {
  const panel = document.getElementById('live-pubchem-panel');
  if (!panel) return;
  if (res.status !== 'ok') {
    panel.innerHTML = `
      <div class="space-y-1.5 text-xs">
        <div class="flex items-center justify-between gap-2">
          <span class="font-semibold text-slate-200">PubChem PUG REST API</span>
          ${renderProvenanceTag(res)}
        </div>
        <p class="text-slate-400">${escapeHtml(res.message)}</p>
      </div>
    `;
    return;
  }

  lastPubChemResult = res.data;
  const d = res.data;
  const toggleBtn = document.getElementById('toggle-pubchem-2d-btn');
  if (toggleBtn && d.image2dUrl) {
    toggleBtn.classList.remove('hidden');
  }

  panel.innerHTML = `
    <div class="space-y-2 text-xs">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="font-semibold text-cyan-300">PubChem Compound: ${escapeHtml(d.title)} (CID ${escapeHtml(d.cid)})</span>
        ${renderProvenanceTag(res)}
      </div>
      <div class="text-[11px] text-slate-300 bg-slate-950/60 px-2.5 py-1.5 rounded-lg border border-slate-800">
        <span class="text-slate-400">Entitas Molekul:</span> ${escapeHtml(d.compoundFormNote || 'Senyawa aktif (parent compound)')} • <span class="text-slate-400">Sumber:</span> <span class="font-mono text-cyan-300">NCBI PubChem PUG REST</span>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-[11px]">
        <div class="p-2 rounded-lg bg-slate-950/80 border border-slate-800"><span class="text-slate-400">Formula (PubChem):</span> <strong class="text-white">${escapeHtml(d.formula)}</strong></div>
        <div class="p-2 rounded-lg bg-slate-950/80 border border-slate-800"><span class="text-slate-400">MW (PubChem):</span> <strong class="text-white">${escapeHtml(d.mw)}</strong></div>
        <div class="p-2 rounded-lg bg-slate-950/80 border border-slate-800"><span class="text-slate-400">XLogP3 (PubChem):</span> <strong class="text-cyan-300">${escapeHtml(d.xlogp)}</strong></div>
        <div class="p-2 rounded-lg bg-slate-950/80 border border-slate-800"><span class="text-slate-400">HBD / HBA (PubChem):</span> <strong class="text-emerald-300">${escapeHtml(d.hbd)} / ${escapeHtml(d.hba)}</strong></div>
        <div class="col-span-2 p-2 rounded-lg bg-slate-950/80 border border-slate-800 truncate" title="${escapeHtml(d.smiles)}"><span class="text-slate-400">SMILES (PubChem):</span> <span class="text-slate-200">${escapeHtml(d.smiles)}</span></div>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
        <span class="text-[11px] text-slate-400">Catatan: Data kurasi lokal di panel atas tetap dipertahankan; nilai PubChem ditampilkan berdampingan sesuai sumber aslinya.</span>
        <a href="${sanitizeUrl(d.recordUrl)}" target="_blank" rel="noopener noreferrer" class="font-mono text-[11px] text-cyan-400 hover:underline shrink-0">Rekord PubChem ↗</a>
      </div>
    </div>
  `;
}

function togglePubChem2DImage() {
  const canvasEl = document.getElementById('molecule-canvas');
  const imgEl = document.getElementById('pubchem-2d-img');
  const btn = document.getElementById('toggle-pubchem-2d-btn');
  if (!canvasEl || !imgEl || !lastPubChemResult) return;

  showPubChemImageMode = !showPubChemImageMode;
  if (showPubChemImageMode) {
    imgEl.src = lastPubChemResult.image2dUrl;
    imgEl.alt = `Struktur 2D PubChem ${lastPubChemResult.title}`;
    imgEl.classList.remove('hidden');
    canvasEl.classList.add('hidden');
    if (btn) btn.textContent = 'Tampilkan Kanvas Rangka';
  } else {
    imgEl.classList.add('hidden');
    canvasEl.classList.remove('hidden');
    if (btn) btn.textContent = 'Lihat Gambar 2D PubChem';
  }
}

function renderOpenTargetsPanel(res) {
  const panel = document.getElementById('live-opentargets-panel');
  if (!panel) return;
  if (res.status !== 'ok') {
    panel.innerHTML = `
      <div class="space-y-1.5 text-xs">
        <div class="flex items-center justify-between gap-2">
          <span class="font-semibold text-slate-200">Open Targets Platform GraphQL</span>
          ${renderProvenanceTag(res)}
        </div>
        <p class="text-slate-400">${escapeHtml(res.message)}</p>
      </div>
    `;
    return;
  }

  const { disease, target, selectedDrugDisplay } = res.data;
  const renderPgxItem = (p, showDrugs = false) => `
    <li class="p-2 rounded-lg bg-slate-900/70 border border-slate-800/80 space-y-0.5">
      <div class="flex flex-wrap items-center justify-between gap-1.5">
        <span class="font-mono font-semibold text-cyan-300">${escapeHtml(p.haplotypeId)}</span>
        <span class="px-1.5 py-0.5 rounded text-[10px] font-mono bg-emerald-950/70 text-emerald-300 border border-emerald-800/50">Level ${escapeHtml(p.evidenceLevel)} • ${escapeHtml(p.category)}</span>
      </div>
      <div class="text-[11px] text-slate-200">${escapeHtml(p.phenotype)}</div>
      ${showDrugs && p.drugs.length ? `<div class="text-[10px] font-mono text-amber-300">Obat Terkait: ${escapeHtml(p.drugs.join(', '))}</div>` : ''}
    </li>
  `;

  panel.innerHTML = `
    <div class="space-y-3 text-xs">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="font-semibold text-teal-300">Open Targets GraphQL API v4</span>
        ${renderProvenanceTag(res)}
      </div>

      <div class="p-2.5 rounded-lg bg-amber-950/30 border border-amber-800/50 text-[11px] text-amber-200">
        <strong>Catatan Interpretasi Ilmiah:</strong> Association score (0–1) di Open Targets menunjukkan <em>kekuatan bukti</em> keterkaitan target–penyakit dalam literatur/genetik, <strong>BUKAN</strong> probabilitas terjadinya penyakit atau probabilitas keberhasilan terapi. Gen yang terkait dengan penyakit, target terapeutik obat, dan biomarker farmakogenomik respons obat dibedakan secara eksplisit di bawah ini.
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${disease ? `
          <div class="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="font-bold text-white">Asosiasi Penyakit: ${escapeHtml(disease.name)} (${escapeHtml(disease.id)})</span>
              <a href="${sanitizeUrl(disease.url)}" target="_blank" rel="noopener noreferrer" class="text-[10px] font-mono text-cyan-400 hover:underline shrink-0">Open Targets ↗</a>
            </div>
            <div>
              <div class="text-[11px] font-semibold text-slate-300 mb-1">Gen/Target Terasosiasi Penyakit (${disease.totalAssociatedTargets} total):</div>
              <ul class="space-y-1 text-[11px]">
                ${disease.topTargets.map(t => `<li class="flex justify-between gap-2"><span><strong class="font-mono text-cyan-300">${escapeHtml(t.symbol)}</strong> — ${escapeHtml(t.name)}</span><span class="font-mono text-slate-400 shrink-0">skor ${escapeHtml(t.score)}</span></li>`).join('')}
              </ul>
            </div>
            ${disease.topDrugs.length ? `
              <div class="pt-1.5 border-t border-slate-800/80 text-[11px] text-slate-400">
                <strong class="text-slate-300">Kandidat / Target Obat Terapeutik Penyakit (${disease.drugCandidatesCount}):</strong>
                <span class="text-slate-200"> ${disease.topDrugs.map(dr => `${escapeHtml(dr.name)} (${escapeHtml(dr.stage)})`).join(', ')}</span>
              </div>` : ''}
          </div>
        ` : ''}

        ${target ? `
          <div class="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="font-bold text-white">Gen Farmakogenomik: ${escapeHtml(target.symbol)} (Chr ${escapeHtml(target.chromosome)})</span>
              <a href="${sanitizeUrl(target.url)}" target="_blank" rel="noopener noreferrer" class="text-[10px] font-mono text-cyan-400 hover:underline shrink-0">Open Targets ↗</a>
            </div>
            <div class="text-[11px] text-slate-400">${escapeHtml(target.name)}</div>

            <!-- Section 1: Selected Drug Pharmacogenomics -->
            <div class="space-y-1.5">
              <div class="flex items-center justify-between">
                <strong class="text-emerald-300 text-[11px]">Selected Drug Pharmacogenomics (${escapeHtml(selectedDrugDisplay || 'Obat Terpilih')}):</strong>
                <span class="text-[10px] font-mono text-emerald-300">${target.selectedDrugPgxCount} anotasi</span>
              </div>
              ${target.selectedDrugPgx && target.selectedDrugPgx.length > 0 ? `
                <ul class="space-y-1.5 max-h-52 overflow-y-auto custom-scroll pr-1">
                  ${target.selectedDrugPgx.map(p => renderPgxItem(p, false)).join('')}
                </ul>
              ` : `
                <div class="p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400">
                  Data Not Available — Tidak ditemukan anotasi farmakogenomik spesifik untuk <strong>${escapeHtml(selectedDrugDisplay || 'obat ini')}</strong> pada field <em>pharmacogenomics</em> gen ${escapeHtml(target.symbol)} di Open Targets.
                </div>
              `}
            </div>

            <!-- Section 2: Other Drugs Associated with This Gene (Collapsible) -->
            ${target.otherDrugsPgx && target.otherDrugsPgx.length > 0 ? `
              <details class="bg-slate-900/40 rounded-lg border border-slate-800/80 p-2">
                <summary class="cursor-pointer text-[11px] font-medium text-slate-300 hover:text-cyan-300 select-none flex items-center justify-between">
                  <span>Other Drugs Associated with This Gene (${target.otherDrugsPgxCount} anotasi lain pada ${escapeHtml(target.symbol)})</span>
                  <span class="text-[10px] font-mono text-slate-400">Lihat / Tutup</span>
                </summary>
                <ul class="mt-2 space-y-1.5 max-h-48 overflow-y-auto custom-scroll pr-1">
                  ${target.otherDrugsPgx.map(p => renderPgxItem(p, true)).join('')}
                </ul>
              </details>
            ` : ''}
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

function renderCPICLivePanel(res) {
  const panel = document.getElementById('live-cpic-panel');
  if (!panel) return;
  if (res.status !== 'ok') {
    panel.innerHTML = `
      <div class="space-y-1.5 text-xs">
        <div class="flex items-center justify-between gap-2">
          <span class="font-semibold text-slate-200">CPIC REST API</span>
          ${renderProvenanceTag(res)}
        </div>
        <p class="text-slate-400">${escapeHtml(res.message)}</p>
      </div>
    `;
    return;
  }

  const d = res.data;
  const renderPubRow = (pub, isLatest) => {
    const pmidUrl = pub.pmid ? `https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(pub.pmid)}/` : null;
    const doiUrl = pub.doi ? `https://doi.org/${encodeURIComponent(pub.doi).replace(/%2F/g, '/')}` : null;
    return `
      <div class="p-2.5 rounded-lg ${isLatest ? 'bg-emerald-950/25 border border-emerald-700/50' : 'bg-slate-900/60 border border-slate-800/80'} space-y-1">
        <div class="flex flex-wrap items-center justify-between gap-1.5">
          <span class="text-[10px] font-mono font-bold ${isLatest ? 'text-emerald-300' : 'text-slate-400'}">
            ${isLatest ? 'Latest Applicable Guideline Publication' : 'Previous Guideline Publication'} • ${escapeHtml(pub.year || 'N/A')}
          </span>
          <span class="text-[10px] font-mono text-slate-400">${escapeHtml(pub.journal || 'Clin Pharmacol Ther')}</span>
        </div>
        <div class="text-[11px] font-medium text-slate-100">${escapeHtml(pub.title || 'Publikasi Pedoman CPIC')}</div>
        <div class="flex flex-wrap items-center gap-3 text-[10px] font-mono">
          ${pmidUrl ? `<a href="${pmidUrl}" target="_blank" rel="noopener noreferrer" class="text-cyan-400 hover:underline">PMID: ${escapeHtml(pub.pmid)} ↗</a>` : ''}
          ${doiUrl ? `<a href="${doiUrl}" target="_blank" rel="noopener noreferrer" class="text-cyan-400 hover:underline">DOI: ${escapeHtml(pub.doi)} ↗</a>` : ''}
        </div>
      </div>
    `;
  };

  const formatRecordObj = (obj) => {
    if (!obj || typeof obj !== 'object') return '';
    return Object.entries(obj).map(([k, v]) => `${k}: ${v}`).join('; ');
  };

  panel.innerHTML = `
    <div class="space-y-3 text-xs">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="font-semibold text-emerald-300">CPIC Live Guideline: ${escapeHtml(d.name)} (ID ${escapeHtml(d.id)})</span>
        ${renderProvenanceTag(res)}
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
        <div>
          Gen tercakup: <span class="font-mono text-cyan-300">${escapeHtml((d.genes || []).join(', '))}</span> • ClinPGx ID: <span class="font-mono text-slate-200">${escapeHtml(d.clinpgxId || 'N/A')}</span> • Versi API: <span class="font-mono text-slate-200">v${escapeHtml(d.version || 'N/A')}</span>
        </div>
        ${d.url ? `<a href="${sanitizeUrl(d.url)}" target="_blank" rel="noopener noreferrer" class="font-mono text-[11px] text-cyan-400 hover:underline shrink-0">Halaman Resmi Pedoman CPIC/ClinPGx ↗</a>` : ''}
      </div>

      <!-- A. Publication Metadata (Latest vs Previous Guidelines) -->
      <div class="space-y-2 pt-1 border-t border-slate-800/80">
        <div class="text-[11px] font-mono uppercase font-semibold text-cyan-300">Metadata Publikasi Pedoman</div>
        ${d.latestPublication ? renderPubRow(d.latestPublication, true) : '<div class="text-[11px] text-slate-400">Data publikasi tidak tersedia.</div>'}
        ${d.previousPublications && d.previousPublications.length > 0 ? `
          <details class="bg-slate-900/40 rounded-lg border border-slate-800/80 p-2">
            <summary class="cursor-pointer text-[11px] font-medium text-slate-300 hover:text-cyan-300 select-none flex items-center justify-between">
              <span>Previous Guidelines / Publikasi Sebelumnya (${d.previousPublications.length} versi terdahulu)</span>
              <span class="text-[10px] font-mono text-slate-400">Lihat / Tutup</span>
            </summary>
            <div class="mt-2 space-y-2">
              ${d.previousPublications.map(pub => renderPubRow(pub, false)).join('')}
            </div>
          </details>
        ` : ''}
      </div>

      <!-- B. Actual Guideline Recommendations from CPIC API -->
      <div class="space-y-2 pt-2 border-t border-slate-800/80">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-[11px] font-mono uppercase font-semibold text-emerald-300">Rekomendasi Klinis API CPIC (${escapeHtml(d.selectedDrug || 'Obat Terkait')})</span>
          <span class="text-[10px] font-mono text-slate-400">${d.drugFiltered ? 'Difilter khusus untuk obat terpilih' : 'Sampel rekomendasi pedoman'}</span>
        </div>
        ${d.recommendations && d.recommendations.length > 0 ? `
          <div class="space-y-1.5 max-h-56 overflow-y-auto custom-scroll pr-1">
            ${d.recommendations.map(rec => `
              <div class="p-2.5 rounded-lg bg-slate-950/75 border border-slate-800 space-y-1 text-[11px]">
                <div class="flex flex-wrap items-center justify-between gap-1.5">
                  <span class="font-semibold text-cyan-300">${escapeHtml(formatRecordObj(rec.phenotypes) || formatRecordObj(rec.activityScore) || 'Profil Genotipe')}</span>
                  <span class="px-1.5 py-0.5 rounded text-[10px] font-mono bg-cyan-950/60 text-cyan-300 border border-cyan-800/50">${escapeHtml(rec.classification)}</span>
                </div>
                ${formatRecordObj(rec.implications) ? `<div class="text-slate-400"><strong>Implikasi:</strong> ${escapeHtml(formatRecordObj(rec.implications))}</div>` : ''}
                ${rec.recommendation ? `<div class="text-slate-200"><strong>Rekomendasi:</strong> ${escapeHtml(rec.recommendation)}</div>` : ''}
              </div>
            `).join('')}
          </div>
        ` : '<div class="text-[11px] text-slate-400">Rekomendasi terstruktur untuk obat ini tidak tersedia di endpoint rekomendasi API CPIC.</div>'}
      </div>
    </div>
  `;
}

// ----------------------------------------------------------------------------
// 7. SCIENTIFIC SOURCES HUB VIEW
// ----------------------------------------------------------------------------
function renderConsolidatedSourcesView() {
  const refBody = document.getElementById('sources-all-references-tbody');
  if (!refBody) return;

  const rows = [];
  masterDiseases.forEach(d => {
    (d.references || []).forEach(r => {
      rows.push({
        condition: d.name,
        gene: d.geneSymbol,
        drug: d.genericDrugName || d.drugName,
        title: r.title,
        org: r.organization,
        year: r.year,
        pmid: r.pmid,
        doi: r.doi,
        level: r.evidenceLevel,
        url: r.url
      });
    });
  });

  refBody.innerHTML = rows.map(r => `
    <tr class="hover:bg-slate-800/30 transition">
      <td class="py-2.5 px-3 text-slate-200 font-medium">${escapeHtml(r.condition)}</td>
      <td class="py-2.5 px-3 font-mono text-cyan-300">${escapeHtml(r.gene)}</td>
      <td class="py-2.5 px-3 text-slate-300">${escapeHtml(r.drug)}</td>
      <td class="py-2.5 px-3">
        <a href="${sanitizeUrl(r.url)}" target="_blank" rel="noopener noreferrer" class="text-cyan-300 hover:underline">${escapeHtml(r.title)} ↗</a>
        <div class="text-[10px] text-slate-400 font-mono">${escapeHtml(r.org)} (${escapeHtml(r.year)}) • ${escapeHtml(r.level || '')}</div>
      </td>
      <td class="py-2.5 px-3 font-mono text-[11px] text-slate-300 whitespace-nowrap space-y-0.5">
        ${r.pmid && r.pmid !== 'Not Applicable' && r.pmid !== 'Data Not Available' ? `<div><a href="https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(String(r.pmid).replace(/^PMID:\s*/i, ''))}/" target="_blank" rel="noopener noreferrer" class="text-cyan-400 hover:underline">PMID: ${escapeHtml(r.pmid)} ↗</a></div>` : '<div>N/A</div>'}
        ${r.doi && r.doi !== 'Not Applicable' && r.doi !== 'Not Available' ? `<div class="text-[10px]"><a href="https://doi.org/${encodeURIComponent(r.doi).replace(/%2F/g, '/')}" target="_blank" rel="noopener noreferrer" class="text-slate-400 hover:text-cyan-300 hover:underline">DOI ↗</a></div>` : ''}
      </td>
    </tr>
  `).join('');
}

async function testAllApisConnectivity() {
  const statusEl = document.getElementById('api-connectivity-result');
  if (!statusEl) return;
  statusEl.innerHTML = `<span class="text-cyan-300 text-xs">Menguji koneksi langsung ke PubChem, Open Targets, dan CPIC...</span>`;

  const [pub, ot, cpic] = await Promise.all([
    fetchPubChemCompound('clopidogrel', true),
    fetchOpenTargetsInsights(DEFAULT_CPIC_DISEASES[0], true),
    fetchCPICLiveGuideline(DEFAULT_CPIC_DISEASES[0], true)
  ]);

  const badge = (r) => r.status === 'ok'
    ? `<span class="text-emerald-300 font-mono font-bold">OK (${escapeHtml(r.provenanceLabel)})</span>`
    : `<span class="text-rose-300 font-mono font-bold">GAGAL (${escapeHtml(r.message)})</span>`;

  statusEl.innerHTML = `
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs mt-2">
      <div class="p-3 rounded-xl bg-slate-950 border border-slate-800"><div>PubChem PUG REST</div>${badge(pub)}</div>
      <div class="p-3 rounded-xl bg-slate-950 border border-slate-800"><div>Open Targets GraphQL</div>${badge(ot)}</div>
      <div class="p-3 rounded-xl bg-slate-950 border border-slate-800"><div>CPIC REST API</div>${badge(cpic)}</div>
    </div>
  `;
}

// ----------------------------------------------------------------------------
// 8. MODAL PRESETS, PUBCHEM AUTOFILL & SAFE USER DATA ENTRY
// ----------------------------------------------------------------------------
const MODAL_PRESETS = {
  ssri: {
    name: "Gangguan Depresi Mayor (Sertraline / CYP2C19)",
    category: "Neurologi & Psikiatri",
    geneSymbol: "CYP2C19",
    geneLocus: "10q23.33",
    drugName: "Sertraline",
    variantAllele: "CYP2C19*2",
    variantRsid: "rs4244285",
    moa: "Penghambat ambilan kembali serotonin selektif (SSRI) pada transporter SERT; klirens hepatik sebagian melalui CYP2C19 dan CYP2B6.",
    pathophysiology: "Pada CYP2C19 Poor Metabolizer, klirens sertraline menurun sehingga paparan plasma meningkat dan memerlukan pertimbangan dosis awal lebih rendah atau alternatif non-CYP2C19 sesuai CPIC 2023.",
    refTitle: "CPIC Guideline for CYP2D6, CYP2C19, CYP2B6, SLC6A4, HTR2A and SSRI Antidepressants",
    refUrl: "https://pubmed.ncbi.nlm.nih.gov/37032427/",
    refId: "PMID: 37032427",
    refYear: "2023"
  },
  phenytoin: {
    name: "Epilepsi & Kejang Status (Phenytoin / CYP2C9 & HLA-B*15:02)",
    category: "Neurologi & Psikiatri",
    geneSymbol: "CYP2C9",
    geneLocus: "10q23.33",
    drugName: "Phenytoin",
    variantAllele: "CYP2C9*3",
    variantRsid: "rs1057910",
    moa: "Memblokir kanal natrium bergantung-tegangan neuronal untuk menstabilkan membran akson dan mencegah letupan kejang.",
    pathophysiology: "Phenytoin memiliki farmakokinetik non-linear (jenuh) yang terutama dibersihkan oleh CYP2C9. Penurunan fungsi CYP2C9 meningkatkan kadar plasma dan risiko toksisitas neurologis (nistagmus, ataksia).",
    refTitle: "CPIC Guideline for CYP2C9 and HLA-B Genotypes and Phenytoin Dosing: 2020 Update",
    refUrl: "https://pubmed.ncbi.nlm.nih.gov/32779747/",
    refId: "PMID: 32779747",
    refYear: "2020"
  },
  voriconazole: {
    name: "Aspergilosis Invasif (Voriconazole / CYP2C19)",
    category: "Infeksi/Sistemik",
    geneSymbol: "CYP2C19",
    geneLocus: "10q23.33",
    drugName: "Voriconazole",
    variantAllele: "CYP2C19*17",
    variantRsid: "rs12248560",
    moa: "Antijamur triazol yang menghambat enzim 14-alfa-demetilase (CYP51) jamur, mengganggu sintesis ergosterol membran sel jamur.",
    pathophysiology: "Voriconazole dimetabolisme terutama oleh CYP2C19. Pada Rapid/Ultrarapid Metabolizer (*17), konsentrasi serum sering subterapeutik sehingga berisiko gagal terapi infeksi jamur invasif.",
    refTitle: "CPIC Guideline for CYP2C19 and Voriconazole Therapy",
    refUrl: "https://pubmed.ncbi.nlm.nih.gov/27981572/",
    refId: "PMID: 27981572",
    refYear: "2017"
  }
};

let modalPubChemPreview = null;

function loadModalPreset(presetKey) {
  const preset = MODAL_PRESETS[presetKey];
  if (!preset) return;

  document.getElementById('modal-disease-name').value = preset.name;
  document.getElementById('modal-disease-category').value = preset.category;
  document.getElementById('modal-gene-symbol').value = preset.geneSymbol;
  document.getElementById('modal-gene-locus').value = preset.geneLocus;
  document.getElementById('modal-drug-name').value = preset.drugName;
  document.getElementById('modal-variant-allele').value = preset.variantAllele;
  document.getElementById('modal-variant-rsid').value = preset.variantRsid;
  document.getElementById('modal-moa').value = preset.moa;
  document.getElementById('modal-pathophysiology').value = preset.pathophysiology;
  document.getElementById('modal-ref-title').value = preset.refTitle;
  document.getElementById('modal-ref-url').value = preset.refUrl;
  document.getElementById('modal-ref-id').value = preset.refId;
  document.getElementById('modal-ref-year').value = preset.refYear;

  showToast(`Contoh template ${preset.drugName} dimuat. Klik "Autofill dari PubChem" untuk mengambil data molekul resmi!`, "info");
}

async function autofillModalFromPubChem() {
  const drugInput = document.getElementById('modal-drug-name');
  const statusBox = document.getElementById('modal-pubchem-status');
  const drugVal = (drugInput ? drugInput.value : '').trim();

  if (!drugVal) {
    showToast("Masukkan nama obat terlebih dahulu sebelum autofill PubChem.", "error");
    return;
  }

  if (statusBox) {
    statusBox.classList.remove('hidden');
    statusBox.innerHTML = `<span class="text-cyan-300">Mencari "${escapeHtml(drugVal)}" di PubChem PUG REST API...</span>`;
  }

  const res = await fetchPubChemCompound(drugVal, false);
  if (res.status !== 'ok') {
    modalPubChemPreview = null;
    if (statusBox) {
      statusBox.innerHTML = `<span class="text-rose-300">${escapeHtml(res.message)}</span>`;
    }
    return;
  }

  const d = res.data;
  modalPubChemPreview = d;
  document.getElementById('modal-mw').value = d.mw;
  document.getElementById('modal-logp').value = d.xlogp;
  document.getElementById('modal-hbd').value = d.hbd !== 'Data Not Available' ? d.hbd : '';
  document.getElementById('modal-hba').value = d.hba !== 'Data Not Available' ? d.hba : '';
  document.getElementById('modal-formula').value = d.formula;
  document.getElementById('modal-smiles').value = d.smiles;

  if (statusBox) {
    statusBox.innerHTML = `
      <div class="text-emerald-300 font-semibold">Berhasil diambil dari PubChem (CID ${escapeHtml(d.cid)} — ${escapeHtml(d.title)}). Silakan tinjau nilai di bawah sebelum menyimpan.</div>
      <div class="text-[10px] text-slate-300 mt-0.5">Formula: ${escapeHtml(d.formula)} | MW: ${escapeHtml(d.mw)} | XLogP3: ${escapeHtml(d.xlogp)}</div>
    `;
  }
  showToast(`Data molekul ${d.title} berhasil diambil dari PubChem untuk ditinjau.`, "success");
}

function openCustomDiseaseModal() {
  modalPubChemPreview = null;
  const statusBox = document.getElementById('modal-pubchem-status');
  if (statusBox) statusBox.classList.add('hidden');
  document.getElementById('custom-disease-modal').classList.remove('hidden');
}

function closeCustomDiseaseModal() {
  document.getElementById('custom-disease-modal').classList.add('hidden');
  document.getElementById('custom-disease-form').reset();
  modalPubChemPreview = null;
}

function handleSaveCustomDisease(e) {
  e.preventDefault();

  const name = document.getElementById('modal-disease-name').value.trim();
  const category = document.getElementById('modal-disease-category').value;
  const gene = document.getElementById('modal-gene-symbol').value.trim().toUpperCase();
  const locus = document.getElementById('modal-gene-locus').value.trim() || 'Data Not Available';
  const drug = document.getElementById('modal-drug-name').value.trim();
  const variantAllele = document.getElementById('modal-variant-allele').value.trim() || 'Data Not Available';
  const variantRsidRaw = document.getElementById('modal-variant-rsid').value.trim();
  const variantRsid = variantRsidRaw ? variantRsidRaw : 'Data Not Available';
  const moa = document.getElementById('modal-moa').value.trim() || 'Data Not Available';
  const pathophysiology = document.getElementById('modal-pathophysiology').value.trim();
  const inheritance = document.getElementById('modal-inheritance').value.trim() || 'Data Not Available';
  const cpicSummary = document.getElementById('modal-cpic-summary').value.trim() || 'Data Not Available — Memerlukan tinjauan pedoman klinis tervalidasi.';

  const mw = document.getElementById('modal-mw').value.trim() || 'Data Not Available';
  const xlogp = document.getElementById('modal-logp').value.trim() || 'Data Not Available';
  const hbdRaw = document.getElementById('modal-hbd').value.trim();
  const hbaRaw = document.getElementById('modal-hba').value.trim();
  const formula = document.getElementById('modal-formula').value.trim() || 'Data Not Available';
  const smiles = document.getElementById('modal-smiles').value.trim() || 'Data Not Available';

  const refTitle = document.getElementById('modal-ref-title').value.trim();
  const refUrl = document.getElementById('modal-ref-url').value.trim();
  const refId = document.getElementById('modal-ref-id').value.trim();
  const refYear = document.getElementById('modal-ref-year').value.trim();

  const references = [];
  if (refTitle) {
    references.push({
      title: refTitle,
      organization: "User-Provided Reference (Not Yet Verified)",
      year: refYear || "Data Not Available",
      pmid: refId || "Data Not Available",
      doi: "Data Not Available",
      evidenceLevel: "User-Added Reference",
      url: sanitizeUrl(refUrl || "#"),
      supports: "Informasi pendukung entri tambahan pengguna"
    });
  }
  if (modalPubChemPreview && modalPubChemPreview.cid) {
    references.push({
      title: `PubChem Compound CID ${modalPubChemPreview.cid} (${modalPubChemPreview.title})`,
      organization: "NCBI PubChem API",
      year: new Date().getFullYear().toString(),
      pmid: "Not Applicable",
      doi: "Not Applicable",
      evidenceLevel: "Live API Data (Autofill)",
      url: modalPubChemPreview.recordUrl,
      supports: "Parameter kimia medisinal (formula, MW, XLogP3, HBD/HBA, SMILES)"
    });
  }

  const newId = 'custom-' + Date.now();
  const newEntry = {
    id: newId,
    isUserAdded: true,
    provenance: "User-Added Data",
    verificationStatus: "Not Yet Verified",
    name: name,
    altName: `Input Pengguna (Belum Diverifikasi) — ${gene} / ${drug}`,
    category: category,
    description: pathophysiology,
    inheritance: inheritance,
    guidelineAuthority: "User-Added (Not Yet Verified)",
    cpicLevel: "Not Yet Verified",
    cpicGuidelineId: null,
    efoId: null,
    geneSymbol: gene,
    officialGeneSymbol: gene,
    geneLocus: locus,
    geneRoles: ["Data Pengguna (Peran Gen Belum Diverifikasi)"],
    variantClassificationNote: "Entri tambahan pengguna — belum melalui tinjauan kurasi ilmiah independen.",
    normalGeneFunction: "Data Not Available",
    pathophysiology: pathophysiology,
    drugName: drug,
    genericDrugName: normalizeDrugSearchTerm(drug),
    drugClass: "Data Not Available",
    indication: name,
    moa: moa,
    pharmacologicalTarget: "Data Not Available",
    pkAdme: {
      absorption: "Data Not Available",
      distribution: "Data Not Available",
      metabolism: "Data Not Available",
      excretion: "Data Not Available"
    },
    geneticInfluenceOnDrug: pathophysiology,
    adverseReactions: "Data Not Available",
    targetPathway: "Data Not Available",
    interactions: "Data Not Available",
    monitoring: "Data Not Available",
    phenotypes: [],
    variants: variantAllele !== 'Data Not Available' || variantRsid !== 'Data Not Available'
      ? [{
          rsid: variantRsid,
          allele: variantAllele,
          change: "Data Not Available",
          impact: "Not Yet Verified",
          risk: "Belum Diverifikasi"
        }]
      : [],
    params: {
      pubchemCid: modalPubChemPreview ? modalPubChemPreview.cid : null,
      formula: formula,
      mw: mw,
      xlogp: xlogp,
      xlogpLabel: modalPubChemPreview ? "XLogP3 (PubChem Autofill)" : "XLogP (User Input)",
      hbd: hbdRaw !== '' ? parseInt(hbdRaw, 10) : 'Data Not Available',
      hba: hbaRaw !== '' ? parseInt(hbaRaw, 10) : 'Data Not Available',
      smiles: smiles
    },
    moleculeType: 'generic',
    qualitativeChart: null,
    cpicRecs: [
      {
        phenotype: `${gene} (${variantAllele})`,
        action: "Ringkasan Pengguna (Belum Diverifikasi)",
        details: cpicSummary,
        badgeColor: "border-amber-500/40 text-amber-300 bg-amber-950/30"
      }
    ],
    references: references
  };

  masterDiseases.unshift(newEntry);
  saveDatabase();
  closeCustomDiseaseModal();
  renderDashboardStats();
  renderCategoryFilters();
  setCategoryFilter('ALL');
  selectDisease(newId);
  initSimulatorSection();
  showToast("Data tambahan pengguna disimpan (berlabel Not Yet Verified)!", "success");
}

// ----------------------------------------------------------------------------
// 9. BOOTSTRAP ON DOMContentLoaded
// ----------------------------------------------------------------------------
window.addEventListener('DOMContentLoaded', () => {
  const printDateEl = document.getElementById('print-date');
  if (printDateEl) {
    printDateEl.textContent = new Date().toLocaleDateString('id-ID', {
      day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  }
  initDatabase();
  renderDashboardStats();
  renderCategoryFilters();
  renderDiseaseList();
  selectDisease(activeDiseaseId);
  initSimulatorSection();
  initLearningSection();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const modal = document.getElementById('custom-disease-modal');
    if (modal && !modal.classList.contains('hidden')) {
      closeCustomDiseaseModal();
      return;
    }
    clearSearchInput();
  }
});
