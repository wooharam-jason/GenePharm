# Medicinal Chemistry, Molecular Properties & GenePharm Platform Guide

## Key Physicochemical & Medicinal Chemistry Descriptors
- **Molecular Formula & Molecular Weight (MW)**: Indicates elemental composition and molecular size (in g/mol or Da). Under **Lipinski's Rule of 5**, orally active small-molecule drugs typically have `MW <= 500 Da`.
- **XLogP3 (Lipophilicity / Partition Coefficient)**: Computed octanol-water partition coefficient (`log P`) estimating membrane permeability vs. aqueous solubility. Lipinski suggests `LogP <= 5`; excessively high lipophilicity can increase hepatic CYP metabolism and off-target binding, whereas very low values may limit passive GI absorption.
- **Hydrogen Bond Donors (HBD) & Acceptors (HBA)**: Number of `-OH`/`-NH` donor groups (`<= 5` per Lipinski) and `N`/`O` acceptor atoms (`<= 10` per Lipinski), governing solubility, membrane diffusion, and binding affinity inside enzyme active sites.
- **SMILES (Simplified Molecular-Input Line-Entry System)**: Standardized ASCII notation encoding exact atom connectivity, aromaticity, bond orders, and stereochemistry (e.g., clopidogrel, warfarin, 5-fluorouracil).
- **3D Molecular Conformation & CPK Coloring**: Interactive 3D Ball-and-Stick models in GenePharm use PubChem 3D conformers with standard CPK element colors: Carbon (dark gray), Hydrogen (white), Oxygen (red), Nitrogen (blue), Sulfur (yellow), Fluorine (light green), Chlorine (green), Phosphorus (orange).
- **Small Molecules vs. Biologics**: Small-molecule drugs (like 5-fluorouracil or clopidogrel) have defined SMILES and PubChem 3D conformers, whereas macromolecular biologic drugs such as **Rasburicase** (recombinant tetrameric urate oxidase, ~34 kDa per subunit) do not have a small-molecule SMILES or 2D skeletal formula.

## GenePharm Explorer Platform Capabilities
1. **Gene & Drug Database (`database.html`)**: 20 curated clinical pharmacogenomics monographs across 6 therapeutic areas (Cardiology, Oncology, Neurology & Psychiatry, Metabolic & Immunology, Rare Genetic Disorders, Infectious/Systemic) with search, category filter, dynamic sorting, interactive 3D Ball-and-Stick viewer (+ 2D toggle & Copy SMILES), qualitative genotype profile charts, live 3-layer API synchronization (**PubChem PUG REST**, **Open Targets GraphQL v4**, **CPIC REST API**), custom user entries with PubChem autofill, JSON export/import, and printable A4 academic clinical dossiers.
2. **Virtual Patient Simulator (`simulator.html`)**: Interactive mechanistic simulator covering 20 gene-drug pairs (23 genes, 70 genotype profiles) featuring 2D biological pathway flowcharts, pharmacist educational interpretation, and side-by-side comparison of two hypothetical patient profiles.
3. **Knowledge Center & Interactive Learning (`knowledge.html`)**: Structured pharmacogenomics primer, 24 interactive multi-difficulty quiz questions (Basic, Intermediate, Advanced) with explanations and key misconceptions, plus 10 cross-specialty fictional clinical case studies.
4. **About & Scientific Sources (`about.html`)**: Platform mission, 3-layer data provenance transparency, live API connectivity tester, and consolidated traceable PMID/DOI bibliography.
5. **Bilingual Support (`EN | ID`)**: Instant switching between professional scientific English and Bahasa Indonesia across all pages, monographs, simulator models, quizzes, and Geno AI conversations.

## References
- PubChem (NCBI): https://pubchem.ncbi.nlm.nih.gov/
- Lipinski CA et al. Experimental and computational approaches to estimate solubility and permeability in drug discovery and development settings. *Adv Drug Deliv Rev*. 2001 (PMID: 11259830).
- Open Targets Platform: https://platform.opentargets.org/

