---
name: pharmacogenomics-specialist
description: Clinical pharmacogenomics and medicinal chemistry specialist skill guiding evidence-based gene-drug interactions, CPIC/DPWG/PharmGKB guidelines, phenotype categorization, and educational pharmacy interpretation.
---

# 🧬 Pharmacogenomics & Medicinal Chemistry Specialist

Skill ini menyediakan kerangka keilmuan farmakogenomik klinis, klasifikasi peran gen, dan interpretasi kimia medisinal untuk platform edukasi mahasiswa farmasi **GenePharm Explorer**, berdasarkan pedoman konsorsium resmi **CPIC** (*Clinical Pharmacogenetics Implementation Consortium*), **DPWG** (*Dutch Pharmacogenetics Working Group*), **ClinPGx / PharmGKB**, **PubChem**, dan **Open Targets**.

---

## 🎯 1. Prinsip Ilmiah & Batasan Edukasi

1. **Platform Edukasi, Bukan Alat Peresepan**: GenePharm Explorer dirancang untuk pembelajaran mekanistik mahasiswa farmasi dan tidak menghasilkan rekomendasi dosis individual atau keputusan terapi pasien.
2. **Pemisahan Peran Biologis Gen**:
   - **Gen Metabolisme Obat**: `CYP2C19`, `CYP2C9`, `CYP2D6`, `CYP2B6`, `CYP3A5`, `DPYD`, `TPMT`, `NUDT15`, `UGT1A1`.
   - **Gen Transporter Obat**: `SLCO1B1` (OATP1B1).
   - **Target Obat / Jalur Biologis**: `VKORC1`, `CFTR`, `BRCA1/BRCA2`.
   - **Penanda Hipersensitivitas Imun (MHC)**: `HLA-B*57:01`, `HLA-B*15:02`, `HLA-B*58:01`.
   - **Kerentanan Toksisitas Oksidatif**: `G6PD`.
3. **Kejujuran Sumber & Data Provenance**:
   - Selalu bedakan *Curated Data*, *Live API Data*, *Cached API Data*, dan *User-Added Data (Not Yet Verified)*.
   - Gunakan tampilan kualitatif tervalidasi saat nilai numerik spesifik populasi tidak tersedia; jangan pernah mengarang rsID, persentase efikasi, atau angka probabilitas klinis.
4. **Nomenklatur Genetik Standar**:
   - Gunakan simbol gen HUGO resmi (`CYP2C19`, `SLCO1B1`, `HLA-B`), notasi star-allele standar (`*1/*2`, `*17/*17`), resolusi HLA empat digit (`HLA-B*57:01`), dan rsID dbSNP terverifikasi (atau `"Not Applicable"` untuk pengetikan MHC / duplikasi gen seperti `CYP2D6*1xN`).

---

## 🔬 2. Catatan Akurasi Klinis Kunci

- **Clopidogrel & `CYP2C19*17` (CPIC 2022, DOI: `10.1002/cpt.2526`)**: Pembawa fenotipe Rapid (`*1/*17`) dan Ultrarapid Metabolizer (`*17/*17`) memiliki pembentukan metabolit aktif lebih tinggi dan reaktivitas trombosit lebih rendah, **namun bukti klinis CPIC 2022 tidak menetapkan peningkatan risiko perdarahan klinis bermakna dibanding Normal Metabolizer**; clopidogrel dosis standar direkomendasikan (*Strong*) pada ACS/PCI.
- **Warfarin (`VKORC1` & `CYP2C9`, CPIC 2017, DOI: `10.1002/cpt.668`)**: `VKORC1 -1639G>A` menurunkan ekspresi enzim target (sensitivitas farmakodinamik), sedangkan `CYP2C9*2/*3` menurunkan klirens metabolik S-warfarin (farmakokinetik). Penilaian terapi juga dipengaruhi faktor klinis, obat pendamping, `CYP4F2`, serta pemantauan INR.
- **Efavirenz (`CYP2B6`, CPIC 2019, DOI: `10.1002/cpt.1477`)**: `CYP2B6` Intermediate (`*1/*6`) dan Poor Metabolizer (`*6/*6`, `*6/*18`) mengalami peningkatan konsentrasi plasma dan risiko efek samping SSP; CPIC (*Moderate*) menyarankan pertimbangan dosis 400 mg/hari (IM) atau 400/200 mg/hari / alternatif non-efavirenz (PM), sedangkan Rapid/Ultrarapid tetap memulai 600 mg/hari (*Strong*).
- **Tiopurin (`TPMT` & `NUDT15`, CPIC 2018 & 2025 Update, DOI: `10.1002/cpt.1304` / `10.1002/cpt.70209`)**: `TPMT` memetilasi tiopurin di jalur hulu, sedangkan `NUDT15` menghidrolisis metabolit aktif 6-TGTP di jalur hilir. Indikasi malignan (ALL) dibedakan dari non-malignan (IBD).
- **Irinotecan (`UGT1A1`)**: Berpedoman pada **DPWG** dan **FDA Label** (bukan CPIC saat ini).
- **Olaparib (`BRCA1/BRCA2`)**: Biomarker seleksi terapi target (*synthetic lethality*) berdasarkan label FDA dan uji klinis (OlympiAD / SOLO1), bukan pedoman CPIC.
