// ============================================================================
// GenePharm Explorer — Curated Local Clinical & Pharmacogenomic Database
// Layer 1 (Curated Data): 20 unique, scientifically documented entries.
// All PubChem molecular descriptors, NCBI Gene bands, dbSNP rsIDs, and
// CPIC/DPWG/NEJM references verified against primary scientific sources.
// ============================================================================

const DEFAULT_CPIC_DISEASES = [
  // 1. Acute Coronary Syndrome / Clopidogrel — CYP2C19
  {
    id: "clopidogrel-resistance",
    name: "Sindrom Koroner Akut & Terapi Antiplatelet (Clopidogrel)",
    altName: "Resistensi Antiplatelet Clopidogrel / Acute Coronary Syndrome & PCI",
    category: "Kardiologi",
    description: "Kondisi iskemik miokard akut dan pencegahan trombosis stent pasca-intervensi koroner perkutan (PCI) yang memerlukan penghambatan agregasi trombosit adekuat oleh clopidogrel.",
    inheritance: "Autosomal Kodominan (Polimorfisme Farmakogenomik)",
    guidelineAuthority: "CPIC",
    cpicLevel: "CPIC Level A",
    cpicGuidelineId: 100411,
    efoId: "MONDO_0005542",
    geneSymbol: "CYP2C19",
    officialGeneSymbol: "CYP2C19",
    ensemblId: "ENSG00000165841",
    ncbiGeneId: "1557",
    geneLocus: "10q23.33",
    geneRoles: ["Gen Metabolisme Obat (Drug Metabolism Gene)", "Biomarker Respons Obat"],
    variantClassificationNote: "Alel farmakogenomik (*2, *3 hilangnya fungsi; *17 peningkatan fungsi) — bukan gen penyebab penyakit koroner.",
    normalGeneFunction: "CYP2C19 mengodekan enzim monooksigenase mikrosomal hepar sitokrom P450 yang memetabolisme substrat endogen (asam lemak tak jenuh ganda) dan berperan penting dalam bioaktivasi oksidatif dua tahap prodrug clopidogrel.",
    pathophysiology: "Clopidogrel adalah prodrug thienopyridine yang memerlukan bioaktivasi hepatik dua tahap (terutama melalui CYP2C19) untuk membentuk metabolit tiol aktif yang memblokir reseptor ADP P2Y12 platelet. Individu dengan alel hilangnya fungsi (seperti CYP2C19*2 atau *3) mengalami penurunan pembentukan metabolit aktif sehingga agregasi platelet tetap tinggi dan risiko kejadian kardiovaskular mayor (MACE) atau trombosis stent meningkat pada pasien ACS/PCI.",
    drugName: "Clopidogrel (Plavix)",
    genericDrugName: "Clopidogrel",
    drugClass: "Antiplatelet Penghambat Reseptor ADP P2Y12 (Thienopyridine)",
    indication: "Sindrom koroner akut (ACS), pasca-PCI dengan pemasangan stent, dan pencegahan sekunder kejadian trombotik aterosklerotik.",
    moa: "Metabolit tiol aktif clopidogrel membentuk ikatan disulfida ireversibel dengan residu sistein pada reseptor P2Y12 platelet, menghambat aktivasi kompleks glikoprotein GPIIb/IIIa yang dimediasi ADP sepanjang masa hidup trombosit (~7–10 hari).",
    pharmacologicalTarget: "Reseptor Purinergik P2Y12 Trombosit (Target Efek) dan Enzim Hepatik CYP2C19 (Aktivator Prodrug).",
    pkAdme: {
      absorption: "Diabsorpsi cepat per oral (~50%); makanan tidak memengaruhi bioavailabilitas secara bermakna.",
      distribution: "Clopidogrel dan metabolit asam karboksilat utamanya terikat kuat pada protein plasma (94–98%).",
      metabolism: "Sekitar 85% dihidrolisis oleh esterase (CES1) menjadi metabolit asam karboksilat inaktif; ~15% dioksidasi 2 tahap oleh CYP2C19 (serta CYP1A2, CYP2B6, CYP3A4) menjadi metabolit tiol aktif.",
      excretion: "Diekskresikan ~50% melalui urin dan ~46% melalui feses dalam 120 jam."
    },
    geneticInfluenceOnDrug: "Alel *2 dan *3 menurunkan atau menghilangkan aktivitas enzim CYP2C19, mengurangi paparan metabolit aktif dan menghambat respons antiplatelet pada pasien ACS/PCI.",
    adverseReactions: "Perdarahan mukokutan atau gastrointestinal, memar, trombositopenia jarang (TTP), serta kegagalan terapi (trombosis stent) pada poor metabolizer.",
    targetPathway: "CYP2C19 mengkatalisis konversi clopidogrel → 2-okso-clopidogrel → metabolit tiol aktif. Penurunan fungsi CYP2C19 mengalihkan lebih banyak obat ke jalur esterase inaktif.",
    interactions: "Inhibitor kuat/moderat CYP2C19 (Omeprazole, Esomeprazole, Flukonazol, Fluvoxamine) dapat memicu fenokonversi menjadi aktivitas metabolizer rendah; pertimbangkan PPI dengan inhibisi CYP2C19 minimal seperti Pantoprazole bila diperlukan.",
    monitoring: "Pemantauan gejala iskemik berulang pasca-PCI, tanda perdarahan klinis, hitung trombosit berkala, dan uji reaktivitas platelet (mis. VerifyNow PRU) bila tersedia di pusat klinis.",
    variants: [
      { rsid: "rs4244285", allele: "CYP2C19*2", change: "c.681G>A (Defek splicing)", impact: "Tidak Berfungsi (No Function)", risk: "Hilangnya Fungsi (Alasan Kegagalan Prodrug)" },
      { rsid: "rs4986893", allele: "CYP2C19*3", change: "c.636G>A (p.Trp212Ter)", impact: "Tidak Berfungsi (No Function)", risk: "Hilangnya Fungsi (Stop Kodon Prematur)" },
      { rsid: "rs12248560", allele: "CYP2C19*17", change: "c.-806C>T (Promoter)", impact: "Peningkatan Fungsi (Increased Function)", risk: "Peningkatan Metabolit Aktif (Tidak Terbukti Naik Risiko Perdarahan)" }
    ],
    phenotypes: [
      { name: "Normal Metabolizer (*1/*1)", score: "Fungsi Normal", impact: "Bioaktivasi metabolit tiol aktif optimal", risk: "Respons Antiplatelet Standar", badge: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { name: "Intermediate Metabolizer (*1/*2, *1/*3)", score: "Fungsi Menurun", impact: "Pembentukan metabolit aktif menurun", risk: "Peningkatan Risiko Kejadian Iskemik (ACS/PCI)", badge: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { name: "Poor Metabolizer (*2/*2, *2/*3, *3/*3)", score: "Tidak Berfungsi", impact: "Bioaktivasi sangat menurun atau hampir tidak ada", risk: "Risiko Tinggi Trombosis Stent & MACE", badge: "border-rose-500/40 text-rose-400 bg-rose-950/30" },
      { name: "Rapid / Ultrarapid Metabolizer (*1/*17, *17/*17)", score: "Fungsi Meningkat", impact: "Pembentukan metabolit aktif meningkat & reaktivitas platelet lebih rendah", risk: "Respons Baik — CPIC 2022 Tidak Menetapkan Kenaikan Risiko Perdarahan", badge: "border-cyan-500/40 text-cyan-400 bg-cyan-950/30" }
    ],
    params: {
      pubchemCid: 60606,
      formula: "C16H16ClNO2S",
      mw: "321.8 g/mol",
      xlogp: "3.8",
      xlogpLabel: "XLogP3 (PubChem)",
      hbd: 0,
      hba: 4,
      smiles: "COC(=O)C(C1=CC=CC=C1Cl)N2CCC3=C(C2)C=CS3"
    },
    moleculeType: "clopidogrel",
    qualitativeChart: {
      title: "Profil Kualitatif Aktivasi Obat vs Risiko Klinis (CPIC 2022)",
      subtitle: "Skala kualitatif berbasis pedoman CPIC 2022 untuk indikasi ACS/PCI (bukan probabilitas numerik pasien).",
      metric1Label: "Pembentukan Metabolit Aktif",
      metric2Label: "Kekhawatiran Risiko Iskemik / Trombosis (ACS/PCI)",
      labels: ["*1/*1 (Normal)", "*1/*2 (Intermediate)", "*2/*2 (Poor)", "*17/*17 (Ultrarapid)"],
      levels1: [3, 2, 1, 4],
      levels2: [1, 3, 4, 1],
      text1: ["Aktivasi Normal", "Aktivasi Menurun", "Aktivasi Sangat Menurun", "Aktivasi Meningkat"],
      text2: ["Risiko Dasar", "Risiko Iskemik Meningkat", "Risiko Tinggi Trombosis/MACE", "Risiko Serupa Normal (Tidak Terbukti Naik Risiko Perdarahan)"],
      referenceNote: "Lee CR et al., CPIC Guideline for CYP2C19 and Clopidogrel Therapy: 2022 Update (PMID: 35034351; DOI: 10.1002/cpt.2526)."
    },
    cpicRecs: [
      { phenotype: "Normal Metabolizer (*1/*1)", action: "Terapi Standar (CPIC Strong)", details: "Pedoman CPIC 2022 merekomendasikan penggunaan clopidogrel sesuai dosis standar label (75 mg/hari pada ACS/PCI) tanpa modifikasi genotipe.", badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { phenotype: "Rapid / Ultrarapid Metabolizer (*1/*17, *17/*17)", action: "Terapi Standar (CPIC Strong — ACS/PCI)", details: "Peningkatan metabolit aktif tidak membuktikan kenaikan risiko perdarahan klinis dibanding Normal Metabolizer; gunakan clopidogrel dosis standar (75 mg/hari) pada ACS/PCI.", badgeColor: "border-cyan-500/40 text-cyan-400 bg-cyan-950/30" },
      { phenotype: "Intermediate Metabolizer (*1/*2, *1/*3)", action: "Pertimbangkan Alternatif (CPIC Strong — ACS/PCI)", details: "Pada indikasi ACS/PCI, pedoman CPIC merekomendasikan alternatif antiplatelet non-CYP2C19 (prasugrel atau ticagrelor) bila tidak ada kontraindikasi.", badgeColor: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { phenotype: "Poor Metabolizer (*2/*2, *2/*3)", action: "Hindari Clopidogrel (CPIC Strong)", details: "Pedoman CPIC merekomendasikan penghindaran clopidogrel pada ACS/PCI maupun indikasi kardiovaskular lain dan beralih ke prasugrel atau ticagrelor.", badgeColor: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    references: [
      { title: "Clinical Pharmacogenetics Implementation Consortium Guideline for CYP2C19 Genotype and Clopidogrel Therapy: 2022 Update", organization: "CPIC / Clin Pharmacol Ther", year: "2022", pmid: "35034351", doi: "10.1002/cpt.2526", evidenceLevel: "CPIC Level A (Strong)", url: "https://pubmed.ncbi.nlm.nih.gov/35034351/", supports: "Klasifikasi alel CYP2C19 dan rekomendasi alternatif antiplatelet pada ACS/PCI." },
      { title: "PubChem Compound Summary for CID 60606 (Clopidogrel)", organization: "NCBI PubChem", year: "2026", pmid: "Not Applicable", doi: "Not Applicable", evidenceLevel: "Primary Chemical Database", url: "https://pubchem.ncbi.nlm.nih.gov/compound/60606", supports: "Formula molekul, massa molar, XLogP3, donor/akseptor ikatan hidrogen, dan SMILES." }
    ],
    provenance: "Curated Data"
  },

  // 2. Hereditary Breast and Ovarian Cancer (HBOC) / Olaparib — BRCA1/BRCA2
  {
    id: "breast-ovarian-cancer",
    name: "Kanker Payudara & Ovarium Terkait Mutasi BRCA1/BRCA2",
    altName: "Hereditary Breast and Ovarian Cancer Syndrome (HBOC) & Terapi Target PARP",
    category: "Onkologi",
    description: "Keganasan payudara atau ovarium dengan varian patogenik germline atau somatik pada gen supresor tumor BRCA1/BRCA2 yang menyebabkan defisiensi rekombinasi homolog (HRD).",
    inheritance: "Autosomal Dominan (Predisposisi Germline; LOH Somatik pada Tumor)",
    guidelineAuthority: "FDA Biomarker Label / NCCN",
    cpicLevel: "FDA Biomarker Label",
    cpicGuidelineId: null,
    efoId: "MONDO_0003582",
    geneSymbol: "BRCA1 / BRCA2",
    officialGeneSymbol: "BRCA1",
    ensemblId: "ENSG00000012048",
    ncbiGeneId: "672",
    geneLocus: "17q21.31 / 13q13.1",
    geneRoles: ["Gen Kerentanan Kanker (Cancer Susceptibility Gene)", "Biomarker Seleksi Terapi Target"],
    variantClassificationNote: "Varian patogenik germline/somatik BRCA1/BRCA2 menjadi biomarker seleksi pasien untuk inhibitor PARP (bukan pedoman CPIC).",
    normalGeneFunction: "Protein BRCA1 dan BRCA2 berperan dalam perbaikan kerusakan DNA untai ganda (double-strand breaks) dengan ketepatan tinggi melalui jalur Homologous Recombination Repair (HRR) bersama RAD51.",
    pathophysiology: "Hilangnya fungsi BRCA1 atau BRCA2 melumpuhkan perbaikan DNA HRR sehingga sel tumor bergantung pada perbaikan untai tunggal yang melibatkan enzim PARP1/2. Inhibisi PARP memicu konsep synthetic lethality: akumulasi patahan DNA yang tidak dapat diperbaiki menyebabkan kematian selektif sel tumor defisien BRCA.",
    drugName: "Olaparib (Lynparza)",
    genericDrugName: "Olaparib",
    drugClass: "Inhibitor Poli (ADP-ribosa) Polimerase (PARP Inhibitor)",
    indication: "Terapi pemeliharaan atau pengobatan kanker ovarium epitelial, kanker payudara HER2-negatif metastatik/risiko tinggi, kanker pankreas, atau kanker prostat dengan mutasi BRCA1/2 patogenik.",
    moa: "Menghambat aktivitas katalitik enzim PARP1, PARP2, dan PARP3 serta memerangkap kompleks PARP-DNA pada garpu replikasi (PARP trapping), menghasilkan patahan DNA untai ganda yang mematikan sel defisien HRR.",
    pharmacologicalTarget: "Enzim PARP1, PARP2, dan PARP3.",
    pkAdme: {
      absorption: "Diabsorpsi cepat per oral dengan konsentrasi puncak plasma tercapai dalam ~1,5 jam (formulasi tablet).",
      distribution: "Ikatan protein plasma ~82%; volume distribusi ~158 L.",
      metabolism: "Dimetabolisme secara ekstensif di hepar terutama oleh CYP3A4/5 melalui reaksi oksidasi dan konjugasi glukuronida/sulfat.",
      excretion: "Eliminasi melalui urin (~44%) dan feses (~42%); waktu paruh terminal ~14,9 jam."
    },
    geneticInfluenceOnDrug: "Keberadaan varian patogenik BRCA1/BRCA2 (atau HRD positif) merupakan syarat biomarker prediktif sensitivitas terhadap olaparib.",
    adverseReactions: "Anemia, mual, kelelahan, neutropenia, trombositopenia, peningkatan kreatinin serum, serta risiko jarang sindrom mielodisplastik/AML dan pneumonitis.",
    targetPathway: "Jalur Perbaikan DNA Homologous Recombination (HRR) vs Base Excision Repair / PARP trapping.",
    interactions: "Inhibitor kuat/moderat CYP3A (itrakonazol, klaritromisin, flukonazol, diltiazem) meningkatkan paparan olaparib; penginduksi kuat CYP3A (rifampisin, karbamazepin) menurunkan paparan dan efikasi.",
    monitoring: "Hitung darah lengkap (CBC) sebelum terapi dan setiap bulan; pemantauan fungsi ginjal serta evaluasi tanda toksisitas hematologi atau gejala respiratori baru.",
    variants: [
      { rsid: "rs80357906", allele: "BRCA1 c.5266dupC", change: "c.5266dupC (p.Gln1756Profs)", impact: "Frameshift Hilangnya Fungsi", risk: "Varian Patogenik (Biomarker Sensitif PARP)" },
      { rsid: "rs80357711", allele: "BRCA1 c.68_69delAG", change: "c.68_69delAG (p.Glu23Valfs)", impact: "Trunkasi Protein BRCA1", risk: "Varian Patogenik (Biomarker Sensitif PARP)" },
      { rsid: "rs80359550", allele: "BRCA2 c.5946delT", change: "c.5946delT (p.Ser1982Argfs)", impact: "Gangguan Domain Pengikatan RAD51", risk: "Varian Patogenik (Biomarker Sensitif PARP)" }
    ],
    phenotypes: [
      { name: "Mutasi Patogenik BRCA1/2 (HRD Positif)", score: "Defisiensi HRR", impact: "Kerentanan synthetic lethality terhadap inhibisi PARP", risk: "Kandidat Terapi Target Olaparib", badge: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { name: "VUS (Variant of Uncertain Significance)", score: "Belum Pasti", impact: "Dampak fungsional HRR belum terkonfirmasi", risk: "Memerlukan Uji Fungsional / Evaluasi Klinis", badge: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { name: "BRCA Wild-Type (HR Proficient)", score: "HRR Utuh", impact: "Perbaikan DNA untai ganda tetap aktif", risk: "Sensitivitas Rendah terhadap Monoterapi PARP", badge: "border-slate-500/40 text-slate-300 bg-slate-900" }
    ],
    params: {
      pubchemCid: 23725625,
      formula: "C24H23FN4O3",
      mw: "434.5 g/mol",
      xlogp: "1.9",
      xlogpLabel: "XLogP3 (PubChem)",
      hbd: 1,
      hba: 5,
      smiles: "C1CC1C(=O)N2CCN(CC2)C(=O)C3=C(C=CC(=C3)CC4=NNC(=O)C5=CC=CC=C54)F"
    },
    moleculeType: "olaparib",
    qualitativeChart: {
      title: "Profil Kualitatif Sensitivitas Terapi Target vs Risiko Hematologi",
      subtitle: "Berdasarkan status biomarker BRCA1/2 pada label FDA dan uji klinis OlympiAD/SOLO1.",
      metric1Label: "Sensitivitas Jalur Synthetic Lethality",
      metric2Label: "Kewaspadaan Toksisitas Hematologi (Kelas Obat)",
      labels: ["Wild-Type (HR Proficient)", "VUS (Signifikansi Belum Pasti)", "BRCA1/2 Patogenik (HRD+)"],
      levels1: [1, 2, 4],
      levels2: [2, 2, 2],
      text1: ["Sensitivitas Rendah", "Efek Klinis Tidak Pasti", "Sensitivitas Tinggi (Synthetic Lethality)"],
      text2: ["Pemantauan CBC Rutin", "Pemantauan CBC Rutin", "Pemantauan CBC Ketat (Anemia/Neutropenia)"],
      referenceNote: "Robson M et al., NEJM 2017 (PMID: 28578601); Moore K et al., NEJM 2018 (PMID: 30345884)."
    },
    cpicRecs: [
      { phenotype: "BRCA1/2 Patogenik (Germline atau Somatik)", action: "Indikasi Terapi Target (FDA Label)", details: "Berdasarkan label FDA (bukan CPIC), olaparib diindikasikan pada pasien terkonfirmasi varian patogenik BRCA melalui tes pendamping tervalidasi.", badgeColor: "border-cyan-500/40 text-cyan-400 bg-cyan-950/30" },
      { phenotype: "VUS (Variant of Uncertain Significance)", action: "Tidak Digunakan Tunggal sebagai Seleksi", details: "Varian VUS tidak dianggap patogenik hingga bukti fungsional/klinis memadai; evaluasi opsi kemoterapi atau status HRD komprehensif.", badgeColor: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { phenotype: "BRCA Wild-Type tanpa HRD", action: "Pertimbangkan Regimen Non-PARP", details: "Jalur perbaikan HRR tetap fungsional sehingga manfaat monoterapi PARP umumnya terbatas; ikuti protokol onkologi standar.", badgeColor: "border-slate-500/40 text-slate-300 bg-slate-900" }
    ],
    references: [
      { title: "Olaparib for Metastatic Breast Cancer in Patients with a Germline BRCA Mutation (OlympiAD)", organization: "New England Journal of Medicine", year: "2017", pmid: "28578601", doi: "10.1056/NEJMoa1706450", evidenceLevel: "Phase III RCT / FDA Companion Biomarker", url: "https://pubmed.ncbi.nlm.nih.gov/28578601/", supports: "Efikasi olaparib pada kanker payudara metastatik HER2-negatif dengan mutasi germline BRCA." },
      { title: "Maintenance Olaparib in Patients with Newly Diagnosed Advanced Ovarian Cancer (SOLO1)", organization: "New England Journal of Medicine", year: "2018", pmid: "30345884", doi: "10.1056/NEJMoa1810858", evidenceLevel: "Phase III RCT", url: "https://pubmed.ncbi.nlm.nih.gov/30345884/", supports: "Terapi pemeliharaan olaparib pada kanker ovarium dengan mutasi BRCA1/2." },
      { title: "PubChem Compound Summary for CID 23725625 (Olaparib)", organization: "NCBI PubChem", year: "2026", pmid: "Not Applicable", doi: "Not Applicable", evidenceLevel: "Primary Chemical Database", url: "https://pubchem.ncbi.nlm.nih.gov/compound/23725625", supports: "Parameter fisikokimia dan struktur 2D olaparib." }
    ],
    provenance: "Curated Data"
  },

  // 3. Cystic Fibrosis / Ivacaftor — CFTR
  {
    id: "cystic-fibrosis",
    name: "Fibrosis Kistik (Cystic Fibrosis)",
    altName: "Mucoviscidosis & Modulator Kanal Klorida CFTR",
    category: "Genetik Langka",
    description: "Penyakit genetik multisistem autosomal resesif akibat disfungsi protein kanal ion klorida CFTR pada sel epitel paru, pankreas, saluran cerna, dan kelenjar keringat.",
    inheritance: "Autosomal Resesif",
    guidelineAuthority: "CPIC / FDA Label",
    cpicLevel: "CPIC Level A",
    cpicGuidelineId: 100409,
    efoId: "MONDO_0009061",
    geneSymbol: "CFTR",
    officialGeneSymbol: "CFTR",
    ensemblId: "ENSG00000001626",
    ncbiGeneId: "1080",
    geneLocus: "7q31.2",
    geneRoles: ["Gen Penyebab Penyakit (Disease-Causing Gene)", "Target Obat Langsung (Drug Target Gene)", "Biomarker Respons Obat"],
    variantClassificationNote: "Varian patogenik CFTR menyebabkan penyakit sekaligus menentukan respons spesifik terhadap modulator CFTR (potensiator vs korektor).",
    normalGeneFunction: "CFTR mengodekan kanal anion (klorida dan bikarbonat) yang diatur oleh ATP/cAMP pada membran apikal sel epitel untuk menjaga hidrasi mukus saluran napas dan sekresi eksokrin.",
    pathophysiology: "Mutasi CFTR mengganggu sintesis (Kelas I), pelipatan dan transportasi ke membran (Kelas II, mis. F508del), atau pembukaan gerbang kanal (Kelas III, mis. G551D). Penurunan sekresi klorida menyebabkan dehidrasi cairan permukaan jalan napas, mukus kental, obstruksi bronkus, infeksi bakteri kronis, dan insufisiensi pankreas.",
    drugName: "Ivacaftor (Kalydeco)",
    genericDrugName: "Ivacaftor",
    drugClass: "Potensiator Modulator Kanal CFTR",
    indication: "Fibrosis kistik dengan varian gating spesifik (seperti G551D) atau varian responsif ivacaftor sesuai label regulatori.",
    moa: "Ivacaftor berikatan langsung pada protein kanal CFTR di membran apikal untuk meningkatkan probabilitas terbukanya gerbang kanal (channel open probability) secara independen dari hidrolisis ATP, memulihkan transpor ion klorida.",
    pharmacologicalTarget: "Protein Kanal Klorida CFTR (Cystic Fibrosis Transmembrane Conductance Regulator).",
    pkAdme: {
      absorption: "Paparan oral meningkat signifikan (~2,5–4 kali lipat) apabila dikonsumsi bersama makanan mengandung lemak.",
      distribution: "Terikat sangat tinggi pada protein plasma (~99%, terutama albumin dan alfa-1-glikoprotein asam).",
      metabolism: "Dimetabolisme secara ekstensif oleh CYP3A4 dan CYP3A5 menjadi metabolit M1 (aktif parsial) dan M6 (inaktif).",
      excretion: "Terutama melalui feses (~87,8%) setelah eliminasi bilier; ekskresi urin minimal."
    },
    geneticInfluenceOnDrug: "Monoterapi ivacaftor sangat efektif pada varian defek gating Kelas III (G551D), namun pada homozigot F508del (defek pelipatan Kelas II) monoterapi tidak cukup tanpa kombinasi korektor (tezacaftor/elexacaftor).",
    adverseReactions: "Sakit kepala, nyeri orofaringeal, infeksi saluran napas atas, kongesti nasal, peningkatan transaminase hati (ALT/AST), dan katarak non-kongenital pada pasien anak.",
    targetPathway: "Klasifikasi fungsional mutasi CFTR (Kelas I–VI) menentukan apakah protein mencapai membran sel untuk dapat dipotensiasi oleh ivacaftor.",
    interactions: "Substrat sensitif CYP3A: inhibitor kuat CYP3A (ketokonazol, itrakonazol, klaritromisin) meningkatkan AUC ivacaftor secara tajam sehingga memerlukan pengurangan frekuensi dosis; penginduksi kuat CYP3A (rifampisin, karbamazepin) menurunkan efikasi.",
    monitoring: "Fungsi hati (ALT, AST, bilirubin) sebelum mulai, tiap 3 bulan pada tahun pertama, dan tahunan; pemeriksaan oftalmologi (slit-lamp) pediatrik; uji klorida keringat dan spirometri FEV1.",
    variants: [
      { rsid: "rs75527207", allele: "CFTR G551D", change: "c.1652G>A (p.Gly551Asp)", impact: "Defek Gating Kanal (Kelas III)", risk: "Patogenik / Responsif Tinggi Ivacaftor" },
      { rsid: "rs113993960", allele: "CFTR F508del", change: "c.1521_1523delCTT (p.Phe508del)", impact: "Defek Pelipatan & Trafficking (Kelas II)", risk: "Patogenik / Perlu Terapi Kombinasi Korektor" },
      { rsid: "rs77932196", allele: "CFTR W1282X", change: "c.3846G>A (p.Trp1282Ter)", impact: "Kodon Stop Prematur (Kelas I)", risk: "Patogenik / Non-Fungsional terhadap Monoterapi" }
    ],
    phenotypes: [
      { name: "Karier Minimal Satu Varian Gating (mis. G551D)", score: "Kelas III Gating", impact: "Kanal hadir di membran namun gerbang gagal membuka", risk: "Respons Klinis Tinggi terhadap Monoterapi Ivacaftor", badge: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { name: "F508del Homozigot", score: "Kelas II Trafficking", impact: "Protein terdegradasi sebelum mencapai membran apikal", risk: "Monoterapi Ivacaftor Tidak Direkomendasikan (Perlu Kombinasi)", badge: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { name: "Varian Nonsense Bi-alelik (mis. W1282X)", score: "Kelas I Null", impact: "Tidak terbentuk protein CFTR utuh", risk: "Refrakter terhadap Modulator Molekul Kecil Saat Ini", badge: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    params: {
      pubchemCid: 16220172,
      formula: "C24H28N2O3",
      mw: "392.5 g/mol",
      xlogp: "5.6",
      xlogpLabel: "XLogP3 (PubChem)",
      hbd: 3,
      hba: 4,
      smiles: "CC(C)(C)C1=CC(=C(C=C1NC(=O)C2=CNC3=CC=CC=C3C2=O)O)C(C)(C)C"
    },
    moleculeType: "ivacaftor",
    qualitativeChart: {
      title: "Profil Kualitatif Respons Ivacaftor Menurut Kelas Mutasi CFTR",
      subtitle: "Berdasarkan pedoman CPIC untuk CFTR & Ivacaftor serta klasifikasi kelas mutasi.",
      metric1Label: "Potensi Pemulihan Aliran Klorida (Monoterapi Ivacaftor)",
      metric2Label: "Kebutuhan Terapi Alternatif / Kombinasi",
      labels: ["G551D (Kelas III Gating)", "F508del Homozigot (Kelas II)", "W1282X Nonsense (Kelas I)"],
      levels1: [4, 1, 1],
      levels2: [1, 4, 4],
      text1: ["Respons Optimal Monoterapi", "Respons Monoterapi Minimal", "Tidak Ada Protein Target"],
      text2: ["Monoterapi Sesuai Pedoman", "Perlu Kombinasi Korektor + Potensiator", "Terapi Simptomatik / Standar"],
      referenceNote: "Clancy JP et al., CPIC Guidelines for Ivacaftor Therapy in the Context of CFTR Genotype (PMID: 24598717)."
    },
    cpicRecs: [
      { phenotype: "Minimal Satu Alel G551D (Varian Gating Kelas III)", action: "Monoterapi Ivacaftor (CPIC Strong)", details: "Pedoman CPIC merekomendasikan ivacaftor pada pasien berusia sesuai label yang memiliki setidaknya satu salinan varian G551D.", badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { phenotype: "F508del Homozigot (Tanpa Varian Gating)", action: "Hindari Monoterapi Ivacaftor", details: "Monoterapi ivacaftor tidak efektif pada F508del homozigot; gunakan regimen kombinasi korektor + potensiator (mis. elexacaftor/tezacaftor/ivacaftor).", badgeColor: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { phenotype: "Varian Kelas I Non-Fungsional", action: "Perawatan Standar Non-Modulator", details: "Pasien tanpa varian responsif modulator ditangani dengan terapi mukolitik, pembersihan jalan napas, dan manajemen infeksi.", badgeColor: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    references: [
      { title: "Clinical Pharmacogenetics Implementation Consortium (CPIC) Guidelines for Ivacaftor Therapy in the Context of CFTR Genotype", organization: "CPIC / Clin Pharmacol Ther", year: "2014", pmid: "24598717", doi: "10.1038/clpt.2014.54", evidenceLevel: "CPIC Level A (Strong)", url: "https://pubmed.ncbi.nlm.nih.gov/24598717/", supports: "Rekomendasi penggunaan ivacaftor berdasarkan genotipe G551D dan F508del." },
      { title: "PubChem Compound Summary for CID 16220172 (Ivacaftor)", organization: "NCBI PubChem", year: "2026", pmid: "Not Applicable", doi: "Not Applicable", evidenceLevel: "Primary Chemical Database", url: "https://pubchem.ncbi.nlm.nih.gov/compound/16220172", supports: "Formula molekul, MW, XLogP3, HBD/HBA, dan SMILES." }
    ],
    provenance: "Curated Data"
  },

  // 4. Thromboembolism / Warfarin — VKORC1 & CYP2C9
  {
    id: "warfarin-sensitivity",
    name: "Tromboemboli & Antikoagulasi Vitamin K (Warfarin)",
    altName: "Sensitivitas Farmakogenomik Warfarin / Atrial Fibrillation & DVT",
    category: "Kardiologi",
    description: "Pencegahan dan terapi tromboemboli vena, emboli paru, fibrilasi atrium, atau katup jantung mekanik menggunakan antagonis vitamin K warfarin dengan indeks terapi sempit.",
    inheritance: "Poligenik Kodominan (CYP2C9, VKORC1, CYP4F2)",
    guidelineAuthority: "CPIC",
    cpicLevel: "CPIC Level A",
    cpicGuidelineId: 100425,
    efoId: "MONDO_0005399",
    geneSymbol: "VKORC1 / CYP2C9",
    officialGeneSymbol: "VKORC1",
    ensemblId: "ENSG00000167397",
    ncbiGeneId: "79001",
    geneLocus: "16p11.2 / 10q23.33",
    geneRoles: ["Target Obat Langsung (VKORC1)", "Gen Metabolisme Obat (CYP2C9)"],
    variantClassificationNote: "VKORC1 (-1639G>A) memengaruhi farmakodinamik (ekspresi target), sedangkan CYP2C9 (*2, *3) memengaruhi farmakokinetik (klirens S-warfarin).",
    normalGeneFunction: "VKORC1 meregenerasi vitamin K tereduksi yang diperlukan untuk aktivasi faktor koagulasi II, VII, IX, dan X; CYP2C9 mengkatalisis hidroksilasi S-warfarin di hepatosit.",
    pathophysiology: "S-warfarin memiliki aktivitas antikoagulan 3–5 kali lebih kuat dibanding R-warfarin dan dibersihkan oleh CYP2C9. Varian promoter VKORC1 -1639G>A menurunkan ekspresi target sehingga dosis warfarin yang dibutuhkan lebih rendah, sedangkan CYP2C9*2 dan *3 menurunkan klirens S-warfarin sehingga memicu peningkatan INR berlebih dan risiko perdarahan.",
    drugName: "Warfarin (Coumadin)",
    genericDrugName: "Warfarin",
    drugClass: "Antikoagulan Antagonis Vitamin K",
    indication: "Profilaksis dan tata laksana trombosis vena dalam (DVT), emboli paru (PE), fibrilasi atrium, dan pasien katup jantung mekanik.",
    moa: "Menghambat kompleks vitamin K epoksida reduktase (VKORC1), memblokir karboksilasi gamma-glutamat residu faktor koagulasi II, VII, IX, X serta protein C dan S.",
    pharmacologicalTarget: "Vitamin K Epoxide Reductase Complex Subunit 1 (VKORC1).",
    pkAdme: {
      absorption: "Bioavailabilitas oral hampir sempurna (~95–100%); konsentrasi puncak dalam ~4 jam.",
      distribution: "Ikatan albumin plasma sangat tinggi (~99%); volume distribusi kecil (~0,14 L/kg).",
      metabolism: "Campuran rasemat: S-warfarin dimetabolisme terutama oleh CYP2C9 (7-hidroksilasi); R-warfarin oleh CYP1A2, CYP3A4, dan CYP2C19.",
      excretion: "Metabolit inaktif diekskresikan terutama melalui urin (~92%); waktu paruh efektif rata-rata ~40 jam."
    },
    geneticInfluenceOnDrug: "Kombinasi genotipe VKORC1 dan CYP2C9 (serta CYP4F2/rs12777823 pada populasi tertentu) menjelaskan proporsi besar variabilitas kebutuhan dosis pemeliharaan warfarin antar-pasien.",
    adverseReactions: "Perdarahan minor hingga mayor (hematuria, melena, perdarahan intrakranial), nekrosis kulit terkait warfarin (jarang pada defisiensi protein C).",
    targetPathway: "Farmakodinamik (VKORC1 -1639G>A menurunkan jumlah enzim target) + Farmakokinetik (CYP2C9*2/*3 memperlambat eliminasi S-warfarin).",
    interactions: "Amiodaron, flukonazol, metronidazol, dan kotrimoksazol menghambat CYP2C9 sehingga meningkatkan INR secara tajam; rifampisin dan karbamazepin menginduksi metabolisme; fluktuasi vitamin K diet memengaruhi stabilitas INR.",
    monitoring: "Pemantauan rutin International Normalized Ratio (INR; target umum 2,0–3,0 atau 2,5–3,5 pada katup mekanik tertentu), tanda perdarahan klinis, dan hemoglobin/hematokrit.",
    variants: [
      { rsid: "rs9923231", allele: "VKORC1 -1639G>A", change: "c.-1639G>A (Promoter)", impact: "Penurunan Ekspresi VKORC1", risk: "Sensitivitas Tinggi terhadap Warfarin" },
      { rsid: "rs1799853", allele: "CYP2C9*2", change: "c.430C>T (p.Arg144Cys)", impact: "Penurunan Aktivitas Enzim", risk: "Penurunan Klirens S-Warfarin" },
      { rsid: "rs1057910", allele: "CYP2C9*3", change: "c.1075A>C (p.Ile359Leu)", impact: "Penurunan Berat Aktivitas Enzim", risk: "Risiko Tinggi Supraterapeutik INR & Perdarahan" }
    ],
    phenotypes: [
      { name: "Sensitivitas Normal (VKORC1 GG / CYP2C9 *1/*1)", score: "Kebutuhan Standar", impact: "Ekspresi target dan klirens S-warfarin normal", risk: "Kebutuhan Dosis Pemeliharaan Standar", badge: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { name: "Sensitivitas Menengah (GA atau *1/*2)", score: "Kebutuhan Lebih Rendah", impact: "Reduksi target atau klirens moderat", risk: "Memerlukan Dosis Awal Lebih Rendah & Pantau INR", badge: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { name: "Sensitivitas Tinggi (VKORC1 AA + CYP2C9 *3/*3)", score: "Sensitivitas Ekstrem", impact: "Target rendah disertai klirens sangat lambat", risk: "Risiko Tinggi Perdarahan jika Memakai Dosis Empiris", badge: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    params: {
      pubchemCid: 54678486,
      formula: "C19H16O4",
      mw: "308.3 g/mol",
      xlogp: "2.7",
      xlogpLabel: "XLogP3 (PubChem)",
      hbd: 1,
      hba: 4,
      smiles: "CC(=O)CC(C1=CC=CC=C1)C2=C(C3=CC=CC=C3OC2=O)O"
    },
    moleculeType: "warfarin",
    qualitativeChart: {
      title: "Profil Kualitatif Klirens/Kebutuhan Dosis vs Risiko Supraterapeutik INR",
      subtitle: "Berdasarkan pedoman CPIC 2017 untuk Warfarin (algoritma dosis harus mempertimbangkan usia, BB, BSA, dan interaksi obat).",
      metric1Label: "Kapasitas Klirens / Kebutuhan Dosis",
      metric2Label: "Risiko Lonjakan INR pada Dosis Standar",
      labels: ["GG + *1/*1 (Normal)", "GA + *1/*2 (Moderat)", "AA + *1/*3 (Tinggi)", "AA + *3/*3 (Ekstrem)"],
      levels1: [4, 3, 2, 1],
      levels2: [1, 2, 3, 4],
      text1: ["Kebutuhan Dosis Standar", "Kebutuhan Menurun", "Kebutuhan Rendah", "Kebutuhan Sangat Rendah"],
      text2: ["Risiko Dasar", "Waspada Kenaikan INR", "Risiko Tinggi Over-Antikoagulasi", "Risiko Sangat Tinggi Perdarahan"],
      referenceNote: "Johnson JA et al., CPIC Guideline for Pharmacogenetics-Guided Warfarin Dosing: 2017 Update (PMID: 28198005)."
    },
    cpicRecs: [
      { phenotype: "VKORC1 GG + CYP2C9 *1/*1", action: "Algoritma Dosis Standar CPIC", details: "Pedoman CPIC menyarankan perhitungan dosis menggunakan algoritma farmakogenomik tervalidasi (mis. Gage/IWPC) bila hasil tersedia sebelum hari ke-5.", badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { phenotype: "VKORC1 GA atau CYP2C9 *1/*2", action: "Penurunan Dosis Awal Berbasis Algoritma", details: "Gunakan tabel/algoritma CPIC yang menyesuaikan faktor klinis dan genetik untuk menghindari lonjakan INR dini.", badgeColor: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { phenotype: "VKORC1 AA + CYP2C9 *3/*3 (atau *2/*3)", action: "Dosis Awal Sangat Rendah / Pertimbangkan DOAC", details: "Kebutuhan dosis pemeliharaan sangat rendah; pertimbangkan antikoagulan alternatif (DOAC) apabila secara klinis sesuai (bukan katup mekanik).", badgeColor: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    references: [
      { title: "Clinical Pharmacogenetics Implementation Consortium (CPIC) Guideline for Pharmacogenetics-Guided Warfarin Dosing: 2017 Update", organization: "CPIC / Clin Pharmacol Ther", year: "2017", pmid: "28198005", doi: "10.1002/cpt.668", evidenceLevel: "CPIC Level A (Strong)", url: "https://pubmed.ncbi.nlm.nih.gov/28198005/", supports: "Pengaruh gabungan CYP2C9, VKORC1, dan CYP4F2 pada penentuan dosis warfarin." },
      { title: "PubChem Compound Summary for CID 54678486 (Warfarin)", organization: "NCBI PubChem", year: "2026", pmid: "Not Applicable", doi: "Not Applicable", evidenceLevel: "Primary Chemical Database", url: "https://pubchem.ncbi.nlm.nih.gov/compound/54678486", supports: "Parameter fisikokimia dan struktur 2D warfarin." }
    ],
    provenance: "Curated Data"
  },

  // 5. Colorectal & GI Malignancy / 5-Fluorouracil — DPYD
  {
    id: "fluorouracil-toxicity",
    name: "Kanker Kolorektal & Keamanan Fluoropirimidin (5-FU)",
    altName: "Defisiensi Dihydropyrimidine Dehydrogenase (DPD) / 5-FU & Capecitabine",
    category: "Onkologi",
    description: "Kemoterapi berbasis fluoropirimidin (5-fluorouracil atau capecitabine) pada kanker kolorektal, payudara, dan saluran cerna atas yang bergantung pada katabolisme enzim DPYD.",
    inheritance: "Autosomal Kodominan (Skor Aktivitas DPYD)",
    guidelineAuthority: "CPIC",
    cpicLevel: "CPIC Level A",
    cpicGuidelineId: 100419,
    efoId: "MONDO_0005335",
    geneSymbol: "DPYD",
    officialGeneSymbol: "DPYD",
    ensemblId: "ENSG00000188641",
    ncbiGeneId: "1806",
    geneLocus: "1p21.3",
    geneRoles: ["Gen Metabolisme Obat (Drug Metabolism Gene)", "Penanda Kerentanan Toksisitas Obat"],
    variantClassificationNote: "Varian DPYD menyebabkan defisiensi enzim katabolik DPD (bukan penyebab kanker), memicu akumulasi sistemik fluoropirimidin.",
    normalGeneFunction: "DPYD mengodekan enzim dihydropyrimidine dehydrogenase (DPD), enzim pembatas laju (rate-limiting) yang menginaktivasi >80% dosis 5-fluorouracil di hepar menjadi dihydrofluorouracil.",
    pathophysiology: "Defisiensi aktivitas DPD akibat varian hilangnya atau menurunnya fungsi (seperti c.1905+1G>A [*2A], c.1679T>G [*13], c.2846A>T) menghambat katabolisme 5-FU. Akibatnya, fraksi obat yang masuk ke jalur anabolik sitotoksik meningkat drastis, menimbulkan mukositis berat, diare hemoragik, sindrom tangan-kaki, dan neutropenia yang dapat berakibat fatal.",
    drugName: "5-Fluorouracil (5-FU)",
    genericDrugName: "Fluorouracil",
    drugClass: "Antimetabolit Analog Pirimidin (Fluoropirimidin)",
    indication: "Kanker kolorektal, lambung, pankreas, payudara, serta kanker kepala dan leher.",
    moa: "Diubah intraseluler menjadi FdUMP yang menghambat timidilat sintase (TS) secara terner dengan folat sehingga menghentikan sintesis dTMP/DNA, serta menjadi FUTP/FdUTP yang mengganggu integritas RNA dan DNA.",
    pharmacologicalTarget: "Enzim Timidilat Sintase (Target Terapeutik) dan Enzim DPD (Jalur Katabolik Utama).",
    pkAdme: {
      absorption: "5-FU diberikan intravena (bioavailabilitas oral bervariasi); prodrug oralnya adalah capecitabine.",
      distribution: "Tersebar luas ke jaringan tumor, sumsum tulang, dan mukosa saluran cerna; melintasi sawar darah-otak.",
      metabolism: "Lebih dari 80% dikatabolisme di hepar oleh DPD menjadi 5-fluoro-5,6-dihydrouracil (inaktif).",
      excretion: "Diekskresikan terutama sebagai CO2 melalui pernapasan (~60–80%) dan metabolit di urin; waktu paruh IV sangat singkat (~10–20 menit) pada aktivitas DPD normal."
    },
    geneticInfluenceOnDrug: "Penurunan skor aktivitas DPYD (1,0–1,5 atau 0–0,5) meningkatkan paparan sistemik 5-FU dan risiko toksisitas derajat 3–5 secara signifikan.",
    adverseReactions: "Mielosupresi berat (neutropenia, trombositopenia), mukositis/stomatitis ulseratif, diare berat, eritrodisestesia palmar-plantar, dan kardiotoksisitas.",
    targetPathway: "Jalur Katabolik DPD (Inaktivasi >80% dosis) vs Jalur Anabolik Sitotoksik (FdUMP / FUTP).",
    interactions: "Brivudin dan sorivudin menghasilkan metabolit yang menghambat DPD secara ireversibel (kontraindikasi keras); leucovorin mempotensiasi inhibisi timidilat sintase; warfarin berpotensi berinteraksi meningkatkan INR.",
    monitoring: "Hitung darah lengkap (ANC, trombosit) sebelum setiap siklus, pemeriksaan mukosa oral, frekuensi/derajat diare, serta pemantauan toksisitas dini pada siklus pertama (titik kritis untuk penyesuaian dosis).",
    variants: [
      { rsid: "rs3918290", allele: "DPYD*2A (c.1905+1G>A)", change: "c.1905+1G>A (Splice site)", impact: "Tidak Berfungsi (Skor Nilai 0)", risk: "Defisiensi DPD Berat / Toksisitas Fatal" },
      { rsid: "rs55886062", allele: "DPYD*13 (c.1679T>G)", change: "c.1679T>G (p.Ile560Ser)", impact: "Tidak Berfungsi (Skor Nilai 0)", risk: "Defisiensi DPD Berat" },
      { rsid: "rs67376798", allele: "DPYD c.2846A>T", change: "c.2846A>T (p.Asp949Val)", impact: "Penurunan Fungsi (Skor Nilai 0,5)", risk: "Defisiensi Parsial / Risiko Toksisitas Meningkat" }
    ],
    phenotypes: [
      { name: "Normal Metabolizer (Activity Score 2,0)", score: "AS = 2,0", impact: "Katabolisme hepatik DPD berjalan normal", risk: "Risiko Toksisitas Dasar Regimen Standar", badge: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { name: "Intermediate Metabolizer (AS 1,0 atau 1,5)", score: "AS = 1,0–1,5", impact: "Katabolisme 5-FU menurun secara bermakna", risk: "Risiko Tinggi Neutropenia, Diare & Mukositis", badge: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { name: "Poor Metabolizer (AS 0 atau 0,5)", score: "AS = 0–0,5", impact: "Katabolisme 5-FU hampir tidak ada", risk: "Risiko Toksisitas Mengancam Jiwa / Fatal", badge: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    params: {
      pubchemCid: 3385,
      formula: "C4H3FN2O2",
      mw: "130.08 g/mol",
      xlogp: "-0.9",
      xlogpLabel: "XLogP3 (PubChem)",
      hbd: 2,
      hba: 3,
      smiles: "C1=C(C(=O)NC(=O)N1)F"
    },
    moleculeType: "fluorouracil",
    qualitativeChart: {
      title: "Profil Kualitatif Kapasitas Katabolisme DPD vs Risiko Toksisitas 5-FU",
      subtitle: "Berdasarkan skor aktivitas DPYD pada pedoman CPIC 2017 Update.",
      metric1Label: "Kapasitas Katabolisme Inaktivasi DPD",
      metric2Label: "Risiko Toksisitas Berat pada Dosis Standar",
      labels: ["Normal (AS 2,0)", "Intermediate (AS 1,0–1,5)", "Poor (AS 0,5)", "Poor (AS 0)"],
      levels1: [4, 2, 1, 1],
      levels2: [1, 3, 4, 4],
      text1: ["Katabolisme Normal", "Katabolisme Menurun", "Katabolisme Sangat Rendah", "Katabolisme Nihil"],
      text2: ["Risiko Dasar", "Risiko Toksisitas Tinggi", "Risiko Toksisitas Berat", "Risiko Toksisitas Fatal"],
      referenceNote: "Amstutz U et al., CPIC Guideline for DPYD Genotype and Fluoropyrimidine Dosing: 2017 Update (PMID: 29152729)."
    },
    cpicRecs: [
      { phenotype: "Normal Metabolizer (AS 2,0)", action: "Dosis Standar Sesuai Label", details: "Gunakan dosis awal standar sesuai protokol onkologi tanpa penyesuaian berbasis DPYD.", badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { phenotype: "Intermediate Metabolizer (AS 1,0–1,5)", action: "Reduksi Dosis Awal (CPIC Strong/Moderate)", details: "Pedoman CPIC merekomendasikan pengurangan dosis awal sebesar 50% (untuk AS 1,0) diikuti titrasi berdasarkan toleransi klinis.", badgeColor: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { phenotype: "Poor Metabolizer (AS 0 atau 0,5)", action: "Hindari Fluoropirimidin (CPIC Strong)", details: "Hindari penggunaan 5-FU, capecitabine, atau tegafur. Pilih regimen kemoterapi alternatif non-fluoropirimidin.", badgeColor: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    references: [
      { title: "Clinical Pharmacogenetics Implementation Consortium (CPIC) Guideline for Dihydropyrimidine Dehydrogenase Genotype and Fluoropyrimidine Dosing: 2017 Update", organization: "CPIC / Clin Pharmacol Ther", year: "2018", pmid: "29152729", doi: "10.1002/cpt.911", evidenceLevel: "CPIC Level A (Strong)", url: "https://pubmed.ncbi.nlm.nih.gov/29152729/", supports: "Activity score DPYD dan rekomendasi pengurangan dosis atau penghindaran 5-FU." },
      { title: "PubChem Compound Summary for CID 3385 (Fluorouracil)", organization: "NCBI PubChem", year: "2026", pmid: "Not Applicable", doi: "Not Applicable", evidenceLevel: "Primary Chemical Database", url: "https://pubchem.ncbi.nlm.nih.gov/compound/3385", supports: "Formula molekul, MW, XLogP3, HBD/HBA, dan SMILES." }
    ],
    provenance: "Curated Data"
  },

  // 6. HIV-1 / Abacavir — HLA-B*57:01
  {
    id: "abacavir-hypersensitivity",
    name: "Infeksi HIV-1 & Skrining Keamanan Abacavir (HLA-B*57:01)",
    altName: "Sindrom Hipersensitivitas Abacavir / HSR Imunologis",
    category: "Infeksi/Sistemik",
    description: "Tata laksana infeksi HIV-1 menggunakan antiretroviral abacavir yang memerlukan skrining alel imun HLA-B*57:01 sebelum terapi guna mencegah reaksi hipersensitivitas berat.",
    inheritance: "Kodominan (Lokus MHC Kelas I HLA-B)",
    guidelineAuthority: "CPIC",
    cpicLevel: "CPIC Level A",
    cpicGuidelineId: 100421,
    efoId: "MONDO_0005109",
    geneSymbol: "HLA-B (*57:01)",
    officialGeneSymbol: "HLA-B",
    ensemblId: "ENSG00000234745",
    ncbiGeneId: "3106",
    geneLocus: "6p21.33",
    geneRoles: ["Penanda Hipersensitivitas Obat (Drug Hypersensitivity Marker)", "Gen Presentasi Antigen Imun"],
    variantClassificationNote: "HLA-B*57:01 adalah alel sistem imun MHC Kelas I (bukan enzim pemetabolisme obat dan bukan gen penyebab HIV).",
    normalGeneFunction: "HLA-B mengodekan rantai berat molekul MHC Kelas I pada permukaan sel berinti yang mempresentasikan peptida intraseluler kepada reseptor sel T CD8+.",
    pathophysiology: "Abacavir berikatan non-kovalen secara spesifik di dalam alur pengikat peptida (F-pocket) molekul HLA-B*57:01, mengubah repertoar peptida endogen yang dipresentasikan ('altered peptide repertoire'). Hal ini memicu aktivasi sel T CD8+ poliklonal dan reaksi hipersensitivitas multisistem (demam, ruam, gejala GI/respiratori) yang berpotensi fatal terutama saat re-challenge.",
    drugName: "Abacavir (Ziagen)",
    genericDrugName: "Abacavir",
    drugClass: "Antiretroviral Penghambat Transkriptase Balik Nukleosida (NRTI)",
    indication: "Terapi kombinasi infeksi HIV-1 pada dewasa dan anak setelah skrining HLA-B*57:01 negatif.",
    moa: "Diubah intraseluler menjadi metabolit aktif carbovir trifosfat (CBV-TP), yang bersaing dengan dGTP endogen untuk menghambat enzim reverse transcriptase HIV-1 dan menghentikan elongasi rantai DNA virus.",
    pharmacologicalTarget: "Reverse Transcriptase HIV-1 (Target Antivirus); HLA-B*57:01 (Mediasi Off-Target Imunologis).",
    pkAdme: {
      absorption: "Diabsorpsi cepat per oral dengan bioavailabilitas absolut ~83%.",
      distribution: "Ikatan protein plasma ~50%; terdistribusi baik termasuk menembus cairan serebrospinal.",
      metabolism: "Dimetabolisme terutama oleh alkohol dehidrogenase (ADH) dan uridin difosfat glukuronosiltransferase (UGT), bukan melalui sitokrom P450.",
      excretion: "Terutama diekskresikan sebagai metabolit di urin (~82%) dan feses (~16%); waktu paruh ~1,5 jam."
    },
    geneticInfluenceOnDrug: "Karier HLA-B*57:01 memiliki risiko tinggi mengalami sindrom hipersensitivitas abacavir; skrining pra-terapi secara dramatis menurunkan insidensi HSR klinis.",
    adverseReactions: "Sindrom hipersensitivitas abacavir (demam, ruam, malaise, mual/muntah, sesak napas), asidosis laktat dan steatosis hepatik (efek kelas NRTI).",
    targetPathway: "Pengikatan spesifik abacavir pada F-pocket HLA-B*57:01 memicu aktivasi sel T sitotoksik tanpa melalui biotransformasi metabolik.",
    interactions: "Etanol (alkohol) bersaing pada alkohol dehidrogenase sehingga meningkatkan AUC abacavir; interaksi dengan substrat/inhibitor CYP450 minimal.",
    monitoring: "Skrining genotipe HLA-B*57:01 wajib sebelum inisiasi abacavir; edukasi pasien terkait gejala HSR; dilarang keras melakukan re-challenge bila dicurigai HSR; pantau HIV RNA dan CD4+.",
    variants: [
      { rsid: "Not Applicable", allele: "HLA-B*57:01 (Pengetikan Alel MHC)", change: "Polimorfisme multiresidu alur pengikat F-pocket", impact: "Mengikat Abacavir & Mengubah Repertoar Peptida", risk: "Kontraindikasi Abacavir (Risiko Tinggi HSR)" },
      { rsid: "rs2395029", allele: "HCP5 Tag SNP (LD dengan HLA-B*57:01)", change: "c.335T>G (Tag penanda populasi Eropa)", impact: "Ketidakseimbangan Tautan (LD) dengan HLA-B*57:01", risk: "Penanda Skrining Tidak Langsung (Variasi Populasi)" }
    ],
    phenotypes: [
      { name: "HLA-B*57:01 Negatif", score: "Non-Karier", impact: "Molekul HLA-B tidak mengikat abacavir di F-pocket", risk: "Risiko Rendah HSR Spesifik HLA-B*57:01 (Tetap Pantau Gejala Klinis)", badge: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { name: "HLA-B*57:01 Positif (Heterozigot/Homozigot)", score: "Karier Positif", impact: "Aktivasi sel T CD8+ akibat perubahan peptida endogen", risk: "Risiko Tinggi Hipersensitivitas Multisistem Berat", badge: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    params: {
      pubchemCid: 441300,
      formula: "C14H18N6O",
      mw: "286.33 g/mol",
      xlogp: "0.9",
      xlogpLabel: "XLogP3 (PubChem)",
      hbd: 3,
      hba: 6,
      smiles: "C1CC1NC2=C3C(=NC(=N2)N)N(C=N3)C4CC(C=C4)CO"
    },
    moleculeType: "abacavir",
    qualitativeChart: {
      title: "Profil Kualitatif Status HLA-B*57:01 vs Keamanan Abacavir",
      subtitle: "Berdasarkan pedoman CPIC 2014 Update (HLA-B*57:01 adalah penanda imunologi, bukan enzim metabolisme).",
      metric1Label: "Kesesuaian Klinis Pemberian Abacavir",
      metric2Label: "Risiko Reaksi Hipersensitivitas (HSR)",
      labels: ["HLA-B*57:01 Negatif", "HLA-B*57:01 Positif"],
      levels1: [4, 1],
      levels2: [1, 4],
      text1: ["Sesuai Diberikan dengan Pemantauan", "Kontraindikasi (Gunakan ARV Alternatif)"],
      text2: ["Risiko Dasar Rendah (Tidak Nol)", "Risiko Sangat Tinggi HSR Berat"],
      referenceNote: "Martin MA et al., CPIC Guidelines for HLA-B Genotype and Abacavir Dosing: 2014 Update (PMID: 24561393)."
    },
    cpicRecs: [
      { phenotype: "HLA-B*57:01 Negatif", action: "Gunakan Abacavir Sesuai Standar", details: "Abacavir dapat diberikan sesuai dosis standar; tetap edukasi dan pantau pasien karena hasil negatif tidak menihilkan seluruh kemungkinan reaksi obat.", badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { phenotype: "HLA-B*57:01 Positif", action: "Hindari Abacavir (CPIC Strong / FDA Boxed Warning)", details: "Kontraindikasi mutlak penggunaan abacavir. Pilih NRTI alternatif seperti tenofovir alafenamide (TAF) atau tenofovir disoproxil fumarate (TDF).", badgeColor: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    references: [
      { title: "Clinical Pharmacogenetics Implementation Consortium (CPIC) Guidelines for HLA-B Genotype and Abacavir Dosing: 2014 Update", organization: "CPIC / Clin Pharmacol Ther", year: "2014", pmid: "24561393", doi: "10.1038/clpt.2014.38", evidenceLevel: "CPIC Level A (Strong)", url: "https://pubmed.ncbi.nlm.nih.gov/24561393/", supports: "Skrining wajib HLA-B*57:01 sebelum terapi abacavir." },
      { title: "PubChem Compound Summary for CID 441300 (Abacavir)", organization: "NCBI PubChem", year: "2026", pmid: "Not Applicable", doi: "Not Applicable", evidenceLevel: "Primary Chemical Database", url: "https://pubchem.ncbi.nlm.nih.gov/compound/441300", supports: "Parameter fisikokimia dan struktur 2D abacavir." }
    ],
    provenance: "Curated Data"
  },

  // 7. Hypercholesterolemia / Simvastatin — SLCO1B1
  {
    id: "simvastatin-myopathy",
    name: "Hiperlipidemia & Risiko Miopati Statin (SLCO1B1 — Simvastatin)",
    altName: "Statin-Associated Musculoskeletal Symptoms (SAMS) / OATP1B1 Deficiency",
    category: "Metabolik & Imunologi",
    description: "Terapi penurun kolesterol LDL pada dislipidemia dan pencegahan penyakit kardiovaskular di mana transporter hepatik SLCO1B1 menentukan paparan sistemik simvastatin asam.",
    inheritance: "Autosomal Kodominan",
    guidelineAuthority: "CPIC",
    cpicLevel: "CPIC Level A",
    cpicGuidelineId: 100426,
    efoId: "HP_0003124",
    geneSymbol: "SLCO1B1",
    officialGeneSymbol: "SLCO1B1",
    ensemblId: "ENSG00000134538",
    ncbiGeneId: "10599",
    geneLocus: "12p12.1",
    geneRoles: ["Gen Transporter Obat (Drug Transporter Gene)", "Penanda Kerentanan Toksisitas Obat"],
    variantClassificationNote: "SLCO1B1 mengodekan transporter influks hepatik OATP1B1 (bukan enzim CYP dan bukan gen penyebab hiperkolesterolemia).",
    normalGeneFunction: "SLCO1B1 mengodekan polipeptida pengangkut anion organik OATP1B1 pada membran basolateral hepatosit yang memediasi ambilan hepatik senyawa endogen (bilirubin, asam empedu) dan obat statin dari sirkulasi portal.",
    pathophysiology: "Varian SLCO1B1 c.521T>C (terdapat pada alel *5 dan *15) menurunkan aktivitas transpor OATP1B1 ke dalam hepatosit. Akibatnya, klirens hepatik simvastatin asam menurun dan konsentrasi sistemik meningkat bermakna, memperbesar paparan jaringan otot rangka serta risiko miopati hingga rabdomiolisis.",
    drugName: "Simvastatin (Zocor)",
    genericDrugName: "Simvastatin",
    drugClass: "Inhibitor HMG-CoA Reduktase (Statin)",
    indication: "Hiperkolesterolemia primer, dislipidemia campuran, dan pencegahan kejadian kardiovaskular aterosklerotik.",
    moa: "Simvastatin adalah prodrug lakton yang dihidrolisis menjadi bentuk asam beta-hidroksi aktif yang menghambat enzim HMG-CoA reduktase di hepar secara kompetitif, menurunkan sintesis kolesterol dan meningkatkan reseptor LDL hepatik.",
    pharmacologicalTarget: "Enzim HMG-CoA Reduktase Hepatik (Target); Transporter OATP1B1 (Penentu Ambilan Hepatik).",
    pkAdme: {
      absorption: "Diabsorpsi ~85%, namun mengalami metabolisme lintas pertama hepatik yang sangat ekstensif (bioavailabilitas sistemik <5%).",
      distribution: "Terikat kuat pada protein plasma (~95%).",
      metabolism: "Dihidrolisis oleh esterase menjadi simvastatin asam aktif dan dimetabolisme secara oksidatif terutama oleh CYP3A4.",
      excretion: "Eliminasi utama melalui feses/empedu (~60%) dan urin (~13%)."
    },
    geneticInfluenceOnDrug: "Penurunan fungsi SLCO1B1 meningkatkan paparan sistemik simvastatin asam sehingga meningkatkan risiko gejala muskuloskeletal terkait statin (SAMS) terutama pada dosis 40–80 mg.",
    adverseReactions: "Mialgia, kelemahan otot proksimal, peningkatan kreatin kinase (CK), miopati, rabdomiolisis (jarang), dan peningkatan transaminase hati.",
    targetPathway: "Ambilan hepatik via OATP1B1 diperlukan baik untuk akses ke target HMG-CoA reduktase maupun untuk klirens sistemik simvastatin asam.",
    interactions: "Gemfibrozil, siklosporin, dan danazol menghambat OATP1B1/CYP3A4 (meningkatkan paparan statin); inhibitor kuat CYP3A4 (klaritromisin, itrakonazol, ritonavir) meningkatkan risiko miopati secara drastis.",
    monitoring: "Profil lipid (LDL-C), keluhan nyeri/kelemahan otot pada setiap kunjungan, serta pengukuran kadar Kreatin Kinase (CK) dan transaminase bila terdapat gejala klinis atau faktor risiko.",
    variants: [
      { rsid: "rs4149056", allele: "SLCO1B1 c.521T>C (*5 / *15)", change: "c.521T>C (p.Val174Ala)", impact: "Penurunan Fungsi Transporter OATP1B1", risk: "Risiko Meningkat Miopati Statin" },
      { rsid: "rs2306283", allele: "SLCO1B1 c.388A>G (*1B)", change: "c.388A>G (p.Asn130Asp)", impact: "Fungsi Normal (Bila Tanpa c.521T>C)", risk: "Fungsi Normal" }
    ],
    phenotypes: [
      { name: "Normal Function (c.521 TT / *1/*1)", score: "Fungsi Normal", impact: "Ambilan hepatik OATP1B1 berjalan normal", risk: "Risiko Dasar Miopati", badge: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { name: "Decreased Function (c.521 TC / *1/*5)", score: "Fungsi Menurun", impact: "Ambilan hepatik berkurang; paparan plasma meningkat", risk: "Risiko Meningkat Miopati pada Dosis Tinggi", badge: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { name: "Poor Function (c.521 CC / *5/*5)", score: "Fungsi Buruk", impact: "Penurunan tajam ambilan hepatik OATP1B1", risk: "Risiko Tinggi Miopati & Rabdomiolisis", badge: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    params: {
      pubchemCid: 54454,
      formula: "C25H38O5",
      mw: "418.6 g/mol",
      xlogp: "4.7",
      xlogpLabel: "XLogP3 (PubChem)",
      hbd: 1,
      hba: 5,
      smiles: "CCC(C)(C)C(=O)OC1CC(C=C2C1C(C(C=C2)C)CCC3CC(CC(=O)O3)O)C"
    },
    moleculeType: "simvastatin",
    qualitativeChart: {
      title: "Profil Kualitatif Ambilan Hepatik OATP1B1 vs Risiko Miopati Simvastatin",
      subtitle: "Berdasarkan pedoman CPIC 2022 untuk SLCO1B1, ABCG2, CYP2C9 dan Statin.",
      metric1Label: "Kapasitas Ambilan Hepatik via OATP1B1",
      metric2Label: "Risiko Paparan Otot & Miopati",
      labels: ["Normal Function (c.521 TT)", "Decreased Function (c.521 TC)", "Poor Function (c.521 CC)"],
      levels1: [4, 2, 1],
      levels2: [1, 3, 4],
      text1: ["Ambilan Hepatik Normal", "Ambilan Hepatik Menurun", "Ambilan Hepatik Sangat Menurun"],
      text2: ["Risiko Dasar", "Risiko Miopati Meningkat", "Risiko Tinggi Miopati"],
      referenceNote: "Cooper-DeHoff RM et al., CPIC Guideline for SLCO1B1, ABCG2, and CYP2C9 and Statin-Associated Musculoskeletal Symptoms (PMID: 35152405)."
    },
    cpicRecs: [
      { phenotype: "SLCO1B1 Normal Function", action: "Dosis Awal Standar", details: "Gunakan dosis awal simvastatin sesuai standar klinis yang dibutuhkan (hindari 80 mg kecuali kondisi khusus sesuai label FDA).", badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { phenotype: "SLCO1B1 Decreased Function", action: "Alternatif Statin atau Dosis ≤ 20 mg", details: "CPIC merekomendasikan statin alternatif (mis. rosuvastatin atau pravastatin sesuai intensitas LDL yang ditarget) atau batasi simvastatin ≤ 20 mg/hari.", badgeColor: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { phenotype: "SLCO1B1 Poor Function", action: "Pilih Statin Alternatif (CPIC Strong)", details: "Hindari simvastatin karena risiko miopati tinggi; pilih statin alternatif dengan ketergantungan OATP1B1 lebih rendah (pravastatin/fluvastatin/rosuvastatin dosis sesuai pedoman).", badgeColor: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    references: [
      { title: "The Clinical Pharmacogenetics Implementation Consortium (CPIC) Guideline for SLCO1B1, ABCG2, and CYP2C9 and Statin-Associated Musculoskeletal Symptoms", organization: "CPIC / Clin Pharmacol Ther", year: "2022", pmid: "35152405", doi: "10.1002/cpt.2557", evidenceLevel: "CPIC Level A (Strong)", url: "https://pubmed.ncbi.nlm.nih.gov/35152405/", supports: "Hubungan SLCO1B1 c.521T>C dengan miopati simvastatin dan pilihan statin alternatif." },
      { title: "PubChem Compound Summary for CID 54454 (Simvastatin)", organization: "NCBI PubChem", year: "2026", pmid: "Not Applicable", doi: "Not Applicable", evidenceLevel: "Primary Chemical Database", url: "https://pubchem.ncbi.nlm.nih.gov/compound/54454", supports: "Parameter fisikokimia dan struktur 2D simvastatin." }
    ],
    provenance: "Curated Data"
  },

  // 8. Epilepsy / Carbamazepine — HLA-B*15:02
  {
    id: "epilepsy-carbamazepine",
    name: "Epilepsi & Kejang Fokal (Risiko SJS/TEN Carbamazepine)",
    altName: "Focal-Onset Epilepsy & Trigeminal Neuralgia / HLA-B*15:02 Screening",
    category: "Neurologi & Psikiatri",
    description: "Epilepsi fokal, kejang tonik-klonik generalisata, dan neuralgia trigeminal yang diterapi dengan karbamazepin, di mana alel HLA-B*15:02 meningkatkan risiko sindrom Stevens-Johnson (SJS) dan TEN.",
    inheritance: "Kodominan (Lokus MHC Kelas I HLA-B)",
    guidelineAuthority: "CPIC",
    cpicLevel: "CPIC Level A",
    cpicGuidelineId: 100423,
    efoId: "MONDO_0005027",
    geneSymbol: "HLA-B (*15:02)",
    officialGeneSymbol: "HLA-B",
    ensemblId: "ENSG00000234745",
    ncbiGeneId: "3106",
    geneLocus: "6p21.33",
    geneRoles: ["Penanda Hipersensitivitas Obat (Drug Hypersensitivity Marker)", "Gen Presentasi Antigen Imun"],
    variantClassificationNote: "HLA-B*15:02 adalah penanda imunologi MHC Kelas I (bukan gen penyebab epilepsi dan bukan enzim metabolisme obat). HLA-A*31:01 juga terkait spektrum SCAR yang lebih luas.",
    normalGeneFunction: "HLA-B mempresentasikan fragmen peptida endogen kepada sel T CD8+ sebagai bagian dari surveilans imun adaptif.",
    pathophysiology: "Pada individu pembawa HLA-B*15:02 (prevalensi lebih tinggi di populasi Asia Tenggara dan Asia Timur), karbamazepin berikatan langsung dengan molekul HLA-B*15:02 dan reseptor sel T (konsep p-i / interaksi farmakologis dengan reseptor imun), memicu ekspansi klonal sel T CD8+ sitotoksik dan pelepasan granulysin yang menyebabkan apoptosis keratinosit masif (SJS/TEN).",
    drugName: "Carbamazepine (Tegretol)",
    genericDrugName: "Carbamazepine",
    drugClass: "Antikonvulsan / Penstabil Membran Kanal Natrium (Dibenzazepin)",
    indication: "Epilepsi kejang fokal, kejang tonik-klonik primer generalisata, dan neuralgia trigeminal.",
    moa: "Memblokir kanal natrium bergantung-tegangan (voltage-gated Na+ channels) dalam fase inaktif, menstabilkan membran neuron hiper-eksitabel dan menekan letupan potensial aksi berulang.",
    pharmacologicalTarget: "Kanal Natrium Bergantung-Tegangan (Nav) Neuronal (Target Efek); HLA-B*15:02 (Mediasi Imun SJS/TEN).",
    pkAdme: {
      absorption: "Diabsorpsi lambat dan agak bervariasi per oral; konsentrasi puncak tercapai dalam 4–8 jam (formulasi lepas cepat).",
      distribution: "Ikatan protein plasma ~76%; menembus sawar darah-otak.",
      metabolism: "Dimetabolisme di hepar terutama oleh CYP3A4 menjadi metabolit aktif carbamazepine-10,11-epoxide; mengalami autoinduksi enzim CYP3A4.",
      excretion: "Diekskresikan ~72% melalui urin dan ~28% melalui feses sebagai metabolit."
    },
    geneticInfluenceOnDrug: "Karier HLA-B*15:02 memiliki peningkatan risiko tajam mengalami SJS/TEN akibat karbamazepin, sehingga skrining genetik direkomendasikan sebelum memulai terapi terutama pada populasi berisiko.",
    adverseReactions: "SJS/TEN, ruam makulopapular, pusing, ataksia, diplopia, hiponatremia (SIADH), leukopenia, dan hepatotoksisitas.",
    targetPathway: "Interaksi imunologi langsung antara karbamazepin, molekul HLA-B*15:02, dan reseptor sel T CD8+.",
    interactions: "Karbamazepin adalah penginduksi kuat CYP3A4, CYP2C9, dan UGT sehingga mempercepat klirens kontrasepsi oral, warfarin, olaparib, dan tacrolimus; inhibitor CYP3A4 (eritromisin, verapamil) meningkatkan kadar karbamazepin.",
    monitoring: "Skrining HLA-B*15:02 sebelum inisiasi pada pasien baru; pemantauan ketat gejala kulit/mukosa selama 8–12 minggu pertama, hitung darah lengkap, natrium serum, dan fungsi hati.",
    variants: [
      { rsid: "Not Applicable", allele: "HLA-B*15:02 (Pengetikan Alel MHC)", change: "Varian sekuens spesifik alur pengikat peptida HLA-B", impact: "Memfasilitasi Aktivasi Sel T CD8+ oleh Karbamazepin", risk: "Risiko Tinggi SJS / TEN" },
      { rsid: "Not Applicable", allele: "HLA-A*31:01 (Penanda Tambahan)", change: "Alel MHC Kelas I HLA-A", impact: "Terkait Spektrum SCAR/DRESS/MPE", risk: "Peningkatan Risiko Hipersensitivitas Kutaneus" }
    ],
    phenotypes: [
      { name: "HLA-B*15:02 Negatif (dan HLA-A*31:01 Negatif)", score: "Non-Karier", impact: "Tidak membawa alel risiko spesifik SJS/TEN HLA-B*15:02", risk: "Risiko Dasar (Tetap Pantau Ruam Obat)", badge: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { name: "HLA-B*15:02 Positif", score: "Karier Positif", impact: "Presentasi imun memicu sitotoksisitas keratinosit", risk: "Risiko Tinggi SJS/TEN — Hindari Karbamazepin", badge: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    params: {
      pubchemCid: 2554,
      formula: "C15H12N2O",
      mw: "236.27 g/mol",
      xlogp: "2.5",
      xlogpLabel: "XLogP3 (PubChem)",
      hbd: 1,
      hba: 1,
      smiles: "C1=CC=C2C(=C1)C=CC3=CC=CC=C3N2C(=O)N"
    },
    moleculeType: "carbamazepine",
    qualitativeChart: {
      title: "Profil Kualitatif Status HLA-B*15:02 vs Keamanan Terapi Karbamazepin",
      subtitle: "Berdasarkan pedoman CPIC 2017 Update (HLA-B*15:02 adalah penanda imunologi, bukan enzim metabolisme).",
      metric1Label: "Kesesuaian Inisiasi Karbamazepin",
      metric2Label: "Risiko SJS/TEN Terkait HLA-B*15:02",
      labels: ["HLA-B*15:02 Negatif", "HLA-B*15:02 Positif"],
      levels1: [4, 1],
      levels2: [1, 4],
      text1: ["Dapat Digunakan dengan Pemantauan", "Hindari (Gunakan Antiepilepsi Alternatif)"],
      text2: ["Risiko Dasar (Tidak Nol)", "Risiko Tinggi SJS/TEN"],
      referenceNote: "Phillips EJ et al., CPIC Guideline for HLA Genotype and Use of Carbamazepine and Oxcarbazepine: 2017 Update (PMID: 29392710)."
    },
    cpicRecs: [
      { phenotype: "HLA-B*15:02 Negatif (Naif Karbamazepin)", action: "Gunakan Sesuai Dosis Standar", details: "Karbamazepin dapat digunakan sesuai indikasi standar; hasil negatif menurunkan risiko SJS/TEN secara bermakna tetapi tidak menghilangkan seluruh risiko ruam obat.", badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { phenotype: "HLA-B*15:02 Positif (Naif Karbamazepin)", action: "Jangan Gunakan Karbamazepin (CPIC Strong)", details: "Hindari karbamazepin (dan oxcarbazepine). Pilih antikonvulsan dengan struktur non-aromatik atau risiko HLA-B*15:02 lebih rendah seperti levetiracetam atau asam valproat sesuai kondisi klinis.", badgeColor: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    references: [
      { title: "Clinical Pharmacogenetics Implementation Consortium Guideline for HLA Genotype and Use of Carbamazepine and Oxcarbazepine: 2017 Update", organization: "CPIC / Clin Pharmacol Ther", year: "2018", pmid: "29392710", doi: "10.1002/cpt.1004", evidenceLevel: "CPIC Level A (Strong)", url: "https://pubmed.ncbi.nlm.nih.gov/29392710/", supports: "Rekomendasi skrining HLA-B*15:02 dan penghindaran karbamazepin pada karier positif." },
      { title: "PubChem Compound Summary for CID 2554 (Carbamazepine)", organization: "NCBI PubChem", year: "2026", pmid: "Not Applicable", doi: "Not Applicable", evidenceLevel: "Primary Chemical Database", url: "https://pubchem.ncbi.nlm.nih.gov/compound/2554", supports: "Parameter fisikokimia dan struktur 2D karbamazepin." }
    ],
    provenance: "Curated Data"
  },

  // 9. Gout / Allopurinol — HLA-B*58:01
  {
    id: "gout-allopurinol",
    name: "Gout & Hiperurisemia (Risiko SCAR Allopurinol — HLA-B*58:01)",
    altName: "Chronic Gout & Urate-Lowering Therapy / Allopurinol SCAR",
    category: "Metabolik & Imunologi",
    description: "Tata laksana penurun asam urat pada gout kronis atau nefrolitiasis urat dengan allopurinol, di mana alel HLA-B*58:01 berhubungan kuat dengan reaksi kulit berat (SCAR).",
    inheritance: "Kodominan (Lokus MHC Kelas I HLA-B)",
    guidelineAuthority: "CPIC",
    cpicLevel: "CPIC Level A",
    cpicGuidelineId: 100422,
    efoId: "MONDO_0005393",
    geneSymbol: "HLA-B (*58:01)",
    officialGeneSymbol: "HLA-B",
    ensemblId: "ENSG00000234745",
    ncbiGeneId: "3106",
    geneLocus: "6p21.33",
    geneRoles: ["Penanda Hipersensitivitas Obat (Drug Hypersensitivity Marker)", "Gen Presentasi Antigen Imun"],
    variantClassificationNote: "HLA-B*58:01 adalah molekul presentasi antigen MHC Kelas I — BUKAN enzim pemetabolisme obat dan BUKAN gen penyebab gout.",
    normalGeneFunction: "HLA-B mengodekan protein MHC Kelas I yang mempresentasikan peptida intraseluler kepada sel T CD8+ sitotoksik.",
    pathophysiology: "Metabolit aktif allopurinol (oksipurinol) berikatan dengan alur pengikat peptida molekul HLA-B*58:01, memicu respons imun sel T CD8+ spesifik yang menginduksi Severe Cutaneous Adverse Reactions (SCAR) termasuk SJS, TEN, dan sindrom DRESS/AHS.",
    drugName: "Allopurinol (Zyloprim)",
    genericDrugName: "Allopurinol",
    drugClass: "Inhibitor Xantin Oksidase (Penurun Asam Urat)",
    indication: "Terapi penurun asam urat pada gout kronis, pencegahan nefropati urat pada kemoterapi, dan batu kalsium oksalat/asam urat berulang.",
    moa: "Allopurinol dan metabolit utamanya oksipurinol menghambat enzim xantin oksidase secara kompetitif, mengurangi oksidasi hipoxantin menjadi xantin dan xantin menjadi asam urat.",
    pharmacologicalTarget: "Enzim Xantin Oksidase (Target Terapeutik); HLA-B*58:01 (Mediasi Reaksi Imunologis).",
    pkAdme: {
      absorption: "Diabsorpsi ~80–90% per oral dalam saluran cerna.",
      distribution: "Terdistribusi merata dalam cairan total tubuh; ikatan protein plasma dapat diabaikan.",
      metabolism: "Dioksidasi cepat (~waktu paruh 1–2 jam) oleh xantin oksidase dan aldehid oksidase menjadi metabolit aktif oksipurinol.",
      excretion: "Oksipurinol diekskresikan lambat melalui ginjal (waktu paruh ~15–24 jam; memanjang pada gangguan fungsi ginjal)."
    },
    geneticInfluenceOnDrug: "Pembawa alel HLA-B*58:01 berisiko jauh lebih tinggi mengalami SJS/TEN dan DRESS akibat allopurinol, terutama jika disertai gangguan fungsi ginjal yang meningkatkan kadar oksipurinol.",
    adverseReactions: "Ruam kulit ringan hingga SCAR (SJS, TEN, DRESS/allopurinol hypersensitivity syndrome), peningkatan enzim hati, dan gangguan gastrointestinal.",
    targetPathway: "Aktivasi imun sel T CD8+ oleh oksipurinol melalui interaksi langsung dengan molekul HLA-B*58:01.",
    interactions: "Menghambat metabolisme azathioprine dan 6-mercaptopurine melalui inhibisi xantin oksidase (risiko pansitopenia berat bila dosis tiopurin tidak diturunkan secara drastis); diuretik tiazid dan gangguan ginjal memperpanjang retensi oksipurinol.",
    monitoring: "Skrining HLA-B*58:01 sebelum terapi pada kelompok berisiko atau sesuai protokol klinik; pemantauan kadar asam urat serum, fungsi ginjal (eGFR/kreatinin), fungsi hati, dan edukasi pasien untuk menghentikan obat segera bila muncul ruam/demam.",
    variants: [
      { rsid: "Not Applicable", allele: "HLA-B*58:01 (Pengetikan Alel MHC)", change: "Varian sekuens spesifik molekul MHC Kelas I HLA-B", impact: "Pengikatan Oksipurinol & Aktivasi Sel T CD8+", risk: "Kontraindikasi Allopurinol (Risiko Tinggi SCAR)" }
    ],
    phenotypes: [
      { name: "HLA-B*58:01 Negatif", score: "Non-Karier", impact: "Tidak membawa alel risiko HLA-B*58:01", risk: "Risiko Lebih Rendah (Hasil Negatif Tidak Menghilangkan Semua Risiko SCAR)", badge: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { name: "HLA-B*58:01 Positif", score: "Karier Positif", impact: "Respons imun sel T CD8+ terhadap kompleks oksipurinol-HLA", risk: "Risiko Tinggi SJS/TEN dan Sindrom DRESS", badge: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    params: {
      pubchemCid: 135401907,
      formula: "C5H4N4O",
      mw: "136.11 g/mol",
      xlogp: "-0.7",
      xlogpLabel: "XLogP3 (PubChem)",
      hbd: 2,
      hba: 3,
      smiles: "C1=NNC2=C1C(=O)NC=N2"
    },
    moleculeType: "allopurinol",
    qualitativeChart: {
      title: "Profil Kualitatif Status HLA-B*58:01 vs Keamanan Allopurinol",
      subtitle: "Berdasarkan pedoman CPIC 2015 Update (hasil negatif tidak menghilangkan seluruh risiko SCAR).",
      metric1Label: "Kesesuaian Inisiasi Allopurinol",
      metric2Label: "Risiko SCAR Imunologis (SJS/TEN/DRESS)",
      labels: ["HLA-B*58:01 Negatif", "HLA-B*58:01 Positif"],
      levels1: [4, 1],
      levels2: [1, 4],
      text1: ["Dapat Dipertimbangkan dengan Titrasi Dosis", "Kontraindikasi (Gunakan Alternatif)"],
      text2: ["Risiko Dasar (Bukan Nol; Pantau Ruam)", "Risiko Tinggi SCAR Berat"],
      referenceNote: "Saito Y et al., CPIC Guidelines for HLA-B Genotype and Allopurinol Dosing: 2015 Update (PMID: 26094938)."
    },
    cpicRecs: [
      { phenotype: "HLA-B*58:01 Negatif", action: "Allopurinol Dapat Digunakan", details: "Gunakan dosis awal rendah yang dititrasi (terutama bila eGFR menurun) dan tetap pantau ruam kulit karena hasil negatif tidak menihilkan seluruh risiko SCAR.", badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { phenotype: "HLA-B*58:01 Positif", action: "Kontraindikasi Allopurinol (CPIC Strong)", details: "Jangan gunakan allopurinol. Pilih alternatif penurun asam urat sesuai kondisi klinis seperti febuxostat atau agen urikosurik (probenecid).", badgeColor: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    references: [
      { title: "Clinical Pharmacogenetics Implementation Consortium (CPIC) Guidelines for Human Leukocyte Antigen B (HLA-B) Genotype and Allopurinol Dosing: 2015 Update", organization: "CPIC / Clin Pharmacol Ther", year: "2016", pmid: "26094938", doi: "10.1002/cpt.161", evidenceLevel: "CPIC Level A (Strong)", url: "https://pubmed.ncbi.nlm.nih.gov/26094938/", supports: "Kontraindikasi allopurinol pada pembawa HLA-B*58:01 dan peran pemantauan klinis." },
      { title: "PubChem Compound Summary for CID 135401907 (Allopurinol)", organization: "NCBI PubChem", year: "2026", pmid: "Not Applicable", doi: "Not Applicable", evidenceLevel: "Primary Chemical Database", url: "https://pubchem.ncbi.nlm.nih.gov/compound/135401907", supports: "Parameter fisikokimia dan struktur 2D allopurinol." }
    ],
    provenance: "Curated Data"
  },

  // 10. Major Depressive Disorder / Escitalopram — CYP2C19
  {
    id: "depression-escitalopram",
    name: "Gangguan Depresi Mayor & Ansietas (CYP2C19 — Escitalopram)",
    altName: "Major Depressive Disorder (MDD) & Terapi SSRI",
    category: "Neurologi & Psikiatri",
    description: "Gangguan depresi mayor dan gangguan ansietas generalisata yang diterapi dengan penghambat ambilan kembali serotonin selektif (SSRI) escitalopram.",
    inheritance: "Autosomal Kodominan",
    guidelineAuthority: "CPIC",
    cpicLevel: "CPIC Level A",
    cpicGuidelineId: 100413,
    efoId: "MONDO_0002009",
    geneSymbol: "CYP2C19",
    officialGeneSymbol: "CYP2C19",
    ensemblId: "ENSG00000165841",
    ncbiGeneId: "1557",
    geneLocus: "10q23.33",
    geneRoles: ["Gen Metabolisme Obat (Drug Metabolism Gene)", "Biomarker Respons Obat"],
    variantClassificationNote: "CYP2C19 memengaruhi klirens metabolik escitalopram (bukan gen penyebab depresi).",
    normalGeneFunction: "CYP2C19 mengodekan enzim hepatik yang memetabolisme escitalopram menjadi metabolit demetilasi yang aktivitas farmakologisnya jauh lebih lemah.",
    pathophysiology: "Escitalopram dimetabolisme secara dominan oleh CYP2C19 (serta CYP2D6 dan CYP3A4). Pada CYP2C19 Poor Metabolizer, klirens menurun sehingga kadar plasma meningkat dan risiko efek samping (termasuk pemanjangan QTc bergantung dosis) bertambah. Sebaliknya, pada Ultrarapid Metabolizer, klirens cepat menurunkan paparan plasma dan berpotensi mengurangi respons antidepresan.",
    drugName: "Escitalopram (Lexapro / Cipralex)",
    genericDrugName: "Escitalopram",
    drugClass: "Antidepresan SSRI (Selective Serotonin Reuptake Inhibitor)",
    indication: "Gangguan depresi mayor (MDD) dan gangguan kecemasan menyeluruh (GAD).",
    moa: "S-enantiomer citalopram yang menghambat transporter serotonin (SERT / SLC6A4) secara selektif pada celah sinaps neuronal, meningkatkan konsentrasi serotonin ekstraseluler.",
    pharmacologicalTarget: "Transporter Serotonin (SERT / SLC6A4) sebagai target terapeutik; CYP2C19 sebagai enzim klirens utama.",
    pkAdme: {
      absorption: "Diabsorpsi hampir sempurna (~80%) per oral tanpa dipengaruhi makanan; puncak plasma ~5 jam.",
      distribution: "Ikatan protein plasma ~56%; volume distribusi besar (~12–26 L/kg).",
      metabolism: "N-demetilasi di hepar terutama oleh CYP2C19, diikuti CYP3A4 dan CYP2D6 menjadi S-DCT dan S-DDCT.",
      excretion: "Diekskresikan melalui urin sebagai obat induk (~8%) dan metabolit; waktu paruh ~27–32 jam pada metabolizer normal."
    },
    geneticInfluenceOnDrug: "CYP2C19 Ultrarapid Metabolizer cenderung mengalami paparan escitalopram lebih rendah, sedangkan Poor Metabolizer mengalami paparan lebih tinggi.",
    adverseReactions: "Mual, insomnia atau somnolens, disfungsi seksual, hiponatremia (SIADH), sindrom serotonin (bila dikombinasi serotonergik lain), dan pemanjangan interval QTc pada paparan tinggi.",
    targetPathway: "Klirens hepatik oleh CYP2C19 mengatur konsentrasi plasma escitalopram yang mencapai SERT di sistem saraf pusat.",
    interactions: "Kontraindikasi bersama inhibitor MAO (risiko sindrom serotonin); inhibitor CYP2C19 (omeprazole, flukonazol) meningkatkan kadar escitalopram; hati-hati dengan obat pemanjang QTc lain.",
    monitoring: "Evaluasi gejala depresi/ansietas (mis. skala PHQ-9) dan risiko bunuh diri terutama di awal terapi, efek samping GI/SSP, natrium serum pada lansia, dan EKG (QTc) bila ada faktor risiko aritmia.",
    variants: [
      { rsid: "rs4244285", allele: "CYP2C19*2", change: "c.681G>A (Defek splicing)", impact: "Tidak Berfungsi", risk: "Paparan Escitalopram Meningkat (PM bila Bi-alelik)" },
      { rsid: "rs4986893", allele: "CYP2C19*3", change: "c.636G>A (p.Trp212Ter)", impact: "Tidak Berfungsi", risk: "Paparan Escitalopram Meningkat" },
      { rsid: "rs12248560", allele: "CYP2C19*17", change: "c.-806C>T (Promoter)", impact: "Peningkatan Fungsi", risk: "Klirens Cepat / Paparan Suboptimal (UM)" }
    ],
    phenotypes: [
      { name: "Normal Metabolizer (*1/*1)", score: "Fungsi Normal", impact: "Klirens escitalopram dalam kisaran standar", risk: "Profil Efikasi & Tolerabilitas Standar", badge: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { name: "Ultrarapid Metabolizer (*17/*17)", score: "Fungsi Meningkat", impact: "Eliminasi dipercepat sehingga kadar plasma lebih rendah", risk: "Risiko Kegagalan Respons Terapeutik", badge: "border-cyan-500/40 text-cyan-400 bg-cyan-950/30" },
      { name: "Poor Metabolizer (*2/*2, *2/*3)", score: "Tidak Berfungsi", impact: "Klirens lambat dan akumulasi paparan plasma", risk: "Peningkatan Risiko Efek Samping & Pemanjangan QTc", badge: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    params: {
      pubchemCid: 146570,
      formula: "C20H21FN2O",
      mw: "324.4 g/mol",
      xlogp: "3.2",
      xlogpLabel: "XLogP3 (PubChem)",
      hbd: 0,
      hba: 4,
      smiles: "CN(C)CCCC1(C2=C(CO1)C=C(C=C2)C#N)C3=CC=C(C=C3)F"
    },
    moleculeType: "escitalopram",
    qualitativeChart: {
      title: "Profil Kualitatif Paparan Escitalopram Berdasarkan Fenotipe CYP2C19",
      subtitle: "Berdasarkan pedoman CPIC SSRI 2023 Update.",
      metric1Label: "Paparan Plasma Escitalopram",
      metric2Label: "Risiko Klinis (Kegagalan Terapi / Efek Samping QTc)",
      labels: ["*17/*17 (Ultrarapid)", "*1/*1 (Normal)", "*1/*2 (Intermediate)", "*2/*2 (Poor)"],
      levels1: [1, 3, 3, 4],
      levels2: [3, 1, 2, 4],
      text1: ["Paparan Menurun", "Paparan Normal", "Paparan Sedikit Meningkat", "Paparan Meningkat Tinggi"],
      text2: ["Risiko Kurang Respons", "Risiko Dasar", "Pantau Tolerabilitas", "Risiko Efek Samping / QTc"],
      referenceNote: "Bousman CA et al., CPIC Guideline for CYP2D6, CYP2C19, CYP2B6, SLC6A4, and HTR2A Genotypes and Serotonin Reuptake Inhibitor Antidepressants (PMID: 37032427)."
    },
    cpicRecs: [
      { phenotype: "Normal / Intermediate Metabolizer", action: "Dosis Awal Standar", details: "Gunakan dosis awal standar sesuai indikasi; titrasi secara klinis sesuai respons dan tolerabilitas.", badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { phenotype: "Ultrarapid Metabolizer (*17/*17)", action: "Pertimbangkan SSRI Non-CYP2C19", details: "CPIC merekomendasikan mempertimbangkan antidepresan alternatif yang tidak dimetabolisme utama oleh CYP2C19, atau titrasi hati-hati bila tetap dipilih.", badgeColor: "border-cyan-500/40 text-cyan-400 bg-cyan-950/30" },
      { phenotype: "Poor Metabolizer (*2/*2, *2/*3)", action: "Alternatif atau Kurangi Dosis Maksimal", details: "Pertimbangkan antidepresan non-CYP2C19 atau turunkan dosis awal sebesar 50% (perhatikan batas dosis maksimal terkait QTc).", badgeColor: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    references: [
      { title: "Clinical Pharmacogenetics Implementation Consortium (CPIC) Guideline for CYP2D6, CYP2C19, CYP2B6, SLC6A4, and HTR2A Genotypes and Serotonin Reuptake Inhibitor Antidepressants", organization: "CPIC / Clin Pharmacol Ther", year: "2023", pmid: "37032427", doi: "10.1002/cpt.2903", evidenceLevel: "CPIC Level A", url: "https://pubmed.ncbi.nlm.nih.gov/37032427/", supports: "Interpretasi CYP2C19 dan rekomendasi terapi escitalopram pada depresi." },
      { title: "PubChem Compound Summary for CID 146570 (Escitalopram)", organization: "NCBI PubChem", year: "2026", pmid: "Not Applicable", doi: "Not Applicable", evidenceLevel: "Primary Chemical Database", url: "https://pubchem.ncbi.nlm.nih.gov/compound/146570", supports: "Parameter fisikokimia dan struktur 2D escitalopram." }
    ],
    provenance: "Curated Data"
  },

  // 11. GERD / Omeprazole — CYP2C19
  {
    id: "gerd-omeprazole",
    name: "Penyakit Refluks Gastroesofageal (GERD — CYP2C19 / Omeprazole)",
    altName: "Gastroesophageal Reflux Disease, Ulkus Peptikum & Eradikasi H. pylori",
    category: "Metabolik & Imunologi",
    description: "Refluks asam lambung kronis (GERD), esofagitis erosif, dan terapi eradikasi Helicobacter pylori dengan penghambat pompa proton (PPI) omeprazole yang dimetabolisme oleh CYP2C19.",
    inheritance: "Autosomal Kodominan",
    guidelineAuthority: "CPIC",
    cpicLevel: "CPIC Level A",
    cpicGuidelineId: 110076,
    efoId: "MONDO_0007186",
    geneSymbol: "CYP2C19",
    officialGeneSymbol: "CYP2C19",
    ensemblId: "ENSG00000165841",
    ncbiGeneId: "1557",
    geneLocus: "10q23.33",
    geneRoles: ["Gen Metabolisme Obat (Drug Metabolism Gene)", "Biomarker Respons Obat"],
    variantClassificationNote: "CYP2C19 mengatur klirens omeprazole (bukan gen penyebab GERD).",
    normalGeneFunction: "CYP2C19 mengkatalisis 5-hidroksilasi omeprazole di hepatosit menjadi metabolit inaktif sebelum eliminasi.",
    pathophysiology: "Sekitar 80% klirens omeprazole bergantung pada CYP2C19. Pada CYP2C19 Normal, Rapid, atau Ultrarapid Metabolizer, klirens cepat dapat menurunkan paparan PPI sehingga penekanan asam lambung kurang optimal pada kasus berat atau eradikasi H. pylori. Sebaliknya, pada Poor Metabolizer, paparan omeprazole meningkat tinggi sehingga efek supresi asam sangat kuat tetapi risiko efek samping jangka panjang perlu dievaluasi.",
    drugName: "Omeprazole (Prilosec)",
    genericDrugName: "Omeprazole",
    drugClass: "Penghambat Pompa Proton (PPI — Benzimidazol Tersubstitusi)",
    indication: "GERD, esofagitis erosif, ulkus duodenum/gaster, sindrom Zollinger-Ellison, dan kombinasi eradikasi H. pylori.",
    moa: "Prodrug basa lemah yang terakumulasi di kanalikuli sekretori sel parietal asam lambung, terkonversi menjadi sulfenamida aktif, lalu membentuk ikatan disulfida kovalen dengan enzim H+/K+-ATPase (pompa proton) untuk menghentikan sekresi asam.",
    pharmacologicalTarget: "Enzim H+/K+-ATPase Sel Parietal Lambung (Target); CYP2C19 (Enzim Inaktivasi Utama).",
    pkAdme: {
      absorption: "Diabsorpsi di usus halus (formulasi salut enterik karena labil terhadap asam lambung); bioavailabilitas meningkat dari ~30–40% menjadi ~60% pada dosis berulang.",
      distribution: "Ikatan protein plasma ~95%.",
      metabolism: "Dimetabolisme ekstensif di hepar oleh CYP2C19 (membentuk hidroksiomeprazole) dan CYP3A4 (membentuk omeprazole sulfon).",
      excretion: "Sekitar 77% diekskresikan melalui urin sebagai metabolit dan sisanya melalui empedu/feses."
    },
    geneticInfluenceOnDrug: "CYP2C19 Rapid/Ultrarapid Metabolizer berisiko mengalami kegagalan terapi supresi asam/H. pylori pada dosis standar; Poor/Intermediate Metabolizer menunjukkan paparan sistemik lebih tinggi dan penekanan asam lebih lama.",
    adverseReactions: "Sakit kepala, nyeri perut, diare; penggunaan kronis jangka panjang berkaitan dengan hipomagnesemia, defisiensi vitamin B12, infeksi C. difficile, atau risiko fraktur.",
    targetPathway: "Klirens hepatik CYP2C19 menentukan AUC omeprazole, yang berkorelasi erat dengan derajat elevasi pH intragastrik.",
    interactions: "Omeprazole menghambat CYP2C19 secara moderat hingga kuat — menurunkan bioaktivasi clopidogrel dan meningkatkan kadar diazepam, fenitoin, serta cilostazol; elevasi pH lambung menurunkan absorpsi obat butuh asam (mis. ketokonazol, atazanavir).",
    monitoring: "Evaluasi resolusi gejala refluks/nyeri ulu hati atau konfirmasi eradikasi H. pylori; pada pemakaian kronis (>1 tahun) pertimbangkan evaluasi indikasi berkelanjutan, kadar magnesium, dan vitamin B12.",
    variants: [
      { rsid: "rs12248560", allele: "CYP2C19*17", change: "c.-806C>T (Promoter)", impact: "Peningkatan Transkripsi & Aktivitas", risk: "Klirens Cepat / Risiko Kegagalan Supresi Asam" },
      { rsid: "rs4244285", allele: "CYP2C19*2", change: "c.681G>A (Defek splicing)", impact: "Tidak Berfungsi", risk: "Paparan PPI Meningkat pada PM" }
    ],
    phenotypes: [
      { name: "Ultrarapid Metabolizer (*17/*17)", score: "Fungsi Meningkat", impact: "Klirens omeprazole sangat cepat", risk: "Risiko Subterapeutik pada GERD Berat / H. pylori", badge: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { name: "Normal Metabolizer (*1/*1)", score: "Fungsi Normal", impact: "Klirens standar (tetap waspada dosis kurang pada kondisi berat)", risk: "Respons Standar / Pertimbangkan Evaluasi Dosis", badge: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { name: "Intermediate / Poor Metabolizer (*1/*2, *2/*2)", score: "Fungsi Menurun/Nol", impact: "Paparan sistemik omeprazole meningkat", risk: "Supresi Asam Tinggi — Evaluasi Penurunan Dosis Pemeliharaan", badge: "border-cyan-500/40 text-cyan-400 bg-cyan-950/30" }
    ],
    params: {
      pubchemCid: 4594,
      formula: "C17H19N3O3S",
      mw: "345.4 g/mol",
      xlogp: "2.2",
      xlogpLabel: "XLogP3 (PubChem)",
      hbd: 1,
      hba: 6,
      smiles: "CC1=CN=C(C(=C1OC)C)CS(=O)C2=NC3=C(N2)C=C(C=C3)OC"
    },
    moleculeType: "omeprazole",
    qualitativeChart: {
      title: "Profil Kualitatif Paparan Omeprazole vs Risiko Klinis (CPIC PPI 2020)",
      subtitle: "Berdasarkan pedoman CPIC 2020 untuk CYP2C19 dan Proton Pump Inhibitors.",
      metric1Label: "Paparan Plasma Omeprazole",
      metric2Label: "Risiko Kegagalan Terapi (UM) / Paparan Berlebih Kronis (PM)",
      labels: ["*17/*17 (Ultrarapid)", "*1/*1 (Normal)", "*1/*2 (Intermediate)", "*2/*2 (Poor)"],
      levels1: [1, 2, 3, 4],
      levels2: [4, 2, 1, 2],
      text1: ["Paparan Rendah (Klirens Cepat)", "Paparan Standar", "Paparan Meningkat", "Paparan Tinggi"],
      text2: ["Risiko Kegagalan Supresi Asam", "Pantau Respons Klinis", "Respons Baik (Pertimbangkan Turun Dosis Kronis)", "Supresi Tinggi (Turunkan Dosis Pemeliharaan 50%)"],
      referenceNote: "Lima JJ et al., CPIC Guideline for CYP2C19 and Proton Pump Inhibitor Dosing (PMID: 32770672)."
    },
    cpicRecs: [
      { phenotype: "CYP2C19 Ultrarapid / Normal Metabolizer", action: "Dosis Awal Standar; Pertimbangkan Kenaikan Bila Gagal", details: "Pada Ultrarapid Metabolizer, CPIC merekomendasikan peningkatan dosis harian (mis. 2x/hari) atau pertimbangkan PPI dengan metabolisme CYP2C19 lebih rendah (rabeprazole) bila respons tidak memadai.", badgeColor: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { phenotype: "CYP2C19 Intermediate / Poor Metabolizer", action: "Mulai Standar, Kurangi 50% pada Terapi Kronis", details: "Pada terapi pemeliharaan jangka panjang (>12 minggu) dengan efikasi tercapai, CPIC menyarankan pertimbangan pengurangan dosis harian sebesar 50% untuk meminimalkan paparan berlebih.", badgeColor: "border-cyan-500/40 text-cyan-400 bg-cyan-950/30" }
    ],
    references: [
      { title: "Clinical Pharmacogenetics Implementation Consortium (CPIC) Guideline for CYP2C19 and Proton Pump Inhibitor Dosing", organization: "CPIC / Clin Pharmacol Ther", year: "2021", pmid: "32770672", doi: "10.1002/cpt.2015", evidenceLevel: "CPIC Level A", url: "https://pubmed.ncbi.nlm.nih.gov/32770672/", supports: "Hubungan genotipe CYP2C19 dengan efikasi dan penyesuaian dosis omeprazole." },
      { title: "PubChem Compound Summary for CID 4594 (Omeprazole)", organization: "NCBI PubChem", year: "2026", pmid: "Not Applicable", doi: "Not Applicable", evidenceLevel: "Primary Chemical Database", url: "https://pubchem.ncbi.nlm.nih.gov/compound/4594", supports: "Parameter fisikokimia dan struktur 2D omeprazole." }
    ],
    provenance: "Curated Data"
  },

  // 12. ER+ Breast Cancer / Tamoxifen — CYP2D6
  {
    id: "breast-cancer-tamoxifen",
    name: "Kanker Payudara Positif Reseptor Estrogen (CYP2D6 — Tamoxifen)",
    altName: "Estrogen Receptor-Positive (ER+) Breast Cancer & Bioaktivasi Endoxifen",
    category: "Onkologi",
    description: "Terapi endokrin adjuvan atau paliatif pada kanker payudara ER-positif menggunakan tamoxifen, yang membutuhkan bioaktivasi oleh enzim CYP2D6 menjadi metabolit aktif endoxifen.",
    inheritance: "Autosomal Kodominan (dengan Variasi Jumlah Salinan Gen / CNV)",
    guidelineAuthority: "CPIC",
    cpicLevel: "CPIC Level A",
    cpicGuidelineId: 100415,
    efoId: "MONDO_0006512",
    geneSymbol: "CYP2D6",
    officialGeneSymbol: "CYP2D6",
    ensemblId: "ENSG00000100197",
    ncbiGeneId: "1565",
    geneLocus: "22q13.2",
    geneRoles: ["Gen Metabolisme Obat (Drug Metabolism Gene)", "Biomarker Respons Obat"],
    variantClassificationNote: "CYP2D6 adalah enzim bioaktivasi prodrug tamoxifen (bukan gen penyebab kanker payudara).",
    normalGeneFunction: "CYP2D6 mengodekan enzim sitokrom P450 hepatik yang berperan sebagai jalur kunci pembentukan metabolit aktif endoxifen (4-hidroksi-N-desmetiltamoxifen).",
    pathophysiology: "Tamoxifen memiliki afinitas rendah terhadap reseptor estrogen (ER) dan bertindak sebagai prodrug. CYP2D6 mengkatalisis konversi tamoxifen dan N-desmetiltamoxifen menjadi endoxifen yang memiliki afinitas pengikatan ER ~100 kali lebih kuat. Pasien CYP2D6 Poor Metabolizer menghasilkan kadar endoxifen plasma jauh lebih rendah dan berisiko mengalami penurunan efektivitas terapi endokrin.",
    drugName: "Tamoxifen (Nolvadex)",
    genericDrugName: "Tamoxifen",
    drugClass: "Modulator Reseptor Estrogen Selektif (SERM)",
    indication: "Terapi adjuvan dan metastatik kanker payudara ER-positif pada pasien premenopause dan pascamenopause.",
    moa: "Metabolit aktif endoxifen dan 4-hidroksitamoxifen bersaing dengan estradiol untuk berikatan pada reseptor estrogen di jaringan payudara, menghambat transkripsi gen proliferasi yang dimediasi estrogen.",
    pharmacologicalTarget: "Reseptor Estrogen Alfa/Beta (ERα/ERβ) pada Jaringan Payudara; CYP2D6 sebagai Enzim Bioaktivasi.",
    pkAdme: {
      absorption: "Diabsorpsi baik per oral; kondisi tunak (steady-state) tamoxifen tercapai dalam ~4 minggu dan metabolit dalam ~4–8 minggu.",
      distribution: "Ikatan protein plasma sangat tinggi (>99%); volume distribusi luas.",
      metabolism: "Dimetabolisme di hepar oleh CYP3A4/5 menjadi N-desmetiltamoxifen dan terutama oleh CYP2D6 menjadi endoxifen dan 4-hidroksitamoxifen; dieliminasi melalui glukuronidasi/sulfasi.",
      excretion: "Terutama melalui empedu dan feses (~65%); ekskresi urin minimal."
    },
    geneticInfluenceOnDrug: "CYP2D6 Poor Metabolizer dan Intermediate Metabolizer menghasilkan konsentrasi endoxifen lebih rendah dibanding Normal Metabolizer.",
    adverseReactions: "Hot flashes, keringat malam, keputihan, risiko tromboemboli vena (DVT/PE), hiperplasia/kanker endometrium (efek agonis parsial di uterus), dan gangguan visual jarang.",
    targetPathway: "CYP2D6 mengkatalisis 4-hidroksilasi pada jalur N-desmetiltamoxifen → endoxifen.",
    interactions: "Inhibitor kuat CYP2D6 (paroxetine, fluoxetine, bupropion, quinidine) memicu fenokonversi berat dan menurunkan kadar endoxifen secara drastis — hindari kombinasi tersebut; pilih antidepresan dengan inhibisi CYP2D6 minimal (venlafaxine, citalopram/escitalopram bila sesuai).",
    monitoring: "Kepatuhan terapi jangka panjang (5–10 tahun), evaluasi gejala ginekologis (perdarahan vagina abnormal), tanda tromboemboli vena, pemeriksaan mata bila ada keluhan penglihatan, dan hindari inhibitor CYP2D6 bersamaan.",
    variants: [
      { rsid: "rs3892097", allele: "CYP2D6*4", change: "c.506-1G>A (Defek splicing)", impact: "Tidak Berfungsi (No Function)", risk: "Pembentukan Endoxifen Menurun Drastis" },
      { rsid: "rs1065852", allele: "CYP2D6*10", change: "c.100C>T (p.Pro34Ser)", impact: "Penurunan Fungsi (Decreased Function)", risk: "Penurunan Pembentukan Endoxifen (Umum di Asia)" },
      { rsid: "rs28371725", allele: "CYP2D6*41", change: "c.985+39G>A", impact: "Penurunan Fungsi (Splicing parsial)", risk: "Aktivitas Enzim Menurun" }
    ],
    phenotypes: [
      { name: "Normal / Ultrarapid Metabolizer (AS ≥ 1,5)", score: "AS ≥ 1,5", impact: "Bioaktivasi endoxifen berlangsung optimal", risk: "Respons Endokrin Standar (Hindari Inhibitor CYP2D6)", badge: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { name: "Intermediate Metabolizer (AS 0,5–1,0)", score: "AS 0,5–1,0", impact: "Konsentrasi endoxifen menurun moderat", risk: "Pertimbangkan Inhibitor Aromatase atau Evaluasi Dosis", badge: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { name: "Poor Metabolizer (AS = 0)", score: "AS = 0", impact: "Pembentukan endoxifen sangat rendah", risk: "Risiko Penurunan Efikasi — Rekomendasi Terapi Alternatif", badge: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    params: {
      pubchemCid: 2733526,
      formula: "C26H29NO",
      mw: "371.5 g/mol",
      xlogp: "7.1",
      xlogpLabel: "XLogP3 (PubChem)",
      hbd: 0,
      hba: 2,
      smiles: "CCC(=C(C1=CC=CC=C1)C2=CC=C(C=C2)OCCN(C)C)C3=CC=CC=C3"
    },
    moleculeType: "tamoxifen",
    qualitativeChart: {
      title: "Profil Kualitatif Bioaktivasi Endoxifen Berdasarkan Fenotipe CYP2D6",
      subtitle: "Berdasarkan pedoman CPIC 2018 untuk CYP2D6 dan Tamoxifen.",
      metric1Label: "Pembentukan Metabolit Aktif Endoxifen",
      metric2Label: "Kekhawatiran Penurunan Efikasi Endokrin",
      labels: ["Normal/UM (AS ≥ 1,5)", "Intermediate (AS 0,5–1,0)", "Poor (AS = 0)"],
      levels1: [4, 2, 1],
      levels2: [1, 3, 4],
      text1: ["Bioaktivasi Endoxifen Normal", "Bioaktivasi Menurun Moderat", "Bioaktivasi Sangat Rendah"],
      text2: ["Risiko Dasar", "Pertimbangkan Aromatase Inhibitor", "Rekomendasi Kuat Terapi Alternatif"],
      referenceNote: "Goetz MP et al., CPIC Guideline for CYP2D6 and Tamoxifen Therapy (PMID: 29385237)."
    },
    cpicRecs: [
      { phenotype: "Normal / Ultrarapid Metabolizer", action: "Tamoxifen Dosis Standar (20 mg/hari)", details: "Gunakan dosis standar tamoxifen 20 mg/hari; hindari ko-administrasi inhibitor kuat/moderat CYP2D6.", badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { phenotype: "Intermediate Metabolizer (AS 0,5–1,0)", action: "Pertimbangkan Inhibitor Aromatase", details: "Pertimbangkan inhibitor aromatase (pada pascamenopause atau dengan supresi ovarium pada premenopause) atau peningkatan dosis tamoxifen bila AI dikontraindikasikan.", badgeColor: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { phenotype: "Poor Metabolizer (AS = 0)", action: "Terapi Endokrin Alternatif (CPIC Strong)", details: "CPIC merekomendasikan penggantian ke inhibitor aromatase (anastrozole, letrozole, atau exemestane, dengan supresi fungsi ovarium pada pasien premenopause).", badgeColor: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    references: [
      { title: "Clinical Pharmacogenetics Implementation Consortium (CPIC) Guideline for CYP2D6 and Tamoxifen Therapy", organization: "CPIC / Clin Pharmacol Ther", year: "2018", pmid: "29385237", doi: "10.1002/cpt.1007", evidenceLevel: "CPIC Level A (Strong)", url: "https://pubmed.ncbi.nlm.nih.gov/29385237/", supports: "Konversi tamoxifen ke endoxifen oleh CYP2D6 dan rekomendasi terapi endokrin." },
      { title: "PubChem Compound Summary for CID 2733526 (Tamoxifen)", organization: "NCBI PubChem", year: "2026", pmid: "Not Applicable", doi: "Not Applicable", evidenceLevel: "Primary Chemical Database", url: "https://pubchem.ncbi.nlm.nih.gov/compound/2733526", supports: "Parameter fisikokimia dan struktur 2D tamoxifen." }
    ],
    provenance: "Curated Data"
  },

  // 13. Pain Management / Codeine — CYP2D6
  {
    id: "pain-codeine",
    name: "Manajemen Nyeri Akut & Pascaoperasi (CYP2D6 — Codeine)",
    altName: "Acute / Postoperative Pain & Bioaktivasi Morfin Prodrug Opioid",
    category: "Neurologi & Psikiatri",
    description: "Penatalaksanaan nyeri akut sedang hingga berat menggunakan analgesik opioid prodrug codeine, yang efektivitas dan toksisitasnya bergantung langsung pada bioaktivasi CYP2D6 menjadi morfin.",
    inheritance: "Autosomal Kodominan (termasuk Duplikasi Gen CYP2D6)",
    guidelineAuthority: "CPIC",
    cpicLevel: "CPIC Level A",
    cpicGuidelineId: 100416,
    efoId: "HP_0012531",
    geneSymbol: "CYP2D6",
    officialGeneSymbol: "CYP2D6",
    ensemblId: "ENSG00000100197",
    ncbiGeneId: "1565",
    geneLocus: "22q13.2",
    geneRoles: ["Gen Metabolisme Obat (Drug Metabolism Gene)", "Biomarker Respons Obat"],
    variantClassificationNote: "CYP2D6 mengatur aktivasi prodrug codeine menjadi morfin (bukan gen penyebab nyeri).",
    normalGeneFunction: "CYP2D6 mengkatalisis reaksi O-demetilasi codeine di hepatosit menjadi morfin yang memiliki afinitas tinggi pada reseptor opioid mu.",
    pathophysiology: "Codeine memiliki afinitas sangat lemah terhadap reseptor opioid mu dan harus diaktifkan menjadi morfin melalui CYP2D6 (~5–10% dosis pada normal metabolizer). Pada Poor Metabolizer, tidak terbentuk morfin yang memadai sehingga analgesik gagal. Sebaliknya, pada Ultrarapid Metabolizer (duplikasi alel fungsional CYP2D6), konversi codeine menjadi morfin berlangsung berlebih, memicu sedasi berat dan depresi pernapasan yang dapat berakibat fatal (terutama pada anak pasca-tonsilektomi dan ibu menyusui).",
    drugName: "Codeine",
    genericDrugName: "Codeine",
    drugClass: "Analgesik Opioid Lemah (Prodrug Agonis Reseptor Mu)",
    indication: "Nyeri akut atau kronis derajat ringan-sedang (bila analgesik non-opioid tidak mencukupi) dan antitusif; dikontraindikasikan FDA pada anak <12 tahun serta pasca-tonsilektomi/adenoidektomi <18 tahun.",
    moa: "Metabolit aktif morfin berikatan dengan reseptor opioid mu (MOR) di sistem saraf pusat, menghambat adenilil siklase, membuka kanal kalium, menutup kanal kalsium prasinaptik, dan menekan transmisi sinyal nyeri asendens.",
    pharmacologicalTarget: "Reseptor Opioid Mu (OPRM1) melalui Metabolit Aktif Morfin; CYP2D6 sebagai Enzim Aktivator Prodrug.",
    pkAdme: {
      absorption: "Diabsorpsi baik per oral (~90%); konsentrasi puncak plasma dalam ~1 jam.",
      distribution: "Ikatan protein plasma rendah (~7–25%); menembus sawar darah-otak, plasenta, dan ASI.",
      metabolism: "Sekitar 70–80% mengalami glukuronidasi via UGT2B7 (codeine-6-glukuronida), ~10% N-demetilasi via CYP3A4 (norkodein inaktif), dan ~5–10% O-demetilasi via CYP2D6 menjadi morfin aktif.",
      excretion: "Diekskresikan melalui urin (~90%) terutama sebagai konjugat glukuronida dan metabolit; waktu paruh ~2,5–3 jam."
    },
    geneticInfluenceOnDrug: "Poor Metabolizer gagal mencapai efek analgesik; Ultrarapid Metabolizer mengalami lonjakan kadar morfin dengan risiko toksisitas opioid dan depresi napas fatal.",
    adverseReactions: "Konstipasi, mual, muntah, pusing, somnolens, ketergantungan, serta risiko berat berupa depresi pernapasan, koma, dan henti napas pada Ultrarapid Metabolizer.",
    targetPathway: "O-demetilasi oleh CYP2D6 menghasilkan morfin aktif (afinitas ~200x lebih tinggi pada reseptor mu dibanding codeine induk).",
    interactions: "Inhibitor kuat CYP2D6 (fluoxetine, paroxetine, bupropion) memblokir aktivasi menjadi morfin (fenokonversi ke poor metabolizer); depresan SSP lain (benzodiazepin, alkohol) meningkatkan risiko depresi pernapasan aditif.",
    monitoring: "Skala intensitas nyeri, laju dan kedalaman pernapasan, tingkat kesadaran/sedasi (pasca-pemberian dini), serta evaluasi kontraindikasi pediatrik dan laktasi.",
    variants: [
      { rsid: "rs3892097", allele: "CYP2D6*4", change: "c.506-1G>A (Defek splicing)", impact: "Tidak Berfungsi", risk: "Kegagalan Analgesia (PM)" },
      { rsid: "rs5030655", allele: "CYP2D6*6", change: "c.454delT (Frameshift)", impact: "Tidak Berfungsi", risk: "Kegagalan Analgesia (PM)" },
      { rsid: "Not Applicable", allele: "CYP2D6*1xN / *2xN (Duplikasi Gen)", change: "Duplikasi / Multiplikasi salinan gen fungsional", impact: "Peningkatan Aktivitas Enzim (Ultrarapid)", risk: "Risiko Tinggi Toksisitas Morfin & Depresi Napas" }
    ],
    phenotypes: [
      { name: "Normal Metabolizer (AS 1,25–2,25)", score: "AS 1,25–2,25", impact: "Konversi codeine menjadi morfin berlangsung normal", risk: "Efek Analgesik & Risiko Standar", badge: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { name: "Intermediate Metabolizer (AS 0,25–1,0)", score: "AS 0,25–1,0", impact: "Pembentukan morfin menurun", risk: "Potensi Penurunan Efek Analgesik", badge: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { name: "Poor Metabolizer (AS = 0)", score: "AS = 0", impact: "Hampir tidak terbentuk morfin aktif", risk: "Kegagalan Analgesia — Hindari Codeine", badge: "border-rose-500/40 text-rose-400 bg-rose-950/30" },
      { name: "Ultrarapid Metabolizer (AS > 2,25)", score: "AS > 2,25", impact: "Konversi berlebih menjadi morfin", risk: "Risiko Tinggi Depresi Pernapasan Fatal — KONTRAINDIKASI", badge: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    params: {
      pubchemCid: 5284371,
      formula: "C18H21NO3",
      mw: "299.4 g/mol",
      xlogp: "1.1",
      xlogpLabel: "XLogP3 (PubChem)",
      hbd: 1,
      hba: 4,
      smiles: "CN1CCC23C4C1CC5=C2C(=C(C=C5)OC)OC3C(C=C4)O"
    },
    moleculeType: "codeine",
    qualitativeChart: {
      title: "Profil Kualitatif Konversi Morfin vs Risiko Klinis (CPIC Opioids 2021)",
      subtitle: "Berdasarkan pedoman CPIC 2021 untuk CYP2D6 dan Opioid (kegagalan terapi pada PM; toksisitas pada UM).",
      metric1Label: "Pembentukan Metabolit Aktif Morfin",
      metric2Label: "Kekhawatiran Klinis (Gagal Analgesia / Depresi Napas)",
      labels: ["*4/*4 (Poor)", "*1/*4 (Intermediate)", "*1/*1 (Normal)", "*1/*1xN (Ultrarapid)"],
      levels1: [1, 2, 3, 4],
      levels2: [3, 2, 1, 4],
      text1: ["Tidak Ada Morfin Aktif", "Konversi Morfin Menurun", "Konversi Morfin Normal", "Konversi Morfin Berlebih"],
      text2: ["Kegagalan Terapi Analgesik", "Respons Dapat Menurun", "Risiko Dasar Terpantau", "Risiko Depresi Napas Fatal"],
      referenceNote: "Crews KR et al., CPIC Guideline for CYP2D6, OPRM1, and COMT Genotype and Select Opioid Therapy (PMID: 33387367)."
    },
    cpicRecs: [
      { phenotype: "Normal Metabolizer", action: "Gunakan Dosis Standar Sesuai Label", details: "Gunakan codeine sesuai dosis label terendah yang efektif dengan pemantauan rutin; ikuti batas usia pediatrik FDA.", badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { phenotype: "Poor Metabolizer", action: "Hindari Codeine (CPIC Strong)", details: "Hindari codeine karena kurangnya efektivitas analgesik. Pilih analgesik non-opioid atau opioid non-CYP2D6 (mis. morfin, hidromorfon) bukan tramadol.", badgeColor: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { phenotype: "Ultrarapid Metabolizer", action: "Hindari Codeine (CPIC Strong)", details: "Kontraindikasi penggunaan codeine (maupun tramadol) akibat risiko depresi napas fatal. Gunakan analgesik non-opioid atau opioid tanpa aktivasi CYP2D6.", badgeColor: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    references: [
      { title: "Clinical Pharmacogenetics Implementation Consortium (CPIC) Guideline for CYP2D6, OPRM1, and COMT Genotype and Select Opioid Therapy", organization: "CPIC / Clin Pharmacol Ther", year: "2021", pmid: "33387367", doi: "10.1002/cpt.2149", evidenceLevel: "CPIC Level A (Strong)", url: "https://pubmed.ncbi.nlm.nih.gov/33387367/", supports: "Kontraindikasi codeine pada CYP2D6 Poor dan Ultrarapid Metabolizer." },
      { title: "PubChem Compound Summary for CID 5284371 (Codeine)", organization: "NCBI PubChem", year: "2026", pmid: "Not Applicable", doi: "Not Applicable", evidenceLevel: "Primary Chemical Database", url: "https://pubchem.ncbi.nlm.nih.gov/compound/5284371", supports: "Parameter fisikokimia dan struktur 2D codeine." }
    ],
    provenance: "Curated Data"
  },

  // 14. ADHD / Atomoxetine — CYP2D6
  {
    id: "adhd-atomoxetine",
    name: "Attention-Deficit/Hyperactivity Disorder (ADHD — CYP2D6 / Atomoxetine)",
    altName: "Terapi Non-Stimulan ADHD & Klirens Atomoxetine",
    category: "Neurologi & Psikiatri",
    description: "Gangguan pemusatan perhatian dan hiperaktivitas (ADHD) pada anak dan dewasa yang diterapi dengan penghambat ambilan kembali norepinefrin selektif atomoxetine.",
    inheritance: "Autosomal Kodominan",
    guidelineAuthority: "CPIC",
    cpicLevel: "CPIC Level A",
    cpicGuidelineId: 104243,
    efoId: "MONDO_0007743",
    geneSymbol: "CYP2D6",
    officialGeneSymbol: "CYP2D6",
    ensemblId: "ENSG00000100197",
    ncbiGeneId: "1565",
    geneLocus: "22q13.2",
    geneRoles: ["Gen Metabolisme Obat (Drug Metabolism Gene)", "Biomarker Respons Obat"],
    variantClassificationNote: "CYP2D6 memetabolisme atomoxetine (bukan gen penyebab ADHD).",
    normalGeneFunction: "CYP2D6 mengodekan enzim hepatik yang mengkatalisis 4-hidroksilasi aromatik atomoxetine menjadi 4-hidroksiatomoxetine yang selanjutnya cepat dikonjugasi.",
    pathophysiology: "Pada CYP2D6 Poor Metabolizer, waktu paruh eliminasi atomoxetine memanjang dari ~5 jam menjadi ~21–24 jam dan AUC meningkat sekitar 10 kali lipat. Peningkatan paparan sistemik ini meningkatkan insidensi efek samping (penurunan nafsu makan, insomnia, peningkatan denyut jantung/tekanan darah), sementara pasien dengan aktivitas CYP2D6 cepat atau normal mungkin memerlukan titrasi terarah bila respons klinis belum tercapai.",
    drugName: "Atomoxetine (Strattera)",
    genericDrugName: "Atomoxetine",
    drugClass: "Penghambat Ambilan Kembali Norepinefrin Selektif (SNRI Non-Stimulan ADHD)",
    indication: "Terapi ADHD pada anak usia ≥6 tahun, remaja, dan dewasa.",
    moa: "Menghambat transporter norepinefrin prasinaptik (NET / SLC6A2) secara selektif, meningkatkan konsentrasi norepinefrin dan dopamin di korteks prefrontal untuk memperbaiki atensi dan kontrol impuls.",
    pharmacologicalTarget: "Transporter Norepinefrin (NET / SLC6A2); CYP2D6 sebagai Enzim Klirens Utama.",
    pkAdme: {
      absorption: "Diabsorpsi cepat per oral; bioavailabilitas ~63% pada metabolizer ekstensif hingga ~94% pada poor metabolizer.",
      distribution: "Ikatan albumin plasma sangat tinggi (~98%).",
      metabolism: "Dimetabolisme terutama oleh CYP2D6 menjadi 4-hidroksiatomoxetine (ekipotensial namun segera diglukuronidasi); jalur minor via CYP2C19.",
      excretion: "Diekskresikan >80% melalui urin sebagai 4-hidroksiatomoxetine-O-glukuronida dan ~17% melalui feses."
    },
    geneticInfluenceOnDrug: "CYP2D6 Poor Metabolizer mengalami peningkatan paparan plasma atomoxetine yang signifikan sehingga memerlukan dosis awal dan titrasi lebih konservatif atau pemantauan paparan/efek samping.",
    adverseReactions: "Penurunan nafsu makan, mual, mulut kering, insomnia, sakit kepala, takikardia, peningkatan tekanan darah, dan kewaspadaan ideasi bunuh diri atau gangguan hati jarang.",
    targetPathway: "Inaktivasi dan klirens hepatik atomoxetine oleh CYP2D6 mengendalikan kadar plasma di korteks prefrontal dan sirkulasi perifer.",
    interactions: "Inhibitor kuat CYP2D6 (fluoxetine, paroxetine, quinidine) meniru status Poor Metabolizer sehingga meningkatkan paparan atomoxetine; kontraindikasi dengan inhibitor MAO; hati-hati bersama agonis beta-2 atau obat simpatomimetik.",
    monitoring: "Pemantauan denyut nadi, tekanan darah, berat badan/pertumbuhan pada anak, respons gejala ADHD, serta kualitas tidur dan nafsu makan selama fase titrasi.",
    variants: [
      { rsid: "rs3892097", allele: "CYP2D6*4", change: "c.506-1G>A", impact: "Tidak Berfungsi", risk: "Paparan Atomoxetine Meningkat Tajam pada PM" },
      { rsid: "rs1065852", allele: "CYP2D6*10", change: "c.100C>T (p.Pro34Ser)", impact: "Penurunan Fungsi", risk: "Klirens Menurun Moderat" }
    ],
    phenotypes: [
      { name: "Normal / Ultrarapid Metabolizer", score: "AS ≥ 1,25", impact: "Klirens atomoxetine cepat/standar", risk: "Titrasi Standar — Pantau Respons Klinis", badge: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { name: "Intermediate Metabolizer", score: "AS 0,25–1,0", impact: "Klirens sedikit menurun hingga moderat", risk: "Mulai Dosis Standar; Titrasi Sesuai Tolerabilitas", badge: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { name: "Poor Metabolizer (AS = 0)", score: "AS = 0", impact: "Klirens sangat lambat (~10x paparan lebih tinggi)", risk: "Risiko Tinggi Efek Samping — Dosis Awal & Titrasi Lambat", badge: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    params: {
      pubchemCid: 54841,
      formula: "C17H21NO",
      mw: "255.35 g/mol",
      xlogp: "3.7",
      xlogpLabel: "XLogP3 (PubChem)",
      hbd: 1,
      hba: 2,
      smiles: "CC1=CC=CC=C1OC(CCNC)C2=CC=CC=C2"
    },
    moleculeType: "atomoxetine",
    qualitativeChart: {
      title: "Profil Kualitatif Paparan Atomoxetine Menurut Fenotipe CYP2D6",
      subtitle: "Berdasarkan pedoman CPIC 2019 untuk CYP2D6 dan Atomoxetine.",
      metric1Label: "Paparan Sistemik Atomoxetine (AUC)",
      metric2Label: "Risiko Efek Samping Kardiovaskular/GI pada Dosis Standar",
      labels: ["Normal/UM", "Intermediate", "Poor Metabolizer"],
      levels1: [2, 3, 4],
      levels2: [1, 2, 4],
      text1: ["Paparan Standar/Lebih Rendah", "Paparan Meningkat Moderat", "Paparan Meningkat Tinggi"],
      text2: ["Tolerabilitas Standar", "Pantau Gejala Titrasi", "Risiko Tinggi Efek Samping (Titrasi Konservatif)"],
      referenceNote: "Brown JT et al., CPIC Guideline for CYP2D6 Genotype and Atomoxetine Therapy (PMID: 30801677)."
    },
    cpicRecs: [
      { phenotype: "Normal / Ultrarapid Metabolizer", action: "Inisiasi Standar & Evaluasi Dosis Target", details: "Mulai dengan dosis standar label; bila respons tidak memadai setelah 2 minggu dan ditoleransi baik, titrasi menuju dosis target atau pertimbangkan alternatif bila kadar tetap subterapeutik pada UM.", badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { phenotype: "Intermediate Metabolizer (AS 0,25–1,0)", action: "Inisiasi Standar & Pantau Efek Samping", details: "Mulai dosis standar; jika tidak ada respons setelah beberapa minggu dan ditoleransi, tingkatkan perlahan atau evaluasi kadar plasma bila tersedia.", badgeColor: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { phenotype: "Poor Metabolizer (AS = 0)", action: "Mulai Dosis Rendah, Titrasi Setelah 4 Minggu", details: "Sesuai CPIC dan label FDA, mulai dengan dosis awal standar rendah dan tunda peningkatan ke dosis target hingga minimal 4 minggu bila diperlukan secara klinis.", badgeColor: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    references: [
      { title: "Clinical Pharmacogenetics Implementation Consortium (CPIC) Guideline for CYP2D6 Genotype and Atomoxetine Therapy", organization: "CPIC / Clin Pharmacol Ther", year: "2019", pmid: "30801677", doi: "10.1002/cpt.1409", evidenceLevel: "CPIC Level A", url: "https://pubmed.ncbi.nlm.nih.gov/30801677/", supports: "Peningkatan paparan atomoxetine pada CYP2D6 Poor Metabolizer dan strategi titrasi dosis." },
      { title: "PubChem Compound Summary for CID 54841 (Atomoxetine)", organization: "NCBI PubChem", year: "2026", pmid: "Not Applicable", doi: "Not Applicable", evidenceLevel: "Primary Chemical Database", url: "https://pubchem.ncbi.nlm.nih.gov/compound/54841", supports: "Parameter fisikokimia dan struktur 2D atomoxetine." }
    ],
    provenance: "Curated Data"
  },

  // 15. Acute Lymphoblastic Leukemia / Mercaptopurine — TPMT & NUDT15
  {
    id: "all-mercaptopurine",
    name: "Leukemia Limfoblastik Akut (ALL — TPMT & NUDT15 / Mercaptopurine)",
    altName: "Acute Lymphoblastic Leukemia & Terapi Pemeliharaan Tiopurin (6-MP)",
    category: "Onkologi",
    description: "Fase pemeliharaan kemoterapi Leukemia Limfoblastik Akut (ALL) menggunakan 6-mercaptopurine (6-MP), di mana dua gen berbeda (TPMT dan NUDT15) mengatur risiko mielosupresi tiopurin.",
    inheritance: "Autosomal Kodominan (Dua Lokus Gen Independen: TPMT dan NUDT15)",
    guidelineAuthority: "CPIC",
    cpicLevel: "CPIC Level A",
    cpicGuidelineId: 100428,
    efoId: "MONDO_0004967",
    geneSymbol: "TPMT / NUDT15",
    officialGeneSymbol: "TPMT",
    ensemblId: "ENSG00000137364",
    ncbiGeneId: "7172",
    geneLocus: "6p22.3 / 13q14.2",
    geneRoles: ["Gen Metabolisme Obat (TPMT & NUDT15)", "Penanda Kerentanan Toksisitas Obat"],
    variantClassificationNote: "TPMT (metilasi/inaktivasi tiopurin) dan NUDT15 (hidrolisis nukleotida tioguanin aktif 6-TGTP) adalah dua gen berbeda dengan fungsi enzimatik yang berbeda.",
    normalGeneFunction: "TPMT memetilasi 6-mercaptopurine dan metabolit intermedietnya menjadi bentuk inaktif sehingga membatasi pembentukan 6-TGN. Sementara itu, NUDT15 mendefosforilasi metabolit trifosfat aktif (6-TGTP menjadi 6-TGMP) untuk mencegah inkorporasi toksik ke DNA dan RNA.",
    pathophysiology: "Defisiensi TPMT meningkatkan produksi total 6-tioguanin nukleotida (6-TGN), sedangkan defisiensi NUDT15 mencegah pemecahan 6-TGTP aktif menjadi monofosfat inaktif (tanpa harus mengubah total 6-TGN eritrosit secara identik). Keduanya berujung pada akumulasi nukleotida sitotoksik dalam sel hematopoietik, menyebabkan neutropenia berat, pansitopenia, dan infeksi mengancam jiwa pada dosis standar.",
    drugName: "6-Mercaptopurine (Purinethol)",
    genericDrugName: "Mercaptopurine",
    drugClass: "Antimetabolit Analog Purin (Tiopurin)",
    indication: "Terapi pemeliharaan Leukemia Limfoblastik Akut (ALL) pada anak dan dewasa.",
    moa: "Diubah oleh HPRT menjadi 6-thioinosine monophosphate dan kemudian menjadi 6-thioguanine nucleotides (6-TGN / 6-TGTP) yang berinkorporasi ke DNA/RNA sel leukemia serta menghambat sintesis purin de novo.",
    pharmacologicalTarget: "Sintesis Purin De Novo & Replikasi DNA (Target); TPMT & NUDT15 (Dua Jalur Inaktivasi Berbeda).",
    pkAdme: {
      absorption: "Absorpsi oral tidak lengkap dan bervariasi (~16–50%).",
      distribution: "Tersebar luas dalam cairan tubuh; penetrasi cairan serebrospinal terbatas; ikatan protein ~19%.",
      metabolism: "Tiga jalur kompetitif: anabolisme via HPRT menjadi 6-TGN aktif; inaktivasi via xantin oksidase; dan S-metilasi via TPMT. NUDT15 menghidrolisis 6-TGTP/TdGTP aktif di hilir.",
      excretion: "Diekskresikan melalui urin sebagai obat induk dan metabolit asam tiourat."
    },
    geneticInfluenceOnDrug: "Defisiensi TPMT atau NUDT15 secara drastis menurunkan toleransi dosis 6-mercaptopurine dan meningkatkan risiko mielosupresi berat pada awal terapi.",
    adverseReactions: "Mielosupresi berat (neutropenia, leukopenia, trombositopenia, anemia), hepatotoksisitas (kolestasis/transaminitis), pankreatitis, mual, dan mukositis.",
    targetPathway: "TPMT menginaktivasi 6-MP di jalur hulu melalui metilasi; NUDT15 menonaktifkan 6-TGTP/TdGTP di jalur hilir melalui hidrolisis pirofosfat.",
    interactions: "Allopurinol atau febuxostat menghambat xantin oksidase sehingga meningkatkan kadar 6-MP dan risiko mielotoksisitas berat (wajib penyesuaian dosis drastis); aminosalisilat (mesalamin, sulfasalazin) menghambat TPMT secara moderat.",
    monitoring: "Hitung darah lengkap (CBC dengan ANC dan trombosit) mingguan saat inisiasi dan penyesuaian dosis, fungsi hati (ALT, AST, bilirubin) berkala, serta evaluasi defisiensi kombinasi TPMT + NUDT15.",
    variants: [
      { rsid: "rs1800462", allele: "TPMT*2", change: "c.238G>C (p.Ala80Pro)", impact: "Tidak Berfungsi (TPMT)", risk: "Akumulasi 6-TGN / Risiko Mielosupresi" },
      { rsid: "rs1800460", allele: "TPMT*3B (Komponen *3A)", change: "c.460G>A (p.Ala154Thr)", impact: "Tidak Berfungsi (TPMT)", risk: "Penurunan Metilasi Tiopurin" },
      { rsid: "rs1142345", allele: "TPMT*3C (dan Komponen *3A)", change: "c.719A>G (p.Tyr240Cys)", impact: "Tidak Berfungsi (TPMT)", risk: "Risiko Tinggi Mielosupresi" },
      { rsid: "rs116855232", allele: "NUDT15*3", change: "c.415C>T (p.Arg139Cys)", impact: "Tidak Berfungsi (NUDT15)", risk: "Toksisitas Hematologi Berat (Umum di Asia/Hispanik)" }
    ],
    phenotypes: [
      { name: "TPMT Normal & NUDT15 Normal", score: "Fungsi Ganda Normal", impact: "Inaktivasi metilasi TPMT & hidrolisis NUDT15 normal", risk: "Toleransi Dosis Awal Standar (Tetap Pantau CBC)", badge: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { name: "TPMT Intermediate atau NUDT15 Intermediate", score: "Defisiensi Parsial", impact: "Salah satu enzim menurun sehingga metabolit aktif meningkat", risk: "Risiko Meningkat Mielosupresi — Kurangi Dosis Awal", badge: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { name: "TPMT Poor atau NUDT15 Poor (atau Defisiensi Ganda)", score: "Defisiensi Berat", impact: "Kegagalan detoksifikasi tiopurin/6-TGTP secara masif", risk: "Risiko Sangat Tinggi Pansitopenia Fatal — Reduksi Drastis/Alternatif", badge: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    params: {
      pubchemCid: 667490,
      formula: "C5H4N4S",
      mw: "152.18 g/mol",
      xlogp: "0",
      xlogpLabel: "XLogP3 (PubChem)",
      hbd: 2,
      hba: 2,
      smiles: "C1=NC2=C(N1)C(=S)N=CN2"
    },
    moleculeType: "mercaptopurine",
    qualitativeChart: {
      title: "Profil Kualitatif Akumulasi Metabolit Aktif & Risiko Mielosupresi (CPIC)",
      subtitle: "Mencakup efek terpisah gen TPMT (metilasi) dan NUDT15 (hidrolisis 6-TGTP) pada terapi ALL.",
      metric1Label: "Akumulasi Nukleotida Tioguanin Aktif (6-TGN / 6-TGTP)",
      metric2Label: "Risiko Mielosupresi pada Dosis Standar",
      labels: ["TPMT+NUDT15 Normal", "TPMT atau NUDT15 Intermediate", "TPMT+NUDT15 Double Intermediate", "TPMT atau NUDT15 Poor"],
      levels1: [2, 3, 4, 4],
      levels2: [1, 3, 4, 4],
      text1: ["Metabolit Aktif Terkontrol", "Metabolit Aktif Meningkat", "Akumulasi Sangat Tinggi", "Akumulasi Ekstrem"],
      text2: ["Risiko Dasar (Pantau CBC)", "Risiko Mielosupresi Meningkat", "Risiko Tinggi Pansitopenia", "Risiko Pansitopenia Mengancam Jiwa"],
      referenceNote: "Relling MV et al., CPIC Guideline for Thiopurine Dosing Based on TPMT and NUDT15 Genotypes: 2018 Update (PMID: 30447069)."
    },
    cpicRecs: [
      { phenotype: "TPMT Normal & NUDT15 Normal", action: "Dosis Awal Standar (CPIC Strong)", details: "Mulai 6-mercaptopurine dengan dosis awal standar protokol ALL dan lakukan pemantauan darah lengkap berkala.", badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { phenotype: "TPMT Intermediate atau NUDT15 Intermediate", action: "Reduksi Dosis Awal 30–80% (CPIC Strong)", details: "Kurangi dosis awal (mis. 30–80% dari dosis standar pada ALL sesuai protokol) dan titrasi berdasarkan derajat mielosupresi.", badgeColor: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { phenotype: "TPMT Poor atau NUDT15 Poor", action: "Reduksi Dosis Drastis (~10% Dosis, 3x/Minggu)", details: "Pada indikasi keganasan (ALL), CPIC merekomendasikan pengurangan dosis harian drastis menjadi ~10% dosis normal diberikan 3 kali seminggu dengan pemantauan CBC sangat ketat.", badgeColor: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    references: [
      { title: "Clinical Pharmacogenetics Implementation Consortium (CPIC) Guideline for Thiopurine Dosing Based on TPMT and NUDT15 Genotypes: 2025 Update", organization: "CPIC / Clin Pharmacol Ther", year: "2026", pmid: "41618934", doi: "10.1002/cpt.70209", evidenceLevel: "CPIC Level A (Latest Update)", url: "https://pubmed.ncbi.nlm.nih.gov/41618934/", supports: "Pembaruan penugasan fungsi alel TPMT/NUDT15 serta kerangka dosis kombinatorial tiopurin pada ALL." },
      { title: "Clinical Pharmacogenetics Implementation Consortium (CPIC) Guideline for Thiopurine Dosing Based on TPMT and NUDT15 Genotypes: 2018 Update", organization: "CPIC / Clin Pharmacol Ther", year: "2019", pmid: "30447069", doi: "10.1002/cpt.1304", evidenceLevel: "CPIC Level A (Previous Update)", url: "https://pubmed.ncbi.nlm.nih.gov/30447069/", supports: "Peran berbeda TPMT dan NUDT15 serta strategi penurunan dosis 6-mercaptopurine pada ALL." },
      { title: "PubChem Compound Summary for CID 667490 (Mercaptopurine)", organization: "NCBI PubChem", year: "2026", pmid: "Not Applicable", doi: "Not Applicable", evidenceLevel: "Primary Chemical Database", url: "https://pubchem.ncbi.nlm.nih.gov/compound/667490", supports: "Parameter fisikokimia dan struktur 2D mercaptopurine." }
    ],
    provenance: "Curated Data"
  },

  // 16. Inflammatory Bowel Disease / Azathioprine — TPMT & NUDT15
  {
    id: "ibd-azathioprine",
    name: "Penyakit Radang Usus (IBD — TPMT & NUDT15 / Azathioprine)",
    altName: "Penyakit Crohn & Kolitis Ulseratif / Imunosupresan Tiopurin",
    category: "Metabolik & Imunologi",
    description: "Terapi pemeliharaan penyakit radang usus (IBD: penyakit Crohn dan kolitis ulseratif) menggunakan prodrug tiopurin azathioprine, di mana TPMT dan NUDT15 menentukan risiko toksisitas hematologi.",
    inheritance: "Autosomal Kodominan (Dua Lokus Gen Independen: TPMT dan NUDT15)",
    guidelineAuthority: "CPIC",
    cpicLevel: "CPIC Level A",
    cpicGuidelineId: 100428,
    efoId: "MONDO_0005265",
    geneSymbol: "TPMT / NUDT15",
    officialGeneSymbol: "NUDT15",
    ensemblId: "ENSG00000136159",
    ncbiGeneId: "55270",
    geneLocus: "6p22.3 / 13q14.2",
    geneRoles: ["Gen Metabolisme Obat (TPMT & NUDT15)", "Penanda Kerentanan Toksisitas Obat"],
    variantClassificationNote: "Berbeda dengan ALL (indikasi malignansi), pada kondisi non-malignan seperti IBD, pasien TPMT/NUDT15 Poor Metabolizer umumnya dianjurkan menggunakan imunosupresan non-tiopurin.",
    normalGeneFunction: "Azathioprine terlebih dahulu dikonversi secara non-enzimatik menjadi 6-mercaptopurine; selanjutnya TPMT memetilasi tiopurin menjadi metabolit inaktif, sedangkan NUDT15 menghidrolisis 6-TGTP aktif.",
    pathophysiology: "Pada penyakit autoimun/IBD, defisiensi aktivitas TPMT atau NUDT15 menyebabkan akumulasi metabolit sitotoksik 6-TGN/6-TGTP pada prekursor sumsum tulang. Karena terdapat pilihan terapi biologik/imunomodulator non-tiopurin pada IBD, identifikasi defisiensi berat mencegah neutropenia febril dan sepsis yang tidak perlu.",
    drugName: "Azathioprine (Imuran)",
    genericDrugName: "Azathioprine",
    drugClass: "Imunosupresan Antimetabolit Tiopurin (Prodrug 6-Mercaptopurine)",
    indication: "Terapi pemeliharaan remisi penyakit Crohn, kolitis ulseratif, serta pencegahan rejeksi transplantasi ginjal atau penyakit autoimun tertentu.",
    moa: "Dikonversi oleh glutation intraseluler menjadi 6-mercaptopurine dan kemudian menjadi 6-TGN yang menghambat sintesis purin, menghambat proliferasi limfosit T dan B, serta menginduksi apoptosis sel T melalui inhibisi sinyal Rac1.",
    pharmacologicalTarget: "Proliferasi Limfosit & Jalur Rac1-Vav (Target Imunosupresif); TPMT & NUDT15 (Jalur Inaktivasi Berbeda).",
    pkAdme: {
      absorption: "Diabsorpsi baik per oral (~88% setelah konversi lintas pertama menjadi 6-MP).",
      distribution: "Ikatan protein plasma rendah (~30%); menembus plasenta.",
      metabolism: "Dibelah secara cepat menjadi 6-mercaptopurine oleh senyawa sulfhidril (glutation), lalu mengikuti jalur metabolisme HPRT, xantin oksidase, TPMT, dan NUDT15.",
      excretion: "Diekskresikan terutama melalui urin sebagai asam 6-tiourat dan metabolit termetilasi; kurang dari 2% utuh."
    },
    geneticInfluenceOnDrug: "Alel non-fungsional TPMT atau NUDT15 menyebabkan intoleransi hematologi dini (leukopenia/pansitopenia berat) dalam beberapa minggu pertama terapi azathioprine.",
    adverseReactions: "Mielosupresi (leukopenia, trombositopenia), pankreatitis akut (idiosinkratik), hepatotoksisitas, mual, dan risiko infeksi oportunistik.",
    targetPathway: "Azathioprine → 6-MP → (Jalur inaktivasi TPMT vs Jalur anabolik HPRT → 6-TGTP → Hidrolisis oleh NUDT15).",
    interactions: "Inhibitor xantin oksidase (allopurinol, febuxostat) meningkatkan toksisitas tiopurin secara ekstrem; mesalamin/sulfasalazin dapat menghambat TPMT secara ringan; kombinasi ACE inhibitor berisiko memperberat leukopenia.",
    monitoring: "Hitung darah lengkap (CBC) setiap 1–2 minggu selama 1–2 bulan pertama lalu tiap 3 bulan, panel fungsi hati (ALT/AST/bilirubin), dan amilase/lipase bila nyeri epigastrium.",
    variants: [
      { rsid: "rs116855232", allele: "NUDT15*3", change: "c.415C>T (p.Arg139Cys)", impact: "Tidak Berfungsi (NUDT15)", risk: "Leukopenia Berat & Alopesia Dini pada Terapi Tiopurin" },
      { rsid: "rs186364861", allele: "NUDT15*5", change: "c.52G>A (p.Val18Ile)", impact: "Penurunan Fungsi (NUDT15)", risk: "Risiko Penurunan Toleransi Dosis" },
      { rsid: "rs1142345", allele: "TPMT*3C", change: "c.719A>G (p.Tyr240Cys)", impact: "Tidak Berfungsi (TPMT)", risk: "Akumulasi 6-TGN & Mielosupresi" }
    ],
    phenotypes: [
      { name: "TPMT Normal & NUDT15 Normal", score: "Fungsi Normal", impact: "Metabolisme dan hidrolisis 6-TGTP seimbang", risk: "Toleransi Dosis Pemeliharaan Standar", badge: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { name: "TPMT Intermediate atau NUDT15 Intermediate", score: "Defisiensi Parsial", impact: "Peningkatan paparan metabolit aktif", risk: "Risiko Mielosupresi — Kurangi Dosis Awal 30–80%", badge: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { name: "TPMT Poor atau NUDT15 Poor (Kondisi Non-Malignan)", score: "Defisiensi Berat", impact: "Kegagalan inaktivasi tiopurin secara berat", risk: "Hindari Azathioprine — Gunakan Imunosupresan Alternatif", badge: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    params: {
      pubchemCid: 2265,
      formula: "C9H7N7O2S",
      mw: "277.27 g/mol",
      xlogp: "0.1",
      xlogpLabel: "XLogP3 (PubChem)",
      hbd: 1,
      hba: 7,
      smiles: "CN1C=NC(=C1SC2=NC=NC3=C2NC=N3)[N+](=O)[O-]"
    },
    moleculeType: "azathioprine",
    qualitativeChart: {
      title: "Profil Kualitatif Risiko Leukopenia Azathioprine (IBD — CPIC 2018)",
      subtitle: "Berdasarkan pedoman CPIC untuk kondisi non-malignan (IBD/autoimun) pada varian TPMT dan NUDT15.",
      metric1Label: "Tolerabilitas Dosis Standar Azathioprine",
      metric2Label: "Risiko Leukopenia / Pansitopenia Berat",
      labels: ["Normal Ganda", "Intermediate Tunggal", "Intermediate Ganda", "Poor (TPMT atau NUDT15)"],
      levels1: [4, 2, 1, 1],
      levels2: [1, 3, 4, 4],
      text1: ["Tolerabilitas Standar", "Perlu Reduksi Dosis 30–80%", "Reduksi Dosis Lebih Besar", "Tidak Toleran (Pilih Non-Tiopurin)"],
      text2: ["Risiko Dasar", "Risiko Leukopenia Meningkat", "Risiko Tinggi Mielosupresi", "Risiko Pansitopenia Mengancam Jiwa"],
      referenceNote: "Relling MV et al., CPIC Guideline for Thiopurine Dosing Based on TPMT and NUDT15 Genotypes: 2018 Update (PMID: 30447069)."
    },
    cpicRecs: [
      { phenotype: "Normal Metabolizer (TPMT & NUDT15)", action: "Dosis Standar IBD", details: "Mulai dosis awal standar azathioprine dan pantau CBC serta fungsi hati secara berkala.", badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { phenotype: "Intermediate Metabolizer (TPMT atau NUDT15)", action: "Kurangi Dosis Awal 30–80%", details: "Turunkan dosis awal sebesar 30–80% dengan titrasi hati-hati berdasarkan pemantauan hitung leukosit/ANC.", badgeColor: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { phenotype: "Poor Metabolizer (Kondisi Non-Malignan / IBD)", action: "Gunakan Agen Non-Tiopurin (CPIC Strong)", details: "Pada penyakit non-malignan seperti IBD, CPIC merekomendasikan penggunaan agen imunosupresan atau biologik alternatif non-tiopurin.", badgeColor: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    references: [
      { title: "Clinical Pharmacogenetics Implementation Consortium (CPIC) Guideline for Thiopurine Dosing Based on TPMT and NUDT15 Genotypes: 2025 Update", organization: "CPIC / Clin Pharmacol Ther", year: "2026", pmid: "41618934", doi: "10.1002/cpt.70209", evidenceLevel: "CPIC Level A (Latest Update)", url: "https://pubmed.ncbi.nlm.nih.gov/41618934/", supports: "Pembaruan dosis tiopurin kombinatorial TPMT/NUDT15 termasuk konteks indikasi non-malignan (IBD)." },
      { title: "Clinical Pharmacogenetics Implementation Consortium (CPIC) Guideline for Thiopurine Dosing Based on TPMT and NUDT15 Genotypes: 2018 Update", organization: "CPIC / Clin Pharmacol Ther", year: "2019", pmid: "30447069", doi: "10.1002/cpt.1304", evidenceLevel: "CPIC Level A (Previous Update)", url: "https://pubmed.ncbi.nlm.nih.gov/30447069/", supports: "Rekomendasi pemilihan terapi non-tiopurin pada kondisi non-malignan (IBD) dengan defisiensi TPMT/NUDT15 berat." },
      { title: "PubChem Compound Summary for CID 2265 (Azathioprine)", organization: "NCBI PubChem", year: "2026", pmid: "Not Applicable", doi: "Not Applicable", evidenceLevel: "Primary Chemical Database", url: "https://pubchem.ncbi.nlm.nih.gov/compound/2265", supports: "Parameter fisikokimia dan struktur 2D azathioprine." }
    ],
    provenance: "Curated Data"
  },

  // 17. Solid Organ Transplantation / Tacrolimus — CYP3A5
  {
    id: "transplant-tacrolimus",
    name: "Transplantasi Organ Padat & Imunosupresi (CYP3A5 — Tacrolimus)",
    altName: "Solid Organ Transplantation (Ginjal, Hati, Jantung) / TDM Tacrolimus",
    category: "Metabolik & Imunologi",
    description: "Pencegahan rejeksi alograf pada resipien transplantasi organ padat menggunakan penghambat kalsineurin tacrolimus, yang memiliki indeks terapi sempit dan klirensnya dipengaruhi oleh ekspresi CYP3A5.",
    inheritance: "Autosomal Kodominan",
    guidelineAuthority: "CPIC",
    cpicLevel: "CPIC Level A",
    cpicGuidelineId: 100418,
    efoId: "MONDO_0700220",
    geneSymbol: "CYP3A5",
    officialGeneSymbol: "CYP3A5",
    ensemblId: "ENSG00000106258",
    ncbiGeneId: "1577",
    geneLocus: "7q22.1",
    geneRoles: ["Gen Metabolisme Obat (Drug Metabolism Gene)", "Biomarker Pemantauan Terapeutik (TDM)"],
    variantClassificationNote: "Berbeda dari kebanyakan farmakogenomik: alel *3 merupakan varian non-fungsional (non-expresser) yang dominan pada populasi Eropa sehingga membutuhkan dosis standar lebih rendah, sedangkan ekspreser fungsional (*1/*1 atau *1/*3) memetabolisme lebih cepat sehingga membutuhkan dosis awal lebih tinggi.",
    normalGeneFunction: "CYP3A5 mengodekan enzim monooksigenase di hepar dan enterosit usus halus yang berkontribusi besar terhadap metabolisme lintas pertama dan klirens sistemik tacrolimus.",
    pathophysiology: "Pada individu yang mengekspresikan CYP3A5 fungsional (pembawa minimal satu alel *1: *1/*1 atau *1/*3), klirens oral tacrolimus jauh lebih cepat sehingga kadar trough darah kerap berada di bawah rentang target terapeutik pada minggu-minggu awal pasca-transplantasi, meningkatkan risiko rejeksi akut bila tidak dipantau dengan TDM ketat.",
    drugName: "Tacrolimus (Prograf)",
    genericDrugName: "Tacrolimus",
    drugClass: "Imunosupresan Penghambat Kalsineurin (Makrolida Lakton)",
    indication: "Profilaksis rejeksi organ pada pasien transplantasi ginjal, hati, jantung, dan paru alogenik.",
    moa: "Berikatan dengan protein intraseluler FKBP-12 membentuk kompleks yang menghambat aktivitas fosfatase kalsineurin, mencegah defosforilasi faktor transkripsi NFAT serta menekan transkripsi sitokin IL-2 dan aktivasi limfosit T.",
    pharmacologicalTarget: "Kompleks FKBP-12 / Kalsineurin pada Limfosit T (Target); CYP3A5 & CYP3A4 (Enzim Klirens).",
    pkAdme: {
      absorption: "Absorpsi oral bervariasi (~15–25%) dan dipengaruhi metabolisme lintas pertama usus (CYP3A4/5 serta P-gp/ABCB1).",
      distribution: "Terkonsentrasi tinggi dalam eritrosit (~10–20 kali dibanding plasma); ikatan protein plasma ~99%.",
      metabolism: "Dimetabolisme ekstensif oleh CYP3A4 dan CYP3A5 di hepar serta dinding usus.",
      excretion: "Eliminasi terutama melalui empedu dan feses (>95%); ekskresi ginjal <1%."
    },
    geneticInfluenceOnDrug: "CYP3A5 Expresser (*1/*1 atau *1/*3) memiliki klirens tacrolimus lebih tinggi sehingga membutuhkan dosis awal lebih besar daripada Non-expresser (*3/*3) untuk mencapai konsentrasi target trough dengan cepat, tetap dipandu TDM.",
    adverseReactions: "Nefrotoksisitas akut/kronis, neurotoksisitas (tremor, sakit kepala), hipertensi, hiperkalemia, hipomagnesemia, dan diabetes pasca-transplantasi (NODAT).",
    targetPathway: "Metabolisme lintas pertama enterosit dan klirens hepatik oleh CYP3A5 dan CYP3A4.",
    interactions: "Inhibitor kuat CYP3A4/5 (vorikonazol, flukonazol, itrakonazol, klaritromisin, diltiazem, paxlovid) meningkatkan kadar tacrolimus secara drastis (risiko nefrotoksisitas); penginduksi (rifampisin, karbamazepin) menurunkan kadar dan memicu rejeksi.",
    monitoring: "Therapeutic Drug Monitoring (TDM) konsentrasi trough darah utuh (whole blood C0) secara ketat pasca-transplantasi dan setiap perubahan obat pendamping; kreatinin/eGFR, elektrolit (K+, Mg2+), glukosa darah, dan tekanan darah.",
    variants: [
      { rsid: "rs776746", allele: "CYP3A5*3", change: "c.219-237A>G (Splice defect)", impact: "Tidak Berfungsi (Non-Expresser)", risk: "Klirens Lebih Lambat / Dosis Standar Umum (*3/*3)" },
      { rsid: "rs10264272", allele: "CYP3A5*6", change: "c.624G>A (Exon 7 skipping)", impact: "Tidak Berfungsi", risk: "Hilangnya Ekspresi CYP3A5" },
      { rsid: "rs41303343", allele: "CYP3A5*7", change: "c.1035dup (Frameshift)", impact: "Tidak Berfungsi", risk: "Hilangnya Ekspresi CYP3A5" }
    ],
    phenotypes: [
      { name: "CYP3A5 Non-Expresser (Poor Metabolizer: *3/*3)", score: "Non-Expresser", impact: "Tidak ada aktivitas CYP3A5 fungsional (bergantung pada CYP3A4)", risk: "Dosis Awal Standar Memadai; Risiko Kadar Tinggi Bila Inhibitor CYP3A", badge: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { name: "CYP3A5 Intermediate Metabolizer (*1/*3)", score: "Expresser Parsial", impact: "Klirens tacrolimus meningkat bermakna", risk: "Risiko Kadar Trough Subterapeutik Awal pada Dosis Standar", badge: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { name: "CYP3A5 Extensive Metabolizer (*1/*1)", score: "Expresser Penuh", impact: "Klirens tacrolimus cepat", risk: "Risiko Tinggi Kadar Subterapeutik Awal — Perlu Dosis Awal Lebih Tinggi + TDM", badge: "border-cyan-500/40 text-cyan-400 bg-cyan-950/30" }
    ],
    params: {
      pubchemCid: 445643,
      formula: "C44H69NO12",
      mw: "804.0 g/mol",
      xlogp: "2.7",
      xlogpLabel: "XLogP3 (PubChem)",
      hbd: 3,
      hba: 12,
      smiles: "CC1CC(C2C(CC(C(O2)(C(=O)C(=O)N3CCCCC3C(=O)OC(C(C(CC(=O)C(C=C(C1)C)CC=C)O)C)C(=CC4CCC(C(C4)OC)O)C)O)C)OC)OC"
    },
    moleculeType: "tacrolimus",
    qualitativeChart: {
      title: "Profil Kualitatif Klirens Tacrolimus vs Kebutuhan Dosis Awal (CPIC 2015)",
      subtitle: "Berdasarkan pedoman CPIC 2015 untuk CYP3A5 dan Tacrolimus (selalu dipandu TDM darah utuh).",
      metric1Label: "Laju Klirens Metabolik CYP3A5",
      metric2Label: "Risiko Konsentrasi Subterapeutik pada Dosis Standar Awal",
      labels: ["*3/*3 (Non-Expresser)", "*1/*3 (Intermediate)", "*1/*1 (Extensive Expresser)"],
      levels1: [1, 3, 4],
      levels2: [1, 3, 4],
      text1: ["Klirens Dasar (Via CYP3A4)", "Klirens Meningkat", "Klirens Cepat"],
      text2: ["Risiko Rendah (Dosis Standar)", "Risiko Subterapeutik Meningkat", "Risiko Tinggi Subterapeutik Awal"],
      referenceNote: "Birdwell KA et al., CPIC Guidelines for CYP3A5 Genotype and Tacrolimus Dosing (PMID: 25801146)."
    },
    cpicRecs: [
      { phenotype: "CYP3A5 Non-Expresser (*3/*3)", action: "Dosis Awal Standar + TDM", details: "Mulai dengan dosis standar yang direkomendasikan label klinis dan lanjutkan pemantauan konsentrasi trough darah (TDM).", badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { phenotype: "CYP3A5 Intermediate / Extensive Expresser (*1/*3, *1/*1)", action: "Tingkatkan Dosis Awal 1,5–2x (Maks 0,3 mg/kg/hari) + TDM", details: "CPIC merekomendasikan dosis awal 1,5 hingga 2 kali lipat dosis standar (tidak melebihi 0,3 mg/kg/hari) disertai pemantauan TDM sangat ketat untuk mencapai kadar target tepat waktu.", badgeColor: "border-cyan-500/40 text-cyan-400 bg-cyan-950/30" }
    ],
    references: [
      { title: "Clinical Pharmacogenetics Implementation Consortium (CPIC) Guidelines for CYP3A5 Genotype and Tacrolimus Dosing", organization: "CPIC / Clin Pharmacol Ther", year: "2015", pmid: "25801146", doi: "10.1002/cpt.113", evidenceLevel: "CPIC Level A (Strong)", url: "https://pubmed.ncbi.nlm.nih.gov/25801146/", supports: "Klasifikasi expresser/non-expresser CYP3A5 dan peningkatan dosis awal tacrolimus dipandu TDM." },
      { title: "PubChem Compound Summary for CID 445643 (Tacrolimus)", organization: "NCBI PubChem", year: "2026", pmid: "Not Applicable", doi: "Not Applicable", evidenceLevel: "Primary Chemical Database", url: "https://pubchem.ncbi.nlm.nih.gov/compound/445643", supports: "Parameter fisikokimia dan struktur 2D tacrolimus." }
    ],
    provenance: "Curated Data"
  },

  // 18. HIV-1 Infection / Efavirenz — CYP2B6
  {
    id: "hiv-efavirenz",
    name: "Infeksi HIV-1 & Keamanan Terapi NNRTI (CYP2B6 — Efavirenz)",
    altName: "Terapi Antiretroviral Efavirenz & Neurotoksisitas SSP",
    category: "Infeksi/Sistemik",
    description: "Terapi kombinasi antiretroviral HIV-1 menggunakan penghambat transkriptase balik non-nukleosida (NNRTI) efavirenz, yang klirensnya terutama dimediasi oleh CYP2B6.",
    inheritance: "Autosomal Kodominan",
    guidelineAuthority: "CPIC",
    cpicLevel: "CPIC Level A",
    cpicGuidelineId: 104245,
    efoId: "MONDO_0005109",
    geneSymbol: "CYP2B6",
    officialGeneSymbol: "CYP2B6",
    ensemblId: "ENSG00000197408",
    ncbiGeneId: "1555",
    geneLocus: "19q13.2",
    geneRoles: ["Gen Metabolisme Obat (Drug Metabolism Gene)", "Penanda Kerentanan Toksisitas Obat"],
    variantClassificationNote: "CYP2B6 memetabolisme efavirenz (bukan gen penyebab infeksi HIV).",
    normalGeneFunction: "CYP2B6 mengodekan enzim mikrosomal hepar sitokrom P450 yang mengkatalisis 8-hidroksilasi efavirenz sebagai jalur klirens utamanya.",
    pathophysiology: "Varian CYP2B6 dengan fungsi menurun atau hilang (terutama *6 [c.516G>T + c.785A>G] dan *18 [c.983T>C]) menurunkan klirens efavirenz secara substansial. Konsentrasi plasma yang meningkat tinggi memicu efek samping sistem saraf pusat (pusing berat, mimpi buruk, depresi, gangguan neurokognitif, bahkan ataksia) dan meningkatkan risiko penghentian dini obat.",
    drugName: "Efavirenz (Sustiva)",
    genericDrugName: "Efavirenz",
    drugClass: "Antiretroviral Non-Nucleoside Reverse Transcriptase Inhibitor (NNRTI)",
    indication: "Terapi kombinasi infeksi HIV-1 (bila regimen integrase inhibitor bukan pilihan utama).",
    moa: "Berikatan secara alosterik dan non-kompetitif pada kantong hidrofobik enzim reverse transcriptase HIV-1, menginduksi perubahan konformasi yang menghentikan aktivitas polimerisasi DNA virus.",
    pharmacologicalTarget: "Reverse Transcriptase HIV-1 (Target Antivirus); CYP2B6 (Enzim Klirens Utama).",
    pkAdme: {
      absorption: "Diabsorpsi per oral; makanan tinggi lemak meningkatkan paparan sehingga umumnya dikonsumsi saat perut kosong menjelang tidur.",
      distribution: "Ikatan protein plasma sangat tinggi (~99,5–99,75%).",
      metabolism: "Dimetabolisme terutama oleh CYP2B6 menjadi 8-hidroksiefavirenz (utama) serta oleh CYP2A6 dan UGT2B7; mengalami autoinduksi CYP2B6/CYP3A4.",
      excretion: "Diekskresikan melalui urin (~14–34% sebagai metabolit) dan feses (~16–61%); waktu paruh panjang (~40–55 jam setelah dosis berulang)."
    },
    geneticInfluenceOnDrug: "CYP2B6 Intermediate dan Poor Metabolizer mengalami peningkatan konsentrasi plasma efavirenz yang berkaitan dengan efek samping SSP dan penghentian terapi.",
    adverseReactions: "Gejala neuropsikiatri/SSP (pusing, mimpi hidup, insomnia, somnolens, depresi, gangguan konsentrasi), ruam kulit, peningkatan enzim hati, dan pemanjangan QTc pada paparan sangat tinggi.",
    targetPathway: "8-hidroksilasi hepatik efavirenz oleh CYP2B6 menentukan paparan sistemik dan penetrasi ke SSP.",
    interactions: "Efavirenz menginduksi CYP3A4 dan CYP2B6 sehingga menurunkan kadar banyak obat (mis. vorikonazol, rifabutin, metadon, kontrasepsi hormonal, beberapa antikoagulan dan statin).",
    monitoring: "Evaluasi gejala neuropsikiatri dan SSP terutama pada 2–4 minggu pertama, enzim transaminase hati, profil lipid, serta viral load HIV-1 RNA dan hitung CD4+.",
    variants: [
      { rsid: "rs3745274", allele: "CYP2B6*9 / bagian dari *6", change: "c.516G>T (p.Gln172His / Splicing)", impact: "Penurunan Fungsi (Decreased Function)", risk: "Paparan Efavirenz Meningkat & Toksisitas SSP" },
      { rsid: "rs28399499", allele: "CYP2B6*18", change: "c.983T>C (p.Ile328Thr)", impact: "Tidak Berfungsi (No Function)", risk: "Kadar Efavirenz Sangat Tinggi (Umum di Populasi Keturunan Afrika)" }
    ],
    phenotypes: [
      { name: "Normal Metabolizer (*1/*1)", score: "Fungsi Normal", impact: "Klirens 8-hidroksilasi efavirenz standar", risk: "Risiko Dasar Efek SSP", badge: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { name: "Intermediate Metabolizer (*1/*6, *1/*18)", score: "Fungsi Menurun", impact: "Paparan plasma efavirenz meningkat", risk: "Risiko Sedang Gejala SSP — Pertimbangkan 400 mg/hari", badge: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { name: "Poor Metabolizer (*6/*6, *6/*18, *18/*18)", score: "Fungsi Sangat Rendah", impact: "Akumulasi tinggi efavirenz di plasma dan SSP", risk: "Risiko Tinggi Neurotoksisitas SSP — Turunkan Dosis ke 200–400 mg atau Alternatif", badge: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    params: {
      pubchemCid: 64139,
      formula: "C14H9ClF3NO2",
      mw: "315.67 g/mol",
      xlogp: "4",
      xlogpLabel: "XLogP3 (PubChem)",
      hbd: 1,
      hba: 5,
      smiles: "C1CC1C#CC2(C3=C(C=CC(=C3)Cl)NC(=O)O2)C(F)(F)F"
    },
    moleculeType: "efavirenz",
    qualitativeChart: {
      title: "Profil Kualitatif Paparan Efavirenz vs Risiko Toksisitas SSP (CPIC 2019)",
      subtitle: "Berdasarkan pedoman CPIC 2019 untuk CYP2B6 dan Efavirenz.",
      metric1Label: "Paparan Sistemik Efavirenz",
      metric2Label: "Risiko Efek Samping SSP pada Dosis 600 mg",
      labels: ["Normal (*1/*1)", "Intermediate (*1/*6)", "Poor (*6/*6 atau *6/*18)"],
      levels1: [2, 3, 4],
      levels2: [1, 3, 4],
      text1: ["Paparan Standar", "Paparan Meningkat", "Paparan Sangat Tinggi"],
      text2: ["Risiko Dasar", "Risiko Toksisitas SSP Meningkat", "Risiko Tinggi Neurotoksisitas & Putus Obat"],
      referenceNote: "Desta Z et al., CPIC Guideline for CYP2B6 and Efavirenz-containing Antiretroviral Therapy (PMID: 31006110)."
    },
    cpicRecs: [
      { phenotype: "Normal / Rapid / Ultrarapid Metabolizer", action: "Dosis Standar (600 mg/hari)", details: "Inisiasi dengan dosis standar dewasa 600 mg/hari sesuai pedoman antiretroviral.", badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { phenotype: "Intermediate Metabolizer", action: "Pertimbangkan Penurunan Dosis ke 400 mg/hari", details: "CPIC menyarankan pertimbangan inisiasi dengan dosis lebih rendah 400 mg/hari untuk menekan risiko gejala SSP tanpa mengorbankan supresi virologi.", badgeColor: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { phenotype: "Poor Metabolizer", action: "Pertimbangkan 400 mg atau 200 mg/hari / Alternatif", details: "Pertimbangkan dosis 400 mg atau 200 mg/hari dengan pemantauan efek SSP dan viral load, atau beralih ke regimen non-efavirenz (mis. integrase inhibitor).", badgeColor: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    references: [
      { title: "Clinical Pharmacogenetics Implementation Consortium (CPIC) Guideline for CYP2B6 and Efavirenz-containing Antiretroviral Therapy", organization: "CPIC / Clin Pharmacol Ther", year: "2019", pmid: "31006110", doi: "10.1002/cpt.1477", evidenceLevel: "CPIC Level A (Strong/Moderate)", url: "https://pubmed.ncbi.nlm.nih.gov/31006110/", supports: "Hubungan genotipe CYP2B6 (*6, *18) dengan kadar efavirenz dan penyesuaian dosis." },
      { title: "PubChem Compound Summary for CID 64139 (Efavirenz)", organization: "NCBI PubChem", year: "2026", pmid: "Not Applicable", doi: "Not Applicable", evidenceLevel: "Primary Chemical Database", url: "https://pubchem.ncbi.nlm.nih.gov/compound/64139", supports: "Parameter fisikokimia dan struktur 2D efavirenz." }
    ],
    provenance: "Curated Data"
  },

  // 19. G6PD Deficiency & Tumor Lysis Hyperuricemia / Rasburicase — G6PD
  {
    id: "g6pd-rasburicase",
    name: "Defisiensi G6PD & Keamanan Terapi Oksidatif (Rasburicase)",
    altName: "Sindrom Lisis Tumor / Hiperurisemia & Risiko Anemia Hemolitik Akut",
    category: "Genetik Langka",
    description: "Pencegahan atau tata laksana hiperurisemia berat pada sindrom lisis tumor menggunakan enzim rekombinan rasburicase, yang dikontraindikasikan pada defisiensi G6PD karena risiko hemolisis oksidatif.",
    inheritance: "Terkait-X (X-Linked Recessive / Ekspresi Mosaik pada Wanita Heterozigot)",
    guidelineAuthority: "CPIC",
    cpicLevel: "CPIC Level A",
    cpicGuidelineId: 2405438,
    efoId: "MONDO_0005775",
    geneSymbol: "G6PD",
    officialGeneSymbol: "G6PD",
    ensemblId: "ENSG00000160211",
    ncbiGeneId: "2539",
    geneLocus: "Xq28",
    geneRoles: ["Gen Terkait Penyakit (Disease-Related Gene)", "Penanda Keamanan Obat (Drug Safety Marker)"],
    variantClassificationNote: "G6PD adalah enzim jalur pentosa fosfat eritrosit (bukan enzim pemetabolisme obat); defisiensi G6PD merupakan kondisi genetik bawaan terkait-X sekaligus penanda risiko toksisitas obat oksidatif.",
    normalGeneFunction: "Enzim glukosa-6-fosfat dehidrogenase (G6PD) mengkatalisis langkah pertama jalur pentosa fosfat untuk menghasilkan NADPH, yang esensial meregenerasi glutation tereduksi (GSH) guna melindungi eritrosit dari stres oksidatif.",
    pathophysiology: "Rasburicase mengoksidasi asam urat menjadi alantoin yang mudah larut, tetapi reaksi enzimatik ini menghasilkan hidrogen peroksida (H2O2) sebagai produk sampingan. Pada pasien defisiensi G6PD, eritrosit tidak dapat memproduksi NADPH/GSH yang memadai untuk menetralkan H2O2, sehingga terjadi peroksidasi membran, hemolisis intravaskular akut berat, dan methemoglobinemia.",
    drugName: "Rasburicase (Elitek)",
    genericDrugName: "Rasburicase",
    drugClass: "Enzim Rekombinan Urat Oksidase (Obat Biologis Penurun Asam Urat)",
    indication: "Penanganan awal hiperurisemia akibat sindrom lisis tumor (TLS) pada pasien leukemia, limfoma, atau tumor padat yang menerima kemoterapi (hanya pada pasien tanpa defisiensi G6PD).",
    moa: "Mengkatalisis oksidasi enzimatik asam urat menjadi alantoin yang ~5–10 kali lebih larut dalam urin, disertai pembentukan CO2 dan hidrogen peroksida (H2O2).",
    pharmacologicalTarget: "Asam Urat Serum (Substrat Langsung Enzim Urat Oksidase).",
    pkAdme: {
      absorption: "Diberikan secara infus intravena (bioavailabilitas sistemik 100%).",
      distribution: "Volume distribusi kira-kira setara volume vaskular/plasma (~75–138 mL/kg).",
      metabolism: "Didegradasi melalui jalur hidrolisis peptida seperti protein terapeutik lainnya; tidak dimetabolisme oleh CYP450.",
      excretion: "Klirens tidak bergantung pada fungsi ginjal atau hepar; waktu paruh terminal ~16–21 jam."
    },
    geneticInfluenceOnDrug: "Defisiensi G6PD menyebabkan risiko sangat tinggi hemolisis akut dan methemoglobinemia akibat H2O2 yang dihasilkan oleh rasburicase.",
    adverseReactions: "Anemia hemolitik akut dan methemoglobinemia (pada defisiensi G6PD), reaksi anafilaksis/hipersensitivitas (protein rekombinan), mual, demam, dan sakit kepala.",
    targetPathway: "Produksi H2O2 oleh rasburicase melampaui kapasitas detoksifikasi glutation pada eritrosit defisien G6PD.",
    interactions: "Hindari penggunaan bersama agen oksidatif lain (mis. metilen biru — yang justru memperburuk hemolisis pada defisiensi G6PD — dapson, primakuin dosis tertentu).",
    monitoring: "Skrining riwayat/genotipe atau uji aktivitas enzim G6PD sebelum pemberian pada populasi berisiko; pantau hemoglobin, retikulosit, LDH, haptoglobin, bilirubin, methemoglobin, serta asam urat (sampel darah harus ditempatkan di es untuk mencegah degradasi ex vivo oleh rasburicase).",
    variants: [
      { rsid: "rs1050828", allele: "G6PD A- (V68M)", change: "c.202G>A (p.Val68Met; sering berpasangan dengan c.376A>G)", impact: "Defisiensi Aktivitas Enzim (Kelas III/B)", risk: "Risiko Tinggi Hemolisis Akibat Rasburicase" },
      { rsid: "rs1050829", allele: "G6PD A+ (N126D)", change: "c.376A>G (p.Asn126Asp)", impact: "Varian Polimorfik Ringan/Pembentuk Haplotipe A-", risk: "Perlu Evaluasi Haplotipe Gabungan c.202G>A" },
      { rsid: "rs5030868", allele: "G6PD Mediterranean", change: "c.563C>T (p.Ser188Phe)", impact: "Defisiensi Berat Aktivitas Enzim", risk: "Kontraindikasi Mutlak Rasburicase" }
    ],
    phenotypes: [
      { name: "G6PD Normal (Aktivitas Enzim Normal)", score: "Normal", impact: "Produksi NADPH/GSH eritrosit mampu menetralkan H2O2", risk: "Rasburicase Dapat Digunakan Sesuai Indikasi", badge: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { name: "G6PD Defisien (atau Aktivitas Berkurang pada Wanita Heterozigot)", score: "Defisien", impact: "Kegagalan detoksifikasi stres oksidatif H2O2", risk: "KONTRAINDIKASI — Risiko Hemolisis Akut & Methemoglobinemia", badge: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    params: {
      pubchemCid: null,
      formula: "Not Applicable (Protein Tetramer Rekombinan)",
      mw: "~34 kDa per subunit (tetramer ~136 kDa)",
      xlogp: "Not Applicable",
      xlogpLabel: "Biologic Protein",
      hbd: "Not Applicable",
      hba: "Not Applicable",
      smiles: "Not Applicable"
    },
    moleculeType: "biologic-rasburicase",
    qualitativeChart: {
      title: "Profil Kualitatif Status G6PD vs Keamanan Rasburicase (CPIC 2022)",
      subtitle: "Berdasarkan pedoman CPIC 2022 untuk Obat dalam Konteks Genotipe G6PD.",
      metric1Label: "Kapasitas Pertahanan Antioksidan Eritrosit (NADPH/GSH)",
      metric2Label: "Risiko Hemolisis Akut & Methemoglobinemia",
      labels: ["G6PD Normal", "G6PD Defisien"],
      levels1: [4, 1],
      levels2: [1, 4],
      text1: ["Pertahanan Antioksidan Normal", "Pertahanan Antioksidan Defisit"],
      text2: ["Risiko Dasar", "Kontraindikasi (Risiko Tinggi Hemolisis Akut)"],
      referenceNote: "Gammal RS et al., Expanded CPIC Guideline for Medication Use in the Context of G6PD Genotype (PMID: 36049896)."
    },
    cpicRecs: [
      { phenotype: "G6PD Normal", action: "Rasburicase Sesuai Indikasi Standar", details: "Dapat diberikan sesuai protokol manajemen hiperurisemia sindrom lisis tumor dengan pemantauan reaksi infus.", badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { phenotype: "G6PD Defisien", action: "KONTRAINDIKASI MUTLAK (CPIC Strong / FDA Boxed Warning)", details: "Jangan berikan rasburicase karena risiko hemolisis berat dan methemoglobinemia yang mengancam jiwa. Gunakan allopurinol (sesuai status HLA-B*58:01) dan hidrasi agresif.", badgeColor: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    references: [
      { title: "Expanded Clinical Pharmacogenetics Implementation Consortium (CPIC) Guideline for Medication Use in the Context of G6PD Genotype", organization: "CPIC / Clin Pharmacol Ther", year: "2023", pmid: "36049896", doi: "10.1002/cpt.2735", evidenceLevel: "CPIC Level A (Strong)", url: "https://pubmed.ncbi.nlm.nih.gov/36049896/", supports: "Kontraindikasi rasburicase pada defisiensi G6PD dan klasifikasi risiko obat oksidatif." },
      { title: "Clinical Pharmacogenetics Implementation Consortium (CPIC) Guidelines for Rasburicase Therapy in the context of G6PD Deficiency Genotype", organization: "CPIC / Clin Pharmacol Ther", year: "2014", pmid: "24787449", doi: "10.1038/clpt.2014.97", evidenceLevel: "CPIC Level A", url: "https://pubmed.ncbi.nlm.nih.gov/24787449/", supports: "Mekanisme hemolisis akibat H2O2 oleh rasburicase." }
    ],
    provenance: "Curated Data"
  },

  // 20. Metastatic Colorectal Cancer / Irinotecan — UGT1A1
  {
    id: "colorectal-irinotecan",
    name: "Kanker Kolorektal Metastatik (UGT1A1 — Irinotecan)",
    altName: "Metastatic Colorectal Cancer & Toksisitas SN-38 (DPWG / FDA Label)",
    category: "Onkologi",
    description: "Kemoterapi kanker kolorektal metastatik dan pankreas menggunakan penghambat topoisomerase I irinotecan, di mana enzim UGT1A1 menginaktivasi metabolit sitotoksik aktif SN-38.",
    inheritance: "Autosomal Kodominan",
    guidelineAuthority: "DPWG / FDA Label",
    cpicLevel: "DPWG / FDA Label (Non-CPIC)",
    cpicGuidelineId: null,
    efoId: "MONDO_0005335",
    geneSymbol: "UGT1A1",
    officialGeneSymbol: "UGT1A1",
    ensemblId: "ENSG00000241635",
    ncbiGeneId: "54658",
    geneLocus: "2q37.1",
    geneRoles: ["Gen Metabolisme Obat (Fase II Glukuronidasi)", "Penanda Kerentanan Toksisitas Obat"],
    variantClassificationNote: "Pedoman klinis UGT1A1–Irinotecan diterbitkan oleh DPWG (Dutch Pharmacogenetics Working Group) dan tercantum pada label FDA (bukan pedoman CPIC; CPIC saat ini mencakup UGT1A1–Atazanavir).",
    normalGeneFunction: "UGT1A1 mengodekan enzim UDP-glukuronosiltransferase 1A1 yang mengkatalisis konjugasi glukuronida bilirubin serta inaktivasi SN-38 (metabolit aktif irinotecan) menjadi SN-38 glukuronida (SN-38G) untuk ekskresi bilier.",
    pathophysiology: "Irinotecan diaktivasi oleh karboksilesterase menjadi SN-38 yang jauh lebih poten. Pada pasien homozigot UGT1A1*28/*28 (atau *6/*6 atau *6/*28, terutama di Asia Timur), glukuronidasi SN-38 terhambat sehingga kadar SN-38 bebas meningkat di sirkulasi dan lumen usus, menyebabkan neutropenia derajat 3–4 dan diare lambat yang berat.",
    drugName: "Irinotecan (Camptosar)",
    genericDrugName: "Irinotecan",
    drugClass: "Penghambat Topoisomerase I (Analog Kamptotesin)",
    indication: "Kanker kolorektal metastatik (sebagai bagian regimen FOLFIRI/FOLFIRINOX) dan kanker pankreas metastatik.",
    moa: "Metabolit aktif SN-38 menstabilkan kompleks kovalen DNA–topoisomerase I, menghalangi penyambungan kembali untai DNA dan memicu patahan untai ganda yang menginduksi apoptosis pada fase S siklus sel.",
    pharmacologicalTarget: "Kompleks Topoisomerase I–DNA (Target Sitotoksik); UGT1A1 (Enzim Detoksifikasi Fase II SN-38).",
    pkAdme: {
      absorption: "Diberikan melalui infus intravena.",
      distribution: "Ikatan protein plasma irinotecan ~30–68%, sedangkan SN-38 terikat kuat (~95%).",
      metabolism: "Dihidrolisis oleh karboksilesterase (CES1/CES2) menjadi SN-38 aktif; SN-38 dikonjugasi oleh UGT1A1 menjadi SN-38G inaktif; oksidasi minor irinotecan oleh CYP3A4 menghasilkan APC/NPC.",
      excretion: "Diekskresikan melalui empedu/feses dan urin; SN-38G dapat didekonjugasi kembali oleh beta-glukuronidase bakteri usus (sirkulasi enterohepatik yang berkontribusi terhadap diare lambat)."
    },
    geneticInfluenceOnDrug: "UGT1A1 Poor Metabolizer (*28/*28, *6/*6, *6/*28) mengalami paparan SN-38 lebih tinggi dan berisiko tinggi mengalami neutropenia berat dan diare lambat pada dosis standar ≥180–250 mg/m².",
    adverseReactions: "Diare kolinergik dini (<24 jam) dan diare lambat berat (>24 jam, berisiko dehidrasi), neutropenia berat/febril, mual, muntah, alopesia, dan hiperbilirubinemia ringan.",
    targetPathway: "Karboksilesterase mengaktifkan Irinotecan → SN-38; UGT1A1 menginaktivasi SN-38 → SN-38G.",
    interactions: "Inhibitor UGT1A1 (atazanavir) meningkatkan paparan SN-38; inhibitor CYP3A4 (ketokonazol) meningkatkan pembentukan SN-38; penginduksi kuat CYP3A4 (fenitoin, karbamazepin, St. John's wort) menurunkan paparan irinotecan dan SN-38.",
    monitoring: "Hitung darah lengkap (ANC, leukosit, trombosit) sebelum setiap pemberian, pemantauan ketat diare (siapkan protokol loperamide untuk diare lambat), hidrasi/elektrolit, dan kadar bilirubin serum.",
    variants: [
      { rsid: "rs3064744", allele: "UGT1A1*28 (sebelumnya rs8175347)", change: "Promoter (TA)6>(TA)7 repeat", impact: "Penurunan Transkripsi & Ekspresi Enzim", risk: "Risiko Tinggi Neutropenia & Diare pada *28/*28" },
      { rsid: "rs4148323", allele: "UGT1A1*6", change: "c.211G>A (p.Gly71Arg)", impact: "Penurunan Aktivitas Enzim", risk: "Risiko Toksisitas SN-38 (Penting di Populasi Asia)" }
    ],
    phenotypes: [
      { name: "Normal Metabolizer (*1/*1)", score: "Aktivitas Normal", impact: "Glukuronidasi SN-38 menjadi SN-38G berjalan normal", risk: "Risiko Toksisitas Dasar Regimen Standar", badge: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { name: "Intermediate Metabolizer (*1/*28 atau *1/*6)", score: "Fungsi Menurun", impact: "Penurunan ringan-moderat glukuronidasi SN-38", risk: "Umumnya Dapat Mentoleransi Dosis Standar (Pantau Ketat)", badge: "border-amber-500/40 text-amber-400 bg-amber-950/30" },
      { name: "Poor Metabolizer (*28/*28, *6/*6, atau *6/*28)", score: "Defisiensi UGT1A1", impact: "Akumulasi SN-38 bebas karena glukuronidasi lambat", risk: "Risiko Tinggi Neutropenia Derajat 3–4 & Diare Berat", badge: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    params: {
      pubchemCid: 60838,
      formula: "C33H38N4O6",
      mw: "586.7 g/mol",
      xlogp: "3",
      xlogpLabel: "XLogP3 (PubChem)",
      hbd: 1,
      hba: 8,
      smiles: "CCC1=C2CN3C(=CC4=C(C3=O)COC(=O)C4(CC)O)C2=NC5=C1C=C(C=C5)OC(=O)N6CCC(CC6)N7CCCCC7"
    },
    moleculeType: "irinotecan",
    qualitativeChart: {
      title: "Profil Kualitatif Glukuronidasi SN-38 vs Risiko Toksisitas (DPWG / FDA)",
      subtitle: "Berdasarkan pedoman DPWG 2023 dan label FDA Camptosar (bukan pedoman CPIC).",
      metric1Label: "Kapasitas Glukuronidasi UGT1A1 (Detoksifikasi SN-38)",
      metric2Label: "Risiko Neutropenia & Diare Berat pada Dosis Standar",
      labels: ["*1/*1 (Normal)", "*1/*28 atau *1/*6 (Intermediate)", "*28/*28 atau *6/*6 (Poor)"],
      levels1: [4, 3, 1],
      levels2: [1, 2, 4],
      text1: ["Glukuronidasi Normal", "Glukuronidasi Sedikit Menurun", "Glukuronidasi Sangat Menurun"],
      text2: ["Risiko Dasar", "Risiko Moderat (Pantau)", "Risiko Tinggi Neutropenia/Diare"],
      referenceNote: "Hulshof EC et al., DPWG Guideline for UGT1A1 and Irinotecan (PMID: 36443464); FDA Camptosar Label."
    },
    cpicRecs: [
      { phenotype: "Normal / Intermediate Metabolizer (*1/*1, *1/*28)", action: "Dosis Standar (DPWG / FDA)", details: "Berdasarkan DPWG, tidak diperlukan pengurangan dosis awal pada *1/*28 atau *1/*6; lanjutkan pemantauan ANC dan diare rutin.", badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-950/30" },
      { phenotype: "Poor Metabolizer (*28/*28, *6/*6, *6/*28)", action: "Mulai dengan 70% Dosis Standar (DPWG / FDA)", details: "DPWG dan label FDA menganjurkan pengurangan dosis awal (mis. mulai pada 70% dosis standar untuk regimen tinggi/regimen FOLFIRI sesuai protokol) lalu titrasi naik bila ditoleransi baik.", badgeColor: "border-rose-500/40 text-rose-400 bg-rose-950/30" }
    ],
    references: [
      { title: "Dutch Pharmacogenetics Working Group (DPWG) guideline for the gene-drug interaction between UGT1A1 and irinotecan", organization: "DPWG / Eur J Hum Genet", year: "2023", pmid: "36443464", doi: "10.1038/s41431-022-01243-2", evidenceLevel: "DPWG Clinical Guideline", url: "https://pubmed.ncbi.nlm.nih.gov/36443464/", supports: "Pengurangan dosis awal irinotecan menjadi 70% pada UGT1A1 Poor Metabolizer (*28/*28, *6/*6, *6/*28)." },
      { title: "PubChem Compound Summary for CID 60838 (Irinotecan)", organization: "NCBI PubChem", year: "2026", pmid: "Not Applicable", doi: "Not Applicable", evidenceLevel: "Primary Chemical Database", url: "https://pubchem.ncbi.nlm.nih.gov/compound/60838", supports: "Parameter fisikokimia dan struktur 2D irinotecan." }
    ],
    provenance: "Curated Data"
  }
];
