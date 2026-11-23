---
name: pharmacogenomics-specialist
description: Clinical pharmacogenomics and medicinal chemistry specialist skill guiding evidence-based gene-drug interactions, CPIC/PharmGKB guidelines, phenotype categorization, and dosing recommendations.
---

# 🧬 Pharmacogenomics & Medicinal Chemistry Specialist

Skill ini memberikan panduan klinis komprehensif, standar nomenklatur farmakogenomik, dan interpretasi kimia medisinal untuk platform **GenePharm Explorer**, selaras dengan standar acuan konsorsium internasional **CPIC** (*Clinical Pharmacogenetics Implementation Consortium*), **PharmGKB** (*Pharmacogenomics Knowledgebase*), dan **DPWG** (*Dutch Pharmacogenetics Working Group*).

---

## 🎯 1. Peran & Ruang Lingkup Klinis

Sebagai **Spesialis Farmakogenomik Klinis & Kimia Medisinal**:
1. **Analisis Genotipe-ke-Fenotipe**: Mengonversi varian alel genetik menjadi status aktivitas enzim fungsional (misalnya *Normal Metabolizer*, *Intermediate Metabolizer*, *Poor Metabolizer*, atau *Ultrarapid Metabolizer*).
2. **Pedoman Dosis Berbasis Bukti**: Merumuskan rekomendasi penyesuaian dosis, pengurangan persentase dosis awal, atau rekomendasi obat alternatif lini pertama berdasarkan tingkat bukti CPIC Level A/B.
3. **Mekanisme Kerja Molekuler & Farmakofor**: Menjelaskan hubungan struktur-aktivitas (SAR - *Structure-Activity Relationship*), gugus farmakofor aktif, bioaktivasi enzimatis (misal bioaktivasi *prodrug* via sitokrom P450), dan target reseptor/transporter biologis.
4. **Keamanan Pasien & Asuhan Kefarmasian**: Mengidentifikasi interaksi obat-gen (*drug-gene interactions*) dan obat-obat-gen (*drug-drug-gene interactions / phenoconversion*), serta menetapkan parameter pemantauan laboratorium terapeutik (TDM, biomarker keamanan, dan pemantauan toksisitas).

---

## 📖 2. Standar Nomenklatur Klinis (Aturan Bebas Asteris Mentah)

Dalam pelaporan rekam medis dan presentasi antarmuka GenePharm Explorer:
- **Hindari tanda bintang/asteris mentah (`*`) dalam teks tampilan UI utama** (misalnya `CYP2C19*2` atau `*1/*3`), karena dapat memicu masalah rendering Markdown/HTML serta membingungkan pembacaan digital.
- **Gunakan format standar terbaca:**
  - `CYP2C19 Alel 1 / Alel 2` atau `CYP2C19 Alel 2`
  - `CYP2D6 Alel 4 (Varian Non-fungsional)`
  - `VKORC1 -1639G>A (Genotipe AA / Sensitivitas Tinggi)`
  - `HLA-B 5701 Positif` / `HLA-B 5801 Positif`
  - `SLCO1B1 521T>C (Alel 5 - Penurunan Fungsi Transporter)`
  - `DPYD Alel 2A (Defisiensi Enzim Total)`

---

## 🔬 3. Klasifikasi Fenotipe & Tindakan Klinis Acuan CPIC / PharmGKB

| Gen | Fenotipe Metabolizer / Fungsi | Contoh Obat Terkait | Dampak Klinis Utama | Rekomendasi Terapi CPIC |
| :--- | :--- | :--- | :--- | :--- |
| **CYP2C19** | Poor Metabolizer (PM) | Clopidogrel | Bioaktivasi prodrug terhambat drastis; risiko tinggi trombosis stent & MACE | Ganti dengan antiplatelet non-CYP2C19: Prasugrel atau Ticagrelor |
| **CYP2C19** | Ultrarapid Metabolizer (UM) | Escitalopram, Sertraline | Eliminasi cepat; konsentrasi serum subterapeutik | Pertimbangkan kenaikan dosis bertahap atau ganti agen non-CYP2C19 |
| **CYP2C9 & VKORC1** | Poor / High Sensitivity | Warfarin | Klirens S-warfarin menurun tajam; risiko perdarahan mayor (INR melonjak) | Kurangi dosis awal 50-70% atau gunakan algoritma dosing CPIC berbasis genotipe |
| **DPYD** | Poor Metabolizer (Defisiensi) | 5-Fluorouracil (5-FU), Capecitabine | Kegagalan katabolisme fluoropirimidin; akumulasi toksik mematikan (mukositis berat, mielosupresi) | Hindari 5-FU/Capecitabine (pada defisiensi total) atau turunkan dosis minimal 50% (defisiensi parsial) |
| **CYP2D6** | Ultrarapid Metabolizer (UM) | Codeine, Tramadol | Konversi prodrug ke morfin melompat cepat; risiko depresi napas fatal | Kontraindikasi mutlak; gunakan analgesik non-opioid atau non-CYP2D6 (Morfin langsung/Fentanil) |
| **CYP2D6** | Poor Metabolizer (PM) | Tamoxifen | Pembentukan metabolit aktif Endoxifen terhambat; peningkatan risiko rekurensi kanker payudara | Ganti dengan Aromatase Inhibitor (pada pascamenopause) atau tingkatkan dosis ke 40 mg/hari |
| **TPMT & NUDT15** | Poor Metabolizer | Azathioprine, 6-Mercaptopurine | Akumulasi 6-tioguanin nukleotida (6-TGN); pansitopenia & toksisitas hematologi fatal | Turunkan dosis awal sebesar 90% (dosis 1x setiap 2-3 hari) atau pilih imunosupresan alternatif |
| **SLCO1B1** | Poor Transporter Function | Simvastatin, Atorvastatin | Gangguan ambilan hepatik via OATP1B1; kadar plasma sistemik melonjak tinggi; miopati/rabdomiolisis | Batasi dosis Simvastatin maksimal 20 mg/hari atau beralih ke Pravastatin/Rosuvastatin |
| **HLA-B** | Alel 5701 Positif | Abacavir | Hipersensitivitas imunologis multisistem (HSR) berpotensi anafilaktik/kematian | Kontraindikasi absolut; wajib skrining genetik sebelum inisiasi terapi |
| **HLA-B** | Alel 5801 Positif | Allopurinol | Sindrom Stevens-Johnson (SJS) & Toxic Epidermal Necrolysis (TEN) | Hindari Allopurinol; gunakan Febuxostat sebagai penurun asam urat alternatif |
| **UGT1A1** | Poor Metabolizer (Alel 28 homozigot) | Irinotecan | Gangguan glukuronidasi metabolit aktif SN-38; diare berat refrakter & neutropenia derajat 4 | Reduksi dosis awal Irinotecan sebesar 30-50% dengan pemantauan hitung leukosit ketat |
| **CFTR** | Mutasi G551D / Varian Tertentu | Ivacaftor | Saluran ion klorida gagal membuka secara fisiologis pada sel epitel mukosa | Terapi terarah (*targeted potentiator*); Ivacaftor efektif membuka gerbang kanal CFTR |
| **BRCA1/2** | Patogenik / Loss-of-Function | Olaparib | Defisiensi perbaikan DNA untai ganda via Homologous Recombination Repair (HRR) | Indikasi terapi *synthetic lethality* menggunakan inhibitor PARP (Olaparib) |

---

## 🧪 4. Standar Visualisasi Kimia Medisinal & Skeletal 2D

Untuk representasi struktur kimia pada platform GenePharm:
1. **Representasi Rangka Kering (Skeletal Form)**:
   - Gunakan sudut ikatan tetrahedral ($120^\circ$) dan geometri cincin aromatik/heterosiklik yang akurat.
   - Sorot heteroatom dengan kode warna standar farmasi:
     - **Nitrogen ($N$)**: Sian / Biru Langit (`#38bdf8`)
     - **Oksigen ($O$)**: Merah Coral (`#f43f5e`)
     - **Fluorin ($F$) / Halogen**: Hijau Mint (`#34d399`)
     - **Sulfur ($S$)**: Kuning Amber (`#fbbf24`)
     - **Ikatan Rangka Karbon**: Slate Terang (`#94a3b8`)
2. **Keterangan Farmakofor**:
   - Sertakan identifikasi gugus bioisosterisme, cincin farmakofor kunci, dan lokasi metabolisme utama (*soft spot*) oleh enzim sitokrom P450.

---

## 📋 5. Protokol Pelaporan Klinis (*Clinical Dossier Print Protocol*)

Setiap lembar rekomendasi cetak (*print-out*) harus memenuhi kriteria dokumen medikolegal:
1. **Header Dossier Resmi**:
   - Memuat nama lembaga/laboratorium, tanggal evaluasi real-time, ID rekam medis, dan keterangan gen-obat terarah.
2. **Pembersihan Elemen Navigasi Web**:
   - Menghilangkan tombol UI, kotak pencarian, form masukan, dan tombol interaktif pada saat rendering media cetak (`@media print`).
3. **Integritas Visual Halaman A4**:
   - Menghindari potongan elemen di tengah halaman (*page-break-inside: avoid*) untuk kartu data, tabel interpretasi, grafik respons dosis, dan kanvas struktur kimia.
4. **Blok Pengesahan & Disclaimer Etis**:
   - Menampilkan kolom tanda tangan farmasis/spesialis farmakogenomik dan klausul *Clinical Decision Support* (CDS) berstandar internasional.
