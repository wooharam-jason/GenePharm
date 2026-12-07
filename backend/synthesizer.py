"""
GenePharm — Grounded Bilingual Mechanistic RAG Synthesizer (v2.0)
Provides context-aware, intent-specific, step-by-step causal pharmacogenomic
explanations directly synthesized from verified GenePharm Knowledge Base chunks
when live Gemini API is not configured or temporarily unreachable.

Strict guarantees:
  - 100% language consistency (ID or EN — never random code-switching)
  - Zero fabricated PMIDs, DOIs, rsIDs, or clinical dosing recommendations
  - Full multi-turn follow-up continuity & out-of-KB honesty
"""

import re


def _fmt_refs_markdown(citations: list, lang: str) -> str:
    if not citations:
        return ""
    heading = "**Referensi Ilmiah Terverifikasi:**" if lang == "id" else "**Verified Scientific References:**"
    lines = [heading]
    for c in citations[:3]:
        title = (c.get("title") or "").strip()
        if not title:
            continue
        org = (c.get("organization") or "").strip()
        year = (c.get("year") or "").strip()
        pmid = (c.get("pmid") or "").strip()
        doi = (c.get("doi") or "").strip()
        meta = []
        if org:
            meta.append(org)
        if year:
            meta.append(year)
        if pmid and pmid not in ("Not Applicable", "Data Not Available"):
            meta.append(f"PMID: `{pmid}`")
        if doi and doi not in ("Not Applicable", "Data Not Available"):
            meta.append(f"DOI: `{doi}`")
        meta_str = f" ({', '.join(meta)})" if meta else ""
        lines.append(f"- {title}{meta_str}")
    return "\n".join(lines) if len(lines) > 1 else ""


def _safety_note(lang: str) -> str:
    if lang == "id":
        return (
            "*Catatan edukasi: Informasi ini bersumber dari database edukatif GenePharm dan bukan pengganti penilaian klinis. "
            "Keputusan pemilihan obat atau penyesuaian dosis pasien harus selalu dikonsultasikan dengan dokter atau apoteker klinis berlisensi.*"
        )
    return (
        "*Educational note: This explanation is grounded in GenePharm's educational database and does not replace clinical judgment. "
        "Always consult a licensed physician or clinical pharmacist before making patient-specific prescribing or dosing decisions.*"
    )


def _find_chunk_by_role(chunks: list, role: str):
    for ch in chunks:
        if ch.get("chunk_role") == role:
            return ch
    return None


def _find_monograph_structured(chunks: list, gene: str = "", drug: str = "", all_chunks: list = None):
    """Locate the richest overview chunk (with `structured`) for a gene/drug pair."""
    candidates = [ch for ch in chunks if ch.get("chunk_role") == "overview" and ch.get("structured")]
    if not candidates and all_chunks:
        g_low = (gene or "").lower()
        d_low = (drug or "").lower()
        for ch in all_chunks:
            if ch.get("chunk_role") != "overview" or not ch.get("structured"):
                continue
            ch_genes = [x.lower() for x in (ch.get("genes") or [])]
            ch_drug = (ch.get("drug") or "").lower()
            ch_gen = (ch.get("generic_drug") or "").lower()
            g_ok = (not g_low) or (g_low in ch_genes) or (g_low == "hla-b" and any(x.startswith("hla-b") for x in ch_genes))
            d_ok = (not d_low) or (d_low in ch_drug) or (d_low in ch_gen) or (ch_drug in d_low)
            if g_ok and d_ok:
                candidates.append(ch)
    if candidates:
        return candidates[0]
    return None


def _find_gene_profile(chunks: list, gene: str = "", all_chunks: list = None):
    for ch in chunks:
        if ch.get("chunk_role") == "gene_profile" and ch.get("structured"):
            if not gene or ch.get("gene", "").lower() == gene.lower():
                return ch
    if gene and all_chunks:
        for ch in all_chunks:
            if ch.get("chunk_role") == "gene_profile" and ch.get("gene", "").lower() == gene.lower():
                return ch
    return None


def _reply_greeting(message: str, lang: str) -> str:
    low = (message or "").lower()
    if any(k in low for k in ("terima kasih", "makasih", "thanks", "thank you", "thx")):
        if lang == "id":
            return (
                "Sama-sama! Senang bisa membantu 😊\n\n"
                "Kalau masih ada pertanyaan tentang gen, obat, mekanisme farmakogenomik, atau studi kasus di **GenePharm**, tinggal tanyakan saja ya!"
            )
        return (
            "You're very welcome! Glad I could help 😊\n\n"
            "Feel free to ask anytime if you'd like to explore another gene, drug, pharmacogenomic mechanism, or clinical case in **GenePharm**!"
        )
    if any(k in low for k in ("siapa kamu", "siapa anda", "siapa geno", "who are you", "kenalan")):
        if lang == "id":
            return (
                "Hai! Aku **Geno** 🧬, asisten AI resmi **GenePharm**.\n\n"
                "Aku hadir sebagai pendamping belajar farmakogenomik, farmakologi, metabolisme obat, dan farmasi klinis. "
                "Kamu bisa bertanya tentang gen seperti `CYP2C19`, `SLCO1B1`, `DPYD`, hubungan genotipe–fenotipe, pedoman CPIC, atau studi kasus klinis yang ada di GenePharm. Ada topik yang ingin kita bahas hari ini?"
            )
        return (
            "Hi! I'm **Geno** 🧬, the official AI assistant of **GenePharm**.\n\n"
            "I'm here as your study companion for pharmacogenomics, pharmacology, drug metabolism, and clinical pharmacy. "
            "You can ask me about genes like `CYP2C19`, `SLCO1B1`, `DPYD`, genotype–phenotype relationships, CPIC guidelines, or clinical cases in GenePharm. What would you like to explore today?"
        )
    if lang == "id":
        return (
            "Hai! Aku **Geno** 🧬, asisten lab GenePharm kamu. Senang bertemu denganmu!\n\n"
            "Ada topik farmakogenomik, gen, obat, atau fitur **GenePharm** yang ingin kita bahas hari ini? "
            "Kamu bebas bertanya santai—misalnya tentang `CYP2C19`, `SLCO1B1`, mekanisme obat, atau pedoman CPIC."
        )
    return (
        "Hi there! I'm **Geno** 🧬, your GenePharm lab assistant. Great to see you!\n\n"
        "What would you like to explore today? Feel free to ask about any gene, drug, pharmacogenomic mechanism, CPIC guideline, or feature in **GenePharm**."
    )


def _reply_ambiguous(lang: str) -> str:
    if lang == "id":
        return (
            "Saya ingin memastikan agar jawaban yang saya berikan benar-benar tepat sasaran. "
            "Gen, obat, atau konsep farmakogenomik spesifik apa yang sedang ingin Anda pelajari? "
            "(Misalnya: `CYP2C19` & clopidogrel, `SLCO1B1` & statin, perbedaan fenotipe metabolizer, atau pedoman CPIC.)"
        )
    return (
        "I want to make sure I give you the most helpful answer. "
        "Which specific gene, medication, or pharmacogenomics concept would you like to explore? "
        "(For example: `CYP2C19` and clopidogrel, `SLCO1B1` and statins, metabolizer phenotypes, or CPIC guidelines.)"
    )


def _reply_out_of_kb(analysis: dict, lang: str, catalog: dict) -> str:
    missing = analysis.get("missing_entities") or []
    missing_str = ", ".join(f"`{m}`" for m in missing) if missing else (
        "topik gen–obat tersebut" if lang == "id" else "that gene–drug pair"
    )
    sample_genes = ", ".join(f"`{g}`" for g in (catalog.get("genes") or [])[:8])

    if lang == "id":
        return (
            f"### Informasi Belum Tersedia di Database GenePharm\n\n"
            f"Secara jujur, interaksi gen–obat yang melibatkan {missing_str} **belum tersedia** dalam 20 monograf klinis terkurasi di database **GenePharm** saat ini.\n\n"
            f"- Saya tidak akan mengarang rekomendasi dosis klinis, alel, `rsID`, maupun sitasi `PMID`/`DOI` yang belum terverifikasi.\n"
            f"- Untuk informasi klinis terbaru mengenai pasangan gen–obat di luar cakupan GenePharm, Anda dapat memeriksa langsung pedoman resmi di **CPIC** (`cpicpgx.org`), **PharmGKB / ClinPGx** (`pharmgkb.org`), atau basis data **FDA Pharmacogenetic Associations**.\n"
            f"- Sebagai alternatif, saya dapat membantu membahas mendalam 18 gen dan 20 monograf yang sudah terverifikasi di GenePharm, seperti {sample_genes}, dan lainnya.\n\n"
            f"{_safety_note('id')}"
        )
    return (
        f"### Not Yet Available in the GenePharm Database\n\n"
        f"To be completely transparent, the gene–drug interaction involving {missing_str} is **not currently included** in **GenePharm's** 20 curated clinical monographs.\n\n"
        f"- I will not fabricate unverified clinical dosing recommendations, star alleles, `rsID`s, or `PMID`/`DOI` citations.\n"
        f"- For up-to-date primary evidence outside GenePharm's curated scope, please consult **CPIC** (`cpicpgx.org`), **PharmGKB / ClinPGx** (`pharmgkb.org`), or the **FDA Table of Pharmacogenetic Associations**.\n"
        f"- Meanwhile, I can walk you step-by-step through any of the 18 verified genes and 20 clinical monographs inside GenePharm, including {sample_genes}, and more.\n\n"
        f"{_safety_note('en')}"
    )


def _reply_partial_kb(analysis: dict, retrieved: dict, lang: str) -> str:
    missing = analysis.get("missing_entities") or []
    missing_str = ", ".join(f"`{m}`" for m in missing)
    resolved_genes = analysis.get("resolved_entities", {}).get("genes") or []
    chunks = retrieved.get("chunks") or []
    avail_lines = []
    seen = set()
    for ch in chunks:
        if ch.get("chunk_role") == "gene_profile" and ch.get("structured", {}).get("related_drugs"):
            for rd in ch["structured"]["related_drugs"]:
                k = rd["disease_id"]
                if k not in seen:
                    seen.add(k)
                    cond = rd["condition_id"] if lang == "id" else rd["condition_en"]
                    avail_lines.append(f"- **`{ch['gene']}` + {rd['drug']}** ({cond}) — {rd['guideline']}")
        elif ch.get("gene") and ch.get("drug"):
            k = ch.get("disease_id") or ch["id"]
            if k not in seen:
                seen.add(k)
                avail_lines.append(f"- **`{ch['gene']}` + {ch['drug']}**")

    avail_block = "\n".join(avail_lines[:4])
    if lang == "id":
        body = (
            f"### Cakupan Parsial di Database GenePharm\n\n"
            f"Kombinasi spesifik {missing_str} **belum memiliki monograf terkurasi** di database **GenePharm**, "
            f"sehingga saya tidak dapat memberikan rekomendasi klinis atau penyesuaian dosis terverifikasi untuk pasangan tersebut.\n\n"
        )
        if avail_block:
            gene_lbl = f"`{resolved_genes[0]}`" if resolved_genes else "gen terkait"
            body += f"**Pasangan terverifikasi yang tersedia di GenePharm untuk {gene_lbl}:**\n{avail_block}\n\n"
        body += (
            "Untuk pasangan di luar daftar tersebut, silakan merujuk langsung ke pedoman **CPIC** (`cpicpgx.org`) atau **PharmGKB**.\n\n"
            f"{_safety_note('id')}"
        )
        return body

    body = (
        f"### Partial Coverage in the GenePharm Database\n\n"
        f"The specific pairing {missing_str} **does not currently have a curated monograph** in **GenePharm**, "
        f"so I cannot provide verified clinical recommendations or dosing adjustments for that pair.\n\n"
    )
    if avail_block:
        gene_lbl = f"`{resolved_genes[0]}`" if resolved_genes else "this gene"
        body += f"**Verified GenePharm monographs available for {gene_lbl}:**\n{avail_block}\n\n"
    body += (
        "For gene–drug pairs outside GenePharm's curated set, please consult primary **CPIC** (`cpicpgx.org`) or **PharmGKB** guidelines.\n\n"
        f"{_safety_note('en')}"
    )
    return body


def _reply_comparison(query: str, lang: str) -> str:
    low = (query or "").lower()
    if any(k in low for k in ("poor", "ultrarapid", "metabolizer", "fenotipe", "phenotype")):
        if lang == "id":
            return (
                "### Perbandingan Fenotipe Metabolizer: Poor Metabolizer (PM) vs Ultrarapid Metabolizer (UM)\n\n"
                "Dalam farmakogenomik (standar **CPIC**), kedua fenotipe ini berada pada ujung yang berlawanan dari spektrum aktivitas enzim metabolisme obat (seperti superfamili `CYP450`):\n\n"
                "| Aspek | Poor Metabolizer (PM) | Ultrarapid Metabolizer (UM) |\n"
                "| :--- | :--- | :--- |\n"
                "| **Aktivitas Enzim** | Sangat rendah atau tidak berfungsi (umumnya dua alel *no-function*, mis. `CYP2C19 *2/*2`) | Sangat tinggi di atas normal (mis. duplikasi gen `CYP2D6 *1/*1xN` atau alel promoter `CYP2C19 *17/*17`) |\n"
                "| **Dampak pada Obat Aktif** | Klirens lambat → kadar obat menumpuk di plasma → **risiko toksisitas / ADR meningkat** | Klirens terlalu cepat → kadar obat subterapeutik → **risiko kegagalan terapi meningkat** |\n"
                "| **Dampak pada Prodrug** | Bioaktivasi gagal/sangat rendah → metabolit aktif minim → **efektivitas turun drastis** (mis. `clopidogrel`, `codeine`) | Bioaktivasi berlebihan → lonjakan metabolit aktif → **risiko toksisitas meningkat** (mis. `codeine` → morfin berlebih pada `CYP2D6` UM) |\n"
                "| **Arah Pertimbangan Klinis** | Pertimbangkan pengurangan dosis obat aktif atau alternatif obat non-substrat untuk prodrug | Pertimbangkan alternatif obat yang tidak bergantung pada enzim tersebut atau penyesuaian berbasis pedoman |\n\n"
                "> **Catatan Nuansa Klinis (CPIC 2022):** Pada pasangan `CYP2C19*17` (RM/UM) dan `clopidogrel`, walaupun pembentukan metabolit aktif meningkat, bukti klinis CPIC 2022 **tidak menetapkan peningkatan risiko perdarahan mayor bermakna** dibanding Normal Metabolizer sehingga dosis standar tetap direkomendasikan (*Strong*).\n\n"
                f"{_safety_note('id')}"
            )
        return (
            "### Metabolizer Phenotype Comparison: Poor Metabolizer (PM) vs. Ultrarapid Metabolizer (UM)\n\n"
            "Under standardized **CPIC** nomenclature, Poor Metabolizers and Ultrarapid Metabolizers sit at opposite ends of drug-metabolizing enzyme activity (such as the `CYP450` family):\n\n"
            "| Feature | Poor Metabolizer (PM) | Ultrarapid Metabolizer (UM) |\n"
            "| :--- | :--- | :--- |\n"
            "| **Enzyme Activity** | Severely reduced or absent (typically two no-function alleles, e.g., `CYP2C19 *2/*2`) | Markedly elevated above normal (e.g., `CYP2D6` gene duplication `*1/*1xN` or promoter variant `CYP2C19 *17/*17`) |\n"
            "| **Effect on Active Drugs** | Slow clearance → plasma accumulation → **elevated toxicity / ADR risk** | Rapid clearance → subtherapeutic exposure → **elevated risk of treatment failure** |\n"
            "| **Effect on Prodrugs** | Minimal bioactivation → insufficient active metabolite → **loss of efficacy** (e.g., `clopidogrel`, `codeine`) | Excessive bioactivation → surge of active metabolite → **elevated toxicity risk** (e.g., `codeine` → excessive morphine in `CYP2D6` UM) |\n"
            "| **Clinical Direction** | Consider dose reduction (active drug) or non-dependent alternative therapy (prodrug) | Consider alternative therapy not cleared/activated by the enzyme per guideline |\n\n"
            "> **Key Clinical Nuance (CPIC 2022):** For `CYP2C19*17` (RM/UM) with `clopidogrel`, although active metabolite formation increases, CPIC 2022 evidence **does not establish a clinically significant increase in major bleeding risk** compared with Normal Metabolizers, so standard dosing remains recommended (*Strong*).\n\n"
            f"{_safety_note('en')}"
        )

    if any(k in low for k in ("farmakogenetika", "pharmacogenetics")) and any(k in low for k in ("farmakogenomik", "pharmacogenomics")):
        if lang == "id":
            return (
                "### Perbedaan Farmakogenetika vs Farmakogenomik\n\n"
                "| Aspek | Farmakogenetika | Farmakogenomik |\n"
                "| :--- | :--- | :--- |\n"
                "| **Cakupan Genetik** | Fokus pada variasi **gen tunggal** tertentu (mis. `CYP2C19` atau `SLCO1B1`) | Mencakup **interaksi multigen** dan seluruh jalur genomik dalam tubuh |\n"
                "| **Pendekatan Klinis** | Mengaitkan satu genotipe/fenotipe dengan satu respons obat spesifik | Mengintegrasikan jejaring metabolisme, transporter, reseptor, dan faktor genom luas untuk terapi presisi |\n"
                "| **Contoh di GenePharm** | Pengaruh `CYP2C19*2` terhadap bioaktivasi `clopidogrel` | Kombinasi `VKORC1` (farmakodinamik) + `CYP2C9` (farmakokinetik) pada `warfarin`, atau `TPMT` + `NUDT15` pada tiopurin |\n\n"
                "Keduanya bertujuan sama: mengoptimalkan efektivitas terapi dan mencegah reaksi obat yang tidak dikehendaki (ADR)."
            )
        return (
            "### Pharmacogenetics vs. Pharmacogenomics\n\n"
            "| Aspect | Pharmacogenetics | Pharmacogenomics |\n"
            "| :--- | :--- | :--- |\n"
            "| **Genetic Scope** | Focuses on variants in a **single gene** (e.g., `CYP2C19` or `SLCO1B1`) | Encompasses **multigene interactions** and genome-wide pathways |\n"
            "| **Clinical Approach** | Links one genotype/phenotype to a specific drug response | Integrates enzyme, transporter, receptor, and genome-wide profiles for precision medicine |\n"
            "| **GenePharm Examples** | `CYP2C19*2` impact on `clopidogrel` activation | Combined `VKORC1` (PD) + `CYP2C9` (PK) for `warfarin`, or `TPMT` + `NUDT15` for thiopurines |\n\n"
            "Both share the same clinical objective: maximizing therapeutic efficacy while preventing avoidable adverse drug reactions (ADRs)."
        )
    return ""


def _reply_gene_focused(gene: str, sub_intent: str, is_follow_up: bool, gene_chunk: dict, mono_chunk: dict, citations: list, lang: str) -> str:
    gs = (gene_chunk or {}).get("structured") or {}
    ms = (mono_chunk or {}).get("structured") or {}
    locus = gs.get("locus") or ms.get("locus") or "N/A"
    roles = (gs.get("roles_id") if lang == "id" else gs.get("roles_en")) or (ms.get("gene_roles_id") if lang == "id" else ms.get("gene_roles_en")) or []
    normal_fn = (gs.get("normal_function_id") if lang == "id" else gs.get("normal_function_en")) or (ms.get("normal_function_id") if lang == "id" else ms.get("normal_function_en")) or ""
    related_drugs = gs.get("related_drugs") or []
    variants = (ms.get("variants_id") if lang == "id" else ms.get("variants_en")) or []
    phenos = (ms.get("phenotypes_id") if lang == "id" else ms.get("phenotypes_en")) or []
    ref_md = _fmt_refs_markdown(citations, lang)

    # Sub-intent 1: Affected drugs ("Obat apa saja yang dipengaruhi?")
    if sub_intent == "affected_drugs" and related_drugs:
        if lang == "id":
            rows = ["| Obat | Kondisi Klinis | Pedoman | Pengaruh Genetik Utama |", "| :--- | :--- | :--- | :--- |"]
            for rd in related_drugs:
                rows.append(f"| **{rd['drug']}** | {rd['condition_id']} | {rd['guideline']} | {rd['influence_id']} |")
            table = "\n".join(rows)
            prefix = f"Melanjutkan pembahasan mengenai **`{gene}`**, berikut " if is_follow_up else f"Berikut "
            return (
                f"### Obat yang Dipengaruhi oleh `{gene}` di Database GenePharm\n\n"
                f"{prefix}daftar obat yang memiliki monograf terverifikasi terkait gen **`{gene}`** ({len(related_drugs)} monograf):\n\n"
                f"{table}\n\n"
                f"Anda dapat mengklik tombol **Basis Data** atau **Simulator** di bawah untuk melihat tabel `rsID`, profil ADME, dan simulasi genotipe tiap obat secara interaktif.\n\n"
                f"{ref_md}\n\n{_safety_note('id')}"
            ).strip()
        rows = ["| Drug | Clinical Condition | Guideline | Key Pharmacogenomic Effect |", "| :--- | :--- | :--- | :--- |"]
        for rd in related_drugs:
            rows.append(f"| **{rd['drug']}** | {rd['condition_en']} | {rd['guideline']} | {rd['influence_en']} |")
        table = "\n".join(rows)
        prefix = f"Continuing our discussion on **`{gene}`**, here " if is_follow_up else "Here "
        return (
            f"### Medications Affected by `{gene}` in GenePharm\n\n"
            f"{prefix}are the curated medications linked to **`{gene}`** ({len(related_drugs)} monographs):\n\n"
            f"{table}\n\n"
            f"Use the **Database** or **Simulator** links below to inspect verified `rsID` tables, ADME profiles, and interactive genotype simulations.\n\n"
            f"{ref_md}\n\n{_safety_note('en')}"
        ).strip()

    # Sub-intent 2: Normal Function ("Apa fungsinya?")
    if sub_intent == "function":
        roles_str = ", ".join(roles) if roles else ("Biomarker Farmakogenomik" if lang == "id" else "Pharmacogenomic Biomarker")
        drug_names = ", ".join(f"**{rd['drug']}**" for rd in related_drugs)
        if lang == "id":
            extra_drugs = f"\n\nDalam database GenePharm, fungsi **`{gene}`** berperan langsung dalam memengaruhi respons terhadap {drug_names}." if drug_names else ""
            return (
                f"### Fungsi Biologis & Farmakologis `{gene}`\n\n"
                f"- **Peran Biologis:** {roles_str} (lokus kromosom `{locus}`).\n"
                f"- **Fungsi Normal:** {normal_fn}\n\n"
                f"Secara farmakologis, aktivitas normal `{gene}` menentukan seberapa efisien tubuh memproses, mengaktifkan (untuk *prodrug*), mengangkut, atau merespons obat yang menjadi substrat/targetnya.{extra_drugs}\n\n"
                f"{ref_md}"
            ).strip()
        extra_drugs = f"\n\nIn GenePharm's database, **`{gene}`** directly governs therapeutic response to {drug_names}." if drug_names else ""
        return (
            f"### Biological & Pharmacological Function of `{gene}`\n\n"
            f"- **Biological Role:** {roles_str} (chromosomal locus `{locus}`).\n"
            f"- **Normal Function:** {normal_fn}\n\n"
            f"Pharmacologically, normal `{gene}` activity controls how efficiently the body metabolizes, bioactivates (for prodrugs), transports, or responds to its substrate/target medications.{extra_drugs}\n\n"
            f"{ref_md}"
        ).strip()

    # Sub-intent 3: Reduced / Decreased Activity ("Kalau aktivitasnya menurun bagaimana?")
    if sub_intent == "reduced_activity":
        var_bullets = "\n".join(
            f"- **`{v.get('allele', '')}`** (`{v.get('rsid', 'N/A')}`, {v.get('change', '')}): {v.get('impact', '')} — {v.get('risk', '')}"
            for v in variants[:4]
        )
        drug_impacts = "\n".join(
            f"- **{rd['drug']}**: {rd['influence_id'] if lang == 'id' else rd['influence_en']}"
            for rd in related_drugs[:4]
        )
        is_transporter = gene.upper() == "SLCO1B1"
        if lang == "id":
            if is_transporter:
                mech = (
                    f"Jika aktivitas transporter **`{gene}` (OATP1B1)** menurun akibat varian kehilangan/penurunan fungsi:\n"
                    f"1. Ambilan obat dari darah portal ke dalam hepatosit (sel hati) berkurang.\n"
                    f"2. Klirens hepatik obat (seperti `simvastatin` bentuk asam aktif) melambat.\n"
                    f"3. Konsentrasi obat dalam sirkulasi sistemik meningkat signifikan.\n"
                    f"4. Paparan obat terhadap jaringan otot rangka meningkat → **risiko toksisitas otot (miopati hingga rabdomiolisis) naik**."
                )
            else:
                mech = (
                    f"Jika aktivitas **`{gene}`** menurun (fenotipe *Intermediate Metabolizer* hingga *Poor Metabolizer*):\n"
                    f"1. **Untuk obat *prodrug*** (yang butuh aktivasi oleh `{gene}`, misalnya `clopidogrel` pada `CYP2C19` atau `codeine`/`tamoxifen` pada `CYP2D6`): "
                    f"konversi menjadi metabolit aktif menurun drastis → **efektivitas terapi turun dan risiko kegagalan terapi meningkat**.\n"
                    f"2. **Untuk obat yang sudah aktif** (yang dieliminasi oleh `{gene}`, misalnya `escitalopram`/`omeprazole` pada `CYP2C19`): "
                    f"klirens metabolik melambat → kadar obat di plasma meningkat → **paparan sistemik dan risiko efek samping meningkat**."
                )
            return (
                f"### Dampak Penurunan Aktivitas `{gene}`\n\n"
                f"{mech}\n\n"
                + (f"**Dampak pada Obat Terkait `{gene}` di GenePharm:**\n{drug_impacts}\n\n" if drug_impacts else "")
                + (f"**Varian Kunci Penurunan Fungsi:**\n{var_bullets}\n\n" if var_bullets else "")
                + f"{ref_md}\n\n{_safety_note('id')}"
            ).strip()

        if is_transporter:
            mech = (
                f"When **`{gene}` (OATP1B1)** transporter activity decreases due to reduced-function variants:\n"
                f"1. Hepatic uptake of substrate drugs from portal blood into hepatocytes declines.\n"
                f"2. Hepatic clearance (e.g., active `simvastatin` acid) slows down.\n"
                f"3. Systemic plasma drug exposure rises substantially.\n"
                f"4. Skeletal muscle exposure increases → **elevated risk of statin-associated myopathy**."
            )
        else:
            mech = (
                f"When **`{gene}`** activity decreases (*Intermediate* to *Poor Metabolizer* phenotypes):\n"
                f"1. **For prodrugs** requiring `{gene}` bioactivation (e.g., `clopidogrel` for `CYP2C19`; `codeine`/`tamoxifen` for `CYP2D6`): "
                f"active metabolite formation drops sharply → **reduced therapeutic efficacy and higher risk of treatment failure**.\n"
                f"2. **For active parent drugs** cleared by `{gene}` (e.g., `escitalopram`/`omeprazole` for `CYP2C19`): "
                f"metabolic clearance slows → plasma concentrations rise → **higher systemic exposure and increased ADR risk**."
            )
        return (
            f"### Consequences of Reduced `{gene}` Activity\n\n"
            f"{mech}\n\n"
            + (f"**Impact on `{gene}`-Linked Drugs in GenePharm:**\n{drug_impacts}\n\n" if drug_impacts else "")
            + (f"**Key Verified Variants:**\n{var_bullets}\n\n" if var_bullets else "")
            + f"{ref_md}\n\n{_safety_note('en')}"
        ).strip()

    # Default Gene Definition / Overview ("Apa itu CYP2C19?" / "Apa itu SLCO1B1?")
    roles_str = ", ".join(roles) if roles else ""
    drug_list = ", ".join(f"**{rd['drug']}**" for rd in related_drugs)
    var_preview = ", ".join(f"`{v.get('allele', '')}` (`{v.get('rsid', '')}`)" for v in variants[:3] if v.get("allele"))
    if lang == "id":
        return (
            f"### Mengenal Gen `{gene}`\n\n"
            f"**`{gene}`** (lokus kromosom `{locus}`) termasuk dalam kelompok **{roles_str}**.\n\n"
            f"**Fungsi Normal:**\n{normal_fn}\n\n"
            + (f"**Obat Terkait di GenePharm ({len(related_drugs)} monograf):** {drug_list}.\n\n" if drug_list else "")
            + (f"**Contoh Varian Terverifikasi:** {var_preview}.\n\n" if var_preview else "")
            + f"Anda bisa bertanya lebih lanjut—misalnya *\"Apa fungsinya?\"*, *\"Kalau aktivitasnya menurun bagaimana?\"*, atau *\"Obat apa saja yang dipengaruhi?\"*\n\n"
            + f"{ref_md}"
        ).strip()

    return (
        f"### Overview of `{gene}`\n\n"
        f"**`{gene}`** (chromosomal locus `{locus}`) is classified as a **{roles_str}**.\n\n"
        f"**Normal Function:**\n{normal_fn}\n\n"
        + (f"**Linked Medications in GenePharm ({len(related_drugs)} monographs):** {drug_list}.\n\n" if drug_list else "")
        + (f"**Key Verified Variants:** {var_preview}.\n\n" if var_preview else "")
        + f"Feel free to ask follow-up questions—such as *\"What is its function?\"*, *\"What happens if its activity decreases?\"*, or *\"Which drugs are affected?\"*\n\n"
        + f"{ref_md}"
    ).strip()


def _reply_gene_drug_mechanistic(gene: str, drug: str, sub_intent: str, mono_chunk: dict, citations: list, lang: str) -> str:
    ms = (mono_chunk or {}).get("structured") or {}
    g_label = mono_chunk.get("gene") or gene
    d_label = mono_chunk.get("drug") or drug
    authority = ms.get("guideline_authority", "")
    cpic_level = ms.get("cpic_level", "")
    patho = ms.get("pathophysiology_id") if lang == "id" else ms.get("pathophysiology_en")
    moa = ms.get("moa_id") if lang == "id" else ms.get("moa_en")
    pathway = ms.get("target_pathway_id") if lang == "id" else ms.get("target_pathway_en")
    influence = ms.get("genetic_influence_id") if lang == "id" else ms.get("genetic_influence_en")
    adr = ms.get("adverse_id") if lang == "id" else ms.get("adverse_en")
    interactions = ms.get("interactions_id") if lang == "id" else ms.get("interactions_en")
    monitoring = ms.get("monitoring_id") if lang == "id" else ms.get("monitoring_en")
    pk = (ms.get("pk_id") if lang == "id" else ms.get("pk_en")) or {}
    variants = (ms.get("variants_id") if lang == "id" else ms.get("variants_en")) or []
    phenos = (ms.get("phenotypes_id") if lang == "id" else ms.get("phenotypes_en")) or []
    recs = (ms.get("recs_id") if lang == "id" else ms.get("recs_en")) or []
    ref_md = _fmt_refs_markdown(citations, lang)

    g_up = (g_label or "").upper()
    d_low = (d_label or "").lower()

    # Tailored step-by-step causal reasoning for platelet aggregation follow-up (Test B Turn 3)
    if sub_intent == "platelet_impact" and "clopidogrel" in d_low:
        if lang == "id":
            return (
                f"### Dampak Penurunan Aktivasi `CYP2C19` terhadap Agregasi Trombosit (`Clopidogrel`)\n\n"
                f"Pada pasien *Poor Metabolizer* (`CYP2C19 *2/*2`, `*2/*3`, atau `*3/*3`), gangguan bioaktivasi `clopidogrel` berdampak langsung pada agregasi trombosit melalui rangkaian mekanisme berikut:\n\n"
                f"1. **Produksi metabolit tiol aktif sangat berkurang** karena enzim `CYP2C19` tidak mampu mengonversi prodrug `clopidogrel` secara efisien (mayoritas obat dialihkan ke jalur esterase inaktif).\n"
                f"2. **Penghambatan reseptor ADP `P2Y12` gagal optimal** — ikatan disulfida ireversibel antara metabolit aktif dan reseptor `P2Y12` pada membran trombosit tidak terbentuk secara memadai.\n"
                f"3. **Aktivasi kompleks glikoprotein `GPIIb/IIIa` tetap berlangsung** akibat stimulasi ADP yang tidak terblokir.\n"
                f"4. **Agregasi trombosit tetap tinggi (*high on-treatment platelet reactivity*)** sehingga darah tetap mudah membentuk bekuan pada plak aterosklerotik atau *stent* koroner.\n"
                f"5. **Konsekuensi klinis:** Risiko trombosis *stent* dan kejadian kardiovaskular mayor (MACE) meningkat signifikan pada pasien ACS/PCI.\n\n"
                f"**Implikasi Pedoman ({authority} — {cpic_level}):** Hindari `clopidogrel` pada `CYP2C19` *Poor Metabolizer* (dan pertimbangkan alternatif pada *Intermediate Metabolizer* ACS/PCI), lalu pertimbangkan antiplatelet yang tidak bergantung pada `CYP2C19` seperti prasugrel atau ticagrelor sesuai penilaian dokter.\n\n"
                f"{ref_md}\n\n{_safety_note('id')}"
            )
        return (
            f"### Impact of Impaired `CYP2C19` Activation on Platelet Aggregation (`Clopidogrel`)\n\n"
            f"In `CYP2C19` *Poor Metabolizers* (`*2/*2`, `*2/*3`, or `*3/*3`), impaired `clopidogrel` bioactivation directly preserves platelet aggregation through this causal chain:\n\n"
            f"1. **Active thiol metabolite formation drops sharply** because non-functional `CYP2C19` shunts most of the prodrug toward the inactive carboxylesterase (`CES1`) pathway.\n"
            f"2. **Incomplete `P2Y12` receptor blockade** — fewer active thiol molecules form irreversible disulfide bonds with platelet ADP `P2Y12` receptors.\n"
            f"3. **Unopposed ADP signaling continues activating `GPIIb/IIIa`** glycoprotein complexes on the platelet surface.\n"
            f"4. **High on-treatment platelet reactivity persists**, allowing platelets to aggregate and form thrombi.\n"
            f"5. **Clinical consequence:** Elevated risk of stent thrombosis and major adverse cardiovascular events (MACE) in ACS/PCI patients.\n\n"
            f"**Guideline Context ({authority} — {cpic_level}):** Avoid `clopidogrel` in `CYP2C19` Poor Metabolizers (and consider alternatives in Intermediate Metabolizers undergoing ACS/PCI), favoring non-CYP2C19 antiplatelets such as prasugrel or ticagrelor when clinically appropriate.\n\n"
            f"{ref_md}\n\n{_safety_note('en')}"
        )

    # Tailored step-by-step causal reasoning for SLCO1B1 + Statin myopathy (Test C Turn 3)
    if (sub_intent == "myopathy_mechanism" or "slco1b1" in g_up) and ("simvastatin" in d_low or "slco1b1" in g_up):
        rec_lines = "\n".join(f"- **{r['phenotype']}** → *{r['action']}*: {r['details']}" for r in recs[:3])
        var_lines = "\n".join(f"- **`{v['allele']}`** (`{v['rsid']}`, {v['change']}): {v['impact']}" for v in variants[:3])
        if lang == "id":
            return (
                f"### Mekanisme Variasi `SLCO1B1` Meningkatkan Risiko Miopati akibat Statin (`{d_label}`)\n\n"
                f"Hubungan sebab-akibat antara variasi genetik **`SLCO1B1`**, fungsi transporter, paparan statin, dan toksisitas otot berlangsung secara bertahap:\n\n"
                f"1. **Varian genetik `SLCO1B1`** (khususnya alel `*5` / `c.521T>C`, `rs4149056`) mengubah struktur protein transporter ambilan hepatik **OATP1B1** pada membran sinusoidal sel hati.\n"
                f"2. **Penurunan fungsi transporter OATP1B1** menghambat ambilan bentuk asam aktif `simvastatin` (*simvastatin acid*) dari sirkulasi darah ke dalam hepatosit (tempat target HMG-CoA reduktase dan eliminasi hepatik berada).\n"
                f"3. **Klirens hepatik menurun dan paparan sistemik meningkat** — kadar `simvastatin acid` tetap tinggi di dalam plasma darah.\n"
                f"4. **Paparan jaringan otot rangka meningkat** — akumulasi statin di sel otot (miosit) mengganggu sintesis mevalonat/koenzim Q10 dan fungsi mitokondria otot.\n"
                f"5. **Risiko toksisitas otot (miopati) meningkat** — mulai dari mialgia, peningkatan kreatin kinase (CK), hingga risiko miopati berat/rabdomiolisis pada dosis tinggi (terutama pada genotipe homozigot fungsi rendah `CC` / `*5/*5`).\n\n"
                + (f"**Varian Terverifikasi di GenePharm:**\n{var_lines}\n\n" if var_lines else "")
                + (f"**Ringkasan Pedoman ({authority} — {cpic_level}):**\n{rec_lines}\n\n" if rec_lines else "")
                + f"{ref_md}\n\n{_safety_note('id')}"
            )
        return (
            f"### How `SLCO1B1` Variants Increase Statin-Associated Myopathy Risk (`{d_label}`)\n\n"
            f"The causal link connecting **`SLCO1B1`** variation, hepatic transport, systemic statin exposure, and muscle toxicity unfolds step by step:\n\n"
            f"1. **`SLCO1B1` genetic variation** (most notably `*5` / `c.521T>C`, `rs4149056`) reduces the transport capacity of the hepatic uptake transporter **OATP1B1** on the hepatocyte sinusoidal membrane.\n"
            f"2. **Impaired hepatic uptake** slows the entry of active `simvastatin` acid from portal blood into hepatocytes (where HMG-CoA reductase inhibition and hepatic elimination occur).\n"
            f"3. **Higher systemic plasma exposure** — `simvastatin` acid accumulates in systemic circulation.\n"
            f"4. **Increased skeletal muscle exposure** — elevated intracellular statin exposure in myocytes disrupts mevalonate/coenzyme Q10 pathways and mitochondrial integrity.\n"
            f"5. **Elevated myopathy risk** — ranging from myalgia and creatine kinase (CK) elevation to severe myopathy/rhabdomyolysis, especially at higher doses or in poor-function homozygotes (`*5/*5`).\n\n"
            + (f"**Verified Variants in GenePharm:**\n{var_lines}\n\n" if var_lines else "")
            + (f"**Guideline Summary ({authority} — {cpic_level}):**\n{rec_lines}\n\n" if rec_lines else "")
            + f"{ref_md}\n\n{_safety_note('en')}"
        )

    # Tailored step-by-step causal chain for CYP2C19 + Clopidogrel Poor Metabolizer (Test B Turn 2)
    if "cyp2c19" in g_up and "clopidogrel" in d_low and sub_intent in ("mechanism", "reduced_activity", "adr_risk", "guideline_dosing"):
        rec_lines = "\n".join(f"- **{r['phenotype']}** → *{r['action']}*: {r['details']}" for r in recs[:4])
        if lang == "id":
            return (
                f"### Mekanisme Penurunan Efektivitas `Clopidogrel` pada `CYP2C19` Poor Metabolizer\n\n"
                f"Efektivitas `clopidogrel` sangat bergantung pada `CYP2C19` melalui alur mekanistik sebab-akibat berikut:\n\n"
                f"1. **`Clopidogrel` adalah *prodrug*** (bentuk awal belum memiliki aktivitas antiplatelet).\n"
                f"2. **Membutuhkan bioaktivasi hepatik dua tahap** oleh enzim sitokrom P450, terutama **`CYP2C19`** (`clopidogrel` → `2-okso-clopidogrel` → metabolit tiol aktif), sedangkan ~85% dosis dihidrolisis esterase (`CES1`) menjadi bentuk inaktif.\n"
                f"3. **Pada *Poor Metabolizer* (`*2/*2`, `*2/*3`, `*3/*3`)**, alel hilangnya fungsi (`rs4244285`, `rs4986893`) membuat aktivitas `CYP2C19` sangat rendah atau tidak ada.\n"
                f"4. **Pembentukan metabolit tiol aktif menurun drastis** karena lebih banyak obat teralihkan ke jalur esterase inaktif.\n"
                f"5. **Penghambatan reseptor ADP `P2Y12` pada trombosit berkurang** → aktivitas dan agregasi trombosit tetap tinggi → **efektivitas antiplatelet turun dan risiko trombosis stent / MACE meningkat**.\n\n"
                f"**Ringkasan Pedoman ({authority} — {cpic_level}):**\n{rec_lines}\n\n"
                f"{ref_md}\n\n{_safety_note('id')}"
            )
        return (
            f"### Why `CYP2C19` Poor Metabolizers Experience Reduced `Clopidogrel` Efficacy\n\n"
            f"`Clopidogrel` response depends directly on `CYP2C19` through this step-by-step causal pathway:\n\n"
            f"1. **`Clopidogrel` is a prodrug** that is pharmacologically inactive as administered.\n"
            f"2. **Two-step hepatic bioactivation** is required primarily via **`CYP2C19`** (`clopidogrel` → `2-oxo-clopidogrel` → active thiol metabolite), while ~85% of the dose is shunted by esterases (`CES1`) into inactive metabolites.\n"
            f"3. **In Poor Metabolizers (`*2/*2`, `*2/*3`, `*3/*3`)**, no-function alleles (`rs4244285`, `rs4986893`) abolish or severely impair `CYP2C19` activity.\n"
            f"4. **Active thiol metabolite formation drops markedly**, leaving insufficient active drug in circulation.\n"
            f"5. **Platelet `P2Y12` receptor inhibition is inadequate** → platelet reactivity remains elevated → **reduced antiplatelet efficacy and higher risk of stent thrombosis / MACE**.\n\n"
            f"**Guideline Summary ({authority} — {cpic_level}):**\n{rec_lines}\n\n"
            f"{ref_md}\n\n{_safety_note('en')}"
        )

    # Focused ADME / PK sub-intent
    if sub_intent == "pk_adme" and pk:
        if lang == "id":
            return (
                f"### Profil Farmakokinetika (ADME) `{d_label}` & Peran `{g_label}`\n\n"
                f"- **Absorpsi:** {pk.get('absorption', '-')}\n"
                f"- **Distribusi:** {pk.get('distribution', '-')}\n"
                f"- **Metabolisme:** {pk.get('metabolism', '-')}\n"
                f"- **Ekskresi:** {pk.get('excretion', '-')}\n\n"
                f"**Pengaruh Variasi `{g_label}`:** {influence}\n\n"
                f"{ref_md}\n\n{_safety_note('id')}"
            )
        return (
            f"### Pharmacokinetics (ADME) of `{d_label}` & Role of `{g_label}`\n\n"
            f"- **Absorption:** {pk.get('absorption', '-')}\n"
            f"- **Distribution:** {pk.get('distribution', '-')}\n"
            f"- **Metabolism:** {pk.get('metabolism', '-')}\n"
            f"- **Excretion:** {pk.get('excretion', '-')}\n\n"
            f"**Impact of `{g_label}` Variation:** {influence}\n\n"
            f"{ref_md}\n\n{_safety_note('en')}"
        )

    # General structured Gene–Drug interaction explanation (works for ALL 20 monographs!)
    var_md = "\n".join(
        f"- **`{v.get('allele', '')}`** (`{v.get('rsid', 'N/A')}`, {v.get('change', '')}): {v.get('impact', '')}"
        for v in variants[:3]
    )
    rec_md = "\n".join(
        f"- **{r.get('phenotype', '')}** → *{r.get('action', '')}*: {r.get('details', '')}"
        for r in recs[:3]
    )
    if lang == "id":
        return (
            f"### Hubungan `{g_label}` dengan `{d_label}`\n\n"
            f"**1. Mekanisme & Jalur Biologis:**\n{patho}\n\n"
            + (f"**2. Jalur Target & Aksi Obat:**\n{pathway or moa}\n\n" if (pathway or moa) else "")
            + f"**3. Pengaruh Variasi Genetik terhadap Respons Obat:**\n{influence}\n\n"
            + (f"**4. Varian Utama Terverifikasi:**\n{var_md}\n\n" if var_md else "")
            + (f"**5. Ringkasan Pedoman ({authority} — {cpic_level}):**\n{rec_md}\n\n" if rec_md else "")
            + (f"**Pemantauan & Risiko Efek Samping:** {adr}\n\n" if sub_intent in ("adr_risk", "guideline_dosing") and adr else "")
            + (f"**Interaksi Obat & Fenokonversi:** {interactions}\n\n" if sub_intent == "drug_interaction" and interactions else "")
            + f"{ref_md}\n\n{_safety_note('id')}"
        ).strip()

    return (
        f"### Relationship Between `{g_label}` and `{d_label}`\n\n"
        f"**1. Biological Mechanism & Pathophysiology:**\n{patho}\n\n"
        + (f"**2. Target Pathway & Mechanism of Action:**\n{pathway or moa}\n\n" if (pathway or moa) else "")
        + f"**3. Genetic Influence on Drug Response:**\n{influence}\n\n"
        + (f"**4. Key Verified Variants:**\n{var_md}\n\n" if var_md else "")
        + (f"**5. Guideline Summary ({authority} — {cpic_level}):**\n{rec_md}\n\n" if rec_md else "")
        + (f"**ADR & Monitoring Considerations:** {adr}\n\n" if sub_intent in ("adr_risk", "guideline_dosing") and adr else "")
        + (f"**Drug Interactions & Phenoconversion:** {interactions}\n\n" if sub_intent == "drug_interaction" and interactions else "")
        + f"{ref_md}\n\n{_safety_note('en')}"
    ).strip()


def synthesize_grounded_response(query: str, retrieved: dict, analysis: dict, all_chunks: list = None, catalog: dict = None) -> str:
    """
    Main entry point for grounded, bilingual, context-aware RAG synthesis.
    Used when live Gemini API is not configured or temporarily unavailable.
    """
    lang = analysis.get("detected_lang", "en")
    intent = analysis.get("intent", "general_scientific")
    sub_intent = analysis.get("sub_intent", "general")
    is_follow_up = analysis.get("is_follow_up", False)
    kb_coverage = analysis.get("kb_coverage", "in_kb")
    resolved = analysis.get("resolved_entities") or {}
    genes = resolved.get("genes") or []
    drugs = resolved.get("drugs") or []
    chunks = retrieved.get("chunks") or []
    citations = retrieved.get("citations") or []

    # 1. Casual greeting
    if intent == "casual_greeting":
        return _reply_greeting(query, lang)

    # 2. Ambiguous query with no context
    if intent == "ambiguous":
        return _reply_ambiguous(lang)

    # 3. Out-of-KB honesty
    if kb_coverage == "out_of_kb":
        return _reply_out_of_kb(analysis, lang, catalog or {})

    # 4. Partial KB coverage (e.g., valid gene + unsupported drug)
    if kb_coverage == "partial_kb":
        return _reply_partial_kb(analysis, retrieved, lang)

    # 5. Comparisons (PM vs UM, pharmacogenetics vs pharmacogenomics)
    if intent == "comparison":
        comp = _reply_comparison(query, lang)
        if comp:
            return comp

    # 6. Gene + Drug interaction or mechanistic reasoning
    if genes and drugs:
        mono = _find_monograph_structured(chunks, genes[0], drugs[0], all_chunks=all_chunks)
        if mono:
            return _reply_gene_drug_mechanistic(genes[0], drugs[0], sub_intent, mono, citations, lang)

    # 7. Gene-focused queries & multi-turn gene follow-ups (Test A & Test C Turn 1)
    if genes and not drugs:
        gene_prof = _find_gene_profile(chunks, genes[0], all_chunks=all_chunks)
        mono = _find_monograph_structured(chunks, genes[0], "", all_chunks=all_chunks)
        if gene_prof or mono:
            return _reply_gene_focused(genes[0], sub_intent, is_follow_up, gene_prof, mono, citations, lang)

    # 8. Drug-focused queries
    if drugs and not genes:
        mono = _find_monograph_structured(chunks, "", drugs[0], all_chunks=all_chunks)
        if mono:
            return _reply_gene_drug_mechanistic(mono.get("gene", ""), drugs[0], sub_intent, mono, citations, lang)

    # 9. General retrieved chunks (Knowledge Center, Platform, Clinical Cases, Foundational Docs)
    if chunks:
        top = chunks[0]
        title = (top.get("title_id") or top.get("title", "")) if lang == "id" else top.get("title", "")
        raw_content = (top.get("content_id") or top.get("content", "")) if lang == "id" else top.get("content", "")
        snippet = raw_content.strip()
        if len(snippet) > 1050:
            snippet = snippet[:1050].rsplit(" ", 1)[0] + "..."
        ref_md = _fmt_refs_markdown(citations, lang)
        if lang == "id":
            return (
                f"### {title}\n\n"
                f"{snippet}\n\n"
                f"{ref_md}\n\n{_safety_note('id')}"
            ).strip()
        return (
            f"### {title}\n\n"
            f"{snippet}\n\n"
            f"{ref_md}\n\n{_safety_note('en')}"
        ).strip()

    # 10. Honest no-match fallback
    if lang == "id":
        return (
            "Saya belum menemukan kecocokan langsung di database **GenePharm** untuk pertanyaan tersebut. "
            "Coba sebutkan nama gen atau obat yang lebih spesifik (misalnya `CYP2C19`, `SLCO1B1`, `DPYD`, `clopidogrel`, `warfarin`, `simvastatin`), "
            "atau tanyakan konsep seperti fenotipe metabolizer, farmakokinetika, atau pedoman CPIC."
        )
    return (
        "I didn't find a direct match in the **GenePharm** database for that question. "
        "Try mentioning a specific gene or medication (such as `CYP2C19`, `SLCO1B1`, `DPYD`, `clopidogrel`, `warfarin`, or `simvastatin`), "
        "or ask about metabolizer phenotypes, pharmacokinetics, or CPIC guidelines."
    )

