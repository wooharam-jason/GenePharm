// ============================================================================
// GenePharm Explorer — Clinical Case Studies & Interactive Quiz
// 10 fictional educational clinical cases + 24 scientifically referenced
// multiple-choice questions (Basic, Intermediate, Advanced).
// Progress saved separately in localStorage ('genepharm_quiz_progress_v1').
// ============================================================================

const QUIZ_STORAGE_KEY = 'genepharm_quiz_progress_v1';

const CLINICAL_CASES = [
  {
    id: "case-1",
    number: 1,
    diseaseId: "clopidogrel-resistance",
    area: "Kardiologi",
    title: "CYP2C19 dan Kegagalan Aktivasi Clopidogrel Pasca-PCI",
    patientProfile: "Pasien Fiktif Tn. A, laki-laki 58 tahun, riwayat infark miokard non-ST elevasi (NSTEMI) yang baru menjalani pemasangan stent koroner (PCI).",
    condition: "Sindrom Koroner Akut (ACS) pasca-PCI",
    medication: "Clopidogrel 75 mg/hari + Aspirin 80 mg/hari",
    geneticResult: "CYP2C19 *2/*2 (Poor Metabolizer)",
    clinicalFindings: "Uji genetik dilakukan pasca-prosedur menunjukkan homozigot alel hilangnya fungsi CYP2C19*2 (rs4244285). Pasien juga mengonsumsi omeprazole untuk keluhan dispepsia.",
    pgxProblem: "Clopidogrel adalah prodrug yang memerlukan bioaktivasi dua tahap oleh CYP2C19 menjadi metabolit tiol aktif. Pada fenotipe Poor Metabolizer, penghambatan reseptor P2Y12 tidak tercapai sehingga risiko trombosis stent meningkat.",
    reasoningQuestions: [
      "Mengapa clopidogrel gagal memberikan efek antiplatelet yang adekuat pada genotipe CYP2C19 *2/*2?",
      "Interaksi obat tambahan apa yang memperburuk fungsi CYP2C19 pada pasien ini dan alternatif antiplatelet apa yang didukung pedoman CPIC?"
    ],
    discussion: "Enzim CYP2C19 mengubah ~15% dosis clopidogrel menjadi metabolit aktif; pada *2/*2 hampir tidak terbentuk metabolit aktif. Selain itu, omeprazole merupakan inhibitor CYP2C19 (fenokonversi). Sesuai CPIC 2022, pada ACS/PCI hindari clopidogrel dan beralih ke ticagrelor atau prasugrel (bila tidak ada riwayat stroke/TIA), serta ganti PPI ke pantoprazole bila gastroproteksi tetap dibutuhkan.",
    reference: { title: "CPIC Guideline for CYP2C19 and Clopidogrel (2022 Update)", pmid: "35034351", url: "https://pubmed.ncbi.nlm.nih.gov/35034351/" }
  },
  {
    id: "case-2",
    number: 2,
    diseaseId: "gout-allopurinol",
    area: "Reumatologi & Keamanan Obat",
    title: "HLA-B*58:01 dan Risiko Hipersensitivitas Berat Allopurinol",
    patientProfile: "Pasien Fiktif Ny. B, perempuan 62 tahun, riwayat gout tofaseus kronis dan penyakit ginjal kronis (CKD) stadium 3 (eGFR 42 mL/min/1,73 m²).",
    condition: "Gout Kronis dengan Hiperurisemia",
    medication: "Usulan terapi penurun asam urat: Allopurinol",
    geneticResult: "HLA-B*58:01 Positif",
    clinicalFindings: "Asam urat serum 9,6 mg/dL; kreatinin serum 1,5 mg/dL. Skrining pra-terapi menunjukkan karier alel HLA-B*58:01.",
    pgxProblem: "Pembawa HLA-B*58:01 memiliki risiko tinggi mengalami Severe Cutaneous Adverse Reactions (SCAR: SJS, TEN, DRESS) akibat allopurinol, terlebih bila fungsi ginjal menurun sehingga retensi oksipurinol meningkat.",
    reasoningQuestions: [
      "Apakah HLA-B*58:01 memengaruhi metabolisme oksipurinol atau berperan dalam mekanisme imunologis?",
      "Jika hasil tes HLA-B*58:01 pasien negatif, apakah hal tersebut menjamin 0% risiko reaksi kulit?"
    ],
    discussion: "HLA-B*58:01 adalah molekul presentasi antigen MHC Kelas I, bukan enzim pemetabolisme obat. Oksipurinol berinteraksi dengan HLA-B*58:01 dan mengaktifkan sel T CD8+ sitotoksik memicu SCAR. CPIC merekomendasikan menghindari allopurinol pada pasien positif dan memilih alternatif seperti febuxostat. Hasil negatif menurunkan risiko SCAR spesifik *58:01 secara bermakna tetapi tidak menihilkan seluruh risiko reaksi kulit.",
    reference: { title: "CPIC Guidelines for HLA-B and Allopurinol (2015 Update)", pmid: "26094938", url: "https://pubmed.ncbi.nlm.nih.gov/26094938/" }
  },
  {
    id: "case-3",
    number: 3,
    diseaseId: "epilepsy-carbamazepine",
    area: "Neurologi",
    title: "HLA-B*15:02 dan Pencegahan SJS/TEN Akibat Carbamazepine",
    patientProfile: "Pasien Fiktif Sdri. C, perempuan 21 tahun keturunan Asia Tenggara, baru didiagnosis epilepsi kejang fokal.",
    condition: "Epilepsi Kejang Fokal",
    medication: "Rencana inisiasi: Carbamazepine 200 mg dua kali sehari",
    geneticResult: "HLA-B*15:02 Positif",
    clinicalFindings: "Belum pernah mendapat antiepilepsi aromatik sebelumnya. Skrining HLA-B*15:02 sebelum peresepan menunjukkan hasil positif.",
    pgxProblem: "Karbamazepin berinteraksi langsung dengan molekul HLA-B*15:02 memicu aktivasi sel T CD8+ dan pelepasan granulysin yang dapat menyebabkan SJS/TEN yang mengancam jiwa.",
    reasoningQuestions: [
      "Mengapa skrining HLA-B*15:02 sangat relevan sebelum memulai karbamazepin pada pasien ini?",
      "Kelompok antikonvulsan alternatif apa yang sebaiknya dipertimbangkan dan mengapa oxcarbazepine juga dihindari?"
    ],
    discussion: "CPIC dan FDA merekomendasikan skrining HLA-B*15:02 sebelum memulai karbamazepin pada populasi berisiko tinggi (seperti Asia Tenggara/Timur). Karena oxcarbazepine memiliki kesamaan struktur aromatik dan juga dikaitkan dengan SJS/TEN terkait HLA-B*15:02, pasien naif yang positif HLA-B*15:02 sebaiknya diberi antikonvulsan non-aromatik/risiko rendah seperti levetiracetam atau asam valproat sesuai profil klinis.",
    reference: { title: "CPIC Guideline for HLA and Carbamazepine/Oxcarbazepine (2017 Update)", pmid: "29392710", url: "https://pubmed.ncbi.nlm.nih.gov/29392710/" }
  },
  {
    id: "case-4",
    number: 4,
    diseaseId: "all-mercaptopurine",
    area: "Hematologi & Onkologi",
    title: "TPMT, NUDT15, dan Toksisitas Tiopurin pada Leukemia Limfoblastik Akut",
    patientProfile: "Pasien Fiktif An. D, anak laki-laki 9 tahun dengan Leukemia Limfoblastik Akut (ALL) yang memulai fase pemeliharaan.",
    condition: "Leukemia Limfoblastik Akut (ALL)",
    medication: "6-Mercaptopurine (6-MP) harian + Methotrexate mingguan",
    geneticResult: "TPMT *1/*1 (Normal) dan NUDT15 *3/*3 (Poor Metabolizer)",
    clinicalFindings: "Pada minggu ke-3 dosis empiris awal, pasien mengalami demam, neutropenia berat (ANC 250/µL), trombositopenia, dan kerontokan rambut dini. Pemeriksaan lanjutan menunjukkan TPMT normal tetapi NUDT15 *3/*3.",
    pgxProblem: "Banyak praktisi hanya memeriksa TPMT tanpa NUDT15. Pada pasien ini TPMT normal, namun defisiensi NUDT15 melumpuhkan hidrolisis metabolit aktif 6-TGTP sehingga memicu mielosupresi berat.",
    reasoningQuestions: [
      "Apa perbedaan peran biokimia antara TPMT dan NUDT15 pada metabolisme 6-mercaptopurine?",
      "Mengapa kadar 6-TGN eritrosit total saja bisa tidak mendeteksi toksisitas akibat NUDT15?"
    ],
    discussion: "TPMT memetilasi 6-MP menjadi metabolit inaktif di jalur hulu, sedangkan NUDT15 bekerja di jalur hilir menghidrolisis 6-TGTP aktif menjadi 6-TGMP inaktif sebelum berinkorporasi ke DNA. Oleh karena itu, keduanya adalah gen berbeda dengan fungsi berbeda. Pada NUDT15 Poor Metabolizer dengan ALL, CPIC merekomendasikan pengurangan dosis 6-MP drastis (~10 mg/m²/hari atau ~10% dosis normal) disertai pemantauan CBC intensif.",
    reference: { title: "CPIC Guideline for Thiopurine Dosing Based on TPMT and NUDT15 (2018 Update)", pmid: "30447069", url: "https://pubmed.ncbi.nlm.nih.gov/30447069/" }
  },
  {
    id: "case-5",
    number: 5,
    diseaseId: "fluorouracil-toxicity",
    area: "Onkologi Gastrointestinal",
    title: "Defisiensi DPYD dan Toksisitas Berat Fluoropirimidin",
    patientProfile: "Pasien Fiktif Tn. E, laki-laki 64 tahun dengan adenokarsinoma kolon stadium III yang direncanakan kemoterapi adjuvan berbasis 5-FU.",
    condition: "Kanker Kolorektal",
    medication: "Rencana regimen FOLFOX (5-Fluorouracil + Leucovorin + Oxaliplatin)",
    geneticResult: "DPYD c.1905+1G>A (*2A) Heterozigot (Activity Score 1,0 — Intermediate Metabolizer)",
    clinicalFindings: "Fungsi hati dan ginjal pra-kemoterapi baik. Uji genotipe DPYD pra-terapi mengidentifikasi satu alel hilangnya fungsi (*2A, rs3918290).",
    pgxProblem: "Lebih dari 80% dosis 5-FU dikatabolisme oleh enzim DPD di hepar. Dengan Activity Score 1,0, kapasitas eliminasi 5-FU turun separuh sehingga dosis penuh berisiko memicu mukositis ulseratif, diare berat, dan neutropenia derajat 4.",
    reasoningQuestions: [
      "Bagaimana Activity Score DPYD menentukan penyesuaian dosis awal 5-FU menurut CPIC?",
      "Apa perbedaan tata laksana antara Intermediate Metabolizer (AS 1,0) dan Poor Metabolizer (AS 0)?"
    ],
    discussion: "Untuk DPYD Intermediate Metabolizer (AS 1,0), CPIC merekomendasikan pengurangan dosis awal fluoropirimidin sebesar 50% pada siklus pertama, diikuti titrasi berdasarkan toleransi klinis/hematologi. Sebaliknya, pada AS 0 (defisiensi komplit), 5-FU dan capecitabine harus dihindari total.",
    reference: { title: "CPIC Guideline for DPYD and Fluoropyrimidine Dosing (2017 Update)", pmid: "29152729", url: "https://pubmed.ncbi.nlm.nih.gov/29152729/" }
  },
  {
    id: "case-6",
    number: 6,
    diseaseId: "transplant-tacrolimus",
    area: "Transplantasi & TDM",
    title: "CYP3A5 dan Pemantauan Kadar Trough Tacrolimus Pasca-Transplantasi Ginjal",
    patientProfile: "Pasien Fiktif Tn. F, laki-laki 41 tahun, hari ke-4 pasca-transplantasi ginjal alogenik.",
    condition: "Imunosupresi Transplantasi Organ Padat",
    medication: "Tacrolimus oral dosis awal standar (0,1 mg/kg/hari terbagi 2 dosis) + Mikofenolat mofetil + Prednison",
    geneticResult: "CYP3A5 *1/*1 (Extensive Metabolizer / Expresser)",
    clinicalFindings: "Kadar trough tacrolimus darah utuh (C0) pada hari ke-3 hanya 3,2 ng/mL (di bawah target awal 8–12 ng/mL) meskipun kepatuhan pasien baik dan tidak ada obat penginduksi CYP3A4.",
    pgxProblem: "Pasien dengan genotipe CYP3A5 *1/*1 mengekspresikan enzim CYP3A5 aktif di usus dan hati sehingga klirens tacrolimus lebih cepat dibanding mayoritas populasi non-expresser (*3/*3).",
    reasoningQuestions: [
      "Mengapa individu CYP3A5 *1/*1 mengalami kadar trough tacrolimus lebih rendah pada dosis standar?",
      "Apakah hasil genotipe CYP3A5 menggantikan kebutuhan Therapeutic Drug Monitoring (TDM)?"
    ],
    discussion: "Pada CYP3A5 *1/*1 atau *1/*3, metabolisme lintas pertama dan klirens sistemik tacrolimus meningkat. CPIC merekomendasikan dosis awal 1,5–2 kali dosis standar (maksimal 0,3 mg/kg/hari) untuk mempercepat pencapaian kadar target dan mencegah rejeksi akut. Namun, penyesuaian genotipe TIDAK pernah menggantikan TDM rutin.",
    reference: { title: "CPIC Guidelines for CYP3A5 Genotype and Tacrolimus Dosing", pmid: "25801146", url: "https://pubmed.ncbi.nlm.nih.gov/25801146/" }
  },
  {
    id: "case-7",
    number: 7,
    diseaseId: "pain-codeine",
    area: "Manajemen Nyeri & Pediatri",
    title: "CYP2D6 Ultrarapid Metabolizer dan Bahaya Codeine Pasca-Tonsilektomi",
    patientProfile: "Pasien Fiktif An. G, anak perempuan 7 tahun setelah tindakan tonsilektomi untuk sleep apnea obstruktif.",
    condition: "Nyeri Akut Pascaoperasi",
    medication: "Pertimbangan analgesik oral: Codeine/Parasetamol vs alternatif",
    geneticResult: "CYP2D6 *1/*2xN (Ultrarapid Metabolizer, Activity Score > 2,25)",
    clinicalFindings: "Pasien memiliki duplikasi alel fungsional CYP2D6. Ibu juga menanyakan keamanan analgesik untuk nyeri pascaoperasi.",
    pgxProblem: "Codeine adalah prodrug yang diaktivasi menjadi morfin oleh CYP2D6. Pada Ultrarapid Metabolizer, konversi berlangsung berlebih dan memicu akumulasi morfin dengan risiko depresi pernapasan fatal.",
    reasoningQuestions: [
      "Mengapa codeine maupun tramadol dikontraindikasikan pada CYP2D6 Ultrarapid Metabolizer?",
      "Apa pilihan analgesik yang lebih aman dan tidak bergantung pada aktivasi CYP2D6?"
    ],
    discussion: "Pada Ultrarapid Metabolizer (serta seluruh anak <12 tahun atau pasca-tonsilektomi <18 tahun menurut peringatan FDA), codeine dan tramadol harus dihindari. Pilih analgesik non-opioid (parasetamol, ibuprofen sesuai persetujuan bedah) atau opioid yang tidak bergantung pada bioaktivasi CYP2D6 bila nyeri berat memang memerlukan opioid.",
    reference: { title: "CPIC Guideline for CYP2D6, OPRM1, COMT and Select Opioid Therapy (2021)", pmid: "33387367", url: "https://pubmed.ncbi.nlm.nih.gov/33387367/" }
  },
  {
    id: "case-8",
    number: 8,
    diseaseId: "g6pd-rasburicase",
    area: "Onkologi & Keamanan Hematologi",
    title: "Defisiensi G6PD dan Kontraindikasi Rasburicase pada Sindrom Lisis Tumor",
    patientProfile: "Pasien Fiktif Tn. H, laki-laki 29 tahun dengan limfoma Burkitt beban tumor tinggi dan risiko sindrom lisis tumor (TLS).",
    condition: "Hiperurisemia Terkait Sindrom Lisis Tumor pada Defisiensi G6PD",
    medication: "Usulan penurunan asam urat cepat: Rasburicase IV",
    geneticResult: "G6PD Defisien (Varian A- c.202G>A / c.376A>G)",
    clinicalFindings: "Asam urat 11,4 mg/dL, LDH 1.850 U/L. Riwayat keluarga anemia hemolitik setelah makan kacang fava/obat oksidatif; aktivitas G6PD terbukti rendah.",
    pgxProblem: "Rasburicase mengoksidasi asam urat menjadi alantoin dan menghasilkan hidrogen peroksida (H2O2). Eritrosit defisien G6PD kekurangan NADPH dan glutation tereduksi untuk menetralkan H2O2.",
    reasoningQuestions: [
      "Mengapa rasburicase memicu hemolisis intravaskular dan methemoglobinemia pada pasien defisiensi G6PD?",
      "Mengapa metilen biru juga harus dihindari jika terjadi methemoglobinemia pada pasien defisiensi G6PD?"
    ],
    discussion: "CPIC (2022) dan peringatan FDA menyatakan rasburicase kontraindikasi mutlak pada defisiensi G6PD. Sebagai alternatif, gunakan hidrasi IV agresif dan allopurinol (dengan mempertimbangkan status HLA-B*58:01). Metilen biru memerlukan reduksi oleh NADPH-dependent methemoglobin reductase dan dapat memperburuk hemolisis oksidatif pada defisiensi G6PD.",
    reference: { title: "Expanded CPIC Guideline for Medication Use in Context of G6PD Genotype (2022)", pmid: "36049896", url: "https://pubmed.ncbi.nlm.nih.gov/36049896/" }
  },
  {
    id: "case-9",
    number: 9,
    diseaseId: "simvastatin-myopathy",
    area: "Kardiometabolik",
    title: "SLCO1B1 c.521T>C dan Miopati Terinduksi Simvastatin",
    patientProfile: "Pasien Fiktif Ny. I, perempuan 59 tahun dengan hiperlipidemia campuran yang mengonsumsi simvastatin 40 mg/hari selama 6 minggu.",
    condition: "Hiperlipidemia & Gejala Muskuloskeletal Terkait Statin",
    medication: "Simvastatin 40 mg malam hari",
    geneticResult: "SLCO1B1 c.521CC (*5/*5 — Poor Function)",
    clinicalFindings: "Pasien mengeluhkan nyeri otot paha dan bahu simetris serta kelemahan saat naik tangga. Kadar Kreatin Kinase (CK) serum meningkat hingga 1.420 U/L (>5x batas atas normal).",
    pgxProblem: "SLCO1B1 mengodekan transporter influks hepatik OATP1B1. Pada genotipe c.521CC, ambilan simvastatin asam ke hepatosit menurun tajam sehingga kadar plasma dan paparan otot rangka melonjak.",
    reasoningQuestions: [
      "Apa peran fisiologis OATP1B1 terhadap farmakokinetik simvastatin asam?",
      "Strategi pengalihan statin apa yang direkomendasikan CPIC 2022 untuk pasien SLCO1B1 Poor Function?"
    ],
    discussion: "Setelah penghentian sementara simvastatin hingga gejala membaik dan CK kembali normal, pedoman CPIC 2022 menyarankan menghindari simvastatin dan beralih ke statin alternatif yang kurang bergantung pada OATP1B1 atau memiliki tolerabilitas lebih baik pada dosis rendah-sedang (seperti rosuvastatin atau pravastatin sesuai target intensitas LDL).",
    reference: { title: "CPIC Guideline for SLCO1B1, ABCG2, CYP2C9 and Statin SAMS (2022)", pmid: "35152405", url: "https://pubmed.ncbi.nlm.nih.gov/35152405/" }
  },
  {
    id: "case-10",
    number: 10,
    diseaseId: "cystic-fibrosis",
    area: "Penyakit Genetik Langka / Respiratori",
    title: "Varian Kanal CFTR dan Seleksi Terapi Modulator Ivacaftor",
    patientProfile: "Pasien Fiktif An. J, anak laki-laki 10 tahun dengan fibrosis kistik, batuk produktif kronis, dan riwayat infeksi paru berulang.",
    condition: "Fibrosis Kistik (Cystic Fibrosis)",
    medication: "Evaluasi inisiasi Ivacaftor 150 mg setiap 12 jam bersama makanan berlemak",
    geneticResult: "Heterozigot Majemuk CFTR G551D / F508del",
    clinicalFindings: "Klorida keringat baseline 98 mmol/L; FEV1 74% prediksi. Terdapat satu alel gating Kelas III (G551D, rs75527207).",
    pgxProblem: "Keberhasilan terapi modulator CFTR sangat bergantung pada kelas kerusakan molekuler protein CFTR (sintesis, pelipatan/trafficking, atau gating kanal).",
    reasoningQuestions: [
      "Mengapa kehadiran minimal satu alel G551D memungkinkan respons terhadap potensiator ivacaftor?",
      "Mengapa ivacaftor dianjurkan dikonsumsi bersama makanan mengandung lemak dan perlu pemantauan transaminase hati?"
    ],
    discussion: "Protein CFTR G551D berhasil mencapai membran apikal sel epitel namun gagal membuka gerbang kanal. Ivacaftor sebagai potensiator meningkatkan probabilitas pembukaan kanal tersebut sehingga aliran klorida dan hidrasi mukus membaik (serta kombinasi elexacaftor/tezacaftor/ivacaftor dapat memberi manfaat tambahan pada alel F508del). Makanan berlemak meningkatkan absorpsi ivacaftor 2,5–4 kali lipat, dan ALT/AST dipantau karena risiko peningkatan enzim hati.",
    reference: { title: "CPIC Guidelines for Ivacaftor Therapy in Context of CFTR Genotype", pmid: "24598717", url: "https://pubmed.ncbi.nlm.nih.gov/24598717/" }
  }
];

const QUIZ_QUESTIONS = [
  // Basic (8 questions)
  {
    id: "q1",
    caseId: "case-2",
    difficulty: "Basic",
    topic: "Reaksi Obat Merugikan",
    question: "Seorang pasien dengan gout memiliki hasil tes genetik HLA-B*58:01 positif. Reaksi obat merugikan potensial mana yang paling relevan ketika mempertimbangkan terapi allopurinol?",
    options: [
      "Penurunan absorpsi allopurinol di saluran cerna",
      "Reaksi kulit berat (Severe Cutaneous Adverse Reactions / SJS / TEN)",
      "Peningkatan ekskresi glukosa melalui ginjal",
      "Peningkatan aktivitas enzim CYP2C19"
    ],
    correctIndex: 1,
    explanation: "Alel HLA-B*58:01 berhubungan kuat dengan reaksi hipersensitivitas kulit berat yang mengancam jiwa akibat allopurinol, yaitu Sindrom Stevens-Johnson (SJS), Toxic Epidermal Necrolysis (TEN), dan sindrom DRESS.",
    misconception: "HLA-B*58:01 bukan enzim metabolisme seperti CYP2C19 dan tidak memengaruhi absorpsi saluran cerna atau transpor glukosa ginjal (SGLT2). Obat alternatif seperti febuxostat dianjurkan pada pasien positif.",
    ref: { title: "CPIC Guideline for HLA-B and Allopurinol (2015 Update)", url: "https://pubmed.ncbi.nlm.nih.gov/26094938/" }
  },
  {
    id: "q2",
    caseId: "case-1",
    difficulty: "Basic",
    topic: "Metabolisme Obat",
    question: "Mengapa clopidogrel dikategorikan sebagai prodrug yang bergantung pada enzim CYP2C19?",
    options: [
      "CYP2C19 mempercepat ekskresi clopidogrel melalui ginjal",
      "CYP2C19 mengoksidasi clopidogrel dalam dua tahap menjadi metabolit tiol aktif yang memblokir reseptor P2Y12",
      "CYP2C19 menghancurkan reseptor P2Y12 pada permukaan trombosit",
      "CYP2C19 meningkatkan absorpsi aspirin di lambung"
    ],
    correctIndex: 1,
    explanation: "Clopidogrel induk bersifat tidak aktif terhadap reseptor P2Y12 dan membutuhkan oksidasi hepatik dua tahap oleh CYP2C19 untuk menghasilkan metabolit tiol aktif R-130964.",
    misconception: "CYP2C19 bukan transporter ekskresi ginjal dan tidak bekerja langsung merusak reseptor platelet; tanpa aktivasi CYP2C19, ~85% clopidogrel justru dihidrolisis esterase menjadi asam karboksilat inaktif.",
    ref: { title: "CPIC Guideline for CYP2C19 and Clopidogrel (2022 Update)", url: "https://pubmed.ncbi.nlm.nih.gov/35034351/" }
  },
  {
    id: "q3",
    caseId: "case-3",
    difficulty: "Basic",
    topic: "Fungsi Gen",
    question: "Manakah klasifikasi peran biologis yang paling akurat untuk gen HLA-B pada kasus hipersensitivitas karbamazepin (HLA-B*15:02) dan abacavir (HLA-B*57:01)?",
    options: [
      "Enzim sitokrom P450 Fase I di hepatosit",
      "Transporter efluks ATP-binding cassette pada sawar darah-otak",
      "Molekul sistem imun MHC Kelas I yang berperan dalam presentasi antigen dan penanda hipersensitivitas obat",
      "Gen supresor tumor yang memperbaiki kerusakan DNA untai ganda"
    ],
    correctIndex: 2,
    explanation: "HLA-B mengodekan rantai berat molekul Major Histocompatibility Complex (MHC) Kelas I pada permukaan sel yang mempresentasikan peptida kepada sel T CD8+.",
    misconception: "Kesalahan umum mahasiswa adalah menganggap semua gen farmakogenomik merupakan enzim pemetabolisme obat; HLA-B tidak memetabolisme karbamazepin atau abacavir.",
    ref: { title: "CPIC Guideline for HLA and Carbamazepine/Oxcarbazepine (2017 Update)", url: "https://pubmed.ncbi.nlm.nih.gov/29392710/" }
  },
  {
    id: "q4",
    caseId: "case-8",
    difficulty: "Basic",
    topic: "Farmakologi & MoA",
    question: "Apa mekanisme yang mendasari terjadinya anemia hemolitik akut saat rasburicase diberikan pada pasien dengan defisiensi G6PD?",
    options: [
      "Rasburicase menumpuk karena G6PD gagal memetabolisme protein rekombinan",
      "Pemecahan asam urat oleh rasburicase menghasilkan hidrogen peroksida (H2O2) yang tidak dapat dinetralkan akibat kurangnya NADPH dan glutation tereduksi",
      "Rasburicase berikatan dengan hemoglobin membentuk kompleks tidak larut di ginjal",
      "Defisiensi G6PD meningkatkan produksi asam urat endogen secara mendadak"
    ],
    correctIndex: 1,
    explanation: "Reaksi urat oksidase oleh rasburicase menghasilkan alantoin dan H2O2. Eritrosit defisien G6PD tidak memproduksi NADPH yang cukup untuk mempertahankan glutation tereduksi (GSH) guna mendetoksifikasi H2O2.",
    misconception: "G6PD bukan enzim pemetabolisme rasburicase (rasburicase adalah protein yang didegradasi lewat hidrolisis peptida). Masalahnya adalah kerentanan eritrosit terhadap stres oksidatif.",
    ref: { title: "Expanded CPIC Guideline for Medication Use in Context of G6PD Genotype (2022)", url: "https://pubmed.ncbi.nlm.nih.gov/36049896/" }
  },
  {
    id: "q5",
    caseId: "case-9",
    difficulty: "Basic",
    topic: "Fungsi Gen",
    question: "Protein OATP1B1 yang dikodekan oleh gen SLCO1B1 berperan utama dalam proses farmakokinetik apa terhadap simvastatin asam?",
    options: [
      "Ambilan aktif (hepatic uptake) simvastatin asam dari darah portal ke dalam hepatosit",
      "Konjugasi glukuronida bilirubin dan SN-38 di mikrosom hepar",
      "Aktivasi prodrug opioid menjadi morfin di sistem saraf pusat",
      "Penghambatan langsung enzim HMG-CoA reduktase di otot rangka"
    ],
    correctIndex: 0,
    explanation: "SLCO1B1 mengodekan transporter influks OATP1B1 pada membran basolateral hepatosit yang membawa statin asam ke dalam sel hati untuk bekerja pada HMG-CoA reduktase dan dibersihkan.",
    misconception: "OATP1B1 bukan enzim konjugasi (itu UGT1A1) dan bukan target efek penurun kolesterol (targetnya adalah HMG-CoA reduktase).",
    ref: { title: "CPIC Guideline for SLCO1B1, ABCG2, CYP2C9 and Statin SAMS (2022)", url: "https://pubmed.ncbi.nlm.nih.gov/35152405/" }
  },
  {
    id: "q6",
    caseId: "case-10",
    difficulty: "Basic",
    topic: "Farmakologi & MoA",
    question: "Bagaimana mekanisme kerja ivacaftor pada pasien fibrosis kistik yang memiliki mutasi gating CFTR G551D?",
    options: [
      "Mengoreksi pelipatan protein yang terperangkap di retikulum endoplasma",
      "Bertindak sebagai potensiator yang meningkatkan probabilitas pembukaan gerbang kanal klorida CFTR di membran sel",
      "Menghambat enzim xantin oksidase untuk mengurangi viskositas mukus",
      "Menyisipkan salinan gen CFTR baru ke inti sel epitel"
    ],
    correctIndex: 1,
    explanation: "Pada varian Kelas III seperti G551D, protein CFTR sudah berada di membran apikal tetapi gerbangnya gagal terbuka. Ivacaftor adalah potensiator yang membuka gerbang kanal tersebut.",
    misconception: "Korektor pelipatan protein (untuk mutasi Kelas II seperti F508del) adalah tezacaftor atau elexacaftor, bukan monoterapi ivacaftor, dan ivacaftor bukan terapi gen.",
    ref: { title: "CPIC Guidelines for Ivacaftor Therapy in Context of CFTR Genotype", url: "https://pubmed.ncbi.nlm.nih.gov/24598717/" }
  },
  {
    id: "q7",
    caseId: "case-5",
    difficulty: "Basic",
    topic: "Metabolisme Obat",
    question: "Mengapa defisiensi enzim DPYD (dihydropyrimidine dehydrogenase) menyebabkan toksisitas 5-fluorouracil (5-FU) yang sangat berat?",
    options: [
      "DPYD bertanggung jawab mengaktifkan 5-FU menjadi metabolit FdUMP",
      "DPYD menginaktivasi >80% dosis 5-FU di hepar sehingga defisiensinya memicu akumulasi obat sitotoksik dalam darah",
      "DPYD mengangkut 5-FU keluar dari saluran cerna menuju feses",
      "DPYD hanya memetabolisme obat antivirus dan tidak memengaruhi 5-FU"
    ],
    correctIndex: 1,
    explanation: "Enzim DPD merupakan enzim pembatas laju katabolisme reduksi yang mengeliminasi >80% dosis 5-FU. Bila aktivitasnya menurun atau hilang, paparan sistemik meningkat tajam.",
    misconception: "DPYD adalah enzim katabolik inaktivasi, bukan enzim aktivator prodrug. Justru saat DPD defisien, lebih banyak 5-FU tersisa untuk masuk ke jalur anabolik sitotoksik.",
    ref: { title: "CPIC Guideline for DPYD and Fluoropyrimidine Dosing (2017 Update)", url: "https://pubmed.ncbi.nlm.nih.gov/29152729/" }
  },
  {
    id: "q8",
    caseId: "case-7",
    difficulty: "Basic",
    topic: "Genotipe-Fenotipe",
    question: "Apa konsekuensi klinis paling penting bila codeine diberikan kepada pasien dengan fenotipe CYP2D6 Ultrarapid Metabolizer?",
    options: [
      "Codeine tidak memberikan efek analgesik sama sekali",
      "Konversi berlebih menjadi morfin meningkatkan risiko sedasi berat dan depresi pernapasan yang mengancam nyawa",
      "Terjadi hiperurisemia akibat akumulasi codeine di ginjal",
      "Risiko trombosis stent meningkat dalam 24 jam"
    ],
    correctIndex: 1,
    explanation: "Duplikasi alel fungsional CYP2D6 mempercepat O-demetilasi codeine menjadi morfin aktif, menyebabkan konsentrasi morfin plasma melonjak dan memicu depresi napas fatal.",
    misconception: "Kegagalan analgesik terjadi pada CYP2D6 Poor Metabolizer (*4/*4), sedangkan Ultrarapid Metabolizer mengalami masalah sebaliknya yakni toksisitas morfin berlebih.",
    ref: { title: "CPIC Guideline for CYP2D6, OPRM1, COMT and Select Opioid Therapy (2021)", url: "https://pubmed.ncbi.nlm.nih.gov/33387367/" }
  },

  // Intermediate (8 questions)
  {
    id: "q9",
    caseId: "case-4",
    difficulty: "Intermediate",
    topic: "Fungsi Gen",
    question: "Mengapa TPMT dan NUDT15 harus diperlakukan sebagai dua gen terpisah meskipun keduanya terkait toksisitas 6-mercaptopurine dan azathioprine?",
    options: [
      "TPMT bekerja pada jantung, sedangkan NUDT15 hanya bekerja di ginjal",
      "TPMT menginaktivasi tiopurin melalui S-metilasi di jalur hulu, sedangkan NUDT15 menghidrolisis metabolit aktif 6-TGTP di jalur hilir",
      "TPMT hanya relevan untuk azathioprine, sedangkan NUDT15 hanya untuk 5-FU",
      "NUDT15 adalah reseptor imun MHC Kelas I seperti HLA-B"
    ],
    correctIndex: 1,
    explanation: "TPMT mengkatalisis S-metilasi tiopurin sehingga mengurangi pembentukan 6-TGN, sedangkan NUDT15 mendefosforilasi nukleotida aktif 6-TGTP/TdGTP menjadi monofosfat inaktif sebelum berinkorporasi ke DNA.",
    misconception: "Keduanya sama-sama enzim detoksifikasi tiopurin (bukan molekul MHC) dan relevan untuk baik 6-MP maupun azathioprine, tetapi mekanisme biokimia dan tempat kerjanya di jalur metabolik berbeda.",
    ref: { title: "CPIC Guideline for Thiopurine Dosing Based on TPMT and NUDT15 (2018 Update)", url: "https://pubmed.ncbi.nlm.nih.gov/30447069/" }
  },
  {
    id: "q10",
    caseId: "case-1",
    difficulty: "Intermediate",
    topic: "Interpretasi Farmakogenomik",
    question: "Seorang pasien pasca-PCI memiliki genotipe CYP2C19 *1/*1 (Normal Metabolizer), namun menerima clopidogrel bersamaan dengan omeprazole 40 mg/hari. Fenomena apa yang berpotensi terjadi?",
    options: [
      "Fenokonversi: inhibisi CYP2C19 oleh omeprazole menurunkan bioaktivasi clopidogrel menyerupai metabolizer rendah",
      "Induksi genetik permanen mengubah *1/*1 menjadi *17/*17",
      "Peningkatan aktivasi clopidogrel menjadi metabolit aktif hingga dua kali lipat",
      "Pembentukan kompleks HLA-B*57:01 dengan omeprazole"
    ],
    correctIndex: 0,
    explanation: "Fenokonversi (phenoconversion) terjadi ketika inhibitor enzim (seperti omeprazole/esomeprazole terhadap CYP2C19) membuat individu dengan genotipe normal berperilaku fenotipik seperti Intermediate/Poor Metabolizer.",
    misconception: "Obat tidak mengubah urutan DNA atau genotipe pasien (*1/*1 tetap *1/*1), tetapi mengubah fenotipe enzimatik fungsionalnya secara sementara.",
    ref: { title: "CPIC Guideline for CYP2C19 and Clopidogrel (2022 Update)", url: "https://pubmed.ncbi.nlm.nih.gov/35034351/" }
  },
  {
    id: "q11",
    caseId: "case-6",
    difficulty: "Intermediate",
    topic: "Pemantauan Klinis",
    question: "Pada pasien transplantasi ginjal dengan genotipe CYP3A5 *1/*1 (Extensive Metabolizer), bagaimana interpretasi CPIC terhadap dosis awal tacrolimus?",
    options: [
      "Kurangi dosis awal sebesar 50% karena risiko akumulasi nefrotoksisitas",
      "Gunakan dosis awal lebih tinggi (1,5–2x dosis standar, tidak melebihi 0,3 mg/kg/hari) disertai TDM darah utuh ketat",
      "Hentikan tacrolimus dan hentikan seluruh pemantauan kadar trough",
      "Berikan dosis standar dan ulangi genotipe setiap minggu"
    ],
    correctIndex: 1,
    explanation: "Berbeda dengan gen CYP lain, CYP3A5 *3/*3 adalah non-expresser yang memakai dosis standar label, sedangkan ekspreser fungsional (*1/*1 atau *1/*3) memiliki klirens cepat sehingga membutuhkan dosis awal lebih tinggi + TDM.",
    misconception: "Menganggap '*1/*1' selalu berarti dosis standar adalah jebakan klasik pada tacrolimus; karena mayoritas populasi uji awal berkulit putih adalah *3/*3, dosis standar label sebenarnya mencerminkan kebutuhan non-expresser.",
    ref: { title: "CPIC Guidelines for CYP3A5 Genotype and Tacrolimus Dosing", url: "https://pubmed.ncbi.nlm.nih.gov/25801146/" }
  },
  {
    id: "q12",
    caseId: "case-2",
    difficulty: "Intermediate",
    topic: "Interpretasi Farmakogenomik",
    question: "Pernyataan mana yang PALING tepat mengenai hasil skrining HLA-B*58:01 NEGATIF sebelum pemberian allopurinol?",
    options: [
      "Pasien dijamin 100% bebas dari segala jenis ruam kulit maupun SCAR",
      "Hasil negatif menurunkan risiko SCAR spesifik HLA-B*58:01 secara bermakna, namun tidak menghilangkan seluruh risiko sehingga titrasi dosis dan pemantauan tetap diperlukan",
      "Pasien tidak lagi memerlukan penyesuaian dosis allopurinol pada gangguan ginjal berat",
      "Hasil negatif berarti pasien merupakan CYP2C9 Ultrarapid Metabolizer"
    ],
    correctIndex: 1,
    explanation: "Negatif HLA-B*58:01 sangat menurunkan probabilitas SCAR terkait alel tersebut, tetapi reaksi hipersensitivitas tetap dapat terjadi melalui mekanisme lain dan eGFR tetap menentukan dosis aman oksipurinol.",
    misconception: "Uji genetik negatif tidak pernah menihilkan 100% risiko klinis atau menggantikan pemantauan fungsi ginjal serta edukasi pasien terkait tanda ruam.",
    ref: { title: "CPIC Guidelines for HLA-B and Allopurinol (2015 Update)", url: "https://pubmed.ncbi.nlm.nih.gov/26094938/" }
  },
  {
    id: "q13",
    caseId: "case-9",
    difficulty: "Intermediate",
    topic: "Varian Genetik",
    question: "Varian rs4149056 (c.521T>C, p.Val174Ala) paling dikenal sebagai penanda fungsi menurun pada gen dan obat apakah?",
    options: [
      "SLCO1B1 (alel *5/*15) — meningkatkan paparan sistemik simvastatin asam dan risiko miopati",
      "UGT1A1*28 — meningkatkan akumulasi SN-38 pada terapi irinotecan",
      "VKORC1 -1639G>A — meningkatkan sensitivitas terhadap warfarin",
      "DPYD*2A — memicu toksisitas 5-fluorouracil"
    ],
    correctIndex: 0,
    explanation: "rs4149056 adalah varian missense c.521T>C pada SLCO1B1 yang menurunkan aktivitas transporter OATP1B1 dan meningkatkan paparan plasma simvastatin asam.",
    misconception: "UGT1A1*28 adalah pengulangan promoter TA (rs3064744), VKORC1 -1639G>A adalah rs9923231, dan DPYD*2A adalah varian splicing rs3918290.",
    ref: { title: "CPIC Guideline for SLCO1B1, ABCG2, CYP2C9 and Statin SAMS (2022)", url: "https://pubmed.ncbi.nlm.nih.gov/35152405/" }
  },
  {
    id: "q14",
    caseId: "case-10",
    difficulty: "Intermediate",
    topic: "Genotipe-Fenotipe",
    question: "Mengapa monoterapi ivacaftor tidak direkomendasikan pada pasien fibrosis kistik dengan genotipe F508del homozigot tanpa varian gating?",
    options: [
      "Karena ivacaftor hanya bekerja di pankreas dan tidak masuk ke paru",
      "Karena F508del meningkatkan aktivitas CYP3A4 hingga menghancurkan ivacaftor di usus",
      "Karena F508del menyebabkan protein CFTR salah lipat dan terdegradasi sebelum mencapai membran sel sehingga tidak ada cukup kanal untuk dipotensiasi",
      "Karena F508del menyebabkan kelebihan aliran ion klorida"
    ],
    correctIndex: 2,
    explanation: "F508del adalah mutasi Kelas II (defek pelipatan dan trafficking) sehingga sebagian besar protein CFTR terdegradasi di retikulum endoplasma. Diperlukan kombinasi korektor + potensiator.",
    misconception: "Ivacaftor tetap diserap baik bila diminum dengan makanan berlemak; masalahnya ada pada absennya kanal target CFTR di permukaan membran epitel.",
    ref: { title: "CPIC Guidelines for Ivacaftor Therapy in Context of CFTR Genotype", url: "https://pubmed.ncbi.nlm.nih.gov/24598717/" }
  },
  {
    id: "q15",
    caseId: null,
    difficulty: "Intermediate",
    topic: "Varian Genetik",
    question: "Pasien kanker kolorektal akan mendapat regimen berbasis irinotecan. Pedoman farmakogenomik resmi mana yang menjadi rujukan utama penyesuaian dosis awal UGT1A1*28/*28?",
    options: [
      "Pedoman CPIC khusus untuk kombinasi BRCA1 dan Irinotecan",
      "Pedoman CPIC khusus untuk HLA-B*57:01 dan Irinotecan",
      "Tidak ada pedoman atau label regulatori mana pun mengenai UGT1A1 dan irinotecan",
      "Pedoman DPWG (Dutch Pharmacogenetics Working Group) dan label FDA Camptosar (bukan pedoman CPIC saat ini)"
    ],
    correctIndex: 3,
    explanation: "DPWG menerbitkan pedoman klinis resmi UGT1A1–Irinotecan (menganjurkan mulai pada 70% dosis standar untuk Poor Metabolizer seperti *28/*28 atau *6/*6), dan label FDA juga mencantumkan peringatan UGT1A1*28.",
    misconception: "CPIC saat ini menerbitkan pedoman UGT1A1 untuk atazanavir (bukan irinotecan). Membedakan cakupan masing-masing konsorsium mencegah kesalahan rujukan klinis.",
    ref: { title: "DPWG Guideline for UGT1A1 and Irinotecan (2023)", url: "https://pubmed.ncbi.nlm.nih.gov/36443464/" }
  },
  {
    id: "q16",
    caseId: null,
    difficulty: "Intermediate",
    topic: "Pemantauan Klinis",
    question: "Pada pasien kanker payudara ER-positif yang mengonsumsi tamoxifen, mengapa pemberian bersamaan antidepresan paroxetine atau fluoxetine harus dihindari bila memungkinkan?",
    options: [
      "Paroxetine menghambat enzim VKORC1 sehingga memicu perdarahan",
      "Paroxetine dan fluoxetine adalah inhibitor kuat CYP2D6 yang menghambat bioaktivasi tamoxifen menjadi endoxifen",
      "Fluoxetine menginduksi transporter SLCO1B1 secara berlebihan",
      "Keduanya menyebabkan defisiensi G6PD akut"
    ],
    correctIndex: 1,
    explanation: "Paroxetine dan fluoxetine adalah inhibitor kuat CYP2D6 yang menurunkan konsentrasi metabolit aktif endoxifen (fenokonversi menuju Poor Metabolizer).",
    misconception: "Semua SSRI tidak sama dalam menghambat CYP2D6; venlafaxine atau escitalopram/citalopram memiliki inhibisi CYP2D6 jauh lebih lemah dibanding paroxetine/fluoxetine.",
    ref: { title: "CPIC Guideline for CYP2D6 and Tamoxifen Therapy (2018)", url: "https://pubmed.ncbi.nlm.nih.gov/29385237/" }
  },

  // Advanced (8 questions)
  {
    id: "q17",
    caseId: "case-4",
    difficulty: "Advanced",
    topic: "Interpretasi Farmakogenomik",
    question: "Bagaimana perbedaan rekomendasi CPIC untuk pasien TPMT Poor Metabolizer antara kondisi malignan (ALL menggunakan 6-MP) dan kondisi non-malignan (IBD menggunakan azathioprine)?",
    options: [
      "Pada ALL maupun IBD sama-sama diberikan dosis 100% tanpa modifikasi",
      "Pada ALL tetap digunakan tiopurin dengan reduksi dosis drastis (~10% dosis, 3x/minggu), sedangkan pada IBD direkomendasikan beralih ke agen imunosupresan non-tiopurin",
      "Pada IBD dosis tiopurin dinaikkan dua kali lipat untuk menekan inflamasi mukosa",
      "Hanya NUDT15 yang memengaruhi IBD, sedangkan TPMT hanya memengaruhi ALL"
    ],
    correctIndex: 1,
    explanation: "Pada ALL, tiopurin adalah komponen kuratif esensial sehingga digunakan dosis ultra-rendah dengan pemantauan sangat ketat. Pada kondisi non-malignan seperti IBD, tersedia alternatif non-tiopurin yang efektif sehingga tiopurin dihindari.",
    misconception: "Menyamakan algoritma dosis antara indikasi onkologi kuratif dan penyakit autoimun kronis mengabaikan rasio manfaat-risiko serta ketersediaan terapi alternatif.",
    ref: { title: "CPIC Guideline for Thiopurine Dosing Based on TPMT and NUDT15 (2018 Update)", url: "https://pubmed.ncbi.nlm.nih.gov/30447069/" }
  },
  {
    id: "q18",
    caseId: null,
    difficulty: "Advanced",
    topic: "Metabolisme Obat",
    question: "Mengapa polimorfisme VKORC1 -1639G>A dan CYP2C9*3 memengaruhi dosis warfarin melalui mekanisme yang berbeda?",
    options: [
      "Keduanya merupakan enzim fase II di ginjal",
      "VKORC1 mempercepat eliminasi R-warfarin, sedangkan CYP2C9 memblokir absorpsi vitamin K",
      "VKORC1 -1639G>A menurunkan ekspresi target enzim (farmakodinamik), sedangkan CYP2C9*3 menurunkan klirens metabolik S-warfarin (farmakokinetik)",
      "CYP2C9*3 meningkatkan ekspresi VKORC1 untuk melawan efek warfarin"
    ],
    correctIndex: 2,
    explanation: "Varian promoter VKORC1 -1639G>A (rs9923231) mengurangi jumlah protein target VKORC1 sehingga kadar warfarin lebih kecil sudah cukup menghambat regenerasi vitamin K. Sebaliknya, CYP2C9*3 (rs1057910) menurunkan klirens S-warfarin yang jauh lebih poten.",
    misconception: "Membedakan kontribusi farmakodinamik (target sensitivitas) dan farmakokinetik (klirens obat) penting untuk memahami mengapa pembawa kombinasi AA + *3/*3 sangat sensitif.",
    ref: { title: "CPIC Guideline for Pharmacogenetics-Guided Warfarin Dosing: 2017 Update", url: "https://pubmed.ncbi.nlm.nih.gov/28198005/" }
  },
  {
    id: "q19",
    caseId: "case-5",
    difficulty: "Advanced",
    topic: "Pemantauan Klinis",
    question: "Seorang pasien kanker memiliki genotipe DPYD Activity Score 1,0 (Intermediate) dan memulai 5-FU dengan pengurangan dosis 50%. Mengapa pemantauan klinis siklus pertama tetap krusial?",
    options: [
      "Karena skor aktivitas 1,0 pasti berubah menjadi 2,0 setelah siklus pertama",
      "Karena aktivitas DPD in vivo tetap bervariasi dan toleransi siklus pertama memandu apakah dosis dapat dititrasi naik atau perlu diturunkan lagi",
      "Karena 5-FU berubah menjadi karbamazepin di hati",
      "Karena pengurangan dosis 50% selalu menghilangkan kebutuhan hitung darah lengkap"
    ],
    correctIndex: 1,
    explanation: "CPIC menekankan bahwa pengurangan dosis awal 50% pada AS 1,0 harus diikuti oleh titrasi berbasis toleransi klinis (ANC, mukositis, diare) atau pemantauan paparan karena risiko under-dosing atau toksisitas residual tetap ada.",
    misconception: "Penyesuaian dosis farmakogenomik awal bukanlah 'atur sekali lalu lupakan' — evaluasi klinis dan laboratorium berkala tetap esensial dalam kemoterapi.",
    ref: { title: "CPIC Guideline for DPYD and Fluoropyrimidine Dosing (2017 Update)", url: "https://pubmed.ncbi.nlm.nih.gov/29152729/" }
  },
  {
    id: "q20",
    caseId: "case-8",
    difficulty: "Advanced",
    topic: "Pemantauan Klinis",
    question: "Terkait penanganan sampel laboratorium dan komplikasi pada pasien yang menerima rasburicase, pernyataan manakah yang BENAR?",
    options: [
      "Metilen biru merupakan terapi lini pertama yang aman pada hemolisis terkait defisiensi G6PD",
      "Rasburicase menginduksi enzim UGT1A1 sehingga menurunkan bilirubin",
      "Aktivitas G6PD hanya memengaruhi pasien perempuan dan tidak pernah terjadi pada laki-laki",
      "Sampel darah asam urat harus didinginkan di es setelah pengambilan karena rasburicase tetap mendegradasi asam urat ex vivo pada suhu ruang"
    ],
    correctIndex: 3,
    explanation: "Rasburicase tetap aktif secara enzimatik dalam tabung darah pada suhu ruang dan menyebabkan hasil asam urat rendah palsu jika sampel tidak segera ditempatkan di es dan dianalisis cepat. Selain itu, gen G6PD terletak di kromosom X sehingga laki-laki hemizigot sangat rentan.",
    misconception: "Metilen biru tidak efektif dan memperburuk hemolisis pada defisiensi G6PD; dan karena X-linked (Xq28), laki-laki hemizigot langsung mengekspresikan defisiensi secara penuh.",
    ref: { title: "Expanded CPIC Guideline for Medication Use in Context of G6PD Genotype (2022)", url: "https://pubmed.ncbi.nlm.nih.gov/36049896/" }
  },
  {
    id: "q21",
    caseId: null,
    difficulty: "Advanced",
    topic: "Metabolisme Obat",
    question: "Pada terapi HIV-1 dengan efavirenz, mengapa individu dengan CYP2B6 *6/*6 atau *6/*18 berisiko lebih tinggi mengalami efek samping sistem saraf pusat dan penghentian terapi?",
    options: [
      "Penurunan aktivitas CYP2B6 menghambat 8-hidroksilasi efavirenz sehingga kadar plasma dan penetrasi SSP meningkat tajam pada dosis standar 600 mg/hari",
      "CYP2B6 *6 mengaktifkan efavirenz menjadi metabolit neurotoksik baru",
      "CYP2B6 *6 memicu reaksi HLA-B*57:01 terhadap efavirenz",
      "Efavirenz diekskresikan utuh 95% melalui ginjal"
    ],
    correctIndex: 0,
    explanation: "CYP2B6 adalah enzim utama klirens efavirenz melalui 8-hidroksilasi. Alel *6 dan *18 menurunkan klirens secara drastis sehingga paparan plasma melampaui batas tolerabilitas SSP pada dosis 600 mg/hari.",
    misconception: "Efavirenz bukan prodrug; efek samping SSP disebabkan oleh akumulasi obat induk efavirenz akibat penurunan eliminasi, sehingga CPIC mempertimbangkan penurunan dosis menjadi 400 atau 200 mg/hari.",
    ref: { title: "CPIC Guideline for CYP2B6 and Efavirenz Therapy (2019)", url: "https://pubmed.ncbi.nlm.nih.gov/31006110/" }
  },
  {
    id: "q22",
    caseId: null,
    difficulty: "Advanced",
    topic: "Interpretasi Farmakogenomik",
    question: "Pada pasien GERD yang menerima omeprazole jangka panjang (>12 minggu) dan telah mencapai kontrol gejala optimal, bagaimana rekomendasi CPIC bila pasien memiliki genotipe CYP2C19 Poor Metabolizer (*2/*2)?",
    options: [
      "Gandakan dosis omeprazole menjadi empat kali lipat setiap hari",
      "Hentikan semua PPI dan ganti dengan clopidogrel",
      "Pertimbangkan pengurangan dosis harian sebesar 50% selama pemeliharaan karena paparan PPI meningkat lebih tinggi",
      "Pasien CYP2C19 *2/*2 tidak dapat mengabsorpsi omeprazole di usus"
    ],
    correctIndex: 2,
    explanation: "CYP2C19 Poor Metabolizer memiliki klirens omeprazole yang lambat dan supresi asam sangat kuat; bila terapi kronis tetap diperlukan setelah remisi gejala, CPIC menyarankan mempertimbangkan penurunan dosis 50% untuk meminimalkan paparan jangka panjang berlebih.",
    misconception: "Berbeda dengan clopidogrel (prodrug yang gagal pada *2/*2), omeprazole adalah obat aktif yang diinaktivasi oleh CYP2C19 sehingga *2/*2 justru menghasilkan kadar plasma lebih tinggi, bukan lebih rendah.",
    ref: { title: "CPIC Guideline for CYP2C19 and Proton Pump Inhibitor Dosing (2020/2021)", url: "https://pubmed.ncbi.nlm.nih.gov/32770672/" }
  },
  {
    id: "q23",
    caseId: null,
    difficulty: "Advanced",
    topic: "Farmakologi & MoA",
    question: "Bagaimana peran genetik BRCA1/BRCA2 dan terapi olaparib berbeda dari mekanisme farmakogenomik enzim metabolisme seperti CYP2D6?",
    options: [
      "BRCA1/2 memetabolisme olaparib melalui oksidasi fase I di hepatosit",
      "Olaparib hanya efektif apabila pasien memiliki BRCA1/2 wild-type yang utuh",
      "BRCA1/2 adalah transporter obat pada membran basolateral ginjal",
      "BRCA1/2 adalah gen perbaikan DNA HRR tempat mutasi patogeniknya menciptakan kerentanan synthetic lethality terhadap inhibisi PARP, bukan enzim yang memetabolisme olaparib"
    ],
    correctIndex: 3,
    explanation: "Mutasi patogenik BRCA1/2 menonaktifkan perbaikan DNA rekombinasi homolog (HRR) pada sel tumor sehingga inhibisi PARP oleh olaparib memicu kematian sel selektif (synthetic lethality). Olaparib sendiri dimetabolisme oleh CYP3A4.",
    misconception: "Tidak semua penanda farmakogenomik mengendalikan metabolisme atau transpor; dalam onkologi presisi, varian target/jalur sel tumor menentukan sensitivitas farmakodinamik terhadap terapi target.",
    ref: { title: "OlympiAD Trial — Olaparib in Germline BRCA-Mutated Breast Cancer (NEJM 2017)", url: "https://pubmed.ncbi.nlm.nih.gov/28578601/" }
  },
  {
    id: "q24",
    caseId: null,
    difficulty: "Advanced",
    topic: "Interpretasi Farmakogenomik",
    question: "Saat menggunakan basis data seperti Open Targets untuk meninjau asosiasi gen dengan penyakit, bagaimana seharusnya skor asosiasi (association score 0–1) diinterpretasikan?",
    options: [
      "Skor 0,80 berarti 80% pasien dengan varian gen tersebut pasti mengalami penyakit",
      "Skor mencerminkan kekuatan bukti terintegrasi yang mengaitkan gen/target dengan penyakit di literatur/data genetik, BUKAN probabilitas pasien menderita penyakit atau probabilitas keberhasilan obat",
      "Skor asosiasi merupakan persentase efektivitas dosis obat CPIC",
      "Skor asosiasi dapat langsung menggantikan pedoman dosis klinis tanpa referensi lain"
    ],
    correctIndex: 1,
    explanation: "Association score di Open Targets adalah metrik peringkat kekuatan bukti biologis/genetik/klinis antara target dan penyakit, bukan probabilitas risiko klinis individu maupun persentase respons terapi.",
    misconception: "Menganggap association score bioinformatika sebagai probabilitas klinis pasien merupakan kesalahan interpretasi data yang sering terjadi pada penelitian translasi.",
    ref: { title: "Open Targets Platform Documentation", url: "https://platform-docs.opentargets.org/" }
  }
];

let quizState = {
  difficultyFilter: "ALL",
  questions: [...QUIZ_QUESTIONS],
  currentIndex: 0,
  selectedOption: null,
  submitted: false,
  answers: {}, // { qId: { selectedIndex, isCorrect } }
  finished: false,
  reviewIncorrectOnly: false
};

function loadQuizProgress() {
  try {
    const raw = localStorage.getItem(QUIZ_STORAGE_KEY);
    if (!raw) return { attempts: 0, latestScore: null, latestTotal: null, latestPct: null, bestPct: null, lastIncorrectIds: [], updatedAt: null };
    return JSON.parse(raw);
  } catch (e) {
    return { attempts: 0, latestScore: null, latestTotal: null, latestPct: null, bestPct: null, lastIncorrectIds: [], updatedAt: null };
  }
}

function saveQuizProgress(score, total, incorrectIds) {
  try {
    const prev = loadQuizProgress();
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    const next = {
      attempts: (prev.attempts || 0) + 1,
      latestScore: score,
      latestTotal: total,
      latestPct: pct,
      bestPct: prev.bestPct !== null ? Math.max(prev.bestPct, pct) : pct,
      lastIncorrectIds: incorrectIds,
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(next));
    renderQuizProgressBanner();
  } catch (e) {
    console.warn('Quiz progress save failed:', e);
  }
}

function clearQuizProgress() {
  try {
    localStorage.removeItem(QUIZ_STORAGE_KEY);
    renderQuizProgressBanner();
    showToast(typeof t === 'function' ? t('quiz.noHistory') : 'Quiz progress cleared.', "info");
  } catch (e) {}
}

function initLearningSection() {
  renderClinicalCases();
  renderQuizProgressBanner();
  renderQuizQuestion();
}

function renderClinicalCases() {
  const container = document.getElementById('clinical-cases-grid');
  if (!container) return;
  const tr = (k, p) => (typeof t === 'function' ? t(k, p) : k);

  container.innerHTML = CLINICAL_CASES.map(rawCase => {
    const c = window.GenePharmI18n ? window.GenePharmI18n.localizeClinicalCase(rawCase) : rawCase;
    const discId = `case-disc-${escapeHtml(c.id)}`;
    return `
    <article class="sci-card gp-card-lift p-5 flex flex-col justify-between gap-3.5">
      <div>
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span class="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold bg-[#E8F6F5] text-[#1D5E5A] border border-[#B9E2DF]">
            ${escapeHtml(tr('cases.caseNum', { num: c.number, area: c.area }))}
          </span>
          <span class="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-semibold bg-[#FEF7E6] text-[#9A5B06] border border-[#F3D58D]">
            ${escapeHtml(tr('cases.badgeFictional'))}
          </span>
        </div>
        <h4 class="font-heading font-bold text-[15px] text-[#20364D] mb-2">${escapeHtml(c.title)}</h4>
        <p class="text-[13px] text-[#33485E] leading-relaxed mb-3"><strong class="text-[#20364D]">${escapeHtml(tr('cases.patient'))}</strong> ${escapeHtml(c.patientProfile)}</p>
        <div class="bg-[#F8FAFC] rounded-xl p-3.5 border border-[#E1ECEB] space-y-1.5 text-xs">
          <div><span class="text-[#5E7387] font-mono font-semibold">${escapeHtml(tr('cases.condition'))}</span> <span class="text-[#20364D]">${escapeHtml(c.condition)}</span></div>
          <div><span class="text-[#5E7387] font-mono font-semibold">${escapeHtml(tr('cases.therapy'))}</span> <span class="text-[#20364D] font-medium">${escapeHtml(c.medication)}</span></div>
          <div><span class="text-[#5E7387] font-mono font-semibold">${escapeHtml(tr('cases.genetics'))}</span> <span class="text-[#318F89] font-mono font-semibold">${escapeHtml(c.geneticResult)}</span></div>
          <div><span class="text-[#5E7387] font-mono font-semibold">${escapeHtml(tr('cases.findings'))}</span> <span class="text-[#33485E]">${escapeHtml(c.clinicalFindings)}</span></div>
        </div>
        <div class="mt-3 text-[13px] text-[#33485E] leading-relaxed">
          <strong class="text-[#9A5B06]">${escapeHtml(tr('cases.problem'))}</strong> ${escapeHtml(c.pgxProblem)}
        </div>
        <div class="mt-3">
          <div class="text-xs font-semibold text-[#20364D] mb-1.5">${escapeHtml(tr('cases.questions'))}</div>
          <ul class="list-disc list-inside text-xs text-[#5E7387] space-y-1">
            ${c.reasoningQuestions.map(rq => `<li>${escapeHtml(rq)}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="pt-3.5 border-t border-[#EDF2F7] space-y-3">
        <div class="bg-[#F8FAFC] rounded-xl border border-[#E1ECEB] p-3.5">
          <button type="button" onclick="toggleCaseDiscussion('${discId}', this)" aria-expanded="false" aria-controls="${discId}" class="w-full cursor-pointer text-xs font-semibold text-[#318F89] flex items-center justify-between gap-2 select-none text-left">
            <span>${escapeHtml(tr('cases.viewDiscussion'))}</span>
            <span class="inline-flex items-center gap-1.5 text-[10.5px] font-mono text-[#5E7387] shrink-0">
              <span data-case-toggle-label>${escapeHtml(tr('cases.clickOpen'))}</span>
              <svg class="gp-chevron w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M19 9l-7 7-7-7"/></svg>
            </span>
          </button>
          <div id="${discId}" class="gp-accordion-body is-collapsed">
            <div class="gp-accordion-inner">
              <p class="mt-2.5 text-[13px] text-[#33485E] leading-[1.68]">${escapeHtml(c.discussion)}</p>
              <div class="mt-2.5">
                <a href="${sanitizeUrl(c.reference.url)}" target="_blank" rel="noopener noreferrer" class="text-[11.5px] font-mono text-[#20364D] hover:text-[#318F89] hover:underline">
                  ${escapeHtml(tr('cases.ref'))} ${escapeHtml(c.reference.title)} (PMID: ${escapeHtml(c.reference.pmid)}) &nearr;
                </a>
              </div>
            </div>
          </div>
        </div>

        <div class="flex flex-wrap gap-2">
          <button type="button" onclick="openDiseaseFromLearning('${escapeHtml(c.diseaseId)}')" class="px-3.5 py-2 rounded-full bg-white hover:bg-[#F8FAFC] border border-[#E1ECEB] text-xs font-semibold text-[#20364D] transition">
            ${escapeHtml(tr('cases.openDb'))}
          </button>
          <button type="button" onclick="openSimulatorForDisease('${escapeHtml(c.diseaseId)}')" class="px-3.5 py-2 rounded-full bg-[#E8F6F5] hover:bg-[#D5EFEA] border border-[#B9E2DF] text-xs font-semibold text-[#1D5E5A] transition">
            ${escapeHtml(tr('cases.openSim'))}
          </button>
        </div>
      </div>
    </article>
  `;
  }).join('');
}

function toggleCaseDiscussion(panelId, btn) {
  const panel = document.getElementById(panelId);
  if (!panel || !btn) return;
  const isNowCollapsed = panel.classList.toggle('is-collapsed');
  const isOpen = !isNowCollapsed;
  btn.setAttribute('aria-expanded', String(isOpen));
  const chevron = btn.querySelector('.gp-chevron');
  if (chevron) chevron.classList.toggle('is-rotated', isOpen);
  const labelEl = btn.querySelector('[data-case-toggle-label]');
  if (labelEl) {
    const tr = (k) => (typeof t === 'function' ? t(k) : k);
    labelEl.textContent = isOpen ? tr('cases.close') : tr('cases.clickOpen');
  }
}

function openDiseaseFromLearning(diseaseId) {
  window.location.href = `database.html?id=${encodeURIComponent(diseaseId)}`;
}

function renderQuizProgressBanner() {
  const banner = document.getElementById('quiz-progress-summary');
  if (!banner) return;
  const tr = (k, p) => (typeof t === 'function' ? t(k, p) : k);
  const p = loadQuizProgress();
  if (p.latestScore === null) {
    banner.innerHTML = `<span class="text-[#5E7387]">${escapeHtml(tr('quiz.noHistory'))}</span>`;
    return;
  }
  const incCount = (p.lastIncorrectIds || []).length;
  banner.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2 w-full">
      <div class="flex flex-wrap items-center gap-3 text-xs font-mono">
        <span class="text-[#5E7387]">${escapeHtml(tr('quiz.attempts'))} <strong class="text-[#20364D]">${p.attempts}</strong></span>
        <span class="text-[#20364D]">${escapeHtml(tr('quiz.lastScore'))} <strong>${p.latestScore}/${p.latestTotal} (${p.latestPct}%)</strong></span>
        <span class="text-[#318F89]">${escapeHtml(tr('quiz.bestScore'))} <strong>${p.bestPct}%</strong></span>
      </div>
      <div class="flex items-center gap-2">
        ${incCount > 0 ? `<button type="button" onclick="startIncorrectReviewFromStorage()" class="px-2.5 py-1 rounded-full bg-[#FEF7E6] hover:bg-[#FDECC4] border border-[#F3D58D] text-[11px] text-[#9A5B06] font-semibold transition">${escapeHtml(tr('quiz.reviewLastWrong', { count: incCount }))}</button>` : ''}
        <button type="button" onclick="clearQuizProgress()" class="px-2.5 py-1 rounded-full bg-white hover:bg-[#F8FAFC] border border-[#E1ECEB] text-[11px] text-[#5E7387] hover:text-[#20364D] transition">${escapeHtml(tr('quiz.resetHistory'))}</button>
      </div>
    </div>
  `;
}

function setQuizDifficulty(diff) {
  quizState.difficultyFilter = diff;
  quizState.reviewIncorrectOnly = false;
  quizState.questions = diff === "ALL"
    ? [...QUIZ_QUESTIONS]
    : QUIZ_QUESTIONS.filter(q => q.difficulty === diff);
  quizState.currentIndex = 0;
  quizState.selectedOption = null;
  quizState.submitted = false;
  quizState.answers = {};
  quizState.finished = false;

  document.querySelectorAll('.quiz-diff-btn').forEach(btn => {
    const val = btn.getAttribute('data-diff');
    if (val === diff) {
      btn.className = 'quiz-diff-btn px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#318F89] text-white border border-[#318F89] transition';
    } else {
      btn.className = 'quiz-diff-btn px-3.5 py-1.5 rounded-full text-xs font-medium bg-white text-[#5E7387] border border-[#E1ECEB] hover:border-[#318F89] hover:text-[#20364D] transition';
    }
  });
  renderQuizQuestion();
  const box = document.getElementById('quiz-interactive-box');
  if (box && window.GenePharmUX) window.GenePharmUX.triggerSwapFade(box);
}

function startIncorrectReviewFromStorage() {
  const p = loadQuizProgress();
  const ids = p.lastIncorrectIds || [];
  const filtered = QUIZ_QUESTIONS.filter(q => ids.includes(q.id));
  if (filtered.length === 0) return;
  quizState.reviewIncorrectOnly = true;
  quizState.questions = filtered;
  quizState.currentIndex = 0;
  quizState.selectedOption = null;
  quizState.submitted = false;
  quizState.answers = {};
  quizState.finished = false;
  renderQuizQuestion();
}

function selectQuizOption(idx) {
  if (quizState.submitted || quizState.finished) return;
  quizState.selectedOption = idx;
  renderQuizQuestion();
}

function submitQuizAnswer() {
  if (quizState.submitted || quizState.selectedOption === null) return;
  const q = quizState.questions[quizState.currentIndex];
  if (!q) return;
  const isCorrect = quizState.selectedOption === q.correctIndex;
  quizState.submitted = true;
  quizState.answers[q.id] = {
    selectedIndex: quizState.selectedOption,
    isCorrect
  };
  renderQuizQuestion();
}

function nextQuizQuestion() {
  if (!quizState.submitted) return;
  if (quizState.currentIndex + 1 < quizState.questions.length) {
    quizState.currentIndex += 1;
    quizState.selectedOption = null;
    quizState.submitted = false;
    renderQuizQuestion();
    const box = document.getElementById('quiz-interactive-box');
    if (box && window.GenePharmUX) window.GenePharmUX.triggerSwapFade(box);
  } else {
    quizState.finished = true;
    const total = quizState.questions.length;
    const score = Object.values(quizState.answers).filter(a => a.isCorrect).length;
    const incorrectIds = quizState.questions
      .filter(q => quizState.answers[q.id] && !quizState.answers[q.id].isCorrect)
      .map(q => q.id);
    if (!quizState.reviewIncorrectOnly) {
      saveQuizProgress(score, total, incorrectIds);
    }
    renderQuizQuestion();
  }
}

function restartQuiz(onlyIncorrect = false) {
  if (onlyIncorrect) {
    const incorrectQs = quizState.questions.filter(q => quizState.answers[q.id] && !quizState.answers[q.id].isCorrect);
    if (incorrectQs.length > 0) {
      quizState.reviewIncorrectOnly = true;
      quizState.questions = incorrectQs;
    }
  } else {
    quizState.reviewIncorrectOnly = false;
    quizState.questions = quizState.difficultyFilter === "ALL"
      ? [...QUIZ_QUESTIONS]
      : QUIZ_QUESTIONS.filter(q => q.difficulty === quizState.difficultyFilter);
  }
  quizState.currentIndex = 0;
  quizState.selectedOption = null;
  quizState.submitted = false;
  quizState.answers = {};
  quizState.finished = false;
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const container = document.getElementById('quiz-interactive-box');
  if (!container) return;
  const tr = (k, p) => (typeof t === 'function' ? t(k, p) : k);

  const total = quizState.questions.length;
  if (total === 0) {
    container.innerHTML = `<p class="text-xs text-[#5E7387]">${escapeHtml(tr('quiz.emptyFilter'))}</p>`;
    return;
  }

  if (quizState.finished) {
    const score = Object.values(quizState.answers).filter(a => a.isCorrect).length;
    const pct = Math.round((score / total) * 100);
    const incorrectList = quizState.questions.filter(q => quizState.answers[q.id] && !quizState.answers[q.id].isCorrect);

    container.innerHTML = `
      <div class="space-y-4">
        <div class="p-6 rounded-2xl bg-[#F8FAFC] border border-[#B9E2DF] text-center space-y-2">
          <div class="text-xs font-mono font-semibold uppercase text-[#318F89]">${escapeHtml(tr('quiz.resultHeading'))}</div>
          <div class="text-3xl font-heading font-extrabold text-[#20364D]">${score} / ${total} <span class="text-[#318F89]">(${pct}%)</span></div>
          <p class="text-xs text-[#5E7387] max-w-xl mx-auto">
            ${escapeHtml(pct >= 80 ? tr('quiz.resultHigh') : pct >= 60 ? tr('quiz.resultMid') : tr('quiz.resultLow'))}
          </p>
          <div class="flex flex-wrap justify-center gap-2.5 pt-2">
            <button type="button" onclick="restartQuiz(false)" class="px-5 py-2 rounded-full bg-[#318F89] hover:bg-[#267570] text-white text-xs font-semibold transition">
              ${escapeHtml(tr('quiz.restart'))}
            </button>
            ${incorrectList.length > 0 ? `
              <button type="button" onclick="restartQuiz(true)" class="px-4 py-2 rounded-full bg-[#FEF7E6] hover:bg-[#FDECC4] border border-[#F3D58D] text-[#9A5B06] text-xs font-semibold transition">
                ${escapeHtml(tr('quiz.retryWrong', { count: incorrectList.length }))}
              </button>` : ''}
          </div>
        </div>

        ${incorrectList.length > 0 ? `
          <div class="space-y-2.5">
            <h4 class="font-heading font-bold text-xs uppercase tracking-wider text-[#9A5B06]">${escapeHtml(tr('quiz.wrongListTitle', { count: incorrectList.length }))}</h4>
            ${incorrectList.map(rawQ => {
              const q = window.GenePharmI18n ? window.GenePharmI18n.localizeQuizQuestion(rawQ) : rawQ;
              const ans = quizState.answers[q.id];
              return `
                <div class="p-4 rounded-xl bg-[#FFF9FA] border border-[#F3C0CA] space-y-1.5 text-xs">
                  <div class="flex items-center justify-between text-[10px] font-mono text-[#5E7387]">
                    <span>${escapeHtml(q.difficulty)} · ${escapeHtml(q.topic)}</span>
                  </div>
                  <p class="font-semibold text-[#20364D]">${escapeHtml(q.question)}</p>
                  <div class="text-[#B4233C]">${escapeHtml(tr('quiz.yourAnswer'))} ${escapeHtml(q.options[ans.selectedIndex])}</div>
                  <div class="text-[#1D5E5A] font-semibold">${escapeHtml(tr('quiz.rightAnswer'))} ${escapeHtml(q.options[q.correctIndex])}</div>
                  <p class="text-[#33485E] leading-relaxed">${escapeHtml(q.explanation)}</p>
                  <p class="text-[#9A5B06] leading-relaxed"><strong>${escapeHtml(tr('quiz.keyMisconception'))}</strong> ${escapeHtml(q.misconception)}</p>
                  <a href="${sanitizeUrl(q.ref.url)}" target="_blank" rel="noopener noreferrer" class="inline-block text-[11px] font-mono text-[#20364D] hover:text-[#318F89] hover:underline">${escapeHtml(q.ref.title)} &nearr;</a>
                </div>
              `;
            }).join('')}
          </div>
        ` : `<div class="p-4 rounded-xl bg-[#E8F6F5] border border-[#B9E2DF] text-xs font-semibold text-[#1D5E5A] text-center">${escapeHtml(tr('quiz.perfect'))}</div>`}
      </div>
    `;
    return;
  }

  const rawQ = quizState.questions[quizState.currentIndex];
  const q = window.GenePharmI18n ? window.GenePharmI18n.localizeQuizQuestion(rawQ) : rawQ;
  const progressPct = Math.round(((quizState.currentIndex + (quizState.submitted ? 1 : 0)) / total) * 100);
  const diffColor = q.difficulty === 'Basic'
    ? 'bg-[#E8F6F5] text-[#1D5E5A] border-[#B9E2DF]'
    : q.difficulty === 'Intermediate'
      ? 'bg-[#FEF7E6] text-[#9A5B06] border-[#F3D58D]'
      : 'bg-[#FDF0F2] text-[#B4233C] border-[#F3C0CA]';
  const letters = ['A', 'B', 'C', 'D'];
  const relatedCase = CLINICAL_CASES.find(c => c.id === q.caseId);

  container.innerHTML = `
    <div class="space-y-4">
      <div class="space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-mono font-bold text-[#20364D]">${escapeHtml(tr('quiz.qOfTotal', { cur: quizState.currentIndex + 1, total }))}</span>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold border ${diffColor}">${escapeHtml(q.difficulty)}</span>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#EAF4FA] text-[#5E7387] border border-[#E1ECEB]">${escapeHtml(q.topic)}</span>
          </div>
          ${relatedCase ? `<span class="text-[11px] text-[#5E7387] font-mono">${escapeHtml(tr('quiz.relatedCase', { num: relatedCase.number }))}</span>` : ''}
        </div>
        <div class="w-full h-2 bg-[#EAF4FA] rounded-full overflow-hidden border border-[#E1ECEB]">
          <div class="h-full bg-[#318F89] transition-all duration-300" style="width: ${progressPct}%"></div>
        </div>
      </div>

      <div class="p-5 rounded-xl bg-[#F8FAFC] border border-[#E1ECEB]">
        <h4 class="font-heading font-bold text-[15px] sm:text-base text-[#20364D] leading-relaxed">${escapeHtml(q.question)}</h4>
      </div>

      <div class="space-y-2.5">
        ${q.options.map((opt, idx) => {
          const isSelected = quizState.selectedOption === idx;
          const isCorrectOpt = idx === q.correctIndex;
          let optClass = 'bg-white border-[#E1ECEB] hover:border-[#318F89] hover:bg-[#F8FAFC] text-[#33485E]';
          if (quizState.submitted) {
            if (isCorrectOpt) {
              optClass = 'bg-[#E8F6F5] border-[#318F89] text-[#20364D] font-semibold';
            } else if (isSelected && !isCorrectOpt) {
              optClass = 'bg-[#FDF0F2] border-[#C83349] text-[#B4233C]';
            } else {
              optClass = 'bg-[#F8FAFC] border-[#EDF2F7] text-[#7C8FA3]';
            }
          } else if (isSelected) {
            optClass = 'bg-[#E8F6F5] border-[#318F89] text-[#20364D] ring-2 ring-[#318F89]/20 font-medium';
          }
          return `
            <button type="button" onclick="selectQuizOption(${idx})" ${quizState.submitted ? 'disabled' : ''}
              class="w-full text-left p-4 rounded-xl border text-[13px] sm:text-sm transition flex items-start gap-3 ${optClass}">
              <span class="shrink-0 w-6 h-6 rounded-lg bg-[#F8FAFC] border border-[#E1ECEB] text-[#20364D] flex items-center justify-center font-mono font-bold text-xs">${letters[idx]}</span>
              <span class="leading-relaxed">${escapeHtml(opt)}</span>
            </button>
          `;
        }).join('')}
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div class="flex items-center gap-2">
          ${!quizState.submitted ? `
            <button type="button" onclick="submitQuizAnswer()" ${quizState.selectedOption === null ? 'disabled' : ''}
              class="px-5 py-2.5 rounded-full text-xs font-semibold transition ${quizState.selectedOption === null ? 'bg-[#EAF4FA] text-[#94A3B8] border border-[#E1ECEB] cursor-not-allowed' : 'bg-[#318F89] hover:bg-[#267570] text-white'}">
              ${escapeHtml(tr('quiz.submit'))}
            </button>
          ` : `
            <button type="button" onclick="nextQuizQuestion()"
              class="px-5 py-2.5 rounded-full bg-[#318F89] hover:bg-[#267570] text-white text-xs font-semibold transition">
              ${escapeHtml(quizState.currentIndex + 1 < total ? tr('quiz.next') : tr('quiz.viewScore'))}
            </button>
          `}
        </div>
        <button type="button" onclick="restartQuiz(false)" class="px-3.5 py-2 rounded-full bg-white hover:bg-[#F8FAFC] border border-[#E1ECEB] text-xs font-medium text-[#5E7387] hover:text-[#20364D] transition">
          ${escapeHtml(tr('quiz.restart'))}
        </button>
      </div>

      ${quizState.submitted ? (() => {
        const isCorrect = quizState.selectedOption === q.correctIndex;
        return `
          <div class="p-4 rounded-xl border ${isCorrect ? 'bg-[#F4FBF9] border-[#B9E2DF] border-l-4 border-l-[#318F89]' : 'bg-[#FFF9FA] border-[#F3C0CA] border-l-4 border-l-[#C83349]'} space-y-2 text-xs">
            <div class="flex items-center gap-2 font-heading font-bold text-sm ${isCorrect ? 'text-[#1D5E5A]' : 'text-[#B4233C]'}">
              <span>${escapeHtml(isCorrect ? tr('quiz.correct') : tr('quiz.incorrect'))}</span>
              <span class="text-xs font-mono">(${letters[q.correctIndex]})</span>
            </div>
            <p class="text-[#33485E] leading-relaxed"><strong class="text-[#20364D]">${escapeHtml(tr('quiz.explanation'))}</strong> ${escapeHtml(q.explanation)}</p>
            <p class="text-[#9A5B06] leading-relaxed"><strong>${escapeHtml(tr('quiz.misconception'))}</strong> ${escapeHtml(q.misconception)}</p>
            <div class="pt-1">
              <a href="${sanitizeUrl(q.ref.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 font-mono text-[11px] text-[#20364D] hover:text-[#318F89] hover:underline">
                ${escapeHtml(tr('quiz.refLabel'))} ${escapeHtml(q.ref.title)} &nearr;
              </a>
            </div>
          </div>
        `;
      })() : ''}
    </div>
  `;
}
