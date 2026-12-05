// ============================================================================
// GenePharm Explorer — English Clinical & Pharmacogenomic Database Translations
// Mirrors all 20 curated entries in js/database.js (DEFAULT_CPIC_DISEASES).
// ============================================================================

window.GENEPHARM_DB_EN = {
  // 1. Acute Coronary Syndrome / Clopidogrel — CYP2C19
  "clopidogrel-resistance": {
    name: "Acute Coronary Syndrome & Antiplatelet Therapy (Clopidogrel)",
    altName: "Clopidogrel Antiplatelet Resistance / Acute Coronary Syndrome & PCI",
    description: "Acute myocardial ischemia and prevention of stent thrombosis following percutaneous coronary intervention (PCI) requiring adequate inhibition of platelet aggregation by clopidogrel.",
    inheritance: "Autosomal Codominant (Pharmacogenomic Polymorphism)",
    geneRoles: ["Drug Metabolism Gene", "Drug Response Biomarker"],
    variantClassificationNote: "Pharmacogenomic alleles (*2, *3 loss of function; *17 increased function) — not a causative gene for coronary artery disease.",
    normalGeneFunction: "CYP2C19 encodes a hepatic microsomal cytochrome P450 monooxygenase enzyme that metabolizes endogenous substrates (polyunsaturated fatty acids) and plays a pivotal role in the two-step oxidative bioactivation of the prodrug clopidogrel.",
    pathophysiology: "Clopidogrel is a thienopyridine prodrug requiring two-step hepatic bioactivation (predominantly via CYP2C19) to form its active thiol metabolite, which irreversibly blocks the platelet ADP P2Y12 receptor. Individuals carrying loss-of-function alleles (such as CYP2C19*2 or *3) exhibit reduced active metabolite formation, resulting in persistently high platelet reactivity and an increased risk of major adverse cardiovascular events (MACE) or stent thrombosis in ACS/PCI patients.",
    drugClass: "P2Y12 ADP Receptor Antagonist Antiplatelet (Thienopyridine)",
    indication: "Acute coronary syndrome (ACS), post-PCI with stent placement, and secondary prevention of atherosclerotic thrombotic events.",
    moa: "The active thiol metabolite of clopidogrel forms an irreversible disulfide bond with cysteine residues on the platelet P2Y12 receptor, inhibiting ADP-mediated activation of the GPIIb/IIIa glycoprotein complex for the lifespan of the platelet (~7–10 days).",
    pharmacologicalTarget: "Platelet Purinergic P2Y12 Receptor (Therapeutic Target) and Hepatic CYP2C19 Enzyme (Prodrug Activator).",
    pkAdme: {
      absorption: "Rapidly absorbed orally (~50%); food does not significantly affect bioavailability.",
      distribution: "Clopidogrel and its primary carboxylic acid metabolite are extensively bound to plasma proteins (94–98%).",
      metabolism: "Approximately 85% is hydrolyzed by esterases (CES1) to an inactive carboxylic acid derivative; ~15% undergoes two-step oxidation by CYP2C19 (along with CYP1A2, CYP2B6, and CYP3A4) to generate the active thiol metabolite.",
      excretion: "Excreted ~50% in urine and ~46% in feces within 120 hours."
    },
    geneticInfluenceOnDrug: "The *2 and *3 alleles reduce or abolish CYP2C19 enzymatic activity, diminishing active metabolite exposure and impairing antiplatelet response in ACS/PCI patients.",
    adverseReactions: "Mucocutaneous or gastrointestinal bleeding, bruising, rare thrombocytopenia (TTP), and therapeutic failure (stent thrombosis) in poor metabolizers.",
    targetPathway: "CYP2C19 catalyzes the conversion of clopidogrel → 2-oxo-clopidogrel → active thiol metabolite. Reduced CYP2C19 function shunts more parent drug toward the inactive esterase pathway.",
    interactions: "Strong/moderate CYP2C19 inhibitors (Omeprazole, Esomeprazole, Fluconazole, Fluvoxamine) can induce phenoconversion to reduced metabolizer activity; consider a PPI with minimal CYP2C19 inhibition such as Pantoprazole when gastroprotection is required.",
    monitoring: "Monitor for recurrent ischemic symptoms post-PCI, clinical signs of bleeding, periodic platelet counts, and platelet reactivity testing (e.g., VerifyNow PRU) where available in clinical centers.",
    variants: [
      { change: "c.681G>A (Splicing defect)", impact: "No Function", risk: "Loss of Function (Mechanism of Prodrug Failure)" },
      { change: "c.636G>A (p.Trp212Ter)", impact: "No Function", risk: "Loss of Function (Premature Stop Codon)" },
      { change: "c.-806C>T (Promoter)", impact: "Increased Function", risk: "Increased Active Metabolite (No Proven Increase in Bleeding Risk)" }
    ],
    phenotypes: [
      { name: "Normal Metabolizer (*1/*1)", score: "Normal Function", impact: "Optimal bioactivation to active thiol metabolite", risk: "Standard Antiplatelet Response" },
      { name: "Intermediate Metabolizer (*1/*2, *1/*3)", score: "Decreased Function", impact: "Reduced active metabolite formation", risk: "Increased Risk of Ischemic Events (ACS/PCI)" },
      { name: "Poor Metabolizer (*2/*2, *2/*3, *3/*3)", score: "No Function", impact: "Severely diminished or absent bioactivation", risk: "High Risk of Stent Thrombosis & MACE" },
      { name: "Rapid / Ultrarapid Metabolizer (*1/*17, *17/*17)", score: "Increased Function", impact: "Increased active metabolite formation & lower platelet reactivity", risk: "Good Response — CPIC 2022 Does Not Establish Increased Bleeding Risk" }
    ],
    qualitativeChart: {
      title: "Qualitative Profile of Drug Activation vs. Clinical Risk (CPIC 2022)",
      subtitle: "Qualitative scale based on CPIC 2022 guidelines for ACS/PCI indications (not patient-specific numerical probability).",
      metric1Label: "Active Metabolite Formation",
      metric2Label: "Ischemic / Thrombosis Risk Concern (ACS/PCI)",
      labels: ["*1/*1 (Normal)", "*1/*2 (Intermediate)", "*2/*2 (Poor)", "*17/*17 (Ultrarapid)"],
      text1: ["Normal Activation", "Reduced Activation", "Severely Reduced Activation", "Increased Activation"],
      text2: ["Baseline Risk", "Elevated Ischemic Risk", "High Risk of Thrombosis/MACE", "Similar to Normal Risk (No Proven Increase in Bleeding Risk)"]
    },
    cpicRecs: [
      { phenotype: "Normal Metabolizer (*1/*1)", action: "Standard Therapy (CPIC Strong)", details: "CPIC 2022 guidelines recommend clopidogrel at standard label-recommended dosing (75 mg/day for ACS/PCI) without genotype-guided modification." },
      { phenotype: "Rapid / Ultrarapid Metabolizer (*1/*17, *17/*17)", action: "Standard Therapy (CPIC Strong — ACS/PCI)", details: "Increased active metabolite formation does not establish a clinically significant increase in bleeding risk compared with Normal Metabolizers; use standard-dose clopidogrel (75 mg/day) for ACS/PCI." },
      { phenotype: "Intermediate Metabolizer (*1/*2, *1/*3)", action: "Consider Alternative (CPIC Strong — ACS/PCI)", details: "For ACS/PCI indications, CPIC guidelines recommend an alternative non-CYP2C19 antiplatelet agent (prasugrel or ticagrelor) if no contraindication exists." },
      { phenotype: "Poor Metabolizer (*2/*2, *2/*3)", action: "Avoid Clopidogrel (CPIC Strong)", details: "CPIC guidelines recommend avoiding clopidogrel in ACS/PCI as well as other cardiovascular indications and switching to prasugrel or ticagrelor." }
    ],
    references: [
      { supports: "CYP2C19 allele classification and recommendations for alternative antiplatelet therapy in ACS/PCI." },
      { supports: "Molecular formula, molar mass, XLogP3, hydrogen bond donors/acceptors, and SMILES." }
    ]
  },

  // 2. Hereditary Breast and Ovarian Cancer (HBOC) / Olaparib — BRCA1/BRCA2
  "breast-ovarian-cancer": {
    name: "BRCA1/BRCA2-Mutated Breast & Ovarian Cancer",
    altName: "Hereditary Breast and Ovarian Cancer Syndrome (HBOC) & Targeted PARP Therapy",
    description: "Breast or ovarian malignancies harboring germline or somatic pathogenic variants in the BRCA1/BRCA2 tumor suppressor genes causing homologous recombination deficiency (HRD).",
    inheritance: "Autosomal Dominant (Germline Predisposition; Somatic LOH in Tumors)",
    geneRoles: ["Cancer Susceptibility Gene", "Targeted Therapy Selection Biomarker"],
    variantClassificationNote: "Germline/somatic pathogenic BRCA1/BRCA2 variants serve as patient selection biomarkers for PARP inhibitors (not a CPIC guideline).",
    normalGeneFunction: "BRCA1 and BRCA2 proteins mediate high-fidelity repair of DNA double-strand breaks via the Homologous Recombination Repair (HRR) pathway in concert with RAD51.",
    pathophysiology: "Loss of BRCA1 or BRCA2 function impairs HRR, rendering tumor cells dependent on single-strand break repair mediated by PARP1/2 enzymes. PARP inhibition induces synthetic lethality: the accumulation of irreparable DNA breaks triggers selective death of BRCA-deficient tumor cells.",
    drugClass: "Poly (ADP-ribose) Polymerase (PARP) Inhibitor",
    indication: "Maintenance therapy or treatment of epithelial ovarian cancer, metastatic/high-risk HER2-negative breast cancer, pancreatic cancer, or prostate cancer with pathogenic BRCA1/2 mutations.",
    moa: "Inhibits the catalytic activity of PARP1, PARP2, and PARP3 enzymes and traps PARP-DNA complexes at replication forks (PARP trapping), generating lethal double-strand DNA breaks in HRR-deficient cells.",
    pharmacologicalTarget: "PARP1, PARP2, and PARP3 Enzymes.",
    pkAdme: {
      absorption: "Rapidly absorbed orally, reaching peak plasma concentrations in ~1.5 hours (tablet formulation).",
      distribution: "Plasma protein binding ~82%; volume of distribution ~158 L.",
      metabolism: "Extensively metabolized in the liver primarily by CYP3A4/5 via oxidation and glucuronide/sulfate conjugation.",
      excretion: "Eliminated in urine (~44%) and feces (~42%); terminal half-life ~14.9 hours."
    },
    geneticInfluenceOnDrug: "The presence of a pathogenic BRCA1/BRCA2 variant (or HRD-positive status) is a predictive biomarker prerequisite for sensitivity to olaparib.",
    adverseReactions: "Anemia, nausea, fatigue, neutropenia, thrombocytopenia, elevated serum creatinine, and rare risks of myelodysplastic syndrome/AML and pneumonitis.",
    targetPathway: "Homologous Recombination Repair (HRR) Pathway vs. Base Excision Repair / PARP Trapping.",
    interactions: "Strong/moderate CYP3A inhibitors (itraconazole, clarithromycin, fluconazole, diltiazem) increase olaparib exposure; strong CYP3A inducers (rifampin, carbamazepine) decrease exposure and efficacy.",
    monitoring: "Complete blood count (CBC) at baseline and monthly; monitor renal function and evaluate for hematologic toxicity or new respiratory symptoms.",
    variants: [
      { change: "c.5266dupC (p.Gln1756Profs)", impact: "Loss-of-Function Frameshift", risk: "Pathogenic Variant (PARP-Sensitive Biomarker)" },
      { change: "c.68_69delAG (p.Glu23Valfs)", impact: "BRCA1 Protein Truncation", risk: "Pathogenic Variant (PARP-Sensitive Biomarker)" },
      { change: "c.5946delT (p.Ser1982Argfs)", impact: "RAD51-Binding Domain Disruption", risk: "Pathogenic Variant (PARP-Sensitive Biomarker)" }
    ],
    phenotypes: [
      { name: "Pathogenic BRCA1/2 Mutation (HRD Positive)", score: "HRR Deficiency", impact: "Synthetic lethality vulnerability to PARP inhibition", risk: "Candidate for Targeted Olaparib Therapy" },
      { name: "VUS (Variant of Uncertain Significance)", score: "Uncertain", impact: "Functional impact on HRR not yet confirmed", risk: "Requires Functional Assay / Clinical Evaluation" },
      { name: "BRCA Wild-Type (HR Proficient)", score: "Intact HRR", impact: "Double-strand DNA break repair remains functional", risk: "Low Sensitivity to PARP Monotherapy" }
    ],
    qualitativeChart: {
      title: "Qualitative Profile of Targeted Therapy Sensitivity vs. Hematologic Risk",
      subtitle: "Based on BRCA1/2 biomarker status per FDA labeling and OlympiAD/SOLO1 clinical trials.",
      metric1Label: "Synthetic Lethality Pathway Sensitivity",
      metric2Label: "Hematologic Toxicity Vigilance (Drug Class)",
      labels: ["Wild-Type (HR Proficient)", "VUS (Uncertain Significance)", "Pathogenic BRCA1/2 (HRD+)"],
      text1: ["Low Sensitivity", "Uncertain Clinical Effect", "High Sensitivity (Synthetic Lethality)"],
      text2: ["Routine CBC Monitoring", "Routine CBC Monitoring", "Close CBC Monitoring (Anemia/Neutropenia)"]
    },
    cpicRecs: [
      { phenotype: "Pathogenic BRCA1/2 (Germline or Somatic)", action: "Targeted Therapy Indication (FDA Label)", details: "Per FDA labeling (not CPIC), olaparib is indicated for patients with confirmed pathogenic BRCA variants identified via a validated companion diagnostic." },
      { phenotype: "VUS (Variant of Uncertain Significance)", action: "Do Not Use Alone for Selection", details: "VUS variants are not classified as pathogenic until sufficient functional/clinical evidence emerges; evaluate standard chemotherapy options or comprehensive HRD status." },
      { phenotype: "BRCA Wild-Type without HRD", action: "Consider Non-PARP Regimens", details: "The HRR pathway remains functional, generally limiting the benefit of PARP monotherapy; follow standard oncology protocols." }
    ],
    references: [
      { supports: "Efficacy of olaparib in HER2-negative metastatic breast cancer with a germline BRCA mutation." },
      { supports: "Maintenance olaparib therapy in newly diagnosed advanced ovarian cancer with BRCA1/2 mutations." },
      { supports: "Physicochemical parameters and 2D structure of olaparib." }
    ]
  },

  // 3. Cystic Fibrosis / Ivacaftor — CFTR
  "cystic-fibrosis": {
    name: "Cystic Fibrosis",
    altName: "Mucoviscidosis & CFTR Chloride Channel Modulators",
    description: "An autosomal recessive multisystem genetic disorder resulting from dysfunction of the CFTR chloride ion channel protein in epithelial cells of the lungs, pancreas, gastrointestinal tract, and sweat glands.",
    inheritance: "Autosomal Recessive",
    geneRoles: ["Disease-Causing Gene", "Direct Drug Target Gene", "Drug Response Biomarker"],
    variantClassificationNote: "Pathogenic CFTR variants both cause the disease and determine specific responsiveness to CFTR modulators (potentiators vs. correctors).",
    normalGeneFunction: "CFTR encodes an ATP/cAMP-regulated anion (chloride and bicarbonate) channel at the apical membrane of epithelial cells to maintain airway mucus hydration and exocrine secretions.",
    pathophysiology: "CFTR mutations impair protein synthesis (Class I), folding and trafficking to the membrane (Class II, e.g., F508del), or channel gating (Class III, e.g., G551D). Impaired chloride secretion leads to airway surface liquid dehydration, tenacious mucus, bronchial obstruction, chronic bacterial infection, and pancreatic insufficiency.",
    drugClass: "CFTR Channel Potentiator Modulator",
    indication: "Cystic fibrosis with specific gating variants (such as G551D) or other ivacaftor-responsive variants per regulatory labeling.",
    moa: "Ivacaftor binds directly to the CFTR channel protein at the apical membrane to increase channel open probability independently of ATP hydrolysis, restoring chloride ion transport.",
    pharmacologicalTarget: "CFTR Chloride Channel Protein (Cystic Fibrosis Transmembrane Conductance Regulator).",
    pkAdme: {
      absorption: "Oral exposure increases significantly (~2.5–4-fold) when administered with fat-containing food.",
      distribution: "Very highly bound to plasma proteins (~99%, predominantly albumin and alpha-1-acid glycoprotein).",
      metabolism: "Extensively metabolized by CYP3A4 and CYP3A5 to metabolites M1 (partially active) and M6 (inactive).",
      excretion: "Primarily eliminated in feces (~87.8%) via biliary excretion; minimal urinary excretion."
    },
    geneticInfluenceOnDrug: "Ivacaftor monotherapy is highly effective for Class III gating defects (G551D), whereas in F508del homozygotes (Class II folding defect) monotherapy is insufficient without combination correctors (tezacaftor/elexacaftor).",
    adverseReactions: "Headache, oropharyngeal pain, upper respiratory tract infection, nasal congestion, elevated hepatic transaminases (ALT/AST), and non-congenital cataracts in pediatric patients.",
    targetPathway: "Functional classification of CFTR mutations (Classes I–VI) dictates whether protein reaches the cell membrane to be potentiated by ivacaftor.",
    interactions: "Sensitive CYP3A substrate: strong CYP3A inhibitors (ketoconazole, itraconazole, clarithromycin) markedly increase ivacaftor AUC requiring dosing frequency reduction; strong CYP3A inducers (rifampin, carbamazepine) reduce efficacy.",
    monitoring: "Liver function tests (ALT, AST, bilirubin) at baseline, every 3 months during the first year, and annually thereafter; pediatric slit-lamp ophthalmologic examinations; sweat chloride testing and FEV1 spirometry.",
    variants: [
      { change: "c.1652G>A (p.Gly551Asp)", impact: "Channel Gating Defect (Class III)", risk: "Pathogenic / High Responsiveness to Ivacaftor" },
      { change: "c.1521_1523delCTT (p.Phe508del)", impact: "Folding & Trafficking Defect (Class II)", risk: "Pathogenic / Requires Corrector Combination Therapy" },
      { change: "c.3846G>A (p.Trp1282Ter)", impact: "Premature Stop Codon (Class I)", risk: "Pathogenic / Non-Functional for Monotherapy" }
    ],
    phenotypes: [
      { name: "Carrier of At Least One Gating Variant (e.g., G551D)", score: "Class III Gating", impact: "Channel reaches membrane but fails to open properly", risk: "High Clinical Response to Ivacaftor Monotherapy" },
      { name: "F508del Homozygote", score: "Class II Trafficking", impact: "Protein is degraded before reaching the apical membrane", risk: "Ivacaftor Monotherapy Not Recommended (Combination Needed)" },
      { name: "Bi-allelic Nonsense Variants (e.g., W1282X)", score: "Class I Null", impact: "No full-length CFTR protein is synthesized", risk: "Refractory to Current Small-Molecule Modulators" }
    ],
    qualitativeChart: {
      title: "Qualitative Ivacaftor Response Profile by CFTR Mutation Class",
      subtitle: "Based on CPIC guidelines for CFTR & Ivacaftor and functional mutation classes.",
      metric1Label: "Chloride Transport Restoration Potential (Ivacaftor Monotherapy)",
      metric2Label: "Need for Alternative / Combination Therapy",
      labels: ["G551D (Class III Gating)", "F508del Homozygote (Class II)", "W1282X Nonsense (Class I)"],
      text1: ["Optimal Monotherapy Response", "Minimal Monotherapy Response", "No Target Protein"],
      text2: ["Guideline-Directed Monotherapy", "Requires Corrector + Potentiator Combination", "Symptomatic / Standard Care"]
    },
    cpicRecs: [
      { phenotype: "At Least One G551D Allele (Class III Gating Variant)", action: "Ivacaftor Monotherapy (CPIC Strong)", details: "CPIC guidelines recommend ivacaftor in age-eligible patients carrying at least one copy of the G551D variant." },
      { phenotype: "F508del Homozygote (Without Gating Variant)", action: "Avoid Ivacaftor Monotherapy", details: "Ivacaftor monotherapy is ineffective in F508del homozygotes; use a corrector + potentiator combination regimen (e.g., elexacaftor/tezacaftor/ivacaftor)." },
      { phenotype: "Non-Functional Class I Variants", action: "Standard Non-Modulator Care", details: "Patients without modulator-responsive variants are managed with mucolytics, airway clearance therapy, and infection control." }
    ],
    references: [
      { supports: "Recommendations for ivacaftor therapy based on G551D and F508del genotypes." },
      { supports: "Molecular formula, MW, XLogP3, HBD/HBA, and SMILES." }
    ]
  },

  // 4. Thromboembolism / Warfarin — VKORC1 & CYP2C9
  "warfarin-sensitivity": {
    name: "Thromboembolism & Vitamin K Anticoagulation (Warfarin)",
    altName: "Warfarin Pharmacogenomic Sensitivity / Atrial Fibrillation & DVT",
    description: "Prevention and treatment of venous thromboembolism, pulmonary embolism, atrial fibrillation, or mechanical heart valves using the narrow-therapeutic-index vitamin K antagonist warfarin.",
    inheritance: "Polygenic Codominant (CYP2C9, VKORC1, CYP4F2)",
    geneRoles: ["Direct Drug Target (VKORC1)", "Drug Metabolism Gene (CYP2C9)"],
    variantClassificationNote: "VKORC1 (-1639G>A) governs pharmacodynamics (target expression), whereas CYP2C9 (*2, *3) governs pharmacokinetics (S-warfarin clearance).",
    normalGeneFunction: "VKORC1 regenerates reduced vitamin K required to activate clotting factors II, VII, IX, and X; CYP2C9 catalyzes the hepatic hydroxylation of S-warfarin.",
    pathophysiology: "S-warfarin is 3–5 times more potent as an anticoagulant than R-warfarin and is cleared by CYP2C9. The VKORC1 -1639G>A promoter variant decreases target enzyme expression, lowering warfarin dose requirements, while CYP2C9*2 and *3 reduce S-warfarin clearance, predisposing patients to supratherapeutic INR and bleeding.",
    drugClass: "Vitamin K Antagonist Anticoagulant",
    indication: "Prophylaxis and management of deep vein thrombosis (DVT), pulmonary embolism (PE), atrial fibrillation, and patients with mechanical heart valves.",
    moa: "Inhibits the vitamin K epoxide reductase complex subunit 1 (VKORC1), blocking gamma-glutamyl carboxylation of coagulation factors II, VII, IX, and X as well as proteins C and S.",
    pharmacologicalTarget: "Vitamin K Epoxide Reductase Complex Subunit 1 (VKORC1).",
    pkAdme: {
      absorption: "Near-complete oral bioavailability (~95–100%); peak plasma concentration within ~4 hours.",
      distribution: "Very high plasma albumin binding (~99%); small volume of distribution (~0.14 L/kg).",
      metabolism: "Racemic mixture: S-warfarin is metabolized predominantly by CYP2C9 (7-hydroxylation); R-warfarin is cleared by CYP1A2, CYP3A4, and CYP2C19.",
      excretion: "Inactive metabolites are excreted primarily via urine (~92%); mean effective half-life ~40 hours."
    },
    geneticInfluenceOnDrug: "Combined VKORC1 and CYP2C9 genotypes (along with CYP4F2/rs12777823 in specific ancestries) account for a large proportion of inter-patient variability in warfarin maintenance dose requirements.",
    adverseReactions: "Minor to major hemorrhage (hematuria, melena, intracranial hemorrhage) and warfarin-induced skin necrosis (rare, associated with protein C deficiency).",
    targetPathway: "Pharmacodynamics (VKORC1 -1639G>A lowers target enzyme abundance) + Pharmacokinetics (CYP2C9*2/*3 slows S-warfarin elimination).",
    interactions: "Amiodarone, fluconazole, metronidazole, and cotrimoxazole inhibit CYP2C9 and sharply elevate INR; rifampin and carbamazepine induce metabolism; fluctuations in dietary vitamin K alter INR stability.",
    monitoring: "Routine International Normalized Ratio (INR; typical target 2.0–3.0 or 2.5–3.5 for selected mechanical valves), clinical signs of bleeding, and hemoglobin/hematocrit.",
    variants: [
      { change: "c.-1639G>A (Promoter)", impact: "Decreased VKORC1 Expression", risk: "High Warfarin Sensitivity" },
      { change: "c.430C>T (p.Arg144Cys)", impact: "Decreased Enzyme Activity", risk: "Reduced S-Warfarin Clearance" },
      { change: "c.1075A>C (p.Ile359Leu)", impact: "Severely Reduced Enzyme Activity", risk: "High Risk of Supratherapeutic INR & Bleeding" }
    ],
    phenotypes: [
      { name: "Normal Sensitivity (VKORC1 GG / CYP2C9 *1/*1)", score: "Standard Requirement", impact: "Normal target expression and S-warfarin clearance", risk: "Standard Maintenance Dose Requirement" },
      { name: "Intermediate Sensitivity (GA or *1/*2)", score: "Lower Requirement", impact: "Moderate reduction in target expression or clearance", risk: "Requires Lower Initial Dose & INR Monitoring" },
      { name: "High Sensitivity (VKORC1 AA + CYP2C9 *3/*3)", score: "Extreme Sensitivity", impact: "Low target expression combined with markedly slow clearance", risk: "High Risk of Bleeding with Empiric Dosing" }
    ],
    qualitativeChart: {
      title: "Qualitative Profile of Clearance/Dose Requirement vs. Supratherapeutic INR Risk",
      subtitle: "Based on CPIC 2017 Warfarin guidelines (dosing algorithms must also account for age, weight, BSA, and drug interactions).",
      metric1Label: "Clearance Capacity / Dose Requirement",
      metric2Label: "Risk of INR Spike on Standard Dosing",
      labels: ["GG + *1/*1 (Normal)", "GA + *1/*2 (Moderate)", "AA + *1/*3 (High)", "AA + *3/*3 (Extreme)"],
      text1: ["Standard Dose Requirement", "Reduced Requirement", "Low Requirement", "Very Low Requirement"],
      text2: ["Baseline Risk", "Caution for INR Elevation", "High Risk of Over-Anticoagulation", "Very High Risk of Bleeding"]
    },
    cpicRecs: [
      { phenotype: "VKORC1 GG + CYP2C9 *1/*1", action: "Standard CPIC Dosing Algorithm", details: "CPIC guidelines recommend calculating dose using a validated pharmacogenomic algorithm (e.g., Gage/IWPC) when genotype results are available prior to day 5." },
      { phenotype: "VKORC1 GA or CYP2C9 *1/*2", action: "Algorithm-Based Initial Dose Reduction", details: "Apply CPIC dosing tables/algorithms integrating clinical and genetic factors to avoid early INR overshoots." },
      { phenotype: "VKORC1 AA + CYP2C9 *3/*3 (or *2/*3)", action: "Very Low Initial Dose / Consider DOAC", details: "Maintenance dose requirements are markedly reduced; consider an alternative anticoagulant (DOAC) when clinically appropriate (excluding mechanical heart valves)." }
    ],
    references: [
      { supports: "Combined influence of CYP2C9, VKORC1, and CYP4F2 on warfarin dosing." },
      { supports: "Physicochemical parameters and 2D structure of warfarin." }
    ]
  },

  // 5. Colorectal & GI Malignancy / 5-Fluorouracil — DPYD
  "fluorouracil-toxicity": {
    name: "Colorectal Cancer & Fluoropyrimidine Safety (5-FU)",
    altName: "Dihydropyrimidine Dehydrogenase (DPD) Deficiency / 5-FU & Capecitabine",
    description: "Fluoropyrimidine-based chemotherapy (5-fluorouracil or capecitabine) for colorectal, breast, and upper gastrointestinal cancers that relies on catabolic inactivation by the DPYD enzyme.",
    inheritance: "Autosomal Codominant (DPYD Activity Score)",
    geneRoles: ["Drug Metabolism Gene", "Drug Toxicity Susceptibility Marker"],
    variantClassificationNote: "DPYD variants cause deficiency of the catabolic enzyme DPD (not a cancer-causing gene), leading to systemic fluoropyrimidine accumulation.",
    normalGeneFunction: "DPYD encodes dihydropyrimidine dehydrogenase (DPD), the rate-limiting enzyme that inactivates >80% of a 5-fluorouracil dose in the liver to dihydrofluorouracil.",
    pathophysiology: "Reduced or absent DPD activity caused by loss-of-function or decreased-function variants (e.g., c.1905+1G>A [*2A], c.1679T>G [*13], c.2846A>T) impairs 5-FU catabolism. Consequently, a markedly larger fraction enters cytotoxic anabolic pathways, causing severe mucositis, hemorrhagic diarrhea, hand-foot syndrome, and potentially fatal neutropenia.",
    drugClass: "Pyrimidine Analog Antimetabolite (Fluoropyrimidine)",
    indication: "Colorectal, gastric, pancreatic, breast, and head and neck cancers.",
    moa: "Converted intracellularly to FdUMP, which forms a ternary complex with thymidylate synthase (TS) and folate to halt dTMP/DNA synthesis, and to FUTP/FdUTP, which disrupt RNA and DNA integrity.",
    pharmacologicalTarget: "Thymidylate Synthase Enzyme (Therapeutic Target) and DPD Enzyme (Primary Catabolic Pathway).",
    pkAdme: {
      absorption: "5-FU is administered intravenously (oral bioavailability is erratic); its oral prodrug is capecitabine.",
      distribution: "Widely distributed to tumor tissue, bone marrow, and gastrointestinal mucosa; crosses the blood-brain barrier.",
      metabolism: "Over 80% is catabolized in the liver by DPD to inactive 5-fluoro-5,6-dihydrouracil.",
      excretion: "Excreted predominantly as respiratory CO2 (~60–80%) and urinary metabolites; very short IV half-life (~10–20 minutes) with normal DPD activity."
    },
    geneticInfluenceOnDrug: "Reduced DPYD activity scores (1.0–1.5 or 0–0.5) substantially elevate systemic 5-FU exposure and the risk of grade 3–5 toxicity.",
    adverseReactions: "Severe myelosuppression (neutropenia, thrombocytopenia), ulcerative mucositis/stomatitis, severe diarrhea, palmar-plantar erythrodysesthesia, and cardiotoxicity.",
    targetPathway: "DPD Catabolic Pathway (>80% dose inactivation) vs. Cytotoxic Anabolic Pathway (FdUMP / FUTP).",
    interactions: "Brivudine and sorivudine form metabolites that irreversibly inhibit DPD (strictly contraindicated); leucovorin potentiates thymidylate synthase inhibition; warfarin co-administration may elevate INR.",
    monitoring: "Complete blood count (ANC, platelets) prior to each cycle, oral mucosal examination, diarrhea frequency/grade, and early cycle-1 toxicity surveillance (critical window for dose titration).",
    variants: [
      { change: "c.1905+1G>A (Splice site)", impact: "No Function (Activity Value 0)", risk: "Severe DPD Deficiency / Fatal Toxicity" },
      { change: "c.1679T>G (p.Ile560Ser)", impact: "No Function (Activity Value 0)", risk: "Severe DPD Deficiency" },
      { change: "c.2846A>T (p.Asp949Val)", impact: "Decreased Function (Activity Value 0.5)", risk: "Partial Deficiency / Increased Toxicity Risk" }
    ],
    phenotypes: [
      { name: "Normal Metabolizer (Activity Score 2.0)", score: "AS = 2.0", impact: "Normal hepatic DPD catabolism", risk: "Baseline Toxicity Risk on Standard Regimen" },
      { name: "Intermediate Metabolizer (AS 1.0 or 1.5)", score: "AS = 1.0–1.5", impact: "Significantly reduced 5-FU catabolism", risk: "High Risk of Neutropenia, Diarrhea & Mucositis" },
      { name: "Poor Metabolizer (AS 0 or 0.5)", score: "AS = 0–0.5", impact: "Near-absent or absent 5-FU catabolism", risk: "Risk of Life-Threatening / Fatal Toxicity" }
    ],
    qualitativeChart: {
      title: "Qualitative Profile of DPD Catabolic Capacity vs. 5-FU Toxicity Risk",
      subtitle: "Based on DPYD activity scores in the CPIC 2017 Update guideline.",
      metric1Label: "DPD Inactivation Catabolic Capacity",
      metric2Label: "Risk of Severe Toxicity at Standard Dose",
      labels: ["Normal (AS 2.0)", "Intermediate (AS 1.0–1.5)", "Poor (AS 0.5)", "Poor (AS 0)"],
      text1: ["Normal Catabolism", "Reduced Catabolism", "Very Low Catabolism", "Absent Catabolism"],
      text2: ["Baseline Risk", "High Toxicity Risk", "Severe Toxicity Risk", "Fatal Toxicity Risk"]
    },
    cpicRecs: [
      { phenotype: "Normal Metabolizer (AS 2.0)", action: "Standard Label-Recommended Dose", details: "Use standard starting dose per oncology protocol without DPYD-based adjustment." },
      { phenotype: "Intermediate Metabolizer (AS 1.0–1.5)", action: "Starting Dose Reduction (CPIC Strong/Moderate)", details: "CPIC guidelines recommend a 50% reduction in starting dose (for AS 1.0) followed by titration based on clinical tolerability." },
      { phenotype: "Poor Metabolizer (AS 0 or 0.5)", action: "Avoid Fluoropyrimidines (CPIC Strong)", details: "Avoid 5-FU, capecitabine, and tegafur. Select an alternative non-fluoropyrimidine chemotherapy regimen." }
    ],
    references: [
      { supports: "DPYD activity score framework and recommendations for 5-FU dose reduction or avoidance." },
      { supports: "Molecular formula, MW, XLogP3, HBD/HBA, and SMILES." }
    ]
  },

  // 6. HIV-1 / Abacavir — HLA-B*57:01
  "abacavir-hypersensitivity": {
    name: "HIV-1 Infection & Abacavir Safety Screening (HLA-B*57:01)",
    altName: "Abacavir Hypersensitivity Syndrome / Immunologic HSR",
    description: "Management of HIV-1 infection with the antiretroviral abacavir, requiring pre-treatment screening for the HLA-B*57:01 immune allele to prevent severe hypersensitivity reactions.",
    inheritance: "Codominant (MHC Class I HLA-B Locus)",
    geneRoles: ["Drug Hypersensitivity Marker", "Immune Antigen Presentation Gene"],
    variantClassificationNote: "HLA-B*57:01 is an MHC Class I immune allele (neither a drug-metabolizing enzyme nor a causative gene for HIV).",
    normalGeneFunction: "HLA-B encodes the heavy chain of MHC Class I molecules on the surface of nucleated cells that present intracellular peptides to CD8+ T-cell receptors.",
    pathophysiology: "Abacavir binds non-covalently and specifically within the peptide-binding groove (F-pocket) of the HLA-B*57:01 molecule, altering the repertoire of endogenous peptides presented ('altered peptide repertoire'). This triggers polyclonal CD8+ T-cell activation and a multisystem hypersensitivity reaction (fever, rash, GI/respiratory symptoms) that can be fatal, especially upon re-challenge.",
    drugClass: "Nucleoside Reverse Transcriptase Inhibitor (NRTI) Antiretroviral",
    indication: "Combination antiretroviral therapy for HIV-1 infection in adults and children following a negative HLA-B*57:01 screen.",
    moa: "Converted intracellularly to the active metabolite carbovir triphosphate (CBV-TP), which competes with endogenous dGTP to inhibit HIV-1 reverse transcriptase and terminate viral DNA chain elongation.",
    pharmacologicalTarget: "HIV-1 Reverse Transcriptase (Antiviral Target); HLA-B*57:01 (Off-Target Immunologic Mediator).",
    pkAdme: {
      absorption: "Rapidly absorbed orally with an absolute bioavailability of ~83%.",
      distribution: "Plasma protein binding ~50%; distributes well including into cerebrospinal fluid.",
      metabolism: "Metabolized predominantly by alcohol dehydrogenase (ADH) and uridine diphosphate glucuronosyltransferase (UGT), rather than cytochrome P450.",
      excretion: "Primarily excreted as metabolites in urine (~82%) and feces (~16%); half-life ~1.5 hours."
    },
    geneticInfluenceOnDrug: "HLA-B*57:01 carriers face a high risk of abacavir hypersensitivity syndrome; pre-therapy screening dramatically reduces the incidence of clinical HSR.",
    adverseReactions: "Abacavir hypersensitivity syndrome (fever, rash, malaise, nausea/vomiting, dyspnea), lactic acidosis, and hepatic steatosis (NRTI class effects).",
    targetPathway: "Specific binding of abacavir within the HLA-B*57:01 F-pocket activates cytotoxic T cells without requiring metabolic biotransformation.",
    interactions: "Ethanol (alcohol) competes for alcohol dehydrogenase, increasing abacavir AUC; minimal interactions with CYP450 substrates or inhibitors.",
    monitoring: "Mandatory HLA-B*57:01 genotyping prior to abacavir initiation; patient counseling on HSR symptoms; strictly prohibit re-challenge if HSR is suspected; monitor HIV RNA and CD4+ counts.",
    variants: [
      { allele: "HLA-B*57:01 (MHC Allele Typing)", change: "Multi-residue polymorphism of the F-pocket peptide-binding groove", impact: "Binds Abacavir & Alters Peptide Repertoire", risk: "Abacavir Contraindicated (High HSR Risk)" },
      { allele: "HCP5 Tag SNP (LD with HLA-B*57:01)", change: "c.335T>G (Tag marker in European populations)", impact: "Linkage Disequilibrium (LD) with HLA-B*57:01", risk: "Indirect Screening Marker (Population Variability)" }
    ],
    phenotypes: [
      { name: "HLA-B*57:01 Negative", score: "Non-Carrier", impact: "HLA-B molecule does not bind abacavir in the F-pocket", risk: "Low Risk of HLA-B*57:01-Specific HSR (Still Monitor Clinical Symptoms)" },
      { name: "HLA-B*57:01 Positive (Heterozygote/Homozygote)", score: "Positive Carrier", impact: "CD8+ T-cell activation driven by altered endogenous peptides", risk: "High Risk of Severe Multisystem Hypersensitivity" }
    ],
    qualitativeChart: {
      title: "Qualitative Profile of HLA-B*57:01 Status vs. Abacavir Safety",
      subtitle: "Based on CPIC 2014 Update guidelines (HLA-B*57:01 is an immunologic marker, not a metabolizing enzyme).",
      metric1Label: "Clinical Suitability for Abacavir Administration",
      metric2Label: "Risk of Hypersensitivity Reaction (HSR)",
      labels: ["HLA-B*57:01 Negative", "HLA-B*57:01 Positive"],
      text1: ["Appropriate with Monitoring", "Contraindicated (Use Alternative ARV)"],
      text2: ["Low Baseline Risk (Not Zero)", "Very High Risk of Severe HSR"]
    },
    cpicRecs: [
      { phenotype: "HLA-B*57:01 Negative", action: "Use Abacavir per Standard Dosing", details: "Abacavir may be initiated at standard doses; continue patient education and monitoring since a negative result does not eliminate all possible drug reactions." },
      { phenotype: "HLA-B*57:01 Positive", action: "Avoid Abacavir (CPIC Strong / FDA Boxed Warning)", details: "Absolute contraindication to abacavir. Select an alternative NRTI such as tenofovir alafenamide (TAF) or tenofovir disoproxil fumarate (TDF)." }
    ],
    references: [
      { supports: "Mandatory HLA-B*57:01 screening prior to abacavir therapy." },
      { supports: "Physicochemical parameters and 2D structure of abacavir." }
    ]
  },

  // 7. Hypercholesterolemia / Simvastatin — SLCO1B1
  "simvastatin-myopathy": {
    name: "Hyperlipidemia & Statin Myopathy Risk (SLCO1B1 — Simvastatin)",
    altName: "Statin-Associated Musculoskeletal Symptoms (SAMS) / OATP1B1 Deficiency",
    description: "LDL cholesterol-lowering therapy for dyslipidemia and cardiovascular disease prevention in which the hepatic uptake transporter SLCO1B1 governs systemic exposure to simvastatin acid.",
    inheritance: "Autosomal Codominant",
    geneRoles: ["Drug Transporter Gene", "Drug Toxicity Susceptibility Marker"],
    variantClassificationNote: "SLCO1B1 encodes the hepatic influx transporter OATP1B1 (not a CYP enzyme and not a causative gene for hypercholesterolemia).",
    normalGeneFunction: "SLCO1B1 encodes the organic anion transporting polypeptide OATP1B1 on the basolateral hepatocyte membrane, mediating hepatic uptake of endogenous compounds (bilirubin, bile acids) and statins from portal circulation.",
    pathophysiology: "The SLCO1B1 c.521T>C variant (present in the *5 and *15 alleles) reduces OATP1B1 transport activity into hepatocytes. As a result, hepatic clearance of simvastatin acid decreases and systemic plasma concentrations rise substantially, increasing skeletal muscle exposure and the risk of myopathy through rhabdomyolysis.",
    drugClass: "HMG-CoA Reductase Inhibitor (Statin)",
    indication: "Primary hypercholesterolemia, mixed dyslipidemia, and prevention of atherosclerotic cardiovascular events.",
    moa: "Simvastatin is a lactone prodrug hydrolyzed to its active beta-hydroxy acid form, which competitively inhibits hepatic HMG-CoA reductase, reducing cholesterol synthesis and upregulating hepatic LDL receptors.",
    pharmacologicalTarget: "Hepatic HMG-CoA Reductase Enzyme (Target); OATP1B1 Transporter (Determinant of Hepatic Uptake).",
    pkAdme: {
      absorption: "Approximately 85% absorbed, but undergoes extensive hepatic first-pass metabolism (systemic bioavailability <5%).",
      distribution: "Highly bound to plasma proteins (~95%).",
      metabolism: "Hydrolyzed by esterases to active simvastatin acid and oxidatively metabolized predominantly by CYP3A4.",
      excretion: "Primarily eliminated via feces/bile (~60%) and urine (~13%)."
    },
    geneticInfluenceOnDrug: "Decreased SLCO1B1 function elevates systemic simvastatin acid exposure, heightening the risk of statin-associated musculoskeletal symptoms (SAMS), particularly at 40–80 mg doses.",
    adverseReactions: "Myalgia, proximal muscle weakness, elevated creatine kinase (CK), myopathy, rhabdomyolysis (rare), and elevated hepatic transaminases.",
    targetPathway: "Hepatic uptake via OATP1B1 is essential both for accessing the HMG-CoA reductase target and for systemic clearance of simvastatin acid.",
    interactions: "Gemfibrozil, cyclosporine, and danazol inhibit OATP1B1/CYP3A4 (raising statin exposure); strong CYP3A4 inhibitors (clarithromycin, itraconazole, ritonavir) markedly increase myopathy risk.",
    monitoring: "Lipid profile (LDL-C), assessment of muscle pain or weakness at every visit, and creatine kinase (CK) and transaminase measurements if clinical symptoms or risk factors arise.",
    variants: [
      { change: "c.521T>C (p.Val174Ala)", impact: "Decreased OATP1B1 Transporter Function", risk: "Increased Risk of Statin Myopathy" },
      { change: "c.388A>G (p.Asn130Asp)", impact: "Normal Function (Without c.521T>C)", risk: "Normal Function" }
    ],
    phenotypes: [
      { name: "Normal Function (c.521 TT / *1/*1)", score: "Normal Function", impact: "Normal OATP1B1 hepatic uptake", risk: "Baseline Myopathy Risk" },
      { name: "Decreased Function (c.521 TC / *1/*5)", score: "Decreased Function", impact: "Reduced hepatic uptake; elevated plasma exposure", risk: "Increased Risk of Myopathy at Higher Doses" },
      { name: "Poor Function (c.521 CC / *5/*5)", score: "Poor Function", impact: "Markedly impaired OATP1B1 hepatic uptake", risk: "High Risk of Myopathy & Rhabdomyolysis" }
    ],
    qualitativeChart: {
      title: "Qualitative Profile of OATP1B1 Hepatic Uptake vs. Simvastatin Myopathy Risk",
      subtitle: "Based on CPIC 2022 guidelines for SLCO1B1, ABCG2, CYP2C9, and Statins.",
      metric1Label: "Hepatic Uptake Capacity via OATP1B1",
      metric2Label: "Muscle Exposure & Myopathy Risk",
      labels: ["Normal Function (c.521 TT)", "Decreased Function (c.521 TC)", "Poor Function (c.521 CC)"],
      text1: ["Normal Hepatic Uptake", "Decreased Hepatic Uptake", "Severely Reduced Hepatic Uptake"],
      text2: ["Baseline Risk", "Elevated Myopathy Risk", "High Myopathy Risk"]
    },
    cpicRecs: [
      { phenotype: "SLCO1B1 Normal Function", action: "Standard Starting Dose", details: "Initiate simvastatin at clinically appropriate standard doses (avoid 80 mg except under restricted FDA-labeled criteria)." },
      { phenotype: "SLCO1B1 Decreased Function", action: "Alternative Statin or Dose ≤ 20 mg", details: "CPIC recommends an alternative statin (e.g., rosuvastatin or pravastatin matched to target LDL intensity) or limiting simvastatin to ≤ 20 mg/day." },
      { phenotype: "SLCO1B1 Poor Function", action: "Select Alternative Statin (CPIC Strong)", details: "Avoid simvastatin due to high myopathy risk; select an alternative statin with lower OATP1B1 dependence (pravastatin, fluvastatin, or guideline-adjusted rosuvastatin)." }
    ],
    references: [
      { supports: "Association of SLCO1B1 c.521T>C with simvastatin myopathy and alternative statin selection." },
      { supports: "Physicochemical parameters and 2D structure of simvastatin." }
    ]
  },

  // 8. Epilepsy / Carbamazepine — HLA-B*15:02
  "epilepsy-carbamazepine": {
    name: "Epilepsy & Focal Seizures (Carbamazepine SJS/TEN Risk)",
    altName: "Focal-Onset Epilepsy & Trigeminal Neuralgia / HLA-B*15:02 Screening",
    description: "Focal epilepsy, generalized tonic-clonic seizures, and trigeminal neuralgia treated with carbamazepine, where the HLA-B*15:02 allele substantially elevates the risk of Stevens-Johnson syndrome (SJS) and TEN.",
    inheritance: "Codominant (MHC Class I HLA-B Locus)",
    geneRoles: ["Drug Hypersensitivity Marker", "Immune Antigen Presentation Gene"],
    variantClassificationNote: "HLA-B*15:02 is an MHC Class I immunologic marker (neither an epilepsy-causing gene nor a drug-metabolizing enzyme). HLA-A*31:01 is also associated with a broader SCAR spectrum.",
    normalGeneFunction: "HLA-B presents endogenous peptide fragments to CD8+ T cells as part of adaptive immune surveillance.",
    pathophysiology: "In individuals carrying HLA-B*15:02 (higher prevalence in Southeast Asian and East Asian populations), carbamazepine binds directly to the HLA-B*15:02 molecule and T-cell receptor (the p-i concept: pharmacological interaction with immune receptors), triggering clonal expansion of cytotoxic CD8+ T cells and granulysin release that drives massive keratinocyte apoptosis (SJS/TEN).",
    drugClass: "Anticonvulsant / Voltage-Gated Sodium Channel Stabilizer (Dibenzazepine)",
    indication: "Focal-onset epilepsy, primary generalized tonic-clonic seizures, and trigeminal neuralgia.",
    moa: "Blocks voltage-gated sodium (Na+) channels in their inactivated state, stabilizing hyperexcitable neuronal membranes and suppressing repetitive action potential firing.",
    pharmacologicalTarget: "Neuronal Voltage-Gated Sodium Channels (Nav) (Therapeutic Target); HLA-B*15:02 (Immune Mediator of SJS/TEN).",
    pkAdme: {
      absorption: "Slowly and somewhat erratically absorbed orally; peak concentrations achieved in 4–8 hours (immediate-release formulation).",
      distribution: "Plasma protein binding ~76%; crosses the blood-brain barrier.",
      metabolism: "Metabolized in the liver primarily by CYP3A4 to the active metabolite carbamazepine-10,11-epoxide; induces its own CYP3A4 metabolism (autoinduction).",
      excretion: "Excreted ~72% in urine and ~28% in feces as metabolites."
    },
    geneticInfluenceOnDrug: "HLA-B*15:02 carriers face a sharply elevated risk of carbamazepine-induced SJS/TEN; genetic screening is recommended before therapy initiation, particularly in at-risk populations.",
    adverseReactions: "SJS/TEN, maculopapular exanthema, dizziness, ataxia, diplopia, hyponatremia (SIADH), leukopenia, and hepatotoxicity.",
    targetPathway: "Direct immunologic interaction among carbamazepine, the HLA-B*15:02 molecule, and the CD8+ T-cell receptor.",
    interactions: "Carbamazepine is a potent inducer of CYP3A4, CYP2C9, and UGT, accelerating the clearance of oral contraceptives, warfarin, olaparib, and tacrolimus; CYP3A4 inhibitors (erythromycin, verapamil) elevate carbamazepine concentrations.",
    monitoring: "HLA-B*15:02 screening prior to initiation in carbamazepine-naive patients; vigilant monitoring for mucocutaneous reactions during the first 8–12 weeks, complete blood count, serum sodium, and liver function.",
    variants: [
      { allele: "HLA-B*15:02 (MHC Allele Typing)", change: "Specific sequence variant in the HLA-B peptide-binding groove", impact: "Facilitates Carbamazepine-Induced CD8+ T-Cell Activation", risk: "High Risk of SJS / TEN" },
      { allele: "HLA-A*31:01 (Additional Marker)", change: "HLA-A MHC Class I allele", impact: "Associated with SCAR/DRESS/MPE Spectrum", risk: "Increased Risk of Cutaneous Hypersensitivity" }
    ],
    phenotypes: [
      { name: "HLA-B*15:02 Negative (and HLA-A*31:01 Negative)", score: "Non-Carrier", impact: "Does not carry the HLA-B*15:02-specific SJS/TEN risk allele", risk: "Baseline Risk (Continue Rash Monitoring)" },
      { name: "HLA-B*15:02 Positive", score: "Positive Carrier", impact: "Immune presentation triggers keratinocyte cytotoxicity", risk: "High Risk of SJS/TEN — Avoid Carbamazepine" }
    ],
    qualitativeChart: {
      title: "Qualitative Profile of HLA-B*15:02 Status vs. Carbamazepine Safety",
      subtitle: "Based on CPIC 2017 Update guidelines (HLA-B*15:02 is an immunologic marker, not a metabolizing enzyme).",
      metric1Label: "Suitability for Carbamazepine Initiation",
      metric2Label: "HLA-B*15:02-Associated SJS/TEN Risk",
      labels: ["HLA-B*15:02 Negative", "HLA-B*15:02 Positive"],
      text1: ["Usable with Monitoring", "Avoid (Use Alternative Antiepileptic)"],
      text2: ["Baseline Risk (Not Zero)", "High Risk of SJS/TEN"]
    },
    cpicRecs: [
      { phenotype: "HLA-B*15:02 Negative (Carbamazepine-Naive)", action: "Use Standard Dosing", details: "Carbamazepine may be used per standard indications; a negative test substantially lowers SJS/TEN risk but does not eliminate all risk of cutaneous drug reactions." },
      { phenotype: "HLA-B*15:02 Positive (Carbamazepine-Naive)", action: "Do Not Use Carbamazepine (CPIC Strong)", details: "Avoid carbamazepine (and oxcarbazepine). Choose an anticonvulsant with a non-aromatic structure or lower HLA-B*15:02 risk, such as levetiracetam or valproic acid as clinically appropriate." }
    ],
    references: [
      { supports: "Recommendations for HLA-B*15:02 screening and avoidance of carbamazepine in positive carriers." },
      { supports: "Physicochemical parameters and 2D structure of carbamazepine." }
    ]
  },

  // 9. Gout / Allopurinol — HLA-B*58:01
  "gout-allopurinol": {
    name: "Gout & Hyperuricemia (Allopurinol SCAR Risk — HLA-B*58:01)",
    altName: "Chronic Gout & Urate-Lowering Therapy / Allopurinol SCAR",
    description: "Urate-lowering therapy for chronic gout or uric acid nephrolithiasis using allopurinol, where the HLA-B*58:01 allele is strongly associated with severe cutaneous adverse reactions (SCAR).",
    inheritance: "Codominant (MHC Class I HLA-B Locus)",
    geneRoles: ["Drug Hypersensitivity Marker", "Immune Antigen Presentation Gene"],
    variantClassificationNote: "HLA-B*58:01 is an MHC Class I antigen-presenting molecule — NOT a drug-metabolizing enzyme and NOT a causative gene for gout.",
    normalGeneFunction: "HLA-B encodes an MHC Class I protein that presents intracellular peptides to cytotoxic CD8+ T lymphocytes.",
    pathophysiology: "The active allopurinol metabolite oxypurinol binds within the peptide-binding groove of the HLA-B*58:01 molecule, triggering a specific CD8+ T-cell immune response that induces Severe Cutaneous Adverse Reactions (SCAR), including SJS, TEN, and DRESS/allopurinol hypersensitivity syndrome (AHS).",
    drugClass: "Xanthine Oxidase Inhibitor (Urate-Lowering Agent)",
    indication: "Urate-lowering therapy in chronic gout, prevention of uric acid nephropathy during chemotherapy, and recurrent uric acid/calcium oxalate nephrolithiasis.",
    moa: "Allopurinol and its primary metabolite oxypurinol competitively inhibit xanthine oxidase, reducing the oxidation of hypoxanthine to xanthine and xanthine to uric acid.",
    pharmacologicalTarget: "Xanthine Oxidase Enzyme (Therapeutic Target); HLA-B*58:01 (Immunologic Reaction Mediator).",
    pkAdme: {
      absorption: "Approximately 80–90% absorbed orally from the gastrointestinal tract.",
      distribution: "Uniformly distributed in total body water; negligible plasma protein binding.",
      metabolism: "Rapidly oxidized (~1–2 hour half-life) by xanthine oxidase and aldehyde oxidase to the active metabolite oxypurinol.",
      excretion: "Oxypurinol is slowly excreted renally (~15–24 hour half-life; prolonged in renal impairment)."
    },
    geneticInfluenceOnDrug: "Carriers of the HLA-B*58:01 allele are at markedly elevated risk of allopurinol-induced SJS/TEN and DRESS, particularly when accompanied by renal impairment that increases oxypurinol retention.",
    adverseReactions: "Mild skin rash to SCAR (SJS, TEN, DRESS/allopurinol hypersensitivity syndrome), elevated liver enzymes, and gastrointestinal disturbances.",
    targetPathway: "Oxypurinol-mediated CD8+ T-cell immune activation through direct interaction with the HLA-B*58:01 molecule.",
    interactions: "Inhibits the metabolism of azathioprine and 6-mercaptopurine via xanthine oxidase blockade (risk of severe pancytopenia unless thiopurine doses are drastically reduced); thiazide diuretics and renal dysfunction prolong oxypurinol retention.",
    monitoring: "Pre-therapy HLA-B*58:01 screening in at-risk groups or per clinical protocol; monitor serum uric acid, renal function (eGFR/creatinine), liver function, and counsel patients to discontinue immediately if rash or fever develops.",
    variants: [
      { allele: "HLA-B*58:01 (MHC Allele Typing)", change: "Specific sequence variant of the MHC Class I HLA-B molecule", impact: "Oxypurinol Binding & CD8+ T-Cell Activation", risk: "Allopurinol Contraindicated (High SCAR Risk)" }
    ],
    phenotypes: [
      { name: "HLA-B*58:01 Negative", score: "Non-Carrier", impact: "Does not carry the HLA-B*58:01 risk allele", risk: "Lower Risk (Negative Result Does Not Eliminate All SCAR Risk)" },
      { name: "HLA-B*58:01 Positive", score: "Positive Carrier", impact: "CD8+ T-cell immune response to the oxypurinol-HLA complex", risk: "High Risk of SJS/TEN and DRESS Syndrome" }
    ],
    qualitativeChart: {
      title: "Qualitative Profile of HLA-B*58:01 Status vs. Allopurinol Safety",
      subtitle: "Based on CPIC 2015 Update guidelines (a negative test does not eliminate all SCAR risk).",
      metric1Label: "Suitability for Allopurinol Initiation",
      metric2Label: "Immunologic SCAR Risk (SJS/TEN/DRESS)",
      labels: ["HLA-B*58:01 Negative", "HLA-B*58:01 Positive"],
      text1: ["Consider with Dose Titration", "Contraindicated (Use Alternative)"],
      text2: ["Baseline Risk (Not Zero; Monitor for Rash)", "High Risk of Severe SCAR"]
    },
    cpicRecs: [
      { phenotype: "HLA-B*58:01 Negative", action: "Allopurinol May Be Used", details: "Initiate at a low titrated starting dose (especially if eGFR is reduced) and monitor for skin rash, as a negative test does not abolish all SCAR risk." },
      { phenotype: "HLA-B*58:01 Positive", action: "Allopurinol Contraindicated (CPIC Strong)", details: "Do not use allopurinol. Select an alternative urate-lowering therapy as clinically appropriate, such as febuxostat or a uricosuric agent (probenecid)." }
    ],
    references: [
      { supports: "Contraindication of allopurinol in HLA-B*58:01 carriers and the role of clinical monitoring." },
      { supports: "Physicochemical parameters and 2D structure of allopurinol." }
    ]
  },

  // 10. Major Depressive Disorder / Escitalopram — CYP2C19
  "depression-escitalopram": {
    name: "Major Depressive Disorder & Anxiety (CYP2C19 — Escitalopram)",
    altName: "Major Depressive Disorder (MDD) & SSRI Therapy",
    description: "Major depressive disorder and generalized anxiety disorder managed with the selective serotonin reuptake inhibitor (SSRI) escitalopram.",
    inheritance: "Autosomal Codominant",
    geneRoles: ["Drug Metabolism Gene", "Drug Response Biomarker"],
    variantClassificationNote: "CYP2C19 governs the metabolic clearance of escitalopram (not a causative gene for depression).",
    normalGeneFunction: "CYP2C19 encodes a hepatic enzyme that metabolizes escitalopram into demethylated metabolites with substantially weaker pharmacological activity.",
    pathophysiology: "Escitalopram is predominantly cleared by CYP2C19 (with minor contributions from CYP2D6 and CYP3A4). In CYP2C19 Poor Metabolizers, reduced clearance elevates plasma levels and increases adverse effect risks (including dose-dependent QTc prolongation). Conversely, in Ultrarapid Metabolizers, accelerated clearance lowers plasma exposure and may compromise antidepressant efficacy.",
    drugClass: "SSRI Antidepressant (Selective Serotonin Reuptake Inhibitor)",
    indication: "Major depressive disorder (MDD) and generalized anxiety disorder (GAD).",
    moa: "The S-enantiomer of citalopram that selectively inhibits the neuronal serotonin transporter (SERT / SLC6A4) at the synaptic cleft, increasing extracellular serotonin availability.",
    pharmacologicalTarget: "Serotonin Transporter (SERT / SLC6A4) as therapeutic target; CYP2C19 as primary clearance enzyme.",
    pkAdme: {
      absorption: "Nearly complete oral absorption (~80%) independent of food; peak plasma concentration in ~5 hours.",
      distribution: "Plasma protein binding ~56%; large volume of distribution (~12–26 L/kg).",
      metabolism: "Hepatic N-demethylation primarily by CYP2C19, followed by CYP3A4 and CYP2D6, forming S-DCT and S-DDCT.",
      excretion: "Excreted in urine as parent drug (~8%) and metabolites; half-life ~27–32 hours in normal metabolizers."
    },
    geneticInfluenceOnDrug: "CYP2C19 Ultrarapid Metabolizers tend to have lower escitalopram exposure, whereas Poor Metabolizers experience higher systemic exposure.",
    adverseReactions: "Nausea, insomnia or somnolence, sexual dysfunction, hyponatremia (SIADH), serotonin syndrome (with concomitant serotonergics), and QTc interval prolongation at high exposure.",
    targetPathway: "Hepatic clearance by CYP2C19 controls plasma escitalopram concentrations reaching SERT in the central nervous system.",
    interactions: "Contraindicated with MAO inhibitors (risk of serotonin syndrome); CYP2C19 inhibitors (omeprazole, fluconazole) increase escitalopram concentrations; exercise caution with other QTc-prolonging drugs.",
    monitoring: "Assess depressive/anxiety symptoms (e.g., PHQ-9 scale) and suicidality especially early in therapy, GI/CNS adverse effects, serum sodium in older adults, and ECG (QTc) if arrhythmia risk factors are present.",
    variants: [
      { change: "c.681G>A (Splicing defect)", impact: "No Function", risk: "Increased Escitalopram Exposure (PM if Bi-allelic)" },
      { change: "c.636G>A (p.Trp212Ter)", impact: "No Function", risk: "Increased Escitalopram Exposure" },
      { change: "c.-806C>T (Promoter)", impact: "Increased Function", risk: "Rapid Clearance / Suboptimal Exposure (UM)" }
    ],
    phenotypes: [
      { name: "Normal Metabolizer (*1/*1)", score: "Normal Function", impact: "Escitalopram clearance within standard range", risk: "Standard Efficacy & Tolerability Profile" },
      { name: "Ultrarapid Metabolizer (*17/*17)", score: "Increased Function", impact: "Accelerated elimination leading to lower plasma levels", risk: "Risk of Therapeutic Failure" },
      { name: "Poor Metabolizer (*2/*2, *2/*3)", score: "No Function", impact: "Slow clearance and plasma exposure accumulation", risk: "Increased Risk of Adverse Effects & QTc Prolongation" }
    ],
    qualitativeChart: {
      title: "Qualitative Profile of Escitalopram Exposure by CYP2C19 Phenotype",
      subtitle: "Based on CPIC 2023 SSRI Update guidelines.",
      metric1Label: "Escitalopram Plasma Exposure",
      metric2Label: "Clinical Risk (Treatment Failure / QTc Adverse Effects)",
      labels: ["*17/*17 (Ultrarapid)", "*1/*1 (Normal)", "*1/*2 (Intermediate)", "*2/*2 (Poor)"],
      text1: ["Decreased Exposure", "Normal Exposure", "Slightly Increased Exposure", "Markedly Increased Exposure"],
      text2: ["Risk of Inadequate Response", "Baseline Risk", "Monitor Tolerability", "Risk of Adverse Effects / QTc Prolongation"]
    },
    cpicRecs: [
      { phenotype: "Normal / Intermediate Metabolizer", action: "Standard Starting Dose", details: "Initiate standard label-recommended dose and titrate clinically based on response and tolerability." },
      { phenotype: "Ultrarapid Metabolizer (*17/*17)", action: "Consider Non-CYP2C19 SSRI", details: "CPIC recommends considering an alternative antidepressant not predominantly metabolized by CYP2C19, or cautious titration if escitalopram is retained." },
      { phenotype: "Poor Metabolizer (*2/*2, *2/*3)", action: "Alternative or Reduce Maximum Dose", details: "Consider a non-CYP2C19 antidepressant or reduce the starting dose by 50% (observing maximum dose limits related to QTc prolongation)." }
    ],
    references: [
      { supports: "CYP2C19 interpretation and escitalopram therapy recommendations in depression." },
      { supports: "Physicochemical parameters and 2D structure of escitalopram." }
    ]
  },

  // 11. GERD / Omeprazole — CYP2C19
  "gerd-omeprazole": {
    name: "Gastroesophageal Reflux Disease (GERD — CYP2C19 / Omeprazole)",
    altName: "Gastroesophageal Reflux Disease, Peptic Ulcer & H. pylori Eradication",
    description: "Chronic gastric acid reflux (GERD), erosive esophagitis, and Helicobacter pylori eradication therapy using the proton pump inhibitor (PPI) omeprazole, which is metabolized by CYP2C19.",
    inheritance: "Autosomal Codominant",
    geneRoles: ["Drug Metabolism Gene", "Drug Response Biomarker"],
    variantClassificationNote: "CYP2C19 regulates the clearance of omeprazole (not a causative gene for GERD).",
    normalGeneFunction: "CYP2C19 catalyzes the hepatic 5-hydroxylation of omeprazole into inactive metabolites prior to elimination.",
    pathophysiology: "Approximately 80% of omeprazole clearance depends on CYP2C19. In CYP2C19 Normal, Rapid, or Ultrarapid Metabolizers, rapid clearance can lower PPI exposure, yielding suboptimal acid suppression in severe disease or H. pylori eradication. Conversely, in Poor Metabolizers, omeprazole exposure rises markedly, providing potent acid suppression while warranting evaluation of long-term adverse effect risks.",
    drugClass: "Proton Pump Inhibitor (PPI — Substituted Benzimidazole)",
    indication: "GERD, erosive esophagitis, duodenal/gastric ulcers, Zollinger-Ellison syndrome, and combination regimens for H. pylori eradication.",
    moa: "A weak-base prodrug that accumulates in the acidic secretory canaliculi of gastric parietal cells, converts to an active sulfenamide, and forms a covalent disulfide bond with H+/K+-ATPase (the proton pump) to halt acid secretion.",
    pharmacologicalTarget: "Gastric Parietal Cell H+/K+-ATPase Enzyme (Target); CYP2C19 (Primary Inactivation Enzyme).",
    pkAdme: {
      absorption: "Absorbed in the small intestine (enteric-coated formulation due to acid lability); bioavailability increases from ~30–40% to ~60% with repeated dosing.",
      distribution: "Plasma protein binding ~95%.",
      metabolism: "Extensively metabolized in the liver by CYP2C19 (forming hydroxyomeprazole) and CYP3A4 (forming omeprazole sulfone).",
      excretion: "Approximately 77% excreted in urine as metabolites and the remainder via bile/feces."
    },
    geneticInfluenceOnDrug: "CYP2C19 Rapid/Ultrarapid Metabolizers risk acid-suppression or H. pylori treatment failure on standard doses; Poor/Intermediate Metabolizers exhibit higher systemic exposure and prolonged acid suppression.",
    adverseReactions: "Headache, abdominal pain, diarrhea; chronic long-term use is associated with hypomagnesemia, vitamin B12 deficiency, C. difficile infection, or fracture risk.",
    targetPathway: "Hepatic CYP2C19 clearance dictates omeprazole AUC, which correlates closely with the degree of intragastric pH elevation.",
    interactions: "Omeprazole moderately to strongly inhibits CYP2C19 — reducing clopidogrel bioactivation and raising levels of diazepam, phenytoin, and cilostazol; elevated gastric pH reduces absorption of acid-dependent drugs (e.g., ketoconazole, atazanavir).",
    monitoring: "Assess resolution of reflux/epigastric symptoms or confirm H. pylori eradication; during chronic therapy (>1 year), periodically re-evaluate ongoing indication, serum magnesium, and vitamin B12.",
    variants: [
      { change: "c.-806C>T (Promoter)", impact: "Increased Transcription & Activity", risk: "Rapid Clearance / Risk of Acid Suppression Failure" },
      { change: "c.681G>A (Splicing defect)", impact: "No Function", risk: "Increased PPI Exposure in PMs" }
    ],
    phenotypes: [
      { name: "Ultrarapid Metabolizer (*17/*17)", score: "Increased Function", impact: "Very rapid omeprazole clearance", risk: "Subtherapeutic Risk in Severe GERD / H. pylori" },
      { name: "Normal Metabolizer (*1/*1)", score: "Normal Function", impact: "Standard clearance (remain alert for underdosing in severe disease)", risk: "Standard Response / Consider Dose Evaluation" },
      { name: "Intermediate / Poor Metabolizer (*1/*2, *2/*2)", score: "Decreased/No Function", impact: "Elevated systemic omeprazole exposure", risk: "Potent Acid Suppression — Evaluate Maintenance Dose Reduction" }
    ],
    qualitativeChart: {
      title: "Qualitative Profile of Omeprazole Exposure vs. Clinical Risk (CPIC PPI 2020)",
      subtitle: "Based on CPIC 2020 guidelines for CYP2C19 and Proton Pump Inhibitors.",
      metric1Label: "Omeprazole Plasma Exposure",
      metric2Label: "Clinical Risk (Treatment Failure in UM / Chronic Overexposure in PM)",
      labels: ["*17/*17 (Ultrarapid)", "*1/*1 (Normal)", "*1/*2 (Intermediate)", "*2/*2 (Poor)"],
      text1: ["Low Exposure (Rapid Clearance)", "Standard Exposure", "Increased Exposure", "High Exposure"],
      text2: ["Risk of Acid Suppression Failure", "Monitor Clinical Response", "Good Response (Consider Chronic Dose Reduction)", "Potent Suppression (Reduce Maintenance Dose by 50%)"]
    },
    cpicRecs: [
      { phenotype: "CYP2C19 Ultrarapid / Normal Metabolizer", action: "Standard Starting Dose; Consider Escalation if Failing", details: "In Ultrarapid Metabolizers, CPIC recommends increasing the daily dose (e.g., twice daily) or considering a PPI less dependent on CYP2C19 (rabeprazole) if response is inadequate." },
      { phenotype: "CYP2C19 Intermediate / Poor Metabolizer", action: "Start Standard, Reduce by 50% for Chronic Therapy", details: "For chronic maintenance therapy (>12 weeks) once efficacy is achieved, CPIC suggests considering a 50% reduction in daily dose to minimize excess exposure." }
    ],
    references: [
      { supports: "Relationship between CYP2C19 genotype and omeprazole efficacy and dose adjustments." },
      { supports: "Physicochemical parameters and 2D structure of omeprazole." }
    ]
  },

  // 12. ER+ Breast Cancer / Tamoxifen — CYP2D6
  "breast-cancer-tamoxifen": {
    name: "Estrogen Receptor-Positive Breast Cancer (CYP2D6 — Tamoxifen)",
    altName: "Estrogen Receptor-Positive (ER+) Breast Cancer & Endoxifen Bioactivation",
    description: "Adjuvant or palliative endocrine therapy for ER-positive breast cancer using tamoxifen, which requires bioactivation by the CYP2D6 enzyme into its active metabolite endoxifen.",
    inheritance: "Autosomal Codominant (with Copy Number Variation / CNV)",
    geneRoles: ["Drug Metabolism Gene", "Drug Response Biomarker"],
    variantClassificationNote: "CYP2D6 is the prodrug-bioactivating enzyme for tamoxifen (not a causative gene for breast cancer).",
    normalGeneFunction: "CYP2D6 encodes a hepatic cytochrome P450 enzyme serving as the key pathway for forming the active metabolite endoxifen (4-hydroxy-N-desmethyltamoxifen).",
    pathophysiology: "Tamoxifen has low affinity for the estrogen receptor (ER) and acts as a prodrug. CYP2D6 catalyzes the conversion of tamoxifen and N-desmethyltamoxifen to endoxifen, which exhibits ~100-fold higher ER-binding affinity. CYP2D6 Poor Metabolizers generate markedly lower plasma endoxifen levels and face an elevated risk of diminished endocrine therapy efficacy.",
    drugClass: "Selective Estrogen Receptor Modulator (SERM)",
    indication: "Adjuvant and metastatic treatment of ER-positive breast cancer in premenopausal and postmenopausal patients.",
    moa: "The active metabolites endoxifen and 4-hydroxytamoxifen compete with estradiol for binding to estrogen receptors in breast tissue, inhibiting estrogen-mediated transcription of proliferation genes.",
    pharmacologicalTarget: "Estrogen Receptors Alpha/Beta (ERα/ERβ) in Breast Tissue; CYP2D6 as Bioactivating Enzyme.",
    pkAdme: {
      absorption: "Well absorbed orally; tamoxifen reaches steady state in ~4 weeks and metabolites in ~4–8 weeks.",
      distribution: "Very high plasma protein binding (>99%); large volume of distribution.",
      metabolism: "Hepatically metabolized by CYP3A4/5 to N-desmethyltamoxifen and predominantly by CYP2D6 to endoxifen and 4-hydroxytamoxifen; eliminated via glucuronidation/sulfation.",
      excretion: "Primarily via bile and feces (~65%); minimal urinary excretion."
    },
    geneticInfluenceOnDrug: "CYP2D6 Poor Metabolizers and Intermediate Metabolizers achieve lower endoxifen concentrations compared with Normal Metabolizers.",
    adverseReactions: "Hot flashes, night sweats, vaginal discharge, venous thromboembolism risk (DVT/PE), endometrial hyperplasia/cancer (partial agonist effect in uterus), and rare visual disturbances.",
    targetPathway: "CYP2D6 catalyzes 4-hydroxylation along the N-desmethyltamoxifen → endoxifen pathway.",
    interactions: "Strong CYP2D6 inhibitors (paroxetine, fluoxetine, bupropion, quinidine) cause profound phenoconversion and sharply reduce endoxifen levels — avoid concomitant use; prefer antidepressants with minimal CYP2D6 inhibition (venlafaxine, citalopram/escitalopram when appropriate).",
    monitoring: "Long-term therapy adherence (5–10 years), gynecologic symptom surveillance (abnormal vaginal bleeding), signs of venous thromboembolism, ophthalmologic exam if visual symptoms occur, and avoidance of concomitant CYP2D6 inhibitors.",
    variants: [
      { change: "c.506-1G>A (Splicing defect)", impact: "No Function", risk: "Drastically Reduced Endoxifen Formation" },
      { change: "c.100C>T (p.Pro34Ser)", impact: "Decreased Function", risk: "Reduced Endoxifen Formation (Common in Asian Populations)" },
      { change: "c.985+39G>A", impact: "Decreased Function (Partial splicing)", risk: "Reduced Enzyme Activity" }
    ],
    phenotypes: [
      { name: "Normal / Ultrarapid Metabolizer (AS ≥ 1.5)", score: "AS ≥ 1.5", impact: "Optimal bioactivation to endoxifen", risk: "Standard Endocrine Response (Avoid CYP2D6 Inhibitors)" },
      { name: "Intermediate Metabolizer (AS 0.5–1.0)", score: "AS 0.5–1.0", impact: "Moderately reduced endoxifen concentrations", risk: "Consider Aromatase Inhibitor or Dose Evaluation" },
      { name: "Poor Metabolizer (AS = 0)", score: "AS = 0", impact: "Severely reduced endoxifen formation", risk: "Risk of Reduced Efficacy — Alternative Therapy Recommended" }
    ],
    qualitativeChart: {
      title: "Qualitative Profile of Endoxifen Bioactivation by CYP2D6 Phenotype",
      subtitle: "Based on CPIC 2018 guidelines for CYP2D6 and Tamoxifen.",
      metric1Label: "Active Metabolite Endoxifen Formation",
      metric2Label: "Concern for Reduced Endocrine Efficacy",
      labels: ["Normal/UM (AS ≥ 1.5)", "Intermediate (AS 0.5–1.0)", "Poor (AS = 0)"],
      text1: ["Normal Endoxifen Bioactivation", "Moderately Reduced Bioactivation", "Severely Reduced Bioactivation"],
      text2: ["Baseline Risk", "Consider Aromatase Inhibitor", "Strong Recommendation for Alternative Therapy"]
    },
    cpicRecs: [
      { phenotype: "Normal / Ultrarapid Metabolizer", action: "Standard-Dose Tamoxifen (20 mg/day)", details: "Use standard tamoxifen 20 mg/day; avoid co-administration of strong/moderate CYP2D6 inhibitors." },
      { phenotype: "Intermediate Metabolizer (AS 0.5–1.0)", action: "Consider Aromatase Inhibitor", details: "Consider an aromatase inhibitor (in postmenopausal patients, or with ovarian suppression in premenopausal patients) or a higher tamoxifen dose if AIs are contraindicated." },
      { phenotype: "Poor Metabolizer (AS = 0)", action: "Alternative Endocrine Therapy (CPIC Strong)", details: "CPIC recommends switching to an aromatase inhibitor (anastrozole, letrozole, or exemestane, paired with ovarian function suppression in premenopausal patients)." }
    ],
    references: [
      { supports: "CYP2D6-mediated conversion of tamoxifen to endoxifen and endocrine therapy recommendations." },
      { supports: "Physicochemical parameters and 2D structure of tamoxifen." }
    ]
  },

  // 13. Pain Management / Codeine — CYP2D6
  "pain-codeine": {
    name: "Acute & Postoperative Pain Management (CYP2D6 — Codeine)",
    altName: "Acute / Postoperative Pain & Opioid Prodrug Morphine Bioactivation",
    description: "Management of moderate-to-severe acute pain using the opioid prodrug analgesic codeine, whose efficacy and toxicity depend directly on CYP2D6 bioactivation to morphine.",
    inheritance: "Autosomal Codominant (including CYP2D6 Gene Duplication)",
    geneRoles: ["Drug Metabolism Gene", "Drug Response Biomarker"],
    variantClassificationNote: "CYP2D6 regulates the bioactivation of the prodrug codeine to morphine (not a pain-causing gene).",
    normalGeneFunction: "CYP2D6 catalyzes hepatic O-demethylation of codeine into morphine, which exhibits high affinity for mu-opioid receptors.",
    pathophysiology: "Codeine has very weak affinity for mu-opioid receptors and must be bioactivated to morphine via CYP2D6 (~5–10% of the dose in normal metabolizers). In Poor Metabolizers, insufficient morphine is formed, causing analgesic failure. Conversely, in Ultrarapid Metabolizers (functional CYP2D6 gene duplication), excessive conversion to morphine causes severe sedation and potentially fatal respiratory depression (particularly in children post-tonsillectomy and breastfed infants).",
    drugClass: "Weak Opioid Analgesic (Mu-Opioid Receptor Agonist Prodrug)",
    indication: "Mild-to-moderate acute or chronic pain (when non-opioid analgesics are inadequate) and antitussive use; FDA-contraindicated in children <12 years and post-tonsillectomy/adenoidectomy in patients <18 years.",
    moa: "The active metabolite morphine binds central mu-opioid receptors (MOR), inhibiting adenylyl cyclase, opening potassium channels, closing presynaptic calcium channels, and suppressing ascending nociceptive transmission.",
    pharmacologicalTarget: "Mu-Opioid Receptor (OPRM1) via Active Metabolite Morphine; CYP2D6 as Prodrug Activating Enzyme.",
    pkAdme: {
      absorption: "Well absorbed orally (~90%); peak plasma concentration within ~1 hour.",
      distribution: "Low plasma protein binding (~7–25%); crosses the blood-brain barrier, placenta, and into breast milk.",
      metabolism: "Approximately 70–80% undergoes glucuronidation via UGT2B7 (codeine-6-glucuronide), ~10% N-demethylation via CYP3A4 (inactive norcodeine), and ~5–10% O-demethylation via CYP2D6 to active morphine.",
      excretion: "Excreted in urine (~90%) predominantly as glucuronide conjugates and metabolites; half-life ~2.5–3 hours."
    },
    geneticInfluenceOnDrug: "Poor Metabolizers fail to achieve analgesia; Ultrarapid Metabolizers experience surging morphine levels with a risk of opioid toxicity and fatal respiratory depression.",
    adverseReactions: "Constipation, nausea, vomiting, dizziness, somnolence, dependence, and severe risks of respiratory depression, coma, and respiratory arrest in Ultrarapid Metabolizers.",
    targetPathway: "CYP2D6-mediated O-demethylation produces active morphine (~200-fold higher affinity for mu-opioid receptors than parent codeine).",
    interactions: "Strong CYP2D6 inhibitors (fluoxetine, paroxetine, bupropion) block activation to morphine (phenoconversion to poor metabolizer); other CNS depressants (benzodiazepines, alcohol) additively increase respiratory depression risk.",
    monitoring: "Pain intensity scales, respiratory rate and depth, level of consciousness/sedation (early post-dosing), and assessment of pediatric and lactation contraindications.",
    variants: [
      { change: "c.506-1G>A (Splicing defect)", impact: "No Function", risk: "Analgesic Failure (PM)" },
      { change: "c.454delT (Frameshift)", impact: "No Function", risk: "Analgesic Failure (PM)" },
      { allele: "CYP2D6*1xN / *2xN (Gene Duplication)", change: "Duplication / Multiplication of functional gene copies", impact: "Increased Enzyme Activity (Ultrarapid)", risk: "High Risk of Morphine Toxicity & Respiratory Depression" }
    ],
    phenotypes: [
      { name: "Normal Metabolizer (AS 1.25–2.25)", score: "AS 1.25–2.25", impact: "Normal conversion of codeine to morphine", risk: "Standard Analgesic Effect & Risk Profile" },
      { name: "Intermediate Metabolizer (AS 0.25–1.0)", score: "AS 0.25–1.0", impact: "Reduced morphine formation", risk: "Potential Reduction in Analgesic Efficacy" },
      { name: "Poor Metabolizer (AS = 0)", score: "AS = 0", impact: "Virtually no active morphine formed", risk: "Analgesic Failure — Avoid Codeine" },
      { name: "Ultrarapid Metabolizer (AS > 2.25)", score: "AS > 2.25", impact: "Excessive conversion to morphine", risk: "High Risk of Fatal Respiratory Depression — CONTRAINDICATED" }
    ],
    qualitativeChart: {
      title: "Qualitative Profile of Morphine Conversion vs. Clinical Risk (CPIC Opioids 2021)",
      subtitle: "Based on CPIC 2021 guidelines for CYP2D6 and Opioids (therapeutic failure in PM; toxicity in UM).",
      metric1Label: "Active Morphine Metabolite Formation",
      metric2Label: "Clinical Concern (Analgesic Failure / Respiratory Depression)",
      labels: ["*4/*4 (Poor)", "*1/*4 (Intermediate)", "*1/*1 (Normal)", "*1/*1xN (Ultrarapid)"],
      text1: ["No Active Morphine", "Reduced Morphine Conversion", "Normal Morphine Conversion", "Excessive Morphine Conversion"],
      text2: ["Analgesic Therapy Failure", "Potentially Diminished Response", "Monitored Baseline Risk", "Fatal Respiratory Depression Risk"]
    },
    cpicRecs: [
      { phenotype: "Normal Metabolizer", action: "Use Label-Recommended Dosing", details: "Use codeine at the lowest effective label-recommended dose with routine monitoring; observe FDA pediatric age restrictions." },
      { phenotype: "Poor Metabolizer", action: "Avoid Codeine (CPIC Strong)", details: "Avoid codeine due to lack of analgesic efficacy. Select a non-opioid analgesic or a non-CYP2D6 opioid (e.g., morphine, hydromorphone) rather than tramadol." },
      { phenotype: "Ultrarapid Metabolizer", action: "Avoid Codeine (CPIC Strong)", details: "Contraindication to codeine (and tramadol) due to fatal respiratory depression risk. Use non-opioid analgesics or opioids not requiring CYP2D6 activation." }
    ],
    references: [
      { supports: "Contraindication of codeine in CYP2D6 Poor and Ultrarapid Metabolizers." },
      { supports: "Physicochemical parameters and 2D structure of codeine." }
    ]
  },

  // 14. ADHD / Atomoxetine — CYP2D6
  "adhd-atomoxetine": {
    name: "Attention-Deficit/Hyperactivity Disorder (ADHD — CYP2D6 / Atomoxetine)",
    altName: "Non-Stimulant ADHD Therapy & Atomoxetine Clearance",
    description: "Attention-deficit/hyperactivity disorder (ADHD) in children and adults treated with the selective norepinephrine reuptake inhibitor atomoxetine.",
    inheritance: "Autosomal Codominant",
    geneRoles: ["Drug Metabolism Gene", "Drug Response Biomarker"],
    variantClassificationNote: "CYP2D6 metabolizes atomoxetine (not a causative gene for ADHD).",
    normalGeneFunction: "CYP2D6 encodes a hepatic enzyme that catalyzes aromatic 4-hydroxylation of atomoxetine to 4-hydroxyatomoxetine, which is subsequently rapidly conjugated.",
    pathophysiology: "In CYP2D6 Poor Metabolizers, the elimination half-life of atomoxetine is prolonged from ~5 hours to ~21–24 hours and AUC increases approximately 10-fold. This elevated systemic exposure increases the incidence of adverse effects (decreased appetite, insomnia, elevated heart rate/blood pressure), whereas patients with rapid or normal CYP2D6 activity may require targeted titration if clinical response is insufficient.",
    drugClass: "Selective Norepinephrine Reuptake Inhibitor (Non-Stimulant ADHD SNRI)",
    indication: "Treatment of ADHD in children aged ≥6 years, adolescents, and adults.",
    moa: "Selectively inhibits the presynaptic norepinephrine transporter (NET / SLC6A2), increasing extracellular norepinephrine and dopamine levels in the prefrontal cortex to improve attention and impulse control.",
    pharmacologicalTarget: "Norepinephrine Transporter (NET / SLC6A2); CYP2D6 as Primary Clearance Enzyme.",
    pkAdme: {
      absorption: "Rapidly absorbed orally; bioavailability ~63% in extensive metabolizers up to ~94% in poor metabolizers.",
      distribution: "Very high plasma albumin binding (~98%).",
      metabolism: "Primarily metabolized by CYP2D6 to 4-hydroxyatomoxetine (equipotent but rapidly glucuronidated); minor pathway via CYP2C19.",
      excretion: "Excreted >80% in urine as 4-hydroxyatomoxetine-O-glucuronide and ~17% in feces."
    },
    geneticInfluenceOnDrug: "CYP2D6 Poor Metabolizers experience markedly higher plasma atomoxetine exposure, requiring conservative initial dosing and slower titration or close adverse-effect/exposure monitoring.",
    adverseReactions: "Decreased appetite, nausea, dry mouth, insomnia, headache, tachycardia, blood pressure elevation, and vigilance for suicidal ideation or rare hepatotoxicity.",
    targetPathway: "Hepatic inactivation and clearance of atomoxetine by CYP2D6 govern plasma levels in the prefrontal cortex and peripheral circulation.",
    interactions: "Strong CYP2D6 inhibitors (fluoxetine, paroxetine, quinidine) mimic Poor Metabolizer status and elevate atomoxetine exposure; contraindicated with MAO inhibitors; use caution with beta-2 agonists or sympathomimetics.",
    monitoring: "Monitor pulse, blood pressure, weight/growth trajectories in children, ADHD symptom response, sleep quality, and appetite during titration.",
    variants: [
      { change: "c.506-1G>A", impact: "No Function", risk: "Sharply Elevated Atomoxetine Exposure in PMs" },
      { change: "c.100C>T (p.Pro34Ser)", impact: "Decreased Function", risk: "Moderately Reduced Clearance" }
    ],
    phenotypes: [
      { name: "Normal / Ultrarapid Metabolizer", score: "AS ≥ 1.25", impact: "Rapid/standard atomoxetine clearance", risk: "Standard Titration — Monitor Clinical Response" },
      { name: "Intermediate Metabolizer", score: "AS 0.25–1.0", impact: "Slightly to moderately reduced clearance", risk: "Start Standard Dose; Titrate per Tolerability" },
      { name: "Poor Metabolizer (AS = 0)", score: "AS = 0", impact: "Markedly slow clearance (~10-fold higher exposure)", risk: "High Risk of Adverse Effects — Low Starting Dose & Slow Titration" }
    ],
    qualitativeChart: {
      title: "Qualitative Profile of Atomoxetine Exposure by CYP2D6 Phenotype",
      subtitle: "Based on CPIC 2019 guidelines for CYP2D6 and Atomoxetine.",
      metric1Label: "Systemic Atomoxetine Exposure (AUC)",
      metric2Label: "Cardiovascular/GI Adverse Effect Risk at Standard Dose",
      labels: ["Normal/UM", "Intermediate", "Poor Metabolizer"],
      text1: ["Standard/Lower Exposure", "Moderately Elevated Exposure", "Markedly Elevated Exposure"],
      text2: ["Standard Tolerability", "Monitor Titration Symptoms", "High Adverse Effect Risk (Conservative Titration)"]
    },
    cpicRecs: [
      { phenotype: "Normal / Ultrarapid Metabolizer", action: "Standard Initiation & Target Dose Evaluation", details: "Start at label-recommended dosing; if clinical response is inadequate after 2 weeks and therapy is well tolerated, titrate to target dose or consider alternatives if exposure remains subtherapeutic in UMs." },
      { phenotype: "Intermediate Metabolizer (AS 0.25–1.0)", action: "Standard Initiation & Monitor Adverse Effects", details: "Initiate at standard dosing; if response is inadequate after several weeks and tolerated, escalate cautiously or assess plasma levels if available." },
      { phenotype: "Poor Metabolizer (AS = 0)", action: "Start Low, Titrate After 4 Weeks", details: "Per CPIC and FDA labeling, initiate at the standard low starting dose and defer escalation to the target dose until at least 4 weeks if clinically warranted." }
    ],
    references: [
      { supports: "Elevated atomoxetine exposure in CYP2D6 Poor Metabolizers and dose titration strategies." },
      { supports: "Physicochemical parameters and 2D structure of atomoxetine." }
    ]
  },

  // 15. Acute Lymphoblastic Leukemia / Mercaptopurine — TPMT & NUDT15
  "all-mercaptopurine": {
    name: "Acute Lymphoblastic Leukemia (ALL — TPMT & NUDT15 / Mercaptopurine)",
    altName: "Acute Lymphoblastic Leukemia & Thiopurine Maintenance Therapy (6-MP)",
    description: "Maintenance chemotherapy for Acute Lymphoblastic Leukemia (ALL) using 6-mercaptopurine (6-MP), in which two distinct genes (TPMT and NUDT15) independently govern thiopurine myelosuppression risk.",
    inheritance: "Autosomal Codominant (Two Independent Gene Loci: TPMT and NUDT15)",
    geneRoles: ["Drug Metabolism Genes (TPMT & NUDT15)", "Drug Toxicity Susceptibility Marker"],
    variantClassificationNote: "TPMT (thiopurine methylation/inactivation) and NUDT15 (hydrolysis of active thioguanine nucleotide 6-TGTP) are two distinct genes with separate enzymatic mechanisms.",
    normalGeneFunction: "TPMT methylates 6-mercaptopurine and its intermediates into inactive metabolites, limiting 6-TGN formation. Independently, NUDT15 dephosphorylates active triphosphate nucleotides (6-TGTP to 6-TGMP) to prevent toxic incorporation into DNA and RNA.",
    pathophysiology: "TPMT deficiency increases total 6-thioguanine nucleotide (6-TGN) production, whereas NUDT15 deficiency prevents breakdown of active 6-TGTP into inactive monophosphate (without identically altering total erythrocyte 6-TGN). Both lead to cytotoxic nucleotide accumulation in hematopoietic cells, causing severe neutropenia, pancytopenia, and life-threatening infections at standard doses.",
    drugClass: "Purine Analog Antimetabolite (Thiopurine)",
    indication: "Maintenance therapy for Acute Lymphoblastic Leukemia (ALL) in children and adults.",
    moa: "Converted by HPRT to 6-thioinosine monophosphate and subsequently to 6-thioguanine nucleotides (6-TGN / 6-TGTP), which incorporate into leukemic cell DNA/RNA and inhibit de novo purine synthesis.",
    pharmacologicalTarget: "De Novo Purine Synthesis & DNA Replication (Target); TPMT & NUDT15 (Two Distinct Inactivation Pathways).",
    pkAdme: {
      absorption: "Incomplete and variable oral absorption (~16–50%).",
      distribution: "Widely distributed in body fluids; limited cerebrospinal fluid penetration; protein binding ~19%.",
      metabolism: "Three competing pathways: anabolism via HPRT to active 6-TGN; inactivation via xanthine oxidase; and S-methylation via TPMT. NUDT15 hydrolyzes active 6-TGTP/TdGTP downstream.",
      excretion: "Excreted in urine as parent drug and thiouric acid metabolites."
    },
    geneticInfluenceOnDrug: "TPMT or NUDT15 deficiency dramatically reduces 6-mercaptopurine dose tolerance and elevates the risk of early severe myelosuppression.",
    adverseReactions: "Severe myelosuppression (neutropenia, leukopenia, thrombocytopenia, anemia), hepatotoxicity (cholestasis/transaminitis), pancreatitis, nausea, and mucositis.",
    targetPathway: "TPMT inactivates 6-MP upstream via methylation; NUDT15 inactivates 6-TGTP/TdGTP downstream via pyrophosphate hydrolysis.",
    interactions: "Allopurinol or febuxostat inhibits xanthine oxidase, elevating 6-MP levels and severe myelotoxicity risk (mandatory drastic dose reduction); aminosalicylates (mesalamine, sulfasalazine) moderately inhibit TPMT.",
    monitoring: "Complete blood count (CBC with ANC and platelets) weekly during initiation and dose adjustments, periodic liver function tests (ALT, AST, bilirubin), and evaluation for combined TPMT + NUDT15 deficiency.",
    variants: [
      { change: "c.238G>C (p.Ala80Pro)", impact: "No Function (TPMT)", risk: "6-TGN Accumulation / Myelosuppression Risk" },
      { allele: "TPMT*3B (Component of *3A)", change: "c.460G>A (p.Ala154Thr)", impact: "No Function (TPMT)", risk: "Reduced Thiopurine Methylation" },
      { allele: "TPMT*3C (and Component of *3A)", change: "c.719A>G (p.Tyr240Cys)", impact: "No Function (TPMT)", risk: "High Risk of Myelosuppression" },
      { change: "c.415C>T (p.Arg139Cys)", impact: "No Function (NUDT15)", risk: "Severe Hematologic Toxicity (Common in Asian/Hispanic Populations)" }
    ],
    phenotypes: [
      { name: "TPMT Normal & NUDT15 Normal", score: "Dual Normal Function", impact: "Normal TPMT methylation inactivation & NUDT15 hydrolysis", risk: "Standard Starting Dose Tolerance (Continue CBC Monitoring)" },
      { name: "TPMT Intermediate or NUDT15 Intermediate", score: "Partial Deficiency", impact: "Reduction in either enzyme elevates active metabolites", risk: "Elevated Myelosuppression Risk — Reduce Starting Dose" },
      { name: "TPMT Poor or NUDT15 Poor (or Dual Deficiency)", score: "Severe Deficiency", impact: "Profound failure of thiopurine/6-TGTP detoxification", risk: "Very High Risk of Fatal Pancytopenia — Drastic Reduction/Alternative" }
    ],
    qualitativeChart: {
      title: "Qualitative Profile of Active Metabolite Accumulation & Myelosuppression Risk (CPIC)",
      subtitle: "Captures distinct effects of TPMT (methylation) and NUDT15 (6-TGTP hydrolysis) in ALL therapy.",
      metric1Label: "Active Thioguanine Nucleotide Accumulation (6-TGN / 6-TGTP)",
      metric2Label: "Myelosuppression Risk at Standard Dose",
      labels: ["TPMT+NUDT15 Normal", "TPMT or NUDT15 Intermediate", "TPMT+NUDT15 Double Intermediate", "TPMT or NUDT15 Poor"],
      text1: ["Controlled Active Metabolites", "Elevated Active Metabolites", "Very High Accumulation", "Extreme Accumulation"],
      text2: ["Baseline Risk (Monitor CBC)", "Increased Myelosuppression Risk", "High Pancytopenia Risk", "Life-Threatening Pancytopenia Risk"]
    },
    cpicRecs: [
      { phenotype: "TPMT Normal & NUDT15 Normal", action: "Standard Starting Dose (CPIC Strong)", details: "Start 6-mercaptopurine at standard ALL protocol dosing and perform periodic complete blood count monitoring." },
      { phenotype: "TPMT Intermediate or NUDT15 Intermediate", action: "30–80% Starting Dose Reduction (CPIC Strong)", details: "Reduce starting dose (e.g., to 30–80% of standard ALL protocol dose) and titrate according to degree of myelosuppression." },
      { phenotype: "TPMT Poor or NUDT15 Poor", action: "Drastic Dose Reduction (~10% Dose, 3x/Week)", details: "For malignant indications (ALL), CPIC recommends drastically reducing the daily dose to ~10% of normal given 3 times weekly with intensive CBC surveillance." }
    ],
    references: [
      { supports: "Updated TPMT/NUDT15 allele function assignments and combinatorial thiopurine dosing framework in ALL." },
      { supports: "Distinct roles of TPMT and NUDT15 and 6-mercaptopurine dose reduction strategies in ALL." },
      { supports: "Physicochemical parameters and 2D structure of mercaptopurine." }
    ]
  },

  // 16. Inflammatory Bowel Disease / Azathioprine — TPMT & NUDT15
  "ibd-azathioprine": {
    name: "Inflammatory Bowel Disease (IBD — TPMT & NUDT15 / Azathioprine)",
    altName: "Crohn's Disease & Ulcerative Colitis / Thiopurine Immunosuppressant",
    description: "Maintenance therapy for inflammatory bowel disease (IBD: Crohn's disease and ulcerative colitis) using the thiopurine prodrug azathioprine, where TPMT and NUDT15 determine hematologic toxicity risk.",
    inheritance: "Autosomal Codominant (Two Independent Gene Loci: TPMT and NUDT15)",
    geneRoles: ["Drug Metabolism Genes (TPMT & NUDT15)", "Drug Toxicity Susceptibility Marker"],
    variantClassificationNote: "Unlike ALL (malignant indication), in non-malignant conditions such as IBD, TPMT/NUDT15 Poor Metabolizers are generally recommended to receive non-thiopurine immunosuppressants.",
    normalGeneFunction: "Azathioprine is first converted non-enzymatically into 6-mercaptopurine; TPMT then methylates thiopurines into inactive metabolites, while NUDT15 hydrolyzes active 6-TGTP.",
    pathophysiology: "In autoimmune disease/IBD, TPMT or NUDT15 deficiency causes cytotoxic 6-TGN/6-TGTP accumulation in bone marrow precursors. Because effective non-thiopurine biologics and immunomodulators exist for IBD, identifying severe deficiency prevents avoidable febrile neutropenia and sepsis.",
    drugClass: "Thiopurine Antimetabolite Immunosuppressant (6-Mercaptopurine Prodrug)",
    indication: "Remission maintenance in Crohn's disease and ulcerative colitis, and prophylaxis of renal transplant rejection or selected autoimmune diseases.",
    moa: "Converted by intracellular glutathione to 6-mercaptopurine and subsequently to 6-TGN, which inhibits purine synthesis, suppresses T- and B-lymphocyte proliferation, and induces T-cell apoptosis via Rac1 signaling blockade.",
    pharmacologicalTarget: "Lymphocyte Proliferation & Rac1-Vav Pathway (Immunosuppressive Target); TPMT & NUDT15 (Distinct Inactivation Pathways).",
    pkAdme: {
      absorption: "Well absorbed orally (~88% following first-pass conversion to 6-MP).",
      distribution: "Low plasma protein binding (~30%); crosses the placenta.",
      metabolism: "Rapidly cleaved to 6-mercaptopurine by sulfhydryl compounds (glutathione), subsequently entering HPRT, xanthine oxidase, TPMT, and NUDT15 pathways.",
      excretion: "Primarily excreted in urine as 6-thiouric acid and methylated metabolites; <2% excreted unchanged."
    },
    geneticInfluenceOnDrug: "Non-functional TPMT or NUDT15 alleles cause early hematologic intolerance (severe leukopenia/pancytopenia) within the first several weeks of azathioprine therapy.",
    adverseReactions: "Myelosuppression (leukopenia, thrombocytopenia), acute pancreatitis (idiosyncratic), hepatotoxicity, nausea, and opportunistic infection risk.",
    targetPathway: "Azathioprine → 6-MP → (TPMT inactivation pathway vs. HPRT anabolic pathway → 6-TGTP → Hydrolysis by NUDT15).",
    interactions: "Xanthine oxidase inhibitors (allopurinol, febuxostat) profoundly amplify thiopurine toxicity; mesalamine/sulfasalazine may mildly inhibit TPMT; concomitant ACE inhibitors may exacerbate leukopenia.",
    monitoring: "Complete blood count (CBC) every 1–2 weeks for the first 1–2 months then every 3 months, liver function panel (ALT/AST/bilirubin), and amylase/lipase if epigastric pain occurs.",
    variants: [
      { change: "c.415C>T (p.Arg139Cys)", impact: "No Function (NUDT15)", risk: "Severe Leukopenia & Early Alopecia on Thiopurine Therapy" },
      { change: "c.52G>A (p.Val18Ile)", impact: "Decreased Function (NUDT15)", risk: "Risk of Reduced Dose Tolerance" },
      { change: "c.719A>G (p.Tyr240Cys)", impact: "No Function (TPMT)", risk: "6-TGN Accumulation & Myelosuppression" }
    ],
    phenotypes: [
      { name: "TPMT Normal & NUDT15 Normal", score: "Normal Function", impact: "Balanced metabolism and 6-TGTP hydrolysis", risk: "Standard Maintenance Dose Tolerance" },
      { name: "TPMT Intermediate or NUDT15 Intermediate", score: "Partial Deficiency", impact: "Increased exposure to active metabolites", risk: "Myelosuppression Risk — Reduce Starting Dose by 30–80%" },
      { name: "TPMT Poor or NUDT15 Poor (Non-Malignant Condition)", score: "Severe Deficiency", impact: "Severe failure of thiopurine inactivation", risk: "Avoid Azathioprine — Use Alternative Immunosuppressant" }
    ],
    qualitativeChart: {
      title: "Qualitative Profile of Azathioprine Leukopenia Risk (IBD — CPIC 2018)",
      subtitle: "Based on CPIC guidelines for non-malignant conditions (IBD/autoimmune) involving TPMT and NUDT15 variants.",
      metric1Label: "Tolerability of Standard Azathioprine Dose",
      metric2Label: "Risk of Severe Leukopenia / Pancytopenia",
      labels: ["Dual Normal", "Single Intermediate", "Double Intermediate", "Poor (TPMT or NUDT15)"],
      text1: ["Standard Tolerability", "Requires 30–80% Dose Reduction", "Greater Dose Reduction Needed", "Intolerant (Select Non-Thiopurine)"],
      text2: ["Baseline Risk", "Increased Leukopenia Risk", "High Myelosuppression Risk", "Life-Threatening Pancytopenia Risk"]
    },
    cpicRecs: [
      { phenotype: "Normal Metabolizer (TPMT & NUDT15)", action: "Standard IBD Dosing", details: "Initiate standard azathioprine starting dose and perform periodic CBC and liver function monitoring." },
      { phenotype: "Intermediate Metabolizer (TPMT or NUDT15)", action: "Reduce Starting Dose by 30–80%", details: "Decrease the starting dose by 30–80% with cautious titration guided by WBC/ANC monitoring." },
      { phenotype: "Poor Metabolizer (Non-Malignant Condition / IBD)", action: "Use Non-Thiopurine Agent (CPIC Strong)", details: "In non-malignant diseases such as IBD, CPIC recommends an alternative non-thiopurine immunosuppressant or biologic agent." }
    ],
    references: [
      { supports: "Updated combinatorial TPMT/NUDT15 thiopurine dosing including non-malignant (IBD) indications." },
      { supports: "Recommendation for non-thiopurine therapy in non-malignant conditions (IBD) with severe TPMT/NUDT15 deficiency." },
      { supports: "Physicochemical parameters and 2D structure of azathioprine." }
    ]
  },

  // 17. Solid Organ Transplantation / Tacrolimus — CYP3A5
  "transplant-tacrolimus": {
    name: "Solid Organ Transplantation & Immunosuppression (CYP3A5 — Tacrolimus)",
    altName: "Solid Organ Transplantation (Kidney, Liver, Heart) / Tacrolimus TDM",
    description: "Prophylaxis of allograft rejection in solid organ transplant recipients using the narrow-therapeutic-index calcineurin inhibitor tacrolimus, whose clearance is influenced by CYP3A5 expression.",
    inheritance: "Autosomal Codominant",
    geneRoles: ["Drug Metabolism Gene", "Therapeutic Drug Monitoring (TDM) Biomarker"],
    variantClassificationNote: "Unlike most pharmacogenomic pairs, the *3 allele is a non-functional variant (non-expresser) predominant in European populations requiring lower standard doses, whereas functional expressers (*1/*1 or *1/*3) metabolize faster and require higher starting doses.",
    normalGeneFunction: "CYP3A5 encodes a monooxygenase enzyme in the liver and small intestinal enterocytes that contributes substantially to first-pass metabolism and systemic clearance of tacrolimus.",
    pathophysiology: "In individuals expressing functional CYP3A5 (carriers of at least one *1 allele: *1/*1 or *1/*3), oral tacrolimus clearance is markedly faster, frequently leaving whole-blood trough concentrations below the therapeutic target window during the critical early post-transplant weeks and raising acute rejection risk without intensive TDM.",
    drugClass: "Calcineurin Inhibitor Immunosuppressant (Macrolide Lactone)",
    indication: "Prophylaxis of organ rejection in allogeneic kidney, liver, heart, and lung transplant recipients.",
    moa: "Binds intracellular FKBP-12 to form a complex that inhibits calcineurin phosphatase activity, preventing NFAT dephosphorylation and suppressing IL-2 transcription and T-lymphocyte activation.",
    pharmacologicalTarget: "FKBP-12 / Calcineurin Complex in T Lymphocytes (Target); CYP3A5 & CYP3A4 (Clearance Enzymes).",
    pkAdme: {
      absorption: "Variable oral absorption (~15–25%), heavily influenced by intestinal first-pass metabolism (CYP3A4/5 and P-gp/ABCB1).",
      distribution: "Highly concentrated within erythrocytes (~10–20-fold over plasma); plasma protein binding ~99%.",
      metabolism: "Extensively metabolized by CYP3A4 and CYP3A5 in the liver and intestinal wall.",
      excretion: "Eliminated predominantly via bile and feces (>95%); renal excretion <1%."
    },
    geneticInfluenceOnDrug: "CYP3A5 Expressers (*1/*1 or *1/*3) display higher tacrolimus clearance and require larger starting doses than Non-expressers (*3/*3) to promptly achieve target trough concentrations, always guided by TDM.",
    adverseReactions: "Acute/chronic nephrotoxicity, neurotoxicity (tremor, headache), hypertension, hyperkalemia, hypomagnesemia, and new-onset diabetes after transplantation (NODAT).",
    targetPathway: "Enterocyte first-pass metabolism and hepatic clearance mediated by CYP3A5 and CYP3A4.",
    interactions: "Strong CYP3A4/5 inhibitors (voriconazole, fluconazole, itraconazole, clarithromycin, diltiazem, Paxlovid) sharply increase tacrolimus concentrations (nephrotoxicity risk); inducers (rifampin, carbamazepine) lower concentrations and risk rejection.",
    monitoring: "Strict Therapeutic Drug Monitoring (TDM) of whole-blood trough concentrations (C0) post-transplant and after any concomitant medication change; monitor creatinine/eGFR, electrolytes (K+, Mg2+), blood glucose, and blood pressure.",
    variants: [
      { change: "c.219-237A>G (Splice defect)", impact: "No Function (Non-Expresser)", risk: "Slower Clearance / Typical Standard Dose (*3/*3)" },
      { change: "c.624G>A (Exon 7 skipping)", impact: "No Function", risk: "Loss of CYP3A5 Expression" },
      { change: "c.1035dup (Frameshift)", impact: "No Function", risk: "Loss of CYP3A5 Expression" }
    ],
    phenotypes: [
      { name: "CYP3A5 Non-Expresser (Poor Metabolizer: *3/*3)", score: "Non-Expresser", impact: "No functional CYP3A5 activity (relies on CYP3A4)", risk: "Standard Starting Dose Adequate; Risk of High Levels with CYP3A Inhibitors" },
      { name: "CYP3A5 Intermediate Metabolizer (*1/*3)", score: "Partial Expresser", impact: "Significantly increased tacrolimus clearance", risk: "Risk of Early Subtherapeutic Trough Levels on Standard Dosing" },
      { name: "CYP3A5 Extensive Metabolizer (*1/*1)", score: "Full Expresser", impact: "Rapid tacrolimus clearance", risk: "High Risk of Early Subtherapeutic Levels — Requires Higher Starting Dose + TDM" }
    ],
    qualitativeChart: {
      title: "Qualitative Profile of Tacrolimus Clearance vs. Starting Dose Requirement (CPIC 2015)",
      subtitle: "Based on CPIC 2015 guidelines for CYP3A5 and Tacrolimus (always guided by whole-blood TDM).",
      metric1Label: "CYP3A5 Metabolic Clearance Rate",
      metric2Label: "Risk of Subtherapeutic Concentrations on Standard Starting Dose",
      labels: ["*3/*3 (Non-Expresser)", "*1/*3 (Intermediate)", "*1/*1 (Extensive Expresser)"],
      text1: ["Baseline Clearance (Via CYP3A4)", "Increased Clearance", "Rapid Clearance"],
      text2: ["Low Risk (Standard Dose)", "Elevated Subtherapeutic Risk", "High Early Subtherapeutic Risk"]
    },
    cpicRecs: [
      { phenotype: "CYP3A5 Non-Expresser (*3/*3)", action: "Standard Starting Dose + TDM", details: "Initiate therapy with the standard clinically recommended starting dose and continue whole-blood trough TDM." },
      { phenotype: "CYP3A5 Intermediate / Extensive Expresser (*1/*3, *1/*1)", action: "Increase Starting Dose 1.5–2x (Max 0.3 mg/kg/day) + TDM", details: "CPIC recommends increasing the starting dose to 1.5–2 times the standard dose (not exceeding 0.3 mg/kg/day) paired with intensive TDM to attain target concentrations promptly." }
    ],
    references: [
      { supports: "CYP3A5 expresser/non-expresser classification and TDM-guided tacrolimus starting dose increases." },
      { supports: "Physicochemical parameters and 2D structure of tacrolimus." }
    ]
  },

  // 18. HIV-1 Infection / Efavirenz — CYP2B6
  "hiv-efavirenz": {
    name: "HIV-1 Infection & NNRTI Therapy Safety (CYP2B6 — Efavirenz)",
    altName: "Efavirenz Antiretroviral Therapy & CNS Neurotoxicity",
    description: "Combination antiretroviral therapy for HIV-1 using the non-nucleoside reverse transcriptase inhibitor (NNRTI) efavirenz, whose clearance is primarily mediated by CYP2B6.",
    inheritance: "Autosomal Codominant",
    geneRoles: ["Drug Metabolism Gene", "Drug Toxicity Susceptibility Marker"],
    variantClassificationNote: "CYP2B6 metabolizes efavirenz (not a causative gene for HIV infection).",
    normalGeneFunction: "CYP2B6 encodes a hepatic microsomal cytochrome P450 enzyme that catalyzes efavirenz 8-hydroxylation as its primary clearance pathway.",
    pathophysiology: "Decreased-function or no-function CYP2B6 variants (notably *6 [c.516G>T + c.785A>G] and *18 [c.983T>C]) substantially reduce efavirenz clearance. Elevated plasma concentrations precipitate central nervous system adverse effects (severe dizziness, vivid nightmares, depression, neurocognitive impairment, and even ataxia) and raise rates of premature treatment discontinuation.",
    drugClass: "Non-Nucleoside Reverse Transcriptase Inhibitor (NNRTI) Antiretroviral",
    indication: "Combination therapy for HIV-1 infection (when integrase strand transfer inhibitor regimens are not first-line).",
    moa: "Binds allosterically and non-competitively to a hydrophobic pocket of HIV-1 reverse transcriptase, inducing a conformational shift that halts viral DNA polymerization.",
    pharmacologicalTarget: "HIV-1 Reverse Transcriptase (Antiviral Target); CYP2B6 (Primary Clearance Enzyme).",
    pkAdme: {
      absorption: "Orally absorbed; high-fat meals increase exposure, so administration is typically recommended on an empty stomach at bedtime.",
      distribution: "Very high plasma protein binding (~99.5–99.75%).",
      metabolism: "Primarily metabolized by CYP2B6 to 8-hydroxyefavirenz (major), with secondary pathways via CYP2A6 and UGT2B7; induces CYP2B6/CYP3A4 (autoinduction).",
      excretion: "Excreted in urine (~14–34% as metabolites) and feces (~16–61%); long terminal half-life (~40–55 hours after multiple doses)."
    },
    geneticInfluenceOnDrug: "CYP2B6 Intermediate and Poor Metabolizers exhibit elevated plasma efavirenz concentrations associated with CNS adverse effects and therapy discontinuation.",
    adverseReactions: "Neuropsychiatric/CNS symptoms (dizziness, vivid dreams, insomnia, somnolence, depression, impaired concentration), skin rash, elevated liver enzymes, and QTc prolongation at very high exposures.",
    targetPathway: "Hepatic 8-hydroxylation of efavirenz by CYP2B6 governs systemic exposure and CNS penetration.",
    interactions: "Efavirenz induces CYP3A4 and CYP2B6, decreasing concentrations of numerous drugs (e.g., voriconazole, rifabutin, methadone, hormonal contraceptives, and selected anticoagulants and statins).",
    monitoring: "Evaluate neuropsychiatric and CNS symptoms especially during the first 2–4 weeks, hepatic transaminases, lipid profile, HIV-1 RNA viral load, and CD4+ count.",
    variants: [
      { allele: "CYP2B6*9 / part of *6", change: "c.516G>T (p.Gln172His / Splicing)", impact: "Decreased Function", risk: "Increased Efavirenz Exposure & CNS Toxicity" },
      { change: "c.983T>C (p.Ile328Thr)", impact: "No Function", risk: "Very High Efavirenz Levels (Common in African Ancestry Populations)" }
    ],
    phenotypes: [
      { name: "Normal Metabolizer (*1/*1)", score: "Normal Function", impact: "Standard efavirenz 8-hydroxylation clearance", risk: "Baseline CNS Adverse Effect Risk" },
      { name: "Intermediate Metabolizer (*1/*6, *1/*18)", score: "Decreased Function", impact: "Elevated efavirenz plasma exposure", risk: "Moderate Risk of CNS Symptoms — Consider 400 mg/day" },
      { name: "Poor Metabolizer (*6/*6, *6/*18, *18/*18)", score: "Very Low Function", impact: "Marked efavirenz accumulation in plasma and CNS", risk: "High Risk of CNS Neurotoxicity — Reduce to 200–400 mg or Use Alternative" }
    ],
    qualitativeChart: {
      title: "Qualitative Profile of Efavirenz Exposure vs. CNS Toxicity Risk (CPIC 2019)",
      subtitle: "Based on CPIC 2019 guidelines for CYP2B6 and Efavirenz.",
      metric1Label: "Systemic Efavirenz Exposure",
      metric2Label: "CNS Adverse Effect Risk at 600 mg Dose",
      labels: ["Normal (*1/*1)", "Intermediate (*1/*6)", "Poor (*6/*6 or *6/*18)"],
      text1: ["Standard Exposure", "Increased Exposure", "Very High Exposure"],
      text2: ["Baseline Risk", "Increased CNS Toxicity Risk", "High Risk of Neurotoxicity & Discontinuation"]
    },
    cpicRecs: [
      { phenotype: "Normal / Rapid / Ultrarapid Metabolizer", action: "Standard Dose (600 mg/day)", details: "Initiate standard adult dosing of 600 mg/day per antiretroviral guidelines." },
      { phenotype: "Intermediate Metabolizer", action: "Consider Dose Reduction to 400 mg/day", details: "CPIC suggests considering initiation at a reduced dose of 400 mg/day to mitigate CNS symptoms without compromising virologic suppression." },
      { phenotype: "Poor Metabolizer", action: "Consider 400 mg or 200 mg/day / Alternative", details: "Consider a reduced dose of 400 mg or 200 mg/day with CNS and viral load monitoring, or switch to a non-efavirenz regimen (e.g., an integrase inhibitor)." }
    ],
    references: [
      { supports: "Association of CYP2B6 (*6, *18) genotypes with efavirenz concentrations and dose adjustments." },
      { supports: "Physicochemical parameters and 2D structure of efavirenz." }
    ]
  },

  // 19. G6PD Deficiency & Tumor Lysis Hyperuricemia / Rasburicase — G6PD
  "g6pd-rasburicase": {
    name: "G6PD Deficiency & Oxidative Therapy Safety (Rasburicase)",
    altName: "Tumor Lysis Syndrome / Hyperuricemia & Acute Hemolytic Anemia Risk",
    description: "Prevention or management of severe hyperuricemia in tumor lysis syndrome using the recombinant enzyme rasburicase, which is contraindicated in G6PD deficiency due to oxidative hemolysis risk.",
    inheritance: "X-Linked (X-Linked Recessive / Mosaic Expression in Heterozygous Females)",
    geneRoles: ["Disease-Related Gene", "Drug Safety Marker"],
    variantClassificationNote: "G6PD is an erythrocyte pentose phosphate pathway enzyme (not a drug-metabolizing enzyme); G6PD deficiency is an inherited X-linked disorder and an oxidative drug toxicity marker.",
    normalGeneFunction: "Glucose-6-phosphate dehydrogenase (G6PD) catalyzes the first step of the pentose phosphate pathway to generate NADPH, which is essential to regenerate reduced glutathione (GSH) and protect erythrocytes from oxidative stress.",
    pathophysiology: "Rasburicase oxidizes uric acid into soluble allantoin, generating hydrogen peroxide (H2O2) as a byproduct. In G6PD-deficient patients, erythrocytes cannot generate adequate NADPH/GSH to neutralize H2O2, triggering membrane lipid peroxidation, severe acute intravascular hemolysis, and methemoglobinemia.",
    drugClass: "Recombinant Urate Oxidase Enzyme (Biologic Urate-Lowering Agent)",
    indication: "Initial management of hyperuricemia due to tumor lysis syndrome (TLS) in patients with leukemia, lymphoma, or solid tumors receiving chemotherapy (exclusively in G6PD-normal patients).",
    moa: "Catalyzes the enzymatic oxidation of uric acid into allantoin, which is ~5–10 times more soluble in urine, alongside CO2 and hydrogen peroxide (H2O2) generation.",
    pharmacologicalTarget: "Serum Uric Acid (Direct Substrate of Urate Oxidase Enzyme).",
    pkAdme: {
      absorption: "Administered via intravenous infusion (100% systemic bioavailability).",
      distribution: "Volume of distribution approximates vascular/plasma volume (~75–138 mL/kg).",
      metabolism: "Degraded via peptide hydrolysis like other therapeutic proteins; not metabolized by CYP450.",
      excretion: "Clearance is independent of renal or hepatic function; terminal half-life ~16–21 hours."
    },
    geneticInfluenceOnDrug: "G6PD deficiency confers a very high risk of acute hemolytic anemia and methemoglobinemia triggered by rasburicase-generated H2O2.",
    adverseReactions: "Acute hemolytic anemia and methemoglobinemia (in G6PD deficiency), anaphylaxis/hypersensitivity reactions (recombinant protein), nausea, fever, and headache.",
    targetPathway: "H2O2 production by rasburicase overwhelms glutathione detoxification capacity in G6PD-deficient erythrocytes.",
    interactions: "Avoid co-administration with other oxidative agents (e.g., methylene blue — which paradoxically worsens hemolysis in G6PD deficiency — dapsone, and certain primaquine doses).",
    monitoring: "Screen clinical history, genotype, or G6PD enzyme activity prior to administration in at-risk populations; monitor hemoglobin, reticulocytes, LDH, haptoglobin, bilirubin, methemoglobin, and uric acid (blood samples must be chilled on ice to prevent ex vivo degradation by rasburicase).",
    variants: [
      { change: "c.202G>A (p.Val68Met; frequently paired with c.376A>G)", impact: "Deficient Enzyme Activity (Class III/B)", risk: "High Risk of Rasburicase-Induced Hemolysis" },
      { change: "c.376A>G (p.Asn126Asp)", impact: "Mild Polymorphic Variant / Forms A- Haplotype", risk: "Requires Evaluation of Combined c.202G>A Haplotype" },
      { change: "c.563C>T (p.Ser188Phe)", impact: "Severe Enzyme Activity Deficiency", risk: "Absolute Contraindication to Rasburicase" }
    ],
    phenotypes: [
      { name: "G6PD Normal (Normal Enzyme Activity)", score: "Normal", impact: "Erythrocyte NADPH/GSH production adequately neutralizes H2O2", risk: "Rasburicase May Be Used as Indicated" },
      { name: "G6PD Deficient (or Reduced Activity in Heterozygous Females)", score: "Deficient", impact: "Failure to detoxify H2O2 oxidative stress", risk: "CONTRAINDICATED — Risk of Acute Hemolysis & Methemoglobinemia" }
    ],
    qualitativeChart: {
      title: "Qualitative Profile of G6PD Status vs. Rasburicase Safety (CPIC 2022)",
      subtitle: "Based on CPIC 2022 guidelines for Medication Use in the Context of G6PD Genotype.",
      metric1Label: "Erythrocyte Antioxidant Defense Capacity (NADPH/GSH)",
      metric2Label: "Risk of Acute Hemolysis & Methemoglobinemia",
      labels: ["G6PD Normal", "G6PD Deficient"],
      text1: ["Normal Antioxidant Defense", "Deficient Antioxidant Defense"],
      text2: ["Baseline Risk", "Contraindicated (High Risk of Acute Hemolysis)"]
    },
    cpicRecs: [
      { phenotype: "G6PD Normal", action: "Rasburicase per Standard Indication", details: "May be administered according to tumor lysis syndrome hyperuricemia protocols with infusion reaction monitoring." },
      { phenotype: "G6PD Deficient", action: "ABSOLUTELY CONTRAINDICATED (CPIC Strong / FDA Boxed Warning)", details: "Do not administer rasburicase due to life-threatening hemolysis and methemoglobinemia risk. Use allopurinol (guided by HLA-B*58:01 status) and aggressive hydration." }
    ],
    references: [
      { supports: "Contraindication of rasburicase in G6PD deficiency and risk classification of oxidative drugs." },
      { supports: "Mechanism of H2O2-mediated hemolysis induced by rasburicase." }
    ]
  },

  // 20. Metastatic Colorectal Cancer / Irinotecan — UGT1A1
  "colorectal-irinotecan": {
    name: "Metastatic Colorectal Cancer (UGT1A1 — Irinotecan)",
    altName: "Metastatic Colorectal Cancer & SN-38 Toxicity (DPWG / FDA Label)",
    description: "Chemotherapy for metastatic colorectal and pancreatic cancer using the topoisomerase I inhibitor irinotecan, in which UGT1A1 inactivates the potent cytotoxic metabolite SN-38.",
    inheritance: "Autosomal Codominant",
    geneRoles: ["Drug Metabolism Gene (Phase II Glucuronidation)", "Drug Toxicity Susceptibility Marker"],
    variantClassificationNote: "Clinical guidelines for UGT1A1–Irinotecan are published by DPWG (Dutch Pharmacogenetics Working Group) and detailed in FDA labeling (not a CPIC guideline; CPIC currently covers UGT1A1–Atazanavir).",
    normalGeneFunction: "UGT1A1 encodes UDP-glucuronosyltransferase 1A1, which catalyzes glucuronide conjugation of bilirubin and inactivates SN-38 (the active metabolite of irinotecan) to SN-38 glucuronide (SN-38G) for biliary excretion.",
    pathophysiology: "Irinotecan is activated by carboxylesterases to the far more potent SN-38. In patients homozygous for UGT1A1*28/*28 (or *6/*6 or *6/*28, particularly in East Asian populations), SN-38 glucuronidation is impaired, elevating free SN-38 in systemic circulation and the intestinal lumen and causing grade 3–4 neutropenia and severe delayed diarrhea.",
    drugClass: "Topoisomerase I Inhibitor (Camptothecin Analog)",
    indication: "Metastatic colorectal cancer (as part of FOLFIRI/FOLFIRINOX regimens) and metastatic pancreatic cancer.",
    moa: "The active metabolite SN-38 stabilizes the covalent DNA–topoisomerase I cleavable complex, preventing DNA strand religation and generating double-strand breaks that trigger S-phase apoptosis.",
    pharmacologicalTarget: "Topoisomerase I–DNA Complex (Cytotoxic Target); UGT1A1 (Phase II SN-38 Detoxification Enzyme).",
    pkAdme: {
      absorption: "Administered via intravenous infusion.",
      distribution: "Plasma protein binding is ~30–68% for irinotecan, whereas SN-38 is extensively bound (~95%).",
      metabolism: "Hydrolyzed by carboxylesterases (CES1/CES2) to active SN-38; SN-38 is conjugated by UGT1A1 to inactive SN-38G; minor oxidation of irinotecan by CYP3A4 forms APC/NPC.",
      excretion: "Excreted via bile/feces and urine; SN-38G can be deconjugated by intestinal bacterial beta-glucuronidase (enterohepatic recirculation contributing to delayed diarrhea)."
    },
    geneticInfluenceOnDrug: "UGT1A1 Poor Metabolizers (*28/*28, *6/*6, *6/*28) experience elevated SN-38 exposure and face high risks of severe neutropenia and delayed diarrhea at standard doses ≥180–250 mg/m².",
    adverseReactions: "Early cholinergic diarrhea (<24 hours) and severe delayed diarrhea (>24 hours, with dehydration risk), severe/febrile neutropenia, nausea, vomiting, alopecia, and mild hyperbilirubinemia.",
    targetPathway: "Carboxylesterases activate Irinotecan → SN-38; UGT1A1 inactivates SN-38 → SN-38G.",
    interactions: "UGT1A1 inhibitors (atazanavir) increase SN-38 exposure; CYP3A4 inhibitors (ketoconazole) increase SN-38 formation; strong CYP3A4 inducers (phenytoin, carbamazepine, St. John's wort) decrease irinotecan and SN-38 exposure.",
    monitoring: "Complete blood count (ANC, WBC, platelets) prior to each dose, close diarrhea monitoring (have loperamide protocol ready for delayed diarrhea), hydration/electrolytes, and serum bilirubin.",
    variants: [
      { allele: "UGT1A1*28 (formerly rs8175347)", change: "Promoter (TA)6>(TA)7 repeat", impact: "Decreased Enzyme Transcription & Expression", risk: "High Risk of Neutropenia & Diarrhea in *28/*28" },
      { change: "c.211G>A (p.Gly71Arg)", impact: "Decreased Enzyme Activity", risk: "SN-38 Toxicity Risk (Important in Asian Populations)" }
    ],
    phenotypes: [
      { name: "Normal Metabolizer (*1/*1)", score: "Normal Activity", impact: "Normal glucuronidation of SN-38 to SN-38G", risk: "Baseline Toxicity Risk on Standard Regimen" },
      { name: "Intermediate Metabolizer (*1/*28 or *1/*6)", score: "Decreased Function", impact: "Mild-to-moderate reduction in SN-38 glucuronidation", risk: "Generally Tolerates Standard Dose (Monitor Closely)" },
      { name: "Poor Metabolizer (*28/*28, *6/*6, or *6/*28)", score: "UGT1A1 Deficiency", impact: "Accumulation of free SN-38 due to impaired glucuronidation", risk: "High Risk of Grade 3–4 Neutropenia & Severe Diarrhea" }
    ],
    qualitativeChart: {
      title: "Qualitative Profile of SN-38 Glucuronidation vs. Toxicity Risk (DPWG / FDA)",
      subtitle: "Based on DPWG 2023 guidelines and FDA Camptosar labeling (not a CPIC guideline).",
      metric1Label: "UGT1A1 Glucuronidation Capacity (SN-38 Detoxification)",
      metric2Label: "Risk of Severe Neutropenia & Diarrhea at Standard Dose",
      labels: ["*1/*1 (Normal)", "*1/*28 or *1/*6 (Intermediate)", "*28/*28 or *6/*6 (Poor)"],
      text1: ["Normal Glucuronidation", "Slightly Reduced Glucuronidation", "Severely Reduced Glucuronidation"],
      text2: ["Baseline Risk", "Moderate Risk (Monitor)", "High Risk of Neutropenia/Diarrhea"]
    },
    cpicRecs: [
      { phenotype: "Normal / Intermediate Metabolizer (*1/*1, *1/*28)", action: "Standard Dose (DPWG / FDA)", details: "Per DPWG, no initial dose reduction is required for *1/*28 or *1/*6; maintain routine ANC and diarrhea monitoring." },
      { phenotype: "Poor Metabolizer (*28/*28, *6/*6, *6/*28)", action: "Start at 70% of Standard Dose (DPWG / FDA)", details: "DPWG and FDA labeling recommend an initial dose reduction (e.g., start at 70% of standard dose for high-dose/FOLFIRI regimens per protocol) with subsequent upward titration if well tolerated." }
    ],
    references: [
      { supports: "Initial irinotecan dose reduction to 70% in UGT1A1 Poor Metabolizers (*28/*28, *6/*6, *6/*28)." },
      { supports: "Physicochemical parameters and 2D structure of irinotecan." }
    ]
  }
};
