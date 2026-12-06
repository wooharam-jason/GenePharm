# Pharmacology, Pharmacokinetics (ADME), Pharmacodynamics & Drug Safety

## Core Distinction: Pharmacokinetics (PK) vs. Pharmacodynamics (PD)
- **Pharmacokinetics (PK)** — *"what the body does to the drug"*: describes the time course of drug concentration in plasma and tissues through **ADME**:
  1. **Absorption (A)**: Entry of a drug from the site of administration (oral GI tract, IV, transdermal) into systemic circulation; influenced by solubility, ionization, gut-wall metabolism, and efflux transporters (e.g., P-gp / `ABCB1`).
  2. **Distribution (D)**: Reversible transfer of drug between blood and tissues; governed by plasma protein binding (albumin, alpha-1-acid glycoprotein), lipophilicity (`LogP`), blood-brain barrier permeability, and uptake transporters such as hepatic OATP1B1 (`SLCO1B1`).
  3. **Metabolism (M)**: Enzymatic biotransformation primarily in the liver:
     - **Phase I reactions** (oxidation, reduction, hydrolysis), dominated by **Cytochrome P450 (CYP450)** enzymes (`CYP3A4/5`, `CYP2D6`, `CYP2C9`, `CYP2C19`, `CYP2B6`), which either inactivate active drugs or bioactivate **prodrugs** (e.g., clopidogrel → active thiol metabolite; codeine → morphine; tamoxifen → endoxifen).
     - **Phase II reactions** (conjugation: glucuronidation via `UGT1A1`, methylation via `TPMT`, acetylation via `NAT2`, sulfation), which generally increase water solubility for excretion.
  4. **Excretion (E)**: Irreversible elimination of drug and metabolites via kidneys (glomerular filtration, tubular secretion) or biliary/fecal routes.
- **Pharmacodynamics (PD)** — *"what the drug does to the body"*: describes the biochemical and physiological effects of drugs at their molecular targets (receptors, enzymes, ion channels, nucleic acids), including agonist/antagonist activity, potency, efficacy, and target-site sensitivity (e.g., `VKORC1` for warfarin, `CFTR` channel gating for ivacaftor, `BRCA1/2` synthetic lethality for olaparib).

## Gene–Drug Interaction Categories
1. **Pharmacokinetic Gene–Drug Interactions**: Genetic variants in metabolizing enzymes (`CYP2C19`, `CYP2C9`, `CYP2D6`, `CYP2B6`, `CYP3A5`, `DPYD`, `TPMT`, `NUDT15`, `UGT1A1`) or drug transporters (`SLCO1B1`) alter plasma exposure (AUC, Cmax), half-life, or prodrug activation.
2. **Pharmacodynamic Gene–Drug Interactions**: Genetic variants in the pharmacological target (`VKORC1`, `CFTR`, `BRCA1/2`) alter drug sensitivity or therapeutic eligibility even when plasma drug concentrations are unchanged.
3. **Immune-Mediated (Idiosyncratic / HLA) Interactions**: Specific MHC Class I variants (`HLA-B*57:01` with abacavir, `HLA-B*15:02` with carbamazepine, `HLA-B*58:01` with allopurinol) bind the drug or metabolite inside the peptide-binding groove, triggering cytotoxic CD8+ T-cell activation and life-threatening hypersensitivity (HSR, SJS/TEN, DRESS).
4. **Oxidative Vulnerability Interactions**: `G6PD` deficiency impairs NADPH regeneration in erythrocytes, causing acute hemolytic anemia upon exposure to strong oxidizing agents such as **rasburicase** (which generates hydrogen peroxide during uric acid oxidation).

## Adverse Drug Reactions (ADRs) & Clinical Monitoring
- **Type A (Augmented / Dose-Dependent)**: Predictable from known pharmacology and often exacerbated by PK gene variants causing supratherapeutic exposure (e.g., 5-FU myelosuppression in `DPYD` deficiency; simvastatin myopathy in `SLCO1B1` decreased function; warfarin bleeding in `CYP2C9`/`VKORC1` variants).
- **Type B (Bizarre / Idiosyncratic / Immune-Mediated)**: Often dose-independent and strongly linked to HLA alleles (e.g., abacavir hypersensitivity syndrome with `HLA-B*57:01`).
- **Therapeutic Drug Monitoring (TDM)** & Clinical Biomarkers: Pharmacogenomics complements—rather than replaces—clinical monitoring such as **INR** (warfarin), **CBC/ANC** (thiopurines, 5-FU, irinotecan), **trough blood concentrations** (tacrolimus), **CK/muscle symptoms** (statins), and **hemoglobin/hemolysis markers** (G6PD).

## References
- Katzung BG, Vanderah TW. *Basic & Clinical Pharmacology* (McGraw-Hill).
- Brunton LL, Knollmann BC. *Goodman & Gilman's: The Pharmacological Basis of Therapeutics* (McGraw-Hill).
- WHO Programme for International Drug Monitoring (Pharmacovigilance): https://www.who.int/teams/regulation-prequalification/regulation-and-safety/pharmacovigilance

