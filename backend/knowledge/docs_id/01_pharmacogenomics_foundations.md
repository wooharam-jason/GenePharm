# Dasar-Dasar Farmakogenomik & Farmakogenetika

## Perbedaan Farmakogenetika vs Farmakogenomik
- **Farmakogenetika (PGx)** berfokus pada bagaimana variasi pada **satu gen tunggal** (misalnya `CYP2C19`, `CYP2D6`, `DPYD`, atau `SLCO1B1`) memengaruhi respons seseorang terhadap obat tertentu.
- **Farmakogenomik** memiliki cakupan yang lebih luas, yaitu mempelajari bagaimana **keseluruhan profil genom** seseorang—termasuk jalur multigen, transporter obat, reseptor target, dan gen imun—memengaruhi efektivitas terapi, kebutuhan dosis, serta risiko reaksi obat yang tidak dikehendaki (ADR).
- Keduanya menjadi pilar utama **pengobatan presisi (*personalized medicine*)**, yaitu peralihan dari pendekatan dosis seragam (*one-size-fits-all*) menuju pemilihan obat dan penyesuaian dosis berdasarkan profil genetik individu.

## Jenis Variasi Genetik yang Relevan Secara Klinis
1. **SNP (Polimorfisme Nukleotida Tunggal)**: Substitusi satu pasangan basa DNA (misalnya `CYP2C19*2` `c.681G>A` pada `rs4244285`) yang dapat memicu defek *splicing*, perubahan asam amino, kodon stop prematur, atau perubahan ekspresi promoter.
2. **Indel & Varian *Frameshift***: Insersi atau delesi satu atau lebih nukleotida (misalnya `CFTR F508del` `c.1521_1523delCTT`, `BRCA1 c.5266dupC`).
3. **Variasi Jumlah Salinan (CNV) & Duplikasi Gen**: Delesi seluruh gen (misalnya `CYP2D6*5`) atau duplikasi gen fungsional (misalnya `CYP2D6*1xN`, `*2xN`) yang secara drastis mengubah jumlah enzim yang dihasilkan.
4. **Alel MHC / HLA**: Gen *Human Leukocyte Antigen* yang sangat polimorfik (misalnya `HLA-B*57:01`, `HLA-B*15:02`, `HLA-B*58:01`) dan memicu reaksi hipersensitivitas berat yang dimediasi sel T secara independen dari metabolisme obat.

## Nomenklatur Alel Terstandar (PharmVar & HGVS)
- **Nomenklatur Alel Bintang (`*`)**: Dikatalogkan oleh **PharmVar** dan digunakan oleh CPIC/PharmGKB. Alel `*1` umumnya menunjukkan alel referensi (fungsi normal); varian seperti `*2`, `*3`, `*4` menandakan penurunan atau hilangnya fungsi, sedangkan `*17` pada `CYP2C19` menandakan peningkatan transkripsi.
- **Diplotipe**: Kombinasi dua alel yang diwarisi dari kedua orang tua (misalnya `*1/*2`, `*2/*2`, `*1/*17`).
- **Activity Score (AS)**: Digunakan pada gen seperti `CYP2D6`, `CYP2C9`, dan `DPYD`, di mana setiap alel diberi nilai fungsi (mis. `0`, `0,5`, `1,0`) dan jumlahnya diterjemahkan menjadi fenotipe klinis.

## Lima Fenotipe Metabolizer Obat Standar CPIC
| Fenotipe | Kode | Aktivitas Enzim | Dampak pada Obat Aktif | Dampak pada Prodrug (mis. Clopidogrel, Codeine, Tamoxifen) |
|---|---|---|---|---|
| **Ultrarapid Metabolizer** | UM | Sangat tinggi (duplikasi gen atau peningkatan transkripsi) | Klirens sangat cepat; risiko kadar subterapeutik dan kegagalan terapi | Bioaktivasi berlebihan; risiko toksisitas metabolit aktif (mis. toksisitas morfin dari codeine pada `CYP2D6` UM) |
| **Rapid Metabolizer** | RM | Di atas normal (mis. `CYP2C19 *1/*17`) | Klirens sedikit lebih cepat | Pembentukan metabolit aktif meningkat |
| **Normal Metabolizer** | NM | Fungsional penuh (*wild-type* `*1/*1`) | Dosis standar label umumnya sesuai | Bioaktivasi normal pada dosis standar |
| **Intermediate Metabolizer** | IM | Menurun sebagian (umumnya heterozigot `*1/*2`) | Klirens lebih lambat; paparan plasma lebih tinggi; pertimbangkan penyesuaian dosis atau pemantauan | Bioaktivasi berkurang; efektivitas menurun; pertimbangkan alternatif obat |
| **Poor Metabolizer** | PM | Sangat rendah atau tidak berfungsi (dua alel *no-function*, mis. `*2/*2`) | Akumulasi obat bermakna; risiko toksisitas berat tinggi; hindari atau kurangi dosis drastis | Bioaktivasi minim/gagal; risiko gagal terapi tinggi; terapi alternatif sangat dianjurkan |

## Fenokonversi (Interaksi Obat–Obat–Gen)
- **Fenokonversi** terjadi ketika faktor non-genetik—paling sering **obat pendamping yang menghambat enzim** (misalnya omeprazole menghambat `CYP2C19`, atau paroxetine/bupropion menghambat `CYP2D6` secara kuat)—mengubah pasien yang secara genotipe *Normal Metabolizer* menjadi **berfungsi seperti *Poor Metabolizer***.
- Apoteker klinis harus menilai **baik genotipe maupun seluruh obat yang sedang dikonsumsi pasien** saat menginterpretasikan hasil uji farmakogenomik.

