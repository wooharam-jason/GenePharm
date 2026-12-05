// ============================================================================
// GenePharm Explorer — English Translations for Interactive Virtual Patient Simulator
// Covers all 20 curated pharmacogenomic models in SIMULATOR_MODELS.
// ============================================================================

window.GENEPHARM_SIM_EN = {
  "clopidogrel-resistance": {
    mechanismLabel: "Prodrug Bioactivation",
    genes: [
      {
        geneRoleNote: "Hepatic cytochrome P450 enzyme (two-step bioactivation of the prodrug clopidogrel)",
        flowSteps: [
          "CYP2C19 Genotype",
          "CYP2C19 Enzyme Activity",
          "Prodrug Activation (Thiol Metabolite)",
          "Expected Antiplatelet Response"
        ],
        genotypes: {
          "cyp2c19_1_1": {
            label: "CYP2C19 *1/*1",
            phenotype: "Normal Metabolizer",
            proteinFunction: "Normal",
            metabolismOrTransport: "Normal Bioactivation",
            exposureOrActivation: "Optimal active metabolite formation (~15% bioactivation pathway)",
            therapeuticResponse: "Normal (Adequate inhibition of platelet aggregation)",
            adrRisk: "Baseline Risk (Standard antiplatelet class bleeding risk)",
            monitoring: "Monitor for clinical signs of bleeding and adherence to post-PCI antiplatelet therapy.",
            pharmacistInterpretation: "Two normal-function alleles (*1/*1) confer full CYP2C19 enzymatic capacity to convert clopidogrel into its active thiol metabolite. In the setting of ACS/PCI, CPIC guidelines support standard-dose clopidogrel.",
            flowStates: [
              { title: "CYP2C19 *1/*1", detail: "Two normal-function alleles" },
              { title: "Normal Activity", detail: "Full metabolic capacity" },
              { title: "Normal Activation", detail: "Adequate R-130964 thiol metabolite" },
              { title: "Optimal Response", detail: "Effective P2Y12 inhibition" }
            ]
          },
          "cyp2c19_1_2": {
            label: "CYP2C19 *1/*2",
            phenotype: "Intermediate Metabolizer",
            proteinFunction: "Decreased",
            metabolismOrTransport: "Decreased Bioactivation",
            exposureOrActivation: "Reduced active metabolite formation",
            therapeuticResponse: "Reduced (Higher residual platelet reactivity)",
            adrRisk: "Increased Risk (Ischemic events / post-PCI stent thrombosis)",
            monitoring: "Evaluate non-CYP2C19 antiplatelet alternatives in ACS/PCI; monitor for chest pain or recurrent ischemic symptoms.",
            pharmacistInterpretation: "Carrying one no-function allele (*2, splicing variant rs4244285) reduces CYP2C19 activity and impairs clopidogrel bioactivation. In patients with ACS/PCI, CPIC recommends switching to prasugrel or ticagrelor if not contraindicated.",
            flowStates: [
              { title: "CYP2C19 *1/*2", detail: "One no-function allele" },
              { title: "Decreased Activity", detail: "Reduced enzymatic capacity" },
              { title: "Reduced Activation", detail: "Lower thiol metabolite levels" },
              { title: "Elevated Ischemic Risk", detail: "Consider Ticagrelor or Prasugrel" }
            ]
          },
          "cyp2c19_2_2": {
            label: "CYP2C19 *2/*2",
            phenotype: "Poor Metabolizer",
            proteinFunction: "Severely Reduced / Absent",
            metabolismOrTransport: "Severely Reduced Bioactivation",
            exposureOrActivation: "Minimal active metabolite formation",
            therapeuticResponse: "Severely Reduced (Failure of platelet inhibition)",
            adrRisk: "High Risk (Stent thrombosis & major adverse cardiovascular events)",
            monitoring: "Avoid clopidogrel; use an alternative antiplatelet agent (prasugrel/ticagrelor) and monitor for bleeding associated with the replacement agent.",
            pharmacistInterpretation: "Two no-function alleles (*2/*2) abolish the CYP2C19 bioactivation pathway, diverting most of the dose into inactive carboxylic acid metabolites via esterases. CPIC guidelines issue a strong recommendation to avoid clopidogrel.",
            flowStates: [
              { title: "CYP2C19 *2/*2", detail: "Two no-function alleles" },
              { title: "Non-Functional Enzyme", detail: "Absent CYP2C19 activity" },
              { title: "Failed Activation", detail: "Minimal active metabolite" },
              { title: "High MACE Risk", detail: "Avoid Clopidogrel (Switch Therapy)" }
            ]
          },
          "cyp2c19_1_17": {
            label: "CYP2C19 *1/*17",
            phenotype: "Rapid Metabolizer",
            proteinFunction: "Increased (1 Increased-Function *17 Allele)",
            metabolismOrTransport: "Increased Bioactivation",
            exposureOrActivation: "Normal to increased active thiol metabolite formation; lower on-treatment platelet reactivity",
            therapeuticResponse: "Normal to Effective (Adequate platelet inhibition with standard clopidogrel 75 mg/day)",
            adrRisk: "Baseline Risk (The 2022 CPIC guideline notes no evidence of significantly increased clinical bleeding risk compared with Normal Metabolizers)",
            monitoring: "Standard antiplatelet clinical bleeding monitoring; no need to replace clopidogrel solely because of the *17 allele.",
            pharmacistInterpretation: "Carrying one increased-function *17 allele enhances CYP2C19 transcription and active metabolite formation. Per the 2022 CPIC guideline (DOI: 10.1002/cpt.2526), this increase does not establish higher clinical bleeding risk compared with Normal Metabolizers, so standard-dose clopidogrel remains recommended (Strong) in ACS/PCI.",
            flowStates: [
              { title: "CYP2C19 *1/*17", detail: "1 increased-function allele" },
              { title: "Increased Enzyme Expression", detail: "Enhanced promoter transcription" },
              { title: "Optimal Activation", detail: "Adequate/increased thiol metabolite" },
              { title: "Standard Dose (Strong)", detail: "Bleeding risk similar to Normal" }
            ]
          },
          "cyp2c19_17_17": {
            label: "CYP2C19 *17/*17",
            phenotype: "Ultrarapid Metabolizer",
            proteinFunction: "Increased (2 Increased-Function *17 Alleles)",
            metabolismOrTransport: "Increased Bioactivation",
            exposureOrActivation: "Increased active thiol metabolite formation with lower platelet reactivity",
            therapeuticResponse: "Normal to Effective (Use standard clopidogrel 75 mg/day in ACS/PCI)",
            adrRisk: "Baseline Risk (2022 CPIC clinical evidence does NOT establish an increased bleeding risk vs. Normal Metabolizers; maintain standard antiplatelet bleeding monitoring)",
            monitoring: "Standard antiplatelet class bleeding monitoring; no dose reduction or agent switch is recommended solely for Ultrarapid Metabolizer status.",
            pharmacistInterpretation: "The *17/*17 promoter variant (rs12248560) increases formation of clopidogrel's active thiol metabolite. Contrary to earlier assumptions, the 2022 CPIC guideline (DOI: 10.1002/cpt.2526) clarifies that higher active metabolite exposure does not automatically establish an increased clinical bleeding risk compared with Normal Metabolizers, so standard-dose clopidogrel is recommended (Strong) in ACS/PCI.",
            flowStates: [
              { title: "CYP2C19 *17/*17", detail: "Two increased-function alleles" },
              { title: "Increased Enzyme Expression", detail: "Enhanced promoter transcription" },
              { title: "Increased Activation", detail: "Higher thiol metabolite levels" },
              { title: "Standard Dose (CPIC Strong)", detail: "No proven excess bleeding risk" }
            ]
          }
        }
      }
    ]
  },

  "gout-allopurinol": {
    mechanismLabel: "Immune-Mediated Drug Hypersensitivity",
    genes: [
      {
        geneRoleNote: "MHC Class I antigen-presenting molecule (NOT a drug-metabolizing enzyme)",
        disclaimerNote: "Scientific note: HLA-B*58:01 is not a metabolizing enzyme. A negative result lowers HLA-B*58:01-specific SCAR risk but does NOT eliminate all risk of cutaneous or other adverse drug reactions.",
        flowSteps: [
          "HLA-B*58:01 Status",
          "MHC Class I Antigen Presentation",
          "Oxypurinol-Driven CD8+ T-Cell Activation",
          "Allopurinol Therapy Safety"
        ],
        genotypes: {
          "hlab5801_neg": {
            label: "HLA-B*58:01 Negative",
            phenotype: "Non-Carrier of HLA-B*58:01 Risk Allele",
            proteinFunction: "Normal (MHC binding groove does not specifically bind oxypurinol)",
            metabolismOrTransport: "Not Applicable (Allopurinol is still metabolized by xanthine oxidase)",
            exposureOrActivation: "Oxypurinol exposure depends on dose and renal function, not HLA-B",
            therapeuticResponse: "Normal (Dose-appropriate serum urate lowering)",
            adrRisk: "Lower Baseline Risk (Does NOT eliminate all SCAR risk)",
            monitoring: "Start at a low dose and titrate gradually; monitor serum urate and eGFR, and discontinue immediately if rash develops.",
            pharmacistInterpretation: "The patient does not carry the HLA-B*58:01 allele, conferring a lower risk of allele-specific severe cutaneous adverse reactions (SCAR). However, non-genetic factors such as renal impairment and high starting doses still contribute, so rash monitoring remains essential.",
            flowStates: [
              { title: "HLA-B*58:01 Negative", detail: "No *58:01 risk allele" },
              { title: "Standard MHC", detail: "No specific *58:01 binding triggered" },
              { title: "Immune Tolerance Preserved", detail: "Low allele-specific SCAR risk" },
              { title: "Standard Allopurinol", detail: "Gradual titration & rash monitoring" }
            ]
          },
          "hlab5801_pos": {
            label: "HLA-B*58:01 Positive",
            phenotype: "Carrier of HLA-B*58:01 Risk Allele (Heterozygous or Homozygous)",
            proteinFunction: "MHC Class I Immune Receptor Variant (Not an Enzyme)",
            metabolismOrTransport: "Unchanged (Mechanism is immune activation, not altered metabolism)",
            exposureOrActivation: "Oxypurinol interacts with HLA-B*58:01 molecules to activate cytotoxic T cells",
            therapeuticResponse: "Not Recommended (Toxicity risk outweighs therapeutic benefit)",
            adrRisk: "Highly Elevated Risk (SJS, TEN, and DRESS syndrome)",
            monitoring: "Do not initiate allopurinol; use an alternative urate-lowering therapy (e.g., febuxostat) with clinical monitoring.",
            pharmacistInterpretation: "HLA-B*58:01 is an MHC Class I immune molecule, not a drug-metabolizing enzyme. Interaction of the oxypurinol metabolite with HLA-B*58:01 triggers CD8+ T-cell activation causing epidermal necrosis (SJS/TEN) and DRESS. CPIC guidelines contraindicate allopurinol in these patients.",
            flowStates: [
              { title: "HLA-B*58:01 Positive", detail: "Carrier of ≥1 *58:01 allele" },
              { title: "Oxypurinol–HLA Binding", detail: "Antigenic complex on MHC I" },
              { title: "CD8+ T-Cell Activation", detail: "Cytokine & granulysin release" },
              { title: "High SCAR Risk", detail: "Allopurinol Contraindicated" }
            ]
          }
        }
      }
    ]
  },

  "epilepsy-carbamazepine": {
    mechanismLabel: "Immune-Mediated Drug Hypersensitivity",
    genes: [
      {
        geneRoleNote: "MHC Class I immune molecule (neither a drug-metabolizing enzyme nor an epilepsy-causing gene)",
        disclaimerNote: "Scientific note: A negative HLA-B*15:02 result does not exclude other hypersensitivity reactions (e.g., those associated with HLA-A*31:01).",
        flowSteps: [
          "HLA-B*15:02 Status",
          "MHC–Drug Complex Interaction",
          "Cytotoxic CD8+ T-Cell Activation",
          "Carbamazepine Therapy Safety"
        ],
        genotypes: {
          "hlab1502_neg": {
            label: "HLA-B*15:02 Negative",
            phenotype: "Non-Carrier of HLA-B*15:02 Allele",
            proteinFunction: "Normal (Does not carry the HLA-B*15:02 variant)",
            metabolismOrTransport: "Hepatic metabolism proceeds normally via CYP3A4 (with autoinduction)",
            exposureOrActivation: "Carbamazepine and epoxide exposure follow standard pharmacokinetics",
            therapeuticResponse: "Normal (Dose-appropriate focal seizure control)",
            adrRisk: "Lower Baseline Risk for SJS/TEN (Continue monitoring for drug rash)",
            monitoring: "Monitor for skin rash—especially during the first 8–12 weeks—as well as serum sodium and seizure control.",
            pharmacistInterpretation: "No HLA-B*15:02 risk allele detected. Carbamazepine may be considered per epilepsy indication, accompanied by counseling on early signs of cutaneous reactions because a negative test does not rule out all drug allergies.",
            flowStates: [
              { title: "HLA-B*15:02 Negative", detail: "Non-carrier of risk allele" },
              { title: "No *15:02 Binding", detail: "Standard MHC presentation" },
              { title: "No Specific SJS Trigger", detail: "Safer immune tolerability" },
              { title: "Use Standard Therapy", detail: "Monitor rash in first 12 weeks" }
            ]
          },
          "hlab1502_pos": {
            label: "HLA-B*15:02 Positive",
            phenotype: "Carrier of HLA-B*15:02 Allele",
            proteinFunction: "MHC Class I Variant Triggering Carbamazepine-Induced T-Cell Activation",
            metabolismOrTransport: "Not a metabolic defect; direct pharmacological interaction (p-i) immune mechanism",
            exposureOrActivation: "Carbamazepine interacts directly with HLA-B*15:02",
            therapeuticResponse: "Not Recommended (High risk of severe SJS/TEN)",
            adrRisk: "Highly Elevated Risk (Stevens-Johnson Syndrome / TEN)",
            monitoring: "Avoid carbamazepine and oxcarbazepine; select an alternative antiseizure medication (e.g., levetiracetam or valproic acid).",
            pharmacistInterpretation: "Carriers of HLA-B*15:02 face a markedly elevated risk of carbamazepine-induced SJS/TEN. Per CPIC guidelines, avoid carbamazepine in carbamazepine-naive patients and choose an alternative anticonvulsant.",
            flowStates: [
              { title: "HLA-B*15:02 Positive", detail: "Carrier of *15:02 allele" },
              { title: "CBZ–HLA-B*15:02 Complex", detail: "Direct T-cell receptor recognition" },
              { title: "Keratinocyte Apoptosis", detail: "T-cell cytotoxicity & granulysin" },
              { title: "High SJS/TEN Risk", detail: "Avoid Carbamazepine" }
            ]
          }
        }
      }
    ]
  },

  "all-mercaptopurine": {
    mechanismLabel: "Drug Inactivation & Active Metabolite Accumulation (Two Distinct Genes: TPMT vs. NUDT15)",
    genes: [
      {
        geneRoleNote: "Cytosolic S-methyltransferase enzyme (inactivates 6-mercaptopurine in the upstream pathway)",
        flowSteps: [
          "TPMT Genotype",
          "Thiopurine Methylation Activity",
          "Total 6-TGN Formation",
          "Myelosuppression Risk & Monitoring"
        ],
        genotypes: {
          "tpmt_1_1": {
            label: "TPMT *1/*1",
            phenotype: "Normal Metabolizer (TPMT)",
            proteinFunction: "Normal (Full thiopurine methylation capacity)",
            metabolismOrTransport: "Normal Inactivation Metabolism",
            exposureOrActivation: "Normal balance between TPMT inactivation and HPRT anabolism",
            therapeuticResponse: "Normal (Standard-dose ALL maintenance therapy)",
            adrRisk: "Baseline Risk (Continue routine complete blood count monitoring)",
            monitoring: "Routine complete blood count (CBC/ANC/platelets) per ALL protocol.",
            pharmacistInterpretation: "TPMT inactivates 6-mercaptopurine via S-methylation, limiting the fraction converted to cytotoxic 6-TGN. With TPMT *1/*1 (assuming normal NUDT15), patients can initiate standard ALL protocol dosing.",
            flowStates: [
              { title: "TPMT *1/*1", detail: "Two normal-function alleles" },
              { title: "Normal Methylation", detail: "Adequate upstream inactivation" },
              { title: "Controlled 6-TGN", detail: "No excessive accumulation" },
              { title: "Standard ALL Dose", detail: "Routine CBC monitoring" }
            ]
          },
          "tpmt_1_3a": {
            label: "TPMT *1/*3A",
            phenotype: "Intermediate Metabolizer (TPMT)",
            proteinFunction: "Decreased (~50% methylation activity)",
            metabolismOrTransport: "Decreased Methylation Inactivation",
            exposureOrActivation: "Greater fraction of 6-MP shunted via HPRT into active 6-TGN",
            therapeuticResponse: "Enhanced at full dose (Requires starting dose reduction)",
            adrRisk: "Increased Risk (Neutropenia & myelosuppression)",
            monitoring: "Reduce starting dose by 30–80% per CPIC; monitor CBC/ANC weekly during titration.",
            pharmacistInterpretation: "The TPMT*3A allele (harboring c.460G>A and c.719A>G) is non-functional. Reduced TPMT methylation increases active 6-TGN formation, requiring a lower starting dose to preserve antileukemic efficacy without severe hematologic toxicity.",
            flowStates: [
              { title: "TPMT *1/*3A", detail: "One no-function allele" },
              { title: "Decreased Methylation", detail: "Reduced thiopurine inactivation" },
              { title: "Elevated 6-TGN", detail: "Higher active nucleotide exposure" },
              { title: "Starting Dose Reduction", detail: "Close ANC & platelet monitoring" }
            ]
          },
          "tpmt_3a_3a": {
            label: "TPMT *3A/*3A",
            phenotype: "Poor Metabolizer (TPMT)",
            proteinFunction: "Severely Reduced / Completely Deficient",
            metabolismOrTransport: "Failed Methylation Inactivation",
            exposureOrActivation: "Extreme accumulation of cytotoxic 6-TGN metabolites",
            therapeuticResponse: "Severe Toxicity at Standard Dose (Requires ultra-low dosing)",
            adrRisk: "Very High Risk (Life-threatening pancytopenia)",
            monitoring: "Drastically reduce dose (~10% of standard daily dose, given 3×/week in ALL) with intensive CBC monitoring.",
            pharmacistInterpretation: "Complete TPMT deficiency shunts nearly the entire 6-MP dose into active 6-TGN formation. In ALL, CPIC recommends drastic dose reduction (~10% of standard dose given three times weekly) rather than full dosing, which causes fatal pancytopenia.",
            flowStates: [
              { title: "TPMT *3A/*3A", detail: "Two no-function alleles" },
              { title: "Methylation Deficiency", detail: "TPMT inactivation pathway absent" },
              { title: "Massive 6-TGN Accumulation", detail: "Bone marrow DNA incorporation" },
              { title: "Severe Pancytopenia", detail: "Drastic dose reduction + strict CBC" }
            ]
          }
        }
      },
      {
        geneRoleNote: "Downstream nucleotide pyrophosphatase enzyme (hydrolyzes active 6-TGTP to inactive 6-TGMP — distinct from TPMT)",
        flowSteps: [
          "NUDT15 Genotype",
          "Active 6-TGTP Hydrolysis",
          "6-TGTP DNA/RNA Incorporation",
          "Myelosuppression Risk & Monitoring"
        ],
        genotypes: {
          "nudt15_1_1": {
            label: "NUDT15 *1/*1",
            phenotype: "Normal Metabolizer (NUDT15)",
            proteinFunction: "Normal (Effective hydrolysis of active 6-TGTP)",
            metabolismOrTransport: "Normal Downstream Detoxification",
            exposureOrActivation: "Intracellular 6-TGTP maintained within the therapeutic range",
            therapeuticResponse: "Normal (Standard starting dose if TPMT is also normal)",
            adrRisk: "Baseline Risk",
            monitoring: "Monitor routine complete blood counts per maintenance chemotherapy schedule.",
            pharmacistInterpretation: "Unlike TPMT, which methylates thiopurines upstream, NUDT15 acts downstream by hydrolyzing active 6-TGTP before DNA incorporation. Normal NUDT15 function preserves bone marrow homeostasis.",
            flowStates: [
              { title: "NUDT15 *1/*1", detail: "Two normal-function alleles" },
              { title: "Normal 6-TGTP Hydrolysis", detail: "Conversion of 6-TGTP → 6-TGMP" },
              { title: "Controlled Incorporation", detail: "Minimal healthy DNA damage" },
              { title: "Standard Tolerance", detail: "Routine CBC monitoring" }
            ]
          },
          "nudt15_1_3": {
            label: "NUDT15 *1/*3",
            phenotype: "Intermediate Metabolizer (NUDT15)",
            proteinFunction: "Decreased (*3 variant rs116855232 impairs enzyme stability)",
            metabolismOrTransport: "Decreased 6-TGTP Hydrolysis",
            exposureOrActivation: "Intracellular active 6-TGTP fraction rises even if total erythrocyte 6-TGN appears unremarkable",
            therapeuticResponse: "Enhanced at full dose (Requires starting dose reduction)",
            adrRisk: "Increased Risk (Early neutropenia and alopecia)",
            monitoring: "Reduce starting dose by 30–80% per CPIC; monitor ANC and platelets weekly.",
            pharmacistInterpretation: "NUDT15*3 (c.415C>T) is highly clinically relevant in Asian and Hispanic populations. Because NUDT15 specifically hydrolyzes active 6-TGTP, reduced activity causes substantial hematologic toxicity that may not be fully captured by total 6-TGN levels alone.",
            flowStates: [
              { title: "NUDT15 *1/*3", detail: "One no-function allele" },
              { title: "Decreased Hydrolysis", detail: "Slower 6-TGTP breakdown" },
              { title: "Increased DNA Incorporation", detail: "Hematopoietic cell stress" },
              { title: "Starting Dose Reduction", detail: "Weekly ANC & CBC monitoring" }
            ]
          },
          "nudt15_3_3": {
            label: "NUDT15 *3/*3",
            phenotype: "Poor Metabolizer (NUDT15)",
            proteinFunction: "Severely Reduced / Loss of Function",
            metabolismOrTransport: "Failed 6-TGTP Hydrolysis",
            exposureOrActivation: "High accumulation of active 6-TGTP/TdGTP incorporated into DNA/RNA",
            therapeuticResponse: "Severe Intolerance at Standard Dose",
            adrRisk: "Very High Risk (Early severe pancytopenia & febrile neutropenia)",
            monitoring: "Drastically lower starting dose (~10 mg/m²/day or ~10% of standard dose per CPIC) with intensive CBC monitoring.",
            pharmacistInterpretation: "NUDT15 Poor Metabolizers fail to inactivate active 6-TGTP and are highly susceptible to early severe myelosuppression. Drastic dose reduction and evaluation for concurrent TPMT deficiency are required.",
            flowStates: [
              { title: "NUDT15 *3/*3", detail: "Two no-function alleles" },
              { title: "Absent Hydrolysis", detail: "6-TGTP remains in active form" },
              { title: "Massive DNA Incorporation", detail: "Bone marrow precursor apoptosis" },
              { title: "Severe Pancytopenia", detail: "Drastic dose reduction + strict CBC" }
            ]
          }
        }
      }
    ]
  },

  "ibd-azathioprine": {
    mechanismLabel: "Drug Inactivation & Immunosuppression (TPMT & NUDT15 in Non-Malignant Conditions)",
    genes: [
      {
        geneRoleNote: "S-methyltransferase enzyme (inactivates 6-MP derived from azathioprine conversion)",
        flowSteps: [
          "TPMT Genotype",
          "Thiopurine Methylation",
          "6-TGN Exposure",
          "IBD Therapy Safety"
        ],
        genotypes: {
          "ibd_tpmt_norm": {
            label: "TPMT *1/*1",
            phenotype: "Normal Metabolizer",
            proteinFunction: "Normal",
            metabolismOrTransport: "Normal TPMT Inactivation",
            exposureOrActivation: "6-TGN exposure within target immunosuppressive range",
            therapeuticResponse: "Normal (IBD remission maintenance)",
            adrRisk: "Baseline Risk",
            monitoring: "Periodic CBC and liver function tests per IBD protocol.",
            pharmacistInterpretation: "Normal TPMT function permits standard-dose azathioprine initiation with routine peripheral blood count monitoring.",
            flowStates: [
              { title: "TPMT *1/*1", detail: "Normal function" },
              { title: "Normal Methylation", detail: "Balanced detoxification" },
              { title: "Adequate 6-TGN", detail: "Effective immunomodulation" },
              { title: "Standard IBD Dose", detail: "Monitor CBC & LFTs" }
            ]
          },
          "ibd_tpmt_int": {
            label: "TPMT *1/*3A",
            phenotype: "Intermediate Metabolizer",
            proteinFunction: "Decreased",
            metabolismOrTransport: "Decreased Methylation",
            exposureOrActivation: "Elevated 6-TGN concentrations",
            therapeuticResponse: "Requires 30–80% starting dose reduction",
            adrRisk: "Increased Risk (Early leukopenia)",
            monitoring: "Reduce starting dose by 30–80% and check CBC every 1–2 weeks at therapy initiation.",
            pharmacistInterpretation: "Reduced TPMT activity leads to 6-TGN accumulation. Lowering the starting dose reduces leukopenia risk while maintaining intestinal inflammation control.",
            flowStates: [
              { title: "TPMT *1/*3A", detail: "Heterozygous no-function" },
              { title: "Decreased Methylation", detail: "Reduced inactivation clearance" },
              { title: "Elevated 6-TGN", detail: "Higher bone marrow exposure" },
              { title: "Reduce Dose 30–80%", detail: "Monitor CBC every 1–2 weeks" }
            ]
          },
          "ibd_tpmt_poor": {
            label: "TPMT *3A/*3A",
            phenotype: "Poor Metabolizer",
            proteinFunction: "Severely Reduced / Absent",
            metabolismOrTransport: "Failed Methylation",
            exposureOrActivation: "Extreme 6-TGN accumulation",
            therapeuticResponse: "Not Recommended in IBD (Select non-thiopurine therapy)",
            adrRisk: "Very High Risk (Severe pancytopenia)",
            monitoring: "In non-malignant conditions (IBD), switch to an alternative non-thiopurine therapy per CPIC.",
            pharmacistInterpretation: "Unlike ALL, where ultra-low-dose thiopurines remain essential, in non-malignant conditions such as IBD CPIC recommends selecting a non-thiopurine immunosuppressant or biologic.",
            flowStates: [
              { title: "TPMT *3A/*3A", detail: "Severe deficiency" },
              { title: "Absent Methylation", detail: "No TPMT detoxification" },
              { title: "Very High 6-TGN", detail: "Severe bone marrow toxicity" },
              { title: "Switch to Non-Thiopurine", detail: "CPIC recommendation in IBD" }
            ]
          }
        }
      },
      {
        geneRoleNote: "Active thioguanine nucleotide hydrolase enzyme (6-TGTP → 6-TGMP)",
        flowSteps: [
          "NUDT15 Genotype",
          "6-TGTP Hydrolysis",
          "Intracellular Active Exposure",
          "IBD Therapy Safety"
        ],
        genotypes: {
          "ibd_nudt_norm": {
            label: "NUDT15 *1/*1",
            phenotype: "Normal Metabolizer",
            proteinFunction: "Normal",
            metabolismOrTransport: "Normal 6-TGTP Hydrolysis",
            exposureOrActivation: "Controlled 6-TGTP levels",
            therapeuticResponse: "Normal",
            adrRisk: "Baseline Risk",
            monitoring: "Periodic CBC and liver function monitoring.",
            pharmacistInterpretation: "Normal NUDT15 function maintains balanced active 6-TGTP levels, allowing standard dosing if TPMT is also normal.",
            flowStates: [
              { title: "NUDT15 *1/*1", detail: "Normal" },
              { title: "Normal Hydrolysis", detail: "Controlled 6-TGTP" },
              { title: "Baseline Toxicity Risk", detail: "Controlled DNA incorporation" },
              { title: "Standard IBD Dose", detail: "Routine CBC monitoring" }
            ]
          },
          "ibd_nudt_poor": {
            label: "NUDT15 *3/*3",
            phenotype: "Poor Metabolizer",
            proteinFunction: "Severely Reduced / Absent",
            metabolismOrTransport: "Failed 6-TGTP Hydrolysis",
            exposureOrActivation: "High accumulation of active 6-TGTP",
            therapeuticResponse: "Avoid Azathioprine in IBD",
            adrRisk: "Very High Risk (Severe leukopenia & early alopecia)",
            monitoring: "Use an alternative non-thiopurine immunosuppressant or biologic agent.",
            pharmacistInterpretation: "Failure of NUDT15-mediated 6-TGTP hydrolysis triggers severe hematologic toxicity in IBD; CPIC guidelines recommend a non-thiopurine agent.",
            flowStates: [
              { title: "NUDT15 *3/*3", detail: "Two no-function alleles" },
              { title: "Failed Hydrolysis", detail: "6-TGTP remains uninactivated" },
              { title: "Hematologic Toxicity", detail: "Early severe leukopenia" },
              { title: "Switch to Non-Thiopurine", detail: "Avoid Azathioprine" }
            ]
          }
        }
      }
    ]
  },

  "simvastatin-myopathy": {
    mechanismLabel: "Drug Transport (Hepatic Uptake Transporter)",
    genes: [
      {
        geneRoleNote: "Hepatic influx transporter OATP1B1 (not a cytochrome P450 enzyme)",
        flowSteps: [
          "SLCO1B1 Genotype",
          "OATP1B1 Transporter Function",
          "Hepatic Uptake vs. Plasma Exposure",
          "Statin Myopathy Risk"
        ],
        genotypes: {
          "slco_tt": {
            label: "SLCO1B1 c.521TT (*1/*1)",
            phenotype: "Normal Function",
            proteinFunction: "Normal",
            metabolismOrTransport: "Normal OATP1B1 Hepatic Uptake",
            exposureOrActivation: "Normal systemic plasma simvastatin acid concentration",
            therapeuticResponse: "Normal (Optimal LDL-C lowering)",
            adrRisk: "Baseline Myopathy Risk",
            monitoring: "Monitor lipid profile and routinely assess for muscle pain symptoms.",
            pharmacistInterpretation: "The OATP1B1 transporter mediates entry of simvastatin acid into hepatocytes for HMG-CoA reductase targeting and clearance. Normal function keeps skeletal muscle exposure low.",
            flowStates: [
              { title: "SLCO1B1 c.521TT", detail: "Normal transporter function" },
              { title: "Optimal OATP1B1", detail: "Efficient hepatocyte influx" },
              { title: "Normal Plasma Levels", detail: "Minimal skeletal muscle exposure" },
              { title: "Low Myopathy Risk", detail: "Standard dose per indication" }
            ]
          },
          "slco_tc": {
            label: "SLCO1B1 c.521TC (*1/*5)",
            phenotype: "Decreased Function",
            proteinFunction: "Decreased",
            metabolismOrTransport: "Decreased Hepatic Uptake Transport",
            exposureOrActivation: "Increased systemic plasma simvastatin acid exposure",
            therapeuticResponse: "Normal to slightly reduced (More drug retained in systemic circulation)",
            adrRisk: "Increased Risk (Myalgia & myopathy, especially at doses >20 mg)",
            monitoring: "Consider an alternative statin (pravastatin/rosuvastatin) or limit simvastatin to ≤20 mg/day; check CK if symptomatic.",
            pharmacistInterpretation: "One copy of the c.521T>C variant reduces OATP1B1 transport activity, leaving more simvastatin acid in systemic circulation and increasing skeletal muscle exposure.",
            flowStates: [
              { title: "SLCO1B1 c.521TC", detail: "One decreased-function allele" },
              { title: "Decreased OATP1B1", detail: "Reduced hepatic uptake" },
              { title: "Higher Systemic Exposure", detail: "Elevated circulating statin levels" },
              { title: "Increased Myopathy Risk", detail: "Limit ≤20 mg or switch statin" }
            ]
          },
          "slco_cc": {
            label: "SLCO1B1 c.521CC (*5/*5)",
            phenotype: "Poor Function",
            proteinFunction: "Severely Reduced",
            metabolismOrTransport: "Severely Reduced Hepatic Uptake Transport",
            exposureOrActivation: "Markedly elevated systemic plasma simvastatin acid exposure",
            therapeuticResponse: "Avoid Simvastatin (Select an alternative statin)",
            adrRisk: "High Risk (Severe myopathy & rhabdomyolysis)",
            monitoring: "Avoid simvastatin; use an alternative such as rosuvastatin or pravastatin with monitoring for muscle symptoms.",
            pharmacistInterpretation: "Two copies of the c.521T>C variant markedly impair OATP1B1-mediated hepatic clearance, driving high plasma concentrations and rhabdomyolysis risk. CPIC guidelines recommend switching to an alternative statin.",
            flowStates: [
              { title: "SLCO1B1 c.521CC", detail: "Homozygous decreased function" },
              { title: "Severe OATP1B1 Deficit", detail: "Sharply impaired hepatic uptake" },
              { title: "Systemic Accumulation", detail: "Very high myocyte exposure" },
              { title: "High Myopathy Risk", detail: "Avoid Simvastatin" }
            ]
          }
        }
      }
    ]
  },

  "breast-ovarian-cancer": {
    mechanismLabel: "Targeted Therapy & Synthetic Lethality",
    genes: [
      {
        geneRoleNote: "Double-strand DNA repair tumor suppressor genes (HRR) & targeted therapy selection biomarker",
        flowSteps: [
          "BRCA1/2 Variant Status",
          "HRR DNA Repair Pathway",
          "PARP Inhibition Effect (Olaparib)",
          "Targeted Tumor Response"
        ],
        genotypes: {
          "brca_path": {
            label: "Pathogenic BRCA1/2 Variant (HRD Positive)",
            phenotype: "Homologous Recombination Repair (HRR) Deficiency",
            proteinFunction: "Loss of Double-Strand DNA Repair Function in Tumor Cells",
            metabolismOrTransport: "Not Applicable (BRCA is not an olaparib-metabolizing enzyme; metabolism is via CYP3A4)",
            exposureOrActivation: "Tumor cells are highly vulnerable to PARP trapping on DNA",
            therapeuticResponse: "Markedly Increased (Synthetic lethality sensitivity to olaparib)",
            adrRisk: "Drug-Class Adverse Effect Risk (Anemia, fatigue, neutropenia)",
            monitoring: "Monthly CBC for anemia/neutropenia/thrombocytopenia and avoid strong CYP3A inhibitors or inducers.",
            pharmacistInterpretation: "BRCA1/2-deficient tumor cells cannot repair double-strand DNA breaks induced by PARP trapping, leading to selective apoptosis (synthetic lethality). This is a biomarker-guided targeted therapy rather than a CPIC guideline pair.",
            flowStates: [
              { title: "Pathogenic BRCA1/2", detail: "Tumor HRR deficiency" },
              { title: "HRR Pathway Inactive", detail: "Cells depend on PARP" },
              { title: "Olaparib PARP Trapping", detail: "Double-strand breaks accumulate" },
              { title: "Synthetic Lethality", detail: "Candidate for Olaparib therapy" }
            ]
          },
          "brca_wt": {
            label: "BRCA1/2 Wild-Type (HR Proficient)",
            phenotype: "Intact HRR DNA Repair Pathway",
            proteinFunction: "Normal (Functional HRR DNA repair)",
            metabolismOrTransport: "Not Applicable",
            exposureOrActivation: "Tumor cells remain able to repair DNA breaks induced by PARP inhibition",
            therapeuticResponse: "Reduced / Limited (Relative resistance to PARP monotherapy)",
            adrRisk: "Drug Adverse Effect Exposure Without Optimal Targeted Benefit",
            monitoring: "Consider non-PARP chemotherapy or oncology regimens guided by receptor status and stage.",
            pharmacistInterpretation: "When BRCA1/2 is wild-type without HRD, the tumor HRR pathway remains intact, rendering olaparib monotherapy generally less effective.",
            flowStates: [
              { title: "BRCA1/2 Wild-Type", detail: "Intact HRR function" },
              { title: "Active DNA Repair", detail: "RAD51 restores double-strand breaks" },
              { title: "No Synthetic Lethality", detail: "Tumor cells survive" },
              { title: "Limited Benefit", detail: "Prioritize non-PARP regimen" }
            ]
          }
        }
      }
    ]
  },

  "cystic-fibrosis": {
    mechanismLabel: "Targeted Ion-Channel Modulator Therapy",
    genes: [
      {
        geneRoleNote: "Epithelial chloride ion channel gene (disease-causing gene and direct drug target)",
        flowSteps: [
          "CFTR Variant Class",
          "Chloride Channel Localization & Gating",
          "Ivacaftor Potentiator Action",
          "Mucosal Physiological Impact"
        ],
        genotypes: {
          "cftr_g551d": {
            label: "CFTR G551D (≥1 Allele — Class III)",
            phenotype: "Chloride Channel Gating Defect (Ivacaftor-Responsive)",
            proteinFunction: "Channel Embedded in Membrane but Gate Remains Closed",
            metabolismOrTransport: "Not Applicable (CFTR is the drug target, not a metabolizing enzyme)",
            exposureOrActivation: "Ivacaftor binds directly to open the CFTR channel gate at the cell membrane",
            therapeuticResponse: "Significantly Increased (Restoration of chloride transport & drop in sweat chloride)",
            adrRisk: "Modulator Class Adverse Effect Risk (Monitor hepatic transaminases & ocular lens)",
            monitoring: "Sweat chloride test, FEV1 spirometry, periodic ALT/AST, and administration with fat-containing food.",
            pharmacistInterpretation: "In Class III gating mutations such as G551D, CFTR protein reaches the apical cell surface. Ivacaftor potentiates channel opening, meaningfully restoring chloride ion transport and mucus hydration.",
            flowStates: [
              { title: "CFTR G551D (Class III)", detail: "Channel present at apical membrane" },
              { title: "Channel Gate Closed", detail: "ATP-dependent gating defect" },
              { title: "Ivacaftor Potentiation", detail: "Increases channel open probability" },
              { title: "High Clinical Response", detail: "Ivacaftor monotherapy per CPIC" }
            ]
          },
          "cftr_f508del": {
            label: "CFTR F508del Homozygous (Class II)",
            phenotype: "Protein Folding & Trafficking Defect",
            proteinFunction: "Protein Retained/Degraded in the Endoplasmic Reticulum",
            metabolismOrTransport: "Not Applicable",
            exposureOrActivation: "Too few channels reach the apical membrane for ivacaftor monotherapy",
            therapeuticResponse: "Severely Reduced to Ivacaftor Monotherapy (Requires corrector combination)",
            adrRisk: "Adverse Effect Exposure Without Adequate Benefit on Monotherapy",
            monitoring: "Use a corrector + potentiator combination regimen (e.g., elexacaftor/tezacaftor/ivacaftor).",
            pharmacistInterpretation: "F508del causes protein misfolding so almost no CFTR channels reach the cell membrane for ivacaftor monotherapy to open. Folding corrector drugs are required first.",
            flowStates: [
              { title: "F508del Homozygous", detail: "Class II mutation" },
              { title: "Intracellular Degradation", detail: "Channel fails to reach apical membrane" },
              { title: "Insufficient Monotherapy Target", detail: "Ivacaftor alone is inadequate" },
              { title: "Combination Therapy Needed", detail: "Corrector + Potentiator" }
            ]
          },
          "cftr_w1282x": {
            label: "CFTR W1282X Biallelic (Class I Nonsense)",
            phenotype: "Absent Synthesis of Full-Length Channel Protein",
            proteinFunction: "Loss of Functional CFTR Protein Synthesis",
            metabolismOrTransport: "Not Applicable",
            exposureOrActivation: "No CFTR protein target available for modulation",
            therapeuticResponse: "No Response to Small-Molecule Modulators",
            adrRisk: "Drug Risk Exposure Without Clinical Benefit",
            monitoring: "Prioritize airway clearance therapy, mucolytics, pancreatic enzymes, and infection management.",
            pharmacistInterpretation: "Class I premature stop codon mutations prevent synthesis of complete CFTR channels, leaving conventional potentiators and correctors without a target protein substrate.",
            flowStates: [
              { title: "W1282X Nonsense", detail: "Class I mutation" },
              { title: "No CFTR Protein", detail: "Prematurely terminated synthesis" },
              { title: "No Drug Target", detail: "Ivacaftor cannot act" },
              { title: "Symptomatic Therapy", detail: "Mucolytics & standard care" }
            ]
          }
        }
      }
    ]
  },

  "pain-codeine": {
    mechanismLabel: "Opioid Prodrug Bioactivation",
    genes: [
      {
        geneRoleNote: "Hepatic O-demethylation enzyme that converts the prodrug codeine into active morphine",
        flowSteps: [
          "CYP2D6 Genotype",
          "CYP2D6 Enzyme Activity",
          "Codeine → Morphine Conversion",
          "Analgesic Effect vs. Respiratory Safety"
        ],
        genotypes: {
          "cyp2d6_cod_nm": {
            label: "CYP2D6 *1/*1",
            phenotype: "Normal Metabolizer",
            proteinFunction: "Normal",
            metabolismOrTransport: "Normal Prodrug Bioactivation",
            exposureOrActivation: "Measured conversion of codeine to active morphine (~5–10% O-demethylation pathway)",
            therapeuticResponse: "Normal (Label-expected analgesic effect)",
            adrRisk: "Baseline Opioid Risk (Constipation, mild sedation)",
            monitoring: "Monitor pain scores, level of consciousness, and respiratory rate; observe pediatric age restrictions.",
            pharmacistInterpretation: "Normal CYP2D6 converts a controlled fraction of codeine into morphine, which mediates the primary analgesic effect.",
            flowStates: [
              { title: "CYP2D6 *1/*1", detail: "Normal enzyme activity" },
              { title: "Normal O-Demethylation", detail: "Functional CYP2D6 pathway" },
              { title: "Adequate Morphine Formed", detail: "Optimal mu-receptor binding" },
              { title: "Label-Expected Analgesia", detail: "Standard opioid monitoring" }
            ]
          },
          "cyp2d6_cod_pm": {
            label: "CYP2D6 *4/*4",
            phenotype: "Poor Metabolizer",
            proteinFunction: "Non-Functional",
            metabolismOrTransport: "Failed Prodrug Bioactivation",
            exposureOrActivation: "Active morphine formation is virtually zero",
            therapeuticResponse: "Severely Reduced (Analgesic failure)",
            adrRisk: "Risk of Inadequate Pain Control & Non-Analgesic Adverse Effects",
            monitoring: "Avoid codeine (and tramadol); use non-opioid analgesics or opioids not requiring CYP2D6 activation.",
            pharmacistInterpretation: "Without CYP2D6 activity, codeine remains an inactive prodrug with very low mu-receptor affinity, resulting in poor pain control. CPIC recommends avoiding codeine.",
            flowStates: [
              { title: "CYP2D6 *4/*4", detail: "Two no-function alleles" },
              { title: "Absent Enzyme Activity", detail: "No CYP2D6 O-demethylation" },
              { title: "No Morphine Formed", detail: "Prodrug fails to activate" },
              { title: "Analgesic Failure", detail: "Switch to non-CYP2D6 analgesic" }
            ]
          },
          "cyp2d6_cod_um": {
            label: "CYP2D6 *1/*1xN (Gene Duplication)",
            phenotype: "Ultrarapid Metabolizer",
            proteinFunction: "Increased (Gene Copy Multiplication)",
            metabolismOrTransport: "Excessive Prodrug Bioactivation",
            exposureOrActivation: "Rapid surge in active morphine formation",
            therapeuticResponse: "Excessive Toxic Opioid Exposure",
            adrRisk: "Very High Risk (Severe sedation & fatal respiratory depression)",
            monitoring: "CONTRAINDICATED for codeine; use an alternative non-CYP2D6 analgesic.",
            pharmacistInterpretation: "Functional CYP2D6 gene duplication accelerates conversion of codeine to morphine, precipitating acute morphine toxicity and respiratory depression—particularly in children and breastfeeding infants.",
            flowStates: [
              { title: "CYP2D6 *1/*1xN", detail: "Extra functional gene copies" },
              { title: "Very High Activity", detail: "Accelerated O-demethylation" },
              { title: "Active Morphine Surge", detail: "Excessive CNS opioid concentration" },
              { title: "Respiratory Depression Risk", detail: "Codeine CONTRAINDICATED" }
            ]
          }
        }
      }
    ]
  },

  "g6pd-rasburicase": {
    mechanismLabel: "Genetic Susceptibility to Oxidative Toxicity",
    genes: [
      {
        geneRoleNote: "Erythrocyte antioxidant defense enzyme (not a rasburicase-metabolizing enzyme)",
        flowSteps: [
          "G6PD Enzyme Status",
          "Erythrocyte NADPH / Glutathione Capacity",
          "Rasburicase-Derived H2O2 Oxidative Stress",
          "Hemolysis Risk & Action"
        ],
        genotypes: {
          "g6pd_norm": {
            label: "G6PD Normal (Wild-Type)",
            phenotype: "Normal G6PD Enzyme Activity",
            proteinFunction: "Normal (Adequate NADPH/GSH generation)",
            metabolismOrTransport: "Not Applicable (Rasburicase is cleared by proteolytic degradation)",
            exposureOrActivation: "H2O2 generated from uric acid oxidation is neutralized by the erythrocyte glutathione system",
            therapeuticResponse: "Normal (Rapid urate reduction in tumor lysis syndrome)",
            adrRisk: "Baseline Risk (Monitor for recombinant protein hypersensitivity reactions)",
            monitoring: "Monitor serum uric acid (blood samples kept on ice) and signs of infusion reactions.",
            pharmacistInterpretation: "Erythrocytes with normal G6PD activity neutralize the hydrogen peroxide generated when rasburicase oxidizes uric acid to allantoin.",
            flowStates: [
              { title: "G6PD Normal", detail: "Intact pentose phosphate pathway" },
              { title: "Sufficient NADPH & GSH", detail: "Erythrocyte antioxidants ready" },
              { title: "H2O2 Neutralized", detail: "Red blood cell membrane protected" },
              { title: "Safe per Indication", detail: "Monitor urate & infusion reactions" }
            ]
          },
          "g6pd_def": {
            label: "G6PD Deficient (e.g., A- / Mediterranean Variant)",
            phenotype: "G6PD Deficiency",
            proteinFunction: "Severely Reduced / Deficient",
            metabolismOrTransport: "Not Applicable (Erythrocyte oxidative susceptibility)",
            exposureOrActivation: "Rasburicase-derived H2O2 cannot be detoxified, damaging hemoglobin and red cell membranes",
            therapeuticResponse: "Absolute Contraindication (Severe hemolysis hazard)",
            adrRisk: "Very High Risk (Acute intravascular hemolytic anemia & methemoglobinemia)",
            monitoring: "Do not administer rasburicase; use aggressive hydration and allopurinol (check HLA-B*58:01 when relevant).",
            pharmacistInterpretation: "Oxidation of uric acid by rasburicase releases H2O2. Without sufficient NADPH/GSH in G6PD deficiency, massive hemolysis and methemoglobinemia ensue. Both CPIC guidelines and the FDA contraindicate rasburicase in G6PD deficiency.",
            flowStates: [
              { title: "G6PD Deficient", detail: "Erythrocyte G6PD activity deficit" },
              { title: "Low NADPH & GSH", detail: "Antioxidant capacity fails" },
              { title: "H2O2 Oxidative Overload", detail: "Membrane peroxidation & Hb oxidation" },
              { title: "Severe Acute Hemolysis", detail: "Rasburicase CONTRAINDICATED" }
            ]
          }
        }
      }
    ]
  },

  "fluorouracil-toxicity": {
    mechanismLabel: "Drug Catabolism & Toxicity Susceptibility (Catabolic Inactivation)",
    genes: [
      {
        geneRoleNote: "Rate-limiting catabolic enzyme inactivating >80% of the 5-fluorouracil dose",
        flowSteps: [
          "DPYD Activity Score",
          "DPD Catabolic Capacity",
          "Systemic 5-FU Exposure",
          "Toxicity Risk & Adjustment"
        ],
        genotypes: {
          "dpyd_norm": {
            label: "DPYD Normal (Activity Score 2.0)",
            phenotype: "Normal Metabolizer",
            proteinFunction: "Normal",
            metabolismOrTransport: "Normal Catabolic Inactivation",
            exposureOrActivation: "Normal hepatic 5-FU clearance (~80–85% inactivated)",
            therapeuticResponse: "Normal (Standard chemotherapy regimen)",
            adrRisk: "Baseline Chemotherapy Toxicity Risk",
            monitoring: "Routine CBC, oral mucosa inspection, and bowel habit review before each cycle.",
            pharmacistInterpretation: "Full DPD activity inactivates the majority of the 5-FU dose in a controlled manner, allowing standard dosing with routine chemotherapy monitoring.",
            flowStates: [
              { title: "DPYD AS = 2.0", detail: "Two normal-function alleles" },
              { title: "Full DPD Catabolism", detail: ">80% of dose inactivated" },
              { title: "Standard 5-FU Exposure", detail: "Balanced cytotoxic anabolites" },
              { title: "Full 100% Dose", detail: "Routine CBC monitoring" }
            ]
          },
          "dpyd_int": {
            label: "DPYD c.1905+1G>A Heterozygous (AS 1.0)",
            phenotype: "Intermediate Metabolizer",
            proteinFunction: "Decreased (~50%)",
            metabolismOrTransport: "Decreased Catabolic Inactivation",
            exposureOrActivation: "Substantially elevated systemic exposure to 5-FU and cytotoxic metabolites",
            therapeuticResponse: "Requires a 50% starting dose reduction to balance efficacy and safety",
            adrRisk: "High Risk (Severe neutropenia, mucositis, diarrhea)",
            monitoring: "Reduce starting dose by 50% per CPIC and assess Cycle 1 toxicity before any titration.",
            pharmacistInterpretation: "One no-function DPYD allele significantly reduces 5-FU clearance. A 50% starting dose reduction helps prevent life-threatening Grade 3–4 toxicity.",
            flowStates: [
              { title: "DPYD AS = 1.0", detail: "One no-function allele" },
              { title: "Decreased Catabolism", detail: "DPD capacity cut in half" },
              { title: "Elevated 5-FU Exposure", detail: "More drug routed to cytotoxic pathway" },
              { title: "50% Dose Reduction", detail: "Titrate based on clinical tolerance" }
            ]
          },
          "dpyd_poor": {
            label: "DPYD *2A/*2A (AS 0)",
            phenotype: "Poor Metabolizer",
            proteinFunction: "Non-Functional (Complete Deficiency)",
            metabolismOrTransport: "Failed Catabolic Inactivation",
            exposureOrActivation: "Extreme systemic 5-FU accumulation with markedly prolonged half-life",
            therapeuticResponse: "Contraindicated (Risk of fatal toxicity)",
            adrRisk: "Very High Risk (Fatal myelosuppression, severe mucositis, hemorrhagic diarrhea)",
            monitoring: "Avoid all fluoropyrimidines (5-FU, capecitabine, tegafur); select a non-fluoropyrimidine regimen.",
            pharmacistInterpretation: "Complete DPD deficiency blocks the primary elimination pathway of 5-FU, making both standard and reduced doses potentially fatal. CPIC recommends complete avoidance of fluoropyrimidines.",
            flowStates: [
              { title: "DPYD AS = 0", detail: "Complete DPD deficiency" },
              { title: "Absent Catabolism", detail: "No hepatic inactivation" },
              { title: "Massive 5-FU Accumulation", detail: "Extreme exposure of healthy tissues" },
              { title: "Avoid 5-FU / Capecitabine", detail: "Use an alternative regimen" }
            ]
          }
        }
      }
    ]
  },

  "transplant-tacrolimus": {
    mechanismLabel: "First-Pass Metabolism & Drug Clearance (Drug Metabolism & TDM)",
    genes: [
      {
        geneRoleNote: "Hepatic and enterocyte metabolizing enzyme (expressers require higher starting doses + TDM)",
        flowSteps: [
          "CYP3A5 Genotype",
          "CYP3A5 Enzyme Expression",
          "Tacrolimus Clearance",
          "Starting Dose Strategy & TDM"
        ],
        genotypes: {
          "cyp3a5_3_3": {
            label: "CYP3A5 *3/*3",
            phenotype: "CYP3A5 Non-Expresser (Poor Metabolizer)",
            proteinFunction: "Does Not Express CYP3A5 (Relies on CYP3A4)",
            metabolismOrTransport: "Slower Clearance (Standard Label Dosing Reference)",
            exposureOrActivation: "Achieves target whole-blood trough concentrations at standard starting doses",
            therapeuticResponse: "Normal at Standard Label Dose",
            adrRisk: "Baseline Risk (Watch for concentration spikes with CYP3A4 inhibitors such as voriconazole)",
            monitoring: "Whole-blood trough therapeutic drug monitoring (TDM), serum creatinine, K+, Mg2+, and blood glucose.",
            pharmacistInterpretation: "Notably in tacrolimus pharmacogenomics, the non-expresser status (*3/*3) is the most common reference phenotype upon which standard clinical starting doses are based.",
            flowStates: [
              { title: "CYP3A5 *3/*3", detail: "Non-expresser (splicing defect)" },
              { title: "No CYP3A5 Activity", detail: "Metabolism via CYP3A4" },
              { title: "Reference Standard Clearance", detail: "Target troughs reached on standard dose" },
              { title: "Standard Starting Dose + TDM", detail: "Monitor renal function & troughs" }
            ]
          },
          "cyp3a5_1_3": {
            label: "CYP3A5 *1/*3",
            phenotype: "Intermediate Metabolizer (Expresser)",
            proteinFunction: "Expresses Functional CYP3A5 (1 Allele)",
            metabolismOrTransport: "Increased Clearance",
            exposureOrActivation: "Whole-blood trough concentrations tend to be lower (subtherapeutic) on standard doses",
            therapeuticResponse: "Risk of Early Acute Rejection if Starting Dose Is Not Increased",
            adrRisk: "Risk of Early Subtherapeutic Exposure (Without TDM guidance and higher initial dosing)",
            monitoring: "Increase starting dose to 1.5–2× standard dose (max 0.3 mg/kg/day) with intensive TDM.",
            pharmacistInterpretation: "The *1 allele restores CYP3A5 expression in the gut and liver, accelerating tacrolimus clearance. CPIC recommends a higher starting dose within safe limits accompanied by TDM confirmation.",
            flowStates: [
              { title: "CYP3A5 *1/*3", detail: "Carries 1 expresser allele (*1)" },
              { title: "Active CYP3A5 Expression", detail: "Increased gut & hepatic metabolism" },
              { title: "Rapid Clearance", detail: "Risk of low early trough levels" },
              { title: "1.5–2× Starting Dose + TDM", detail: "Prevent early organ rejection" }
            ]
          },
          "cyp3a5_1_1": {
            label: "CYP3A5 *1/*1",
            phenotype: "Extensive Metabolizer (Full Expresser)",
            proteinFunction: "Full CYP3A5 Expression (2 Functional Alleles)",
            metabolismOrTransport: "Markedly Increased Clearance",
            exposureOrActivation: "High risk of subtherapeutic trough concentrations on standard dosing",
            therapeuticResponse: "Requires Higher Starting Dose + Intensive TDM",
            adrRisk: "High Risk of Early Acute Rejection with Under-Dosing",
            monitoring: "Initiate at 1.5–2× standard starting dose (not exceeding 0.3 mg/kg/day) with frequent TDM.",
            pharmacistInterpretation: "Two *1 alleles drive maximal CYP3A5 expression and rapid tacrolimus clearance. Genotype-guided starting dose adjustment accelerates attainment of target concentrations while still relying on TDM.",
            flowStates: [
              { title: "CYP3A5 *1/*1", detail: "Two expresser alleles (*1/*1)" },
              { title: "High CYP3A5 Expression", detail: "Rapid first-pass clearance" },
              { title: "Low Trough Levels", detail: "If given standard starting dose" },
              { title: "Increase Starting Dose + TDM", detail: "Max 0.3 mg/kg/day + TDM" }
            ]
          }
        }
      }
    ]
  },

  "breast-cancer-tamoxifen": {
    mechanismLabel: "Endocrine Prodrug Bioactivation",
    genes: [
      {
        geneRoleNote: "Enzyme mediating bioactivation of tamoxifen into active endoxifen",
        flowSteps: [
          "CYP2D6 Genotype",
          "CYP2D6 Enzyme Activity",
          "Endoxifen Formation",
          "Endocrine Therapy Recommendation"
        ],
        genotypes: {
          "tam_nm": {
            label: "CYP2D6 *1/*1",
            phenotype: "Normal Metabolizer",
            proteinFunction: "Normal",
            metabolismOrTransport: "Normal Endoxifen Bioactivation",
            exposureOrActivation: "Adequate active endoxifen metabolite concentrations",
            therapeuticResponse: "Normal (Optimal estrogen receptor blockade)",
            adrRisk: "Baseline Risk (Hot flashes, standard thromboembolic risk)",
            monitoring: "Avoid CYP2D6 inhibitors (paroxetine/fluoxetine) to prevent phenoconversion.",
            pharmacistInterpretation: "With normal CYP2D6 activity, tamoxifen is effectively converted to endoxifen. Pharmacists must still prevent drug interactions with strong CYP2D6-inhibiting SSRIs.",
            flowStates: [
              { title: "CYP2D6 *1/*1", detail: "Full function" },
              { title: "Normal Activity", detail: "Effective 4-hydroxylation" },
              { title: "Optimal Endoxifen", detail: "Strong affinity for ER" },
              { title: "Tamoxifen 20 mg/day", detail: "Avoid CYP2D6 inhibitors" }
            ]
          },
          "tam_im": {
            label: "CYP2D6 *1/*4 or *10/*10",
            phenotype: "Intermediate Metabolizer",
            proteinFunction: "Decreased",
            metabolismOrTransport: "Decreased Endoxifen Bioactivation",
            exposureOrActivation: "Lower plasma endoxifen concentrations",
            therapeuticResponse: "Potential Reduction in Endocrine Efficacy",
            adrRisk: "Increased Risk of Recurrence with Suboptimal Endoxifen",
            monitoring: "Consider an aromatase inhibitor (with ovarian suppression if premenopausal) or dose evaluation.",
            pharmacistInterpretation: "Reduced CYP2D6 activity lowers endoxifen levels. In postmenopausal patients—or premenopausal patients with ovarian suppression—an aromatase inhibitor is often preferred.",
            flowStates: [
              { title: "Intermediate Metabolizer", detail: "Decreased enzyme activity" },
              { title: "Reduced 4-Hydroxylation", detail: "Lower endoxifen conversion" },
              { title: "Lower Endoxifen", detail: "Submaximal ER blockade" },
              { title: "Consider Aromatase Inhibitor", detail: "Or evaluate tamoxifen dosing" }
            ]
          },
          "tam_pm": {
            label: "CYP2D6 *4/*4",
            phenotype: "Poor Metabolizer",
            proteinFunction: "Non-Functional",
            metabolismOrTransport: "Severely Reduced Endoxifen Bioactivation",
            exposureOrActivation: "Very low endoxifen concentrations",
            therapeuticResponse: "Significantly Reduced (Risk of recurrence prevention failure)",
            adrRisk: "High Risk of Subtherapeutic Exposure / Tumor Recurrence",
            monitoring: "Strong CPIC recommendation to switch to an alternative endocrine therapy (aromatase inhibitor).",
            pharmacistInterpretation: "Poor Metabolizers fail to generate adequate endoxifen. CPIC strongly recommends switching to an aromatase inhibitor (with ovarian suppression in premenopausal women).",
            flowStates: [
              { title: "CYP2D6 *4/*4", detail: "Two no-function alleles" },
              { title: "Inactive Enzyme", detail: "Bioactivation pathway blocked" },
              { title: "Very Low Endoxifen", detail: "Suboptimal antiestrogen effect" },
              { title: "Switch to Aromatase Inhibitor", detail: "Strong CPIC Recommendation" }
            ]
          }
        }
      }
    ]
  },

  "colorectal-irinotecan": {
    mechanismLabel: "Phase II Conjugation & Active Metabolite Detoxification (Phase II Glucuronidation)",
    genes: [
      {
        geneRoleNote: "Phase II UDP-glucuronosyltransferase enzyme (detoxifies SN-38 to SN-38G)",
        flowSteps: [
          "UGT1A1 Genotype",
          "UGT1A1 Glucuronidation Activity",
          "Active SN-38 Metabolite Clearance",
          "Neutropenia/Diarrhea Risk & Dosing"
        ],
        genotypes: {
          "ugt_1_1": {
            label: "UGT1A1 *1/*1",
            phenotype: "Normal Metabolizer",
            proteinFunction: "Normal",
            metabolismOrTransport: "Normal SN-38 Glucuronidation",
            exposureOrActivation: "Normal detoxification of SN-38 to SN-38G",
            therapeuticResponse: "Normal",
            adrRisk: "Baseline Chemotherapy Risk",
            monitoring: "Monitor ANC and diarrhea symptoms prior to each cycle.",
            pharmacistInterpretation: "Normal UGT1A1 activity effectively inactivates the active metabolite SN-38 via glucuronide conjugation.",
            flowStates: [
              { title: "UGT1A1 *1/*1", detail: "Normal promoter expression" },
              { title: "Normal Glucuronidation", detail: "SN-38 → SN-38G conjugation" },
              { title: "Controlled SN-38 Levels", detail: "Efficient biliary excretion" },
              { title: "Standard DPWG Dose", detail: "Routine ANC & diarrhea monitoring" }
            ]
          },
          "ugt_1_28": {
            label: "UGT1A1 *1/*28 or *1/*6",
            phenotype: "Intermediate Metabolizer",
            proteinFunction: "Mildly to Moderately Decreased",
            metabolismOrTransport: "Slightly Decreased Glucuronidation",
            exposureOrActivation: "Mild-to-moderate increase in SN-38 exposure",
            therapeuticResponse: "Normal (Generally tolerates standard dosing)",
            adrRisk: "Moderate Risk (Closely monitor ANC and delayed diarrhea)",
            monitoring: "Per DPWG, no starting dose reduction is required for *1/*28; monitor closely for toxicity.",
            pharmacistInterpretation: "Heterozygotes (*1/*28 or *1/*6) generally retain sufficient glucuronidation capacity to initiate standard dosing with vigilant adverse effect monitoring.",
            flowStates: [
              { title: "UGT1A1 *1/*28", detail: "One decreased-function allele" },
              { title: "Mildly Reduced Glucuronidation", detail: "Initially sufficient capacity" },
              { title: "Slightly Elevated SN-38", detail: "Watch for delayed diarrhea" },
              { title: "Standard Dose + Monitor", detail: "Per DPWG guideline" }
            ]
          },
          "ugt_28_28": {
            label: "UGT1A1 *28/*28 or *6/*6",
            phenotype: "Poor Metabolizer",
            proteinFunction: "Severely Reduced",
            metabolismOrTransport: "Impaired SN-38 Glucuronidation",
            exposureOrActivation: "Accumulation of free cytotoxic SN-38",
            therapeuticResponse: "Requires Starting Dose Reduction (DPWG: start at 70% dose)",
            adrRisk: "High Risk (Grade 3–4 neutropenia & severe diarrhea)",
            monitoring: "Start at 70% of the standard dose per DPWG/FDA and strictly monitor ANC, diarrhea, and hydration.",
            pharmacistInterpretation: "UGT1A1 deficiency slows SN-38 glucuronidation, exposing intestinal mucosa and bone marrow to heightened toxicity. DPWG recommends starting at 70% of the standard dose.",
            flowStates: [
              { title: "UGT1A1 *28/*28", detail: "Homozygous promoter deficiency" },
              { title: "Sharply Reduced Glucuronidation", detail: "Low UGT1A1 expression" },
              { title: "Free SN-38 Accumulation", detail: "GI & bone marrow toxicity" },
              { title: "Start at 70% Dose (DPWG)", detail: "Monitor ANC & have loperamide ready" }
            ]
          }
        }
      }
    ]
  },

  "abacavir-hypersensitivity": {
    mechanismLabel: "Immune-Mediated Drug Hypersensitivity",
    genes: [
      {
        geneRoleNote: "MHC Class I molecule (not a drug-metabolizing enzyme)",
        flowSteps: [
          "HLA-B*57:01 Status",
          "MHC Class I F-Pocket Cleft",
          "CD8+ T-Cell Activation",
          "Abacavir Safety"
        ],
        genotypes: {
          "abv_neg": {
            label: "HLA-B*57:01 Negative",
            phenotype: "Non-Carrier",
            proteinFunction: "Normal",
            metabolismOrTransport: "Normal metabolism via ADH and UGT",
            exposureOrActivation: "No specific binding of abacavir within the HLA-B*57:01 F-pocket",
            therapeuticResponse: "Normal (HIV-1 viral suppression)",
            adrRisk: "Low Baseline HSR Risk (Continue clinical symptom monitoring)",
            monitoring: "Counsel on rash/fever warning signs and monitor HIV RNA and CD4+ counts.",
            pharmacistInterpretation: "Negative HLA-B*57:01 screening permits abacavir use with a very low risk of specific immunologic hypersensitivity reaction (HSR).",
            flowStates: [
              { title: "HLA-B*57:01 Negative", detail: "Non-carrier" },
              { title: "No F-Pocket Binding", detail: "Self-peptide repertoire intact" },
              { title: "No Polyclonal Activation", detail: "Immune tolerance preserved" },
              { title: "Safe to Administer", detail: "Still counsel on HSR symptoms" }
            ]
          },
          "abv_pos": {
            label: "HLA-B*57:01 Positive",
            phenotype: "Positive Carrier",
            proteinFunction: "MHC Class I Variant That Binds Abacavir",
            metabolismOrTransport: "Unchanged (Immunologic mechanism, not metabolic)",
            exposureOrActivation: "Alters the repertoire of endogenous peptides presented to CD8+ T cells",
            therapeuticResponse: "ABSOLUTE CONTRAINDICATION",
            adrRisk: "Very High Risk (Severe/fatal multisystem hypersensitivity syndrome)",
            monitoring: "Never administer abacavir; select TDF or TAF instead.",
            pharmacistInterpretation: "HLA-B*57:01 carriers must never receive abacavir due to the high risk of life-threatening immunologic hypersensitivity syndrome.",
            flowStates: [
              { title: "HLA-B*57:01 Positive", detail: "Carrier of *57:01 allele" },
              { title: "Abacavir Enters F-Pocket", detail: "Alters self-peptide repertoire" },
              { title: "Massive T-Cell Activation", detail: "Severe multisystem inflammation" },
              { title: "ABSOLUTE CONTRAINDICATION", detail: "Switch to TAF or TDF" }
            ]
          }
        }
      }
    ]
  },

  "depression-escitalopram": {
    mechanismLabel: "Hepatic Enzymatic Metabolic Clearance (Drug Metabolism)",
    genes: [
      {
        geneRoleNote: "Primary enzyme mediating hepatic N-demethylation of escitalopram",
        flowSteps: [
          "CYP2C19 Genotype",
          "CYP2C19 Clearance Activity",
          "Escitalopram Plasma Exposure",
          "Therapeutic Response & QTc Safety"
        ],
        genotypes: {
          "esc_nm": {
            label: "CYP2C19 *1/*1",
            phenotype: "Normal Metabolizer",
            proteinFunction: "Normal",
            metabolismOrTransport: "Normal Clearance",
            exposureOrActivation: "Escitalopram plasma concentrations within the standard therapeutic range",
            therapeuticResponse: "Normal",
            adrRisk: "Baseline SSRI Adverse Effect Risk",
            monitoring: "Evaluate depression/anxiety symptom response over 4–8 weeks.",
            pharmacistInterpretation: "Normal Metabolizers can initiate standard-dose escitalopram with routine clinical follow-up.",
            flowStates: [
              { title: "CYP2C19 *1/*1", detail: "Normal enzyme function" },
              { title: "Standard Clearance", detail: "Balanced N-demethylation" },
              { title: "Therapeutic Exposure", detail: "Adequate SERT blockade" },
              { title: "Standard Dose", detail: "Monitor response & tolerability" }
            ]
          },
          "esc_um": {
            label: "CYP2C19 *17/*17",
            phenotype: "Ultrarapid Metabolizer",
            proteinFunction: "Increased",
            metabolismOrTransport: "Rapidly Increased Clearance",
            exposureOrActivation: "Reduced escitalopram plasma exposure (subtherapeutic risk)",
            therapeuticResponse: "Reduced (Potential inadequate relief of depressive symptoms)",
            adrRisk: "Risk of Therapeutic Failure",
            monitoring: "Consider an alternative non-CYP2C19 antidepressant (e.g., sertraline or another pathway agent per CPIC) if response is inadequate.",
            pharmacistInterpretation: "Excessively rapid elimination in Ultrarapid Metabolizers lowers escitalopram plasma exposure; CPIC advises considering a non-CYP2C19 antidepressant.",
            flowStates: [
              { title: "CYP2C19 *17/*17", detail: "Increased gene transcription" },
              { title: "Accelerated Clearance", detail: "Rapid drug elimination" },
              { title: "Subtherapeutic Exposure", detail: "Low plasma concentration" },
              { title: "Consider Alternative", detail: "Non-CYP2C19 antidepressant" }
            ]
          },
          "esc_pm": {
            label: "CYP2C19 *2/*2",
            phenotype: "Poor Metabolizer",
            proteinFunction: "Non-Functional",
            metabolismOrTransport: "Severely Reduced Clearance",
            exposureOrActivation: "Marked accumulation and elevated plasma exposure of escitalopram",
            therapeuticResponse: "Increased Exposure (Risk of intolerance & QTc prolongation)",
            adrRisk: "Increased Risk (Severe nausea, somnolence, QTc interval prolongation)",
            monitoring: "Consider an alternative non-CYP2C19 antidepressant or reduce dose by 50% (lower maximum dose) and monitor ECG if indicated.",
            pharmacistInterpretation: "Poor Metabolizers have very slow clearance, leading to elevated plasma exposure and increased risk of cardiac QTc interval prolongation.",
            flowStates: [
              { title: "CYP2C19 *2/*2", detail: "Two no-function alleles" },
              { title: "Slow Clearance", detail: "Absent CYP2C19 metabolism" },
              { title: "High Plasma Exposure", detail: "Systemic escitalopram accumulation" },
              { title: "Reduce Dose 50% / Switch", detail: "Monitor QTc & adverse effects" }
            ]
          }
        }
      }
    ]
  },

  "warfarin-sensitivity": {
    mechanismLabel: "Pharmacodynamic Target Sensitivity (VKORC1) & Metabolic Clearance (CYP2C9)",
    genes: [
      {
        geneRoleNote: "Pharmacodynamic target of warfarin (governs sensitivity/expression of vitamin K epoxide reductase — NOT a warfarin-metabolizing enzyme)",
        disclaimerNote: "Scientific note: VKORC1 governs drug target sensitivity, whereas CYP2C9 governs S-warfarin metabolism. Warfarin response is also shaped by clinical factors (age, body weight/BSA, vitamin K intake), drug interactions (e.g., amiodarone, fluconazole), other genetic variants (CYP4F2/rs12777823), and INR monitoring. This simulator does NOT calculate individualized doses.",
        flowSteps: [
          "VKORC1 (-1639G>A) Genotype",
          "VKORC1 Target Enzyme Expression",
          "Warfarin Anticoagulation Sensitivity",
          "Dose Requirement & INR Monitoring Considerations"
        ],
        genotypes: {
          "vkorc1_gg": {
            label: "VKORC1 -1639G/G (rs9923231 GG)",
            phenotype: "Normal Warfarin Sensitivity",
            proteinFunction: "Normal (Standard VKORC1 target enzyme expression)",
            metabolismOrTransport: "Not Applicable to VKORC1 (S-warfarin is metabolized by CYP2C9)",
            exposureOrActivation: "Standard warfarin exposure is required to inhibit reduced vitamin K regeneration",
            therapeuticResponse: "Normal (Generally requires standard maintenance requirements if CYP2C9 is normal)",
            adrRisk: "Baseline Bleeding Risk (Still dependent on INR, CYP2C9, age & drug interactions)",
            monitoring: "Routine INR monitoring (typical target 2.0–3.0 or 2.5–3.5 per indication), bleeding signs, and consistent dietary vitamin K intake.",
            pharmacistInterpretation: "The G allele at the VKORC1 -1639 promoter (rs9923231) is associated with higher VKORC1 target protein expression than the A allele. The GG genotype reflects standard target sensitivity; clinical requirements must still be evaluated alongside CYP2C9 status, clinical factors, drug interactions, and INR.",
            flowStates: [
              { title: "VKORC1 -1639G/G", detail: "Wild-type promoter genotype" },
              { title: "Normal VKORC1 Expression", detail: "Standard reductase target level" },
              { title: "Standard Target Sensitivity", detail: "Normal vitamin K regeneration" },
              { title: "Monitor INR & Clinical Factors", detail: "Assess qualitatively + CYP2C9" }
            ]
          },
          "vkorc1_ga": {
            label: "VKORC1 -1639G/A (rs9923231 GA)",
            phenotype: "Intermediate (Increased) Warfarin Sensitivity",
            proteinFunction: "Decreased (VKORC1 mRNA/protein expression ~50% lower than GG)",
            metabolismOrTransport: "Does Not Alter Metabolic Clearance (Pharmacodynamic target mechanism)",
            exposureOrActivation: "Lower S-warfarin concentrations already achieve substantial VKORC1 blockade",
            therapeuticResponse: "Increased Sensitivity (Tends to require lower doses than GG)",
            adrRisk: "Increased Risk (Faster potential surge to supratherapeutic INR during initiation)",
            monitoring: "Closer INR monitoring during the initial weeks of therapy plus review of drug interactions and patient clinical factors.",
            pharmacistInterpretation: "One copy of the -1639A promoter variant lowers VKORC1 transcription and reduces target enzyme abundance. This effect is pharmacodynamic (target sensitivity), distinct from CYP2C9 variants that slow drug clearance.",
            flowStates: [
              { title: "VKORC1 -1639G/A", detail: "One -1639A promoter allele" },
              { title: "Reduced Target Expression", detail: "Less VKORC1 protein present" },
              { title: "Higher Warfarin Sensitivity", detail: "Stronger clotting factor inhibition" },
              { title: "Lower Dose Requirement", detail: "Early & close INR monitoring" }
            ]
          },
          "vkorc1_aa": {
            label: "VKORC1 -1639A/A (rs9923231 AA)",
            phenotype: "High Warfarin Sensitivity",
            proteinFunction: "Severely Reduced (Lowest VKORC1 target protein expression)",
            metabolismOrTransport: "Does Not Alter Metabolic Clearance (Pure pharmacodynamic sensitivity effect)",
            exposureOrActivation: "Maximal inhibition of vitamin K regeneration occurs at lower warfarin exposures",
            therapeuticResponse: "High Sensitivity (Maintenance requirements are typically much lower, especially with concurrent CYP2C9 variants)",
            adrRisk: "High Risk (Over-anticoagulation / INR >4 and bleeding if given high empiric regimens)",
            monitoring: "Very close INR monitoring from therapy onset, review of concurrent CYP2C9 inducers/inhibitors, and bleeding symptom education.",
            pharmacistInterpretation: "Homozygous VKORC1 -1639A/A is common in East Asian populations and substantially lowers target reductase expression. Per CPIC (PMID: 28198005), this genotype indicates high sensitivity, making validated pharmacogenomic algorithms and intensive INR monitoring essential without unilaterally calculating individualized doses.",
            flowStates: [
              { title: "VKORC1 -1639A/A", detail: "Homozygous -1639A variant" },
              { title: "Low VKORC1 Expression", detail: "Very limited target enzyme" },
              { title: "High Sensitivity", detail: "Sharply heightened anticoagulant effect" },
              { title: "Over-Anticoagulation Alert", detail: "Strict INR + clinical factor review" }
            ]
          }
        }
      },
      {
        geneRoleNote: "Hepatic S-warfarin metabolizing enzyme (governs pharmacokinetic clearance — distinct from VKORC1 target sensitivity)",
        disclaimerNote: "Scientific note: The S-warfarin enantiomer is 3–5× more potent than R-warfarin and is cleared by CYP2C9. Warfarin therapy assessment must also integrate VKORC1/CYP4F2 genotypes, patient clinical factors, interacting drugs, and INR monitoring.",
        flowSteps: [
          "CYP2C9 Genotype",
          "CYP2C9 Enzyme Activity",
          "Active S-Warfarin Clearance",
          "Exposure & Bleeding Risk"
        ],
        genotypes: {
          "war_cyp2c9_1_1": {
            label: "CYP2C9 *1/*1",
            phenotype: "Normal Metabolizer (CYP2C9)",
            proteinFunction: "Normal",
            metabolismOrTransport: "Normal S-Warfarin Clearance",
            exposureOrActivation: "S-warfarin elimination proceeds at standard speed (half-life ~30–40 hours)",
            therapeuticResponse: "Normal (Also depends on VKORC1 status and clinical factors)",
            adrRisk: "Baseline Risk (Periodic INR monitoring remains mandatory)",
            monitoring: "Routine INR monitoring, screening for newly added interacting drugs (e.g., antibiotics/antifungals), and stable dietary vitamin K.",
            pharmacistInterpretation: "Two normal-function alleles (*1/*1) support normal hepatic 7-hydroxylation of S-warfarin. Final dose requirements still depend on VKORC1 genotype and clinical variables such as age and organ function.",
            flowStates: [
              { title: "CYP2C9 *1/*1", detail: "Two normal alleles" },
              { title: "Normal Enzyme Activity", detail: "Intact S-warfarin 7-hydroxylation" },
              { title: "Normal S-Warfarin Clearance", detail: "No prolonged accumulation" },
              { title: "Standard CYP2C9 Profile", detail: "Integrate with VKORC1 & INR" }
            ]
          },
          "war_cyp2c9_1_2": {
            label: "CYP2C9 *1/*2",
            phenotype: "Intermediate Metabolizer (Activity Score 1.5)",
            proteinFunction: "Mildly to Moderately Decreased (Variant rs1799853)",
            metabolismOrTransport: "Decreased S-Warfarin Clearance",
            exposureOrActivation: "Moderate increase in S-warfarin half-life and plasma exposure",
            therapeuticResponse: "Maintenance Requirements Tend to Be Lower than *1/*1",
            adrRisk: "Moderately Increased Risk (Slower attainment of steady-state INR & risk of over-anticoagulation)",
            monitoring: "Monitor INR more frequently, particularly over the first 2–4 weeks, due to prolonged S-warfarin half-life.",
            pharmacistInterpretation: "One CYP2C9*2 allele moderately lowers S-warfarin metabolic capacity, prolonging systemic S-warfarin retention. Clinical impact is additive if the patient also carries VKORC1 -1639A.",
            flowStates: [
              { title: "CYP2C9 *1/*2", detail: "1 decreased-function allele" },
              { title: "Moderately Reduced Activity", detail: "Slower hepatic clearance" },
              { title: "Higher S-Warfarin Exposure", detail: "Prolonged elimination half-life" },
              { title: "Closer INR Monitoring", detail: "Watch for delayed accumulation" }
            ]
          },
          "war_cyp2c9_1_3": {
            label: "CYP2C9 *1/*3",
            phenotype: "Intermediate Metabolizer (Activity Score 1.0)",
            proteinFunction: "Markedly Decreased (*3 Variant rs1057910)",
            metabolismOrTransport: "Markedly Decreased S-Warfarin Clearance",
            exposureOrActivation: "More pronounced S-warfarin accumulation with extended elimination half-life",
            therapeuticResponse: "Maintenance Requirements Are Generally Substantially Lower",
            adrRisk: "Increased Risk (Higher incidence of supratherapeutic INR & bleeding with standard initiation)",
            monitoring: "Intensive INR monitoring, evaluation using CPIC pharmacogenomic algorithms, and avoidance of CYP2C9 inhibitors (fluconazole/amiodarone).",
            pharmacistInterpretation: "The CYP2C9*3 allele reduces catalytic activity far more severely than *2. Consequently, S-warfarin clearance slows and time to steady state lengthens, increasing INR overshoot risk without careful monitoring.",
            flowStates: [
              { title: "CYP2C9 *1/*3", detail: "1 severely reduced-function allele (*3)" },
              { title: "Markedly Lower Clearance", detail: "Slowed S-warfarin metabolism" },
              { title: "High S-Warfarin Exposure", detail: "Substantially longer half-life" },
              { title: "Over-Anticoagulation Risk", detail: "CPIC algorithm + INR monitoring" }
            ]
          },
          "war_cyp2c9_3_3": {
            label: "CYP2C9 *2/*3 or *3/*3",
            phenotype: "Poor Metabolizer (Activity Score 0–0.5)",
            proteinFunction: "Severely Reduced / Nearly Absent",
            metabolismOrTransport: "Very Slow S-Warfarin Clearance",
            exposureOrActivation: "Severe accumulation of potent S-warfarin with drastically prolonged half-life",
            therapeuticResponse: "Very Low Requirement (or consider an alternative anticoagulant if clinically appropriate)",
            adrRisk: "High Risk (Major bleeding and very high INR under standard empiric approaches)",
            monitoring: "Strict INR monitoring, drug-interaction screening, and consideration of a DOAC alternative if no contraindication (such as a mechanical heart valve) exists.",
            pharmacistInterpretation: "In Poor Metabolizers (*3/*3 or *2/*3), primary S-warfarin elimination is nearly abolished. Per the 2017 CPIC guideline (PMID: 28198005), these patients are highly vulnerable to over-anticoagulation and bleeding; consider a non-VKA anticoagulant when clinically suitable.",
            flowStates: [
              { title: "CYP2C9 *3/*3 (*2/*3)", detail: "Two severely reduced-function alleles" },
              { title: "Very Low Clearance", detail: "S-warfarin elimination impaired" },
              { title: "S-Warfarin Accumulation", detail: "Excessive anticoagulant exposure" },
              { title: "High Bleeding Risk", detail: "Very low dose / consider DOAC" }
            ]
          }
        }
      }
    ]
  },

  "gerd-omeprazole": {
    mechanismLabel: "Hepatic Enzymatic Metabolic Clearance (Drug Metabolism — PPI)",
    genes: [
      {
        geneRoleNote: "Primary hepatic microsomal enzyme (~80%) inactivating omeprazole to hydroxyomeprazole",
        flowSteps: [
          "CYP2C19 Genotype",
          "Omeprazole Clearance Rate",
          "Systemic Exposure & Acid Suppression",
          "Therapeutic Response & CPIC Considerations"
        ],
        genotypes: {
          "omp_nm": {
            label: "CYP2C19 *1/*1",
            phenotype: "Normal Metabolizer",
            proteinFunction: "Normal (Full 5-hydroxylation capacity)",
            metabolismOrTransport: "Normal Metabolic Clearance",
            exposureOrActivation: "Standard systemic omeprazole exposure; acid-suppression failure can still occur in severe indications such as H. pylori eradication",
            therapeuticResponse: "Standard (Adequate acid suppression in most mild-to-moderate GERD cases)",
            adrRisk: "Baseline PPI Risk (Watch for CYP2C19 inhibition drug interactions caused by omeprazole)",
            monitoring: "Assess reflux/ulcer symptom improvement and avoid co-administration with clopidogrel.",
            pharmacistInterpretation: "Per the 2020/2021 CPIC guideline (PMID: 32770672), Normal Metabolizers initiate standard label dosing. However, because CYP2C19 clearance remains relatively rapid compared with Poor Metabolizers, clinicians may consider dose escalation in severe erosive esophagitis or H. pylori eradication if response is suboptimal.",
            flowStates: [
              { title: "CYP2C19 *1/*1", detail: "Two normal-function alleles" },
              { title: "Standard Omeprazole Clearance", detail: "Normal hepatic 5-hydroxylation" },
              { title: "Adequate Acid Suppression", detail: "Standard proton pump inhibition" },
              { title: "Standard Starting Dose", detail: "Evaluate GERD clinical response" }
            ]
          },
          "omp_rm": {
            label: "CYP2C19 *1/*17",
            phenotype: "Rapid Metabolizer",
            proteinFunction: "Mildly Increased (1 *17 Allele)",
            metabolismOrTransport: "Increased Metabolic Clearance",
            exposureOrActivation: "Plasma omeprazole exposure tends to be lower than in Normal Metabolizers",
            therapeuticResponse: "Potentially Reduced in Severe Reflux or H. pylori Eradication",
            adrRisk: "Risk of Treatment Failure / Acid Symptom Relapse",
            monitoring: "Reassess symptom control after 4–8 weeks; consider dose escalation or an alternative PPI.",
            pharmacistInterpretation: "The *17 allele accelerates hepatic omeprazole metabolism, reducing systemic exposure. In Rapid Metabolizers with inadequate response, CPIC suggests considering higher daily dosing (e.g., twice-daily dosing) or switching to a PPI less reliant on CYP2C19 such as rabeprazole.",
            flowStates: [
              { title: "CYP2C19 *1/*17", detail: "1 increased-function allele" },
              { title: "Accelerated Clearance", detail: "Faster omeprazole inactivation" },
              { title: "Lower Systemic Exposure", detail: "Shorter gastric pH elevation" },
              { title: "Monitor for Failure", detail: "Consider higher dose / alternative" }
            ]
          },
          "omp_um": {
            label: "CYP2C19 *17/*17",
            phenotype: "Ultrarapid Metabolizer",
            proteinFunction: "Highly Increased (2 *17 Alleles)",
            metabolismOrTransport: "Very Rapid Metabolic Clearance",
            exposureOrActivation: "Systemic omeprazole exposure (AUC) is substantially reduced",
            therapeuticResponse: "Reduced (Highest risk of failed esophagitis healing or H. pylori eradication)",
            adrRisk: "High Risk of Inadequate Gastric Acid Suppression",
            monitoring: "Consider increasing the starting dose by 50–100% (divided dosing) per CPIC or selecting rabeprazole.",
            pharmacistInterpretation: "Ultrarapid Metabolizers clear omeprazole too rapidly for sufficient prodrug to reach parietal cells and maintain target intragastric pH. CPIC recommends considering a dose increase or an alternative PPI with greater non-CYP2C19 metabolism.",
            flowStates: [
              { title: "CYP2C19 *17/*17", detail: "Two increased-function alleles" },
              { title: "Very Rapid Clearance", detail: "Intensive hepatic elimination" },
              { title: "Subtherapeutic Exposure", detail: "Weak H+/K+-ATPase suppression" },
              { title: "High Failure Risk", detail: "CPIC: Consider ↑ dose or switch" }
            ]
          },
          "omp_im": {
            label: "CYP2C19 *1/*2",
            phenotype: "Intermediate Metabolizer",
            proteinFunction: "Decreased (1 No-Function Allele)",
            metabolismOrTransport: "Decreased Metabolic Clearance",
            exposureOrActivation: "Increased omeprazole plasma exposure and stronger duration of acid suppression",
            therapeuticResponse: "Effective (High rates of esophagitis healing & eradication at standard doses)",
            adrRisk: "Elevated Long-Term Exposure Risk During Full-Dose Chronic Maintenance",
            monitoring: "Once efficacy is achieved during chronic maintenance (>12 weeks), evaluate a 50% daily dose reduction per CPIC.",
            pharmacistInterpretation: "Unlike clopidogrel, omeprazole is an active therapy inactivated by CYP2C19. Reduced CYP2C19 function in Intermediate Metabolizers sustains higher omeprazole exposure and enhances acid-suppression efficacy.",
            flowStates: [
              { title: "CYP2C19 *1/*2", detail: "1 no-function allele" },
              { title: "Decreased Clearance", detail: "Slower inactivation" },
              { title: "Higher PPI Exposure", detail: "Strong acid suppression" },
              { title: "Review Chronic Therapy", detail: "CPIC: consider 50% chronic reduction" }
            ]
          },
          "omp_pm": {
            label: "CYP2C19 *2/*2",
            phenotype: "Poor Metabolizer",
            proteinFunction: "Non-Functional (2 No-Function Alleles)",
            metabolismOrTransport: "Severely Reduced Metabolic Clearance",
            exposureOrActivation: "Very high systemic omeprazole exposure (~5–10× higher than *1/*1)",
            therapeuticResponse: "Highly Effective at Standard Dose (Strong, prolonged acid suppression)",
            adrRisk: "Excess Chronic Exposure Risk (Hypomagnesemia, B12 deficiency, GI infections with long-term use)",
            monitoring: "For chronic therapy (>12 weeks) once efficacy is achieved, consider reducing the daily maintenance dose by 50%.",
            pharmacistInterpretation: "In Poor Metabolizers, CYP2C19 clearance is abolished and elimination relies solely on CYP3A4, causing omeprazole AUC to surge. CPIC advises starting at the standard dose but considering a 50% daily dose reduction for long-term maintenance to minimize chronic PPI adverse effects.",
            flowStates: [
              { title: "CYP2C19 *2/*2", detail: "Two no-function alleles" },
              { title: "Very Slow Clearance", detail: "CYP2C19 pathway inactive" },
              { title: "High PPI Exposure", detail: "Maximal H+/K+-ATPase suppression" },
              { title: "50% Reduction if Chronic", detail: "Prevent excess long-term exposure" }
            ]
          }
        }
      }
    ]
  },

  "adhd-atomoxetine": {
    mechanismLabel: "Hepatic Enzymatic Metabolic Clearance (Drug Metabolism — Non-Stimulant SNRI)",
    genes: [
      {
        geneRoleNote: "Primary enzyme mediating hepatic aromatic 4-hydroxylation of atomoxetine (dominant clearance pathway)",
        flowSteps: [
          "CYP2D6 Genotype",
          "CYP2D6 Clearance Activity",
          "Atomoxetine Plasma Exposure",
          "Clinical Response & Adverse Effect Tolerability"
        ],
        genotypes: {
          "atx_nm": {
            label: "CYP2D6 *1/*1",
            phenotype: "Normal Metabolizer",
            proteinFunction: "Normal (Full atomoxetine 4-hydroxylation)",
            metabolismOrTransport: "Normal Metabolic Clearance",
            exposureOrActivation: "Elimination half-life ~5 hours with standard systemic exposure",
            therapeuticResponse: "Normal (Standard titration to target dose based on ADHD symptom response)",
            adrRisk: "Baseline Risk (Mild appetite decrease, dry mouth, early nausea)",
            monitoring: "Monitor heart rate, blood pressure, weight/growth, sleep quality, and ADHD symptom scores.",
            pharmacistInterpretation: "Normal Metabolizers clear atomoxetine via CYP2D6 at standard rates. Per the 2019 CPIC guideline (PMID: 30801677; DOI: 10.1002/cpt.1409), initiate standard dosing and titrate according to clinical response and tolerability.",
            flowStates: [
              { title: "CYP2D6 *1/*1", detail: "Normal enzyme activity" },
              { title: "Normal Clearance", detail: "Half-life ~5 hours" },
              { title: "Therapeutic Exposure", detail: "Balanced NET inhibition" },
              { title: "Standard Start & Titration", detail: "Monitor HR, BP & growth" }
            ]
          },
          "atx_im": {
            label: "CYP2D6 *1/*10 or *1/*4",
            phenotype: "Intermediate Metabolizer",
            proteinFunction: "Decreased (Partial enzyme activity, AS 0.25–1.0)",
            metabolismOrTransport: "Decreased Metabolic Clearance",
            exposureOrActivation: "Moderately higher atomoxetine plasma exposure compared with Normal Metabolizers",
            therapeuticResponse: "Adequate at Standard Dose; consider gradual titration if response is suboptimal",
            adrRisk: "Moderate Adverse Effect Risk (Insomnia, anorexia, dry mouth, mild HR/BP increase)",
            monitoring: "Assess tolerability and response after at least 2 weeks before considering titration adjustments.",
            pharmacistInterpretation: "Intermediate Metabolizers (such as carriers of the *10 allele common in Asian populations or *4 heterozygotes) have modestly slower clearance. CPIC advises starting standard dosing while monitoring adverse effects carefully during escalation.",
            flowStates: [
              { title: "Intermediate Metabolizer", detail: "1 decreased/no-function allele" },
              { title: "Moderately Reduced Clearance", detail: "Slightly slower elimination" },
              { title: "Slightly Higher Exposure", detail: "Watch tolerability on titration" },
              { title: "Start Standard + Monitor", detail: "Cautious symptom-guided titration" }
            ]
          },
          "atx_pm": {
            label: "CYP2D6 *4/*4",
            phenotype: "Poor Metabolizer",
            proteinFunction: "Non-Functional (Activity Score = 0)",
            metabolismOrTransport: "Severely Reduced Metabolic Clearance",
            exposureOrActivation: "Plasma AUC rises drastically (~10-fold) and half-life extends to ~21–24 hours",
            therapeuticResponse: "Effective at Lower Doses (High risk of intolerance with rapid titration)",
            adrRisk: "High Adverse Effect Risk (Marked appetite loss, insomnia, tachycardia, elevated blood pressure)",
            monitoring: "Initiate a low starting dose and delay dose escalation for at least 4 weeks if needed (per CPIC & FDA label); closely monitor BP, HR, and appetite.",
            pharmacistInterpretation: "In CYP2D6 Poor Metabolizers, the primary 4-hydroxylation pathway is lost, increasing bioavailability and systemic atomoxetine exposure ~10-fold. The 2019 CPIC guideline (DOI: 10.1002/cpt.1409) emphasizes low-dose initiation and waiting at least 4 weeks before escalation to prevent adverse-effect discontinuation.",
            flowStates: [
              { title: "CYP2D6 *4/*4", detail: "Two no-function alleles" },
              { title: "Very Slow Clearance", detail: "Half-life ~21–24 hours" },
              { title: "~10× Plasma Exposure", detail: "High accumulation & strong NET blockade" },
              { title: "Conservative Titration ≥4 Wks", detail: "Prevent CV/GI adverse effects" }
            ]
          },
          "atx_um": {
            label: "CYP2D6 *1/*1xN",
            phenotype: "Ultrarapid Metabolizer",
            proteinFunction: "Increased (Functional CYP2D6 Gene Duplication)",
            metabolismOrTransport: "Rapid Metabolic Clearance",
            exposureOrActivation: "Faster elimination yielding lower peak concentrations and plasma AUC",
            therapeuticResponse: "Potentially Reduced (Possible suboptimal ADHD control on standard initial dosing)",
            adrRisk: "Risk of Reduced Efficacy / Inadequate ADHD Symptom Control",
            monitoring: "Evaluate ADHD symptom response after 2–4 weeks; consider guided titration as tolerated or alternative ADHD therapy if exposure remains subtherapeutic.",
            pharmacistInterpretation: "In Ultrarapid Metabolizers, rapid atomoxetine clearance risks subtherapeutic exposure. Per CPIC, if post-initiation clinical response is inadequate and the drug is well tolerated, consider targeted dose escalation or alternative ADHD therapy.",
            flowStates: [
              { title: "CYP2D6 *1/*1xN", detail: "Functional gene copy multiplication" },
              { title: "Rapid Clearance", detail: "Accelerated 4-hydroxylation" },
              { title: "Lower Exposure", detail: "Risk of subtherapeutic levels" },
              { title: "Monitor Clinical Response", detail: "Evaluate need for ADHD alternative" }
            ]
          }
        }
      }
    ]
  },

  "hiv-efavirenz": {
    mechanismLabel: "Hepatic Enzymatic Metabolic Clearance & CNS Neurotoxicity (CPIC 2019)",
    genes: [
      {
        geneRoleNote: "Primary enzyme mediating 8-hydroxylation of efavirenz (governs systemic plasma levels and CNS exposure)",
        flowSteps: [
          "CYP2B6 Genotype",
          "CYP2B6 Clearance Activity",
          "Efavirenz Plasma Concentration",
          "CNS Neurotoxicity Risk & CPIC Strategy"
        ],
        genotypes: {
          "efv_nm": {
            label: "CYP2B6 *1/*1",
            phenotype: "Normal Metabolizer",
            proteinFunction: "Normal (Full hepatic 8-hydroxylation)",
            metabolismOrTransport: "Normal Metabolic Clearance",
            exposureOrActivation: "Steady-state plasma and trough concentrations remain within the standard therapeutic range",
            therapeuticResponse: "Optimal (Effective HIV-1 virologic suppression at standard 600 mg/day)",
            adrRisk: "Baseline CNS Adverse Effect Risk (Transient vivid dreams/mild dizziness in weeks 1–2)",
            monitoring: "Counsel to take at bedtime on an empty stomach; monitor early CNS symptoms, hepatic transaminases, and HIV-1 viral load.",
            pharmacistInterpretation: "Normal Metabolizers (*1/*1) clear efavirenz normally via CYP2B6. Per the 2019 CPIC guideline (PMID: 31006110; DOI: 10.1002/cpt.1477), initiate standard 600 mg/day dosing in adults and children >40 kg (Strong recommendation).",
            flowStates: [
              { title: "CYP2B6 *1/*1", detail: "Two normal-function alleles" },
              { title: "Normal 8-Hydroxylation", detail: "Standard hepatic clearance" },
              { title: "Therapeutic Exposure", detail: "Plasma levels within safe window" },
              { title: "Standard 600 mg Dose", detail: "Strong CPIC 2019 Recommendation" }
            ]
          },
          "efv_um": {
            label: "CYP2B6 *1/*4 or *4/*4",
            phenotype: "Rapid / Ultrarapid Metabolizer",
            proteinFunction: "Increased (Increased-Function *4 Allele rs2279343)",
            metabolismOrTransport: "Mildly Increased Metabolic Clearance",
            exposureOrActivation: "Plasma trough concentrations are slightly lower than in Normal Metabolizers but remain within the effective range",
            therapeuticResponse: "Normal (Continue standard 600 mg/day dosing per CPIC Strong recommendation)",
            adrRisk: "Baseline CNS Risk (Do not exceed 600 mg/day)",
            monitoring: "Monitor HIV-1 RNA viral load suppression and routine treatment adherence.",
            pharmacistInterpretation: "The 2019 CPIC guideline (DOI: 10.1002/cpt.1477) notes that Rapid and Ultrarapid Metabolizers exhibit only modestly lower trough concentrations and are still recommended to start standard 600 mg/day efavirenz (Strong).",
            flowStates: [
              { title: "CYP2B6 *1/*4 (*4/*4)", detail: "Increased-function allele(s)" },
              { title: "Slightly Faster Clearance", detail: "Modestly lower trough levels" },
              { title: "Exposure Remains Effective", detail: "NNRTI suppression maintained" },
              { title: "Standard 600 mg Dose", detail: "Strong CPIC 2019 Recommendation" }
            ]
          },
          "efv_im": {
            label: "CYP2B6 *1/*6",
            phenotype: "Intermediate Metabolizer",
            proteinFunction: "Decreased (1 Decreased-Function Allele such as *6 c.516G>T)",
            metabolismOrTransport: "Decreased Metabolic Clearance",
            exposureOrActivation: "Elevated efavirenz plasma trough concentrations compared with Normal Metabolizers",
            therapeuticResponse: "Antiretroviral Efficacy Preserved (May consider 400 mg/day dosing)",
            adrRisk: "Increased CNS Adverse Effect Risk (Dizziness, insomnia, nightmares, impaired concentration)",
            monitoring: "Monitor neuropsychiatric symptoms during weeks 2–4, consider starting at 400 mg/day per CPIC (Moderate), and monitor viral load.",
            pharmacistInterpretation: "Carrying one decreased-function allele (e.g., *6) slows efavirenz clearance and raises CNS toxicity risk. The 2019 CPIC guideline (DOI: 10.1002/cpt.1477) recommends considering a reduced starting dose of 400 mg/day (Moderate) to mitigate CNS side effects without compromising virologic suppression.",
            flowStates: [
              { title: "CYP2B6 *1/*6", detail: "1 decreased-function allele (*6)" },
              { title: "Decreased Clearance", detail: "Slowed 8-hydroxylation" },
              { title: "Elevated Plasma Exposure", detail: "Increased CNS penetration" },
              { title: "Consider 400 mg/day", detail: "Mitigate CNS adverse effects" }
            ]
          },
          "efv_pm": {
            label: "CYP2B6 *6/*6 or *6/*18",
            phenotype: "Poor Metabolizer",
            proteinFunction: "Severely Reduced / Loss of Function (2 *6 / *18 Alleles)",
            metabolismOrTransport: "Very Slow Metabolic Clearance",
            exposureOrActivation: "Markedly elevated plasma concentrations and CNS exposure at 600 mg/day",
            therapeuticResponse: "Effective HIV Suppression at Lower Doses or Switch to a Non-Efavirenz Regimen",
            adrRisk: "Very High CNS Neurotoxicity Risk (Ataxia, severe depression, nightmares, early discontinuation)",
            monitoring: "Consider initiating 400 mg or 200 mg/day with TDM if available, or select an alternative regimen (e.g., integrase inhibitor); closely monitor CNS symptoms and viral load.",
            pharmacistInterpretation: "CYP2B6 Poor Metabolizers (such as *6/*6 homozygotes or *6/*18 compound heterozygotes, important in African and Asian ancestry populations) experience severe efavirenz accumulation and high discontinuation rates from CNS neurotoxicity. Per CPIC 2019 (DOI: 10.1002/cpt.1477), consider reducing the dose to 400 mg or 200 mg/day (Moderate) or switching to a non-CYP2B6 antiretroviral.",
            flowStates: [
              { title: "CYP2B6 *6/*6 (*6/*18)", detail: "Two decreased/no-function alleles" },
              { title: "Very Slow Clearance", detail: "Severely impaired hepatic elimination" },
              { title: "High CNS Accumulation", detail: "Neurotoxicity & discontinuation risk" },
              { title: "400 / 200 mg or Alternative", detail: "CPIC 2019 (Moderate) + TDM" }
            ]
          }
        }
      }
    ]
  }
};
