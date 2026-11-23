# 📋 TASK BREAKDOWN — GenePharm Explorer (V2 Implementation)

Dokumen ini memuat peta jalan (*roadmap*) dan pembagian tugas bertahap (*step-by-step task breakdown*) untuk menyempurnakan platform **GenePharm Explorer** berdasarkan dokumen `implementation-plan-genepharm-v2.md`.

---

## 📌 Status Pelacakan Proyek (Project Tracker) — 100% Selesai

- [x] **Fase 0: Setup & Initial Push** *(Selesai)*
  - [x] Simpan kode terbaru ke `index.html`
  - [x] Dokumentasi dasar pada `README.md`
  - [x] Inisialisasi Git & hubungkan ke GitHub `wooharam-jason/GenePharm`
  - [x] Push commit perdana ke branch `main`
- [x] **Fase 1: State Management & Data Persistence (`localStorage`)** *(Selesai)*
  - [x] **Tugas 1.1: Sinkronisasi Otomatis `localStorage`** (`genepharm_master_db_v2`)
  - [x] **Tugas 1.2: Tombol Reset ke Standar Klinis** (7 Penyakit Acuan CPIC)
  - [x] **Tugas 1.3: Ekspor & Impor Database (JSON Backup)**
- [x] **Fase 2: Peningkatan Engine Kanvas Struktur Kimia 2D Skeletal** *(Selesai)*
  - [x] **Tugas 2.1: Implementasi Struktur 2D Olaparib** (Phthalazinone + Piperazine + Cyclopropane)
  - [x] **Tugas 2.2: Implementasi Struktur 2D Ivacaftor (Kalydeco)** (Quinolone + Di-tert-butylphenol)
  - [x] **Tugas 2.3: Implementasi Struktur 2D Simvastatin** (Decalin + Ester Dimethylbutyrate + Lakton)
  - [x] **Tugas 2.4: Implementasi Struktur 2D Abacavir** (Purine Diaminopurine + Cyclopentenyl)
- [x] **Fase 3: Peningkatan UI/UX & Modal Input Kustom** *(Selesai)*
  - [x] **Tugas 3.1: Template Input Cepat (*Preset Templates*) pada Modal** (SSRI, Allopurinol, Irinotecan)
  - [x] **Tugas 3.2: Sistem Notifikasi Toast Interaktif** (Success, Error, Info)
  - [x] **Tugas 3.3: Shortcut Keyboard & Indikator Pencarian Cerdas** (ESC, Debounce 120ms, Clear Button)
- [x] **Fase 4: Penguatan Format Laporan (*Clinical Dossier Print Engine*)** *(Selesai)*
  - [x] **Tugas 4.1: Styling Cetak `@media print` A4 Formal** (Kop resmi real-time, zero-clutter web navigation, tanda tangan & disclaimer etis)
- [x] **Fase 5: Pengujian, Validasi Klinis, UI Modern & Custom Skill** *(Selesai)*
  - [x] **Tugas 5.1: Audit Bebas Asteris Alel Klinis** (0 raw asterisks, format standar `Alel 1`, `Alel 2`, dll.)
  - [x] **Tugas 5.2: Uji Responsivitas Multi-Perangkat** (Mobile <640px, Tablet, Desktop 12-kolom)
  - [x] **Tugas 5.3: Validasi Sintaks JavaScript & Konsistensi State** (0 runtime console error)
  - [x] **Tugas 5.4: Custom Skill Spesialis Farmakogenomik** (`.agent/skills/pharmacogenomics-specialist/SKILL.md`)
  - [x] **Tugas 5.5: Perombakan UI Modern & Pengayaan Farmakologi Klinis** (MoA mendalam, matriks fenotipe, interaksi obat & pemantauan TDM)

---

## 🚀 Fase 1: State Management & Data Persistence (`localStorage`)
*Tujuan: Memastikan data penyakit kustom yang ditambahkan oleh pengguna tidak hilang saat halaman di-refresh, serta mendukung pencadangan data.*

- [x] **Tugas 1.1: Sinkronisasi Otomatis `localStorage`** *(Selesai)*
  - Konstanta key storage: `genepharm_master_db_v2`.
  - Fungsi `initDatabase()` memuat data tersimpan atau menginisialisasi dengan `DEFAULT_CPIC_DISEASES`.
  - Fungsi `saveDatabase()` otomatis menyimpan perubahan array saat penambahan penyakit baru.
- [x] **Tugas 1.2: Tombol Reset ke Standar Klinis** *(Selesai)*
  - Tombol "Reset Standar" pada header dengan dialog konfirmasi pengamanan sebelum reset dijalankan.
- [x] **Tugas 1.3: Ekspor & Impor Database (JSON Backup)** *(Selesai)*
  - Tombol "Ekspor JSON" menghasilkan file `GenePharm_Database_YYYY-MM-DD.json`.
  - File picker "Impor JSON" membaca dan memvalidasi skema data serta merender ulang katalog secara instan.

---

## 🧪 Fase 2: Peningkatan Engine Kanvas Struktur Kimia 2D Skeletal
*Tujuan: Memberikan visualisasi rumus rangka 2D spesifik khas farmakope untuk seluruh obat bawaan tanpa mengandalkan representasi generik.*

- [x] **Tugas 2.1: Implementasi Struktur 2D Olaparib** *(Selesai)*
  - Kerangka bisiklik *phthalazinone* dengan substituen *fluorobenzyl* dan *piperazine-cyclopropanecarbonyl*.
  - Pewarnaan atom hetero: Nitrogen ($N$ cyan), Oksigen ($O$ rose), Fluorin ($F$ mint/emerald).
- [x] **Tugas 2.2: Implementasi Struktur 2D Ivacaftor (Kalydeco)** *(Selesai)*
  - Kerangka *quinolone-carboxamide* tersubstitusi *di-tert-butylphenol*.
- [x] **Tugas 2.3: Implementasi Struktur 2D Simvastatin** *(Selesai)*
  - Sistem cincin heksahidronaftalena (*decalin core*) dengan rantai samping ester *dimethylbutyrate* dan cincin lakton terhidrolisis.
- [x] **Tugas 2.4: Implementasi Struktur 2D Abacavir** *(Selesai)*
  - Cincin purina diaminopurin dengan substituen siklopropilamino dan cincin siklopentenil.

---

## 🎨 Fase 3: Peningkatan UI/UX & Modal Input Kustom
*Tujuan: Mempermudah pengguna mengisi data klinis baru secara cepat dan akurat.*

- [x] **Tugas 3.1: Template Input Cepat (*Preset Templates*) pada Modal** *(Selesai)*
  - 3 tombol template preset pada modal:
    - *Depresi Mayor / SSRI* (`CYP2C19 / CYP2D6` - Escitalopram)
    - *Sindrom Stevens-Johnson* (`HLA-B 5801` - Allopurinol)
    - *Toksisitas Mielosupresi* (`UGT1A1` - Irinotecan)
- [x] **Tugas 3.2: Sistem Notifikasi Toast Interaktif** *(Selesai)*
  - Toast notification visual (sukses, error, info) pada setiap operasi mutasi data.
- [x] **Tugas 3.3: Shortcut Keyboard & Indikator Pencarian Cerdas** *(Selesai)*
  - Tombol `ESC` untuk mereset kata kunci pencarian.
  - Tombol silang (*clear button*) pada kolom pencarian saat input terisi.
  - *Debounce* input 120ms untuk memastikan transisi filter kartu berjalan mulus.

---

## 📄 Fase 4: Penguatan Format Laporan (*Clinical Dossier Print Engine*)
*Tujuan: Menjamin hasil cetak A4 memiliki standar rekam medis dan publikasi penelitian yang rapi.*

- [x] **Tugas 4.1: Styling Cetak `@media print` A4 Formal** *(Selesai)*
  - Sembunyikan seluruh tombol navigasi, search bar, dan modal saat mode print aktif (`.no-print`).
  - Tampilkan kop resmi dossier dengan tanggal real-time, No. Dokumen, dan status verifikasi.
  - Pastikan grafik respons dosis Chart.js dan kanvas kimia 2D tercetak tajam tanpa terpotong (*page-break-inside: avoid*).
  - Sertakan kolom tanda tangan apoteker penanggung jawab, pengkaji klinis, dan disclaimer etis/medikolegal.

---

## 🔍 Fase 5: Pengujian, Validasi Klinis, UI Modern & Skill Spesialis
*Tujuan: Memastikan integritas data farmakogenomik tingkat klinis, tampilan UI mutakhir, dan dokumentasi skill berbasis CPIC/PharmGKB.*

- [x] **Tugas 5.1: Uji Bebas Asteris Alel** *(Selesai)*
  - Verifikasi seluruh teks alel (seperti `CYP2C19 Alel 2`, `CYP2C9 Alel 1/2`) tidak mengandung asteris mentah.
  - Implementasi fungsi sanitasi `formatAlleleName()`.
- [x] **Tugas 5.2: Uji Responsivitas Multi-Device** *(Selesai)*
  - Uji tata letak pada resolusi smartphone (< 640px), tablet (< 1024px), dan layar lebar desktop (> 1280px).
- [x] **Tugas 5.3: Validasi Sintaks JavaScript** *(Selesai)*
  - 0 error pada konsol browser (`SyntaxError`, `TypeError`, atau `ReferenceError`).
- [x] **Tugas 5.4: Custom Skill `.agent/skills/pharmacogenomics-specialist/SKILL.md`** *(Selesai)*
  - Berisi peran spesialis farmakogenomik klinis dan kimia medisinal berbasis CPIC dan PharmGKB.
- [x] **Tugas 5.5: Perombakan UI & Pengayaan Farmakologi Klinis** *(Selesai)*
  - Desain kartu elevated modern dengan rounded corners (`rounded-2xl`), soft shadows, dan aksen cyan/teal kontras tinggi.
  - Pengayaan field MoA molekuler, fungsi fisiologis enzim, matriks klasifikasi fenotipe metabolisme lengkap, peringatan interaksi obat (DDI), dan parameter pemantauan laboratorium/gejala apoteker.

---

## 📈 Alur Eksekusi Bertahap

```mermaid
flowchart TD
    F0["Fase 0: Setup & Git Push"] --> F1["Fase 1: State & localStorage"]
    F1 --> F2["Fase 2: Kanvas 2D Kimia Presisi"]
    F2 --> F3["Fase 3: Modal Preset & Toast"]
    F3 --> F4["Fase 4: Clinical Dossier Print Engine"]
    F4 --> F5["Fase 5: Validasi, UI Modern & Skill"]
```
