// ============================================================================
// GenePharm Explorer — Hybrid Scientific API Client & Data Provenance Layer
// Integrates:
//   1. PubChem PUG REST API (https://pubchem.ncbi.nlm.nih.gov/rest/pug/)
//   2. Open Targets GraphQL API (https://api.platform.opentargets.org/api/v4/graphql)
//   3. CPIC REST API (https://api.cpicpgx.org/v1/)
// Note on ClinPGx API: api.clinpgx.org does not expose browser CORS headers
// (Access-Control-Allow-Origin), so direct browser requests are not attempted;
// curated ClinPGx links & Open Targets PharmGKB/ClinPGx annotations are used.
// ============================================================================

const API_CACHE_KEY = 'genepharm_api_cache_v2';
const API_CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 jam
const API_TIMEOUT_MS = 9000;

function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeUrl(url) {
  if (!url || typeof url !== 'string') return '#';
  const trimmed = url.trim();
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return trimmed;
  }
  return '#';
}

function readApiCache(cacheKey) {
  try {
    const raw = localStorage.getItem(API_CACHE_KEY);
    if (!raw) return null;
    const store = JSON.parse(raw);
    const entry = store[cacheKey];
    if (!entry) return null;
    if (Date.now() - entry.timestamp > API_CACHE_TTL_MS) {
      return null;
    }
    return { ...entry, fromCache: true };
  } catch (e) {
    return null;
  }
}

function writeApiCache(cacheKey, payload) {
  try {
    const raw = localStorage.getItem(API_CACHE_KEY);
    const store = raw ? JSON.parse(raw) : {};
    const keys = Object.keys(store);
    if (keys.length > 80) {
      let oldestKey = keys[0];
      for (const k of keys) {
        if (store[k].timestamp < store[oldestKey].timestamp) oldestKey = k;
      }
      delete store[oldestKey];
    }
    store[cacheKey] = {
      timestamp: Date.now(),
      retrievedAt: new Date().toISOString(),
      data: payload
    };
    localStorage.setItem(API_CACHE_KEY, JSON.stringify(store));
  } catch (e) {
    console.warn('API cache write skipped:', e);
  }
}

function clearApiCache() {
  try {
    localStorage.removeItem(API_CACHE_KEY);
    localStorage.removeItem('genepharm_api_cache_v1');
    return true;
  } catch (e) {
    return false;
  }
}

async function fetchWithTimeout(url, options = {}, timeoutMs = API_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    return res;
  } finally {
    clearTimeout(timer);
  }
}

function normalizeDrugSearchTerm(rawDrugName) {
  if (!rawDrugName) return '';
  let clean = rawDrugName.split('(')[0].split('/')[0].trim();
  const saltPattern = /\b(hydrochloride|hcl|sodium|potassium|besylate|bisulfate|tartrate|succinate|fumarate|mesylate|maleate|sulfate|phosphate|citrate|acetate|bromide|calcium|disoproxil|alafenamide|hydrate|monohydrate|trihydrate)\b/gi;
  clean = clean.replace(saltPattern, '').replace(/\s+/g, ' ').trim();
  if (/^5-?fluorouracil$/i.test(clean) || /^5-?fu$/i.test(clean)) return 'fluorouracil';
  if (/^6-?mercaptopurine$/i.test(clean) || /^6-?mp$/i.test(clean)) return 'mercaptopurine';
  return clean;
}

function getDrugMatchAliases(diseaseOrDrug) {
  const raw = typeof diseaseOrDrug === 'object' && diseaseOrDrug !== null
    ? (diseaseOrDrug.genericDrugName || diseaseOrDrug.drugName || '')
    : String(diseaseOrDrug || '');
  const base = normalizeDrugSearchTerm(raw).toLowerCase();
  const aliases = new Set();
  if (base) aliases.add(base);
  if (raw) {
    const firstPart = raw.split('(')[0].split('/')[0].trim().toLowerCase();
    if (firstPart) aliases.add(firstPart);
  }
  if (base === 'fluorouracil' || base === '5-fluorouracil') {
    aliases.add('fluorouracil');
    aliases.add('5-fluorouracil');
  }
  if (base === 'mercaptopurine' || base === '6-mercaptopurine') {
    aliases.add('mercaptopurine');
    aliases.add('6-mercaptopurine');
  }
  if (base === 'warfarin') {
    aliases.add('warfarin');
  }
  return Array.from(aliases);
}

// ----------------------------------------------------------------------------
// 1. PUBCHEM PUG REST API
// ----------------------------------------------------------------------------
async function fetchPubChemCompound(diseaseOrDrug, forceRefresh = false) {
  const isObject = typeof diseaseOrDrug === 'object' && diseaseOrDrug !== null;
  const rawDrug = isObject ? (diseaseOrDrug.genericDrugName || diseaseOrDrug.drugName) : String(diseaseOrDrug || '');
  const cid = isObject && diseaseOrDrug.params ? diseaseOrDrug.params.pubchemCid : null;
  const molType = isObject ? diseaseOrDrug.moleculeType : '';

  if (molType === 'biologic-rasburicase' || /rasburicase/i.test(rawDrug)) {
    return {
      status: 'not_applicable',
      source: 'PubChem PUG REST API',
      provenanceLabel: 'Not Applicable',
      message: 'Rasburicase adalah protein enzim rekombinan biologis (~34 kDa/subunit), bukan senyawa molekul kecil PubChem Compound.'
    };
  }

  const activeName = normalizeDrugSearchTerm(rawDrug);
  const rawClean = (rawDrug || '').split('(')[0].split('/')[0].trim();
  const saltStripped = Boolean(rawClean && activeName && rawClean.toLowerCase() !== activeName.toLowerCase());

  if (!activeName && !cid) {
    return {
      status: 'error',
      source: 'PubChem PUG REST API',
      provenanceLabel: 'Data Not Available',
      message: 'Nama obat tidak valid untuk pencarian PubChem.'
    };
  }

  const cacheKey = cid ? `pubchem_cid_${cid}` : `pubchem_name_${activeName.toLowerCase()}`;
  if (!forceRefresh) {
    const cached = readApiCache(cacheKey);
    if (cached) {
      return {
        status: 'ok',
        source: 'PubChem PUG REST API',
        provenanceLabel: 'Cached API Data',
        retrievedAt: cached.retrievedAt,
        data: cached.data
      };
    }
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return {
      status: 'offline',
      source: 'PubChem PUG REST API',
      provenanceLabel: 'External Database Temporarily Unavailable',
      message: 'Perangkat sedang offline. Menampilkan data kurasi lokal sebagai fallback.'
    };
  }

  const propsList = 'Title,MolecularFormula,MolecularWeight,XLogP,HBondDonorCount,HBondAcceptorCount,ConnectivitySMILES,SMILES';
  const endpoint = cid
    ? `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/${encodeURIComponent(cid)}/property/${propsList}/JSON`
    : `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${encodeURIComponent(activeName)}/property/${propsList}/JSON`;

  try {
    const res = await fetchWithTimeout(endpoint);
    if (res.status === 404) {
      return {
        status: 'not_found',
        source: 'PubChem PUG REST API',
        provenanceLabel: 'Data Not Available',
        message: `Senyawa aktif "${activeName}" tidak ditemukan di PubChem Compound.`
      };
    }
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const json = await res.json();
    const props = json?.PropertyTable?.Properties?.[0];
    if (!props || !props.CID) {
      return {
        status: 'not_found',
        source: 'PubChem PUG REST API',
        provenanceLabel: 'Data Not Available',
        message: `PubChem tidak mengembalikan properti molekul untuk "${activeName}".`
      };
    }

    const result = {
      cid: props.CID,
      title: props.Title || activeName,
      queriedTerm: activeName,
      originalInput: rawDrug,
      saltStripped,
      compoundFormNote: (isObject && diseaseOrDrug.params?.compoundFormNote) || (saltStripped ? `Bentuk molekul aktif (${activeName}) dipisahkan dari bentuk garamnya.` : 'Entitas senyawa aktif tunggal (non-garam/parent).'),
      formula: props.MolecularFormula || 'Data Not Available',
      mw: props.MolecularWeight ? `${props.MolecularWeight} g/mol` : 'Data Not Available',
      xlogp: props.XLogP !== undefined && props.XLogP !== null ? String(props.XLogP) : 'Data Not Available',
      hbd: props.HBondDonorCount !== undefined ? props.HBondDonorCount : 'Data Not Available',
      hba: props.HBondAcceptorCount !== undefined ? props.HBondAcceptorCount : 'Data Not Available',
      smiles: props.SMILES || props.ConnectivitySMILES || 'Data Not Available',
      recordUrl: `https://pubchem.ncbi.nlm.nih.gov/compound/${props.CID}`,
      image2dUrl: `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/${props.CID}/PNG?record_type=2d&image_size=320x220`
    };

    writeApiCache(cacheKey, result);
    return {
      status: 'ok',
      source: 'PubChem PUG REST API',
      provenanceLabel: 'Live API Data',
      retrievedAt: new Date().toISOString(),
      data: result
    };
  } catch (err) {
    return {
      status: 'error',
      source: 'PubChem PUG REST API',
      provenanceLabel: 'External Database Temporarily Unavailable',
      message: err.name === 'AbortError'
        ? 'Permintaan PubChem melewati batas waktu (timeout). Menggunakan data lokal.'
        : `Gagal menghubungi PubChem (${err.message}). Menggunakan data kurasi lokal.`
    };
  }
}

// ----------------------------------------------------------------------------
// 2. OPEN TARGETS PLATFORM GRAPHQL API (v4)
// ----------------------------------------------------------------------------
async function runOpenTargetsGraphQL(query, variables = {}) {
  const res = await fetchWithTimeout('https://api.platform.opentargets.org/api/v4/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables })
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const json = await res.json();
  if (json.errors && json.errors.length > 0 && !json.data) {
    throw new Error(json.errors[0].message || 'GraphQL error');
  }
  return json.data;
}

function evidenceLevelRank(level) {
  const map = { '1A': 1, '1B': 2, '2A': 3, '2B': 4, '3': 5, '4': 6 };
  return map[String(level || '').toUpperCase()] || 99;
}

function matchesSelectedDrugInOT(pgxRow, aliases) {
  if (!aliases || aliases.length === 0) return false;
  const drugs = pgxRow?.drugs || [];
  return drugs.some(d => {
    const candidates = [d.drug?.name, d.drugFromSource]
      .filter(Boolean)
      .map(s => normalizeDrugSearchTerm(s).toLowerCase());
    return candidates.some(cand =>
      aliases.some(alias => cand === alias || cand.includes(alias) || alias.includes(cand))
    );
  });
}

async function fetchOpenTargetsInsights(disease, forceRefresh = false) {
  if (!disease) {
    return { status: 'error', provenanceLabel: 'Data Not Available', message: 'Entri klinis kosong.' };
  }

  const primarySymbol = (disease.officialGeneSymbol || disease.geneSymbol || '').split('/')[0].split('(')[0].trim();
  const drugAliases = getDrugMatchAliases(disease);
  const cacheKey = `ot_v2_${disease.id}_${disease.efoId || 'search'}_${disease.ensemblId || primarySymbol}`;

  if (!forceRefresh) {
    const cached = readApiCache(cacheKey);
    if (cached) {
      return {
        status: 'ok',
        source: 'Open Targets Platform GraphQL API v4',
        provenanceLabel: 'Cached API Data',
        retrievedAt: cached.retrievedAt,
        data: cached.data
      };
    }
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return {
      status: 'offline',
      source: 'Open Targets Platform GraphQL API v4',
      provenanceLabel: 'External Database Temporarily Unavailable',
      message: 'Perangkat sedang offline. Open Targets tidak dapat dijangkau.'
    };
  }

  try {
    let efoId = disease.efoId || null;
    let ensemblId = disease.ensemblId || null;

    if (!efoId || !ensemblId) {
      const searchQ = `
        query ResolveIds($dQuery: String!, $tQuery: String!) {
          dHits: search(queryString: $dQuery, entityNames: ["disease"], page: {index: 0, size: 2}) {
            hits { id name entity }
          }
          tHits: search(queryString: $tQuery, entityNames: ["target"], page: {index: 0, size: 3}) {
            hits { id name entity }
          }
        }
      `;
      const sData = await runOpenTargetsGraphQL(searchQ, {
        dQuery: disease.altName || disease.name,
        tQuery: primarySymbol
      });
      if (!efoId && sData?.dHits?.hits?.length > 0) {
        efoId = sData.dHits.hits[0].id;
      }
      if (!ensemblId && sData?.tHits?.hits?.length > 0) {
        const exact = sData.tHits.hits.find(h => h.name.toUpperCase() === primarySymbol.toUpperCase());
        ensemblId = (exact || sData.tHits.hits[0]).id;
      }
    }

    if (!efoId && !ensemblId) {
      return {
        status: 'not_found',
        source: 'Open Targets Platform GraphQL API v4',
        provenanceLabel: 'Data Not Available',
        message: 'Identifier penyakit/gen tidak ditemukan pada indeks Open Targets.'
      };
    }

    const detailQ = `
      query GetOTDetails($efoId: String!, $hasDisease: Boolean!, $ensemblId: String!, $hasTarget: Boolean!) {
        disease(efoId: $efoId) @include(if: $hasDisease) {
          id
          name
          description
          associatedTargets(page: {index: 0, size: 5}) {
            count
            rows {
              score
              target { id approvedSymbol approvedName }
            }
          }
          drugAndClinicalCandidates {
            count
            rows {
              maxClinicalStage
              drug { id name }
            }
          }
        }
        target(ensemblId: $ensemblId) @include(if: $hasTarget) {
          id
          approvedSymbol
          approvedName
          genomicLocation { chromosome start end }
          functionDescriptions
          pharmacogenomics {
            evidenceLevel
            haplotypeId
            pgxCategory
            phenotypeText
            genotypeAnnotationText
            variantRsId
            drugs {
              drugId
              drugFromSource
              drug { id name }
            }
          }
        }
      }
    `;

    const otData = await runOpenTargetsGraphQL(detailQ, {
      efoId: efoId || 'MONDO_0005027',
      hasDisease: Boolean(efoId),
      ensemblId: ensemblId || 'ENSG00000165841',
      hasTarget: Boolean(ensemblId)
    });

    const allPgx = (otData?.target?.pharmacogenomics || []).slice().sort(
      (a, b) => evidenceLevelRank(a.evidenceLevel) - evidenceLevelRank(b.evidenceLevel)
    );

    const mapPgx = (p) => ({
      evidenceLevel: p.evidenceLevel || 'N/A',
      haplotypeId: p.haplotypeId || p.variantRsId || 'N/A',
      category: p.pgxCategory || 'N/A',
      phenotype: p.phenotypeText || 'N/A',
      annotation: p.genotypeAnnotationText || '',
      drugs: Array.from(new Set((p.drugs || []).map(d => d.drug?.name || d.drugFromSource).filter(Boolean)))
    });

    const selectedMatches = allPgx.filter(p => matchesSelectedDrugInOT(p, drugAliases)).map(mapPgx);
    const otherMatchesRaw = allPgx.filter(p => !matchesSelectedDrugInOT(p, drugAliases)).map(mapPgx);

    const formatted = {
      selectedDrugDisplay: disease.genericDrugName || normalizeDrugSearchTerm(disease.drugName) || disease.drugName,
      disease: otData?.disease ? {
        id: otData.disease.id,
        name: otData.disease.name,
        description: otData.disease.description || 'Data Not Available',
        url: `https://platform.opentargets.org/disease/${otData.disease.id}`,
        totalAssociatedTargets: otData.disease.associatedTargets?.count || 0,
        topTargets: (otData.disease.associatedTargets?.rows || []).map(r => ({
          id: r.target.id,
          symbol: r.target.approvedSymbol,
          name: r.target.approvedName,
          score: typeof r.score === 'number' ? r.score.toFixed(3) : 'N/A'
        })),
        drugCandidatesCount: otData.disease.drugAndClinicalCandidates?.count || 0,
        topDrugs: (otData.disease.drugAndClinicalCandidates?.rows || []).slice(0, 6).map(r => ({
          id: r.drug?.id,
          name: r.drug?.name || 'Unknown',
          stage: r.maxClinicalStage || 'Unknown'
        }))
      } : null,
      target: otData?.target ? {
        id: otData.target.id,
        symbol: otData.target.approvedSymbol,
        name: otData.target.approvedName,
        url: `https://platform.opentargets.org/target/${otData.target.id}`,
        chromosome: otData.target.genomicLocation?.chromosome || 'N/A',
        functionSummary: otData.target.functionDescriptions?.[0] || 'Data Not Available',
        totalPgxCount: allPgx.length,
        selectedDrugPgxCount: selectedMatches.length,
        selectedDrugPgx: selectedMatches.slice(0, 8),
        otherDrugsPgxCount: otherMatchesRaw.length,
        otherDrugsPgx: otherMatchesRaw.slice(0, 12)
      } : null
    };

    writeApiCache(cacheKey, formatted);
    return {
      status: 'ok',
      source: 'Open Targets Platform GraphQL API v4',
      provenanceLabel: 'Live API Data',
      retrievedAt: new Date().toISOString(),
      data: formatted
    };
  } catch (err) {
    return {
      status: 'error',
      source: 'Open Targets Platform GraphQL API v4',
      provenanceLabel: 'External Database Temporarily Unavailable',
      message: err.name === 'AbortError'
        ? 'Permintaan Open Targets melewati batas waktu (timeout).'
        : `Gagal memuat data Open Targets (${err.message}).`
    };
  }
}

// ----------------------------------------------------------------------------
// 3. CPIC REST API (https://api.cpicpgx.org/v1/)
// ----------------------------------------------------------------------------
async function fetchCPICLiveGuideline(disease, forceRefresh = false) {
  if (!disease) {
    return { status: 'error', provenanceLabel: 'Data Not Available', message: 'Entri kosong.' };
  }

  if (!disease.cpicGuidelineId) {
    return {
      status: 'not_applicable',
      source: 'CPIC REST API',
      provenanceLabel: 'Not Applicable',
      message: `Pasangan ${disease.geneSymbol} – ${disease.genericDrugName || disease.drugName} tidak berada di bawah pedoman CPIC (menggunakan pedoman ${disease.guidelineAuthority || 'FDA / DPWG'}).`
    };
  }

  const gid = disease.cpicGuidelineId;
  const drugAliases = getDrugMatchAliases(disease);
  const selectedDrugDisplay = disease.genericDrugName || normalizeDrugSearchTerm(disease.drugName) || disease.drugName;
  const cacheKey = `cpic_v2_gid_${gid}_${(drugAliases[0] || 'all')}`;

  if (!forceRefresh) {
    const cached = readApiCache(cacheKey);
    if (cached) {
      return {
        status: 'ok',
        source: 'CPIC REST API (api.cpicpgx.org)',
        provenanceLabel: 'Cached API Data',
        retrievedAt: cached.retrievedAt,
        data: cached.data
      };
    }
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return {
      status: 'offline',
      source: 'CPIC REST API (api.cpicpgx.org)',
      provenanceLabel: 'External Database Temporarily Unavailable',
      message: 'Perangkat sedang offline. Menampilkan ringkasan pedoman CPIC kurasi lokal.'
    };
  }

  try {
    const [gRes, dRes, pRes] = await Promise.all([
      fetchWithTimeout(`https://api.cpicpgx.org/v1/guideline?id=eq.${gid}&select=id,name,url,genes,clinpgxid,version`),
      fetchWithTimeout(`https://api.cpicpgx.org/v1/drug?guidelineid=eq.${gid}&select=drugid,name`),
      fetchWithTimeout(`https://api.cpicpgx.org/v1/publication?guidelineid=eq.${gid}&select=pmid,doi,title,year,journal&order=year.desc,pmid.desc`)
    ]);

    if (!gRes.ok) throw new Error(`HTTP ${gRes.status}`);
    const guidelines = await gRes.json();
    const guideline = guidelines?.[0];
    if (!guideline) {
      return {
        status: 'not_found',
        source: 'CPIC REST API (api.cpicpgx.org)',
        provenanceLabel: 'Data Not Available',
        message: 'Pedoman CPIC tidak ditemukan di endpoint API.'
      };
    }

    const guidelineDrugs = dRes.ok ? await dRes.json() : [];
    const matchedDrug = (guidelineDrugs || []).find(gd => {
      const dn = normalizeDrugSearchTerm(gd.name).toLowerCase();
      return drugAliases.some(a => dn === a || dn.includes(a) || a.includes(dn));
    });

    const recUrl = matchedDrug
      ? `https://api.cpicpgx.org/v1/recommendation?guidelineid=eq.${gid}&drugid=eq.${encodeURIComponent(matchedDrug.drugid)}&select=id,drugid,implications,drugrecommendation,classification,phenotypes,activityscore&limit=20`
      : `https://api.cpicpgx.org/v1/recommendation?guidelineid=eq.${gid}&select=id,drugid,implications,drugrecommendation,classification,phenotypes,activityscore&limit=12`;

    const rRes = await fetchWithTimeout(recUrl);
    const recommendations = rRes.ok ? await rRes.json() : [];
    const publicationsRaw = pRes.ok ? await pRes.json() : [];

    // Deduplicate and sort descending by year then numeric PMID
    const seenPmids = new Set();
    const sortedPublications = (publicationsRaw || [])
      .filter(pub => {
        const key = String(pub.pmid || pub.title || Math.random());
        if (seenPmids.has(key)) return false;
        seenPmids.add(key);
        return true;
      })
      .sort((a, b) => {
        const yDiff = (Number(b.year) || 0) - (Number(a.year) || 0);
        if (yDiff !== 0) return yDiff;
        return (Number(b.pmid) || 0) - (Number(a.pmid) || 0);
      });

    const latestPublication = sortedPublications[0] || null;
    const previousPublications = sortedPublications.slice(1);

    const payload = {
      id: guideline.id,
      name: guideline.name,
      url: guideline.url,
      clinpgxId: guideline.clinpgxid,
      genes: guideline.genes || [],
      version: guideline.version,
      selectedDrug: matchedDrug?.name || selectedDrugDisplay,
      drugFiltered: Boolean(matchedDrug),
      latestPublication,
      previousPublications,
      recommendations: (recommendations || []).slice(0, 12).map(r => ({
        drugId: r.drugid || '',
        classification: r.classification || 'N/A',
        phenotypes: r.phenotypes || {},
        activityScore: r.activityscore || {},
        implications: r.implications || {},
        recommendation: r.drugrecommendation || ''
      }))
    };

    writeApiCache(cacheKey, payload);
    return {
      status: 'ok',
      source: 'CPIC REST API (api.cpicpgx.org)',
      provenanceLabel: 'Live API Data',
      retrievedAt: new Date().toISOString(),
      data: payload
    };
  } catch (err) {
    return {
      status: 'error',
      source: 'CPIC REST API (api.cpicpgx.org)',
      provenanceLabel: 'External Database Temporarily Unavailable',
      message: err.name === 'AbortError'
        ? 'Permintaan CPIC API melewati batas waktu (timeout). Menggunakan data lokal.'
        : `Gagal memuat data CPIC API (${err.message}). Menampilkan data kurasi lokal.`
    };
  }
}
