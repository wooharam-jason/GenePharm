// ============================================================================
// GenePharm Explorer — English Translations for Clinical Cases & Quiz
// Covers all 10 clinical cases (case-1..case-10) and 24 quiz questions (q1..q24).
// ============================================================================

window.GENEPHARM_LEARNING_EN = {
  cases: {
    "case-1": {
      area: "Cardiology",
      title: "CYP2C19 and Clopidogrel Bioactivation Failure Post-PCI",
      patientProfile: "Fictional Patient Mr. A, a 58-year-old male with a history of non-ST-elevation myocardial infarction (NSTEMI) who recently underwent coronary stent placement (PCI).",
      condition: "Acute Coronary Syndrome (ACS) post-PCI",
      medication: "Clopidogrel 75 mg/day + Aspirin 80 mg/day",
      geneticResult: "CYP2C19 *2/*2 (Poor Metabolizer)",
      clinicalFindings: "Post-procedural genetic testing revealed homozygosity for the loss-of-function allele CYP2C19*2 (rs4244285). The patient is also taking omeprazole for dyspepsia.",
      pgxProblem: "Clopidogrel is a prodrug requiring two-step bioactivation by CYP2C19 into its active thiol metabolite. In the Poor Metabolizer phenotype, adequate P2Y12 receptor inhibition is not achieved, thereby increasing the risk of stent thrombosis.",
      reasoningQuestions: [
        "Why does clopidogrel fail to provide an adequate antiplatelet effect in patients with the CYP2C19 *2/*2 genotype?",
        "What additional drug interaction further impairs CYP2C19 function in this patient, and which alternative antiplatelet agents are supported by CPIC guidelines?"
      ],
      discussion: "The CYP2C19 enzyme converts ~15% of a clopidogrel dose into its active metabolite; in *2/*2 homozygotes, virtually no active metabolite is formed. Additionally, omeprazole is a CYP2C19 inhibitor (phenoconversion). Per the 2022 CPIC guideline, in ACS/PCI avoid clopidogrel and switch to ticagrelor or prasugrel (if there is no history of stroke/TIA), and replace the PPI with pantoprazole if gastroprotection remains necessary."
    },
    "case-2": {
      area: "Rheumatology & Drug Safety",
      title: "HLA-B*58:01 and Severe Allopurinol Hypersensitivity Risk",
      patientProfile: "Fictional Patient Mrs. B, a 62-year-old female with a history of chronic tophaceous gout and stage 3 chronic kidney disease (CKD) (eGFR 42 mL/min/1.73 m²).",
      condition: "Chronic Gout with Hyperuricemia",
      medication: "Proposed urate-lowering therapy: Allopurinol",
      geneticResult: "HLA-B*58:01 Positive",
      clinicalFindings: "Serum uric acid 9.6 mg/dL; serum creatinine 1.5 mg/dL. Pre-therapy screening identified carriage of the HLA-B*58:01 allele.",
      pgxProblem: "Carriers of HLA-B*58:01 are at high risk of developing Severe Cutaneous Adverse Reactions (SCAR: SJS, TEN, DRESS) due to allopurinol, especially when impaired renal function increases oxypurinol retention.",
      reasoningQuestions: [
        "Does HLA-B*58:01 affect oxypurinol metabolism, or does it act through an immunological mechanism?",
        "If the patient's HLA-B*58:01 test result were negative, would that guarantee a 0% risk of cutaneous reactions?"
      ],
      discussion: "HLA-B*58:01 is an MHC Class I antigen-presenting molecule, not a drug-metabolizing enzyme. Oxypurinol interacts with HLA-B*58:01 and activates cytotoxic CD8+ T cells, triggering SCAR. CPIC recommends avoiding allopurinol in HLA-B*58:01-positive patients and selecting an alternative such as febuxostat. A negative result markedly reduces the risk of *58:01-specific SCAR but does not eliminate all risk of skin reactions."
    },
    "case-3": {
      area: "Neurology",
      title: "HLA-B*15:02 and Prevention of Carbamazepine-Induced SJS/TEN",
      patientProfile: "Fictional Patient Ms. C, a 21-year-old female of Southeast Asian ancestry, newly diagnosed with focal-onset epilepsy.",
      condition: "Focal-Onset Epilepsy",
      medication: "Planned initiation: Carbamazepine 200 mg twice daily",
      geneticResult: "HLA-B*15:02 Positive",
      clinicalFindings: "No prior exposure to aromatic antiepileptic drugs. Pre-prescription HLA-B*15:02 screening returned positive.",
      pgxProblem: "Carbamazepine interacts directly with the HLA-B*15:02 molecule, triggering CD8+ T-cell activation and granulysin release that can cause life-threatening SJS/TEN.",
      reasoningQuestions: [
        "Why is HLA-B*15:02 screening highly relevant before initiating carbamazepine in this patient?",
        "Which alternative anticonvulsant classes should be considered, and why should oxcarbazepine also be avoided?"
      ],
      discussion: "CPIC and the FDA recommend HLA-B*15:02 screening prior to starting carbamazepine in high-risk populations (such as Southeast and East Asian ancestries). Because oxcarbazepine shares a similar aromatic structure and is also associated with HLA-B*15:02-related SJS/TEN, carbamazepine-naive patients who test positive for HLA-B*15:02 should receive a non-aromatic/lower-risk anticonvulsant such as levetiracetam or valproic acid according to their clinical profile."
    },
    "case-4": {
      area: "Hematology & Oncology",
      title: "TPMT, NUDT15, and Thiopurine Toxicity in Acute Lymphoblastic Leukemia",
      patientProfile: "Fictional Patient D, a 9-year-old boy with Acute Lymphoblastic Leukemia (ALL) starting the maintenance phase.",
      condition: "Acute Lymphoblastic Leukemia (ALL)",
      medication: "Daily 6-Mercaptopurine (6-MP) + Weekly Methotrexate",
      geneticResult: "TPMT *1/*1 (Normal) and NUDT15 *3/*3 (Poor Metabolizer)",
      clinicalFindings: "At week 3 of the empirical starting dose, the patient developed fever, severe neutropenia (ANC 250/µL), thrombocytopenia, and early alopecia. Further testing showed normal TPMT but NUDT15 *3/*3.",
      pgxProblem: "Many clinicians test only TPMT without NUDT15. In this patient TPMT is normal, yet NUDT15 deficiency abolishes hydrolysis of the active metabolite 6-TGTP, precipitating severe myelosuppression.",
      reasoningQuestions: [
        "What is the difference in biochemical roles between TPMT and NUDT15 in 6-mercaptopurine metabolism?",
        "Why might total erythrocyte 6-TGN levels alone fail to detect NUDT15-mediated toxicity?"
      ],
      discussion: "TPMT methylates 6-MP into inactive metabolites upstream, whereas NUDT15 acts downstream to hydrolyze active 6-TGTP into inactive 6-TGMP prior to DNA incorporation. Therefore, they are distinct genes with distinct functions. In NUDT15 Poor Metabolizers with ALL, CPIC recommends a drastic reduction in 6-MP starting dose (~10 mg/m²/day or ~10% of the normal dose) accompanied by intensive CBC monitoring."
    },
    "case-5": {
      area: "Gastrointestinal Oncology",
      title: "DPYD Deficiency and Severe Fluoropyrimidine Toxicity",
      patientProfile: "Fictional Patient Mr. E, a 64-year-old male with stage III colon adenocarcinoma scheduled for 5-FU-based adjuvant chemotherapy.",
      condition: "Colorectal Cancer",
      medication: "Planned FOLFOX regimen (5-Fluorouracil + Leucovorin + Oxaliplatin)",
      geneticResult: "DPYD c.1905+1G>A (*2A) Heterozygous (Activity Score 1.0 — Intermediate Metabolizer)",
      clinicalFindings: "Pre-chemotherapy hepatic and renal function are normal. Pre-therapy DPYD genotyping identified one loss-of-function allele (*2A, rs3918290).",
      pgxProblem: "More than 80% of a 5-FU dose is catabolized by hepatic DPD enzyme. With an Activity Score of 1.0, 5-FU elimination capacity is cut in half, putting full-dose therapy at high risk of causing ulcerative mucositis, severe diarrhea, and grade 4 neutropenia.",
      reasoningQuestions: [
        "How does the DPYD Activity Score determine the initial 5-FU dose adjustment according to CPIC?",
        "How does clinical management differ between an Intermediate Metabolizer (AS 1.0) and a Poor Metabolizer (AS 0)?"
      ],
      discussion: "For a DPYD Intermediate Metabolizer (AS 1.0), CPIC recommends a 50% reduction in the starting fluoropyrimidine dose during the first cycle, followed by titration based on clinical and hematologic tolerance. Conversely, in AS 0 (complete deficiency), 5-FU and capecitabine must be completely avoided."
    },
    "case-6": {
      area: "Transplantation & TDM",
      title: "CYP3A5 and Tacrolimus Trough Monitoring Post-Kidney Transplant",
      patientProfile: "Fictional Patient Mr. F, a 41-year-old male on postoperative day 4 following allogeneic kidney transplantation.",
      condition: "Solid Organ Transplant Immunosuppression",
      medication: "Standard starting dose oral Tacrolimus (0.1 mg/kg/day divided into 2 doses) + Mycophenolate mofetil + Prednisone",
      geneticResult: "CYP3A5 *1/*1 (Extensive Metabolizer / Expresser)",
      clinicalFindings: "Whole-blood tacrolimus trough concentration (C0) on day 3 was only 3.2 ng/mL (below the initial target of 8–12 ng/mL) despite good adherence and no concomitant CYP3A4 inducers.",
      pgxProblem: "Patients with the CYP3A5 *1/*1 genotype express active CYP3A5 enzyme in the intestine and liver, resulting in faster tacrolimus clearance compared with the majority non-expresser (*3/*3) population.",
      reasoningQuestions: [
        "Why do CYP3A5 *1/*1 individuals exhibit lower tacrolimus trough concentrations on standard doses?",
        "Does CYP3A5 genotyping replace the need for Therapeutic Drug Monitoring (TDM)?"
      ],
      discussion: "In CYP3A5 *1/*1 or *1/*3 carriers, first-pass metabolism and systemic clearance of tacrolimus are increased. CPIC recommends a starting dose 1.5–2 times the standard dose (maximum 0.3 mg/kg/day) to achieve target concentrations faster and prevent acute rejection. However, genotype-guided dosing NEVER replaces routine TDM."
    },
    "case-7": {
      area: "Pain Management & Pediatrics",
      title: "CYP2D6 Ultrarapid Metabolizer and Codeine Hazard Post-Tonsillectomy",
      patientProfile: "Fictional Patient G, a 7-year-old girl following tonsillectomy for obstructive sleep apnea.",
      condition: "Acute Postoperative Pain",
      medication: "Oral analgesic consideration: Codeine/Acetaminophen vs. alternatives",
      geneticResult: "CYP2D6 *1/*2xN (Ultrarapid Metabolizer, Activity Score > 2.25)",
      clinicalFindings: "The patient carries a duplication of a functional CYP2D6 allele. Her mother also asks about safe analgesic options for postoperative pain.",
      pgxProblem: "Codeine is a prodrug bioactivated to morphine by CYP2D6. In Ultrarapid Metabolizers, conversion proceeds excessively, causing morphine accumulation and a risk of fatal respiratory depression.",
      reasoningQuestions: [
        "Why are both codeine and tramadol contraindicated in CYP2D6 Ultrarapid Metabolizers?",
        "What safer analgesic options do not depend on CYP2D6 bioactivation?"
      ],
      discussion: "In Ultrarapid Metabolizers (as well as all children <12 years old or <18 years old post-tonsillectomy per FDA warnings), codeine and tramadol must be avoided. Select non-opioid analgesics (acetaminophen, or ibuprofen if surgically approved) or an opioid that does not rely on CYP2D6 bioactivation when severe pain genuinely warrants opioid therapy."
    },
    "case-8": {
      area: "Oncology & Hematologic Safety",
      title: "G6PD Deficiency and Rasburicase Contraindication in Tumor Lysis Syndrome",
      patientProfile: "Fictional Patient Mr. H, a 29-year-old male with high-tumor-burden Burkitt lymphoma at high risk for tumor lysis syndrome (TLS).",
      condition: "Tumor Lysis Syndrome-Associated Hyperuricemia in G6PD Deficiency",
      medication: "Proposed rapid urate-lowering therapy: IV Rasburicase",
      geneticResult: "G6PD Deficient (A- Variant c.202G>A / c.376A>G)",
      clinicalFindings: "Uric acid 11.4 mg/dL, LDH 1,850 U/L. Family history of hemolytic anemia after eating fava beans/oxidative drugs; low G6PD enzymatic activity confirmed.",
      pgxProblem: "Rasburicase oxidizes uric acid into allantoin and generates hydrogen peroxide (H2O2). G6PD-deficient erythrocytes lack sufficient NADPH and reduced glutathione to neutralize H2O2.",
      reasoningQuestions: [
        "Why does rasburicase trigger intravascular hemolysis and methemoglobinemia in patients with G6PD deficiency?",
        "Why must methylene blue also be avoided if methemoglobinemia occurs in a G6PD-deficient patient?"
      ],
      discussion: "CPIC (2022) and FDA warnings state that rasburicase is strictly contraindicated in G6PD deficiency. As an alternative, use aggressive IV hydration and allopurinol (taking HLA-B*58:01 status into account). Methylene blue requires reduction by NADPH-dependent methemoglobin reductase and can worsen oxidative hemolysis in G6PD deficiency."
    },
    "case-9": {
      area: "Cardiometabolic",
      title: "SLCO1B1 c.521T>C and Simvastatin-Induced Myopathy",
      patientProfile: "Fictional Patient Mrs. I, a 59-year-old female with mixed hyperlipidemia taking simvastatin 40 mg/day for 6 weeks.",
      condition: "Hyperlipidemia & Statin-Associated Musculoskeletal Symptoms",
      medication: "Simvastatin 40 mg nightly",
      geneticResult: "SLCO1B1 c.521CC (*5/*5 — Poor Function)",
      clinicalFindings: "The patient reports symmetric thigh and shoulder muscle pain as well as weakness when climbing stairs. Serum Creatine Kinase (CK) is elevated to 1,420 U/L (>5x upper limit of normal).",
      pgxProblem: "SLCO1B1 encodes the hepatic influx transporter OATP1B1. In the c.521CC genotype, uptake of simvastatin acid into hepatocytes drops sharply, causing plasma concentrations and skeletal muscle exposure to surge.",
      reasoningQuestions: [
        "What is the physiological role of OATP1B1 in the pharmacokinetics of simvastatin acid?",
        "What statin-switching strategy is recommended by the 2022 CPIC guideline for patients with SLCO1B1 Poor Function?"
      ],
      discussion: "After temporarily discontinuing simvastatin until symptoms resolve and CK normalizes, the 2022 CPIC guideline recommends avoiding simvastatin and switching to an alternative statin that is less dependent on OATP1B1 or better tolerated at low-to-moderate doses (such as rosuvastatin or pravastatin according to LDL-lowering intensity goals)."
    },
    "case-10": {
      area: "Rare Genetic Diseases / Respiratory",
      title: "CFTR Channel Variants and Ivacaftor Modulator Therapy Selection",
      patientProfile: "Fictional Patient J, a 10-year-old boy with cystic fibrosis, chronic productive cough, and a history of recurrent pulmonary infections.",
      condition: "Cystic Fibrosis",
      medication: "Evaluation for initiating Ivacaftor 150 mg every 12 hours with fat-containing food",
      geneticResult: "Compound Heterozygous CFTR G551D / F508del",
      clinicalFindings: "Baseline sweat chloride 98 mmol/L; FEV1 74% predicted. Carries one Class III gating allele (G551D, rs75527207).",
      pgxProblem: "The effectiveness of CFTR modulator therapy depends strictly on the molecular class of CFTR protein defect (synthesis, folding/trafficking, or channel gating).",
      reasoningQuestions: [
        "Why does the presence of at least one G551D allele enable responsiveness to the potentiator ivacaftor?",
        "Why is ivacaftor recommended to be taken with fat-containing food, and why is hepatic transaminase monitoring required?"
      ],
      discussion: "The G551D CFTR protein successfully reaches the apical epithelial cell membrane but fails to open its channel gate. As a potentiator, ivacaftor increases channel open probability, improving chloride transport and mucus hydration (and triple-combination elexacaftor/tezacaftor/ivacaftor can offer additional benefit for the F508del allele). Fat-containing food increases ivacaftor absorption 2.5- to 4-fold, and ALT/AST are monitored due to the risk of elevated liver transaminases."
    }
  },

  questions: {
    "q1": {
      topic: "Adverse Drug Reactions",
      question: "A patient with gout tests positive for HLA-B*58:01. Which potential adverse drug reaction is most relevant when considering allopurinol therapy?",
      options: [
        "Decreased gastrointestinal absorption of allopurinol",
        "Severe cutaneous adverse reactions (SCAR / SJS / TEN)",
        "Increased renal glucose excretion",
        "Increased CYP2C19 enzyme activity"
      ],
      explanation: "The HLA-B*58:01 allele is strongly associated with life-threatening severe cutaneous hypersensitivity reactions caused by allopurinol, namely Stevens-Johnson Syndrome (SJS), Toxic Epidermal Necrolysis (TEN), and DRESS syndrome.",
      misconception: "HLA-B*58:01 is not a drug-metabolizing enzyme like CYP2C19 and does not affect gastrointestinal absorption or renal glucose transport (SGLT2). An alternative agent such as febuxostat is recommended in positive patients."
    },
    "q2": {
      topic: "Drug Metabolism",
      question: "Why is clopidogrel classified as a prodrug dependent on the CYP2C19 enzyme?",
      options: [
        "CYP2C19 accelerates renal excretion of clopidogrel",
        "CYP2C19 oxidizes clopidogrel in two steps into an active thiol metabolite that blocks the P2Y12 receptor",
        "CYP2C19 destroys the P2Y12 receptor on the platelet surface",
        "CYP2C19 increases gastric absorption of aspirin"
      ],
      explanation: "Parent clopidogrel is inactive at the P2Y12 receptor and requires two-step hepatic oxidation by CYP2C19 to generate the active thiol metabolite R-130964.",
      misconception: "CYP2C19 is not a renal efflux transporter and does not directly degrade platelet receptors; without CYP2C19 bioactivation, ~85% of clopidogrel is hydrolyzed by esterases into an inactive carboxylic acid derivative."
    },
    "q3": {
      topic: "Gene Function",
      question: "Which biological classification most accurately describes the HLA-B gene in carbamazepine (HLA-B*15:02) and abacavir (HLA-B*57:01) hypersensitivity?",
      options: [
        "A Phase I cytochrome P450 enzyme in hepatocytes",
        "An ATP-binding cassette efflux transporter at the blood-brain barrier",
        "An MHC Class I immune system molecule involved in antigen presentation and serving as a drug hypersensitivity biomarker",
        "A tumor suppressor gene that repairs double-strand DNA breaks"
      ],
      explanation: "HLA-B encodes the heavy chain of Major Histocompatibility Complex (MHC) Class I molecules on the cell surface that present peptides to CD8+ T cells.",
      misconception: "A common student misconception is assuming all pharmacogenomic genes are drug-metabolizing enzymes; HLA-B does not metabolize carbamazepine or abacavir."
    },
    "q4": {
      topic: "Pharmacology & MoA",
      question: "What mechanism underlies acute hemolytic anemia when rasburicase is administered to a patient with G6PD deficiency?",
      options: [
        "Rasburicase accumulates because G6PD fails to metabolize the recombinant protein",
        "Breakdown of uric acid by rasburicase generates hydrogen peroxide (H2O2) that cannot be neutralized due to insufficient NADPH and reduced glutathione",
        "Rasburicase binds hemoglobin to form insoluble complexes in the kidney",
        "G6PD deficiency causes a sudden surge in endogenous uric acid production"
      ],
      explanation: "The urate oxidase reaction catalyzed by rasburicase produces allantoin and H2O2. G6PD-deficient erythrocytes cannot generate sufficient NADPH to maintain reduced glutathione (GSH) for detoxifying H2O2.",
      misconception: "G6PD does not metabolize rasburicase (rasburicase is a protein degraded via peptide hydrolysis). The issue is erythrocyte susceptibility to oxidative stress."
    },
    "q5": {
      topic: "Gene Function",
      question: "What is the primary pharmacokinetic role of the OATP1B1 protein encoded by SLCO1B1 with respect to simvastatin acid?",
      options: [
        "Active hepatic uptake of simvastatin acid from portal blood into hepatocytes",
        "Glucuronide conjugation of bilirubin and SN-38 in hepatic microsomes",
        "Bioactivation of opioid prodrugs into morphine in the central nervous system",
        "Direct inhibition of HMG-CoA reductase in skeletal muscle"
      ],
      explanation: "SLCO1B1 encodes the influx transporter OATP1B1 on the basolateral hepatocyte membrane that transports statin acids into liver cells to act on HMG-CoA reductase and undergo clearance.",
      misconception: "OATP1B1 is not a conjugating enzyme (that is UGT1A1) and is not the cholesterol-lowering pharmacological target (the target is HMG-CoA reductase)."
    },
    "q6": {
      topic: "Pharmacology & MoA",
      question: "How does ivacaftor work in patients with cystic fibrosis who carry the CFTR G551D gating mutation?",
      options: [
        "Corrects protein misfolding trapped in the endoplasmic reticulum",
        "Acts as a potentiator that increases the open probability of the CFTR chloride channel gate at the cell membrane",
        "Inhibits xanthine oxidase to reduce mucus viscosity",
        "Inserts a new copy of the CFTR gene into epithelial cell nuclei"
      ],
      explanation: "In Class III variants such as G551D, the CFTR protein already reaches the apical membrane, but its channel gate fails to open. Ivacaftor is a potentiator that opens that channel gate.",
      misconception: "Protein-folding correctors (for Class II mutations like F508del) are tezacaftor or elexacaftor, not ivacaftor monotherapy, and ivacaftor is not a gene therapy."
    },
    "q7": {
      topic: "Drug Metabolism",
      question: "Why does deficiency of the DPYD (dihydropyrimidine dehydrogenase) enzyme cause severe 5-fluorouracil (5-FU) toxicity?",
      options: [
        "DPYD is responsible for activating 5-FU into its metabolite FdUMP",
        "DPYD inactivates >80% of a 5-FU dose in the liver, so its deficiency causes accumulation of cytotoxic drug in the blood",
        "DPYD exports 5-FU out of the gastrointestinal tract into feces",
        "DPYD only metabolizes antiviral drugs and has no effect on 5-FU"
      ],
      explanation: "DPD is the rate-limiting reductive catabolic enzyme that eliminates >80% of an administered 5-FU dose. When its activity is reduced or absent, systemic drug exposure increases dramatically.",
      misconception: "DPYD is an inactivating catabolic enzyme, not a prodrug activator. When DPD is deficient, more intact 5-FU remains available to enter the cytotoxic anabolic pathway."
    },
    "q8": {
      topic: "Genotype-Phenotype",
      question: "What is the most critical clinical consequence when codeine is given to a patient with a CYP2D6 Ultrarapid Metabolizer phenotype?",
      options: [
        "Codeine produces no analgesic effect whatsoever",
        "Excessive conversion to morphine increases the risk of severe sedation and life-threatening respiratory depression",
        "Hyperuricemia develops due to renal accumulation of codeine",
        "Stent thrombosis risk increases within 24 hours"
      ],
      explanation: "Duplication of functional CYP2D6 alleles accelerates O-demethylation of codeine to active morphine, causing plasma morphine concentrations to spike and triggering potentially fatal respiratory depression.",
      misconception: "Lack of analgesic efficacy occurs in CYP2D6 Poor Metabolizers (*4/*4), whereas Ultrarapid Metabolizers experience the opposite problem—excessive morphine toxicity."
    },
    "q9": {
      topic: "Gene Function",
      question: "Why must TPMT and NUDT15 be treated as two distinct genes even though both are linked to 6-mercaptopurine and azathioprine toxicity?",
      options: [
        "TPMT acts in the heart, whereas NUDT15 acts only in the kidney",
        "TPMT inactivates thiopurines via S-methylation upstream, whereas NUDT15 hydrolyzes active 6-TGTP metabolites downstream",
        "TPMT is relevant only for azathioprine, whereas NUDT15 applies only to 5-FU",
        "NUDT15 is an MHC Class I immune receptor like HLA-B"
      ],
      explanation: "TPMT catalyzes S-methylation of thiopurines, thereby reducing 6-TGN formation, whereas NUDT15 dephosphorylates active 6-TGTP/TdGTP nucleotides into inactive monophosphates before DNA incorporation.",
      misconception: "Both are thiopurine-detoxifying enzymes (not MHC molecules) and are relevant to both 6-MP and azathioprine, but their biochemical mechanisms and positions along the metabolic pathway differ."
    },
    "q10": {
      topic: "Pharmacogenomic Interpretation",
      question: "A post-PCI patient has a CYP2C19 *1/*1 (Normal Metabolizer) genotype but receives clopidogrel concurrently with omeprazole 40 mg/day. What phenomenon may occur?",
      options: [
        "Phenoconversion: CYP2C19 inhibition by omeprazole reduces clopidogrel bioactivation, mimicking a lower metabolizer phenotype",
        "Permanent genetic induction converting *1/*1 into *17/*17",
        "A twofold increase in clopidogrel bioactivation into its active metabolite",
        "Formation of an HLA-B*57:01 complex with omeprazole"
      ],
      explanation: "Phenoconversion occurs when an enzyme inhibitor (such as omeprazole or esomeprazole inhibiting CYP2C19) causes an individual with a normal genotype to behave phenotypically like an Intermediate or Poor Metabolizer.",
      misconception: "Medications do not alter a patient's DNA sequence or genotype (*1/*1 remains *1/*1), but they temporarily modify the functional enzymatic phenotype."
    },
    "q11": {
      topic: "Clinical Monitoring",
      question: "In a kidney transplant recipient with a CYP3A5 *1/*1 (Extensive Metabolizer) genotype, what is the CPIC recommendation for the initial tacrolimus dose?",
      options: [
        "Reduce the starting dose by 50% due to nephrotoxicity accumulation risk",
        "Use a higher starting dose (1.5–2x standard dose, not exceeding 0.3 mg/kg/day) with close whole-blood TDM",
        "Discontinue tacrolimus and stop all trough level monitoring",
        "Administer the standard dose and repeat genotyping weekly"
      ],
      explanation: "Unlike other CYP genes, CYP3A5 *3/*3 represents non-expressers who take the standard labeled dose, whereas functional expressers (*1/*1 or *1/*3) clear tacrolimus rapidly and require a higher starting dose plus TDM.",
      misconception: "Assuming '*1/*1' always equates to the standard dose is a classic tacrolimus pitfall; because most early trial populations of European ancestry were *3/*3, the standard labeled dose actually reflects non-expresser requirements."
    },
    "q12": {
      topic: "Pharmacogenomic Interpretation",
      question: "Which statement is MOST accurate regarding a NEGATIVE HLA-B*58:01 screening result prior to starting allopurinol?",
      options: [
        "The patient is 100% guaranteed to be free from all skin rashes and SCAR",
        "A negative result substantially reduces the risk of HLA-B*58:01-specific SCAR, but does not eliminate all risk, so dose titration and monitoring remain necessary",
        "The patient no longer requires allopurinol dose adjustment in severe renal impairment",
        "A negative result indicates the patient is a CYP2C9 Ultrarapid Metabolizer"
      ],
      explanation: "Testing negative for HLA-B*58:01 greatly lowers the probability of SCAR linked to that allele, but hypersensitivity reactions can still occur via other mechanisms, and eGFR still dictates safe oxypurinol dosing.",
      misconception: "A negative genetic test never eliminates 100% of clinical risk and never replaces renal function monitoring or patient education regarding rash warning signs."
    },
    "q13": {
      topic: "Genetic Variants",
      question: "The variant rs4149056 (c.521T>C, p.Val174Ala) is best known as a decreased-function marker for which gene and drug?",
      options: [
        "SLCO1B1 (*5/*15 alleles) — increases systemic exposure to simvastatin acid and risk of myopathy",
        "UGT1A1*28 — increases SN-38 accumulation during irinotecan therapy",
        "VKORC1 -1639G>A — increases sensitivity to warfarin",
        "DPYD*2A — triggers 5-fluorouracil toxicity"
      ],
      explanation: "rs4149056 is the c.521T>C missense variant in SLCO1B1 that decreases OATP1B1 transporter activity and increases plasma exposure to simvastatin acid.",
      misconception: "UGT1A1*28 is a promoter TA repeat (rs3064744), VKORC1 -1639G>A is rs9923231, and DPYD*2A is the splice-site variant rs3918290."
    },
    "q14": {
      topic: "Genotype-Phenotype",
      question: "Why is ivacaftor monotherapy not recommended in patients with cystic fibrosis who are homozygous for F508del without a gating variant?",
      options: [
        "Because ivacaftor acts only in the pancreas and does not reach the lungs",
        "Because F508del increases CYP3A4 activity to the point of destroying ivacaftor in the gut",
        "Because F508del causes CFTR protein misfolding and degradation before reaching the cell membrane, leaving insufficient channels to potentiate",
        "Because F508del causes excessive chloride ion efflux"
      ],
      explanation: "F508del is a Class II mutation (folding and trafficking defect) in which most CFTR protein is degraded in the endoplasmic reticulum. A corrector + potentiator combination is therefore required.",
      misconception: "Ivacaftor is still well absorbed when taken with fat-containing food; the limitation is the absence of target CFTR channels at the apical epithelial membrane."
    },
    "q15": {
      topic: "Genetic Variants",
      question: "A patient with colorectal cancer is scheduled for an irinotecan-based regimen. Which official pharmacogenomic reference primarily guides initial dose adjustment for UGT1A1*28/*28?",
      options: [
        "A dedicated CPIC guideline for BRCA1 and Irinotecan",
        "A dedicated CPIC guideline for HLA-B*57:01 and Irinotecan",
        "No clinical guideline or regulatory label addresses UGT1A1 and irinotecan",
        "The DPWG (Dutch Pharmacogenetics Working Group) guideline and FDA Camptosar label (not a current CPIC guideline)"
      ],
      explanation: "DPWG publishes an official clinical guideline for UGT1A1–Irinotecan (recommending starting at 70% of the standard dose for Poor Metabolizers such as *28/*28 or *6/*6), and the FDA label also includes a UGT1A1*28 warning.",
      misconception: "CPIC currently publishes a UGT1A1 guideline for atazanavir (not irinotecan). Distinguishing the scope of each consortium prevents clinical citation errors."
    },
    "q16": {
      topic: "Clinical Monitoring",
      question: "In an ER-positive breast cancer patient taking tamoxifen, why should concomitant administration of the antidepressants paroxetine or fluoxetine be avoided whenever possible?",
      options: [
        "Paroxetine inhibits VKORC1, thereby provoking bleeding",
        "Paroxetine and fluoxetine are strong CYP2D6 inhibitors that impair bioactivation of tamoxifen to endoxifen",
        "Fluoxetine excessively induces the SLCO1B1 transporter",
        "Both drugs induce acute G6PD deficiency"
      ],
      explanation: "Paroxetine and fluoxetine are potent CYP2D6 inhibitors that lower concentrations of the active metabolite endoxifen (phenoconversion toward a Poor Metabolizer state).",
      misconception: "Not all SSRIs inhibit CYP2D6 equally; venlafaxine or escitalopram/citalopram exhibit much weaker CYP2D6 inhibition than paroxetine or fluoxetine."
    },
    "q17": {
      topic: "Pharmacogenomic Interpretation",
      question: "How do CPIC recommendations for TPMT Poor Metabolizers differ between malignant conditions (ALL treated with 6-MP) and non-malignant conditions (IBD treated with azathioprine)?",
      options: [
        "Both ALL and IBD receive 100% of the standard dose without modification",
        "In ALL, thiopurines are still used with drastic dose reduction (~10% of dose, 3x/week), whereas in IBD switching to a non-thiopurine immunosuppressant is recommended",
        "In IBD, the thiopurine dose is doubled to suppress mucosal inflammation",
        "Only NUDT15 affects IBD, whereas TPMT affects only ALL"
      ],
      explanation: "In ALL, thiopurines are an essential curative component, so ultra-low dosing with very close monitoring is used. In non-malignant conditions like IBD, effective non-thiopurine alternatives exist, so thiopurines are avoided.",
      misconception: "Applying the same dosing algorithm across curative oncology indications and chronic autoimmune disease ignores the risk-benefit ratio and availability of alternative therapies."
    },
    "q18": {
      topic: "Drug Metabolism",
      question: "Why do the VKORC1 -1639G>A and CYP2C9*3 polymorphisms influence warfarin dosing through different mechanisms?",
      options: [
        "Both are Phase II enzymes located in the kidney",
        "VKORC1 accelerates R-warfarin elimination, whereas CYP2C9 blocks vitamin K absorption",
        "VKORC1 -1639G>A reduces expression of the target enzyme (pharmacodynamic), whereas CYP2C9*3 reduces metabolic clearance of S-warfarin (pharmacokinetic)",
        "CYP2C9*3 upregulates VKORC1 expression to counteract warfarin's effect"
      ],
      explanation: "The VKORC1 -1639G>A promoter variant (rs9923231) decreases the amount of target VKORC1 protein so a lower warfarin concentration suffices to inhibit vitamin K regeneration. In contrast, CYP2C9*3 (rs1057910) reduces clearance of the far more potent S-warfarin enantiomer.",
      misconception: "Distinguishing pharmacodynamic (target sensitivity) from pharmacokinetic (drug clearance) contributions is key to understanding why combined AA + *3/*3 carriers are exquisitely sensitive."
    },
    "q19": {
      topic: "Clinical Monitoring",
      question: "A cancer patient with a DPYD Activity Score of 1.0 (Intermediate) initiates 5-FU at a 50% reduced dose. Why does first-cycle clinical monitoring remain crucial?",
      options: [
        "Because an Activity Score of 1.0 is guaranteed to convert to 2.0 after the first cycle",
        "Because in vivo DPD activity still varies and first-cycle tolerance guides whether the dose can be titrated up or must be reduced further",
        "Because 5-FU is converted into carbamazepine in the liver",
        "Because a 50% dose reduction always eliminates the need for a complete blood count"
      ],
      explanation: "CPIC emphasizes that an initial 50% dose reduction for AS 1.0 must be followed by titration guided by clinical tolerance (ANC, mucositis, diarrhea) or exposure monitoring, since both under-dosing and residual toxicity remain possible.",
      misconception: "Initial pharmacogenomic dose adjustment is not 'set it and forget it'—ongoing clinical and laboratory evaluation remains essential during chemotherapy."
    },
    "q20": {
      topic: "Clinical Monitoring",
      question: "Regarding laboratory specimen handling and complications in patients receiving rasburicase, which statement is TRUE?",
      options: [
        "Methylene blue is a safe first-line treatment for G6PD deficiency-associated hemolysis",
        "Rasburicase induces UGT1A1, thereby lowering bilirubin levels",
        "G6PD deficiency affects only female patients and never occurs in males",
        "Blood samples for uric acid must be chilled on ice after collection because rasburicase continues to degrade uric acid ex vivo at room temperature"
      ],
      explanation: "Rasburicase remains enzymatically active in blood collection tubes at room temperature, producing falsely low uric acid readings unless samples are immediately chilled on ice and assayed promptly. Additionally, the G6PD gene is X-linked, making hemizygous males highly susceptible.",
      misconception: "Methylene blue is ineffective and worsens hemolysis in G6PD deficiency; and because G6PD is X-linked (Xq28), hemizygous males fully express the deficiency."
    },
    "q21": {
      topic: "Drug Metabolism",
      question: "In HIV-1 therapy with efavirenz, why are individuals carrying CYP2B6 *6/*6 or *6/*18 at higher risk of central nervous system adverse effects and treatment discontinuation?",
      options: [
        "Decreased CYP2B6 activity impairs 8-hydroxylation of efavirenz, causing plasma levels and CNS penetration to rise sharply at the standard 600 mg/day dose",
        "CYP2B6 *6 activates efavirenz into a novel neurotoxic metabolite",
        "CYP2B6 *6 triggers an HLA-B*57:01 reaction against efavirenz",
        "95% of efavirenz is excreted unchanged via the kidneys"
      ],
      explanation: "CYP2B6 is the primary enzyme responsible for efavirenz clearance via 8-hydroxylation. The *6 and *18 alleles sharply reduce clearance, pushing plasma exposure above CNS tolerability thresholds at 600 mg/day.",
      misconception: "Efavirenz is not a prodrug; CNS adverse effects stem from accumulation of parent efavirenz due to impaired elimination, prompting CPIC to consider lowering the dose to 400 or 200 mg/day."
    },
    "q22": {
      topic: "Pharmacogenomic Interpretation",
      question: "In a GERD patient receiving long-term omeprazole (>12 weeks) who has achieved optimal symptom control, what does CPIC recommend if the patient has a CYP2C19 Poor Metabolizer (*2/*2) genotype?",
      options: [
        "Quadruple the daily omeprazole dose",
        "Stop all PPIs and substitute clopidogrel",
        "Consider a 50% reduction in daily maintenance dose due to higher PPI exposure",
        "Patients with CYP2C19 *2/*2 cannot absorb omeprazole in the intestine"
      ],
      explanation: "CYP2C19 Poor Metabolizers have slow omeprazole clearance and very potent acid suppression; when chronic therapy remains necessary after symptom remission, CPIC recommends considering a 50% dose reduction to minimize excessive long-term exposure.",
      misconception: "Unlike clopidogrel (a prodrug that fails in *2/*2), omeprazole is an active drug inactivated by CYP2C19, so *2/*2 results in higher—not lower—plasma concentrations."
    },
    "q23": {
      topic: "Pharmacology & MoA",
      question: "How does the genetic role of BRCA1/BRCA2 in olaparib therapy differ from drug-metabolizing enzyme pharmacogenomics such as CYP2D6?",
      options: [
        "BRCA1/2 metabolize olaparib via Phase I oxidation in hepatocytes",
        "Olaparib is effective only when a patient carries intact wild-type BRCA1/2",
        "BRCA1/2 are drug transporters on the renal basolateral membrane",
        "BRCA1/2 are HRR DNA repair genes whose pathogenic mutations create synthetic lethality vulnerability to PARP inhibition, not enzymes that metabolize olaparib"
      ],
      explanation: "Pathogenic BRCA1/2 mutations disable homologous recombination repair (HRR) in tumor cells, so PARP inhibition by olaparib induces selective cell death (synthetic lethality). Olaparib itself is metabolized by CYP3A4.",
      misconception: "Not all pharmacogenomic biomarkers govern drug metabolism or transport; in precision oncology, tumor target/pathway variants determine pharmacodynamic sensitivity to targeted therapies."
    },
    "q24": {
      topic: "Pharmacogenomic Interpretation",
      question: "When using a database such as Open Targets to review gene–disease associations, how should the association score (0–1) be interpreted?",
      options: [
        "A score of 0.80 means 80% of patients carrying a variant in that gene will definitely develop the disease",
        "The score reflects the integrated strength of evidence linking a gene/target to a disease in literature/genetic data, NOT the probability that a patient has the disease or that a drug will succeed",
        "The association score represents the percentage effectiveness of a CPIC drug dose",
        "The association score can directly replace clinical dosing guidelines without any other references"
      ],
      explanation: "The Open Targets association score is a ranking metric summarizing the strength of biological, genetic, and clinical evidence linking a target to a disease—not an individual clinical risk probability or therapeutic response rate.",
      misconception: "Treating a bioinformatics association score as a patient-level clinical probability is a frequent data-interpretation error in translational research."
    }
  }
};
