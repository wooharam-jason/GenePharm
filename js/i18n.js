// ============================================================================
// GenePharm — Centralized Internationalization (i18n) Engine
// Supports English (EN, default) and Bahasa Indonesia (ID) with persistent
// localStorage preference, instant live DOM updates, and non-destructive
// localization overlays for scientific database, simulator, and learning data.
// ============================================================================

(function (global) {
  'use strict';

  const LANG_STORAGE_KEY = 'genepharm_lang';
  const SUPPORTED_LANGS = ['en', 'id'];
  const DEFAULT_LANG = 'en';

  function getSavedLang() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.includes(saved.toLowerCase())) {
        return saved.toLowerCase();
      }
    } catch (_) {}
    return DEFAULT_LANG;
  }

  let currentLang = getSavedLang();

  function getDict(lang) {
    if (lang === 'id') return global.GENEPHARM_I18N_ID || {};
    return global.GENEPHARM_I18N_EN || {};
  }

  function t(key, params) {
    const dict = getDict(currentLang);
    const fallback = global.GENEPHARM_I18N_EN || {};
    let str = dict[key] !== undefined ? dict[key] : (fallback[key] !== undefined ? fallback[key] : key);
    if (params && typeof params === 'object') {
      Object.keys(params).forEach(k => {
        str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(params[k]));
      });
    }
    return str;
  }

  function getLang() {
    return currentLang;
  }

  function setLang(lang) {
    const normalized = String(lang || '').toLowerCase();
    if (!SUPPORTED_LANGS.includes(normalized)) return;
    currentLang = normalized;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, normalized);
    } catch (_) {}

    if (document.documentElement) {
      document.documentElement.lang = normalized;
    }

    applyTranslations(document);
    updateLanguageSwitchers();

    window.dispatchEvent(new CustomEvent('genepharm:langchange', {
      detail: { lang: currentLang }
    }));
  }

  function applyTranslations(root) {
    const scope = root || document;

    // Document title
    const pageTitleKey = document.body ? document.body.getAttribute('data-i18n-page-title') : null;
    if (pageTitleKey) {
      document.title = t(pageTitleKey);
    }

    // Plain text nodes
    scope.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    // Rich HTML nodes (formatted with strong/em/mono spans)
    scope.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (key) el.innerHTML = t(key);
    });

    // Placeholders
    scope.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    // Titles / tooltips
    scope.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (key) el.setAttribute('title', t(key));
    });

    // ARIA labels
    scope.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', t(key));
    });
  }

  function updateLanguageSwitchers() {
    document.querySelectorAll('[data-lang-switch]').forEach(btn => {
      const targetLang = btn.getAttribute('data-lang-switch');
      const isActive = targetLang === currentLang;
      btn.setAttribute('aria-pressed', String(isActive));
      if (isActive) {
        btn.className = 'px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-[#318F89] text-white shadow-xs transition-all';
      } else {
        btn.className = 'px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold text-[#5E7387] hover:text-[#20364D] transition-all';
      }
    });
  }

  // Category display label helper (keeps internal Indonesian category keys untouched for filtering)
  function localizeCategory(catKey) {
    if (!catKey) return t('cat.Lainnya');
    const lookupKey = `cat.${catKey}`;
    const translated = t(lookupKey);
    return translated === lookupKey ? catKey : translated;
  }

  // Non-destructive English overlay for a database disease entry
  function localizeDisease(disease) {
    if (!disease) return disease;
    if (currentLang !== 'en' || !global.GENEPHARM_DB_EN || !global.GENEPHARM_DB_EN[disease.id]) {
      return disease;
    }
    const ov = global.GENEPHARM_DB_EN[disease.id];
    const merged = {
      ...disease,
      name: ov.name || disease.name,
      altName: ov.altName || disease.altName,
      description: ov.description || disease.description,
      inheritance: ov.inheritance || disease.inheritance,
      geneRoles: ov.geneRoles || disease.geneRoles,
      variantClassificationNote: ov.variantClassificationNote || disease.variantClassificationNote,
      normalGeneFunction: ov.normalGeneFunction || disease.normalGeneFunction,
      pathophysiology: ov.pathophysiology || disease.pathophysiology,
      drugClass: ov.drugClass || disease.drugClass,
      indication: ov.indication || disease.indication,
      moa: ov.moa || disease.moa,
      pharmacologicalTarget: ov.pharmacologicalTarget || disease.pharmacologicalTarget,
      geneticInfluenceOnDrug: ov.geneticInfluenceOnDrug || disease.geneticInfluenceOnDrug,
      adverseReactions: ov.adverseReactions || disease.adverseReactions,
      targetPathway: ov.targetPathway || disease.targetPathway,
      interactions: ov.interactions || disease.interactions,
      monitoring: ov.monitoring || disease.monitoring,
      pkAdme: ov.pkAdme ? { ...(disease.pkAdme || {}), ...ov.pkAdme } : disease.pkAdme
    };

    if (Array.isArray(disease.variants) && Array.isArray(ov.variants)) {
      merged.variants = disease.variants.map((v, i) => ov.variants[i] ? { ...v, ...ov.variants[i] } : v);
    }
    if (Array.isArray(disease.phenotypes) && Array.isArray(ov.phenotypes)) {
      merged.phenotypes = disease.phenotypes.map((p, i) => ov.phenotypes[i] ? { ...p, ...ov.phenotypes[i] } : p);
    }
    if (disease.qualitativeChart && ov.qualitativeChart) {
      merged.qualitativeChart = { ...disease.qualitativeChart, ...ov.qualitativeChart };
    }
    if (Array.isArray(disease.cpicRecs) && Array.isArray(ov.cpicRecs)) {
      merged.cpicRecs = disease.cpicRecs.map((r, i) => ov.cpicRecs[i] ? { ...r, ...ov.cpicRecs[i] } : r);
    }
    if (Array.isArray(disease.references) && Array.isArray(ov.references)) {
      merged.references = disease.references.map((r, i) => ov.references[i] ? { ...r, ...ov.references[i] } : r);
    }

    return merged;
  }

  // Non-destructive English overlay for a Simulator model
  function localizeSimulatorModel(diseaseId, model) {
    if (!model || currentLang !== 'en' || !global.GENEPHARM_SIM_EN || !global.GENEPHARM_SIM_EN[diseaseId]) {
      return model;
    }
    const ov = global.GENEPHARM_SIM_EN[diseaseId];
    return {
      ...model,
      mechanismCategory: ov.mechanismLabel || ov.mechanismCategory || model.mechanismCategory,
      mechanismLabel: ov.mechanismLabel || model.mechanismLabel,
      genes: Array.isArray(model.genes) ? model.genes.map((g, gi) => {
        const gov = ov.genes && ov.genes[gi];
        if (!gov) return g;
        return {
          ...g,
          geneRoleNote: gov.geneRoleNote || g.geneRoleNote,
          disclaimerNote: gov.disclaimerNote || g.disclaimerNote,
          flowSteps: gov.flowSteps || g.flowSteps,
          genotypes: Array.isArray(g.genotypes) ? g.genotypes.map(geno => {
            const genoOv = gov.genotypes && gov.genotypes[geno.id];
            if (!genoOv) return geno;
            return {
              ...geno,
              label: genoOv.label || geno.label,
              phenotype: genoOv.phenotype || geno.phenotype,
              proteinFunction: genoOv.proteinFunction || geno.proteinFunction,
              metabolismOrTransport: genoOv.metabolismOrTransport || geno.metabolismOrTransport,
              exposureOrActivation: genoOv.exposureOrActivation || geno.exposureOrActivation,
              therapeuticResponse: genoOv.therapeuticResponse || geno.therapeuticResponse,
              adrRisk: genoOv.adrRisk || geno.adrRisk,
              monitoring: genoOv.monitoring || geno.monitoring,
              pharmacistInterpretation: genoOv.pharmacistInterpretation || geno.pharmacistInterpretation,
              flowStates: Array.isArray(geno.flowStates) && Array.isArray(genoOv.flowStates)
                ? geno.flowStates.map((fs, fi) => genoOv.flowStates[fi] ? { ...fs, ...genoOv.flowStates[fi] } : fs)
                : geno.flowStates
            };
          }) : g.genotypes
        };
      }) : model.genes
    };
  }

  // Non-destructive English overlay for Quiz Question
  function localizeQuizQuestion(q) {
    if (!q || currentLang !== 'en' || !global.GENEPHARM_LEARNING_EN || !global.GENEPHARM_LEARNING_EN.questions) {
      return q;
    }
    const ov = global.GENEPHARM_LEARNING_EN.questions[q.id];
    if (!ov) return q;
    return {
      ...q,
      topic: ov.topic || q.topic,
      question: ov.question || q.question,
      options: ov.options || q.options,
      explanation: ov.explanation || q.explanation,
      misconception: ov.misconception || q.misconception
    };
  }

  // Non-destructive English overlay for Clinical Case
  function localizeClinicalCase(c) {
    if (!c || currentLang !== 'en' || !global.GENEPHARM_LEARNING_EN || !global.GENEPHARM_LEARNING_EN.cases) {
      return c;
    }
    const ov = global.GENEPHARM_LEARNING_EN.cases[c.id];
    if (!ov) return c;
    return {
      ...c,
      area: ov.area || c.area,
      title: ov.title || c.title,
      patientProfile: ov.patientProfile || c.patientProfile,
      condition: ov.condition || c.condition,
      medication: ov.medication || c.medication,
      geneticResult: ov.geneticResult || c.geneticResult,
      clinicalFindings: ov.clinicalFindings || c.clinicalFindings,
      pgxProblem: ov.pgxProblem || c.pgxProblem,
      reasoningQuestions: ov.reasoningQuestions || c.reasoningQuestions,
      discussion: ov.discussion || c.discussion
    };
  }

  // Sync <html lang> immediately at script load
  if (document.documentElement) {
    document.documentElement.lang = currentLang;
  }

  global.GenePharmI18n = {
    t,
    getLang,
    setLang,
    applyTranslations,
    updateLanguageSwitchers,
    localizeCategory,
    localizeDisease,
    localizeSimulatorModel,
    localizeQuizQuestion,
    localizeClinicalCase
  };

  // Shorthand global helpers
  global.t = t;
  global.getGenePharmLang = getLang;
  global.setGenePharmLang = setLang;
})(window);
