# Pharmacogenomics & Pharmacogenetics Foundations

## Pharmacogenetics vs. Pharmacogenomics
- **Pharmacogenetics (PGx)** focuses on how variations in a **single gene** (for example, `CYP2C19`, `CYP2D6`, `DPYD`, or `SLCO1B1`) influence an individual's response to a specific medication.
- **Pharmacogenomics** broadens this scope to evaluate how an individual's **entire genome**—including multigene pathways, drug transporters, target receptors, and immune genes—shapes drug efficacy, dosing requirements, and adverse drug reaction (ADR) risk.
- Together, they form a cornerstone of **personalized medicine (precision pharmacotherapy)**, moving away from a "one-size-fits-all" dosing paradigm toward genotype-guided drug selection and dose optimization.

## Types of Clinically Relevant Genetic Variations
1. **SNPs (Single Nucleotide Polymorphisms)**: Single base-pair DNA substitutions (e.g., `CYP2C19*2` `c.681G>A` at `rs4244285`) that can create cryptic splice sites, missense amino acid changes, premature stop codons, or altered promoter transcription.
2. **Indels & Frameshift Variants**: Insertions or deletions of one or more nucleotides (e.g., `CFTR F508del` `c.1521_1523delCTT`, `BRCA1 c.5266dupC`).
3. **Copy Number Variations (CNVs) & Gene Duplications**: Whole-gene deletions (e.g., `CYP2D6*5`) or functional gene multiplications (e.g., `CYP2D6*1xN`, `*2xN`) that dramatically alter enzyme abundance.
4. **MHC / HLA Alleles**: Highly polymorphic Human Leukocyte Antigen genes (e.g., `HLA-B*57:01`, `HLA-B*15:02`, `HLA-B*58:01`) that mediate severe T-cell hypersensitivity reactions independent of drug metabolism.

## Standardized Allele Nomenclature (PharmVar & HGVS)
- **Star-Allele (`*`) Nomenclature**: Cataloged by **PharmVar** (Pharmacogene Variation Consortium) and used by CPIC/PharmGKB. `*1` generally denotes the reference (normal-function) allele; variants like `*2`, `*3`, `*4` denote decreased or no-function alleles, while `*17` in `CYP2C19` denotes increased transcription.
- **Diplotype**: The combination of two alleles inherited from both parents (e.g., `*1/*2`, `*2/*2`, `*1/*17`).
- **Activity Score (AS)**: Used for genes like `CYP2D6`, `CYP2C9`, and `DPYD`, where each allele receives a functional score (e.g., `0`, `0.5`, `1.0`) and the sum translates into a clinical phenotype.

## Five Standard CPIC Drug Metabolizer Phenotypes
| Phenotype | Code | Enzyme Activity | Impact on Active Drug | Impact on Prodrug (e.g., Clopidogrel, Codeine, Tamoxifen) |
|---|---|---|---|---|
| **Ultrarapid Metabolizer** | UM | Very high (gene duplication or increased transcription) | Very rapid clearance; risk of subtherapeutic levels and treatment failure | Excessive bioactivation; risk of active-metabolite toxicity (e.g., morphine toxicity with codeine in CYP2D6 UM) |
| **Rapid Metabolizer** | RM | Above normal (e.g., `CYP2C19 *1/*17`) | Moderately faster clearance | Increased active metabolite formation |
| **Normal Metabolizer** | NM | Fully functional (wild-type `*1/*1`) | Standard label dosing expected to be appropriate | Normal bioactivation at standard dosing |
| **Intermediate Metabolizer** | IM | Partially reduced (often heterozygous `*1/*2`) | Slower clearance; higher plasma exposure; may need dose reduction or monitoring | Reduced bioactivation; diminished efficacy; may need alternative drug |
| **Poor Metabolizer** | PM | Absent or severely deficient (two no-function alleles, e.g., `*2/*2`) | Marked drug accumulation; high risk of severe toxicity; avoid or drastically reduce dose | Minimal/no bioactivation; high risk of treatment failure; alternative therapy strongly advised |

## Phenoconversion (Drug–Drug–Gene Interactions)
- **Phenoconversion** occurs when a non-genetic factor—most commonly a **concomitant enzyme inhibitor** (e.g., omeprazole inhibiting CYP2C19, paroxetine/bupropion strongly inhibiting CYP2D6)—converts a genotypic Normal Metabolizer into a **functional Poor Metabolizer**.
- Clinical pharmacists must evaluate **both genotype and concomitant medications** before interpreting pharmacogenomic test results.

## References
- CPIC (Clinical Pharmacogenetics Implementation Consortium): https://cpicpgx.org/
- PharmGKB / ClinPGx: https://www.pharmgkb.org/
- PharmVar (Pharmacogene Variation Consortium): https://www.pharmvar.org/
- Caudle KE et al. Standardizing terms for clinical pharmacogenetic test results: consensus terms from CPIC. *Genet Med*. 2017 (PMID: 27441996, DOI: 10.1038/gim.2016.87).

