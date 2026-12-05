// ==========================================================
// GenePharm Explorer — Interactive Gene & Drug Database Logic
// Powers database.html (Search, Filter, Index, Monograph,
// 2D Chemical Canvas, Chart.js, CRUD Modal, JSON I/O, Print)
// ==========================================================

let masterDiseases = [];
let activeDiseaseId = "clopidogrel-resistance";
let activeCategory = "ALL";
let cpicChartInstance = null;

const TONE_STYLES = {
  safe: {
    card: 'bg-[#F7FCFA] border-[#BFE3DA] border-l-4 border-l-[#168C75]',
    pill: 'bg-[#E8F5F2] text-[#11705D] border-[#BFE3DA]',
    label: 'text-[#11705D]'
  },
  warn: {
    card: 'bg-[#FFFDF7] border-[#F3D58D] border-l-4 border-l-[#D97706]',
    pill: 'bg-[#FEF7E6] text-[#9A5B06] border-[#F3D58D]',
    label: 'text-[#9A5B06]'
  },
  danger: {
    card: 'bg-[#FFF9FA] border-[#F3C0CA] border-l-4 border-l-[#C83349]',
    pill: 'bg-[#FDF0F2] text-[#B4233C] border-[#F3C0CA]',
    label: 'text-[#B4233C]'
  },
  info: {
    card: 'bg-[#F7FAFC] border-[#C5D8E5] border-l-4 border-l-[#0F3B5C]',
    pill: 'bg-[#EDF3F7] text-[#0F3B5C] border-[#C5D8E5]',
    label: 'text-[#0F3B5C]'
  },
  neutral: {
    card: 'bg-[#F9FBFC] border-[#D8E4EA] border-l-4 border-l-[#647C88]',
    pill: 'bg-[#EDF3F7] text-[#4A6572] border-[#D8E4EA]',
    label: 'text-[#4A6572]'
  }
};

function inferTone(item) {
  if (item.tone) return item.tone;
  const hint = `${item.badge || ''} ${item.badgeColor || ''} ${item.risk || ''} ${item.action || ''}`.toLowerCase();
  if (hint.includes('rose') || hint.includes('fatal') || hint.includes('kontraindikasi') || hint.includes('hindari') || hint.includes('sangat tinggi')) return 'danger';
  if (hint.includes('amber') || hint.includes('sedang') || hint.includes('reduksi') || hint.includes('alternatif') || hint.includes('batasi') || hint.includes('vus')) return 'warn';
  if (hint.includes('emerald') || hint.includes('normal') || hint.includes('standar') || hint.includes('aman') || hint.includes('sensitif') || hint.includes('superior')) return 'safe';
  if (hint.includes('cyan') || hint.includes('ultrarapid') || hint.includes('tripel')) return 'info';
  return 'neutral';
}

function ensureBulletPoints(pointsArr, fallbackText, defaultLabels) {
  if (Array.isArray(pointsArr) && pointsArr.length > 0) {
    return pointsArr.map(p => ({
      label: formatAlleleName(p.label || 'Catatan Klinis'),
      text: formatAlleleName(p.text || '')
    }));
  }
  const raw = formatAlleleName(fallbackText || '');
  if (!raw) {
    return [{ label: defaultLabels[0] || 'Ringkasan', text: 'Data belum tersedia.' }];
  }
  const sentences = raw.split(/(?<=[.!?])\s+/).filter(Boolean);
  if (sentences.length >= defaultLabels.length) {
    return defaultLabels.map((lbl, idx) => ({
      label: lbl,
      text: idx === defaultLabels.length - 1 ? sentences.slice(idx).join(' ') : sentences[idx]
    }));
  }
  return defaultLabels.map((lbl, idx) => ({
    label: lbl,
    text: sentences[idx] || (idx === 0 ? raw : 'Evaluasi penyesuaian klinis berdasarkan profil genotipe pasien.')
  }));
}

function renderBulletList(elementId, points, dotColor) {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.innerHTML = points.map(item => `
    <li class="sci-bullet-item">
      <span class="sci-bullet-dot" style="background-color: ${dotColor};"></span>
      <span><strong class="font-semibold text-[#0F3B5C]">${escapeHtml(item.label)}:</strong> ${escapeHtml(item.text)}</span>
    </li>
  `).join('');
}

// ==========================================
// 1. LOCALSTORAGE PERSISTENCE & JSON I/O
// ==========================================
function initDatabase() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].moaStructured) {
        masterDiseases = sanitizeDataDeep(parsed);
        return;
      }
    }
    // Preserve custom entries from previous storage keys
    const customLegacy = [];
    ['genepharm_master_db_v3', 'genepharm_master_db_v2'].forEach(oldKey => {
      const raw = localStorage.getItem(oldKey);
      if (raw) {
        const parsedOld = JSON.parse(raw);
        if (Array.isArray(parsedOld)) {
          parsedOld.forEach(item => {
            if (item && typeof item.id === 'string' && item.id.startsWith('custom-') && !customLegacy.some(x => x.id === item.id)) {
              customLegacy.push(sanitizeDataDeep(item));
            }
          });
        }
      }
    });
    masterDiseases = [...customLegacy, ...JSON.parse(JSON.stringify(DEFAULT_CPIC_DISEASES))];
    saveDatabase();
    return;
  } catch (err) {
    console.warn('Gagal membaca localStorage, memuat standar CPIC:', err);
  }
  masterDiseases = JSON.parse(JSON.stringify(DEFAULT_CPIC_DISEASES));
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
  if (confirm("Kembalikan seluruh database ke 7 monograf standar acuan CPIC awal? Data kustom Anda akan direset.")) {
    masterDiseases = JSON.parse(JSON.stringify(DEFAULT_CPIC_DISEASES));
    saveDatabase();
    activeDiseaseId = masterDiseases[0].id;
    clearSearchInput();
    setCategoryFilter('ALL');
    selectDisease(activeDiseaseId, false);
    showToast("Database berhasil direset ke 7 standar acuan CPIC.", "info");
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
    showToast("Database berhasil diekspor sebagai file JSON.", "success");
  } catch (err) {
    console.error('Ekspor database gagal:', err);
    showToast("Gagal mengekspor database JSON.", "error");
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
        masterDiseases = sanitizeDataDeep(imported);
        saveDatabase();
        activeDiseaseId = masterDiseases[0].id;
        renderDiseaseList();
        selectDisease(activeDiseaseId, false);
        showToast(`Berhasil mengimpor ${imported.length} monograf penyakit.`, "success");
      } else {
        showToast("File JSON tidak sesuai skema database GenePharm.", "error");
      }
    } catch (err) {
      showToast("Format file JSON tidak valid.", "error");
    }
    event.target.value = '';
  };
  reader.readAsText(file);
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  const styles = {
    success: 'bg-white text-[#0F3B5C] border-[#BFE3DA] border-l-4 border-l-[#168C75]',
    error: 'bg-white text-[#B4233C] border-[#F3C0CA] border-l-4 border-l-[#C83349]',
    info: 'bg-white text-[#0F3B5C] border-[#D8E4EA] border-l-4 border-l-[#0F3B5C]'
  };
  const dotStyles = {
    success: 'bg-[#168C75]',
    error: 'bg-[#C83349]',
    info: 'bg-[#0F3B5C]'
  };

  toast.className = `px-4 py-2.5 rounded-lg border shadow-md text-xs font-medium flex items-center gap-2.5 transform transition-all duration-300 pointer-events-auto opacity-0 translate-y-2 ${styles[type] || styles.info}`;
  toast.innerHTML = `
    <span class="w-2 h-2 rounded-full shrink-0 ${dotStyles[type] || dotStyles.info}"></span>
    <span>${escapeHtml(message)}</span>
  `;

  container.appendChild(toast);
  requestAnimationFrame(() => {
    toast.classList.remove('opacity-0', 'translate-y-2');
  });

  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => toast.remove(), 300);
  }, 3400);
}

// ==========================================
// 2. SEARCH, FILTER & DISEASE INDEX
// ==========================================
function updatePrintDate() {
  const el = document.getElementById('print-date');
  if (el) {
    el.textContent = new Date().toLocaleDateString('id-ID', {
      day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  }
}

let searchDebounceTimer = null;
function handleSearchInputDebounced(e) {
  clearTimeout(searchDebounceTimer);
  const query = e.target.value;
  const clearBtn = document.getElementById('clear-search-btn');
  if (clearBtn) {
    clearBtn.classList.toggle('hidden', query.trim().length === 0);
  }
  searchDebounceTimer = setTimeout(() => {
    renderDiseaseList();
  }, 120);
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
  document.querySelectorAll('.category-btn').forEach(btn => {
    const isSelected = btn.getAttribute('data-category') === category;
    btn.classList.toggle('active', isSelected);
  });
  renderDiseaseList();
}

function renderDiseaseList() {
  const container = document.getElementById('disease-list-container');
  if (!container) return;

  const searchInput = document.getElementById('disease-search-input');
  const query = (searchInput ? searchInput.value : '').toLowerCase().trim();

  const filtered = masterDiseases.filter(d => {
    const matchesCategory = (activeCategory === 'ALL' || d.category === activeCategory);
    const matchesQuery = !query ||
      d.name.toLowerCase().includes(query) ||
      d.geneSymbol.toLowerCase().includes(query) ||
      d.drugName.toLowerCase().includes(query) ||
      (d.altName && d.altName.toLowerCase().includes(query));
    return matchesCategory && matchesQuery;
  });

  const badgeCount = document.getElementById('disease-badge-count');
  if (badgeCount) badgeCount.textContent = `${filtered.length} Entri`;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="p-6 text-center text-[#4A6572]">
        <svg class="w-8 h-8 mx-auto mb-2 text-[#9BB4C2]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
        <p class="text-xs font-medium text-[#0F3B5C]">Tidak ditemukan monograf yang cocok.</p>
        <button onclick="clearSearchInput(); setCategoryFilter('ALL');" class="mt-2 text-xs font-semibold text-[#168C75] hover:underline">Reset Filter</button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(d => {
    const isActive = d.id === activeDiseaseId;
    const catBadge =
      d.category === 'Onkologi' ? 'bg-[#FDF0F2] text-[#B4233C] border-[#F3C0CA]' :
      d.category === 'Kardiologi' ? 'bg-[#EDF3F7] text-[#0F3B5C] border-[#C5D8E5]' :
      d.category === 'Metabolik' ? 'bg-[#FEF7E6] text-[#9A5B06] border-[#F3D58D]' :
      d.category === 'Genetik Langka' ? 'bg-[#F3EFFA] text-[#5B3A99] border-[#D8CCF0]' :
      'bg-[#E8F5F2] text-[#11705D] border-[#BFE3DA]';

    return `
      <button
        type="button"
        onclick="selectDisease('${d.id}')"
        class="w-full text-left px-4 py-3 transition-colors relative flex flex-col gap-1.5 ${isActive ? 'bg-[#E8F5F2]/80' : 'bg-white hover:bg-[#F5F8FA]'}"
      >
        ${isActive ? '<span class="absolute left-0 top-0 bottom-0 w-[3px] bg-[#168C75]"></span>' : ''}
        <div class="flex items-center justify-between gap-2">
          <span class="text-[10px] font-medium px-2 py-0.5 rounded border ${catBadge}">
            ${escapeHtml(d.category)}
          </span>
          <span class="text-[10px] font-mono font-semibold ${isActive ? 'text-[#168C75]' : 'text-[#647C88]'}">
            ${escapeHtml(d.cpicLevel || 'Level A')}
          </span>
        </div>
        <h3 class="font-heading text-[13px] font-bold leading-snug line-clamp-2 ${isActive ? 'text-[#0F3B5C]' : 'text-[#1D4059]'}">
          ${escapeHtml(formatAlleleName(d.name))}
        </h3>
        <div class="flex items-center gap-1.5 text-[11px]">
          <span class="font-mono font-semibold px-1.5 py-0.5 rounded bg-[#EDF3F7] text-[#0F3B5C] border border-[#D8E4EA]">${escapeHtml(formatAlleleName(d.geneSymbol))}</span>
          <span class="text-[#9BB4C2]">·</span>
          <span class="text-[#4A6572] truncate">${escapeHtml(d.drugName.split('(')[0].trim())}</span>
        </div>
      </button>
    `;
  }).join('');
}

// ==========================================
// 3. MONOGRAPH RENDERING (RIGHT PANEL)
// ==========================================
function selectDisease(id, shouldScrollOnMobile = true) {
  activeDiseaseId = id;
  const disease = masterDiseases.find(d => d.id === id);
  if (!disease) return;

  renderDiseaseList();

  // Header Banner & Scientific Metadata Strip
  document.getElementById('detail-disease-name').textContent = formatAlleleName(disease.name);
  document.getElementById('detail-disease-alt').textContent = formatAlleleName(disease.altName || `Profil Farmakogenomik — ${disease.geneSymbol}`);
  document.getElementById('detail-category-badge').textContent = disease.category;
  document.getElementById('detail-inheritance-badge').textContent = disease.inheritance;
  document.getElementById('detail-cpic-level-badge').innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-[#168C75]"></span> CPIC ${escapeHtml(disease.cpicLevel || 'Level A')}`;
  document.getElementById('detail-gene-symbol').textContent = formatAlleleName(disease.geneSymbol);
  document.getElementById('detail-gene-locus').textContent = disease.geneLocus;
  document.getElementById('detail-drug-name-badge').textContent = disease.drugName.split('(')[0].trim();

  // 1. Scannable 3-Bullet Pathophysiology
  const pathoBullets = ensureBulletPoints(
    disease.pathoPoints,
    disease.pathophysiology,
    ['Mekanisme Dasar', 'Dampak Varian Alel', 'Implikasi Klinis']
  );
  renderBulletList('detail-pathophysiology-list', pathoBullets, '#168C75');

  // 2. Structured 5-Point MoA & Gene/Enzyme Physiology Cards
  const moaStructuredContainer = document.getElementById('detail-moa-structured-grid');
  if (moaStructuredContainer) {
    const items = Array.isArray(disease.moaStructured) && disease.moaStructured.length > 0
      ? disease.moaStructured
      : [
          { label: "Target Gen / Enzim", text: `${formatAlleleName(disease.geneSymbol)} (Lokus ${disease.geneLocus})` },
          { label: "Mekanisme Metabolisme Obat", text: formatAlleleName(disease.moa || `${disease.drugName} bekerja pada target molekuler spesifik.`) },
          { label: "Pengaruh Variasi Genetik", text: formatAlleleName(disease.targetPathway || `Variasi alel ${disease.geneSymbol} memodulasi aktivitas enzim/target.`) },
          { label: "Dampak Terhadap Respons Obat", text: "Perubahan kadar obat aktif memengaruhi efikasi klinis maupun profil toksisitas." },
          { label: "Implikasi Terapi", text: formatAlleleName(disease.cpicRecs?.[disease.cpicRecs.length - 1]?.details || "Sesuaikan dosis atau pilih alternatif berdasarkan pedoman CPIC.") }
        ];

    const accentPalette = ['#0F3B5C', '#168C75', '#0F3B5C', '#B45309', '#168C75'];
    moaStructuredContainer.innerHTML = items.map((item, idx) => `
      <div class="p-3.5 rounded-lg bg-[#F5F8FA] border border-[#D8E4EA] ${idx === 4 ? 'md:col-span-2 bg-[#E8F5F2]/55 border-[#BFE3DA]' : ''}">
        <div class="flex items-center gap-2 mb-1">
          <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background-color: ${accentPalette[idx % accentPalette.length]};"></span>
          <span class="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#0F3B5C]">${escapeHtml(formatAlleleName(item.label))}</span>
        </div>
        <p class="text-[12.5px] text-[#2B475C] leading-snug">${escapeHtml(formatAlleleName(item.text))}</p>
      </div>
    `).join('');
  }

  // 3. Phenotype Matrix Grid
  const phenoContainer = document.getElementById('phenotype-matrix-grid');
  const phenotypes = disease.phenotypes || [
    { name: "Normal Function / Metabolizer", score: "Standar", impact: "Fungsi enzim/transporter optimal.", risk: "Toleransi Standar", tone: "safe" },
    { name: "Intermediate Function / Metabolizer", score: "Moderat", impact: "Aktivitas metabolik menurun sebagian.", risk: "Risiko Klinis Sedang", tone: "warn" },
    { name: "Poor Function / Metabolizer", score: "Defisit", impact: "Aktivitas non-fungsional berat.", risk: "Risiko Tinggi Toksisitas", tone: "danger" }
  ];

  phenoContainer.innerHTML = phenotypes.map(p => {
    const tone = TONE_STYLES[inferTone(p)] || TONE_STYLES.neutral;
    return `
      <div class="p-3.5 rounded-lg border flex flex-col justify-between gap-2.5 ${tone.card}">
        <div>
          <div class="flex items-center justify-between gap-1 mb-1.5">
            <span class="px-1.5 py-0.5 rounded border text-[10px] font-mono font-bold uppercase ${tone.pill}">${escapeHtml(p.score)}</span>
            <span class="text-[9.5px] font-mono text-[#647C88]">CPIC</span>
          </div>
          <h5 class="font-heading text-xs font-bold text-[#0F3B5C] leading-snug mb-1">${escapeHtml(formatAlleleName(p.name))}</h5>
          <p class="text-[11.5px] text-[#4A6572] leading-snug">${escapeHtml(formatAlleleName(p.impact))}</p>
        </div>
        <div class="text-[10.5px] font-mono font-semibold pt-2 border-t border-[#D8E4EA]/80 ${tone.label}">
          ${escapeHtml(formatAlleleName(p.risk))}
        </div>
      </div>
    `;
  }).join('');

  // 4. Clinical Pharmacy Interactions & Monitoring
  const interactionBullets = ensureBulletPoints(
    disease.interactionPoints,
    disease.interactions,
    ['Interaksi Obat Kritis', 'Rekomendasi Manajemen']
  );
  renderBulletList('detail-interactions-list', interactionBullets, '#C83349');

  const monitoringBullets = ensureBulletPoints(
    disease.monitoringPoints,
    disease.monitoring,
    ['Parameter Laboratorium', 'Evaluasi Klinis']
  );
  renderBulletList('detail-monitoring-list', monitoringBullets, '#0F3B5C');

  // 5. rsID Variants Table
  const tbody = document.getElementById('detail-variants-tbody');
  tbody.innerHTML = (disease.variants || []).map(v => {
    const riskText = formatAlleleName(v.risk || '');
    const isDanger = /high|tinggi|fatal|kontraindikasi|mayor|berat|non-fungsional/i.test(riskText);
    const isSafe = /normal|aman|wild-type/i.test(riskText);
    const pillClass = isDanger
      ? 'bg-[#FDF0F2] text-[#B4233C] border-[#F3C0CA]'
      : isSafe
        ? 'bg-[#E8F5F2] text-[#11705D] border-[#BFE3DA]'
        : 'bg-[#FEF7E6] text-[#9A5B06] border-[#F3D58D]';

    return `
      <tr class="hover:bg-[#F5F8FA] transition-colors">
        <td class="py-2.5 px-4 font-mono font-semibold text-[#0F3B5C] whitespace-nowrap">${escapeHtml(v.rsid)}</td>
        <td class="py-2.5 px-4 font-mono font-semibold text-[#168C75] whitespace-nowrap">${escapeHtml(formatAlleleName(v.allele))}</td>
        <td class="py-2.5 px-4 font-mono text-[#4A6572]">${escapeHtml(formatAlleleName(v.change))}</td>
        <td class="py-2.5 px-4 text-[#2B475C]">${escapeHtml(formatAlleleName(v.impact))}</td>
        <td class="py-2.5 px-4 whitespace-nowrap">
          <span class="px-2 py-0.5 rounded border text-[10px] font-mono font-semibold ${pillClass}">
            ${escapeHtml(riskText)}
          </span>
        </td>
      </tr>
    `;
  }).join('');

  // 6. Physicochemical Parameters & 2D Chemical Structure
  document.getElementById('molecule-name-tag').textContent = disease.drugName.split('(')[0].trim();
  document.getElementById('param-mw').textContent = disease.params?.mw || '320.0 g/mol';
  document.getElementById('param-logp').textContent = disease.params?.logp || '2.50';
  document.getElementById('param-hbd').textContent = disease.params?.hbd !== undefined ? disease.params.hbd : '1';
  document.getElementById('param-hba').textContent = disease.params?.hba !== undefined ? disease.params.hba : '3';

  draw2DChemicalCanvas(disease.moleculeType || 'generic');

  // 7. CPIC Response Chart
  renderCPICChart(disease.chartData);

  // 8. Official CPIC Prescribing Recommendations
  const cpicGrid = document.getElementById('cpic-prescribing-grid');
  cpicGrid.innerHTML = (disease.cpicRecs || []).map(rec => {
    const tone = TONE_STYLES[inferTone(rec)] || TONE_STYLES.neutral;
    return `
      <div class="p-4 rounded-lg border flex flex-col justify-between gap-2 ${tone.card}">
        <div>
          <span class="inline-block px-2 py-0.5 rounded border text-[10px] font-mono font-bold uppercase tracking-wide mb-2 ${tone.pill}">
            ${escapeHtml(formatAlleleName(rec.action))}
          </span>
          <h5 class="font-heading text-xs font-bold text-[#0F3B5C] mb-1.5 leading-snug">
            ${escapeHtml(formatAlleleName(rec.phenotype))}
          </h5>
          <p class="text-[12px] text-[#2B475C] leading-relaxed">
            ${escapeHtml(formatAlleleName(rec.details))}
          </p>
        </div>
      </div>
    `;
  }).join('');

  // Update URL query param cleanly without reload
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('id', id);
    window.history.replaceState({}, '', url);
  } catch (_) {}

  if (shouldScrollOnMobile && window.innerWidth < 1024) {
    document.getElementById('right-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// ==========================================
// 4. 2D SKELETAL CHEMICAL CANVAS RENDERER
// ==========================================
function draw2DChemicalCanvas(moleculeType) {
  const canvas = document.getElementById('molecule-canvas');
  if (!canvas) return;

  const container = canvas.parentElement;
  const targetW = container && container.clientWidth > 0 ? container.clientWidth : 380;
  const targetH = 220;
  canvas.width = targetW;
  canvas.height = targetH;

  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  ctx.fillStyle = '#FAFCFD';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#E8F0F4';
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 22) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 22) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  ctx.save();
  ctx.translate(w / 2, h / 2);

  const scale = Math.min(1, (w - 28) / 340);
  if (scale < 1) {
    ctx.scale(scale, scale);
  }

  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.font = 'bold 12px "Inter", "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const colors = {
    C: '#0F3B5C',
    N: '#0284C7',
    O: '#C81E3A',
    S: '#B45309',
    F: '#168C75',
    Cl: '#168C75',
    H: '#4A6572'
  };

  function drawBond(x1, y1, x2, y2, isDouble = false, color = '#1E3A52') {
    ctx.strokeStyle = color;
    if (!isDouble) {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    } else {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy) || 1;
      const nx = (-dy / len) * 2.4;
      const ny = (dx / len) * 2.4;

      ctx.beginPath();
      ctx.moveTo(x1 + nx, y1 + ny);
      ctx.lineTo(x2 + nx, y2 + ny);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(x1 - nx, y1 - ny);
      ctx.lineTo(x2 - nx, y2 - ny);
      ctx.stroke();
    }
  }

  function drawAtom(text, x, y, color) {
    ctx.fillStyle = '#FAFCFD';
    ctx.beginPath();
    const radius = text.length > 2 ? 14 : 10;
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  }

  if (moleculeType === 'clopidogrel') {
    const r = 38;
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i - Math.PI / 6;
      pts.push({ x: -40 + r * Math.cos(angle), y: -10 + r * Math.sin(angle) });
    }
    drawBond(pts[0].x, pts[0].y, pts[1].x, pts[1].y);
    drawBond(pts[1].x, pts[1].y, pts[2].x, pts[2].y, true);
    drawBond(pts[2].x, pts[2].y, pts[3].x, pts[3].y);
    drawBond(pts[3].x, pts[3].y, pts[4].x, pts[4].y);
    drawBond(pts[4].x, pts[4].y, pts[5].x, pts[5].y);
    drawBond(pts[5].x, pts[5].y, pts[0].x, pts[0].y);

    const t1 = pts[0];
    const t2 = pts[1];
    const ts = { x: -40 + r * 1.8, y: -25 };
    const tc1 = { x: -40 + r * 1.5, y: 15 };
    drawBond(t1.x, t1.y, ts.x, ts.y);
    drawBond(ts.x, ts.y, tc1.x, tc1.y);
    drawBond(tc1.x, tc1.y, t2.x, t2.y, true);

    drawAtom('N', pts[4].x, pts[4].y, colors.N);
    drawAtom('S', ts.x, ts.y, colors.S);

    const branchX = pts[4].x - 30;
    const branchY = pts[4].y + 15;
    drawBond(pts[4].x, pts[4].y, branchX, branchY);

    const esterC = { x: branchX - 25, y: branchY - 25 };
    const esterO1 = { x: esterC.x - 15, y: esterC.y - 18 };
    const esterOMe = { x: esterC.x + 5, y: esterC.y - 25 };
    drawBond(branchX, branchY, esterC.x, esterC.y);
    drawBond(esterC.x, esterC.y, esterO1.x, esterO1.y, true);
    drawBond(esterC.x, esterC.y, esterOMe.x, esterOMe.y);
    drawAtom('O', esterO1.x, esterO1.y, colors.O);
    drawAtom('OCH3', esterOMe.x, esterOMe.y, colors.O);

    const phCenter = { x: branchX - 35, y: branchY + 35 };
    const phPts = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i;
      phPts.push({ x: phCenter.x + 24 * Math.cos(a), y: phCenter.y + 24 * Math.sin(a) });
    }
    drawBond(branchX, branchY, phPts[3].x, phPts[3].y);
    for (let i = 0; i < 6; i++) {
      drawBond(phPts[i].x, phPts[i].y, phPts[(i + 1) % 6].x, phPts[(i + 1) % 6].y, i % 2 === 0);
    }
    drawAtom('Cl', phPts[2].x + 14, phPts[2].y + 10, colors.Cl);

  } else if (moleculeType === 'warfarin') {
    const bPts = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      bPts.push({ x: -75 + 32 * Math.cos(a), y: -10 + 32 * Math.sin(a) });
    }
    for (let i = 0; i < 6; i++) {
      drawBond(bPts[i].x, bPts[i].y, bPts[(i + 1) % 6].x, bPts[(i + 1) % 6].y, i % 2 === 0);
    }

    const p1 = bPts[0];
    const p2 = bPts[1];
    const oLactone = { x: -20, y: -38 };
    const cCarbonyl = { x: 10, y: -22 };
    const c3 = { x: 10, y: 15 };
    const c4 = { x: -20, y: 30 };

    drawBond(p1.x, p1.y, oLactone.x, oLactone.y);
    drawBond(oLactone.x, oLactone.y, cCarbonyl.x, cCarbonyl.y);
    drawBond(cCarbonyl.x, cCarbonyl.y, c3.x, c3.y);
    drawBond(c3.x, c3.y, c4.x, c4.y, true);
    drawBond(c4.x, c4.y, p2.x, p2.y);

    const oxyLactone = { x: 28, y: -40 };
    drawBond(cCarbonyl.x, cCarbonyl.y, oxyLactone.x, oxyLactone.y, true);
    drawAtom('O', oLactone.x, oLactone.y, colors.O);
    drawAtom('O', oxyLactone.x, oxyLactone.y, colors.O);

    const oh4 = { x: -25, y: 55 };
    drawBond(c4.x, c4.y, oh4.x, oh4.y);
    drawAtom('OH', oh4.x, oh4.y, colors.O);

    const cSub = { x: 40, y: 35 };
    drawBond(c3.x, c3.y, cSub.x, cSub.y);

    const cKetone = { x: 55, y: 10 };
    const oKetone = { x: 75, y: -2 };
    const cMethyl = { x: 55, y: -15 };
    drawBond(cSub.x, cSub.y, cKetone.x, cKetone.y);
    drawBond(cKetone.x, cKetone.y, oKetone.x, oKetone.y, true);
    drawBond(cKetone.x, cKetone.y, cMethyl.x, cMethyl.y);
    drawAtom('O', oKetone.x, oKetone.y, colors.O);

    const phPts = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i;
      phPts.push({ x: 85 + 24 * Math.cos(a), y: 55 + 24 * Math.sin(a) });
    }
    drawBond(cSub.x, cSub.y, phPts[3].x, phPts[3].y);
    for (let i = 0; i < 6; i++) {
      drawBond(phPts[i].x, phPts[i].y, phPts[(i + 1) % 6].x, phPts[(i + 1) % 6].y, i % 2 === 0);
    }

  } else if (moleculeType === 'fluorouracil') {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      pts.push({ x: 42 * Math.cos(a), y: 42 * Math.sin(a) });
    }
    drawBond(pts[0].x, pts[0].y, pts[1].x, pts[1].y, true);
    drawBond(pts[1].x, pts[1].y, pts[2].x, pts[2].y);
    drawBond(pts[2].x, pts[2].y, pts[3].x, pts[3].y);
    drawBond(pts[3].x, pts[3].y, pts[4].x, pts[4].y);
    drawBond(pts[4].x, pts[4].y, pts[5].x, pts[5].y);
    drawBond(pts[5].x, pts[5].y, pts[0].x, pts[0].y);

    drawAtom('NH', pts[4].x, pts[4].y, colors.N);
    drawAtom('NH', pts[2].x, pts[2].y, colors.N);

    const o2 = { x: pts[3].x - 28, y: pts[3].y };
    drawBond(pts[3].x, pts[3].y, o2.x, o2.y, true);
    drawAtom('O', o2.x, o2.y, colors.O);

    const o4 = { x: pts[1].x + 22, y: pts[1].y - 22 };
    drawBond(pts[1].x, pts[1].y, o4.x, o4.y, true);
    drawAtom('O', o4.x, o4.y, colors.O);

    const f5 = { x: pts[0].x + 28, y: pts[0].y + 12 };
    drawBond(pts[0].x, pts[0].y, f5.x, f5.y);
    drawAtom('F', f5.x, f5.y, colors.F);

  } else if (moleculeType === 'olaparib') {
    const bPts = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      bPts.push({ x: -110 + 26 * Math.cos(a), y: -15 + 26 * Math.sin(a) });
    }
    for (let i = 0; i < 6; i++) {
      drawBond(bPts[i].x, bPts[i].y, bPts[(i + 1) % 6].x, bPts[(i + 1) % 6].y, i % 2 === 0);
    }

    const n1 = { x: -70, y: -38 };
    const nh2 = { x: -45, y: -25 };
    const c3 = { x: -45, y: 5 };
    const c4 = { x: -70, y: 15 };

    drawBond(bPts[0].x, bPts[0].y, n1.x, n1.y);
    drawBond(n1.x, n1.y, nh2.x, nh2.y);
    drawBond(nh2.x, nh2.y, c3.x, c3.y);
    drawBond(c3.x, c3.y, c4.x, c4.y, true);
    drawBond(c4.x, c4.y, bPts[1].x, bPts[1].y);

    const o1 = { x: -25, y: -30 };
    drawBond(nh2.x, nh2.y, o1.x, o1.y, true);
    drawAtom('N', n1.x, n1.y, colors.N);
    drawAtom('NH', nh2.x, nh2.y, colors.N);
    drawAtom('O', o1.x, o1.y, colors.O);

    const ch2 = { x: -70, y: 38 };
    drawBond(c4.x, c4.y, ch2.x, ch2.y);

    const fPhPts = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i;
      fPhPts.push({ x: -70 + 20 * Math.cos(a), y: 56 + 20 * Math.sin(a) });
    }
    drawBond(ch2.x, ch2.y, fPhPts[3].x, fPhPts[3].y);
    for (let i = 0; i < 6; i++) {
      drawBond(fPhPts[i].x, fPhPts[i].y, fPhPts[(i + 1) % 6].x, fPhPts[(i + 1) % 6].y, i % 2 === 0);
    }
    drawAtom('F', fPhPts[0].x + 14, fPhPts[0].y, colors.F);

    const pipN1 = { x: -20, y: 15 };
    const pipC1 = { x: -5, y: 30 };
    const pipC2 = { x: 20, y: 30 };
    const pipN2 = { x: 35, y: 15 };
    const pipC3 = { x: 20, y: 0 };
    const pipC4 = { x: -5, y: 0 };

    drawBond(c3.x, c3.y, pipN1.x, pipN1.y);
    drawBond(pipN1.x, pipN1.y, pipC1.x, pipC1.y);
    drawBond(pipC1.x, pipC1.y, pipC2.x, pipC2.y);
    drawBond(pipC2.x, pipC2.y, pipN2.x, pipN2.y);
    drawBond(pipN2.x, pipN2.y, pipC3.x, pipC3.y);
    drawBond(pipC3.x, pipC3.y, pipC4.x, pipC4.y);
    drawBond(pipC4.x, pipC4.y, pipN1.x, pipN1.y);

    drawAtom('N', pipN1.x, pipN1.y, colors.N);
    drawAtom('N', pipN2.x, pipN2.y, colors.N);

    const cCO = { x: 60, y: 15 };
    const oCO = { x: 60, y: 35 };
    drawBond(pipN2.x, pipN2.y, cCO.x, cCO.y);
    drawBond(cCO.x, cCO.y, oCO.x, oCO.y, true);
    drawAtom('O', oCO.x, oCO.y, colors.O);

    const cp1 = { x: 85, y: 5 };
    const cp2 = { x: 105, y: 20 };
    const cp3 = { x: 85, y: 30 };
    drawBond(cCO.x, cCO.y, cp1.x, cp1.y);
    drawBond(cp1.x, cp1.y, cp2.x, cp2.y);
    drawBond(cp2.x, cp2.y, cp3.x, cp3.y);
    drawBond(cp3.x, cp3.y, cp1.x, cp1.y);

  } else if (moleculeType === 'ivacaftor') {
    const qPts = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      qPts.push({ x: -105 + 26 * Math.cos(a), y: 26 * Math.sin(a) });
    }
    for (let i = 0; i < 6; i++) {
      drawBond(qPts[i].x, qPts[i].y, qPts[(i + 1) % 6].x, qPts[(i + 1) % 6].y, i % 2 === 0);
    }

    const qPyN = { x: -65, y: -22 };
    const qPyC2 = { x: -45, y: -10 };
    const qPyC3 = { x: -45, y: 15 };
    const qPyC4 = { x: -65, y: 25 };

    drawBond(qPts[0].x, qPts[0].y, qPyN.x, qPyN.y);
    drawBond(qPyN.x, qPyN.y, qPyC2.x, qPyC2.y);
    drawBond(qPyC2.x, qPyC2.y, qPyC3.x, qPyC3.y, true);
    drawBond(qPyC3.x, qPyC3.y, qPyC4.x, qPyC4.y);
    drawBond(qPyC4.x, qPyC4.y, qPts[1].x, qPts[1].y);

    const qO = { x: -65, y: 45 };
    drawBond(qPyC4.x, qPyC4.y, qO.x, qO.y, true);
    drawAtom('NH', qPyN.x, qPyN.y, colors.N);
    drawAtom('O', qO.x, qO.y, colors.O);

    const cAmide = { x: -20, y: -20 };
    const oAmide = { x: -20, y: -40 };
    const nhAmide = { x: 5, y: -10 };
    drawBond(qPyC2.x, qPyC2.y, cAmide.x, cAmide.y);
    drawBond(cAmide.x, cAmide.y, oAmide.x, oAmide.y, true);
    drawBond(cAmide.x, cAmide.y, nhAmide.x, nhAmide.y);
    drawAtom('O', oAmide.x, oAmide.y, colors.O);
    drawAtom('NH', nhAmide.x, nhAmide.y, colors.N);

    const phPts = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i;
      phPts.push({ x: 50 + 25 * Math.cos(a), y: 25 * Math.sin(a) });
    }
    drawBond(nhAmide.x, nhAmide.y, phPts[3].x, phPts[3].y);
    for (let i = 0; i < 6; i++) {
      drawBond(phPts[i].x, phPts[i].y, phPts[(i + 1) % 6].x, phPts[(i + 1) % 6].y, i % 2 === 0);
    }

    const ohPos = { x: phPts[2].x - 5, y: phPts[2].y + 18 };
    drawBond(phPts[2].x, phPts[2].y, ohPos.x, ohPos.y);
    drawAtom('OH', ohPos.x, ohPos.y, colors.O);

    const tbC = { x: phPts[0].x + 15, y: phPts[0].y };
    drawBond(phPts[0].x, phPts[0].y, tbC.x, tbC.y);
    drawBond(tbC.x, tbC.y, tbC.x + 12, tbC.y - 10);
    drawBond(tbC.x, tbC.y, tbC.x + 14, tbC.y);
    drawBond(tbC.x, tbC.y, tbC.x + 12, tbC.y + 10);

    const tbC2 = { x: phPts[5].x + 10, y: phPts[5].y - 12 };
    drawBond(phPts[5].x, phPts[5].y, tbC2.x, tbC2.y);
    drawBond(tbC2.x, tbC2.y, tbC2.x + 10, tbC2.y - 8);
    drawBond(tbC2.x, tbC2.y, tbC2.x + 10, tbC2.y + 8);

  } else if (moleculeType === 'simvastatin') {
    const d1 = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i;
      d1.push({ x: -75 + 24 * Math.cos(a), y: 15 + 24 * Math.sin(a) });
    }
    for (let i = 0; i < 6; i++) {
      drawBond(d1[i].x, d1[i].y, d1[(i + 1) % 6].x, d1[(i + 1) % 6].y);
    }

    const d2 = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i;
      d2.push({ x: -35 + 24 * Math.cos(a), y: 15 + 24 * Math.sin(a) });
    }
    drawBond(d1[0].x, d1[0].y, d2[3].x, d2[3].y);
    drawBond(d2[3].x, d2[3].y, d2[4].x, d2[4].y, true);
    drawBond(d2[4].x, d2[4].y, d2[5].x, d2[5].y);
    drawBond(d2[5].x, d2[5].y, d2[0].x, d2[0].y, true);
    drawBond(d2[0].x, d2[0].y, d2[1].x, d2[1].y);
    drawBond(d2[1].x, d2[1].y, d1[1].x, d1[1].y);

    const meDec = { x: -75, y: 48 };
    drawBond(d1[2].x, d1[2].y, meDec.x, meDec.y);

    const oEst = { x: -35, y: -15 };
    const cEst = { x: -35, y: -35 };
    const oEstCarbonyl = { x: -55, y: -40 };
    drawBond(d2[5].x, d2[5].y, oEst.x, oEst.y);
    drawBond(oEst.x, oEst.y, cEst.x, cEst.y);
    drawBond(cEst.x, cEst.y, oEstCarbonyl.x, oEstCarbonyl.y, true);
    drawAtom('O', oEst.x, oEst.y, colors.O);
    drawAtom('O', oEstCarbonyl.x, oEstCarbonyl.y, colors.O);

    const cQuat = { x: -15, y: -45 };
    drawBond(cEst.x, cEst.y, cQuat.x, cQuat.y);
    drawBond(cQuat.x, cQuat.y, cQuat.x - 5, cQuat.y - 15);
    drawBond(cQuat.x, cQuat.y, cQuat.x + 12, cQuat.y - 12);
    const cEt = { x: cQuat.x + 18, y: cQuat.y };
    drawBond(cQuat.x, cQuat.y, cEt.x, cEt.y);
    drawBond(cEt.x, cEt.y, cEt.x + 14, cEt.y + 8);

    const cEth1 = { x: -10, y: 15 };
    const cEth2 = { x: 10, y: 10 };
    drawBond(d2[0].x, d2[0].y, cEth1.x, cEth1.y);
    drawBond(cEth1.x, cEth1.y, cEth2.x, cEth2.y);

    const lC1 = { x: 30, y: 15 };
    const lC2 = { x: 48, y: 5 };
    const lC3 = { x: 68, y: 15 };
    const lC4 = { x: 68, y: 35 };
    const lO = { x: 48, y: 45 };
    const lCO = { x: 30, y: 35 };

    drawBond(cEth2.x, cEth2.y, lC1.x, lC1.y);
    drawBond(lC1.x, lC1.y, lC2.x, lC2.y);
    drawBond(lC2.x, lC2.y, lC3.x, lC3.y);
    drawBond(lC3.x, lC3.y, lC4.x, lC4.y);
    drawBond(lC4.x, lC4.y, lO.x, lO.y);
    drawBond(lO.x, lO.y, lCO.x, lCO.y);
    drawBond(lCO.x, lCO.y, lC1.x, lC1.y);

    const ohLac = { x: 48, y: -10 };
    drawBond(lC2.x, lC2.y, ohLac.x, ohLac.y);
    drawAtom('OH', ohLac.x, ohLac.y, colors.O);

    const oLacCarb = { x: 15, y: 45 };
    drawBond(lCO.x, lCO.y, oLacCarb.x, oLacCarb.y, true);
    drawAtom('O', oLacCarb.x, oLacCarb.y, colors.O);
    drawAtom('O', lO.x, lO.y, colors.O);

  } else if (moleculeType === 'abacavir') {
    const pts1 = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i;
      pts1.push({ x: -65 + 32 * Math.cos(a), y: 32 * Math.sin(a) });
    }
    drawBond(pts1[0].x, pts1[0].y, pts1[1].x, pts1[1].y, true);
    drawBond(pts1[1].x, pts1[1].y, pts1[2].x, pts1[2].y);
    drawBond(pts1[2].x, pts1[2].y, pts1[3].x, pts1[3].y, true);
    drawBond(pts1[3].x, pts1[3].y, pts1[4].x, pts1[4].y);
    drawBond(pts1[4].x, pts1[4].y, pts1[5].x, pts1[5].y, true);
    drawBond(pts1[5].x, pts1[5].y, pts1[0].x, pts1[0].y);

    drawAtom('N', pts1[1].x, pts1[1].y, colors.N);
    drawAtom('N', pts1[3].x, pts1[3].y, colors.N);

    const nhCpr = { x: -110, y: -28 };
    drawBond(pts1[2].x, pts1[2].y, nhCpr.x, nhCpr.y);
    drawAtom('NH', nhCpr.x, nhCpr.y, colors.N);

    const cpr1 = { x: -130, y: -40 };
    const cpr2 = { x: -145, y: -25 };
    const cpr3 = { x: -130, y: -15 };
    drawBond(nhCpr.x - 12, nhCpr.y, cpr1.x, cpr1.y);
    drawBond(cpr1.x, cpr1.y, cpr2.x, cpr2.y);
    drawBond(cpr2.x, cpr2.y, cpr3.x, cpr3.y);
    drawBond(cpr3.x, cpr3.y, cpr1.x, cpr1.y);

    const nh2Sub = { x: -105, y: 25 };
    drawBond(pts1[4].x, pts1[4].y, nh2Sub.x, nh2Sub.y);
    drawAtom('NH2', nh2Sub.x, nh2Sub.y, colors.N);

    const imN7 = { x: -28, y: -25 };
    const imC8 = { x: -12, y: 0 };
    const imN9 = { x: -28, y: 25 };
    drawBond(pts1[0].x, pts1[0].y, imN7.x, imN7.y);
    drawBond(imN7.x, imN7.y, imC8.x, imC8.y, true);
    drawBond(imC8.x, imC8.y, imN9.x, imN9.y);
    drawBond(imN9.x, imN9.y, pts1[5].x, pts1[5].y);
    drawAtom('N', imN7.x, imN7.y, colors.N);
    drawAtom('N', imN9.x, imN9.y, colors.N);

    const pts2 = [];
    for (let i = 0; i < 5; i++) {
      const a = (Math.PI * 2 / 5) * i - Math.PI / 2;
      pts2.push({ x: 45 + 28 * Math.cos(a), y: 15 + 28 * Math.sin(a) });
    }
    drawBond(imN9.x, imN9.y, pts2[3].x, pts2[3].y);
    drawBond(pts2[0].x, pts2[0].y, pts2[1].x, pts2[1].y, true);
    drawBond(pts2[1].x, pts2[1].y, pts2[2].x, pts2[2].y);
    drawBond(pts2[2].x, pts2[2].y, pts2[3].x, pts2[3].y);
    drawBond(pts2[3].x, pts2[3].y, pts2[4].x, pts2[4].y);
    drawBond(pts2[4].x, pts2[4].y, pts2[0].x, pts2[0].y);

    const ch2oh = { x: pts2[0].x + 18, y: pts2[0].y - 20 };
    drawBond(pts2[0].x, pts2[0].y, ch2oh.x, ch2oh.y);
    drawAtom('CH2OH', ch2oh.x + 8, ch2oh.y, colors.O);

  } else {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i;
      pts.push({ x: 40 * Math.cos(a), y: 40 * Math.sin(a) });
    }
    for (let i = 0; i < 6; i++) {
      drawBond(pts[i].x, pts[i].y, pts[(i + 1) % 6].x, pts[(i + 1) % 6].y, i % 2 === 0);
    }
    drawBond(pts[0].x, pts[0].y, pts[0].x + 30, pts[0].y);
    drawAtom('R', pts[0].x + 35, pts[0].y, colors.N);
    drawBond(pts[3].x, pts[3].y, pts[3].x - 30, pts[3].y);
    drawAtom('X', pts[3].x - 35, pts[3].y, colors.O);
  }

  ctx.restore();
}

// ==========================================
// 5. CHART.JS CPIC GENOTYPE-RESPONSE CHART
// ==========================================
function wrapChartLabel(label) {
  const cleaned = formatAlleleName(label);
  if (cleaned.length <= 16) return cleaned;
  const parenIdx = cleaned.indexOf('(');
  if (parenIdx > 2) {
    return [cleaned.slice(0, parenIdx).trim(), cleaned.slice(parenIdx).trim()];
  }
  const mid = Math.floor(cleaned.length / 2);
  const splitIdx = cleaned.lastIndexOf(' ', mid + 4);
  if (splitIdx > 2) {
    return [cleaned.slice(0, splitIdx).trim(), cleaned.slice(splitIdx).trim()];
  }
  return cleaned;
}

function renderCPICChart(data) {
  const ctx = document.getElementById('cpic-chart');
  if (!ctx || !data || typeof Chart === 'undefined') return;

  if (cpicChartInstance) {
    cpicChartInstance.destroy();
  }

  cpicChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.labels.map(wrapChartLabel),
      datasets: [
        {
          label: 'Efektivitas Terapi (%)',
          data: data.efficacy,
          backgroundColor: 'rgba(22, 140, 117, 0.86)',
          borderColor: '#168C75',
          borderWidth: 1,
          borderRadius: 4,
          barPercentage: 0.68,
          categoryPercentage: 0.72
        },
        {
          label: 'Risiko Toksisitas / ADR (%)',
          data: data.risk,
          backgroundColor: 'rgba(200, 51, 73, 0.82)',
          borderColor: '#C83349',
          borderWidth: 1,
          borderRadius: 4,
          barPercentage: 0.68,
          categoryPercentage: 0.72
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: { left: 6, right: 6, top: 6, bottom: 0 } },
      animation: { duration: 420, easing: 'easeOutQuart' },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#0F3B5C',
          titleColor: '#E8F5F2',
          bodyColor: '#FFFFFF',
          borderColor: '#168C75',
          borderWidth: 1,
          padding: 10,
          callbacks: {
            label: function(context) {
              return `${context.dataset.label}: ${context.raw}%`;
            }
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          border: { color: '#D8E4EA' },
          ticks: {
            color: '#4A6572',
            font: { family: '"JetBrains Mono", monospace', size: 9.5 },
            maxRotation: 0,
            autoSkip: false
          }
        },
        y: {
          min: 0,
          max: 100,
          border: { display: false },
          grid: { color: '#E8F0F4' },
          ticks: {
            color: '#4A6572',
            font: { family: '"JetBrains Mono", monospace', size: 10 },
            stepSize: 20
          }
        }
      }
    }
  });
}

// ==========================================
// 6. CUSTOM DISEASE MODAL & PRESETS
// ==========================================
function loadModalPreset(presetKey) {
  const preset = MODAL_PRESETS[presetKey];
  if (!preset) return;

  document.getElementById('modal-disease-name').value = preset.name;
  document.getElementById('modal-disease-category').value = preset.category;
  document.getElementById('modal-gene-symbol').value = preset.geneSymbol;
  document.getElementById('modal-gene-locus').value = preset.geneLocus;
  document.getElementById('modal-drug-name').value = preset.drugName;
  document.getElementById('modal-mw').value = preset.mw;
  document.getElementById('modal-logp').value = preset.logp;
  document.getElementById('modal-hbd').value = preset.hbd;
  document.getElementById('modal-hba').value = preset.hba;
  document.getElementById('modal-pathophysiology').value = preset.pathophysiology;
  document.getElementById('modal-inheritance').value = preset.inheritance;
  document.getElementById('modal-cpic-summary').value = preset.cpicSummary;

  showToast(`Preset ${preset.name.split('&')[0].trim()} berhasil dimuat.`, "info");
}

function openCustomDiseaseModal() {
  document.getElementById('custom-disease-modal')?.classList.remove('hidden');
}

function closeCustomDiseaseModal() {
  document.getElementById('custom-disease-modal')?.classList.add('hidden');
  document.getElementById('custom-disease-form')?.reset();
}

function handleSaveCustomDisease(e) {
  e.preventDefault();

  const name = formatAlleleName(document.getElementById('modal-disease-name').value.trim());
  const category = document.getElementById('modal-disease-category').value;
  const gene = formatAlleleName(document.getElementById('modal-gene-symbol').value.trim().toUpperCase());
  const locus = document.getElementById('modal-gene-locus').value.trim();
  const drug = document.getElementById('modal-drug-name').value.trim();
  const pathophysiology = formatAlleleName(document.getElementById('modal-pathophysiology').value.trim());
  const inheritance = document.getElementById('modal-inheritance').value.trim() || 'Autosomal';
  const cpicSummary = formatAlleleName(document.getElementById('modal-cpic-summary').value.trim() || 'Konsultasikan panduan dosis CPIC spesifik alel.');

  const mw = document.getElementById('modal-mw').value.trim() || '340.25 g/mol';
  const logp = document.getElementById('modal-logp').value.trim() || '1.80';
  const hbd = parseInt(document.getElementById('modal-hbd').value, 10) || 1;
  const hba = parseInt(document.getElementById('modal-hba').value, 10) || 3;

  const pathoPoints = ensureBulletPoints(null, pathophysiology, ['Mekanisme Dasar', 'Dampak Varian Alel', 'Implikasi Klinis']);

  const newId = 'custom-' + Date.now();
  const newEntry = {
    id: newId,
    name: name,
    altName: `Monograf Klinis Khusus — Target ${gene}`,
    category: category,
    inheritance: inheritance,
    cpicLevel: "Level B / Custom",
    geneSymbol: gene,
    geneLocus: locus,
    drugName: drug,
    pathoPoints: pathoPoints,
    moaStructured: [
      { label: "Target Gen / Enzim", text: `Gen target ${gene} (Lokus ${locus}) dan jalur farmakologi terkait ${drug}.` },
      { label: "Mekanisme Metabolisme Obat", text: `${drug} diproses melalui jalur enzimatis atau target seluler yang dipengaruhi ekspresi ${gene}.` },
      { label: "Pengaruh Variasi Genetik", text: `Varian penurunan fungsi pada ${gene} mengubah klirens metabolik atau afinitas pengikatan obat.` },
      { label: "Dampak Terhadap Respons Obat", text: "Berpotensi menurunkan efektivitas terapeutik atau meningkatkan risiko efek samping dosis-dependen." },
      { label: "Implikasi Terapi", text: cpicSummary }
    ],
    interactionPoints: [
      { label: "Interaksi Metabolik", text: `Waspadai inhibitor atau inducer kuat pada jalur metabolisme ${gene}.` },
      { label: "Fenokonversi", text: "Evaluasi obat penyerta yang berpotensi mengubah fenotipe klinis pasien." }
    ],
    monitoringPoints: [
      { label: "Pemantauan Klinis", text: "Pantau respons terapeutik dan parameter laboratorium keamanan secara berkala." },
      { label: "Titrasi Dosis", text: "Lakukan penyesuaian dosis bertahap berdasarkan hasil TDM bila tersedia." }
    ],
    phenotypes: [
      { name: "Normal Function (Alel 1 / Alel 1)", score: "Standar", impact: "Respons terapi sesuai populasi umum.", risk: "Risiko Standar", tone: "safe" },
      { name: "Intermediate Function (Alel 1 / Alel 2)", score: "Moderat", impact: "Perubahan klirens metabolik parsial.", risk: "Risiko Klinis Sedang", tone: "warn" },
      { name: "Poor Function (Alel 3 / Alel 3)", score: "Defisit", impact: "Gangguan fungsi enzim signifikan.", risk: "Risiko Tinggi Toksisitas", tone: "danger" }
    ],
    variants: [
      { rsid: "rs" + Math.floor(1000000 + Math.random() * 9000000), allele: `${gene} Alel 1`, change: "c.1A>G (Wild-Type)", impact: "Fungsi Enzim Normal", risk: "Normal Metabolizer" },
      { rsid: "rs" + Math.floor(1000000 + Math.random() * 9000000), allele: `${gene} Alel 2`, change: "c.510G>A (Missense)", impact: "Penurunan Aktivitas Moderat", risk: "Intermediate Risk" },
      { rsid: "rs" + Math.floor(1000000 + Math.random() * 9000000), allele: `${gene} Alel 3`, change: "c.820delT (Nonsense)", impact: "Loss of Function Total", risk: "Patogenik Tinggi" }
    ],
    params: { mw: mw, logp: logp, hbd: hbd, hba: hba },
    moleculeType: 'generic',
    chartData: {
      labels: ["Normal (Alel 1/1)", "Intermediat (Alel 1/2)", "Mutan (Alel 3/3)"],
      efficacy: [85, 48, 12],
      risk: [5, 42, 85]
    },
    cpicRecs: [
      { phenotype: "Normal Metabolizer (Alel 1 / Alel 1)", action: "Dosis Standar", details: "Mulai dengan dosis lazim farmakope standar sesuai indikasi klinis.", tone: "safe" },
      { phenotype: "Intermediate Metabolizer (Alel 1 / Alel 2)", action: "Penyesuaian Dosis 30–50%", details: "Pertimbangkan penurunan dosis awal dan pemantauan kadar terapeutik.", tone: "warn" },
      { phenotype: "Poor Metabolizer (Alel 3 / Alel 3)", action: "Rekomendasi Alternatif", details: cpicSummary, tone: "danger" }
    ]
  };

  masterDiseases.unshift(newEntry);
  saveDatabase();
  closeCustomDiseaseModal();
  setCategoryFilter('ALL');
  selectDisease(newId, false);
  showToast("Monograf penyakit baru berhasil disimpan.", "success");
}

// ==========================================
// 7. BOOTSTRAP & GLOBAL LISTENERS
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
  initGlobalChrome('database');
  updatePrintDate();
  initDatabase();

  // Support deep linking from Homepage Featured Cards (?id=...)
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('id');
  if (requestedId && masterDiseases.some(d => d.id === requestedId)) {
    activeDiseaseId = requestedId;
  } else if (masterDiseases.length > 0) {
    activeDiseaseId = masterDiseases[0].id;
  }

  renderDiseaseList();
  selectDisease(activeDiseaseId, false);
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
    const current = masterDiseases.find(d => d.id === activeDiseaseId);
    if (current) {
      draw2DChemicalCanvas(current.moleculeType || 'generic');
    }
  }, 120);
});

window.addEventListener('beforeprint', () => {
  updatePrintDate();
  const current = masterDiseases.find(d => d.id === activeDiseaseId);
  if (current) {
    draw2DChemicalCanvas(current.moleculeType || 'generic');
  }
  if (cpicChartInstance) {
    cpicChartInstance.update('none');
  }
});
