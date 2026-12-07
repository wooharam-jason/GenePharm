# Kimia Medisinal, Sifat Molekuler & Panduan Platform GenePharm

## Deskriptor Fisikokimia & Kimia Medisinal Utama
- **Rumus Molekul & Massa Molar (MW)**: Menunjukkan komposisi unsur dan ukuran molekul (g/mol atau Da). Menurut **Aturan Lipinski (*Rule of 5*)**, obat molekul kecil oral umumnya memiliki `MW <= 500 Da`.
- **XLogP3 (Lipofilisitas / Koefisien Partisi)**: Estimasi koefisien partisi oktanol–air (`log P`) yang menggambarkan keseimbangan permeabilitas membran dan kelarutan air (`LogP <= 5` menurut Lipinski).
- **Donor (HBD) & Akseptor Ikatan Hidrogen (HBA)**: Jumlah gugus donor `-OH`/`-NH` (`<= 5`) dan atom akseptor `N`/`O` (`<= 10`) yang memengaruhi kelarutan, difusi membran, dan afinitas ikatan pada sisi aktif enzim.
- **SMILES**: Notasi teks standar yang merepresentasikan konektivitas atom, aromatisitas, orde ikatan, dan stereokimia molekul obat.
- **Konformasi Molekul 3D & Warna CPK**: Model interaktif *Ball-and-Stick* 3D di GenePharm menggunakan konformer PubChem dengan warna CPK standar: Karbon (abu gelap), Hidrogen (putih), Oksigen (merah), Nitrogen (biru), Sulfur (kuning), Fluor (hijau muda), Klor (hijau), Fosfor (oranye).
- **Molekul Kecil vs Biologik**: Obat molekul kecil (seperti 5-fluorouracil atau clopidogrel) memiliki SMILES dan struktur 3D PubChem, sedangkan obat biologik makromolekul seperti **Rasburicase** (enzim rekombinan ~34 kDa per subunit) tidak memiliki SMILES molekul kecil.

## Kemampuan Platform GenePharm Explorer
1. **Basis Data Gen & Obat (`database.html`)**: 20 monograf farmakogenomik klinis terkurasi pada 6 area terapi dengan pencarian, filter kategori, pengurutan dinamis, penampil struktur 3D interaktif, profil kualitatif genotipe, sinkronisasi API 3-lapis (**PubChem PUG REST**, **Open Targets GraphQL v4**, **CPIC REST API**), entri kustom, ekspor/impor JSON, dan cetak dossier klinis A4.
2. **Simulator Pasien Virtual (`simulator.html`)**: Simulator mekanistik interaktif untuk 20 pasangan gen–obat dengan diagram jalur biologis 2D, interpretasi edukatif farmasis, dan perbandingan berdampingan dua profil pasien hipotetis.
3. **Pusat Pengetahuan & Pembelajaran Interaktif (`knowledge.html`)**: Pengantar dasar farmakogenomik, 24 soal kuis interaktif (Dasar, Menengah, Lanjutan) lengkap dengan pembahasan dan miskonsepsi kunci, serta 10 studi kasus klinis fiktif lintas spesialisasi.
4. **Tentang & Sumber Ilmiah (`about.html`)**: Misi platform, transparansi provenance 3-lapis, uji konektivitas API langsung, dan daftar referensi ilmiah `PMID`/`DOI` terverifikasi.
5. **Dukungan Dwibahasa (`EN | ID`)**: Pergantian instan Bahasa Inggris dan Bahasa Indonesia pada seluruh halaman serta percakapan AI Geno yang otomatis menyesuaikan bahasa pengguna.

