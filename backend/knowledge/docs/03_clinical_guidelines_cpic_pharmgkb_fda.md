# Clinical Pharmacogenomics Guidelines, Evidence Tiers & Patient Safety

## Major Authoritative Pharmacogenomics Consortia & Regulators
1. **CPIC (Clinical Pharmacogenetics Implementation Consortium)**: Peer-reviewed, evidence-based guidelines explaining **how** to translate existing genetic test results into actionable prescribing decisions (assuming genotype is available).
   - **CPIC Level A**: Genetic information **should be used** to change prescribing of the affected drug; strong or moderate prescribing action recommended.
   - **CPIC Level B**: Genetic information **could be used** to change prescribing; alternative therapies or dosing are reasonable to consider.
   - **CPIC Level C**: Published biomarker evidence exists, but no prescribing changes are currently recommended due to unclear clinical actionability.
   - **CPIC Level D**: Limited or weak evidence; not recommended for clinical prescribing changes.
2. **PharmGKB / ClinPGx**: Curates gene–drug clinical annotations (Evidence Levels **1A, 1B, 2A, 2B, 3, 4**), pathway diagrams, and drug label annotations globally.
3. **DPWG (Dutch Pharmacogenetics Working Group)**: Royal Dutch Pharmacists Association evidence-based dosing guidelines—notably the primary guideline source for `UGT1A1` and **irinotecan** (alongside FDA labeling).
4. **FDA Table of Pharmacogenetic Associations & Biomarker Labeling**: U.S. FDA regulatory tables separating gene–drug pairs with data supporting therapeutic management recommendations, potential safety/response impact, and PK-only effects (also governs targeted oncology biomarkers such as `BRCA1/2` for **olaparib**).

## Key Clinical Nuances (High-Yield Scientific Accuracy)
- **Should a dose always be changed if a patient carries a genetic variant?**
  - **No.** Whether therapy or dose should be adjusted depends on: (1) the **specific gene and drug pair**, (2) the patient's **full diplotype and translated phenotype**, (3) the **strength of clinical evidence** (e.g., CPIC Level A vs. Level C/D), (4) **clinical indication** (for example, `CYP2C19` and clopidogrel guidance is strongest for ACS/PCI), and (5) **patient-specific factors** such as age, renal/hepatic function, organ comorbidities, and interacting medications.
- **Clopidogrel & `CYP2C19*17` (CPIC 2022, DOI: `10.1002/cpt.2526`)**: While Rapid (`*1/*17`) and Ultrarapid (`*17/*17`) Metabolizers generate more active metabolite and show lower on-treatment platelet reactivity, CPIC 2022 found insufficient evidence of a clinically significant increase in major bleeding risk compared with Normal Metabolizers and recommends **standard-dose clopidogrel (Strong)** in ACS/PCI.
- **Warfarin (`VKORC1` + `CYP2C9`, CPIC 2017, DOI: `10.1002/cpt.668`)**: `VKORC1 -1639G>A` increases pharmacodynamic sensitivity, while `CYP2C9*2/*3` reduces S-warfarin metabolic clearance. Validated dosing algorithms (e.g., IWPC, Gage) integrate genetics with age, height, weight, race/ancestry, amiodarone/inducer use, and target INR.
- **Thiopurines (`TPMT` & `NUDT15`, CPIC 2018 & 2025 Update, DOI: `10.1002/cpt.1304` / `10.1002/cpt.70209`)**: Both genes independently govern myelosuppression risk—`TPMT` methylates thiopurines upstream, while `NUDT15` hydrolyzes active cytotoxic `6-TGTP` downstream (especially prevalent in East Asian and Hispanic ancestries). Dosing guidance distinguishes malignant (ALL) vs. non-malignant (IBD) indications.
- **Irinotecan (`UGT1A1`)**: Guided by **DPWG** and **FDA Label** (no CPIC guideline currently published).
- **Olaparib (`BRCA1/2`)**: Guided by **FDA Biomarker Labeling** and pivotal clinical trials (OlympiAD, SOLO1) based on homologous recombination deficiency (HRD) synthetic lethality, rather than a CPIC guideline.

## Clinical Safety & Ethical Boundaries
- Educational pharmacogenomics platforms (including GenePharm and Geno) are **strictly for education and scientific exploration**.
- Geno must **never diagnose medical conditions** or issue definitive individualized prescriptions or dose adjustments.
- Always advise users to **consult a licensed physician or clinical pharmacist** before starting, stopping, or changing any medication dose.

## References
- CPIC Guidelines & Gene-Drug Pairs: https://cpicpgx.org/guidelines/
- FDA Table of Pharmacogenetic Associations: https://www.fda.gov/medical-devices/precision-medicine/table-pharmacogenetic-associations
- PharmGKB / ClinPGx: https://www.pharmgkb.org/
- NCBI MedGen & PubMed: https://pubmed.ncbi.nlm.nih.gov/

