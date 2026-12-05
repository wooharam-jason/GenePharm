// ============================================================================
// GenePharm Explorer — Interactive Virtual Patient Simulator
// Educational simulation module (NOT for clinical prescribing).
// Covers multiple pharmacogenomic mechanisms using strictly qualitative
// comparisons and curated scientific guidelines.
// ============================================================================

const SIMULATOR_MODELS = {
  "clopidogrel-resistance": {
    mechanismCategory: "Aktivasi Prodrug (Bioactivation)",
    genes: [
      {
        geneSymbol: "CYP2C19",
        geneRoleNote: "Enzim sitokrom P450 hepatik (bioaktivasi 2-tahap prodrug clopidogrel)",
        flowSteps: ["Genotipe CYP2C19", "Aktivitas Enzim CYP2C19", "Aktivasi Prodrug (Metabolit Tiol)", "Respons Antiplatelet Diharapkan"],
        genotypes: [
          {
            id: "cyp2c19_1_1",
            label: "CYP2C19 *1/*1",
            phenotype: "Normal Metabolizer",
            statusLevel: "normal",
            proteinFunction: "Normal",
            metabolismOrTransport: "Bioaktivasi Normal",
            exposureOrActivation: "Pembentukan metabolit aktif optimal (~15% jalur aktif)",
            therapeuticResponse: "Normal (Penghambatan agregasi trombosit adekuat)",
            adrRisk: "Risiko Dasar (Risiko perdarahan standar kelas antiplatelet)",
            monitoring: "Pantau tanda perdarahan klinis dan kepatuhan terapi antiplatelet pasca-PCI.",
            pharmacistInterpretation: "Dua alel fungsi normal (*1/*1) menghasilkan kapasitas enzim CYP2C19 penuh untuk mengubah clopidogrel menjadi metabolit tiol aktif. Pada konteks ACS/PCI, pedoman CPIC mendukung penggunaan clopidogrel dosis standar.",
            flowStates: [
              { title: "CYP2C19 *1/*1", detail: "Dua alel normal", status: "normal" },
              { title: "Aktivitas Normal", detail: "Kapasitas metabolik penuh", status: "normal" },
              { title: "Aktivasi Normal", detail: "Metabolit tiol R-130964 adekuat", status: "normal" },
              { title: "Respons Optimal", detail: "Inhibisi P2Y12 efektif", status: "normal" }
            ]
          },
          {
            id: "cyp2c19_1_2",
            label: "CYP2C19 *1/*2",
            phenotype: "Intermediate Metabolizer",
            statusLevel: "caution",
            proteinFunction: "Menurun",
            metabolismOrTransport: "Bioaktivasi Menurun",
            exposureOrActivation: "Pembentukan metabolit aktif menurun",
            therapeuticResponse: "Menurun (Reaktivitas platelet residual lebih tinggi)",
            adrRisk: "Risiko Meningkat (Kejadian iskemik / trombosis stent pasca-PCI)",
            monitoring: "Evaluasi alternatif antiplatelet non-CYP2C19 pada ACS/PCI; pantau gejala nyeri dada atau iskemik berulang.",
            pharmacistInterpretation: "Kehadiran satu alel hilangnya fungsi (*2, varian splicing rs4244285) menurunkan aktivitas CYP2C19 sehingga bioaktivasi clopidogrel berkurang. Pada pasien ACS/PCI, CPIC merekomendasikan peralihan ke prasugrel atau ticagrelor bila tidak ada kontraindikasi.",
            flowStates: [
              { title: "CYP2C19 *1/*2", detail: "Satu alel non-fungsional", status: "caution" },
              { title: "Aktivitas Menurun", detail: "Kapasitas enzim berkurang", status: "caution" },
              { title: "Aktivasi Menurun", detail: "Metabolit tiol lebih sedikit", status: "caution" },
              { title: "Risiko Iskemik Naik", detail: "Pertimbangkan Ticagrelor/Prasugrel", status: "caution" }
            ]
          },
          {
            id: "cyp2c19_2_2",
            label: "CYP2C19 *2/*2",
            phenotype: "Poor Metabolizer",
            statusLevel: "alert",
            proteinFunction: "Sangat Menurun / Hampir Nihil",
            metabolismOrTransport: "Bioaktivasi Sangat Menurun",
            exposureOrActivation: "Pembentukan metabolit aktif sangat rendah",
            therapeuticResponse: "Sangat Menurun (Kegagalan inhibisi platelet)",
            adrRisk: "Risiko Tinggi (Trombosis stent & kejadian kardiovaskular mayor)",
            monitoring: "Hindari clopidogrel; gunakan antiplatelet alternatif (prasugrel/ticagrelor) dan pantau risiko perdarahan agen pengganti.",
            pharmacistInterpretation: "Dua alel non-fungsional (*2/*2) melumpuhkan jalur bioaktivasi CYP2C19 sehingga sebagian besar dosis dialihkan ke metabolit asam karboksilat inaktif oleh esterase. Pedoman CPIC memberikan rekomendasi kuat untuk menghindari clopidogrel.",
            flowStates: [
              { title: "CYP2C19 *2/*2", detail: "Dua alel non-fungsional", status: "alert" },
              { title: "Enzim Non-Fungsional", detail: "Tidak ada aktivitas CYP2C19", status: "alert" },
              { title: "Aktivasi Gagal", detail: "Metabolit aktif sangat minimal", status: "alert" },
              { title: "Risiko Tinggi MACE", detail: "Hindari Clopidogrel (Ganti Obat)", status: "alert" }
            ]
          },
          {
            id: "cyp2c19_17_17",
            label: "CYP2C19 *17/*17",
            phenotype: "Ultrarapid Metabolizer",
            statusLevel: "enhanced",
            proteinFunction: "Meningkat",
            metabolismOrTransport: "Bioaktivasi Meningkat",
            exposureOrActivation: "Pembentukan metabolit aktif meningkat",
            therapeuticResponse: "Normal hingga Meningkat (Inhibisi platelet kuat)",
            adrRisk: "Kewaspadaan Meningkat (Potensi risiko perdarahan)",
            monitoring: "Pantau tanda perdarahan mukosa atau gastrointestinal secara berkala.",
            pharmacistInterpretation: "Varian promoter *17 (rs12248560) meningkatkan transkripsi gen CYP2C19 sehingga konversi menjadi metabolit aktif meningkat. Clopidogrel tetap efektif dengan kewaspadaan terhadap gejala perdarahan.",
            flowStates: [
              { title: "CYP2C19 *17/*17", detail: "Dua alel peningkatan fungsi", status: "enhanced" },
              { title: "Ekspresi Enzim Naik", detail: "Transkripsi promoter meningkat", status: "enhanced" },
              { title: "Aktivasi Meningkat", detail: "Metabolit tiol lebih tinggi", status: "enhanced" },
              { title: "Efikasi Kuat", detail: "Waspadai tanda perdarahan", status: "caution" }
            ]
          }
        ]
      }
    ],
    references: ["CPIC Clopidogrel & CYP2C19 2022 Update (PMID: 35034351)"]
  },

  "gout-allopurinol": {
    mechanismCategory: "Hipersensitivitas Obat Termediasi Imun (Immune-Mediated Hypersensitivity)",
    genes: [
      {
        geneSymbol: "HLA-B*58:01",
        geneRoleNote: "Molekul presentasi antigen MHC Kelas I (BUKAN enzim pemetabolisme obat)",
        flowSteps: ["Status HLA-B*58:01", "Presentasi Antigen MHC Kelas I", "Aktivasi Sel T CD8+ oleh Oksipurinol", "Keamanan Terapi Allopurinol"],
        disclaimerNote: "Catatan ilmiah: HLA-B*58:01 bukan enzim metabolisme. Hasil negatif menurunkan risiko SCAR spesifik HLA-B*58:01, tetapi TIDAK menghilangkan seluruh risiko reaksi kulit atau efek samping obat.",
        genotypes: [
          {
            id: "hlab5801_neg",
            label: "HLA-B*58:01 Negatif",
            phenotype: "Non-Karier Alel Risiko HLA-B*58:01",
            statusLevel: "normal",
            proteinFunction: "Normal (Struktur celah MHC tidak mengikat oksipurinol secara spesifik)",
            metabolismOrTransport: "Tidak Berlaku (Allopurinol tetap dimetabolisme oleh xantin oksidase)",
            exposureOrActivation: "Paparan oksipurinol bergantung pada dosis dan fungsi ginjal, bukan HLA-B",
            therapeuticResponse: "Normal (Penurunan asam urat sesuai dosis)",
            adrRisk: "Risiko Dasar Lebih Rendah (TIDAK menghilangkan seluruh risiko SCAR)",
            monitoring: "Mulai dosis rendah dan titrasi bertahap; pantau kadar asam urat, eGFR, serta hentikan segera bila muncul ruam.",
            pharmacistInterpretation: "Pasien tidak membawa alel HLA-B*58:01 sehingga risiko reaksi kulit berat (SCAR) terkait alel ini rendah. Namun, faktor risiko non-genetik seperti gangguan fungsi ginjal dan dosis awal tinggi tetap berkontribusi, sehingga pemantauan gejala ruam kulit tetap wajib dilakukan.",
            flowStates: [
              { title: "HLA-B*58:01 Negatif", detail: "Tidak ada alel risiko *58:01", status: "normal" },
              { title: "MHC Standar", detail: "Tidak memicu ikatan spesifik *58:01", status: "normal" },
              { title: "Toleransi Imun Terjaga", detail: "Risiko SCAR spesifik rendah", status: "normal" },
              { title: "Allopurinol Sesuai Standar", detail: "Titrasi bertahap & pantau ruam", status: "normal" }
            ]
          },
          {
            id: "hlab5801_pos",
            label: "HLA-B*58:01 Positif",
            phenotype: "Karier Alel Risiko HLA-B*58:01 (Heterozigot atau Homozigot)",
            statusLevel: "alert",
            proteinFunction: "Varian Reseptor Imun MHC Kelas I (Bukan Enzim)",
            metabolismOrTransport: "Tidak Berubah (Masalahnya adalah aktivasi imun, bukan metabolisme)",
            exposureOrActivation: "Oksipurinol berinteraksi dengan molekul HLA-B*58:01 memicu sel T sitotoksik",
            therapeuticResponse: "Tidak Direkomendasikan (Risiko toksisitas melebihi manfaat)",
            adrRisk: "Risiko Meningkat Tinggi (SJS, TEN, dan sindrom DRESS)",
            monitoring: "Jangan memulai allopurinol; gunakan penurun asam urat alternatif (mis. febuxostat) dengan pemantauan klinis.",
            pharmacistInterpretation: "HLA-B*58:01 adalah molekul imun MHC Kelas I, bukan enzim pemetabolisme obat. Interaksi metabolit oksipurinol dengan HLA-B*58:01 memicu aktivasi sel T CD8+ yang menyebabkan nekrosis epidermis (SJS/TEN) dan DRESS. Pedoman CPIC melarang penggunaan allopurinol pada pasien ini.",
            flowStates: [
              { title: "HLA-B*58:01 Positif", detail: "Karier minimal 1 alel *58:01", status: "alert" },
              { title: "Pengikatan Oksipurinol-HLA", detail: "Kompleks antigenik pada MHC I", status: "alert" },
              { title: "Aktivasi Sel T CD8+", detail: "Pelepasan sitokin & granulysin", status: "alert" },
              { title: "Risiko Tinggi SCAR", detail: "Kontraindikasi Allopurinol", status: "alert" }
            ]
          }
        ]
      }
    ],
    references: ["CPIC HLA-B & Allopurinol 2015 Update (PMID: 26094938)"]
  },

  "epilepsy-carbamazepine": {
    mechanismCategory: "Hipersensitivitas Obat Termediasi Imun (Immune-Mediated Hypersensitivity)",
    genes: [
      {
        geneSymbol: "HLA-B*15:02",
        geneRoleNote: "Molekul imun MHC Kelas I (bukan enzim pemetabolisme obat maupun gen penyebab epilepsi)",
        flowSteps: ["Status HLA-B*15:02", "Interaksi Kompleks MHC-Obat", "Aktivasi Sel T CD8+ Sitotoksik", "Keamanan Terapi Carbamazepine"],
        disclaimerNote: "Catatan ilmiah: Hasil HLA-B*15:02 negatif tidak menghilangkan kemungkinan reaksi hipersensitivitas lain (mis. terkait HLA-A*31:01).",
        genotypes: [
          {
            id: "hlab1502_neg",
            label: "HLA-B*15:02 Negatif",
            phenotype: "Non-Karier Alel HLA-B*15:02",
            statusLevel: "normal",
            proteinFunction: "Normal (Tidak membawa varian HLA-B*15:02)",
            metabolismOrTransport: "Metabolisme hepatik tetap melalui CYP3A4 (induksi diri)",
            exposureOrActivation: "Paparan carbamazepine dan epoksida sesuai farmakokinetik standar",
            therapeuticResponse: "Normal (Kontrol kejang fokal sesuai dosis)",
            adrRisk: "Risiko Dasar Lebih Rendah untuk SJS/TEN (Tetap pantau ruam obat)",
            monitoring: "Pantau ruam kulit terutama 8–12 minggu awal, natrium serum, dan kontrol bangkitan epilepsi.",
            pharmacistInterpretation: "Tidak ditemukan alel risiko HLA-B*15:02. Karbamazepin dapat dipertimbangkan sesuai indikasi epilepsi, tetap dengan edukasi tanda dini reaksi kulit karena hasil negatif tidak menihilkan semua risiko alergi obat.",
            flowStates: [
              { title: "HLA-B*15:02 Negatif", detail: "Non-karier alel risiko", status: "normal" },
              { title: "Tidak Ada Pengikatan *15:02", detail: "Presentasi MHC standar", status: "normal" },
              { title: "Tidak Terpicu SJS Spesifik", detail: "Tolerabilitas imun lebih aman", status: "normal" },
              { title: "Gunakan Standar", detail: "Tetap pantau ruam 12 minggu awal", status: "normal" }
            ]
          },
          {
            id: "hlab1502_pos",
            label: "HLA-B*15:02 Positif",
            phenotype: "Karier Alel HLA-B*15:02",
            statusLevel: "alert",
            proteinFunction: "Varian MHC Kelas I Pemicu Aktivasi Sel T oleh Karbamazepin",
            metabolismOrTransport: "Bukan gangguan metabolisme; mekanisme imunologis langsung (p-i)",
            exposureOrActivation: "Karbamazepin berinteraksi langsung dengan HLA-B*15:02",
            therapeuticResponse: "Tidak Direkomendasikan (Risiko SJS/TEN berat)",
            adrRisk: "Risiko Meningkat Tinggi (Sindrom Stevens-Johnson / TEN)",
            monitoring: "Hindari karbamazepin dan okskarbazepin; gunakan antiepilepsi alternatif (mis. levetiracetam atau asam valproat).",
            pharmacistInterpretation: "Pembawa HLA-B*15:02 memiliki risiko sangat tinggi mengalami SJS/TEN akibat karbamazepin. Sesuai CPIC, hindari karbamazepin pada pasien naif obat ini dan pilih antikonvulsan alternatif.",
            flowStates: [
              { title: "HLA-B*15:02 Positif", detail: "Karier alel *15:02", status: "alert" },
              { title: "Kompleks CBZ–HLA-B*15:02", detail: "Pengenalan langsung reseptor sel T", status: "alert" },
              { title: "Apoptosis Keratinosit", detail: "Sitotoksisitas sel T & granulysin", status: "alert" },
              { title: "Risiko Tinggi SJS/TEN", detail: "Hindari Karbamazepin", status: "alert" }
            ]
          }
        ]
      }
    ],
    references: ["CPIC HLA & Carbamazepine 2017 Update (PMID: 29392710)"]
  },

  "all-mercaptopurine": {
    mechanismCategory: "Inaktivasi Obat & Akumulasi Metabolit Aktif (Dua Gen Berbeda: TPMT vs NUDT15)",
    genes: [
      {
        geneSymbol: "TPMT",
        geneRoleNote: "Enzim S-metiltransferase sitosolik (menginaktivasi 6-mercaptopurine di jalur hulu)",
        flowSteps: ["Genotipe TPMT", "Aktivitas Metilasi Tiopurin", "Pembentukan Total 6-TGN", "Risiko Mielosupresi & Pemantauan"],
        genotypes: [
          {
            id: "tpmt_1_1",
            label: "TPMT *1/*1",
            phenotype: "Normal Metabolizer (TPMT)",
            statusLevel: "normal",
            proteinFunction: "Normal (Metilasi tiopurin berjalan penuh)",
            metabolismOrTransport: "Metabolisme Inaktivasi Normal",
            exposureOrActivation: "Keseimbangan normal antara jalur inaktivasi TPMT dan anabolisme HPRT",
            therapeuticResponse: "Normal (Terapi pemeliharaan ALL dosis standar)",
            adrRisk: "Risiko Dasar (Tetap lakukan pemantauan darah lengkap rutin)",
            monitoring: "Hitung darah lengkap (CBC/ANC/trombosit) rutin sesuai protokol ALL.",
            pharmacistInterpretation: "TPMT menginaktivasi 6-mercaptopurine melalui S-metilasi sehingga membatasi fraksi yang diubah menjadi 6-TGN sitotoksik. Dengan TPMT *1/*1 (dan asumsi NUDT15 normal), pasien dapat memulai dosis standar protokol ALL.",
            flowStates: [
              { title: "TPMT *1/*1", detail: "Dua alel fungsi normal", status: "normal" },
              { title: "Metilasi Normal", detail: "Inaktivasi hulu adekuat", status: "normal" },
              { title: "6-TGN Terkontrol", detail: "Akumulasi tidak berlebih", status: "normal" },
              { title: "Dosis Standar ALL", detail: "Pemantauan CBC rutin", status: "normal" }
            ]
          },
          {
            id: "tpmt_1_3a",
            label: "TPMT *1/*3A",
            phenotype: "Intermediate Metabolizer (TPMT)",
            statusLevel: "caution",
            proteinFunction: "Menurun (~50% aktivitas metilasi)",
            metabolismOrTransport: "Inaktivasi Metilasi Menurun",
            exposureOrActivation: "Lebih banyak 6-MP masuk jalur HPRT membentuk 6-TGN aktif",
            therapeuticResponse: "Meningkat pada dosis penuh (Memerlukan reduksi dosis awal)",
            adrRisk: "Risiko Meningkat (Neutropenia & mielosupresi)",
            monitoring: "Kurangi dosis awal 30–80% sesuai CPIC; pantau CBC/ANC mingguan saat titrasi.",
            pharmacistInterpretation: "Alel TPMT*3A (membawa varian c.460G>A dan c.719A>G) bersifat non-fungsional. Penurunan metilasi oleh TPMT meningkatkan pembentukan 6-TGN aktif, sehingga dosis awal harus dikurangi untuk mempertahankan efikasi antileukemia tanpa toksisitas hematologi berat.",
            flowStates: [
              { title: "TPMT *1/*3A", detail: "Satu alel tidak berfungsi", status: "caution" },
              { title: "Metilasi Menurun", detail: "Inaktivasi tiopurin berkurang", status: "caution" },
              { title: "6-TGN Meningkat", detail: "Paparan nukleotida aktif naik", status: "caution" },
              { title: "Reduksi Dosis Awal", detail: "Pantau ANC & trombosit ketat", status: "caution" }
            ]
          },
          {
            id: "tpmt_3a_3a",
            label: "TPMT *3A/*3A",
            phenotype: "Poor Metabolizer (TPMT)",
            statusLevel: "alert",
            proteinFunction: "Sangat Menurun / Defisien Total",
            metabolismOrTransport: "Inaktivasi Metilasi Gagal",
            exposureOrActivation: "Akumulasi ekstrem metabolit sitotoksik 6-TGN",
            therapeuticResponse: "Toksisitas Berat pada Dosis Standar (Perlu dosis ultra-rendah)",
            adrRisk: "Risiko Sangat Tinggi (Pansitopenia mengancam jiwa)",
            monitoring: "Kurangi dosis drastis (~10% dosis harian standar, 3x/minggu pada ALL) dan pantau CBC sangat ketat.",
            pharmacistInterpretation: "Defisiensi total TPMT mengalihkan hampir seluruh dosis 6-MP ke jalur pembentukan 6-TGN aktif. Pada ALL, CPIC merekomendasikan pengurangan dosis drastis (sekitar 10% dosis standar diberikan 3 kali seminggu) dibanding dosis penuh yang memicu pansitopenia fatal.",
            flowStates: [
              { title: "TPMT *3A/*3A", detail: "Dua alel non-fungsional", status: "alert" },
              { title: "Defisiensi Metilasi", detail: "Jalur inaktivasi TPMT lumpuh", status: "alert" },
              { title: "Akumulasi Masif 6-TGN", detail: "Inkorporasi DNA sumsum tulang", status: "alert" },
              { title: "Pansitopenia Berat", detail: "Reduksi dosis drastis + CBC ketat", status: "alert" }
            ]
          }
        ]
      },
      {
        geneSymbol: "NUDT15",
        geneRoleNote: "Enzim pirofosfatase nukleotida hilir (menghidrolisis 6-TGTP aktif menjadi 6-TGMP inaktif — berbeda fungsi dari TPMT)",
        flowSteps: ["Genotipe NUDT15", "Hidrolisis 6-TGTP Aktif", "Inkorporasi 6-TGTP ke DNA/RNA", "Risiko Mielosupresi & Pemantauan"],
        genotypes: [
          {
            id: "nudt15_1_1",
            label: "NUDT15 *1/*1",
            phenotype: "Normal Metabolizer (NUDT15)",
            statusLevel: "normal",
            proteinFunction: "Normal (Hidrolisis 6-TGTP aktif berjalan baik)",
            metabolismOrTransport: "Detoksifikasi Hilir Normal",
            exposureOrActivation: "Kadar 6-TGTP intraseluler terkendali dalam batas terapeutik",
            therapeuticResponse: "Normal (Dosis awal standar bila TPMT juga normal)",
            adrRisk: "Risiko Dasar",
            monitoring: "Pantau hitung darah lengkap rutin sesuai jadwal kemoterapi pemeliharaan.",
            pharmacistInterpretation: "Berbeda dengan TPMT yang memetilasi obat di jalur hulu, NUDT15 bekerja di jalur hilir dengan menghidrolisis metabolit aktif 6-TGTP sebelum berinkorporasi ke DNA. Fungsi NUDT15 normal menjaga homeostasis sel sumsum tulang.",
            flowStates: [
              { title: "NUDT15 *1/*1", detail: "Dua alel normal", status: "normal" },
              { title: "Hidrolisis 6-TGTP Normal", detail: "Konversi 6-TGTP → 6-TGMP", status: "normal" },
              { title: "Inkorporasi Terkendali", detail: "Kerusakan DNA sehat minimal", status: "normal" },
              { title: "Toleransi Standar", detail: "Pantau CBC rutin", status: "normal" }
            ]
          },
          {
            id: "nudt15_1_3",
            label: "NUDT15 *1/*3",
            phenotype: "Intermediate Metabolizer (NUDT15)",
            statusLevel: "caution",
            proteinFunction: "Menurun (Varian *3 rs116855232 menurunkan stabilitas enzim)",
            metabolismOrTransport: "Hidrolisis 6-TGTP Menurun",
            exposureOrActivation: "Fraksi 6-TGTP aktif intraseluler meningkat meski total 6-TGN eritrosit bisa tampak biasa",
            therapeuticResponse: "Meningkat pada dosis penuh (Perlu pengurangan dosis awal)",
            adrRisk: "Risiko Meningkat (Neutropenia dini dan alopesia)",
            monitoring: "Kurangi dosis awal 30–80% sesuai CPIC; pantau ANC dan trombosit setiap minggu.",
            pharmacistInterpretation: "NUDT15*3 (c.415C>T) sangat bermakna secara klinis pada populasi Asia dan Hispanik. Karena NUDT15 menghidrolisis 6-TGTP aktif secara spesifik, penurunannya menyebabkan toksisitas hematologi bermakna yang tidak selalu terlihat dari kadar 6-TGN total saja.",
            flowStates: [
              { title: "NUDT15 *1/*3", detail: "Satu alel hilangnya fungsi", status: "caution" },
              { title: "Hidrolisis Menurun", detail: "6-TGTP lebih lambat dipecah", status: "caution" },
              { title: "Inkorporasi DNA Naik", detail: "Stres sel hematopoietik", status: "caution" },
              { title: "Reduksi Dosis Awal", detail: "Pantau ANC & CBC mingguan", status: "caution" }
            ]
          },
          {
            id: "nudt15_3_3",
            label: "NUDT15 *3/*3",
            phenotype: "Poor Metabolizer (NUDT15)",
            statusLevel: "alert",
            proteinFunction: "Sangat Menurun / Hilangnya Fungsi",
            metabolismOrTransport: "Hidrolisis 6-TGTP Gagal",
            exposureOrActivation: "Akumulasi tinggi 6-TGTP/TdGTP aktif berinkorporasi ke DNA/RNA",
            therapeuticResponse: "Intoleransi Berat pada Dosis Standar",
            adrRisk: "Risiko Sangat Tinggi (Pansitopenia berat dini & neutropenia febril)",
            monitoring: "Turunkan dosis awal drastis (~10 mg/m²/hari atau ~10% dosis standar sesuai CPIC) disertai pemantauan CBC intensif.",
            pharmacistInterpretation: "NUDT15 Poor Metabolizer mengalami kegagalan inaktivasi 6-TGTP aktif sehingga sangat rentan mengalami mielosupresi berat dini. Diperlukan reduksi dosis drastis dan evaluasi apakah terdapat defisiensi TPMT bersamaan.",
            flowStates: [
              { title: "NUDT15 *3/*3", detail: "Dua alel hilangnya fungsi", status: "alert" },
              { title: "Hidrolisis Nihil", detail: "6-TGTP tetap dalam bentuk aktif", status: "alert" },
              { title: "Inkorporasi Masif DNA", detail: "Apoptosis prekursor sumsum tulang", status: "alert" },
              { title: "Pansitopenia Berat", detail: "Reduksi dosis drastis + CBC ketat", status: "alert" }
            ]
          }
        ]
      }
    ],
    references: ["CPIC TPMT, NUDT15 & Thiopurines 2018 Update (PMID: 30447069)"]
  },

  "ibd-azathioprine": {
    mechanismCategory: "Inaktivasi Obat & Imunosupresi (TPMT & NUDT15 pada Kondisi Non-Malignan)",
    genes: [
      {
        geneSymbol: "TPMT",
        geneRoleNote: "Enzim S-metiltransferase (inaktivasi 6-MP hasil konversi azathioprine)",
        flowSteps: ["Genotipe TPMT", "Metilasi Tiopurin", "Kadar 6-TGN", "Keamanan Terapi IBD"],
        genotypes: [
          {
            id: "ibd_tpmt_norm",
            label: "TPMT *1/*1",
            phenotype: "Normal Metabolizer",
            statusLevel: "normal",
            proteinFunction: "Normal",
            metabolismOrTransport: "Inaktivasi TPMT Normal",
            exposureOrActivation: "Paparan 6-TGN dalam rentang target imunosupresi",
            therapeuticResponse: "Normal (Pemeliharaan remisi IBD)",
            adrRisk: "Risiko Dasar",
            monitoring: "CBC dan fungsi hati berkala sesuai protokol IBD.",
            pharmacistInterpretation: "Fungsi TPMT normal memungkinkan inisiasi azathioprine dosis standar dengan pemantauan darah tepi rutin.",
            flowStates: [
              { title: "TPMT *1/*1", detail: "Fungsi normal", status: "normal" },
              { title: "Metilasi Normal", detail: "Detoksifikasi seimbang", status: "normal" },
              { title: "6-TGN Adekuat", status: "normal", detail: "Efek imunomodulator baik" },
              { title: "Dosis Standar IBD", detail: "Pantau CBC & LFT", status: "normal" }
            ]
          },
          {
            id: "ibd_tpmt_int",
            label: "TPMT *1/*3A",
            phenotype: "Intermediate Metabolizer",
            statusLevel: "caution",
            proteinFunction: "Menurun",
            metabolismOrTransport: "Metilasi Menurun",
            exposureOrActivation: "Kadar 6-TGN meningkat",
            therapeuticResponse: "Memerlukan reduksi dosis awal 30–80%",
            adrRisk: "Risiko Meningkat (Leukopenia dini)",
            monitoring: "Kurangi dosis awal 30–80% dan periksa CBC setiap 1–2 minggu pada awal terapi.",
            pharmacistInterpretation: "Penurunan aktivitas TPMT menyebabkan akumulasi 6-TGN. Pengurangan dosis awal menekan risiko leukopenia sambil mempertahankan kontrol inflamasi usus.",
            flowStates: [
              { title: "TPMT *1/*3A", detail: "Heterozigot non-fungsional", status: "caution" },
              { title: "Metilasi Menurun", detail: "Klirens inaktivasi berkurang", status: "caution" },
              { title: "6-TGN Meningkat", detail: "Paparan sumsum tulang naik", status: "caution" },
              { title: "Kurangi Dosis 30–80%", detail: "Pantau CBC tiap 1–2 minggu", status: "caution" }
            ]
          },
          {
            id: "ibd_tpmt_poor",
            label: "TPMT *3A/*3A",
            phenotype: "Poor Metabolizer",
            statusLevel: "alert",
            proteinFunction: "Sangat Menurun / Hilang",
            metabolismOrTransport: "Metilasi Gagal",
            exposureOrActivation: "Akumulasi ekstrem 6-TGN",
            therapeuticResponse: "Tidak Direkomendasikan pada IBD (Pilih non-tiopurin)",
            adrRisk: "Risiko Sangat Tinggi (Pansitopenia berat)",
            monitoring: "Pada kondisi non-malignan (IBD), beralih ke terapi alternatif non-tiopurin sesuai CPIC.",
            pharmacistInterpretation: "Berbeda dengan ALL di mana tiopurin esensial dengan dosis ultra-rendah, pada kondisi non-malignan seperti IBD CPIC merekomendasikan memilih imunosupresan/biologik non-tiopurin.",
            flowStates: [
              { title: "TPMT *3A/*3A", detail: "Defisiensi berat", status: "alert" },
              { title: "Metilasi Lumpuh", detail: "Tidak ada detoksifikasi TPMT", status: "alert" },
              { title: "6-TGN Sangat Tinggi", detail: "Toksisitas sumsum tulang", status: "alert" },
              { title: "Ganti Non-Tiopurin", detail: "Rekomendasi CPIC pada IBD", status: "alert" }
            ]
          }
        ]
      },
      {
        geneSymbol: "NUDT15",
        geneRoleNote: "Enzim hidrolase nukleotida tioguanin aktif (6-TGTP → 6-TGMP)",
        flowSteps: ["Genotipe NUDT15", "Hidrolisis 6-TGTP", "Paparan Aktif Intraseluler", "Keamanan Terapi IBD"],
        genotypes: [
          {
            id: "ibd_nudt_norm",
            label: "NUDT15 *1/*1",
            phenotype: "Normal Metabolizer",
            statusLevel: "normal",
            proteinFunction: "Normal",
            metabolismOrTransport: "Hidrolisis 6-TGTP Normal",
            exposureOrActivation: "Kadar 6-TGTP terkendali",
            therapeuticResponse: "Normal",
            adrRisk: "Risiko Dasar",
            monitoring: "Pemantauan CBC dan fungsi hati berkala.",
            pharmacistInterpretation: "Fungsi NUDT15 normal menjaga keseimbangan 6-TGTP aktif sehingga dosis standar dapat dimulai bila TPMT juga normal.",
            flowStates: [
              { title: "NUDT15 *1/*1", detail: "Normal", status: "normal" },
              { title: "Hidrolisis Normal", detail: "6-TGTP terkendali", status: "normal" },
              { title: "Risiko Toksisitas Dasar", detail: "Inkorporasi DNA terkontrol", status: "normal" },
              { title: "Dosis Standar IBD", detail: "Pantau CBC rutin", status: "normal" }
            ]
          },
          {
            id: "ibd_nudt_poor",
            label: "NUDT15 *3/*3",
            phenotype: "Poor Metabolizer",
            statusLevel: "alert",
            proteinFunction: "Sangat Menurun / Hilang",
            metabolismOrTransport: "Hidrolisis 6-TGTP Gagal",
            exposureOrActivation: "Akumulasi tinggi 6-TGTP aktif",
            therapeuticResponse: "Hindari Azathioprine pada IBD",
            adrRisk: "Risiko Sangat Tinggi (Leukopenia berat & alopesia dini)",
            monitoring: "Gunakan agen imunosupresan atau biologik non-tiopurin alternatif.",
            pharmacistInterpretation: "Kegagalan hidrolisis 6-TGTP oleh NUDT15 memicu toksisitas hematologi berat pada IBD; pedoman CPIC menganjurkan agen non-tiopurin.",
            flowStates: [
              { title: "NUDT15 *3/*3", detail: "Dua alel hilangnya fungsi", status: "alert" },
              { title: "Hidrolisis Gagal", detail: "6-TGTP tidak terinaktivasi", status: "alert" },
              { title: "Toksisitas Hematologi", detail: "Leukopenia berat dini", status: "alert" },
              { title: "Ganti Non-Tiopurin", detail: "Hindari Azathioprine", status: "alert" }
            ]
          }
        ]
      }
    ],
    references: ["CPIC TPMT, NUDT15 & Thiopurines 2018 Update (PMID: 30447069)"]
  },

  "simvastatin-myopathy": {
    mechanismCategory: "Transpor Obat (Hepatic Uptake Transporter)",
    genes: [
      {
        geneSymbol: "SLCO1B1",
        geneRoleNote: "Transporter influks hepatik OATP1B1 (bukan enzim sitokrom P450)",
        flowSteps: ["Genotipe SLCO1B1", "Fungsi Transporter OATP1B1", "Ambilan Hepatik vs Paparan Plasma", "Risiko Miopati Statin"],
        genotypes: [
          {
            id: "slco_tt",
            label: "SLCO1B1 c.521TT (*1/*1)",
            phenotype: "Normal Function",
            statusLevel: "normal",
            proteinFunction: "Normal",
            metabolismOrTransport: "Ambilan Hepatik OATP1B1 Normal",
            exposureOrActivation: "Konsentrasi plasma sistemik simvastatin asam normal",
            therapeuticResponse: "Normal (Penurunan LDL-C optimal)",
            adrRisk: "Risiko Dasar Miopati",
            monitoring: "Pantau profil lipid dan evaluasi keluhan nyeri otot rutin.",
            pharmacistInterpretation: "Transporter OATP1B1 memediasi masuknya simvastatin asam ke dalam hepatosit untuk target HMG-CoA reduktase dan eliminasi. Fungsi normal menjaga paparan otot tetap rendah.",
            flowStates: [
              { title: "SLCO1B1 c.521TT", detail: "Fungsi transporter normal", status: "normal" },
              { title: "OATP1B1 Optimal", detail: "Influks hepatosit lancar", status: "normal" },
              { title: "Kadar Plasma Normal", detail: "Paparan otot rangka minimal", status: "normal" },
              { title: "Risiko Miopati Rendah", detail: "Dosis standar sesuai indikasi", status: "normal" }
            ]
          },
          {
            id: "slco_tc",
            label: "SLCO1B1 c.521TC (*1/*5)",
            phenotype: "Decreased Function",
            statusLevel: "caution",
            proteinFunction: "Menurun",
            metabolismOrTransport: "Transpor Ambilan Hepatik Menurun",
            exposureOrActivation: "Paparan plasma sistemik simvastatin asam meningkat",
            therapeuticResponse: "Normal hingga sedikit menurun (Obat tertahan di sirkulasi sistemik)",
            adrRisk: "Risiko Meningkat (Mialgia & miopati terutama dosis >20 mg)",
            monitoring: "Pertimbangkan statin alternatif (pravastatin/rosuvastatin) atau batasi simvastatin ≤20 mg/hari; pantau CK bila bergejala.",
            pharmacistInterpretation: "Satu salinan varian c.521T>C menurunkan aktivitas transpor OATP1B1 sehingga lebih banyak simvastatin asam bertahan di darah sistemik dan memapar jaringan otot.",
            flowStates: [
              { title: "SLCO1B1 c.521TC", detail: "Satu alel penurunan fungsi", status: "caution" },
              { title: "OATP1B1 Menurun", detail: "Ambilan hepatik berkurang", status: "caution" },
              { title: "Paparan Sistemik Naik", detail: "Statin beredar lebih tinggi di darah", status: "caution" },
              { title: "Risiko Miopati Naik", detail: "Batasi ≤20 mg atau ganti statin", status: "caution" }
            ]
          },
          {
            id: "slco_cc",
            label: "SLCO1B1 c.521CC (*5/*5)",
            phenotype: "Poor Function",
            statusLevel: "alert",
            proteinFunction: "Sangat Menurun",
            metabolismOrTransport: "Transpor Ambilan Hepatik Sangat Menurun",
            exposureOrActivation: "Paparan plasma sistemik simvastatin asam meningkat tajam",
            therapeuticResponse: "Hindari Simvastatin (Pilih statin alternatif)",
            adrRisk: "Risiko Tinggi (Miopati berat & rabdomiolisis)",
            monitoring: "Hindari simvastatin; gunakan alternatif seperti rosuvastatin atau pravastatin dengan pemantauan gejala otot.",
            pharmacistInterpretation: "Dua salinan varian c.521T>C sangat menghambat klirens hepatik via OATP1B1, memicu konsentrasi plasma tinggi dan risiko rabdomiolisis. Pedoman CPIC merekomendasikan penggantian ke statin alternatif.",
            flowStates: [
              { title: "SLCO1B1 c.521CC", detail: "Homozigot penurunan fungsi", status: "alert" },
              { title: "OATP1B1 Defisit Berat", detail: "Ambilan hepatik terganggu tajam", status: "alert" },
              { title: "Akumulasi Sistemik", detail: "Paparan miosit sangat tinggi", status: "alert" },
              { title: "Risiko Tinggi Miopati", detail: "Hindari Simvastatin", status: "alert" }
            ]
          }
        ]
      }
    ],
    references: ["CPIC SLCO1B1, ABCG2, CYP2C9 & Statins 2022 (PMID: 35152405)"]
  },

  "breast-ovarian-cancer": {
    mechanismCategory: "Terapi Terarah & Synthetic Lethality (Targeted Therapy)",
    genes: [
      {
        geneSymbol: "BRCA1 / BRCA2",
        geneRoleNote: "Gen supresor tumor perbaikan DNA untai ganda (HRR) & biomarker seleksi terapi target",
        flowSteps: ["Status Varian BRCA1/2", "Jalur Perbaikan DNA HRR", "Efek Inhibisi PARP (Olaparib)", "Respons Tumor Terarah"],
        genotypes: [
          {
            id: "brca_path",
            label: "Varian Patogenik BRCA1/2 (HRD Positif)",
            phenotype: "Defisiensi Homologous Recombination Repair (HRR)",
            statusLevel: "enhanced",
            proteinFunction: "Hilangnya Fungsi Perbaikan DNA Untai Ganda pada Sel Tumor",
            metabolismOrTransport: "Tidak Berlaku (BRCA bukan enzim metabolisme olaparib; metabolisme via CYP3A4)",
            exposureOrActivation: "Sel tumor sangat rentan terhadap penahanan PARP pada DNA (PARP trapping)",
            therapeuticResponse: "Meningkat Tinggi (Sensitivitas synthetic lethality terhadap olaparib)",
            adrRisk: "Risiko Efek Kelas Obat (Anemia, kelelahan, neutropenia)",
            monitoring: "CBC bulanan untuk anemia/neutropenia/trombositopenia dan hindari inhibitor/inducer kuat CYP3A.",
            pharmacistInterpretation: "Sel tumor dengan defisiensi BRCA1/2 tidak mampu memperbaiki patahan DNA untai ganda akibat PARP trapping, sehingga mengalami apoptosis selektif (synthetic lethality). Ini adalah terapi biomarker target, bukan pedoman CPIC.",
            flowStates: [
              { title: "BRCA1/2 Patogenik", detail: "Defisiensi HRR pada sel tumor", status: "enhanced" },
              { title: "Jalur HRR Tidak Aktif", detail: "Sel bergantung pada PARP", status: "caution" },
              { title: "Olaparib PARP Trapping", detail: "Patahan DNA ganda menumpuk", status: "enhanced" },
              { title: "Synthetic Lethality", detail: "Kandidat terapi target Olaparib", status: "enhanced" }
            ]
          },
          {
            id: "brca_wt",
            label: "BRCA1/2 Wild-Type (HR Proficient)",
            phenotype: "Jalur Perbaikan DNA HRR Utuh",
            statusLevel: "caution",
            proteinFunction: "Normal (Perbaikan DNA HRR fungsional)",
            metabolismOrTransport: "Tidak Berlaku",
            exposureOrActivation: "Sel tumor tetap mampu memperbaiki patahan DNA yang dipicu inhibisi PARP",
            therapeuticResponse: "Menurun / Terbatas (Resistensi relatif terhadap monoterapi PARP)",
            adrRisk: "Risiko Efek Samping Obat Tanpa Manfaat Target Optimal",
            monitoring: "Pertimbangkan protokol kemoterapi/terapi onkologi non-PARP sesuai status reseptor dan stadium.",
            pharmacistInterpretation: "Bila BRCA1/2 wild-type dan tidak ada HRD, jalur HRR sel tumor tetap utuh sehingga monoterapi olaparib umumnya kurang efektif.",
            flowStates: [
              { title: "BRCA1/2 Wild-Type", detail: "Fungsi HRR utuh", status: "normal" },
              { title: "Perbaikan DNA Aktif", detail: "RAD51 memulihkan patahan ganda", status: "normal" },
              { title: "Tidak Ada Synthetic Lethality", detail: "Sel tumor tetap bertahan", status: "caution" },
              { title: "Manfaat Terbatas", detail: "Prioritaskan regimen non-PARP", status: "caution" }
            ]
          }
        ]
      }
    ],
    references: ["OlympiAD Trial (PMID: 28578601)", "SOLO1 Trial (PMID: 30345884)"]
  },

  "cystic-fibrosis": {
    mechanismCategory: "Terapi Terarah Modulator Kanal Ion (Targeted Ion-Channel Therapy)",
    genes: [
      {
        geneSymbol: "CFTR",
        geneRoleNote: "Gen kanal ion klorida epitel (penyebab penyakit sekaligus target langsung obat)",
        flowSteps: ["Kelas Varian CFTR", "Lokasi & Gating Kanal Klorida", "Aksi Potensiator Ivacaftor", "Dampak Fisiologis Mukosa"],
        genotypes: [
          {
            id: "cftr_g551d",
            label: "CFTR G551D (Minimal 1 Alel — Kelas III)",
            phenotype: "Defek Gating Kanal Klorida (Responsif Ivacaftor)",
            statusLevel: "enhanced",
            proteinFunction: "Kanal Terpasang di Membran Namun Gerbang Tertutup",
            metabolismOrTransport: "Tidak Berlaku (CFTR adalah target obat, bukan enzim metabolisme)",
            exposureOrActivation: "Ivacaftor berikatan langsung dan membuka gerbang kanal CFTR di membran",
            therapeuticResponse: "Meningkat Signifikan (Pemulihan transpor klorida & penurunan klorida keringat)",
            adrRisk: "Risiko Efek Samping Kelas Modulator (Pantau transaminase hati & lensa mata)",
            monitoring: "Uji klorida keringat, spirometri FEV1, ALT/AST berkala, dan konsumsi bersama makanan berlemak.",
            pharmacistInterpretation: "Pada mutasi gating Kelas III seperti G551D, protein CFTR sudah mencapai permukaan sel. Ivacaftor mempotensiasi pembukaan kanal sehingga transport ion klorida dan hidrasi mukus pulih bermakna.",
            flowStates: [
              { title: "CFTR G551D (Kelas III)", detail: "Kanal ada di membran apikal", status: "caution" },
              { title: "Gerbang Kanal Tertutup", detail: "Defek gating tergantung-ATP", status: "caution" },
              { title: "Potensiasi Ivacaftor", detail: "Meningkatkan probabilitas buka kanal", status: "enhanced" },
              { title: "Respons Klinis Tinggi", detail: "Monoterapi Ivacaftor sesuai CPIC", status: "enhanced" }
            ]
          },
          {
            id: "cftr_f508del",
            label: "CFTR F508del Homozigot (Kelas II)",
            phenotype: "Defek Pelipatan & Trafficking Protein",
            statusLevel: "caution",
            proteinFunction: "Protein Terperangkap/Terdegradasi di Retikulum Endoplasma",
            metabolismOrTransport: "Tidak Berlaku",
            exposureOrActivation: "Jumlah kanal di membran apikal sangat sedikit bagi monoterapi ivacaftor",
            therapeuticResponse: "Sangat Menurun terhadap Monoterapi Ivacaftor (Memerlukan kombinasi korektor)",
            adrRisk: "Paparan Efek Samping Tanpa Perbaikan Memadai Bila Monoterapi",
            monitoring: "Gunakan regimen kombinasi korektor + potensiator (mis. elexacaftor/tezacaftor/ivacaftor).",
            pharmacistInterpretation: "F508del menyebabkan misfolding protein sehingga hampir tidak ada kanal CFTR yang mencapai membran sel untuk dibuka oleh monoterapi ivacaftor. Diperlukan obat korektor pelipatan protein terlebih dahulu.",
            flowStates: [
              { title: "F508del Homozigot", detail: "Mutasi Kelas II", status: "alert" },
              { title: "Degradasi Intraseluler", detail: "Kanal gagal ke membran apikal", status: "alert" },
              { title: "Monoterapi Kurang Target", detail: "Ivacaftor tunggal tidak cukup", status: "caution" },
              { title: "Perlu Terapi Kombinasi", detail: "Korektor + Potensiator", status: "caution" }
            ]
          },
          {
            id: "cftr_w1282x",
            label: "CFTR W1282X Bi-alelik (Kelas I Nonsense)",
            phenotype: "Tidak Ada Sintesis Protein Kanal Utuh",
            statusLevel: "alert",
            proteinFunction: "Hilangnya Sintesis Protein CFTR Fungsional",
            metabolismOrTransport: "Tidak Berlaku",
            exposureOrActivation: "Tidak ada target protein CFTR untuk dimodulasi",
            therapeuticResponse: "Tidak Ada Respons terhadap Modulator Molekul Kecil",
            adrRisk: "Paparan Risiko Obat Tanpa Manfaat",
            monitoring: "Prioritaskan terapi pembersihan jalan napas, mukolitik, enzim pankreas, dan tata laksana infeksi.",
            pharmacistInterpretation: "Mutasi kodon stop prematur Kelas I mencegah produksi kanal CFTR lengkap, sehingga potensiator maupun korektor konvensional tidak memiliki substrat protein target.",
            flowStates: [
              { title: "W1282X Nonsense", detail: "Mutasi Kelas I", status: "alert" },
              { title: "Tidak Ada Protein CFTR", detail: "Sintesis terhenti prematur", status: "alert" },
              { title: "Tidak Ada Target Obat", detail: "Ivacaftor tidak dapat bekerja", status: "alert" },
              { title: "Terapi Simptomatik", detail: "Mukolitik & tata laksana standar", status: "caution" }
            ]
          }
        ]
      }
    ],
    references: ["CPIC CFTR & Ivacaftor Guideline (PMID: 24598717)"]
  },

  "pain-codeine": {
    mechanismCategory: "Aktivasi Prodrug Opioid (Prodrug Bioactivation)",
    genes: [
      {
        geneSymbol: "CYP2D6",
        geneRoleNote: "Enzim O-demetilasi hepatik yang mengubah prodrug codeine menjadi morfin aktif",
        flowSteps: ["Genotipe CYP2D6", "Aktivitas Enzim CYP2D6", "Konversi Codeine → Morfin", "Efek Analgesia vs Keamanan Napas"],
        genotypes: [
          {
            id: "cyp2d6_cod_nm",
            label: "CYP2D6 *1/*1",
            phenotype: "Normal Metabolizer",
            statusLevel: "normal",
            proteinFunction: "Normal",
            metabolismOrTransport: "Bioaktivasi Prodrug Normal",
            exposureOrActivation: "Konversi terukur codeine menjadi morfin aktif (~5–10% jalur O-demetilasi)",
            therapeuticResponse: "Normal (Efek analgesik sesuai dosis label)",
            adrRisk: "Risiko Dasar Opioid (Konstipasi, sedasi ringan)",
            monitoring: "Pantau skala nyeri, kesadaran, dan laju pernapasan; perhatikan batas usia pediatrik.",
            pharmacistInterpretation: "Enzim CYP2D6 normal mengubah sebagian terukur codeine menjadi morfin yang memediasi efek analgesik utama.",
            flowStates: [
              { title: "CYP2D6 *1/*1", detail: "Aktivitas enzim normal", status: "normal" },
              { title: "O-Demetilasi Normal", detail: "Jalur CYP2D6 fungsional", status: "normal" },
              { title: "Morfin Terbentuk Adekuat", detail: "Pengikatan reseptor mu optimal", status: "normal" },
              { title: "Analgesia Sesuai Label", detail: "Pemantauan efek opioid standar", status: "normal" }
            ]
          },
          {
            id: "cyp2d6_cod_pm",
            label: "CYP2D6 *4/*4",
            phenotype: "Poor Metabolizer",
            statusLevel: "caution",
            proteinFunction: "Tidak Berfungsi",
            metabolismOrTransport: "Bioaktivasi Prodrug Gagal",
            exposureOrActivation: "Pembentukan morfin aktif hampir nol",
            therapeuticResponse: "Sangat Menurun (Kegagalan analgesia)",
            adrRisk: "Risiko Kegagalan Kontrol Nyeri & Efek Samping Non-Analgesik",
            monitoring: "Hindari codeine (dan tramadol); gunakan analgesik non-opioid atau opioid tanpa aktivasi CYP2D6.",
            pharmacistInterpretation: "Tanpa aktivitas CYP2D6, codeine tetap dalam bentuk prodrug yang afinitasnya sangat rendah pada reseptor mu sehingga nyeri tidak teratasi. CPIC merekomendasikan menghindari codeine.",
            flowStates: [
              { title: "CYP2D6 *4/*4", detail: "Dua alel non-fungsional", status: "alert" },
              { title: "Aktivitas Enzim Nihil", detail: "Tidak ada O-demetilasi CYP2D6", status: "alert" },
              { title: "Morfin Tidak Terbentuk", detail: "Prodrug gagal teraktivasi", status: "caution" },
              { title: "Analgesia Gagal", detail: "Ganti analgesik non-CYP2D6", status: "caution" }
            ]
          },
          {
            id: "cyp2d6_cod_um",
            label: "CYP2D6 *1/*1xN (Duplikasi Gen)",
            phenotype: "Ultrarapid Metabolizer",
            statusLevel: "alert",
            proteinFunction: "Meningkat (Multiplikasi Salinan Gen)",
            metabolismOrTransport: "Bioaktivasi Prodrug Berlebih",
            exposureOrActivation: "Lonjakan pembentukan morfin aktif secara cepat",
            therapeuticResponse: "Paparan Opioid Toksik Berlebih",
            adrRisk: "Risiko Sangat Tinggi (Sedasi berat & depresi pernapasan fatal)",
            monitoring: "KONTRAINDIKASI codeine; gunakan analgesik alternatif non-CYP2D6.",
            pharmacistInterpretation: "Duplikasi gen CYP2D6 fungsional mempercepat konversi codeine menjadi morfin, memicu toksisitas morfin akut dan depresi napas terutama pada anak dan ibu menyusui.",
            flowStates: [
              { title: "CYP2D6 *1/*1xN", detail: "Ekstra salinan gen fungsional", status: "alert" },
              { title: "Aktivitas Sangat Tinggi", detail: "O-demetilasi dipercepat", status: "alert" },
              { title: "Lonjakan Morfin Aktif", detail: "Konsentrasi opioid SSP berlebih", status: "alert" },
              { title: "Risiko Depresi Napas", detail: "KONTRAINDIKASI Codeine", status: "alert" }
            ]
          }
        ]
      }
    ],
    references: ["CPIC CYP2D6 & Select Opioids 2021 (PMID: 33387367)"]
  },

  "g6pd-rasburicase": {
    mechanismCategory: "Kerentanan Genetik terhadap Toksisitas Oksidatif (Oxidative Toxicity Susceptibility)",
    genes: [
      {
        geneSymbol: "G6PD",
        geneRoleNote: "Enzim pertahanan antioksidan eritrosit (bukan enzim pemetabolisme rasburicase)",
        flowSteps: ["Status Enzim G6PD", "Kapasitas NADPH / Glutation Eritrosit", "Stres Oksidatif H2O2 dari Rasburicase", "Risiko Hemolisis & Tindakan"],
        genotypes: [
          {
            id: "g6pd_norm",
            label: "G6PD Normal (Wild-Type)",
            phenotype: "Aktivitas Enzim G6PD Normal",
            statusLevel: "normal",
            proteinFunction: "Normal (Produksi NADPH/GSH adekuat)",
            metabolismOrTransport: "Tidak Berlaku (Rasburicase didegradasi secara proteolitik)",
            exposureOrActivation: "H2O2 hasil pemecahan asam urat dinetralkan oleh sistem glutation eritrosit",
            therapeuticResponse: "Normal (Penurunan cepat asam urat pada sindrom lisis tumor)",
            adrRisk: "Risiko Dasar (Pantau reaksi hipersensitivitas protein rekombinan)",
            monitoring: "Pantau asam urat (sampel darah di es) dan tanda reaksi infus.",
            pharmacistInterpretation: "Eritrosit dengan aktivitas G6PD normal mampu menetralkan hidrogen peroksida yang terbentuk ketika rasburicase mengoksidasi asam urat menjadi alantoin.",
            flowStates: [
              { title: "G6PD Normal", detail: "Jalur pentosa fosfat utuh", status: "normal" },
              { title: "NADPH & GSH Cukup", detail: "Antioksidan eritrosit siap", status: "normal" },
              { title: "H2O2 Dinetralkan", detail: "Membran sel darah merah terlindungi", status: "normal" },
              { title: "Aman Sesuai Indikasi", detail: "Pantau asam urat & reaksi infus", status: "normal" }
            ]
          },
          {
            id: "g6pd_def",
            label: "G6PD Defisien (mis. Varian A- / Mediterranean)",
            phenotype: "Defisiensi G6PD",
            statusLevel: "alert",
            proteinFunction: "Sangat Menurun / Defisien",
            metabolismOrTransport: "Tidak Berlaku (Kerentanan oksidatif eritrosit)",
            exposureOrActivation: "H2O2 dari rasburicase tidak dapat didetoksifikasi sehingga merusak hemoglobin & membran eritrosit",
            therapeuticResponse: "Kontraindikasi Mutlak (Bahaya hemolisis berat)",
            adrRisk: "Risiko Sangat Tinggi (Anemia hemolitik intravaskular akut & methemoglobinemia)",
            monitoring: "Jangan berikan rasburicase; gunakan hidrasi agresif dan allopurinol (periksa HLA-B*58:01 bila relevan).",
            pharmacistInterpretation: "Oksidasi asam urat oleh rasburicase melepaskan H2O2. Tanpa NADPH/GSH yang cukup pada defisiensi G6PD, terjadi hemolisis masif dan methemoglobinemia. Pedoman CPIC dan FDA menyatakan rasburicase kontraindikasi pada defisiensi G6PD.",
            flowStates: [
              { title: "G6PD Defisien", detail: "Defisit aktivitas G6PD eritrosit", status: "alert" },
              { title: "NADPH & GSH Rendah", detail: "Kapasitas antioksidan gagal", status: "alert" },
              { title: "Akumulasi Stres H2O2", detail: "Peroksidasi membran & oksidasi Hb", status: "alert" },
              { title: "Hemolisis Akut Berat", detail: "KONTRAINDIKASI Rasburicase", status: "alert" }
            ]
          }
        ]
      }
    ],
    references: ["CPIC G6PD Genotype Guideline 2022 (PMID: 36049896)"]
  },

  "fluorouracil-toxicity": {
    mechanismCategory: "Katabolisme Obat & Kerentanan Toksisitas (Catabolic Inactivation)",
    genes: [
      {
        geneSymbol: "DPYD",
        geneRoleNote: "Enzim pembatas laju katabolisme inaktivasi >80% dosis 5-fluorouracil",
        flowSteps: ["Skor Aktivitas DPYD", "Kapasitas Katabolisme DPD", "Paparan Sistemik 5-FU", "Risiko Toksisitas & Penyesuaian"],
        genotypes: [
          {
            id: "dpyd_norm",
            label: "DPYD Normal (Activity Score 2,0)",
            phenotype: "Normal Metabolizer",
            statusLevel: "normal",
            proteinFunction: "Normal",
            metabolismOrTransport: "Katabolisme Inaktivasi Normal",
            exposureOrActivation: "Klirens hepatik 5-FU normal (~80–85% diinaktivasi)",
            therapeuticResponse: "Normal (Regimen standar kemoterapi)",
            adrRisk: "Risiko Dasar Toksisitas Kemoterapi",
            monitoring: "CBC, mukosa oral, dan pola BAB rutin sebelum setiap siklus.",
            pharmacistInterpretation: "Aktivitas DPD penuh menginaktivasi sebagian besar dosis 5-FU secara terkendali sehingga dosis standar dapat diberikan dengan pemantauan kemoterapi rutin.",
            flowStates: [
              { title: "DPYD AS = 2,0", detail: "Dua alel fungsi normal", status: "normal" },
              { title: "Katabolisme DPD Penuh", detail: ">80% dosis diinaktivasi", status: "normal" },
              { title: "Paparan 5-FU Standar", detail: "Anabolit sitotoksik seimbang", status: "normal" },
              { title: "Dosis Penuh 100%", detail: "Pemantauan CBC rutin", status: "normal" }
            ]
          },
          {
            id: "dpyd_int",
            label: "DPYD c.1905+1G>A Heterozigot (AS 1,0)",
            phenotype: "Intermediate Metabolizer",
            statusLevel: "caution",
            proteinFunction: "Menurun (~50%)",
            metabolismOrTransport: "Katabolisme Inaktivasi Menurun",
            exposureOrActivation: "Paparan sistemik 5-FU dan metabolit sitotoksik meningkat bermakna",
            therapeuticResponse: "Memerlukan reduksi dosis awal 50% untuk menjaga keseimbangan manfaat/keamanan",
            adrRisk: "Risiko Tinggi (Neutropenia berat, mukositis, diare)",
            monitoring: "Kurangi dosis awal 50% sesuai CPIC dan pantau toksisitas siklus 1 sebelum titrasi.",
            pharmacistInterpretation: "Satu alel non-fungsional DPYD menurunkan klirens 5-FU secara signifikan. Penurunan dosis awal 50% mencegah toksisitas derajat 3–4 yang mengancam jiwa.",
            flowStates: [
              { title: "DPYD AS = 1,0", detail: "Satu alel non-fungsional", status: "caution" },
              { title: "Katabolisme Menurun", detail: "Kapasitas DPD turun separuh", status: "caution" },
              { title: "Paparan 5-FU Meningkat", detail: "Lebih banyak obat ke jalur sitotoksik", status: "caution" },
              { title: "Reduksi Dosis 50%", detail: "Titrasi berdasar toleransi klinis", status: "caution" }
            ]
          },
          {
            id: "dpyd_poor",
            label: "DPYD *2A/*2A (AS 0)",
            phenotype: "Poor Metabolizer",
            statusLevel: "alert",
            proteinFunction: "Tidak Berfungsi (Defisiensi Total)",
            metabolismOrTransport: "Katabolisme Inaktivasi Gagal",
            exposureOrActivation: "Akumulasi sistemik 5-FU sangat tinggi dengan waktu paruh memanjang",
            therapeuticResponse: "Kontraindikasi (Risiko toksisitas fatal)",
            adrRisk: "Risiko Sangat Tinggi (Mielosupresi fatal, mukositis berat, diare hemoragik)",
            monitoring: "Hindari semua fluoropirimidin (5-FU, capecitabine, tegafur); pilih agen non-fluoropirimidin.",
            pharmacistInterpretation: "Defisiensi DPD total menghalangi jalur eliminasi utama 5-FU sehingga dosis standar maupun dosis rendah berisiko fatal. CPIC merekomendasikan penghindaran total fluoropirimidin.",
            flowStates: [
              { title: "DPYD AS = 0", detail: "Defisiensi DPD total", status: "alert" },
              { title: "Katabolisme Lumpuh", detail: "Tidak ada inaktivasi hepatik", status: "alert" },
              { title: "Akumulasi Masif 5-FU", detail: "Paparan jaringan sehat ekstrem", status: "alert" },
              { title: "Hindari 5-FU / Capecitabine", detail: "Gunakan regimen alternatif", status: "alert" }
            ]
          }
        ]
      }
    ],
    references: ["CPIC DPYD & Fluoropyrimidines 2017 Update (PMID: 29152729)"]
  },

  "transplant-tacrolimus": {
    mechanismCategory: "Metabolisme Lintas Pertama & Klirens Obat (Drug Metabolism & TDM)",
    genes: [
      {
        geneSymbol: "CYP3A5",
        geneRoleNote: "Enzim metabolisme hepatik & enterosit (ekspreser membutuhkan dosis awal lebih tinggi + TDM)",
        flowSteps: ["Genotipe CYP3A5", "Ekspresi Enzim CYP3A5", "Klirens Tacrolimus", "Strategi Dosis Awal & TDM"],
        genotypes: [
          {
            id: "cyp3a5_3_3",
            label: "CYP3A5 *3/*3",
            phenotype: "CYP3A5 Non-Expresser (Poor Metabolizer)",
            statusLevel: "normal",
            proteinFunction: "Tidak Mengekspresikan CYP3A5 (Bergantung pada CYP3A4)",
            metabolismOrTransport: "Klirens Lebih Lambat (Standar Referensi Dosis Label)",
            exposureOrActivation: "Mencapai kadar target trough darah dengan dosis awal standar",
            therapeuticResponse: "Normal pada Dosis Standar Label",
            adrRisk: "Risiko Dasar (Waspadai kenaikan kadar bila ada inhibitor CYP3A4 seperti vorikonazol)",
            monitoring: "Pemantauan kadar trough darah utuh (TDM), kreatinin, K+, Mg2+, dan glukosa darah.",
            pharmacistInterpretation: "Menariknya dalam farmakogenomik tacrolimus, status non-expresser (*3/*3) adalah fenotipe yang paling umum menjadi acuan dosis awal standar label klinis.",
            flowStates: [
              { title: "CYP3A5 *3/*3", detail: "Non-expresser (splicing defect)", status: "normal" },
              { title: "Tanpa Aktivitas CYP3A5", detail: "Metabolisme melalui CYP3A4", status: "normal" },
              { title: "Klirens Standar Referensi", detail: "Kadar trough tercapai sesuai dosis baku", status: "normal" },
              { title: "Dosis Awal Standar + TDM", detail: "Pantau fungsi ginjal & trough", status: "normal" }
            ]
          },
          {
            id: "cyp3a5_1_3",
            label: "CYP3A5 *1/*3",
            phenotype: "Intermediate Metabolizer (Expresser)",
            statusLevel: "caution",
            proteinFunction: "Mengekspresikan CYP3A5 Fungsional (1 Alel)",
            metabolismOrTransport: "Klirens Meningkat",
            exposureOrActivation: "Kadar trough darah cenderung lebih rendah (subterapeutik) pada dosis standar",
            therapeuticResponse: "Risiko Penolakan Akut Awal Bila Dosis Tidak Ditingkatkan",
            adrRisk: "Risiko Subterapeutik Awal (Bila tidak dipandu TDM dan dosis awal lebih tinggi)",
            monitoring: "Tingkatkan dosis awal 1,5–2x dosis standar (maks 0,3 mg/kg/hari) dengan TDM sangat ketat.",
            pharmacistInterpretation: "Alel *1 memulihkan ekspresi CYP3A5 di usus dan hati sehingga klirens tacrolimus lebih cepat. CPIC merekomendasikan peningkatan dosis awal dengan batas aman dan konfirmasi TDM.",
            flowStates: [
              { title: "CYP3A5 *1/*3", detail: "Membawa 1 alel expresser (*1)", status: "caution" },
              { title: "Ekspresi CYP3A5 Aktif", detail: "Metabolisme usus & hati naik", status: "caution" },
              { title: "Klirens Cepat", detail: "Risiko kadar trough rendah di awal", status: "caution" },
              { title: "Dosis Awal 1,5–2x + TDM", detail: "Cegah rejeksi organ dini", status: "caution" }
            ]
          },
          {
            id: "cyp3a5_1_1",
            label: "CYP3A5 *1/*1",
            phenotype: "Extensive Metabolizer (Expresser Penuh)",
            statusLevel: "enhanced",
            proteinFunction: "Ekspresi CYP3A5 Penuh (2 Alel Fungsional)",
            metabolismOrTransport: "Klirens Sangat Meningkat",
            exposureOrActivation: "Risiko tinggi konsentrasi trough subterapeutik pada dosis standar",
            therapeuticResponse: "Memerlukan Dosis Awal Lebih Tinggi + TDM Intensif",
            adrRisk: "Risiko Tinggi Rejeksi Akut Awal Bila Under-Dosing",
            monitoring: "Dosis awal 1,5–2x dosis standar (tidak melebihi 0,3 mg/kg/hari) disertai TDM berkala ketat.",
            pharmacistInterpretation: "Dua alel *1 menghasilkan ekspresi CYP3A5 maksimal sehingga tacrolimus cepat dibersihkan. Penyesuaian dosis awal berbasis genotipe mempercepat pencapaian jendela terapeutik sambil tetap mengandalkan TDM.",
            flowStates: [
              { title: "CYP3A5 *1/*1", detail: "Dua alel expresser (*1/*1)", status: "enhanced" },
              { title: "Ekspresi CYP3A5 Tinggi", detail: "Klirens lintas pertama cepat", status: "enhanced" },
              { title: "Kadar Trough Rendah", detail: "Bila memakai dosis standar", status: "caution" },
              { title: "Naikkan Dosis Awal + TDM", detail: "Maks 0,3 mg/kg/hari + TDM", status: "enhanced" }
            ]
          }
        ]
      }
    ],
    references: ["CPIC CYP3A5 & Tacrolimus Guideline (PMID: 25801146)"]
  },

  "breast-cancer-tamoxifen": {
    mechanismCategory: "Aktivasi Prodrug Endokrin (Prodrug Bioactivation)",
    genes: [
      {
        geneSymbol: "CYP2D6",
        geneRoleNote: "Enzim bioaktivasi tamoxifen menjadi endoxifen aktif",
        flowSteps: ["Genotipe CYP2D6", "Aktivitas Enzim CYP2D6", "Pembentukan Endoxifen", "Rekomendasi Terapi Endokrin"],
        genotypes: [
          {
            id: "tam_nm",
            label: "CYP2D6 *1/*1",
            phenotype: "Normal Metabolizer",
            statusLevel: "normal",
            proteinFunction: "Normal",
            metabolismOrTransport: "Bioaktivasi Endoxifen Normal",
            exposureOrActivation: "Kadar metabolit aktif endoxifen adekuat",
            therapeuticResponse: "Normal (Blokade reseptor estrogen optimal)",
            adrRisk: "Risiko Dasar (Hot flashes, risiko tromboemboli standar)",
            monitoring: "Hindari inhibitor CYP2D6 (paroxetine/fluoxetine) agar tidak terjadi fenokonversi.",
            pharmacistInterpretation: "Dengan CYP2D6 normal, tamoxifen diubah secara efektif menjadi endoxifen. Apoteker tetap harus mencegah interaksi dengan SSRI penghambat kuat CYP2D6.",
            flowStates: [
              { title: "CYP2D6 *1/*1", detail: "Fungsi penuh", status: "normal" },
              { title: "Aktivitas Normal", detail: "4-hidroksilasi efektif", status: "normal" },
              { title: "Endoxifen Optimal", detail: "Afinitas kuat pada ER", status: "normal" },
              { title: "Tamoxifen 20 mg/hari", detail: "Hindari inhibitor CYP2D6", status: "normal" }
            ]
          },
          {
            id: "tam_im",
            label: "CYP2D6 *1/*4 atau *10/*10",
            phenotype: "Intermediate Metabolizer",
            statusLevel: "caution",
            proteinFunction: "Menurun",
            metabolismOrTransport: "Bioaktivasi Endoxifen Menurun",
            exposureOrActivation: "Konsentrasi endoxifen plasma lebih rendah",
            therapeuticResponse: "Potensi Penurunan Efikasi Endokrin",
            adrRisk: "Risiko Rekurensi Meningkat Bila Endoxifen Suboptimal",
            monitoring: "Pertimbangkan inhibitor aromatase (dengan supresi ovarium bila premenopause) atau evaluasi dosis.",
            pharmacistInterpretation: "Penurunan aktivitas CYP2D6 mengurangi kadar endoxifen. Pada pasien pascamenopause atau premenopause dengan supresi ovarium, inhibitor aromatase sering menjadi pilihan lebih disukai.",
            flowStates: [
              { title: "Intermediate Metabolizer", detail: "Aktivitas enzim menurun", status: "caution" },
              { title: "4-Hidroksilasi Menurun", detail: "Konversi endoxifen berkurang", status: "caution" },
              { title: "Endoxifen Lebih Rendah", detail: "Blokade ER kurang maksimal", status: "caution" },
              { title: "Pertimbangkan Aromatase Inhibitor", detail: "Atau evaluasi dosis tamoxifen", status: "caution" }
            ]
          },
          {
            id: "tam_pm",
            label: "CYP2D6 *4/*4",
            phenotype: "Poor Metabolizer",
            statusLevel: "alert",
            proteinFunction: "Tidak Berfungsi",
            metabolismOrTransport: "Bioaktivasi Endoxifen Sangat Menurun",
            exposureOrActivation: "Kadar endoxifen sangat rendah",
            therapeuticResponse: "Menurun Bermakna (Risiko kegagalan pencegahan rekurensi)",
            adrRisk: "Risiko Tinggi Subterapeutik / Kekambuhan Tumor",
            monitoring: "Rekomendasi kuat CPIC untuk beralih ke terapi endokrin alternatif (inhibitor aromatase).",
            pharmacistInterpretation: "Poor Metabolizer gagal menghasilkan endoxifen memadai. CPIC merekomendasikan penggantian dengan inhibitor aromatase (ditambah supresi ovarium pada premenopause).",
            flowStates: [
              { title: "CYP2D6 *4/*4", detail: "Dua alel tidak berfungsi", status: "alert" },
              { title: "Enzim Tidak Aktif", detail: "Jalur bioaktivasi terhambat", status: "alert" },
              { title: "Endoxifen Sangat Rendah", detail: "Efek antiestrogen tidak optimal", status: "alert" },
              { title: "Ganti Aromatase Inhibitor", detail: "Rekomendasi Kuat CPIC", status: "alert" }
            ]
          }
        ]
      }
    ],
    references: ["CPIC CYP2D6 & Tamoxifen 2018 (PMID: 29385237)"]
  },

  "colorectal-irinotecan": {
    mechanismCategory: "Konjugasi Fase II & Detoksifikasi Metabolit Aktif (Phase II Glucuronidation)",
    genes: [
      {
        geneSymbol: "UGT1A1",
        geneRoleNote: "Enzim UDP-glukuronosiltransferase Fase II (detoksifikasi SN-38 menjadi SN-38G)",
        flowSteps: ["Genotipe UGT1A1", "Aktivitas Glukuronidasi UGT1A1", "Klirens Metabolit Aktif SN-38", "Risiko Neutropenia/Diare & Dosis"],
        genotypes: [
          {
            id: "ugt_1_1",
            label: "UGT1A1 *1/*1",
            phenotype: "Normal Metabolizer",
            statusLevel: "normal",
            proteinFunction: "Normal",
            metabolismOrTransport: "Glukuronidasi SN-38 Normal",
            exposureOrActivation: "Detoksifikasi SN-38 menjadi SN-38G berjalan normal",
            therapeuticResponse: "Normal",
            adrRisk: "Risiko Dasar Kemoterapi",
            monitoring: "Pantau ANC dan gejala diare sebelum tiap siklus.",
            pharmacistInterpretation: "Aktivitas UGT1A1 normal menginaktivasi metabolit aktif SN-38 secara efektif melalui konjugasi glukuronida.",
            flowStates: [
              { title: "UGT1A1 *1/*1", detail: "Ekspresi promoter normal", status: "normal" },
              { title: "Glukuronidasi Normal", detail: "Konjugasi SN-38 → SN-38G", status: "normal" },
              { title: "Kadar SN-38 Terkontrol", detail: "Ekskresi bilier baik", status: "normal" },
              { title: "Dosis Standar DPWG", detail: "Pemantauan ANC & diare rutin", status: "normal" }
            ]
          },
          {
            id: "ugt_1_28",
            label: "UGT1A1 *1/*28 atau *1/*6",
            phenotype: "Intermediate Metabolizer",
            statusLevel: "caution",
            proteinFunction: "Menurun Ringan–Moderat",
            metabolismOrTransport: "Glukuronidasi Sedikit Menurun",
            exposureOrActivation: "Peningkatan ringan-moderat paparan SN-38",
            therapeuticResponse: "Normal (Umumnya mentoleransi dosis standar)",
            adrRisk: "Risiko Moderat (Pantau ANC dan diare lambat secara cermat)",
            monitoring: "Menurut DPWG tidak perlu reduksi dosis awal pada *1/*28; pantau ketat toksisitas.",
            pharmacistInterpretation: "Heterozigot *1/*28 atau *1/*6 umumnya masih memiliki kapasitas glukuronidasi cukup untuk memulai dosis standar dengan pemantauan efek samping cermat.",
            flowStates: [
              { title: "UGT1A1 *1/*28", detail: "Satu alel penurunan fungsi", status: "caution" },
              { title: "Glukuronidasi Menurun Ringan", detail: "Masih memadai di awal", status: "caution" },
              { title: "Paparan SN-38 Sedikit Naik", detail: "Perhatikan diare lambat", status: "caution" },
              { title: "Dosis Standar + Pantau", detail: "Sesuai pedoman DPWG", status: "caution" }
            ]
          },
          {
            id: "ugt_28_28",
            label: "UGT1A1 *28/*28 atau *6/*6",
            phenotype: "Poor Metabolizer",
            statusLevel: "alert",
            proteinFunction: "Sangat Menurun",
            metabolismOrTransport: "Glukuronidasi SN-38 Terhambat",
            exposureOrActivation: "Akumulasi metabolit sitotoksik bebas SN-38",
            therapeuticResponse: "Perlu Pengurangan Dosis Awal (DPWG: mulai 70% dosis)",
            adrRisk: "Risiko Tinggi (Neutropenia derajat 3–4 & diare berat)",
            monitoring: "Mulai dengan 70% dosis standar sesuai DPWG/FDA dan pantau ANC, diare, serta hidrasi ketat.",
            pharmacistInterpretation: "Defisiensi UGT1A1 memperlambat glukuronidasi SN-38 sehingga mukosa usus dan sumsum tulang terpapar toksisitas lebih tinggi. DPWG merekomendasikan memulai dengan 70% dosis standar.",
            flowStates: [
              { title: "UGT1A1 *28/*28", detail: "Homozigot defisiensi promoter", status: "alert" },
              { title: "Glukuronidasi Menurun Tajam", detail: "Ekspresi UGT1A1 rendah", status: "alert" },
              { title: "Akumulasi SN-38 Bebas", detail: "Toksisitas usus & sumsum tulang", status: "alert" },
              { title: "Mulai 70% Dosis (DPWG)", detail: "Pantau ANC & siapkan loperamide", status: "alert" }
            ]
          }
        ]
      }
    ],
    references: ["DPWG UGT1A1 & Irinotecan Guideline 2023 (PMID: 36443464)"]
  },

  "abacavir-hypersensitivity": {
    mechanismCategory: "Hipersensitivitas Obat Termediasi Imun (Immune-Mediated Hypersensitivity)",
    genes: [
      {
        geneSymbol: "HLA-B*57:01",
        geneRoleNote: "Molekul MHC Kelas I (bukan enzim metabolisme obat)",
        flowSteps: ["Status HLA-B*57:01", "Celah F-Pocket MHC Kelas I", "Aktivasi Sel T CD8+", "Keamanan Abacavir"],
        genotypes: [
          {
            id: "abv_neg",
            label: "HLA-B*57:01 Negatif",
            phenotype: "Non-Karier",
            statusLevel: "normal",
            proteinFunction: "Normal",
            metabolismOrTransport: "Metabolisme melalui ADH & UGT normal",
            exposureOrActivation: "Tidak terjadi pengikatan spesifik abacavir pada alur F-pocket HLA-B*57:01",
            therapeuticResponse: "Normal (Supresi viral HIV-1)",
            adrRisk: "Risiko Dasar Rendah HSR (Tetap pantau gejala klinis)",
            monitoring: "Edukasi gejala ruam/demam dan pantau HIV RNA serta CD4+.",
            pharmacistInterpretation: "Skrining HLA-B*57:01 negatif memungkinkan penggunaan abacavir dengan risiko HSR imunologis spesifik sangat rendah.",
            flowStates: [
              { title: "HLA-B*57:01 Negatif", detail: "Non-karier", status: "normal" },
              { title: "F-Pocket Tidak Mengikat", detail: "Repertoar peptida tetap utuh", status: "normal" },
              { title: "Tidak Ada Aktivasi Poliklonal", detail: "Toleransi imun terjaga", status: "normal" },
              { title: "Aman Diberikan", detail: "Tetap edukasi gejala HSR", status: "normal" }
            ]
          },
          {
            id: "abv_pos",
            label: "HLA-B*57:01 Positif",
            phenotype: "Karier Positif",
            statusLevel: "alert",
            proteinFunction: "Varian MHC Kelas I yang Mengikat Abacavir",
            metabolismOrTransport: "Tidak Berubah (Mekanisme imunologis, bukan metabolik)",
            exposureOrActivation: "Mengubah repertoar peptida endogen yang dipresentasikan ke sel T CD8+",
            therapeuticResponse: "KONTRAINDIKASI MUTLAK",
            adrRisk: "Risiko Sangat Tinggi (Sindrom hipersensitivitas multisistem berat/fatal)",
            monitoring: "Jangan pernah berikan abacavir; pilih TDF atau TAF.",
            pharmacistInterpretation: "Karier HLA-B*57:01 tidak boleh menerima abacavir karena tingginya risiko sindrom hipersensitivitas imunologis yang mengancam nyawa.",
            flowStates: [
              { title: "HLA-B*57:01 Positif", detail: "Karier alel *57:01", status: "alert" },
              { title: "Abacavir Masuk F-Pocket", detail: "Mengubah peptida endogen", status: "alert" },
              { title: "Aktivasi Sel T Masif", detail: "Inflamasi multisistem berat", status: "alert" },
              { title: "KONTRAINDIKASI MUTLAK", detail: "Ganti ke TAF atau TDF", status: "alert" }
            ]
          }
        ]
      }
    ],
    references: ["CPIC HLA-B & Abacavir 2014 Update (PMID: 24561393)"]
  },

  "depression-escitalopram": {
    mechanismCategory: "Klirens Metabolik Enzim Hepatik (Drug Metabolism)",
    genes: [
      {
        geneSymbol: "CYP2C19",
        geneRoleNote: "Enzim utama N-demetilasi hepatik escitalopram",
        flowSteps: ["Genotipe CYP2C19", "Aktivitas Klirens CYP2C19", "Paparan Plasma Escitalopram", "Respons Terapi & Keamanan QTc"],
        genotypes: [
          {
            id: "esc_nm",
            label: "CYP2C19 *1/*1",
            phenotype: "Normal Metabolizer",
            statusLevel: "normal",
            proteinFunction: "Normal",
            metabolismOrTransport: "Klirens Normal",
            exposureOrActivation: "Kadar plasma escitalopram dalam kisaran terapeutik standar",
            therapeuticResponse: "Normal",
            adrRisk: "Risiko Dasar Efek Samping SSRI",
            monitoring: "Evaluasi respons gejala depresi/ansietas dalam 4–8 minggu.",
            pharmacistInterpretation: "Metabolizer normal dapat memulai dosis standar escitalopram dengan pemantauan klinis rutin.",
            flowStates: [
              { title: "CYP2C19 *1/*1", detail: "Fungsi enzim normal", status: "normal" },
              { title: "Klirens Standar", detail: "N-demetilasi seimbang", status: "normal" },
              { title: "Paparan Terapeutik", detail: "Blokade SERT adekuat", status: "normal" },
              { title: "Dosis Standar", detail: "Pantau respons & tolerabilitas", status: "normal" }
            ]
          },
          {
            id: "esc_um",
            label: "CYP2C19 *17/*17",
            phenotype: "Ultrarapid Metabolizer",
            statusLevel: "caution",
            proteinFunction: "Meningkat",
            metabolismOrTransport: "Klirens Meningkat Cepat",
            exposureOrActivation: "Paparan plasma escitalopram menurun (risiko subterapeutik)",
            therapeuticResponse: "Menurun (Potensi kurangnya perbaikan gejala depresi)",
            adrRisk: "Risiko Kegagalan Terapi",
            monitoring: "Pertimbangkan antidepresan alternatif non-CYP2C19 (mis. sertraline atau antidepresan jalur lain sesuai CPIC) bila respons kurang.",
            pharmacistInterpretation: "Eliminasi terlalu cepat pada Ultrarapid Metabolizer menurunkan kadar plasma escitalopram sehingga CPIC menyarankan mempertimbangkan agen non-CYP2C19.",
            flowStates: [
              { title: "CYP2C19 *17/*17", detail: "Peningkatan transkripsi gen", status: "enhanced" },
              { title: "Klirens Dipercepat", detail: "Eliminasi obat berlangsung cepat", status: "caution" },
              { title: "Paparan Subterapeutik", detail: "Konsentrasi plasma rendah", status: "caution" },
              { title: "Pertimbangkan Alternatif", detail: "Antidepresan non-CYP2C19", status: "caution" }
            ]
          },
          {
            id: "esc_pm",
            label: "CYP2C19 *2/*2",
            phenotype: "Poor Metabolizer",
            statusLevel: "alert",
            proteinFunction: "Tidak Berfungsi",
            metabolismOrTransport: "Klirens Sangat Menurun",
            exposureOrActivation: "Akumulasi paparan plasma escitalopram meningkat bermakna",
            therapeuticResponse: "Meningkat Paparan (Risiko intoleransi & QTc)",
            adrRisk: "Risiko Meningkat (Mual berat, somnolens, pemanjangan interval QTc)",
            monitoring: "Pertimbangkan antidepresan alternatif non-CYP2C19 atau turunkan dosis 50% (maksimal dosis lebih rendah) dan pantau EKG bila perlu.",
            pharmacistInterpretation: "Poor Metabolizer memiliki klirens sangat lambat sehingga paparan plasma meningkat dan berisiko memperpanjang interval QTc jantung.",
            flowStates: [
              { title: "CYP2C19 *2/*2", detail: "Dua alel tidak berfungsi", status: "alert" },
              { title: "Klirens Lambat", detail: "Metabolisme CYP2C19 nihil", status: "alert" },
              { title: "Paparan Plasma Tinggi", detail: "Akumulasi sistemik escitalopram", status: "alert" },
              { title: "Turunkan Dosis 50% / Ganti", detail: "Waspada QTc & efek samping", status: "alert" }
            ]
          }
        ]
      }
    ],
    references: ["CPIC SSRI Antidepressants 2023 Update (PMID: 37032427)"]
  }
};

let simState = {
  diseaseId: "clopidogrel-resistance",
  geneIndex: 0,
  genotypeId: "cyp2c19_1_1",
  compareAId: "cyp2c19_1_1",
  compareBId: "cyp2c19_2_2"
};

function getSupportedSimulatorCount() {
  return Object.keys(SIMULATOR_MODELS).length;
}

function initSimulatorSection() {
  const diseaseSelect = document.getElementById('sim-disease-select');
  if (!diseaseSelect) return;

  // Populate from masterDiseases so all 20 curated + user entries appear, clearly indicating supported vs unavailable
  diseaseSelect.innerHTML = masterDiseases.map(d => {
    const supported = Boolean(SIMULATOR_MODELS[d.id]);
    const tag = supported ? '' : ' [Simulasi Belum Tersedia]';
    return `<option value="${escapeHtml(d.id)}">${escapeHtml(d.name)} — ${escapeHtml(d.geneSymbol)}${tag}</option>`;
  }).join('');

  if (!masterDiseases.some(d => d.id === simState.diseaseId)) {
    simState.diseaseId = masterDiseases[0]?.id || "clopidogrel-resistance";
  }
  diseaseSelect.value = simState.diseaseId;
  handleSimDiseaseChange(simState.diseaseId);
}

function openSimulatorForDisease(diseaseId) {
  switchMainView('simulator');
  const diseaseSelect = document.getElementById('sim-disease-select');
  if (diseaseSelect) {
    diseaseSelect.value = diseaseId;
  }
  handleSimDiseaseChange(diseaseId);
}

function handleSimDiseaseChange(diseaseId) {
  simState.diseaseId = diseaseId;
  simState.geneIndex = 0;

  const disease = masterDiseases.find(d => d.id === diseaseId);
  const model = SIMULATOR_MODELS[diseaseId];

  const medInput = document.getElementById('sim-drug-display');
  const mechBadge = document.getElementById('sim-mechanism-badge');
  const geneSelectWrap = document.getElementById('sim-gene-selector-wrap');
  const geneSelect = document.getElementById('sim-gene-select');
  const unsupportedBox = document.getElementById('sim-unsupported-box');
  const activeResultsWrap = document.getElementById('sim-active-workspace');

  if (medInput && disease) {
    medInput.textContent = disease.drugName;
  }

  if (!model) {
    if (mechBadge) mechBadge.textContent = "Data Simulasi Tidak Tersedia";
    if (geneSelectWrap) geneSelectWrap.classList.add('hidden');
    if (unsupportedBox) {
      unsupportedBox.classList.remove('hidden');
      const pairLabel = disease ? `${disease.name} (${disease.geneSymbol} — ${disease.drugName})` : diseaseId;
      document.getElementById('sim-unsupported-text').textContent =
        `Data simulasi genotipe-ke-fenotipe yang terverifikasi untuk pasangan "${pairLabel}" belum tersedia pada modul simulator saat ini. Untuk menjaga akurasi ilmiah, sistem tidak membuat simulasi atau angka prediksi secara otomatis. Anda tetap dapat meninjau rincian kurasi pada tab Eksplorasi Penyakit.`;
    }
    if (activeResultsWrap) activeResultsWrap.classList.add('hidden');
    return;
  }

  if (unsupportedBox) unsupportedBox.classList.add('hidden');
  if (activeResultsWrap) activeResultsWrap.classList.remove('hidden');
  if (mechBadge) mechBadge.textContent = model.mechanismCategory;

  if (geneSelect && geneSelectWrap) {
    geneSelectWrap.classList.remove('hidden');
    geneSelect.innerHTML = model.genes.map((g, idx) =>
      `<option value="${idx}">${escapeHtml(g.geneSymbol)} — ${escapeHtml(g.geneRoleNote)}</option>`
    ).join('');
    geneSelect.value = "0";
  }

  handleSimGeneChange(0);
}

function handleSimGeneChange(geneIndex) {
  simState.geneIndex = parseInt(geneIndex, 10) || 0;
  const model = SIMULATOR_MODELS[simState.diseaseId];
  if (!model) return;
  const geneObj = model.genes[simState.geneIndex] || model.genes[0];
  if (!geneObj) return;

  const genoCardsContainer = document.getElementById('sim-genotype-cards');
  const compareASelect = document.getElementById('sim-compare-a');
  const compareBSelect = document.getElementById('sim-compare-b');
  const geneRoleDisplay = document.getElementById('sim-gene-role-note');
  const disclaimerNoteEl = document.getElementById('sim-gene-specific-note');

  if (geneRoleDisplay) {
    geneRoleDisplay.textContent = `${geneObj.geneSymbol}: ${geneObj.geneRoleNote}`;
  }
  if (disclaimerNoteEl) {
    if (geneObj.disclaimerNote) {
      disclaimerNoteEl.textContent = geneObj.disclaimerNote;
      disclaimerNoteEl.classList.remove('hidden');
    } else {
      disclaimerNoteEl.classList.add('hidden');
    }
  }

  simState.genotypeId = geneObj.genotypes[0]?.id;
  simState.compareAId = geneObj.genotypes[0]?.id;
  simState.compareBId = (geneObj.genotypes[geneObj.genotypes.length - 1] || geneObj.genotypes[0])?.id;

  if (compareASelect && compareBSelect) {
    const opts = geneObj.genotypes.map(g => `<option value="${escapeHtml(g.id)}">${escapeHtml(g.label)} (${escapeHtml(g.phenotype)})</option>`).join('');
    compareASelect.innerHTML = opts;
    compareBSelect.innerHTML = opts;
    compareASelect.value = simState.compareAId;
    compareBSelect.value = simState.compareBId;
  }

  if (genoCardsContainer) {
    renderSimulatorGenotypeCards(geneObj);
  }
  renderSimulatorResults();
  renderSimulatorComparison();
}

function selectSimGenotype(genotypeId) {
  simState.genotypeId = genotypeId;
  const model = SIMULATOR_MODELS[simState.diseaseId];
  const geneObj = model?.genes[simState.geneIndex];
  if (geneObj) renderSimulatorGenotypeCards(geneObj);
  renderSimulatorResults();
}

function renderSimulatorGenotypeCards(geneObj) {
  const container = document.getElementById('sim-genotype-cards');
  if (!container) return;

  const statusStyles = {
    normal: "border-emerald-500/40 text-emerald-300",
    caution: "border-amber-500/40 text-amber-300",
    alert: "border-rose-500/40 text-rose-300",
    enhanced: "border-cyan-500/40 text-cyan-300"
  };

  container.innerHTML = geneObj.genotypes.map(g => {
    const active = g.id === simState.genotypeId;
    const baseStyle = statusStyles[g.statusLevel] || "border-slate-700 text-slate-300";
    return `
      <button type="button" onclick="selectSimGenotype('${escapeHtml(g.id)}')"
        class="text-left p-3.5 rounded-xl border transition-all ${active ? 'bg-cyan-950/50 border-cyan-400 ring-2 ring-cyan-500/30' : 'bg-[#070b14]/80 border-slate-800 hover:border-slate-600'}">
        <div class="flex items-center justify-between gap-2 mb-1">
          <span class="font-mono font-bold text-xs text-white">${escapeHtml(g.label)}</span>
          <span class="w-2.5 h-2.5 rounded-full ${g.statusLevel === 'normal' ? 'bg-emerald-400' : g.statusLevel === 'caution' ? 'bg-amber-400' : g.statusLevel === 'enhanced' ? 'bg-cyan-400' : 'bg-rose-400'}"></span>
        </div>
        <div class="text-[11px] font-medium ${baseStyle}">${escapeHtml(g.phenotype)}</div>
      </button>
    `;
  }).join('');
}

function renderSimulatorResults() {
  const disease = masterDiseases.find(d => d.id === simState.diseaseId);
  const model = SIMULATOR_MODELS[simState.diseaseId];
  const geneObj = model?.genes[simState.geneIndex];
  const geno = geneObj?.genotypes.find(g => g.id === simState.genotypeId) || geneObj?.genotypes[0];
  if (!disease || !model || !geneObj || !geno) return;

  // Render 2D Interactive Biological Flow Diagram
  const flowEl = document.getElementById('sim-2d-flowchart');
  if (flowEl && geno.flowStates) {
    const badgeColor = {
      normal: 'border-emerald-500/60 bg-emerald-950/35 text-emerald-300',
      caution: 'border-amber-500/60 bg-amber-950/35 text-amber-300',
      alert: 'border-rose-500/60 bg-rose-950/35 text-rose-300',
      enhanced: 'border-cyan-500/60 bg-cyan-950/35 text-cyan-300'
    };
    const dotColor = {
      normal: 'bg-emerald-400',
      caution: 'bg-amber-400',
      alert: 'bg-rose-400',
      enhanced: 'bg-cyan-400'
    };

    flowEl.innerHTML = geno.flowStates.map((step, i) => {
      const stepLabel = geneObj.flowSteps[i] || `Tahap ${i + 1}`;
      const arrowHtml = i < geno.flowStates.length - 1
        ? `<div class="hidden md:flex items-center justify-center text-cyan-400 px-1 shrink-0">
             <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
           </div>
           <div class="flex md:hidden items-center justify-center text-cyan-400 py-1">
             <svg class="w-4 h-4 rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
           </div>`
        : '';
      return `
        <div class="flex-1 min-w-0 p-3.5 rounded-xl border ${badgeColor[step.status] || badgeColor.normal} transition-all">
          <div class="flex items-center justify-between gap-1.5 mb-1">
            <span class="text-[10px] font-mono uppercase opacity-80">${escapeHtml(stepLabel)}</span>
            <span class="w-2 h-2 rounded-full ${dotColor[step.status] || dotColor.normal}"></span>
          </div>
          <div class="font-heading font-bold text-xs text-white mb-0.5">${escapeHtml(step.title)}</div>
          <div class="text-[11px] opacity-90 leading-snug">${escapeHtml(step.detail)}</div>
        </div>
        ${arrowHtml}
      `;
    }).join('');
  }

  // Render Structured Simulation Output Cards
  document.getElementById('sim-out-condition').textContent = disease.name;
  document.getElementById('sim-out-drug').textContent = disease.drugName;
  document.getElementById('sim-out-gene').textContent = geneObj.geneSymbol;
  document.getElementById('sim-out-genotype').textContent = geno.label;
  document.getElementById('sim-out-phenotype').textContent = geno.phenotype;
  document.getElementById('sim-out-protein').textContent = geno.proteinFunction;
  document.getElementById('sim-out-metabolism').textContent = geno.metabolismOrTransport;
  document.getElementById('sim-out-exposure').textContent = geno.exposureOrActivation;
  document.getElementById('sim-out-response').textContent = geno.therapeuticResponse;
  document.getElementById('sim-out-adr').textContent = geno.adrRisk;
  document.getElementById('sim-out-monitoring').textContent = geno.monitoring;
  document.getElementById('sim-out-interpretation').textContent = geno.pharmacistInterpretation;

  const refsEl = document.getElementById('sim-out-references');
  if (refsEl) {
    const refs = disease.references || [];
    refsEl.innerHTML = refs.map(r => `
      <a href="${sanitizeUrl(r.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-500/60 text-[11px] text-cyan-300 transition">
        <span>${escapeHtml(r.title)} (${escapeHtml(r.year)})</span>
        ${r.pmid && r.pmid !== 'Not Applicable' ? `<span class="font-mono text-[10px] text-slate-400">PMID: ${escapeHtml(r.pmid)}</span>` : ''}
      </a>
    `).join('');
  }
}

function handleSimCompareChange() {
  const aEl = document.getElementById('sim-compare-a');
  const bEl = document.getElementById('sim-compare-b');
  if (aEl) simState.compareAId = aEl.value;
  if (bEl) simState.compareBId = bEl.value;
  renderSimulatorComparison();
}

function renderSimulatorComparison() {
  const model = SIMULATOR_MODELS[simState.diseaseId];
  const geneObj = model?.genes[simState.geneIndex];
  const tbody = document.getElementById('sim-comparison-tbody');
  if (!geneObj || !tbody) return;

  const pA = geneObj.genotypes.find(g => g.id === simState.compareAId) || geneObj.genotypes[0];
  const pB = geneObj.genotypes.find(g => g.id === simState.compareBId) || geneObj.genotypes[geneObj.genotypes.length - 1];
  if (!pA || !pB) return;

  const badgeFor = (status) => {
    if (status === 'normal') return 'text-emerald-300 bg-emerald-950/40 border-emerald-800/60';
    if (status === 'caution') return 'text-amber-300 bg-amber-950/40 border-amber-800/60';
    if (status === 'enhanced') return 'text-cyan-300 bg-cyan-950/40 border-cyan-800/60';
    return 'text-rose-300 bg-rose-950/40 border-rose-800/60';
  };

  const rows = [
    { label: "Genotipe / Varian", a: pA.label, b: pB.label, highlight: true },
    { label: "Fenotipe / Status Biomarker", a: pA.phenotype, b: pB.phenotype, badge: true },
    { label: "Fungsi Enzim atau Protein", a: pA.proteinFunction, b: pB.proteinFunction },
    { label: "Metabolisme / Transpor / Imun", a: pA.metabolismOrTransport, b: pB.metabolismOrTransport },
    { label: "Paparan / Aktivasi Obat", a: pA.exposureOrActivation, b: pB.exposureOrActivation },
    { label: "Respons Terapeutik Diharapkan", a: pA.therapeuticResponse, b: pB.therapeuticResponse },
    { label: "Potensi Risiko Toksisitas / ADR", a: pA.adrRisk, b: pB.adrRisk },
    { label: "Pertimbangan Klinis & Pemantauan", a: pA.monitoring, b: pB.monitoring }
  ];

  tbody.innerHTML = rows.map(r => `
    <tr class="hover:bg-slate-800/30 transition">
      <td class="py-2.5 px-3 font-medium text-slate-300 w-1/4">${escapeHtml(r.label)}</td>
      <td class="py-2.5 px-3 ${r.highlight ? 'font-mono font-bold text-white' : 'text-slate-200'} w-[37.5%]">
        ${r.badge ? `<span class="inline-block px-2 py-0.5 rounded border text-[11px] font-semibold ${badgeFor(pA.statusLevel)}">${escapeHtml(r.a)}</span>` : escapeHtml(r.a)}
      </td>
      <td class="py-2.5 px-3 ${r.highlight ? 'font-mono font-bold text-white' : 'text-slate-200'} w-[37.5%]">
        ${r.badge ? `<span class="inline-block px-2 py-0.5 rounded border text-[11px] font-semibold ${badgeFor(pB.statusLevel)}">${escapeHtml(r.b)}</span>` : escapeHtml(r.b)}
      </td>
    </tr>
  `).join('');
}
