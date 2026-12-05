// ==========================================================
// GenePharm Explorer — Master Pharmacogenomics Dataset & Utils
// Clean Star-Allele Policy: 0 raw asterisks (*) in clinical text
// ==========================================================

const STORAGE_KEY = 'genepharm_master_db_v4';

const DEFAULT_CPIC_DISEASES = [
  {
    id: "clopidogrel-resistance",
    name: "Resistensi Antiplatelet Clopidogrel",
    altName: "Acute Coronary Syndrome & Stent Thrombosis Target",
    category: "Kardiologi",
    inheritance: "Autosomal Kodominan",
    cpicLevel: "Level A",
    geneSymbol: "CYP2C19",
    geneLocus: "10q24.2",
    drugName: "Clopidogrel (Plavix)",
    pathoPoints: [
      { label: "Mekanisme Dasar", text: "Clopidogrel adalah prodrug thienopyridine yang memerlukan bioaktivasi hepatik 2-tahap oleh CYP2C19 untuk membentuk metabolit thiol aktif." },
      { label: "Dampak Varian Alel", text: "Alel Loss of Function (CYP2C19 Alel 2 dan Alel 3) menurunkan pembentukan metabolit aktif secara drastis hingga mendekati nol." },
      { label: "Implikasi Klinis", text: "Agregasi trombosit tetap persisten sehingga memicu risiko tinggi trombosis stent dan kejadian kardiovaskular mayor (MACE) pasca-PCI." }
    ],
    moaStructured: [
      { label: "Target Gen / Enzim", text: "Enzim sitokrom P450 mikrosomal hepar CYP2C19 dan reseptor trombosit ADP P2Y12." },
      { label: "Mekanisme Metabolisme Obat", text: "Bioaktivasi 2-tahap (~15% dosis) menjadi 2-okso-clopidogrel lalu metabolit thiol aktif R-130964; 85% sisanya diinaktivasi esterase." },
      { label: "Pengaruh Variasi Genetik", text: "Varian CYP2C19 Alel 2 dan Alel 3 melumpuhkan oksidasi fase I, sedangkan Alel 17 mempercepat ekspresi promoter." },
      { label: "Dampak Terhadap Respons Obat", text: "Poor Metabolizer gagal menghambat agregasi platelet; Ultrarapid Metabolizer meningkatkan risiko perdarahan." },
      { label: "Implikasi Terapi", text: "Wajib beralih ke antiplatelet non-CYP2C19 (Ticagrelor atau Prasugrel) pada pasien Poor/Intermediate Metabolizer." }
    ],
    interactionPoints: [
      { label: "Inhibitor Kritis", text: "Omeprazole, Esomeprazole, Flukonazol, dan Fluvoxamine memicu fenokonversi ke Poor Metabolizer." },
      { label: "Alternatif Aman", text: "Gunakan Pantoprazole jika gastroproteksi PPI diperlukan bersama Clopidogrel." }
    ],
    monitoringPoints: [
      { label: "Target Uji Platelet", text: "Pantau VerifyNow P2Y12 Reaction Units (target PRU < 208)." },
      { label: "Evaluasi Klinis", text: "Monitor tanda perdarahan mukosa/hematuria serta kejadian iskemik pasca-PCI." }
    ],
    variants: [
      { rsid: "rs4244285", allele: "CYP2C19 Alel 2", change: "c.681G>A (Splicing defect)", impact: "Loss of Function (Non-Fungsional)", risk: "Patogenik / High Risk" },
      { rsid: "rs4986893", allele: "CYP2C19 Alel 3", change: "c.636G>A (p.Trp212Ter)", impact: "Loss of Function (Stop Prematur)", risk: "Patogenik / High Risk" },
      { rsid: "rs12248560", allele: "CYP2C19 Alel 17", change: "c.-806C>T (Promoter)", impact: "Increased Function (Cepat)", risk: "Ultrarapid / Perdarahan" }
    ],
    phenotypes: [
      { name: "Normal Metabolizer (Alel 1 / Alel 1)", score: "AS = 2.0", impact: "Bioaktivasi metabolit aktif optimal.", risk: "Risiko Rendah (Standar)", tone: "safe" },
      { name: "Intermediate Metabolizer (Alel 1 / Alel 2)", score: "AS = 1.0", impact: "Metabolit aktif turun ~30–50%.", risk: "Risiko Sedang Trombosis", tone: "warn" },
      { name: "Poor Metabolizer (Alel 2 / 2 atau 2 / 3)", score: "AS = 0.0", impact: "Bioaktivasi mendekati 0%.", risk: "Risiko Sangat Tinggi MACE", tone: "danger" },
      { name: "Ultrarapid Metabolizer (Alel 17 / Alel 17)", score: "AS > 2.0", impact: "Bioaktivasi meningkat cepat.", risk: "Efikasi Tinggi / Waspada Perdarahan", tone: "info" }
    ],
    params: { mw: "321.82 g/mol", logp: "3.84", hbd: 0, hba: 3 },
    moleculeType: "clopidogrel",
    chartData: {
      labels: ["Normal (Alel 1/1)", "Intermediat (Alel 1/2)", "Poor (Alel 2/2)", "Ultrarapid (Alel 17/17)"],
      efficacy: [88, 52, 14, 94],
      risk: [6, 32, 78, 28]
    },
    cpicRecs: [
      { phenotype: "Normal Metabolizer (Alel 1 / Alel 1)", action: "Dosis Standar", details: "Gunakan Clopidogrel 75 mg/hari; respons inhibisi platelet memadai tanpa perubahan regimen.", tone: "safe" },
      { phenotype: "Intermediate Metabolizer (Alel 1 / Alel 2)", action: "Pertimbangkan Alternatif", details: "Beralih ke Ticagrelor 90 mg BID atau Prasugrel 10 mg QD (tanpa riwayat stroke/TIA).", tone: "warn" },
      { phenotype: "Poor Metabolizer (Alel 2 / 2 atau 2 / 3)", action: "Hindari Clopidogrel", details: "Rekomendasi kuat CPIC: Hindari Clopidogrel; wajib ganti ke Ticagrelor atau Prasugrel.", tone: "danger" }
    ]
  },
  {
    id: "breast-ovarian-cancer",
    name: "Kanker Payudara & Ovarium Herediter (HBOC)",
    altName: "Hereditary Breast and Ovarian Cancer Syndrome",
    category: "Onkologi",
    inheritance: "Autosomal Dominan",
    cpicLevel: "Level A",
    geneSymbol: "BRCA1 / BRCA2",
    geneLocus: "17q21.31 / 13q13.1",
    drugName: "Olaparib / Niraparib (PARP Inhibitor)",
    pathoPoints: [
      { label: "Mekanisme Dasar", text: "BRCA1 dan BRCA2 mengodekan protein perbaikan patahan DNA untai ganda melalui Homologous Recombination Repair (HRR)." },
      { label: "Dampak Varian Alel", text: "Mutasi inaktivasi (frameshift/truncation) melumpuhkan jalur HRR sehingga sel tumor bergantung penuh pada enzim PARP." },
      { label: "Implikasi Klinis", text: "Inhibitor PARP (Olaparib) memicu synthetic lethality yang menghancurkan sel kanker BRCA-mutan secara selektif." }
    ],
    moaStructured: [
      { label: "Target Gen / Enzim", text: "Protein penekan tumor BRCA1/BRCA2 (jalur HRR/RAD51) dan enzim katalitik PARP1, PARP2, serta PARP3." },
      { label: "Mekanisme Metabolisme Obat", text: "Olaparib bekerja langsung sebagai obat aktif (PARP trapping) dan dimetabolisme terutama oleh enzim hepatik CYP3A4." },
      { label: "Pengaruh Variasi Genetik", text: "Hilangnya fungsi BRCA memaksa sel beralih ke perbaikan DNA rawan-kesalahan (NHEJ), memperbesar akumulasi patahan untai ganda." },
      { label: "Dampak Terhadap Respons Obat", text: "Tumor BRCA-mutan menunjukkan sensitivitas tinggi (apoptosis selektif), sedangkan tumor wild-type cenderung resisten." },
      { label: "Implikasi Terapi", text: "Direkomendasikan Olaparib 300 mg BID sebagai terapi pemeliharaan lini pertama pada pasien mutasi patogenik BRCA." }
    ],
    interactionPoints: [
      { label: "Inhibitor CYP3A4", text: "Hindari Klaritromisin, Ketokonazol, Itrakonazol, dan Diltiazem (meningkatkan toksisitas hematologi)." },
      { label: "Inducer CYP3A4", text: "Rifampisin, Karbamazepin, dan St. John's Wort menurunkan paparan dan efikasi antitumor." }
    ],
    monitoringPoints: [
      { label: "Hematologi Rutin", text: "Pemeriksaan CBC lengkap sebelum inisiasi dan setiap bulan (anemia, neutropenia, trombositopenia)." },
      { label: "Keamanan Jangka Panjang", text: "Evaluasi gejala sindrom mielodisplastik (MDS) atau leukemia mieloid akut (AML)." }
    ],
    variants: [
      { rsid: "rs80357906", allele: "BRCA1 c.5266dupC", change: "c.5266dupC (p.Gln1756Profs)", impact: "Frameshift Loss of Function", risk: "Patogenik Tinggi" },
      { rsid: "rs80357711", allele: "BRCA1 c.68_69delAG", change: "c.68_69delAG (Truncation)", impact: "Severe Tumor Suppressor Loss", risk: "Patogenik Tinggi" },
      { rsid: "rs80359550", allele: "BRCA2 c.5946delT", change: "c.5946delT (p.Ser1982fs)", impact: "Impaired RAD51 Binding", risk: "Patogenik Tinggi" }
    ],
    phenotypes: [
      { name: "BRCA Mutan Patogenik (HRD+)", score: "Defisien HRR", impact: "Sensitivitas synthetic lethality maksimal.", risk: "Respons Terapi Sangat Tinggi", tone: "safe" },
      { name: "BRCA VUS", score: "Uncertain", impact: "Dampak fungsional perbaikan belum pasti.", risk: "Perlu Uji Fungsional Lanjut", tone: "warn" },
      { name: "BRCA Wild-Type (HR Proficient)", score: "Normal HRR", impact: "Jalur perbaikan untai ganda utuh.", risk: "Respons Rendah Monoterapi PARP", tone: "neutral" }
    ],
    params: { mw: "434.46 g/mol", logp: "2.12", hbd: 2, hba: 5 },
    moleculeType: "olaparib",
    chartData: {
      labels: ["BRCA Wild-Type", "BRCA1 Heterozigot", "Biallelic BRCA Mutant"],
      efficacy: [22, 68, 92],
      risk: [15, 24, 31]
    },
    cpicRecs: [
      { phenotype: "BRCA1 / BRCA2 Pathogenic Positive", action: "Sensitif PARP Inhibitor", details: "Direkomendasikan Olaparib 300 mg BID atau Niraparib sebagai terapi maintenance lini pertama.", tone: "safe" },
      { phenotype: "BRCA Wild-Type / HR Proficient", action: "Kemoterapi Standar", details: "Respons rendah pada monoterapi PARP; prioritaskan kombinasi platinum-based atau taxane.", tone: "neutral" },
      { phenotype: "Variant of Uncertain Significance (VUS)", action: "Evaluasi Komprehensif", details: "Lakukan functional assay tambahan sebelum memulai terapi target PARP agresif.", tone: "warn" }
    ]
  },
  {
    id: "cystic-fibrosis",
    name: "Sistik Fibrosis (Cystic Fibrosis)",
    altName: "Mucoviscidosis & Multi-organ Exocrine Disorder",
    category: "Genetik Langka",
    inheritance: "Autosomal Resesif",
    cpicLevel: "Level A",
    geneSymbol: "CFTR",
    geneLocus: "7q31.2",
    drugName: "Ivacaftor / Elexacaftor (CFTR Modulator)",
    pathoPoints: [
      { label: "Mekanisme Dasar", text: "Gen CFTR mengodekan kanal ion klorida dan bikarbonat apikal pada epitel saluran napas, pankreas, dan kelenjar keringat." },
      { label: "Dampak Varian Alel", text: "Varian G551D (Kelas III) merusak pembukaan gerbang kanal, sedangkan F508del (Kelas II) memicu misfolding protein." },
      { label: "Implikasi Klinis", text: "Terjadi akumulasi mukus hiper-viskos, infeksi paru kronis, dan insufisiensi pankreas; pemilihan modulator wajib berbasis kelas mutasi." }
    ],
    moaStructured: [
      { label: "Target Gen / Enzim", text: "Kanal ion bermembran CFTR (keluarga ABC transporter) pada membran apikal sel epitel." },
      { label: "Mekanisme Metabolisme Obat", text: "Ivacaftor bekerja sebagai potensiator kanal dan dimetabolisme hepatik terutama oleh CYP3A4/5." },
      { label: "Pengaruh Variasi Genetik", text: "Mutasi Kelas III (G551D) merusak gating kanal; Kelas II (F508del) menghambat pelipatan di retikulum endoplasma; Kelas I tanpa protein." },
      { label: "Dampak Terhadap Respons Obat", text: "Varian gating merespons superior terhadap Ivacaftor tunggal; F508del membutuhkan kombinasi korektor + potensiator." },
      { label: "Implikasi Terapi", text: "Berikan Ivacaftor 150 mg q12h untuk G551D atau kombinasi tripel modulator untuk F508del; Kelas I menggunakan terapi simptomatik." }
    ],
    interactionPoints: [
      { label: "Substrat CYP3A4/5", text: "Hindari jus grapefruit dan inhibitor CYP3A kuat (Ketokonazol, Klaritromisin)." },
      { label: "Penyesuaian Dosis", text: "Bersama inhibitor moderat (Flukonazol/Eritromisin), turunkan Ivacaftor ke 150 mg sekali sehari." }
    ],
    monitoringPoints: [
      { label: "Respons Fisiologis", text: "Uji klorida keringat (target penurunan >20 mmol/L) dan spirometri paru (FEV1)." },
      { label: "Keamanan Organ", text: "Pantau transaminase hati (ALT/AST/bilirubin) tiap 3 bulan dan pemeriksaan slit-lamp mata pediatrik." }
    ],
    variants: [
      { rsid: "rs113993960", allele: "CFTR F508del (DeltaF508)", change: "c.1521_1523delCTT", impact: "Defek Misfolding (Kelas II)", risk: "Patogenik Mayor" },
      { rsid: "rs75527207", allele: "CFTR G551D", change: "c.1652G>A (p.Gly551Asp)", impact: "Defek Gating Kanal (Kelas III)", risk: "Patogenik Gating" },
      { rsid: "rs77932196", allele: "CFTR W1282X", change: "c.3846G>A (Nonsense)", impact: "Stop Codon Prematur (Kelas I)", risk: "Non-Fungsional Penuh" }
    ],
    phenotypes: [
      { name: "Gating Mutant (G551D+)", score: "Kelas III", impact: "Kanal di membran gagal membuka optimal.", risk: "Efikasi Superior Ivacaftor", tone: "safe" },
      { name: "F508del Homozigot", score: "Kelas II", impact: "Protein terperangkap di retikulum endoplasma.", risk: "Perlu Modulator Tripel", tone: "info" },
      { name: "Nonsense Mutant (W1282X)", score: "Kelas I", impact: "Sintesis protein terhenti prematur.", risk: "Refrakter Modulator Molekul Kecil", tone: "danger" }
    ],
    params: { mw: "392.49 g/mol", logp: "4.75", hbd: 2, hba: 3 },
    moleculeType: "ivacaftor",
    chartData: {
      labels: ["G551D Gating", "F508del Homozigot", "F508del Heterozigot", "Kelas I Nonsense"],
      efficacy: [95, 84, 62, 10],
      risk: [12, 18, 15, 20]
    },
    cpicRecs: [
      { phenotype: "G551D / Varian Gating Kelas III", action: "Monoterapi Ivacaftor", details: "Ivacaftor 150 mg setiap 12 jam bersama makanan berlemak untuk memulihkan konduktansi kanal.", tone: "safe" },
      { phenotype: "F508del Homozigot (Kelas II)", action: "Modulator Tripel", details: "Gunakan kombinasi Elexacaftor / Tezacaftor / Ivacaftor untuk memulihkan pelipatan & transport.", tone: "info" },
      { phenotype: "Nonsense Mutation (Kelas I)", action: "Terapi Simptomatik", details: "Modulator konvensional tidak efektif; berikan Dornase alfa inhalasi, bronkodilator, dan antibiotik.", tone: "danger" }
    ]
  },
  {
    id: "warfarin-sensitivity",
    name: "Sensitivitas & Toksisitas Perdarahan Warfarin",
    altName: "Vitamin K Antagonist Coagulopathy",
    category: "Kardiologi",
    inheritance: "Poligenik Kodominan",
    cpicLevel: "Level A",
    geneSymbol: "VKORC1 / CYP2C9",
    geneLocus: "16p11.2 / 10q23.33",
    drugName: "Warfarin (Coumadin)",
    pathoPoints: [
      { label: "Mekanisme Dasar", text: "Warfarin menghambat VKORC1 untuk memblokir aktivasi faktor koagulasi II, VII, IX, X, sementara CYP2C9 mengeliminasi S-warfarin." },
      { label: "Dampak Varian Alel", text: "Promoter VKORC1 (-1639G>A) menurunkan ekspresi target, sedangkan CYP2C9 Alel 2 & Alel 3 memangkas klirens S-warfarin 30–80%." },
      { label: "Implikasi Klinis", text: "Kombinasi varian memicu sensitivitas antikoagulan ekstrem, lonjakan cepat INR, dan risiko tinggi perdarahan intrakranial fatal." }
    ],
    moaStructured: [
      { label: "Target Gen / Enzim", text: "Enzim target farmakodinamik VKORC1 dan enzim metabolisme hepatik utama CYP2C9." },
      { label: "Mekanisme Metabolisme Obat", text: "Enantiomer S-warfarin (3–5x lebih poten) dibersihkan eksklusif melalui hidroksilasi hepatik oleh CYP2C9." },
      { label: "Pengaruh Variasi Genetik", text: "VKORC1 -1639G>A menurunkan jumlah enzim target; CYP2C9 Alel 2 dan Alel 3 memperlambat klirens plasma secara drastis." },
      { label: "Dampak Terhadap Respons Obat", text: "Dosis standar langsung memicu akumulasi S-warfarin, supraterapeutik INR, dan risiko perdarahan mayor." },
      { label: "Implikasi Terapi", text: "Lakukan reduksi dosis inisiasi 25–60% berbasis algoritma genotipe CPIC atau pertimbangkan DOAC (Apixaban/Rivaroxaban)." }
    ],
    interactionPoints: [
      { label: "Inhibitor CYP2C9", text: "Amiodarone, Flukonazol, Metronidazol, dan Kotrimoksazol memicu lonjakan INR berbahaya." },
      { label: "Interaksi Nutrisi", text: "Fluktuasi asupan sayuran kaya vitamin K (bayam, brokoli) mengurangi efek antikoagulasi." }
    ],
    monitoringPoints: [
      { label: "Target Rasio INR", text: "Target klinis 2.0–3.0 (katup mekanik 2.5–3.5); pantau ketat pada 72 jam awal terapi." },
      { label: "Tanda Perdarahan", text: "Monitor hematuria, melena, hematoma spontan, epistaksis, serta Hb/Hct berkala." }
    ],
    variants: [
      { rsid: "rs9923231", allele: "VKORC1 -1639G>A", change: "c.-1639G>A (Promoter)", impact: "Ekspresi Target Menurun Drastis", risk: "Sensitivitas Ekstrem" },
      { rsid: "rs1799853", allele: "CYP2C9 Alel 2", change: "c.430C>T (p.Arg144Cys)", impact: "Klirens S-Warfarin Turun ~30%", risk: "Intermediate Metabolizer" },
      { rsid: "rs1057910", allele: "CYP2C9 Alel 3", change: "c.1075A>C (p.Ile359Leu)", impact: "Klirens S-Warfarin Turun ~80%", risk: "Poor Metabolizer Berat" }
    ],
    phenotypes: [
      { name: "Normal (VKORC1 GG / CYP2C9 Alel 1 / 1)", score: "Dosis Standar", impact: "Klirens & ekspresi VKORC1 normal.", risk: "Risiko Perdarahan Standar", tone: "safe" },
      { name: "Sensitivitas Menengah (GA / Alel 1 / 2)", score: "Reduksi 25–40%", impact: "Klirens S-warfarin menurun moderat.", risk: "Risiko Perdarahan Sedang", tone: "warn" },
      { name: "Sensitivitas Tinggi (AA / Alel 2 / 3 atau 3 / 3)", score: "Reduksi > 60%", impact: "Defisit klirens berat & target rendah.", risk: "Risiko Tinggi Perdarahan Mayor", tone: "danger" }
    ],
    params: { mw: "308.33 g/mol", logp: "2.70", hbd: 1, hba: 4 },
    moleculeType: "warfarin",
    chartData: {
      labels: ["GG / Alel 1/1", "GA / Alel 1/2", "AA / Alel 1/3", "AA / Alel 3/3"],
      efficacy: [90, 85, 75, 40],
      risk: [5, 22, 64, 95]
    },
    cpicRecs: [
      { phenotype: "VKORC1 GG & CYP2C9 Alel 1 / Alel 1", action: "Dosis Normal (5–7 mg/hari)", details: "Inisiasi dosis standar empiris dengan pemantauan INR rutin menuju target 2.0–3.0.", tone: "safe" },
      { phenotype: "VKORC1 GA atau CYP2C9 Alel 1 / Alel 2", action: "Reduksi Dosis 25%–40%", details: "Turunkan dosis awal mingguan 25–40% dan waspadai lonjakan INR dalam 72 jam pertama.", tone: "warn" },
      { phenotype: "VKORC1 AA & CYP2C9 Alel 3 / Alel 3", action: "Reduksi > 60% / Ganti DOAC", details: "Gunakan dosis ultra-rendah (<1.5 mg/hari) atau beralih ke DOAC (Apixaban 5 mg BID / Rivaroxaban).", tone: "danger" }
    ]
  },
  {
    id: "fluorouracil-toxicity",
    name: "Toksisitas Letal Fluorourasil (5-FU) & Kapecitabin",
    altName: "Dihydropyrimidine Dehydrogenase (DPD) Deficiency",
    category: "Onkologi",
    inheritance: "Autosomal Kodominan",
    cpicLevel: "Level A",
    geneSymbol: "DPYD",
    geneLocus: "1p21.3",
    drugName: "5-Fluorouracil (5-FU) / Capecitabine",
    pathoPoints: [
      { label: "Mekanisme Dasar", text: "Enzim DPD (dikodekan DPYD) menginaktivasi 80–85% dosis fluoropirimidin (5-FU/Kapecitabin) di hepar." },
      { label: "Dampak Varian Alel", text: "Varian null seperti DPYD Alel 2A dan Alel 13 menghilangkan aktivitas katabolik DPD hingga 0–5%." },
      { label: "Implikasi Klinis", text: "Akumulasi sitotoksik sistemik memicu mielosupresi derajat 4, mukositis berat, diare kolitis, hingga mortalitas fatal." }
    ],
    moaStructured: [
      { label: "Target Gen / Enzim", text: "Enzim katabolik hepatik DPD (gen DPYD) dan enzim target sitotoksik timidilat sintase (TS)." },
      { label: "Mekanisme Metabolisme Obat", text: "DPD menjadi penentu laju inaktivasi >80% dosis 5-FU; fraksi aktif dikonversi intraseluler menjadi FdUMP yang memblokir sintesis DNA." },
      { label: "Pengaruh Variasi Genetik", text: "DPYD Alel 2A (splice donor) dan Alel 13 meniadakan aktivitas katabolisme sehingga waktu paruh 5-FU melonjak tajam." },
      { label: "Dampak Terhadap Respons Obat", text: "Paparan sitotoksik sistemik berkepanjangan menyebabkan toksisitas hematologi dan mukosa derajat 3–4 yang mengancam jiwa." },
      { label: "Implikasi Terapi", text: "Activity Score 1.0–1.5 wajib reduksi dosis 50%; Activity Score ≤0.5 merupakan kontraindikasi total fluoropirimidin." }
    ],
    interactionPoints: [
      { label: "Kontraindikasi Keras", text: "Brivudine dan Sorivudine menghambat DPD ireversibel — kombinasi terbukti fatal." },
      { label: "Modulator Sinergis", text: "Leucovorin (asam folinat) memperkuat stabilitas ikatan FdUMP pada timidilat sintase." }
    ],
    monitoringPoints: [
      { label: "Hematologi & ANC", text: "Cek darah tepi lengkap dan hitung ANC ketat selama siklus induksi kemoterapi." },
      { label: "Toksisitas Mukosa & GI", text: "Evaluasi stomatitis ulseratif derajat 3–4, diare berat, dan kadar urasil plasma pra-terapi." }
    ],
    variants: [
      { rsid: "rs3918290", allele: "DPYD Alel 2A", change: "c.1905+1G>A (Splice donor)", impact: "Aktivitas Enzim 0% (Null)", risk: "Toksisitas Fatal Lethal" },
      { rsid: "rs55886062", allele: "DPYD Alel 13", change: "c.1679T>G (p.Ile560Ser)", impact: "Aktivitas Enzim < 5%", risk: "Defisiensi Berat" },
      { rsid: "rs67376798", allele: "DPYD c.2846A>T", change: "c.2846A>T (p.Asp949Val)", impact: "Aktivitas Menurun ~50%", risk: "Defisiensi Moderat" }
    ],
    phenotypes: [
      { name: "Normal Metabolizer (Score 2.0)", score: "AS = 2.0", impact: "Katabolisme DPD sempurna (~85% eliminasi).", risk: "Toleransi Regimen Standar", tone: "safe" },
      { name: "Intermediate Metabolizer (Score 1.0–1.5)", score: "AS = 1.0–1.5", impact: "Klirens 5-FU menurun ~50%.", risk: "Risiko Tinggi Mielosupresi", tone: "warn" },
      { name: "Poor Metabolizer (Score 0.0–0.5)", score: "AS ≤ 0.5", impact: "Hampir tidak ada eliminasi DPD.", risk: "Toksisitas Fatal Lethal", tone: "danger" }
    ],
    params: { mw: "130.08 g/mol", logp: "-0.89", hbd: 2, hba: 2 },
    moleculeType: "fluorouracil",
    chartData: {
      labels: ["Score 2.0 (Normal)", "Score 1.0–1.5", "Score 0.5", "Score 0.0 (Null)"],
      efficacy: [85, 75, 45, 10],
      risk: [8, 48, 88, 100]
    },
    cpicRecs: [
      { phenotype: "DPYD Normal Metabolizer (AS 2.0)", action: "Dosis Penuh 100%", details: "Gunakan dosis 5-FU atau Kapecitabin standar kemoterapi sesuai protokol onkologi NCCN.", tone: "safe" },
      { phenotype: "DPYD Intermediate Metabolizer (AS 1.0–1.5)", action: "Reduksi Dosis 50%", details: "Kurangi dosis awal 50%; titrasi bertahap berdasarkan toleransi klinis dan pemantauan TDM.", tone: "warn" },
      { phenotype: "DPYD Poor Metabolizer (AS ≤ 0.5)", action: "KONTRAINDIKASI TOTAL", details: "Hindari total 5-FU, Kapecitabin, atau Tegafur; pilih alternatif non-fluoropirimidin.", tone: "danger" }
    ]
  },
  {
    id: "abacavir-hypersensitivity",
    name: "Sindrom Hipersensitivitas Berat Abacavir",
    altName: "Severe Immunologically-Mediated HLA Hypersensitivity",
    category: "Infeksi/Sistemik",
    inheritance: "Autosomal Dominan (MHC Class I)",
    cpicLevel: "Level A",
    geneSymbol: "HLA-B (Alel 5701)",
    geneLocus: "6p21.33",
    drugName: "Abacavir (Ziagen)",
    pathoPoints: [
      { label: "Mekanisme Dasar", text: "Abacavir berikatan non-kovalen di dalam kantong pengikat peptida (F-pocket) molekul MHC Kelas I HLA-B Alel 5701." },
      { label: "Dampak Varian Alel", text: "Ikatan obat mengubah repertoar peptida endogen ('altered self-peptide') dan mengaktifkan sel T CD8+ poliklonal masif." },
      { label: "Implikasi Klinis", text: "Memicu reaksi hipersensitivitas multiorgan (demam, ruam, bronkospasme, syok fatal); skrining genetik wajib sebelum inisiasi." }
    ],
    moaStructured: [
      { label: "Target Gen / Enzim", text: "Molekul kompleks histokompatibilitas mayor MHC Kelas I (HLA-B Alel 5701) dan reverse transcriptase HIV-1." },
      { label: "Mekanisme Metabolisme Obat", text: "Abacavir (NRTI) difosforilasi intraseluler menjadi carbovir trifosfat (CBV-TP) dan dieliminasi melalui ADH serta glukuronidasi." },
      { label: "Pengaruh Variasi Genetik", text: "Konformasi F-pocket unik pada HLA-B Alel 5701 mengikat molekul abacavir secara spesifik dan memicu presentasi auto-antigen." },
      { label: "Dampak Terhadap Respons Obat", text: "Karier positif mengalami reaksi imunologis berat hingga syok anafilaktik fatal terutama bila terjadi re-challenge." },
      { label: "Implikasi Terapi", text: "Skrining HLA-B Alel 5701 wajib pra-terapi; pasien positif kontraindikasi mutlak dan harus beralih ke Tenofovir (TAF/TDF)." }
    ],
    interactionPoints: [
      { label: "Interaksi Etanol", text: "Alkohol menghambat enzim ADH hepatik sehingga meningkatkan AUC abacavir hingga 41%." },
      { label: "Profil CYP450", text: "Tidak dimetabolisme signifikan oleh sitokrom P450; risiko interaksi CYP minimal." }
    ],
    monitoringPoints: [
      { label: "Skrining Pra-Terapi", text: "Uji genotipe HLA-B Alel 5701 wajib 100% sebelum peresepan pertama." },
      { label: "Edukasi & Larangan", text: "Waspadai trias demam, ruam, gejala GI/respirasi 6 minggu pertama; re-challenge dilarang keras." }
    ],
    variants: [
      { rsid: "rs2395029", allele: "HLA-B Alel 5701 Marker", change: "Genotipe Karier Positif", impact: "Auto-Reaktivitas Sel T CD8+", risk: "100% Kontraindikasi" },
      { rsid: "rs1799964", allele: "HLA Complex Polymorphism", change: "c.112C>T Synonymous", impact: "Fungsi MHC I Standar", risk: "Wild-type Normal" }
    ],
    phenotypes: [
      { name: "HLA-B Alel 5701 Negatif", score: "Non-Karier", impact: "Celah MHC tidak mengikat abacavir.", risk: "Risiko Sangat Rendah (<0.1%)", tone: "safe" },
      { name: "HLA-B Alel 5701 Heterozigot", score: "Karier Positif", impact: "Presentasi peptida autoimun terpicu.", risk: "Hipersensitivitas Berat / Fatal", tone: "danger" },
      { name: "HLA-B Alel 5701 Homozigot", score: "Karier Homozigot", impact: "Aktivasi sel T poliklonal masif.", risk: "Kontraindikasi Mutlak", tone: "danger" }
    ],
    params: { mw: "286.33 g/mol", logp: "1.20", hbd: 3, hba: 5 },
    moleculeType: "abacavir",
    chartData: {
      labels: ["Alel 5701 Negatif", "Alel 5701 Heterozigot", "Alel 5701 Homozigot"],
      efficacy: [95, 20, 0],
      risk: [2, 92, 99]
    },
    cpicRecs: [
      { phenotype: "HLA-B Alel 5701 Negatif", action: "Aman Diberikan", details: "Abacavir dapat diresepkan sesuai dosis standar ARV HIV dengan pemantauan klinis rutin.", tone: "safe" },
      { phenotype: "HLA-B Alel 5701 Positif (Hetero/Homo)", action: "KONTRAINDIKASI MUTLAK", details: "Jangan resepkan Abacavir; beralih ke Tenofovir Alafenamide (TAF) atau Tenofovir DF (TDF).", tone: "danger" }
    ]
  },
  {
    id: "simvastatin-myopathy",
    name: "Miopati & Rabdomiolisis Terinduksi Simvastatin",
    altName: "Statin-Induced Myotoxicity & Transporter Failure",
    category: "Metabolik",
    inheritance: "Autosomal Kodominan",
    cpicLevel: "Level A",
    geneSymbol: "SLCO1B1",
    geneLocus: "12p12.1",
    drugName: "Simvastatin (Zocor)",
    pathoPoints: [
      { label: "Mekanisme Dasar", text: "SLCO1B1 mengodekan transporter influks hepatik OATP1B1 yang mengambil simvastatin asam dari sirkulasi portal ke hepar." },
      { label: "Dampak Varian Alel", text: "Polimorfisme c.521T>C (SLCO1B1 Alel 5) menurunkan uptake hepatik hingga 70% sehingga kadar plasma melonjak >220%." },
      { label: "Implikasi Klinis", text: "Paparan statin sistemik berlebih pada jaringan otot rangka memicu miopati simetris, rabdomiolisis, dan gagal ginjal akut." }
    ],
    moaStructured: [
      { label: "Target Gen / Enzim", text: "Transporter influks hepatik OATP1B1 (SLCO1B1) dan enzim target HMG-CoA reduktase." },
      { label: "Mekanisme Metabolisme Obat", text: "Prodrug lakton terhidrolisis menjadi beta-hidroksiasid aktif, masuk ke hepatosit via OATP1B1, dan dimetabolisme CYP3A4." },
      { label: "Pengaruh Variasi Genetik", text: "Substitusi p.Val174Ala (Alel 5) menurunkan transpor influks hepatik sehingga statin asam tertahan di sirkulasi sistemik." },
      { label: "Dampak Terhadap Respons Obat", text: "Kadar plasma melonjak 2–3x lipat sehingga meningkatkan risiko miopati hingga 4x pada heterozigot dan rabdomiolisis pada homozigot." },
      { label: "Implikasi Terapi", text: "Batasi Simvastatin ≤20 mg/hari pada Intermediate atau ganti ke Pravastatin / Rosuvastatin (<10 mg) pada Poor Function." }
    ],
    interactionPoints: [
      { label: "Interaksi Sinergis", text: "Gemfibrozil, Siklosporin, Klaritromisin, Amiodarone, dan grapefruit menghambat OATP1B1 & CYP3A4." },
      { label: "Pencegahan", text: "Hindari kombinasi dengan Gemfibrozil atau batasi dosis ketat sesuai panduan interaksi statin." }
    ],
    monitoringPoints: [
      { label: "Enzim Otot & Hati", text: "Periksa Kreatin Kinase (CK; waspada jika >5–10x ULN) dan transaminase SGPT/SGOT." },
      { label: "Gejala Klinis", text: "Evaluasi nyeri otot simetris (myalgia), kelemahan proksimal, dan urin gelap (mioglobinuria)." }
    ],
    variants: [
      { rsid: "rs4149056", allele: "SLCO1B1 Alel 5", change: "c.521T>C (p.Val174Ala)", impact: "Defisit Influks Hepar 70%", risk: "Miopati Sangat Tinggi" },
      { rsid: "rs2306283", allele: "SLCO1B1 Alel 1B", change: "c.388A>G (p.Asn130Asp)", impact: "Fungsi Transporter Normal", risk: "Aman / Wild-type" }
    ],
    phenotypes: [
      { name: "Normal Function (c.521 TT)", score: "Normal", impact: "Uptake hepatik OATP1B1 optimal.", risk: "Risiko Miopati Standar", tone: "safe" },
      { name: "Intermediate Function (c.521 TC)", score: "Menurun", impact: "Kadar plasma simvastatin naik ~2x.", risk: "Risiko Miopati 4x Lipat", tone: "warn" },
      { name: "Poor Function (c.521 CC)", score: "Defisit Berat", impact: "Kadar plasma melonjak >220%.", risk: "Risiko Tinggi Rabdomiolisis", tone: "danger" }
    ],
    params: { mw: "418.57 g/mol", logp: "4.68", hbd: 1, hba: 5 },
    moleculeType: "simvastatin",
    chartData: {
      labels: ["Normal (Alel 1A/1A)", "Menengah (Alel 1A/5)", "Rendah (Alel 5/5)"],
      efficacy: [82, 80, 78],
      risk: [4, 38, 86]
    },
    cpicRecs: [
      { phenotype: "SLCO1B1 Normal Function (c.521 TT)", action: "Dosis Standar", details: "Mulai dosis standar 20–40 mg/hari; risiko miopati setara populasi umum.", tone: "safe" },
      { phenotype: "SLCO1B1 Intermediate Function (c.521 TC)", action: "Maksimal 20 mg / Alternatif", details: "Batasi Simvastatin ≤20 mg/hari atau pertimbangkan Pravastatin / Rosuvastatin dosis rendah.", tone: "warn" },
      { phenotype: "SLCO1B1 Poor Function (c.521 CC)", action: "Ganti Statin Alternatif", details: "Hindari Simvastatin; pilih Pravastatin atau Rosuvastatin (<10 mg) dengan ketergantungan OATP1B1 minimal.", tone: "danger" }
    ]
  }
];

const MODAL_PRESETS = {
  ssri: {
    name: "Gangguan Depresi Mayor Resisten SSRI",
    category: "Metabolik",
    geneSymbol: "CYP2C19 / CYP2D6",
    geneLocus: "10q24.2 / 22q13.2",
    drugName: "Escitalopram (Cipralex) / Sertraline",
    mw: "324.39 g/mol",
    logp: "3.50",
    hbd: 0,
    hba: 3,
    pathophysiology: "Escitalopram adalah SSRI yang dimetabolisme utama oleh CYP2C19. Fenotipe CYP2C19 Poor Metabolizer melipatgandakan kadar plasma dan memperpanjang interval QTc jantung. Sebaliknya, Ultrarapid Metabolizer mempercepat eliminasi sehingga remisi depresi gagal tercapai.",
    inheritance: "Autosomal Kodominan",
    cpicSummary: "Poor Metabolizer: kurangi dosis awal Escitalopram 50% (maks 10 mg/hari). Ultrarapid: pilih antidepresan alternatif non-CYP2C19."
  },
  allopurinol: {
    name: "Sindrom Stevens-Johnson Akibat Allopurinol",
    category: "Infeksi/Sistemik",
    geneSymbol: "HLA-B (Alel 5801)",
    geneLocus: "6p21.33",
    drugName: "Allopurinol (Zyloprim)",
    mw: "136.11 g/mol",
    logp: "-0.55",
    hbd: 2,
    hba: 3,
    pathophysiology: "Metabolit aktif oksipurinol berikatan spesifik pada celah pengikat peptida molekul HLA-B Alel 5801. Ikatan ini menstimulasi sel T memori CD8+ sitotoksik dan pelepasan granulysin. Hal ini memicu nekrosis epidermis luas (SJS/TEN) dengan mortalitas hingga 30%.",
    inheritance: "Kodominan",
    cpicSummary: "KONTRAINDIKASI MUTLAK pada HLA-B Alel 5801 Positif. Ganti dengan Febuxostat atau Probenecid."
  },
  irinotecan: {
    name: "Toksisitas Diare & Mielosupresi Irinotecan",
    category: "Onkologi",
    geneSymbol: "UGT1A1",
    geneLocus: "2q37.1",
    drugName: "Irinotecan (Camptosar / SN-38)",
    mw: "586.68 g/mol",
    logp: "3.32",
    hbd: 1,
    hba: 7,
    pathophysiology: "Irinotecan dihidrolisis menjadi metabolit sitotoksik SN-38 yang diinaktivasi lewat glukuronidasi hepatik oleh UGT1A1. Polimorfisme UGT1A1 Alel 28 menurunkan ekspresi enzim hingga 70%. Akumulasi SN-38 bebas memicu diare kolinergik derajat 4 dan neutropenia febril berat.",
    inheritance: "Autosomal Kodominan",
    cpicSummary: "Homozigot UGT1A1 Alel 28 / Alel 28: turunkan dosis awal minimal 30% dan pantau ANC ketat."
  }
};

// Clean Star-Allele Formatter (0 raw asterisks)
function formatAlleleName(str) {
  if (typeof str !== 'string' || !str) return str || '';
  return str
    .replace(/([A-Za-z0-9_-]+)\*([0-9A-Za-z]+)/g, '$1 Alel $2')
    .replace(/\*([0-9A-Za-z]+)/g, 'Alel $1')
    .replace(/\*/g, ' Alel ')
    .replace(/\s+/g, ' ')
    .trim();
}

function sanitizeDataDeep(data) {
  if (Array.isArray(data)) return data.map(sanitizeDataDeep);
  if (data && typeof data === 'object') {
    const cleaned = {};
    for (const key in data) {
      cleaned[key] = sanitizeDataDeep(data[key]);
    }
    return cleaned;
  }
  return typeof data === 'string' ? formatAlleleName(data) : data;
}

function escapeHtml(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
