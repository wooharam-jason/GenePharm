// ============================================================================
// GenePharm Explorer — Core Application Controller (Multi-Page Light Mode)
// Integrates teammate abf5668 features (20 curated entries, hybrid live APIs,
// PubChem autofill, qualitative charts, simulator, quiz/cases, references)
// into the Clean Clinical Light Mode multi-page portal.
// ============================================================================

const STORAGE_KEY = 'genepharm_master_db_v2';
let masterDiseases = [];
let activeDiseaseId = "clopidogrel-resistance";
let activeCategory = "ALL";
let activeSort = "default";
let showAllSourcesRows = false;
let cpicChartInstance = null;
let lastPubChemResult = null;
let lastLiveApiPayload = { diseaseId: null, pub: null, ot: null, cpic: null };
let showPubChemImageMode = false;
let molecule3DViewer = null;

function _t(key, params) {
  return typeof t === 'function' ? t(key, params) : key;
}
function _lang() {
  return typeof getGenePharmLang === 'function' ? getGenePharmLang() : 'en';
}
function _locDisease(d) {
  return (typeof GenePharmI18n !== 'undefined' && GenePharmI18n.localizeDisease)
    ? GenePharmI18n.localizeDisease(d)
    : d;
}
function _locCategory(cat) {
  return (typeof GenePharmI18n !== 'undefined' && GenePharmI18n.localizeCategory)
    ? GenePharmI18n.localizeCategory(cat)
    : cat;
}
function _dateLocale() {
  return _lang() === 'en' ? 'en-US' : 'id-ID';
}

function getOrCreateMolecule3DViewer() {
  if (molecule3DViewer) return molecule3DViewer;
  if (typeof GenePharmMolecule3DViewer === 'undefined') return null;
  const stage = document.getElementById('mol3d-stage');
  const canvas = document.getElementById('molecule-3d-canvas');
  if (!stage || !canvas) return null;

  molecule3DViewer = new GenePharmMolecule3DViewer({
    container: stage,
    canvas: canvas,
    loadingEl: 'mol3d-loading',
    statusBadgeEl: 'mol3d-status-badge',
    fallbackBoxEl: 'mol3d-fallback-box',
    fallback2DCanvasId: 'molecule-canvas'
  });
  molecule3DViewer.onUiStateChange = syncMolecule3DControlButtons;
  syncMolecule3DControlButtons({
    autoRotate: molecule3DViewer.autoRotate,
    interactionMode: molecule3DViewer.interactionMode,
    showHydrogens: molecule3DViewer.showHydrogens
  });
  return molecule3DViewer;
}

function syncMolecule3DControlButtons(state) {
  const spinBtn = document.getElementById('mol3d-spin-btn');
  const modeBtn = document.getElementById('mol3d-mode-btn');
  const hBtn = document.getElementById('mol3d-h-btn');

  if (spinBtn) {
    spinBtn.textContent = state.autoRotate ? _t('chem.btn.spinOn') : _t('chem.btn.spinOff');
    spinBtn.className = state.autoRotate
      ? 'px-2.5 py-1 rounded-full bg-[#E8F6F5] hover:bg-[#D5EFEA] text-[#1D5E5A] border border-[#B9E2DF] text-[10.5px] font-mono font-semibold transition'
      : 'px-2.5 py-1 rounded-full bg-[#F8FAFC] hover:bg-[#EAF4FA] text-[#5E7387] border border-[#E1ECEB] text-[10.5px] font-mono font-semibold transition';
  }
  if (modeBtn) {
    const isPan = state.interactionMode === 'pan';
    modeBtn.textContent = isPan ? _t('chem.btn.modePan') : _t('chem.btn.modeRotate');
    modeBtn.className = isPan
      ? 'px-2.5 py-1 rounded-full bg-[#EAF4FA] hover:bg-[#DCEEF8] text-[#20364D] border border-[#318F89] text-[10.5px] font-mono font-semibold transition'
      : 'px-2.5 py-1 rounded-full bg-[#F8FAFC] hover:bg-[#EAF4FA] text-[#20364D] border border-[#E1ECEB] text-[10.5px] font-mono font-semibold transition';
  }
  if (hBtn) {
    hBtn.textContent = state.showHydrogens ? _t('chem.btn.hShow') : _t('chem.btn.hHide');
    hBtn.className = state.showHydrogens
      ? 'px-2.5 py-1 rounded-full bg-[#E8F6F5] hover:bg-[#D5EFEA] text-[#1D5E5A] border border-[#B9E2DF] text-[10.5px] font-mono font-semibold transition'
      : 'px-2.5 py-1 rounded-full bg-[#F8FAFC] hover:bg-[#EAF4FA] text-[#5E7387] border border-[#E1ECEB] text-[10.5px] font-mono font-semibold transition';
  }
}

let showManual2DSkeletonMode = false;

function toggleMolecule3D2DMode() {
  const canvas3DEl = document.getElementById('molecule-3d-canvas');
  const canvas2DEl = document.getElementById('molecule-canvas');
  const imgEl = document.getElementById('pubchem-2d-img');
  const fallbackBox = document.getElementById('mol3d-fallback-box');
  const toggleBtn = document.getElementById('mol-view-toggle-btn');
  const current = masterDiseases.find(d => d.id === activeDiseaseId);
  if (!current || !canvas2DEl) return;

  showManual2DSkeletonMode = !showManual2DSkeletonMode;
  showPubChemImageMode = false;
  if (imgEl) imgEl.classList.add('hidden');

  if (showManual2DSkeletonMode) {
    if (canvas3DEl) canvas3DEl.classList.add('hidden');
    if (fallbackBox) fallbackBox.classList.add('hidden');
    canvas2DEl.classList.remove('hidden');
    if (typeof draw2DChemicalCanvas === 'function') {
      draw2DChemicalCanvas(current.moleculeType || 'generic');
    }
    if (toggleBtn) toggleBtn.textContent = _t('chem.btn.view3d');
  } else {
    canvas2DEl.classList.add('hidden');
    if (canvas3DEl) canvas3DEl.classList.remove('hidden');
    if (toggleBtn) toggleBtn.textContent = _t('chem.btn.view2d');
    renderMolecule3DForDisease(current);
  }
}

function resetMolecule3DView() {
  const viewer = getOrCreateMolecule3DViewer();
  if (viewer) viewer.resetView(false);
}

function toggleMolecule3DSpin() {
  const viewer = getOrCreateMolecule3DViewer();
  if (viewer) viewer.toggleAutoRotate();
}

function toggleMolecule3DMode() {
  const viewer = getOrCreateMolecule3DViewer();
  if (viewer) viewer.toggleInteractionMode();
}

function toggleMolecule3DHydrogens() {
  const viewer = getOrCreateMolecule3DViewer();
  if (viewer) viewer.toggleHydrogens();
}

function renderMolecule3DForDisease(disease) {
  const viewer = getOrCreateMolecule3DViewer();
  const params = disease.params || {};
  if (viewer) {
    viewer.loadCompound({
      id: disease.id,
      drugName: disease.drugName,
      genericDrugName: disease.genericDrugName,
      moleculeType: disease.moleculeType || 'generic',
      pubchemCid: params.pubchemCid || null,
      smiles: params.smiles || '',
      formula: params.formula || ''
    });
  } else if (typeof draw2DChemicalCanvas === 'function') {
    const fallback2D = document.getElementById('molecule-canvas');
    if (fallback2D) fallback2D.classList.remove('hidden');
    draw2DChemicalCanvas(disease.moleculeType || 'generic');
  }
}

// Helper: map dark-mode semantic badge classes from curated data to Clean Clinical Light Mode
function mapSemanticCardTone(badgeStr = '', fallbackHint = '') {
  const hint = `${badgeStr} ${fallbackHint}`.toLowerCase();
  if (hint.includes('rose') || hint.includes('fatal') || hint.includes('kontraindikasi') || hint.includes('hindari') || hint.includes('contraindicat') || hint.includes('avoid') || hint.includes('high risk') || hint.includes('severe toxicity')) {
    return {
      card: 'bg-[#FFF9FA] border-[#F3C0CA] border-l-4 border-l-[#C83349]',
      pill: 'bg-[#FDF0F2] text-[#B4233C] border-[#F3C0CA]',
      label: 'text-[#B4233C]'
    };
  }
  if (hint.includes('amber') || hint.includes('sedang') || hint.includes('reduksi') || hint.includes('alternatif') || hint.includes('batasi') || hint.includes('vus') || hint.includes('perhatian') || hint.includes('moderate') || hint.includes('reduc') || hint.includes('alternative') || hint.includes('limit') || hint.includes('caution')) {
    return {
      card: 'bg-[#FFFDF7] border-[#F3D58D] border-l-4 border-l-[#D97706]',
      pill: 'bg-[#FEF7E6] text-[#9A5B06] border-[#F3D58D]',
      label: 'text-[#9A5B06]'
    };
  }
  if (hint.includes('emerald') || hint.includes('normal') || hint.includes('standar') || hint.includes('aman') || hint.includes('sensitif') || hint.includes('superior') || hint.includes('standard') || hint.includes('safe') || hint.includes('sensitiv')) {
    return {
      card: 'bg-[#F4FBF9] border-[#B9E2DF] border-l-4 border-l-[#318F89]',
      pill: 'bg-[#E8F6F5] text-[#1D5E5A] border-[#B9E2DF]',
      label: 'text-[#1D5E5A]'
    };
  }
  if (hint.includes('cyan') || hint.includes('ultrarapid') || hint.includes('tripel') || hint.includes('meningkat') || hint.includes('triple') || hint.includes('increas') || hint.includes('eligible')) {
    return {
      card: 'bg-[#F4F9FD] border-[#CFE4F2] border-l-4 border-l-[#20364D]',
      pill: 'bg-[#EAF4FA] text-[#20364D] border-[#CFE4F2]',
      label: 'text-[#20364D]'
    };
  }
  return {
    card: 'bg-[#F8FAFC] border-[#E1ECEB] border-l-4 border-l-[#5E7387]',
    pill: 'bg-[#EAF4FA] text-[#5E7387] border-[#E1ECEB]',
    label: 'text-[#5E7387]'
  };
}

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
  if (cloned.chartData && !cloned.qualitativeChart) {
    delete cloned.chartData;
    cloned.qualitativeChart = null;
  }
  return cloned;
}

function initDatabase() {
  if (typeof DEFAULT_CPIC_DISEASES === 'undefined') return;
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
  if (confirm(_t('toast.resetConfirm', { count: totalCurated }))) {
    masterDiseases = JSON.parse(JSON.stringify(DEFAULT_CPIC_DISEASES));
    saveDatabase();
    activeDiseaseId = masterDiseases[0].id;
    renderDashboardStats();
    renderCategoryFilters();
    renderDiseaseList();
    selectDisease(activeDiseaseId, false);
    if (typeof initSimulatorSection === 'function') initSimulatorSection();
    showToast(_t('toast.resetDone', { count: totalCurated }), "info");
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
    showToast(_t('toast.exportDone'), "success");
  } catch (err) {
    console.error('Export database failed:', err);
    showToast(_t('toast.exportFail'), "error");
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
        selectDisease(activeDiseaseId, false);
        if (typeof initSimulatorSection === 'function') initSimulatorSection();
        showToast(_t('toast.importDone', { count: imported.length }), "success");
      } else {
        showToast(_t('toast.importInvalidSchema'), "error");
      }
    } catch (err) {
      showToast(_t('toast.importInvalidFormat'), "error");
    }
    event.target.value = '';
  };
  reader.readAsText(file);
}

// ----------------------------------------------------------------------------
// 2. NAVIGATION COMPATIBILITY & DASHBOARD STATS
// ----------------------------------------------------------------------------
function switchMainView(viewName) {
  if (viewName === 'explorer') window.location.href = 'database.html';
  else if (viewName === 'simulator') window.location.href = 'simulator.html';
  else if (viewName === 'learning') window.location.href = 'knowledge.html#interactive-learning';
  else if (viewName === 'sources') window.location.href = 'about.html#scientific-sources';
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
    const label = isAll ? `${_t('cat.ALL')} (${masterDiseases.length})` : `${_locCategory(cat)} (${counts[cat]})`;
    const isActive = activeCategory === cat;
    return `
      <button type="button" onclick="setCategoryFilter('${escapeHtml(cat)}')" data-category="${escapeHtml(cat)}"
        class="category-btn px-3.5 py-1.5 text-xs whitespace-nowrap ${isActive ? 'active' : 'font-medium'}">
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
  const styles = {
    success: 'bg-white text-[#20364D] border-[#B9E2DF] border-l-4 border-l-[#318F89]',
    error: 'bg-white text-[#B4233C] border-[#F3C0CA] border-l-4 border-l-[#C83349]',
    info: 'bg-white text-[#20364D] border-[#CFE4F2] border-l-4 border-l-[#20364D]'
  };
  const dotStyles = {
    success: 'bg-[#318F89]',
    error: 'bg-[#C83349]',
    info: 'bg-[#20364D]'
  };

  toast.className = `px-4 py-2.5 rounded-lg border shadow-md text-xs font-medium flex items-center gap-2.5 transform transition-all duration-300 pointer-events-auto opacity-0 translate-y-2 ${styles[type] || styles.info}`;
  toast.innerHTML = `
    <span class="w-2 h-2 rounded-full shrink-0 ${dotStyles[type] || dotStyles.info}"></span>
    <span>${escapeHtml(message)}</span>
  `;

  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.remove('opacity-0', 'translate-y-2'));
  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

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
    clearBtn.classList.toggle('hidden', query.trim().length === 0);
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

function setDiseaseSort(sortMode) {
  activeSort = sortMode || 'default';
  renderDiseaseList();
  const listEl = document.getElementById('disease-list-container');
  if (listEl && window.GenePharmUX) window.GenePharmUX.triggerSwapFade(listEl);
}

function copyActiveSmiles() {
  const smilesEl = document.getElementById('param-smiles');
  const btn = document.getElementById('copy-smiles-btn');
  const val = (smilesEl ? smilesEl.textContent : '').trim();
  if (!val || val === '-' || val === 'Data Not Available' || val === 'Not Applicable') return;

  const onSuccess = () => {
    if (btn) {
      const span = btn.querySelector('span');
      if (span) span.textContent = _t('ux.copied');
      btn.classList.add('bg-[#E8F6F5]', 'border-[#318F89]', 'text-[#1D5E5A]');
      setTimeout(() => {
        if (span) span.textContent = _t('ux.copySmiles');
        btn.classList.remove('bg-[#E8F6F5]', 'border-[#318F89]', 'text-[#1D5E5A]');
      }, 1800);
    }
    showToast(_t('ux.smilesCopied'), 'success');
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(val).then(onSuccess).catch(() => {});
  } else {
    const ta = document.createElement('textarea');
    ta.value = val;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); onSuccess(); } catch (_) {}
    ta.remove();
  }
}

function renderDiseaseList() {
  const container = document.getElementById('disease-list-container');
  if (!container) return;
  const searchInput = document.getElementById('disease-search-input');
  const rawQuery = (searchInput ? searchInput.value : '').toLowerCase().trim();
  const normQuery = normalizeForSearch(rawQuery);

  const filtered = masterDiseases.filter(raw => {
    const d = _locDisease(raw);
    const matchesCategory = (activeCategory === 'ALL' || raw.category === activeCategory);
    if (!rawQuery) return matchesCategory;
    const searchable = [
      raw.name, raw.altName, d.name, d.altName, raw.geneSymbol, raw.officialGeneSymbol,
      raw.drugName, raw.genericDrugName, raw.category, _locCategory(raw.category), raw.drugClass, d.drugClass,
      ...(Array.isArray(raw.variants) ? raw.variants.map(v => `${v.rsid} ${v.allele} ${v.change}`) : [])
    ].join(' ');
    const matchesQuery = searchable.toLowerCase().includes(rawQuery) || normalizeForSearch(searchable).includes(normQuery);
    return matchesCategory && matchesQuery;
  });

  if (activeSort === 'az') {
    filtered.sort((a, b) => (_locDisease(a).name || '').localeCompare(_locDisease(b).name || ''));
  } else if (activeSort === 'gene') {
    filtered.sort((a, b) => (a.geneSymbol || '').localeCompare(b.geneSymbol || ''));
  } else if (activeSort === 'category') {
    filtered.sort((a, b) => _locCategory(a.category).localeCompare(_locCategory(b.category)) || (_locDisease(a).name || '').localeCompare(_locDisease(b).name || ''));
  }

  const badgeCount = document.getElementById('disease-badge-count');
  if (badgeCount) badgeCount.textContent = _t('db.entryCount', { count: filtered.length });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="p-6 text-center text-[#5E7387]">
        <svg class="w-8 h-8 mx-auto mb-2 text-[#9BB4C2]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
        <p class="text-xs font-medium text-[#20364D]">${escapeHtml(_t('db.emptySearch'))}</p>
        <button type="button" onclick="clearSearchInput(); setCategoryFilter('ALL');" class="mt-2 text-xs font-semibold text-[#318F89] hover:underline">${escapeHtml(_t('db.resetFilter'))}</button>
      </div>
    `;
    return;
  }

  const catBadgeStyle = (cat) => {
    if (cat === 'Onkologi') return 'bg-[#FDF0F2] text-[#B4233C] border-[#F3C0CA]';
    if (cat === 'Kardiologi') return 'bg-[#EAF4FA] text-[#20364D] border-[#CFE4F2]';
    if (cat === 'Metabolik & Imunologi' || cat === 'Metabolik') return 'bg-[#FEF7E6] text-[#9A5B06] border-[#F3D58D]';
    if (cat === 'Neurologi & Psikiatri') return 'bg-[#F3EFFA] text-[#5B3A99] border-[#D8CCF0]';
    if (cat === 'Infeksi/Sistemik') return 'bg-[#E8F6F5] text-[#1D5E5A] border-[#B9E2DF]';
    return 'bg-[#EAF4FA] text-[#5E7387] border-[#E1ECEB]';
  };

  container.innerHTML = filtered.map(raw => {
    const d = _locDisease(raw);
    const isActive = d.id === activeDiseaseId;
    const isUser = Boolean(d.isUserAdded);
    return `
      <button type="button" onclick="selectDisease('${escapeHtml(d.id)}')"
        class="w-full text-left px-4 py-3.5 transition-colors relative flex flex-col gap-1.5 ${isActive ? 'bg-[#E8F6F5]/75' : 'bg-white hover:bg-[#F8FAFC]'}">
        ${isActive ? '<span class="absolute left-0 top-0 bottom-0 w-[3.5px] bg-[#318F89]"></span>' : ''}
        <div class="flex items-center justify-between gap-2">
          <span class="text-[10px] font-medium px-2 py-0.5 rounded-full border ${catBadgeStyle(raw.category)}">
            ${escapeHtml(_locCategory(raw.category))}
          </span>
          <span class="text-[10px] font-mono font-semibold ${isUser ? 'text-[#9A5B06]' : isActive ? 'text-[#318F89]' : 'text-[#7C8FA3]'}">
            ${isUser ? escapeHtml(_t('db.userAddedBadge')) : escapeHtml(d.cpicLevel || _t('db.curatedBadge'))}
          </span>
        </div>
        <h3 class="font-heading text-[13.5px] font-bold leading-snug line-clamp-2 ${isActive ? 'text-[#20364D]' : 'text-[#33485E]'}">${escapeHtml(d.name)}</h3>
        <div class="flex items-center gap-1.5 text-[11.5px]">
          <span class="font-mono font-semibold px-2 py-0.5 rounded-md bg-[#EAF4FA] text-[#20364D] border border-[#CFE4F2]">${escapeHtml(d.geneSymbol)}</span>
          <span class="text-[#94A3B8]">&middot;</span>
          <span class="text-[#5E7387] truncate">${escapeHtml((d.drugName || '').split('(')[0].trim())}</span>
        </div>
      </button>
    `;
  }).join('');
}

// ----------------------------------------------------------------------------
// 4. WORKSTATION DETAIL RENDERING (CLEAN CLINICAL LIGHT MODE)
// ----------------------------------------------------------------------------
function selectDisease(id, shouldScrollOnMobile = true, isLangRefresh = false) {
  if (!document.getElementById('detail-disease-name')) return;
  activeDiseaseId = id;
  const rawDisease = masterDiseases.find(d => d.id === id);
  if (!rawDisease) return;
  const disease = _locDisease(rawDisease);

  if (!isLangRefresh) {
    lastPubChemResult = null;
    lastLiveApiPayload = { diseaseId: null, pub: null, ot: null, cpic: null };
    showPubChemImageMode = false;
    showManual2DSkeletonMode = false;
  }
  const viewToggleBtn = document.getElementById('mol-view-toggle-btn');
  if (viewToggleBtn) {
    viewToggleBtn.textContent = showManual2DSkeletonMode ? _t('chem.btn.view3d') : _t('chem.btn.view2d');
  }

  renderDiseaseList();

  // Header & Banner
  document.getElementById('detail-disease-name').textContent = disease.name;
  document.getElementById('detail-disease-alt').textContent = disease.altName || 'Data Not Available';
  document.getElementById('detail-category-badge').textContent = _locCategory(rawDisease.category) || 'Data Not Available';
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
      provBadge.textContent = _t('db.userUnverifiedBadge');
      provBadge.className = "px-2.5 py-0.5 rounded-full text-[11px] font-mono text-[#9A5B06] bg-[#FEF7E6] border border-[#F3D58D] font-semibold";
    }
    if (guideBadge) {
      guideBadge.textContent = disease.cpicLevel || "Not Yet Verified";
      guideBadge.className = "px-2.5 py-0.5 rounded-full text-[11px] font-mono text-[#9A5B06] bg-[#FEF7E6] border border-[#F3D58D] font-semibold";
    }
    if (printStatus) printStatus.textContent = "USER-ADDED DATA (NOT YET VERIFIED)";
  } else {
    if (provBadge) {
      provBadge.textContent = disease.provenance || _t('db.curatedBadge');
      provBadge.className = "px-2.5 py-0.5 rounded-full text-[11px] font-mono text-[#20364D] bg-[#EAF4FA] border border-[#CFE4F2] font-semibold";
    }
    if (guideBadge) {
      guideBadge.textContent = disease.cpicLevel || disease.guidelineAuthority || "Curated Guideline";
      guideBadge.className = "px-2.5 py-0.5 rounded-full text-[11px] font-mono text-[#1D5E5A] bg-[#E8F6F5] border border-[#B9E2DF] font-semibold";
    }
    if (printStatus) printStatus.textContent = `${_t('print.curatedLiterature')} (${disease.guidelineAuthority || 'CPIC'})`;
  }

  // Gene Roles & Scannable Pathophysiology Bullets
  const rolesEl = document.getElementById('detail-gene-roles');
  if (rolesEl) {
    const roles = disease.geneRoles && disease.geneRoles.length ? disease.geneRoles : ['Data Not Available'];
    rolesEl.innerHTML = roles.map(r => `
      <span class="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-[#EAF4FA] text-[#20364D] border border-[#CFE4F2] font-medium">${escapeHtml(r)}</span>
    `).join('');
  }
  const varNoteEl = document.getElementById('detail-variant-role-note');
  if (varNoteEl) varNoteEl.textContent = disease.variantClassificationNote || '';

  // Render Scannable 3-Bullet Pathophysiology List
  const pathoListEl = document.getElementById('detail-pathophysiology-list');
  if (pathoListEl) {
    const defaultClinicalFallback = _lang() === 'en'
      ? 'Evaluate therapy adjustment based on patient genotype.'
      : 'Evaluasi penyesuaian terapi berdasarkan genotipe pasien.';
    const pts = [
      { label: _t('detail.patho.base'), text: disease.description || disease.normalGeneFunction || 'Data Not Available' },
      { label: _t('detail.patho.impact'), text: disease.pathophysiology || 'Data Not Available' },
      { label: _t('detail.patho.clinical'), text: disease.geneticInfluenceOnDrug || defaultClinicalFallback }
    ];
    pathoListEl.innerHTML = pts.map(p => `
      <li class="sci-bullet-item">
        <span class="sci-bullet-dot bg-[#318F89]"></span>
        <span><strong class="font-semibold text-[#20364D]">${escapeHtml(p.label)}:</strong> ${escapeHtml(p.text)}</span>
      </li>
    `).join('');
  }

  const normalFuncEl = document.getElementById('detail-normal-gene-function');
  if (normalFuncEl) normalFuncEl.textContent = disease.normalGeneFunction || disease.targetPathway || 'Data Not Available';

  // Pharmacology, MoA & PK/ADME
  const drugClassEl = document.getElementById('detail-drug-class');
  if (drugClassEl) drugClassEl.textContent = disease.drugClass || 'Data Not Available';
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

  // Phenotype Matrix (Clean Clinical Light Mode)
  const phenoContainer = document.getElementById('phenotype-matrix-grid');
  if (disease.phenotypes && disease.phenotypes.length > 0) {
    phenoContainer.innerHTML = disease.phenotypes.map(p => {
      const tone = mapSemanticCardTone(p.badge, `${p.name} ${p.risk}`);
      return `
        <div class="gp-card-lift p-4 rounded-xl border flex flex-col justify-between gap-2.5 ${tone.card}">
          <div>
            <div class="flex items-center justify-between gap-1.5 mb-2">
              <span class="px-2 py-0.5 rounded-full border text-[10px] font-mono font-bold uppercase ${tone.pill}">${escapeHtml(p.score)}</span>
              <span class="text-[10px] font-mono text-[#7C8FA3]">${escapeHtml(disease.guidelineAuthority || 'PGx')}</span>
            </div>
            <h5 class="font-heading text-[13.5px] font-bold text-[#20364D] mb-1.5 leading-snug">${escapeHtml(p.name)}</h5>
            <p class="text-[12.5px] text-[#475569] leading-relaxed">${escapeHtml(p.impact)}</p>
          </div>
          <div class="text-[11px] font-mono font-semibold pt-2.5 border-t border-[#E1ECEB]/80 ${tone.label}">
            ${escapeHtml(p.risk)}
          </div>
        </div>
      `;
    }).join('');
  } else {
    phenoContainer.innerHTML = `<div class="col-span-full text-xs text-[#5E7387] p-3.5 bg-[#F8FAFC] rounded-lg border border-[#E1ECEB]">${escapeHtml(_t('detail.phenoEmpty'))}</div>`;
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
        ? `<a href="https://www.ncbi.nlm.nih.gov/snp/${encodeURIComponent(rsidStr.trim())}" target="_blank" rel="noopener noreferrer" class="text-[#20364D] hover:text-[#318F89] underline decoration-[#B9E2DF]">${escapeHtml(rsidStr)} &nearr;</a>`
        : `<span class="text-[#7C8FA3]">${escapeHtml(rsidStr)}</span>`;
      const riskText = v.risk || 'Data Not Available';
      const riskBadge = /tinggi|fatal|kontraindikasi|berat|defisiensi|high|contraindicat|severe|deficienc|avoid|toxic|loss/i.test(riskText)
        ? 'bg-[#FDF0F2] text-[#B4233C] border-[#F3C0CA]'
        : (/normal|aman|safe|standard|target|sensitiv/i.test(riskText) ? 'bg-[#E8F6F5] text-[#1D5E5A] border-[#B9E2DF]' : 'bg-[#FEF7E6] text-[#9A5B06] border-[#F3D58D]');
      return `
        <tr class="hover:bg-[#F8FAFC] transition">
          <td class="py-3 px-4 font-mono font-semibold whitespace-nowrap">${rsidCell}</td>
          <td class="py-3 px-4 font-mono font-semibold text-[#318F89] whitespace-nowrap">${escapeHtml(v.allele || 'Data Not Available')}</td>
          <td class="py-3 px-4 font-mono text-[#5E7387]">${escapeHtml(v.change || 'Data Not Available')}</td>
          <td class="py-3 px-4 text-[#33485E]">${escapeHtml(v.impact || 'Data Not Available')}</td>
          <td class="py-3 px-4 whitespace-nowrap">
            <span class="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-semibold border ${riskBadge}">${escapeHtml(riskText)}</span>
          </td>
        </tr>
      `;
    }).join('');
  } else {
    tbody.innerHTML = `<tr><td colspan="5" class="py-4 px-4 text-center text-[#5E7387]">${escapeHtml(_t('detail.variantsEmpty'))}</td></tr>`;
  }

  // Medicinal Chemistry Parameters
  const params = disease.params || {};
  document.getElementById('molecule-name-tag').textContent = (disease.drugName || '').split('(')[0].trim();
  document.getElementById('param-mw').textContent = params.mw || 'Data Not Available';
  document.getElementById('param-logp').textContent = params.xlogp !== undefined && params.xlogp !== null && params.xlogp !== '' ? params.xlogp : 'Data Not Available';
  document.getElementById('param-logp-label').textContent = params.xlogpLabel || 'XLogP3';
  document.getElementById('param-hbd').textContent = params.hbd !== undefined && params.hbd !== null && params.hbd !== '' ? params.hbd : 'Data Not Available';
  document.getElementById('param-hba').textContent = params.hba !== undefined && params.hba !== null && params.hba !== '' ? params.hba : 'Data Not Available';
  document.getElementById('param-formula').textContent = params.formula || 'Data Not Available';
  document.getElementById('param-smiles').textContent = params.smiles || 'Data Not Available';

  const smilesWrapEl = document.getElementById('param-smiles-wrap');
  if (smilesWrapEl) smilesWrapEl.title = params.smiles || '';

  const cidValueEl = document.getElementById('param-cid-value');
  if (cidValueEl) {
    cidValueEl.textContent = params.pubchemCid ? `CID ${params.pubchemCid}` : 'Not Applicable';
  }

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

  const canvas3DEl = document.getElementById('molecule-3d-canvas');
  const canvas2DEl = document.getElementById('molecule-canvas');
  const imgEl = document.getElementById('pubchem-2d-img');
  const toggleImgBtn = document.getElementById('toggle-pubchem-2d-btn');
  if (!isLangRefresh) {
    if (imgEl) imgEl.classList.add('hidden');
    if (canvas2DEl) canvas2DEl.classList.add('hidden');
    if (canvas3DEl) canvas3DEl.classList.remove('hidden');
    if (toggleImgBtn) {
      toggleImgBtn.classList.add('hidden');
      toggleImgBtn.textContent = _t('chem.btn.pubchem2d');
    }
    renderMolecule3DForDisease(disease);
  } else {
    if (toggleImgBtn) {
      toggleImgBtn.textContent = showPubChemImageMode ? _t('chem.btn.backTo3d') : _t('chem.btn.pubchem2d');
    }
    if (molecule3DViewer) {
      if (typeof molecule3DViewer.refreshLanguage === 'function') molecule3DViewer.refreshLanguage();
      syncMolecule3DControlButtons({
        autoRotate: molecule3DViewer.autoRotate,
        interactionMode: molecule3DViewer.interactionMode,
        showHydrogens: molecule3DViewer.showHydrogens
      });
    }
    if (showManual2DSkeletonMode && typeof draw2DChemicalCanvas === 'function') {
      draw2DChemicalCanvas(disease.moleculeType || 'generic');
    }
  }

  // Qualitative Chart (NO fabricated percentages!)
  renderQualitativeChart(disease.qualitativeChart);

  // Guideline Recommendations Grid
  const cpicGrid = document.getElementById('cpic-prescribing-grid');
  const guideTitle = document.getElementById('guideline-section-title');
  if (guideTitle) {
    guideTitle.textContent = disease.isUserAdded
      ? _t('detail.guidelinesUser')
      : _t('detail.guidelinesAuth', { auth: disease.guidelineAuthority || 'CPIC' });
  }

  if (disease.cpicRecs && disease.cpicRecs.length > 0) {
    cpicGrid.className = disease.cpicRecs.length === 4 || disease.cpicRecs.length === 2
      ? 'p-6 grid grid-cols-1 md:grid-cols-2 gap-4'
      : 'p-6 grid grid-cols-1 md:grid-cols-3 gap-4';
    cpicGrid.innerHTML = disease.cpicRecs.map(rec => {
      const tone = mapSemanticCardTone(rec.badgeColor, `${rec.action} ${rec.phenotype}`);
      return `
        <div class="gp-card-lift p-4 sm:p-5 rounded-xl border flex flex-col justify-between gap-2 ${tone.card}">
          <div>
            <span class="inline-block px-2.5 py-0.5 rounded-full border text-[10px] font-mono font-bold uppercase tracking-wide mb-2.5 ${tone.pill}">${escapeHtml(rec.action)}</span>
            <h5 class="text-[13.5px] font-bold text-[#20364D] mb-1.5 font-heading leading-snug">${escapeHtml(rec.phenotype)}</h5>
            <p class="text-[13px] text-[#33485E] leading-[1.68]">${escapeHtml(rec.details)}</p>
          </div>
        </div>
      `;
    }).join('');
  } else {
    cpicGrid.className = 'p-5 grid grid-cols-1 gap-3';
    cpicGrid.innerHTML = `<div class="col-span-full text-xs text-[#4A6572] p-3.5 bg-[#F5F8FA] rounded-lg border border-[#D8E4EA]">Insufficient Clinical Evidence / Data Not Available</div>`;
  }

  renderDiseaseReferences(disease);
  if (isLangRefresh && lastLiveApiPayload.diseaseId === id && lastLiveApiPayload.pub) {
    renderPubChemPanel(lastLiveApiPayload.pub);
    renderOpenTargetsPanel(lastLiveApiPayload.ot);
    renderCPICLivePanel(lastLiveApiPayload.cpic);
  } else {
    resetLiveApiPanels(disease);
  }

  // Simulator quick-link & user-added delete button
  const simJumpBtn = document.getElementById('dossier-open-sim-btn');
  if (simJumpBtn) {
    const hasSim = typeof SIMULATOR_MODELS !== 'undefined' && Boolean(SIMULATOR_MODELS[disease.id]);
    simJumpBtn.textContent = hasSim ? _t('detail.openSim') : _t('detail.checkSim');
  }
  const delUserBtn = document.getElementById('dossier-delete-user-btn');
  if (delUserBtn) {
    delUserBtn.classList.toggle('hidden', !disease.isUserAdded);
  }

  // Update URL query param cleanly
  if (!isLangRefresh) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('id', id);
      window.history.replaceState({}, '', url);
    } catch (_) {}
  }

  // Apply non-destructive Read More / Show Less for dense scientific prose & gentle swap animation
  if (window.GenePharmUX) {
    const rightPanel = document.getElementById('right-panel');
    if (rightPanel) window.GenePharmUX.applyReadMore(rightPanel);
    if (!isLangRefresh) {
      window.GenePharmUX.triggerSwapFade(document.getElementById('sec-overview'));
    }
  }

  // Toggle Copy SMILES button availability for biologic drugs without SMILES
  const copySmilesBtn = document.getElementById('copy-smiles-btn');
  if (copySmilesBtn) {
    const hasSmiles = Boolean(params.smiles && params.smiles !== 'Data Not Available' && params.smiles !== 'Not Applicable');
    copySmilesBtn.classList.toggle('hidden', !hasSmiles);
  }

  // Subtle Geno mascot reaction when user selects a different monograph
  if (shouldScrollOnMobile && !isLangRefresh && window.GenePharmGeno && typeof window.GenePharmGeno.react === 'function') {
    window.GenePharmGeno.react(_t('geno.react.diseaseSelected', {
      gene: disease.geneSymbol,
      drug: (disease.drugName || '').split('(')[0].trim()
    }), 4600);
  }

  if (shouldScrollOnMobile && !isLangRefresh && window.innerWidth < 1024) {
    document.getElementById('right-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function deleteUserAddedDisease(id) {
  const target = masterDiseases.find(d => d.id === id);
  if (!target || !target.isUserAdded) return;
  if (!confirm(_t('toast.deleteConfirm', { name: target.name }))) return;

  masterDiseases = masterDiseases.filter(d => d.id !== id);
  saveDatabase();
  activeDiseaseId = masterDiseases[0]?.id || 'clopidogrel-resistance';
  renderDashboardStats();
  renderCategoryFilters();
  renderDiseaseList();
  selectDisease(activeDiseaseId, false);
  showToast(_t('toast.deleteDone'), "info");
}

function renderDiseaseReferences(disease) {
  const container = document.getElementById('detail-references-list');
  if (!container) return;

  const refs = disease.references || [];
  if (refs.length === 0) {
    container.innerHTML = `<div class="text-xs text-[#5E7387] p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E1ECEB]">${escapeHtml(_t('detail.refsEmpty'))}</div>`;
    return;
  }

  container.innerHTML = refs.map(r => `
    <div class="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px]">
      <div class="space-y-1.5">
        <div class="flex flex-wrap items-center gap-2">
          <span class="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#E8F6F5] text-[#1D5E5A] border border-[#B9E2DF]">${escapeHtml(r.evidenceLevel || 'Reference')}</span>
          <span class="text-[11.5px] font-mono text-[#5E7387]">${escapeHtml(r.organization || 'Scientific Source')} (${escapeHtml(r.year || 'N/A')})</span>
        </div>
        <a href="${sanitizeUrl(r.url)}" target="_blank" rel="noopener noreferrer" class="font-semibold text-[#20364D] hover:text-[#318F89] transition block leading-snug">
          ${escapeHtml(r.title)} &nearr;
        </a>
        ${r.supports ? `<p class="text-xs text-[#5E7387] leading-relaxed">${escapeHtml(_t('detail.refsSupports'))} ${escapeHtml(r.supports)}</p>` : ''}
      </div>
      <div class="shrink-0 text-[11px] font-mono text-[#5E7387] space-y-1 sm:text-right">
        ${r.pmid && r.pmid !== 'Not Applicable' && r.pmid !== 'Data Not Available' ? `<div>PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(String(r.pmid).replace(/^PMID:\s*/i, ''))}/" target="_blank" rel="noopener noreferrer" class="text-[#318F89] font-semibold hover:underline">${escapeHtml(r.pmid)} &nearr;</a></div>` : ''}
        ${r.doi && r.doi !== 'Not Applicable' && r.doi !== 'Not Available' ? `<div>DOI: <a href="https://doi.org/${encodeURIComponent(r.doi).replace(/%2F/g, '/')}" target="_blank" rel="noopener noreferrer" class="text-[#20364D] hover:text-[#318F89] hover:underline">${escapeHtml(r.doi)} &nearr;</a></div>` : ''}
      </div>
    </div>
  `).join('');
}

// ----------------------------------------------------------------------------
// 5. QUALITATIVE CHART.JS RENDERER (CLEAN LIGHT MODE, ZERO INVENTED PERCENTAGES)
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

  if (!canvas || typeof Chart === 'undefined') return;

  if (!qualData || !Array.isArray(qualData.labels) || qualData.labels.length === 0) {
    canvas.classList.add('hidden');
    if (emptyBox) emptyBox.classList.remove('hidden');
    if (titleEl) titleEl.textContent = _t('chart.unavailTitle');
    if (subEl) subEl.textContent = _t('chart.unavailSub');
    if (leg1El) leg1El.textContent = 'Data Not Available';
    if (leg2El) leg2El.textContent = 'Data Not Available';
    if (refNoteEl) refNoteEl.textContent = '';
    return;
  }

  canvas.classList.remove('hidden');
  if (emptyBox) emptyBox.classList.add('hidden');
  if (titleEl) titleEl.textContent = qualData.title;
  if (subEl) subEl.textContent = qualData.subtitle;
  if (leg1El) leg1El.textContent = qualData.metric1Label;
  if (leg2El) leg2El.textContent = qualData.metric2Label;
  if (refNoteEl) refNoteEl.textContent = qualData.referenceNote || '';

  const tierTicks = {
    0: '',
    1: _t('chart.tick1'),
    2: _t('chart.tick2'),
    3: _t('chart.tick3'),
    4: _t('chart.tick4')
  };

  cpicChartInstance = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: qualData.labels,
      datasets: [
        {
          label: qualData.metric1Label,
          data: qualData.levels1,
          backgroundColor: 'rgba(36, 143, 137, 0.88)',
          borderColor: '#318F89',
          borderWidth: 1,
          borderRadius: 6,
          barPercentage: 0.65
        },
        {
          label: qualData.metric2Label,
          data: qualData.levels2,
          backgroundColor: 'rgba(200, 51, 73, 0.82)',
          borderColor: '#C83349',
          borderWidth: 1,
          borderRadius: 6,
          barPercentage: 0.65
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: { left: 6, right: 6, top: 6, bottom: 0 } },
      animation: { duration: 380 },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#20364D',
          titleColor: '#E8F6F5',
          bodyColor: '#FFFFFF',
          borderColor: '#318F89',
          borderWidth: 1,
          padding: 10,
          callbacks: {
            label: function(context) {
              const idx = context.dataIndex;
              const desc = context.datasetIndex === 0 ? qualData.text1?.[idx] : qualData.text2?.[idx];
              return `${context.dataset.label}: ${desc || tierTicks[context.raw] || ''}`;
            }
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          border: { color: '#E1ECEB' },
          ticks: { color: '#5E7387', font: { family: '"JetBrains Mono", monospace', size: 9.5 }, maxRotation: 18 }
        },
        y: {
          min: 0,
          max: 4,
          border: { display: false },
          grid: { color: '#EDF2F7' },
          ticks: {
            stepSize: 1,
            color: '#5E7387',
            font: { family: '"JetBrains Mono", monospace', size: 9.5 },
            callback: (val) => tierTicks[val] || ''
          }
        }
      }
    }
  });
}

// ----------------------------------------------------------------------------
// 6. ON-DEMAND HYBRID SCIENTIFIC API INTEGRATION (LIGHT MODE)
// ----------------------------------------------------------------------------
let activeApiSyncSeq = 0;

function resetLiveApiPanels(disease) {
  activeApiSyncSeq += 1;
  const btn = document.getElementById('sync-live-api-btn');
  if (btn) {
    btn.disabled = false;
    btn.textContent = _t('detail.liveApiSync');
  }
  const pubPanel = document.getElementById('live-pubchem-panel');
  const otPanel = document.getElementById('live-opentargets-panel');
  const cpicPanel = document.getElementById('live-cpic-panel');

  if (pubPanel) {
    pubPanel.innerHTML = `<div class="text-xs text-[#5E7387]">${_t('api.pubchemPrompt', { drug: escapeHtml(disease.genericDrugName || disease.drugName) })}</div>`;
  }
  if (otPanel) {
    otPanel.innerHTML = `<div class="text-xs text-[#5E7387]">${_t('api.otPrompt')}</div>`;
  }
  if (cpicPanel) {
    cpicPanel.innerHTML = disease.cpicGuidelineId
      ? `<div class="text-xs text-[#5E7387]">${_t('api.cpicPrompt')}</div>`
      : `<div class="text-xs text-[#5E7387]">${escapeHtml(_t('api.cpicNA', { auth: disease.guidelineAuthority || 'Non-CPIC' }))}</div>`;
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
    btn.textContent = _t('detail.liveApiLoading');
  }
  const spinner = `<div class="flex items-center gap-2 text-xs text-[#318F89] font-medium"><span class="w-3.5 h-3.5 rounded-full border-2 border-[#318F89] border-t-transparent animate-spin"></span><span>${escapeHtml(_t('api.fetching'))}</span></div>`;
  if (pubPanel) pubPanel.innerHTML = spinner;
  if (otPanel) otPanel.innerHTML = spinner;
  if (cpicPanel) cpicPanel.innerHTML = spinner;

  try {
    const [pubRes, otRes, cpicRes] = await Promise.all([
      fetchPubChemCompound(disease, forceRefresh),
      fetchOpenTargetsInsights(disease, forceRefresh),
      fetchCPICLiveGuideline(disease, forceRefresh)
    ]);

    if (requestSeq !== activeApiSyncSeq || activeDiseaseId !== targetDiseaseId) return;

    lastLiveApiPayload = { diseaseId: targetDiseaseId, pub: pubRes, ot: otRes, cpic: cpicRes };
    renderPubChemPanel(pubRes);
    renderOpenTargetsPanel(otRes);
    renderCPICLivePanel(cpicRes);

    const results = [pubRes, otRes, cpicRes];
    const okCount = results.filter(r => r.status === 'ok').length;
    const errorCount = results.filter(r => r.status === 'error' || r.status === 'offline').length;
    const missingCount = results.filter(r => r.status === 'not_found').length;

    if (errorCount === 0 && missingCount === 0 && okCount > 0) {
      showToast(_t('toast.apiAllOk'), "success");
    } else if (okCount > 0) {
      showToast(_t('toast.apiPartial', { ok: okCount, miss: errorCount + missingCount }), "info");
    } else {
      showToast(_t('toast.apiFail'), "error");
    }
  } catch (err) {
    if (requestSeq === activeApiSyncSeq && activeDiseaseId === targetDiseaseId) {
      showToast(_t('toast.apiError'), "error");
    }
  } finally {
    if (requestSeq === activeApiSyncSeq && btn) {
      btn.disabled = false;
      btn.textContent = _t('detail.liveApiSync');
    }
  }
}

function renderProvenanceTag(res) {
  const label = res.provenanceLabel || 'Data Not Available';
  const time = res.retrievedAt ? new Date(res.retrievedAt).toLocaleString(_dateLocale()) : '';
  const cls = label.includes('Live')
    ? 'bg-[#E8F6F5] text-[#1D5E5A] border-[#B9E2DF]'
    : label.includes('Cached')
      ? 'bg-[#EAF4FA] text-[#20364D] border-[#CFE4F2]'
      : label === 'Not Applicable'
        ? 'bg-[#F8FAFC] text-[#5E7387] border-[#E1ECEB]'
        : 'bg-[#FEF7E6] text-[#9A5B06] border-[#F3D58D]';
  return `<span class="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold border ${cls}">${escapeHtml(label)}${time ? ` · ${escapeHtml(time)}` : ''}</span>`;
}

function renderPubChemPanel(res) {
  const panel = document.getElementById('live-pubchem-panel');
  if (!panel) return;
  if (res.status !== 'ok') {
    panel.innerHTML = `
      <div class="space-y-1.5 text-xs">
        <div class="flex items-center justify-between gap-2">
          <span class="font-semibold text-[#0F3B5C]">PubChem PUG REST API</span>
          ${renderProvenanceTag(res)}
        </div>
        <p class="text-[#4A6572]">${escapeHtml(res.message)}</p>
      </div>
    `;
    return;
  }

  lastPubChemResult = res.data;
  const d = res.data;
  const toggleBtn = document.getElementById('toggle-pubchem-2d-btn');
  if (toggleBtn && d.image2dUrl) toggleBtn.classList.remove('hidden');

  panel.innerHTML = `
    <div class="space-y-2.5 text-xs">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="font-semibold text-[#0F3B5C]">PubChem Compound: ${escapeHtml(d.title)} (CID ${escapeHtml(d.cid)})</span>
        ${renderProvenanceTag(res)}
      </div>
      <div class="text-[11px] text-[#33485E] bg-white px-3 py-1.5 rounded-lg border border-[#E1ECEB]">
        <span class="text-[#5E7387]">${escapeHtml(_t('api.molEntity'))}</span> ${escapeHtml(d.compoundFormNote || _t('api.parentCompound'))} · <span class="font-mono text-[#318F89] font-semibold">NCBI PubChem PUG REST</span>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-[11px]">
        <div class="p-2 rounded-lg bg-white border border-[#E1ECEB]"><span class="text-[#5E7387]">Formula:</span> <strong class="text-[#20364D]">${escapeHtml(d.formula)}</strong></div>
        <div class="p-2 rounded-lg bg-white border border-[#E1ECEB]"><span class="text-[#5E7387]">MW:</span> <strong class="text-[#20364D]">${escapeHtml(d.mw)}</strong></div>
        <div class="p-2 rounded-lg bg-white border border-[#E1ECEB]"><span class="text-[#5E7387]">XLogP3:</span> <strong class="text-[#318F89]">${escapeHtml(d.xlogp)}</strong></div>
        <div class="p-2 rounded-lg bg-white border border-[#E1ECEB]"><span class="text-[#5E7387]">HBD / HBA:</span> <strong class="text-[#20364D]">${escapeHtml(d.hbd)} / ${escapeHtml(d.hba)}</strong></div>
        <div class="col-span-2 p-2 rounded-lg bg-white border border-[#E1ECEB] truncate" title="${escapeHtml(d.smiles)}"><span class="text-[#5E7387]">SMILES:</span> <span class="text-[#33485E]">${escapeHtml(d.smiles)}</span></div>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
        <span class="text-[11px] text-[#5E7387]">${escapeHtml(_t('api.localPreserved'))}</span>
        <a href="${sanitizeUrl(d.recordUrl)}" target="_blank" rel="noopener noreferrer" class="font-mono text-[11px] font-semibold text-[#318F89] hover:underline shrink-0">${escapeHtml(_t('api.pubchemRecord'))}</a>
      </div>
    </div>
  `;
}

function togglePubChem2DImage() {
  const canvas3DEl = document.getElementById('molecule-3d-canvas');
  const canvas2DEl = document.getElementById('molecule-canvas');
  const imgEl = document.getElementById('pubchem-2d-img');
  const btn = document.getElementById('toggle-pubchem-2d-btn');
  if (!imgEl || !lastPubChemResult) return;

  showPubChemImageMode = !showPubChemImageMode;
  if (showPubChemImageMode) {
    imgEl.src = lastPubChemResult.image2dUrl;
    imgEl.alt = `PubChem 2D Structure ${lastPubChemResult.title}`;
    imgEl.classList.remove('hidden');
    if (canvas3DEl) canvas3DEl.classList.add('hidden');
    if (canvas2DEl) canvas2DEl.classList.add('hidden');
    if (btn) btn.textContent = _t('chem.btn.backTo3d');
  } else {
    imgEl.classList.add('hidden');
    if (molecule3DViewer && molecule3DViewer.isWebGLReady && canvas3DEl) {
      canvas3DEl.classList.remove('hidden');
      molecule3DViewer.resize();
    } else if (canvas2DEl) {
      canvas2DEl.classList.remove('hidden');
    }
    if (btn) btn.textContent = _t('chem.btn.pubchem2d');
  }
}

function renderOpenTargetsPanel(res) {
  const panel = document.getElementById('live-opentargets-panel');
  if (!panel) return;
  if (res.status !== 'ok') {
    panel.innerHTML = `
      <div class="space-y-1.5 text-xs">
        <div class="flex items-center justify-between gap-2">
          <span class="font-semibold text-[#0F3B5C]">Open Targets Platform GraphQL</span>
          ${renderProvenanceTag(res)}
        </div>
        <p class="text-[#4A6572]">${escapeHtml(res.message)}</p>
      </div>
    `;
    return;
  }

  const { disease, target, selectedDrugDisplay } = res.data;
  const renderPgxItem = (p, showDrugs = false) => `
    <li class="p-2.5 rounded-lg bg-[#F5F8FA] border border-[#D8E4EA] space-y-0.5">
      <div class="flex flex-wrap items-center justify-between gap-1.5">
        <span class="font-mono font-semibold text-[#0F3B5C]">${escapeHtml(p.haplotypeId)}</span>
        <span class="px-1.5 py-0.5 rounded text-[10px] font-mono bg-[#E8F5F2] text-[#11705D] border border-[#BFE3DA]">Level ${escapeHtml(p.evidenceLevel)} · ${escapeHtml(p.category)}</span>
      </div>
      <div class="text-[11px] text-[#2B475C]">${escapeHtml(p.phenotype)}</div>
      ${showDrugs && p.drugs.length ? `<div class="text-[10px] font-mono text-[#9A5B06]">${escapeHtml(_t('api.relatedDrugs'))} ${escapeHtml(p.drugs.join(', '))}</div>` : ''}
    </li>
  `;

  panel.innerHTML = `
    <div class="space-y-3 text-xs">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="font-semibold text-[#20364D]">Open Targets GraphQL API v4</span>
        ${renderProvenanceTag(res)}
      </div>
      <div class="p-2.5 rounded-lg bg-[#FEF7E6] border border-[#F3D58D] text-[11px] text-[#9A5B06]">
        ${_t('api.otNote')}
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${disease ? `
          <div class="p-3.5 rounded-lg bg-white border border-[#E1ECEB] space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="font-bold text-[#20364D]">${escapeHtml(_t('api.diseaseLabel'))} ${escapeHtml(disease.name)} (${escapeHtml(disease.id)})</span>
              <a href="${sanitizeUrl(disease.url)}" target="_blank" rel="noopener noreferrer" class="text-[10px] font-mono font-semibold text-[#318F89] hover:underline shrink-0">Open Targets &nearr;</a>
            </div>
            <div>
              <div class="text-[11px] font-semibold text-[#5E7387] mb-1">${escapeHtml(_t('api.assocTargets', { count: disease.totalAssociatedTargets }))}</div>
              <ul class="space-y-1 text-[11px]">
                ${disease.topTargets.map(tg => `<li class="flex justify-between gap-2"><span class="text-[#33485E]"><strong class="font-mono text-[#20364D]">${escapeHtml(tg.symbol)}</strong> — ${escapeHtml(tg.name)}</span><span class="font-mono text-[#5E7387] shrink-0">${escapeHtml(_t('api.score'))} ${escapeHtml(tg.score)}</span></li>`).join('')}
              </ul>
            </div>
            ${disease.topDrugs.length ? `
              <div class="pt-1.5 border-t border-[#EDF2F7] text-[11px] text-[#5E7387]">
                <strong class="text-[#20364D]">${escapeHtml(_t('api.drugCandidates', { count: disease.drugCandidatesCount }))}</strong>
                <span> ${disease.topDrugs.map(dr => `${escapeHtml(dr.name)} (${escapeHtml(dr.stage)})`).join(', ')}</span>
              </div>` : ''}
          </div>
        ` : ''}

        ${target ? `
          <div class="p-3.5 rounded-lg bg-white border border-[#E1ECEB] space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="font-bold text-[#20364D]">${escapeHtml(_t('api.pgxGene'))} ${escapeHtml(target.symbol)} (Chr ${escapeHtml(target.chromosome)})</span>
              <a href="${sanitizeUrl(target.url)}" target="_blank" rel="noopener noreferrer" class="text-[10px] font-mono font-semibold text-[#318F89] hover:underline shrink-0">Open Targets &nearr;</a>
            </div>
            <div class="text-[11px] text-[#5E7387]">${escapeHtml(target.name)}</div>

            <div class="space-y-1.5">
              <div class="flex items-center justify-between">
                <strong class="text-[#318F89] text-[11px]">${escapeHtml(_t('api.selectedDrugPgx', { drug: selectedDrugDisplay || '-' }))}</strong>
                <span class="text-[10px] font-mono font-semibold text-[#318F89]">${escapeHtml(_t('api.annotations', { count: target.selectedDrugPgxCount }))}</span>
              </div>
              ${target.selectedDrugPgx && target.selectedDrugPgx.length > 0 ? `
                <ul class="space-y-1.5 max-h-52 overflow-y-auto custom-scroll pr-1">
                  ${target.selectedDrugPgx.map(p => renderPgxItem(p, false)).join('')}
                </ul>
              ` : `
                <div class="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E1ECEB] text-[11px] text-[#5E7387]">
                  ${_t('api.noSelectedDrugPgx', { drug: escapeHtml(selectedDrugDisplay || '-'), gene: escapeHtml(target.symbol) })}
                </div>
              `}
            </div>

            ${target.otherDrugsPgx && target.otherDrugsPgx.length > 0 ? `
              <details class="bg-[#F8FAFC] rounded-lg border border-[#E1ECEB] p-2.5">
                <summary class="cursor-pointer text-[11px] font-semibold text-[#20364D] hover:text-[#318F89] select-none flex items-center justify-between">
                  <span>${escapeHtml(_t('api.otherDrugsPgx', { gene: target.symbol, count: target.otherDrugsPgxCount }))}</span>
                  <span class="text-[10px] font-mono text-[#5E7387]">${escapeHtml(_t('api.toggleShowHide'))}</span>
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
          <span class="font-semibold text-[#0F3B5C]">CPIC REST API</span>
          ${renderProvenanceTag(res)}
        </div>
        <p class="text-[#4A6572]">${escapeHtml(res.message)}</p>
      </div>
    `;
    return;
  }

  const d = res.data;
  const renderPubRow = (pub, isLatest) => {
    const pmidUrl = pub.pmid ? `https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(pub.pmid)}/` : null;
    const doiUrl = pub.doi ? `https://doi.org/${encodeURIComponent(pub.doi).replace(/%2F/g, '/')}` : null;
    return `
      <div class="p-2.5 rounded-lg ${isLatest ? 'bg-[#F7FCFA] border border-[#BFE3DA]' : 'bg-white border border-[#D8E4EA]'} space-y-1">
        <div class="flex flex-wrap items-center justify-between gap-1.5">
          <span class="text-[10px] font-mono font-bold ${isLatest ? 'text-[#11705D]' : 'text-[#4A6572]'}">
            ${isLatest ? 'Latest Applicable Guideline Publication' : 'Previous Guideline Publication'} · ${escapeHtml(pub.year || 'N/A')}
          </span>
          <span class="text-[10px] font-mono text-[#647C88]">${escapeHtml(pub.journal || 'Clin Pharmacol Ther')}</span>
        </div>
        <div class="text-[11px] font-semibold text-[#0F3B5C]">${escapeHtml(pub.title || 'Publikasi Pedoman CPIC')}</div>
        <div class="flex flex-wrap items-center gap-3 text-[10px] font-mono">
          ${pmidUrl ? `<a href="${pmidUrl}" target="_blank" rel="noopener noreferrer" class="text-[#168C75] hover:underline">PMID: ${escapeHtml(pub.pmid)} &nearr;</a>` : ''}
          ${doiUrl ? `<a href="${doiUrl}" target="_blank" rel="noopener noreferrer" class="text-[#0F3B5C] hover:text-[#168C75] hover:underline">DOI: ${escapeHtml(pub.doi)} &nearr;</a>` : ''}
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
        <span class="font-semibold text-[#11705D]">CPIC Live Guideline: ${escapeHtml(d.name)} (ID ${escapeHtml(d.id)})</span>
        ${renderProvenanceTag(res)}
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5E7387]">
        <div>
          ${escapeHtml(_t('api.cpicGenesCovered'))} <span class="font-mono font-semibold text-[#20364D]">${escapeHtml((d.genes || []).join(', '))}</span> · ClinPGx ID: <span class="font-mono text-[#20364D]">${escapeHtml(d.clinpgxId || 'N/A')}</span> · ${escapeHtml(_t('api.cpicApiVer'))} <span class="font-mono text-[#20364D]">v${escapeHtml(d.version || 'N/A')}</span>
        </div>
        ${d.url ? `<a href="${sanitizeUrl(d.url)}" target="_blank" rel="noopener noreferrer" class="font-mono text-[11px] font-semibold text-[#318F89] hover:underline shrink-0">${escapeHtml(_t('api.cpicOfficial'))}</a>` : ''}
      </div>
      <div class="space-y-2 pt-2 border-t border-[#EDF2F7]">
        <div class="text-[11px] font-mono uppercase font-semibold text-[#20364D]">${escapeHtml(_t('api.cpicPubMeta'))}</div>
        ${d.latestPublication ? renderPubRow(d.latestPublication, true) : `<div class="text-[11px] text-[#5E7387]">${escapeHtml(_t('api.cpicNoPub'))}</div>`}
        ${d.previousPublications && d.previousPublications.length > 0 ? `
          <details class="bg-white rounded-lg border border-[#E1ECEB] p-2.5">
            <summary class="cursor-pointer text-[11px] font-semibold text-[#20364D] hover:text-[#318F89] select-none flex items-center justify-between">
              <span>${escapeHtml(_t('api.cpicPrevPubs', { count: d.previousPublications.length }))}</span>
              <span class="text-[10px] font-mono text-[#5E7387]">${escapeHtml(_t('api.toggleShowHide'))}</span>
            </summary>
            <div class="mt-2 space-y-2">
              ${d.previousPublications.map(pub => renderPubRow(pub, false)).join('')}
            </div>
          </details>
        ` : ''}
      </div>
      <div class="space-y-2 pt-2 border-t border-[#EDF2F7]">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-[11px] font-mono uppercase font-semibold text-[#318F89]">${escapeHtml(_t('api.cpicRecsTitle', { drug: d.selectedDrug || '-' }))}</span>
          <span class="text-[10px] font-mono text-[#5E7387]">${escapeHtml(d.drugFiltered ? _t('api.cpicFiltered') : _t('api.cpicSample'))}</span>
        </div>
        ${d.recommendations && d.recommendations.length > 0 ? `
          <div class="space-y-1.5 max-h-56 overflow-y-auto custom-scroll pr-1">
            ${d.recommendations.map(rec => `
              <div class="p-2.5 rounded-lg bg-white border border-[#E1ECEB] space-y-1 text-[11px]">
                <div class="flex flex-wrap items-center justify-between gap-1.5">
                  <span class="font-semibold text-[#20364D]">${escapeHtml(formatRecordObj(rec.phenotypes) || formatRecordObj(rec.activityScore) || 'Genotype Profile')}</span>
                  <span class="px-1.5 py-0.5 rounded text-[10px] font-mono bg-[#E8F6F5] text-[#1D5E5A] border border-[#B9E2DF]">${escapeHtml(rec.classification)}</span>
                </div>
                ${formatRecordObj(rec.implications) ? `<div class="text-[#5E7387]"><strong class="text-[#20364D]">${escapeHtml(_t('api.cpicImplications'))}</strong> ${escapeHtml(formatRecordObj(rec.implications))}</div>` : ''}
                ${rec.recommendation ? `<div class="text-[#33485E]"><strong class="text-[#20364D]">${escapeHtml(_t('api.cpicRecommendation'))}</strong> ${escapeHtml(rec.recommendation)}</div>` : ''}
              </div>
            `).join('')}
          </div>
        ` : `<div class="text-[11px] text-[#5E7387]">${escapeHtml(_t('api.cpicNoRecs'))}</div>`}
      </div>
    </div>
  `;
}

// ----------------------------------------------------------------------------
// 7. SCIENTIFIC SOURCES HUB & LIVE API CONNECTIVITY TEST
// ----------------------------------------------------------------------------
function renderConsolidatedSourcesView() {
  const refBody = document.getElementById('sources-all-references-tbody');
  if (!refBody) return;

  const rows = [];
  masterDiseases.forEach(raw => {
    const d = _locDisease(raw);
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

  const visibleRows = showAllSourcesRows ? rows : rows.slice(0, 8);
  refBody.innerHTML = visibleRows.map(r => `
    <tr class="hover:bg-[#F8FAFC] transition">
      <td class="py-3 px-4 text-[#20364D] font-medium">${escapeHtml(r.condition)}</td>
      <td class="py-3 px-4 font-mono font-semibold text-[#318F89] whitespace-nowrap">${escapeHtml(r.gene)}</td>
      <td class="py-3 px-4 text-[#33485E]">${escapeHtml(r.drug)}</td>
      <td class="py-3 px-4">
        <a href="${sanitizeUrl(r.url)}" target="_blank" rel="noopener noreferrer" class="font-medium text-[#20364D] hover:text-[#318F89] hover:underline">${escapeHtml(r.title)} &nearr;</a>
        <div class="text-[10.5px] text-[#5E7387] font-mono mt-0.5">${escapeHtml(r.org)} (${escapeHtml(r.year)}) · ${escapeHtml(r.level || '')}</div>
      </td>
      <td class="py-3 px-4 font-mono text-[11px] text-[#5E7387] whitespace-nowrap space-y-0.5">
        ${r.pmid && r.pmid !== 'Not Applicable' && r.pmid !== 'Data Not Available' ? `<div><a href="https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(String(r.pmid).replace(/^PMID:\s*/i, ''))}/" target="_blank" rel="noopener noreferrer" class="text-[#318F89] font-semibold hover:underline">PMID: ${escapeHtml(r.pmid)} &nearr;</a></div>` : '<div>N/A</div>'}
        ${r.doi && r.doi !== 'Not Applicable' && r.doi !== 'Not Available' ? `<div class="text-[10px]"><a href="https://doi.org/${encodeURIComponent(r.doi).replace(/%2F/g, '/')}" target="_blank" rel="noopener noreferrer" class="text-[#20364D] hover:text-[#318F89] hover:underline">DOI &nearr;</a></div>` : ''}
      </td>
    </tr>
  `).join('');

  const toggleWrap = document.getElementById('sources-toggle-wrap');
  if (toggleWrap) {
    if (rows.length > 8) {
      toggleWrap.classList.remove('hidden');
      toggleWrap.innerHTML = `
        <button type="button" onclick="toggleAllSourcesReferences()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E8F6F5] hover:bg-[#D5EFEA] border border-[#B9E2DF] text-xs font-mono font-semibold text-[#1D5E5A] transition">
          <span>${escapeHtml(showAllSourcesRows ? _t('ux.showFewerRefs') : _t('ux.showAllRefs', { count: rows.length }))}</span>
          <svg class="gp-chevron w-3.5 h-3.5 ${showAllSourcesRows ? 'is-rotated' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M19 9l-7 7-7-7"/></svg>
        </button>
      `;
    } else {
      toggleWrap.classList.add('hidden');
    }
  }
}

function toggleAllSourcesReferences() {
  showAllSourcesRows = !showAllSourcesRows;
  renderConsolidatedSourcesView();
  const refBody = document.getElementById('sources-all-references-tbody');
  if (refBody && window.GenePharmUX) window.GenePharmUX.triggerSwapFade(refBody);
}

async function testAllApisConnectivity() {
  const statusEl = document.getElementById('api-connectivity-result');
  if (!statusEl) return;
  statusEl.innerHTML = `<div class="flex items-center gap-2 text-xs text-[#318F89] font-medium"><span class="w-3.5 h-3.5 rounded-full border-2 border-[#318F89] border-t-transparent animate-spin"></span><span>${escapeHtml(_t('api.testingConn'))}</span></div>`;

  const [pub, ot, cpic] = await Promise.all([
    fetchPubChemCompound('clopidogrel', true),
    fetchOpenTargetsInsights(DEFAULT_CPIC_DISEASES[0], true),
    fetchCPICLiveGuideline(DEFAULT_CPIC_DISEASES[0], true)
  ]);

  const badge = (r) => r.status === 'ok'
    ? `<span class="text-[#1D5E5A] font-mono font-bold">${escapeHtml(_t('api.connOk', { label: r.provenanceLabel }))}</span>`
    : `<span class="text-[#B4233C] font-mono font-bold">${escapeHtml(_t('api.connFail', { msg: r.message }))}</span>`;

  statusEl.innerHTML = `
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs mt-2">
      <div class="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E1ECEB]"><div class="font-semibold text-[#20364D] mb-0.5">PubChem PUG REST</div>${badge(pub)}</div>
      <div class="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E1ECEB]"><div class="font-semibold text-[#20364D] mb-0.5">Open Targets GraphQL</div>${badge(ot)}</div>
      <div class="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E1ECEB]"><div class="font-semibold text-[#20364D] mb-0.5">CPIC REST API</div>${badge(cpic)}</div>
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

const MODAL_PRESETS_EN = {
  ssri: {
    name: "Major Depressive Disorder (Sertraline / CYP2C19)",
    moa: "Selective serotonin reuptake inhibitor (SSRI) targeting the SERT transporter; hepatic clearance occurs partially via CYP2C19 and CYP2B6.",
    pathophysiology: "In CYP2C19 Poor Metabolizers, sertraline clearance decreases, elevating plasma exposure and warranting a lower starting dose or a non-CYP2C19 alternative per CPIC 2023."
  },
  phenytoin: {
    name: "Epilepsy & Status Epilepticus (Phenytoin / CYP2C9 & HLA-B*15:02)",
    moa: "Blocks neuronal voltage-gated sodium channels to stabilize axonal membranes and suppress seizure discharge propagation.",
    pathophysiology: "Phenytoin displays non-linear (saturable) pharmacokinetics primarily cleared by CYP2C9. Reduced CYP2C9 function raises plasma concentrations and risk of neurological toxicity (nystagmus, ataxia)."
  },
  voriconazole: {
    name: "Invasive Aspergillosis (Voriconazole / CYP2C19)",
    moa: "Triazole antifungal inhibiting fungal 14-alpha-demethylase (CYP51), disrupting fungal cell membrane ergosterol synthesis.",
    pathophysiology: "Voriconazole is primarily metabolized by CYP2C19. In Rapid/Ultrarapid Metabolizers (*17), serum concentrations are frequently subtherapeutic, risking treatment failure in invasive fungal infection."
  }
};

let modalPubChemPreview = null;

function loadModalPreset(presetKey) {
  const base = MODAL_PRESETS[presetKey];
  if (!base) return;
  const preset = (_lang() === 'en' && MODAL_PRESETS_EN[presetKey])
    ? { ...base, ...MODAL_PRESETS_EN[presetKey] }
    : base;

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

  showToast(_t('toast.presetLoaded', { drug: preset.drugName }), "info");
}

async function autofillModalFromPubChem() {
  const drugInput = document.getElementById('modal-drug-name');
  const statusBox = document.getElementById('modal-pubchem-status');
  const drugVal = (drugInput ? drugInput.value : '').trim();

  if (!drugVal) {
    showToast(_t('toast.needDrugName'), "error");
    return;
  }

  if (statusBox) {
    statusBox.classList.remove('hidden');
    statusBox.innerHTML = `<span class="text-[#318F89] font-medium">${escapeHtml(_t('toast.pubchemSearching', { drug: drugVal }))}</span>`;
  }

  const res = await fetchPubChemCompound(drugVal, false);
  if (res.status !== 'ok') {
    modalPubChemPreview = null;
    if (statusBox) {
      statusBox.innerHTML = `<span class="text-[#B4233C] font-medium">${escapeHtml(res.message)}</span>`;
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
      <div class="text-[#1D5E5A] font-semibold">${escapeHtml(_t('toast.pubchemAutofillOk', { cid: d.cid, title: d.title }))}</div>
      <div class="text-[10.5px] font-mono text-[#5E7387] mt-0.5">Formula: ${escapeHtml(d.formula)} | MW: ${escapeHtml(d.mw)} | XLogP3: ${escapeHtml(d.xlogp)}</div>
    `;
  }
  showToast(_t('toast.pubchemAutofillToast', { title: d.title }), "success");
}

function openCustomDiseaseModal() {
  modalPubChemPreview = null;
  const statusBox = document.getElementById('modal-pubchem-status');
  if (statusBox) statusBox.classList.add('hidden');
  document.getElementById('custom-disease-modal')?.classList.remove('hidden');
}

function closeCustomDiseaseModal() {
  document.getElementById('custom-disease-modal')?.classList.add('hidden');
  document.getElementById('custom-disease-form')?.reset();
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
  const isEn = _lang() === 'en';
  const cpicSummary = document.getElementById('modal-cpic-summary').value.trim() || (isEn
    ? 'Data Not Available — Requires review of validated clinical guidelines.'
    : 'Data Not Available — Memerlukan tinjauan pedoman klinis tervalidasi.');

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
      supports: isEn ? "Supporting information for user-added entry" : "Informasi pendukung entri tambahan pengguna"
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
      supports: isEn ? "Medicinal chemistry descriptors (formula, MW, XLogP3, HBD/HBA, SMILES)" : "Parameter kimia medisinal (formula, MW, XLogP3, HBD/HBA, SMILES)"
    });
  }

  const newId = 'custom-' + Date.now();
  const newEntry = {
    id: newId,
    isUserAdded: true,
    provenance: "User-Added Data",
    verificationStatus: "Not Yet Verified",
    name: name,
    altName: `${isEn ? 'User Input (Not Yet Verified)' : 'Input Pengguna (Belum Diverifikasi)'} — ${gene} / ${drug}`,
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
    geneRoles: [isEn ? "User Data (Gene Role Not Yet Verified)" : "Data Pengguna (Peran Gen Belum Diverifikasi)"],
    variantClassificationNote: isEn
      ? "User-added entry — has not undergone independent scientific curation review."
      : "Entri tambahan pengguna — belum melalui tinjauan kurasi ilmiah independen.",
    normalGeneFunction: "Data Not Available",
    pathophysiology: pathophysiology,
    drugName: drug,
    genericDrugName: typeof normalizeDrugSearchTerm === 'function' ? normalizeDrugSearchTerm(drug) : drug.toLowerCase(),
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
        action: isEn ? "User Summary (Not Yet Verified)" : "Ringkasan Pengguna (Belum Diverifikasi)",
        details: cpicSummary,
        badgeColor: "border-amber-500/40"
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
  selectDisease(newId, false);
  showToast(_t('toast.customSaved'), "success");
}

function updatePrintDateDisplay() {
  const printDateEl = document.getElementById('print-date');
  if (printDateEl) {
    printDateEl.textContent = new Date().toLocaleDateString(_dateLocale(), {
      day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  }
}

// ----------------------------------------------------------------------------
// 9. MULTI-PAGE BOOTSTRAP ON DOMContentLoaded
// ----------------------------------------------------------------------------
window.addEventListener('DOMContentLoaded', () => {
  updatePrintDateDisplay();

  initDatabase();
  renderDashboardStats();

  // Deep-link parameters (?id=... and ?q=... from global pill search bar)
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('id');
  const requestedQuery = (params.get('q') || '').trim();

  // Explorer page initialization
  if (document.getElementById('disease-list-container')) {
    if (requestedQuery) {
      const searchInput = document.getElementById('disease-search-input');
      const clearBtn = document.getElementById('clear-search-btn');
      const navSearch = document.getElementById('global-nav-search');
      if (searchInput) searchInput.value = requestedQuery;
      if (navSearch) navSearch.value = requestedQuery;
      if (clearBtn) clearBtn.classList.remove('hidden');
    }

    if (requestedId && masterDiseases.some(d => d.id === requestedId)) {
      activeDiseaseId = requestedId;
    } else if (requestedQuery) {
      const qLower = requestedQuery.toLowerCase();
      const qNorm = normalizeForSearch(requestedQuery);
      const firstMatch = masterDiseases.find(raw => {
        const d = _locDisease(raw);
        const s = [
          raw.name, raw.altName, d.name, d.altName, raw.geneSymbol, raw.officialGeneSymbol,
          raw.drugName, raw.genericDrugName, raw.category, _locCategory(raw.category), raw.drugClass, d.drugClass,
          ...(Array.isArray(raw.variants) ? raw.variants.map(v => `${v.rsid} ${v.allele} ${v.change}`) : [])
        ].join(' ');
        return s.toLowerCase().includes(qLower) || normalizeForSearch(s).includes(qNorm);
      });
      activeDiseaseId = firstMatch ? firstMatch.id : (masterDiseases[0]?.id || activeDiseaseId);
    } else if (masterDiseases.length > 0) {
      activeDiseaseId = masterDiseases[0].id;
    }
    renderCategoryFilters();
    renderDiseaseList();
    selectDisease(activeDiseaseId, false);
  }

  // Simulator page initialization
  if (document.getElementById('sim-disease-select') && typeof initSimulatorSection === 'function') {
    if (requestedId && typeof simState !== 'undefined' && masterDiseases.some(d => d.id === requestedId)) {
      simState.diseaseId = requestedId;
    }
    initSimulatorSection();
  }

  // Knowledge Center / Learning page initialization
  if ((document.getElementById('quiz-interactive-box') || document.getElementById('clinical-cases-grid')) && typeof initLearningSection === 'function') {
    initLearningSection();
  }

  // About / Sources page initialization
  if (document.getElementById('sources-all-references-tbody')) {
    renderConsolidatedSourcesView();
  }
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

let resizeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (molecule3DViewer && molecule3DViewer.isWebGLReady) {
      molecule3DViewer.resize();
    } else {
      const current = masterDiseases.find(d => d.id === activeDiseaseId);
      if (current && typeof draw2DChemicalCanvas === 'function') {
        draw2DChemicalCanvas(current.moleculeType || 'generic');
      }
    }
  }, 120);
});

window.addEventListener('beforeunload', () => {
  if (molecule3DViewer) {
    molecule3DViewer.dispose();
    molecule3DViewer = null;
  }
});

window.addEventListener('beforeprint', () => {
  updatePrintDateDisplay();
  if (molecule3DViewer && molecule3DViewer.isWebGLReady) {
    molecule3DViewer.renderSnapshotNow();
  } else {
    const current = masterDiseases.find(d => d.id === activeDiseaseId);
    if (current && typeof draw2DChemicalCanvas === 'function') {
      draw2DChemicalCanvas(current.moleculeType || 'generic');
    }
  }
  if (cpicChartInstance) cpicChartInstance.update('none');
});

// ----------------------------------------------------------------------------
// 10. LIVE BILINGUAL (EN | ID) REACTIVE RE-RENDER HANDLER
// ----------------------------------------------------------------------------
window.addEventListener('genepharm:langchange', () => {
  updatePrintDateDisplay();

  // Database Explorer page
  if (document.getElementById('disease-list-container')) {
    renderCategoryFilters();
    renderDiseaseList();
    selectDisease(activeDiseaseId, false, true);
  }

  // Virtual Patient Simulator page
  if (document.getElementById('sim-disease-select')) {
    if (typeof refreshSimulatorLanguage === 'function') {
      refreshSimulatorLanguage();
    } else if (typeof initSimulatorSection === 'function') {
      initSimulatorSection();
    }
  }

  // Knowledge Center & Interactive Learning page
  if (document.getElementById('clinical-cases-grid') && typeof renderClinicalCases === 'function') {
    renderClinicalCases();
  }
  if (document.getElementById('quiz-progress-banner') && typeof renderQuizProgressBanner === 'function') {
    renderQuizProgressBanner();
  }
  if (document.getElementById('quiz-interactive-box') && typeof renderQuizQuestion === 'function') {
    renderQuizQuestion();
  }

  // About & Scientific Sources page
  if (document.getElementById('sources-all-references-tbody')) {
    renderConsolidatedSourcesView();
  }
});
