"""
GenePharm — Geno Conversation Intelligence, Intent Classification,
Coreference Resolution, Typo Tolerance, and Isolated Session Memory.
Pure Python 3.9+ stdlib.
"""

import difflib
import re
import threading
import time
from collections import OrderedDict

# Known Indonesian/English drug & concept aliases -> canonical GenePharm tokens
DRUG_ALIASES = {
    "clopidogrel": "clopidogrel",
    "klopidogrel": "clopidogrel",
    "plavix": "clopidogrel",
    "olaparib": "olaparib",
    "lynparza": "olaparib",
    "ivacaftor": "ivacaftor",
    "kalydeco": "ivacaftor",
    "warfarin": "warfarin",
    "coumadin": "warfarin",
    "fluorouracil": "5-fluorouracil",
    "fluorourasil": "5-fluorouracil",
    "5-fluorouracil": "5-fluorouracil",
    "5-fu": "5-fluorouracil",
    "5fu": "5-fluorouracil",
    "capecitabine": "5-fluorouracil",
    "kapecitabin": "5-fluorouracil",
    "abacavir": "abacavir",
    "abakavir": "abacavir",
    "ziagen": "abacavir",
    "simvastatin": "simvastatin",
    "zocor": "simvastatin",
    "statin": "simvastatin",
    "carbamazepine": "carbamazepine",
    "karbamazepin": "carbamazepine",
    "tegretol": "carbamazepine",
    "allopurinol": "allopurinol",
    "alopurinol": "allopurinol",
    "zyloprim": "allopurinol",
    "escitalopram": "escitalopram",
    "lexapro": "escitalopram",
    "omeprazole": "omeprazole",
    "omeprazol": "omeprazole",
    "prilosec": "omeprazole",
    "tamoxifen": "tamoxifen",
    "tamoksifen": "tamoxifen",
    "nolvadex": "tamoxifen",
    "codeine": "codeine",
    "kodein": "codeine",
    "atomoxetine": "atomoxetine",
    "atomoksetin": "atomoxetine",
    "strattera": "atomoxetine",
    "mercaptopurine": "6-mercaptopurine",
    "merkaptopurin": "6-mercaptopurine",
    "6-mercaptopurine": "6-mercaptopurine",
    "6-mp": "6-mercaptopurine",
    "6mp": "6-mercaptopurine",
    "azathioprine": "azathioprine",
    "azatioprin": "azathioprine",
    "imuran": "azathioprine",
    "tacrolimus": "tacrolimus",
    "takrolimus": "tacrolimus",
    "prograf": "tacrolimus",
    "efavirenz": "efavirenz",
    "efavirens": "efavirenz",
    "sustiva": "efavirenz",
    "rasburicase": "rasburicase",
    "rasburikase": "rasburicase",
    "elitek": "rasburicase",
    "irinotecan": "irinotecan",
    "irinotekan": "irinotecan",
    "camptosar": "irinotecan",
}

GENE_ALIASES = {
    "cyp2c19": "CYP2C19",
    "cyp2c9": "CYP2C9",
    "cyp2d6": "CYP2D6",
    "cyp2b6": "CYP2B6",
    "cyp3a5": "CYP3A5",
    "vkorc1": "VKORC1",
    "slco1b1": "SLCO1B1",
    "oatp1b1": "SLCO1B1",
    "dpyd": "DPYD",
    "dpd": "DPYD",
    "tpmt": "TPMT",
    "nudt15": "NUDT15",
    "ugt1a1": "UGT1A1",
    "g6pd": "G6PD",
    "cftr": "CFTR",
    "brca1": "BRCA1",
    "brca2": "BRCA2",
    "hla-b*57:01": "HLA-B*57:01",
    "hla-b*5701": "HLA-B*57:01",
    "hlab5701": "HLA-B*57:01",
    "57:01": "HLA-B*57:01",
    "hla-b*15:02": "HLA-B*15:02",
    "hla-b*1502": "HLA-B*15:02",
    "hlab1502": "HLA-B*15:02",
    "15:02": "HLA-B*15:02",
    "hla-b*58:01": "HLA-B*58:01",
    "hla-b*5801": "HLA-B*58:01",
    "hlab5801": "HLA-B*58:01",
    "58:01": "HLA-B*58:01",
}

# Common real biomedical genes & drugs NOT curated in GenePharm's 20 monographs
KNOWN_OUT_OF_KB_GENES = {
    "cyp1a2", "cyp2a6", "cyp2e1", "cyp3a4", "cyp4f2", "abcb1", "abcg2", "mthfr",
    "oprm1", "nat2", "comt", "htr2a", "slc6a4", "cacna1s", "ryr1", "ifnl3",
    "mt-rnr1", "hla-a*31:01", "hla-a*3101", "hla-b*15:11", "f5", "f2", "apoe",
    "egfr", "kras", "braf", "alk", "erbb2", "her2", "ptgs1", "ces1", "slc22a1", "oct1"
}

KNOWN_OUT_OF_KB_DRUGS = {
    "metformin", "digoxin", "digoksin", "paracetamol", "parasetamol", "acetaminophen",
    "ibuprofen", "naproxen", "diclofenac", "diklofenak", "nicotine", "nikotin",
    "caffeine", "kafein", "atorvastatin", "rosuvastatin", "pravastatin", "fluvastatin",
    "amitriptyline", "amitriptilin", "sertraline", "sertralin", "fluoxetine", "fluoksetin",
    "voriconazole", "vorikonazol", "phenytoin", "fenitoin", "methotrexate", "metotreksat",
    "amoxicillin", "amoksisilin", "rifampicin", "rifampisin", "isoniazid", "lithium",
    "haloperidol", "tramadol", "oxycodone", "oksikodon", "fentanyl", "fentanil",
    "losartan", "amlodipine", "amlodipin", "lisinopril", "captopril", "kaptopril",
    "metoprolol", "propranolol", "bisoprolol", "insulin", "vancomycin", "vankomisin",
    "gentamicin", "gentamisin", "cisplatin", "doxorubicin", "paclitaxel", "imatinib",
    "gefitinib", "erlotinib", "ceftriaxone", "ciprofloxacin", "siprofloksasin",
    "celecoxib", "selekoksib", "meloxicam", "meloksikam", "clozapine", "klozapin",
    "risperidone", "risperidon", "aripiprazole", "valproate", "valproat", "levetiracetam"
}

PHENOTYPE_PATTERNS = [
    (r"\b(ultrarapid\s+metabolizer|ultra-rapid\s+metabolizer|metabolizer\s+ultrarapid|\bum\b)", "Ultrarapid Metabolizer"),
    (r"\b(rapid\s+metabolizer|metabolizer\s+rapid|\brm\b)", "Rapid Metabolizer"),
    (r"\b(normal\s+metabolizer|extensive\s+metabolizer|metabolizer\s+normal|\bnm\b)", "Normal Metabolizer"),
    (r"\b(intermediate\s+metabolizer|metabolizer\s+intermediet|metabolizer\s+intermediate|\bim\b)", "Intermediate Metabolizer"),
    (r"\b(poor\s+metabolizer|metabolizer\s+buruk|metabolizer\s+lambat|\bpm\b)", "Poor Metabolizer"),
    (r"\b(decreased\s+function|fungsi\s+menurun|aktivitas\s+menurun|aktivitasnya\s+menurun)", "Decreased / Reduced Function"),
    (r"\b(no\s+function|hilangnya\s+fungsi|loss\s+of\s+function)", "No Function"),
]

# Fuzzy vocabulary for typo correction (strictly high-precision domain terms)
FUZZY_VOCAB = list(DRUG_ALIASES.keys()) + [
    "cyp2c19", "cyp2c9", "cyp2d6", "cyp2b6", "cyp3a5", "vkorc1", "slco1b1", "oatp1b1",
    "dpyd", "tpmt", "nudt15", "ugt1a1", "g6pd", "cftr", "brca1", "brca2",
    "pharmacogenomics", "farmakogenomik", "pharmacogenetics", "farmakogenetika",
    "pharmacokinetics", "farmakokinetik", "farmakokinetika",
    "pharmacodynamics", "farmakodinamik", "farmakodinamika",
    "metabolizer", "metabolism", "metabolisme", "bioactivation", "bioaktivasi",
    "myopathy", "miopati", "rhabdomyolysis", "rabdomiolisis",
    "hypersensitivity", "hipersensitivitas", "thrombosis", "trombosis",
    "aggregation", "agregasi", "platelet", "trombosit", "transporter",
    "prodrug", "phenotype", "fenotipe", "genotype", "genotipe", "polymorphism", "polimorfisme"
]

GREETING_RE = re.compile(
    r"^(?:hai|halo|hello|hi|hey|hei|selamat\s+(?:pagi|siang|sore|malam)|good\s+(?:morning|afternoon|evening)|"
    r"apa\s+kabar|how\s+are\s+you|makasih|terima\s+kasih|thanks|thank\s+you|thx|ok|oke|okay|siap|mantap|keren|"
    r"siapa\s+(?:kamu|anda|geno)|who\s+are\s+you|kenalan\s+dong)[\s!.,?🧬]*$",
    re.I
)

GREETING_WITH_NAME_RE = re.compile(
    r"^(?:hai|halo|hello|hi|hey|hei)\s+geno\b[\s!.,?🧬]*(?:apa\s+kabar|how\s+are\s+you|lagi\s+apa|bisa\s+bantu\s+apa)?[\s!.,?🧬]*$",
    re.I
)

FOLLOWUP_MARKERS_ID = [
    "fungsinya", "aktivitasnya", "dampaknya", "efeknya", "hubungannya", "mekanismenya",
    "akibatnya", "pengaruhnya", "perannya", "risikonya", "dosisnya", "alternatifnya",
    "rekomendasinya", "efek sampingnya", "variannya", "alelnya", "fenotipenya",
    "gen ini", "gen tersebut", "enzim ini", "enzim tersebut", "obat ini", "obat tersebut",
    "hal tersebut", "hal ini", "kondisi tersebut", "kondisi ini", "variasi gen ini",
    "kalau aktivitasnya", "jika aktivitasnya", "bila aktivitasnya",
    "obat apa saja", "obat apa aja", "apa saja obatnya", "yang dipengaruhi",
    "kenapa hal", "mengapa hal", "kenapa bisa", "mengapa bisa", "terus ", "lalu ",
    "bagaimana kalau", "bagaimana jika", "gimana kalau", "gimana jika",
    "apa dampaknya", "apa akibatnya", "apa hubungannya", "apa fungsinya",
    "jelaskan lebih", "contohnya", "maksudnya", "selain itu"
]

FOLLOWUP_MARKERS_EN = [
    "its function", "its role", "its activity", "its effect", "its impact", "its side effects",
    "this gene", "that gene", "this enzyme", "that enzyme", "this drug", "that drug",
    "this variant", "that variant", "these variants", "which drugs", "what drugs",
    "drugs affected", "why does it", "why does that", "why does this", "how does it",
    "what happens if", "what if its", "what is its", "what about ", "tell me more",
    "explain more", "and what ", "impact on ", "effect on ", "how is it related",
    "how does that", "why can this"
]

ID_LANG_WORDS = {
    "apa", "apakah", "kenapa", "knp", "mengapa", "bagaimana", "gimana", "gmn", "bedanya", "perbedaan",
    "sih", "dong", "ya", "iya", "nih", "deh", "kok", "loh", "kan", "obat", "dosis", "pasien", "efek", "samping",
    "jelaskan", "jelasin", "bisa", "dapat", "kalau", "kalo", "jika", "bila", "gen", "varian",
    "variasi", "interaksi", "tolong", "nggak", "gak", "ga", "tidak", "tdk", "bukan", "yang", "yg",
    "dan", "atau", "dengan", "dgn", "untuk", "utk", "pada", "dari", "dalam", "terhadap", "adalah",
    "merupakan", "fungsinya", "fungsi", "aktivitasnya", "aktivitas", "hubungannya", "hubungan",
    "dampaknya", "dampak", "menurun", "meningkat", "meningkatkan", "menurunkan", "risiko", "miopati",
    "trombosit", "agregasi", "dipengaruhi", "memengaruhi", "pengaruhi", "saja", "aja", "hai", "halo",
    "hallo", "pagi", "siang", "sore", "malam", "selamat", "makasih", "terima", "kasih", "siapa",
    "kamu", "aku", "saya", "gw", "gue", "efektivitas", "resistensi", "mekanisme", "mekanismenya",
    "farmakogenomik", "farmakogenetika", "farmakologi", "farmakokinetik", "farmakokinetika",
    "farmakodinamik", "farmakodinamika", "metabolisme", "fenotipe", "genotipe", "pedoman",
    "mengalami", "penurunan", "peningkatan", "ini", "itu", "tersebut", "hal", "boleh", "tanya",
    "minta", "cara", "kerja", "buat", "tentang", "lanjut", "lanjutin", "terus", "trus", "lalu",
    "contoh", "contohnya", "maksud", "maksudnya", "oke", "siap", "coba", "kasih", "tahu", "tau",
    "bikin", "jadi", "jd", "karena", "krn", "soalnya", "sebutkan", "sebutin", "bandingkan", "bandingin",
    "pengaruh", "pengaruhnya", "akibat", "akibatnya", "penyebab", "penyebabnya", "gejala", "terapi",
    "pengobatan", "penyakit", "tubuh", "hati", "ginjal", "darah", "otot", "kolesterol", "jantung",
    "lambung", "maag", "nyeri", "kanker", "alergi", "ruam", "reaksi", "enzim", "kadar", "bahaya",
    "aman", "bolehkah", "haruskah", "perlu", "berapa", "kapan", "dimana", "mana", "sama", "beda",
    "lebih", "kurang", "tinggi", "rendah", "naik", "turun", "cepat", "lambat", "banget", "bgt",
    "bindo", "indonesia", "bahasa", "jelas", "dong", "yaa", "kak", "min", "sis", "bro", "pake", "pakai"
}

# Strict English non-technical function/conversational words (exclude scientific loanwords often mixed into Indonesian)
STRICT_EN_WORDS = {
    "what", "how", "why", "when", "where", "which", "who", "explain", "compare",
    "difference", "between", "does", "do", "can", "could", "should", "would",
    "is", "are", "was", "were", "the", "and", "with", "for", "from", "into",
    "about", "this", "that", "these", "those", "its", "their", "your", "my",
    "hello", "hi", "hey", "thanks", "thank", "please", "tell", "give", "show",
    "affected", "increase", "increases", "decrease", "decreases", "reduced",
    "happens", "related", "causes", "cause", "meaning", "mean", "english", "speak"
}

EN_LANG_WORDS = STRICT_EN_WORDS | {
    "drug", "drugs", "gene", "genes", "variant", "variants", "patient", "patients",
    "effect", "effects", "impact", "risk", "mechanism", "metabolism", "function",
    "activity", "decreased", "increased", "efficacy", "toxicity", "myopathy",
    "platelet", "aggregation", "guideline", "guidelines"
}

EXPLICIT_ID_SWITCH_RE = re.compile(
    r"\b(?:bahasa\s+indonesia|pakai\s+bindo|pake\s+bindo|jawab\s+(?:pakai|pake|dalam)\s+(?:indo|indonesia|bindo)|speak\s+indonesian|in\s+indonesian)\b",
    re.I
)
EXPLICIT_EN_SWITCH_RE = re.compile(
    r"\b(?:in\s+english|speak\s+english|switch\s+to\s+english|pakai\s+bahasa\s+inggris|pake\s+bahasa\s+inggris|jawab\s+(?:pakai|pake|dalam)\s+(?:english|inggris))\b",
    re.I
)

WORD_RE = re.compile(r"[a-zA-Z0-9]+(?:[\*\-:][a-zA-Z0-9]+)*")
RSID_RE = re.compile(r"\brs\d{3,10}\b", re.I)
STAR_ALLELE_RE = re.compile(r"(?:[a-z0-9\-]+)?\*\d+[a-z0-9:\-]*", re.I)
GENERIC_GENE_RE = re.compile(r"\b(?:CYP\d[A-Z]\d+|HLA-[A-Z]\*\d+:\d+|SLC[O0-9A-Z]{2,}|UGT\d[A-Z]\d+|ABC[A-Z]\d+|NAT\d|MTHFR|OPRM1|COMT|VKORC1|DPYD|TPMT|NUDT15|G6PD|CFTR|BRCA[12]|RYR1|CACNA1S|IFNL3|MT-RNR1)\b", re.I)


def _score_lang(text: str):
    words = [w.lower() for w in re.findall(r"[a-zA-Z]+", text or "")]
    id_hits = sum(1 for w in words if w in ID_LANG_WORDS)
    en_strict = sum(1 for w in words if w in STRICT_EN_WORDS)
    en_all = sum(1 for w in words if w in EN_LANG_WORDS)
    # Count Indonesian -nya suffixes (fungsinya, efeknya, dosisnya, dll.)
    nya_hits = sum(1 for w in words if len(w) >= 5 and w.endswith("nya"))
    return id_hits + nya_hits, en_strict, en_all


def detect_query_language(text: str, history=None, session_lang: str = None, fallback: str = "en") -> str:
    """
    Sticky bilingual language detector:
      1. Explicit language switch request wins immediately ("pakai bahasa Indonesia" / "in English").
      2. Determine locked conversation language from session_lang or previous user turns in history.
      3. On Turn 1 (no locked language): strictly match the user's opening language (ID vs EN).
      4. On Turn 2+ (conversation already started in ID or EN): STAY in that conversation language
         even if the user includes technical English terms (e.g., "poor metabolizer", "CYP2C19"),
         switching only when the user clearly writes a full turn in the other language.
    """
    raw = (text or "").strip()
    if EXPLICIT_ID_SWITCH_RE.search(raw):
        return "id"
    if EXPLICIT_EN_SWITCH_RE.search(raw):
        return "en"

    # Determine locked conversation language from session state or earlier user turns
    locked_lang = session_lang if session_lang in ("id", "en") else None
    if not locked_lang and history:
        for msg in history:
            if msg.get("role") == "user" and msg.get("content"):
                p_id, p_en_s, p_en_a = _score_lang(msg["content"])
                if p_id > p_en_s and p_id >= 1:
                    locked_lang = "id"
                    break
                if p_en_s > p_id and p_en_s >= 1:
                    locked_lang = "en"
                    break
                if p_en_a > p_id and p_en_a >= 2:
                    locked_lang = "en"
                    break

    id_hits, en_strict, en_all = _score_lang(raw)

    # Turn 2+: Sticky conversation language — preserve started language unless user clearly switches
    if locked_lang == "id":
        if en_strict >= 2 and id_hits == 0:
            return "en"
        return "id"

    if locked_lang == "en":
        if id_hits >= 2 and en_strict == 0:
            return "id"
        return "en"

    # Turn 1 (fresh conversation): detect directly from user's opening message
    if id_hits > en_strict and id_hits >= 1:
        return "id"
    if en_strict > id_hits and en_strict >= 1:
        return "en"
    if id_hits >= 1:
        return "id"
    if en_all >= 1:
        return "en"

    return "id" if fallback == "id" else "en"


def normalize_and_correct_typos(text: str):
    """Correct common domain typos (e.g., clopidogel -> clopidogrel, simvastain -> simvastatin)."""
    tokens = WORD_RE.findall(text or "")
    corrected_text = text or ""
    corrections = []

    for tok in tokens:
        low = tok.lower()
        if len(low) < 5:
            continue
        if low in DRUG_ALIASES or low in GENE_ALIASES or low in ID_LANG_WORDS or low in EN_LANG_WORDS:
            continue
        if low in KNOWN_OUT_OF_KB_GENES or low in KNOWN_OUT_OF_KB_DRUGS:
            continue
        if RSID_RE.match(low) or "*" in low:
            continue

        # Only fuzzy match tokens with high similarity (>= 0.84) to avoid false corrections
        matches = difflib.get_close_matches(low, FUZZY_VOCAB, n=1, cutoff=0.84)
        if matches and matches[0] != low:
            target = matches[0]
            # Avoid corrupting distinct genes with different digits (e.g. CYP2C9 vs CYP2C19)
            if low.startswith("cyp") and target.startswith("cyp") and re.findall(r"\d+", low) != re.findall(r"\d+", target):
                continue
            canonical = GENE_ALIASES.get(target, DRUG_ALIASES.get(target, target))
            corrected_text = re.sub(rf"\b{re.escape(tok)}\b", canonical, corrected_text, flags=re.I)
            corrections.append({"from": tok, "to": canonical})

    return corrected_text, corrections


def extract_entities(text: str, catalog=None):
    """Extract in-KB genes/drugs/rsIDs/alleles/phenotypes AND out-of-KB biomedical entities."""
    low = (text or "").lower()
    in_kb_genes = []
    in_kb_drugs = []
    out_kb_genes = []
    out_kb_drugs = []
    phenotypes = []

    kb_genes_lower = {g.lower(): g for g in (catalog or {}).get("genes", [])}
    for alias, canon in GENE_ALIASES.items():
        if re.search(rf"(?<![a-z0-9]){re.escape(alias)}(?![a-z0-9])", low):
            if canon not in in_kb_genes:
                in_kb_genes.append(canon)
    # Also check generic HLA-B mention without allele
    if not any(g.startswith("HLA-B") for g in in_kb_genes) and re.search(r"\bhla-?b\b", low):
        in_kb_genes.append("HLA-B")

    for alias, canon in DRUG_ALIASES.items():
        if re.search(rf"(?<![a-z0-9]){re.escape(alias)}(?![a-z0-9])", low):
            if canon not in in_kb_drugs:
                in_kb_drugs.append(canon)

    # Detect out-of-KB genes
    for g_match in GENERIC_GENE_RE.findall(text or ""):
        g_up = g_match.upper()
        g_low = g_match.lower()
        if g_low in GENE_ALIASES or g_low in kb_genes_lower:
            continue
        if g_up not in out_kb_genes:
            out_kb_genes.append(g_up)
    for og in KNOWN_OUT_OF_KB_GENES:
        if re.search(rf"(?<![a-z0-9]){re.escape(og)}(?![a-z0-9])", low):
            g_up = og.upper()
            if g_up not in out_kb_genes and og not in GENE_ALIASES:
                out_kb_genes.append(g_up)

    # Detect out-of-KB drugs
    for od in KNOWN_OUT_OF_KB_DRUGS:
        if re.search(rf"(?<![a-z0-9]){re.escape(od)}(?![a-z0-9])", low):
            # Ignore "aspirin" if clopidogrel is also discussed (dual antiplatelet clinical case)
            if od == "aspirin" and "clopidogrel" in in_kb_drugs:
                continue
            if od not in out_kb_drugs:
                out_kb_drugs.append(od)

    rsids = sorted({m.lower() for m in RSID_RE.findall(low)})
    alleles = sorted({m.lower() for m in STAR_ALLELE_RE.findall(low)})

    for pat, label in PHENOTYPE_PATTERNS:
        if re.search(pat, low):
            if label not in phenotypes:
                phenotypes.append(label)

    return {
        "genes": in_kb_genes,
        "drugs": in_kb_drugs,
        "out_kb_genes": out_kb_genes,
        "out_kb_drugs": out_kb_drugs,
        "rsids": rsids,
        "alleles": alleles,
        "phenotypes": phenotypes
    }


def is_follow_up_query(text: str, current_entities: dict, active_state: dict) -> bool:
    """Detect whether the current message refers back to prior conversation context."""
    low = (text or "").lower().strip()
    has_prior_topic = bool(active_state.get("genes") or active_state.get("drugs") or active_state.get("topic_terms"))
    if not has_prior_topic:
        return False

    if any(m in low for m in FOLLOWUP_MARKERS_ID) or any(m in low for m in FOLLOWUP_MARKERS_EN):
        return True

    # Short question with no new explicit gene or drug while an active topic exists
    words = low.split()
    no_new_entity = not (
        current_entities["genes"] or current_entities["drugs"]
        or current_entities["out_kb_genes"] or current_entities["out_kb_drugs"]
    )
    if no_new_entity and len(words) <= 14:
        return True

    # Mentions a phenotype or clinical effect (e.g., "poor metabolizer", "agregasi trombosit", "miopati")
    # without repeating the gene/drug from earlier turns
    if (not current_entities["genes"] or not current_entities["drugs"]) and (
        current_entities["phenotypes"]
        or any(k in low for k in (
            "agregasi", "trombosit", "platelet", "efektivitas", "efficacy",
            "miopati", "myopathy", "perdarahan", "bleeding", "toksisitas", "toxicity",
            "dosis", "dose", "statin", "efek samping", "side effect", "alternatif", "alternative"
        ))
    ):
        return True

    return False


def classify_intent(text: str, current_entities: dict, resolved_entities: dict, is_follow_up: bool, has_history: bool):
    """Classify user question into structured intent + sub_intent for targeted RAG & reasoning."""
    raw = (text or "").strip()
    low = raw.lower()

    if GREETING_RE.match(raw) or GREETING_WITH_NAME_RE.match(raw):
        return "casual_greeting", "greeting"

    # Very short/vague query with no history and no entities -> ask 1 clarifying question
    if (
        len(raw.split()) <= 2
        and not has_history
        and not resolved_entities["genes"]
        and not resolved_entities["drugs"]
        and not resolved_entities["out_kb_genes"]
        and not resolved_entities["out_kb_drugs"]
        and not any(k in low for k in ("farmakogenomik", "pharmacogenomics", "cpic", "snp", "adme", "pk", "pd", "quiz", "kuis", "simulator", "database", "pubchem"))
    ):
        return "ambiguous", "needs_clarification"

    # Platform / website feature query
    if any(k in low for k in (
        "genepharm", "virtual patient", "simulator", "simulasi", "kuis", "quiz",
        "pubchem", "open targets", "opentargets", "fitur website", "database genepharm",
        "berapa monograf", "how many monographs", "3d structure", "struktur 3d"
    )) and not (resolved_entities["genes"] and any(k in low for k in ("mengapa", "kenapa", "mekanisme", "why", "mechanism"))):
        return "platform_database", "platform_info"

    # Comparison query
    if any(k in low for k in (
        "beda", "bedanya", "perbedaan", "bandingkan", "perbandingan", "vs", "versus",
        "compare", "comparison", "difference between", "distinguish"
    )):
        return "comparison", "compare"

    # Clinical case query
    if any(k in low for k in (
        "kasus", "studi kasus", "case study", "clinical case", "pasien laki-laki", "pasien perempuan",
        "pasien pria", "pasien wanita", "seorang pasien", "a patient with", "year-old patient", "tahun dengan"
    )):
        return "clinical_case", "case_analysis"

    # Determine sub-aspect for mechanistic / gene / drug queries
    sub = "general"
    if any(k in low for k in ("obat apa saja", "obat apa aja", "obat yang dipengaruhi", "which drugs", "what drugs", "drugs affected", "dipengaruhi")):
        sub = "affected_drugs"
    elif any(k in low for k in ("aktivitasnya menurun", "aktivitas menurun", "fungsi menurun", "hilangnya fungsi", "decreased activity", "reduced activity", "if its activity")):
        sub = "reduced_activity"
    elif any(k in low for k in ("fungsinya", "apa fungsi", "fungsi normal", "perannya", "peran gen", "its function", "what is the function", "role of")):
        sub = "function"
    elif any(k in low for k in ("agregasi", "trombosit", "platelet", "p2y12", "stent", "trombosis", "thrombosis")):
        sub = "platelet_impact"
    elif any(k in low for k in ("miopati", "myopathy", "otot", "muscle", "rabdomiolisis", "rhabdomyolysis")):
        sub = "myopathy_mechanism"
    elif any(k in low for k in ("efek samping", "toksisitas", "adr", "side effect", "toxicity", "adverse", "bahaya", "risiko")):
        sub = "adr_risk"
    elif any(k in low for k in ("dosis", "rekomendasi", "pedoman", "alternatif", "cpic", "dose", "dosing", "guideline", "recommendation", "alternative")):
        sub = "guideline_dosing"
    elif any(k in low for k in ("interaksi obat", "fenokonversi", "phenoconversion", "inhibitor", "inducer")):
        sub = "drug_interaction"
    elif any(k in low for k in ("varian", "alel", "snp", "rsid", "mutasi", "polimorfisme", "variant", "allele")):
        sub = "variants"
    elif any(k in low for k in ("adme", "absorpsi", "absorption", "distribusi", "distribution", "ekskresi", "excretion", "farmakokinetik", "pharmacokinetic", "klirens", "clearance")):
        sub = "pk_adme"
    elif any(k in low for k in ("farmakodinamik", "pharmacodynamic", "reseptor", "receptor", "target obat", "mechanism of action", "moa")):
        sub = "pd_moa"
    elif any(k in low for k in ("mengapa", "kenapa", "mekanisme", "bagaimana cara", "dampaknya", "akibatnya", "why", "mechanism", "pathway", "how does")):
        sub = "mechanism"
    elif any(k in low for k in ("apa itu", "apakah", "jelaskan tentang", "what is", "define", "overview")):
        sub = "definition"

    has_gene = bool(resolved_entities["genes"] or resolved_entities["out_kb_genes"])
    has_drug = bool(resolved_entities["drugs"] or resolved_entities["out_kb_drugs"])

    if has_gene and has_drug:
        if sub in ("mechanism", "platelet_impact", "myopathy_mechanism", "reduced_activity"):
            return "mechanism_reasoning", sub
        return "gene_drug_interaction", sub

    if sub in ("pk_adme", "pd_moa") and not has_gene:
        return "pk_pd", sub

    if has_gene:
        if sub in ("mechanism", "reduced_activity", "myopathy_mechanism", "platelet_impact"):
            return "mechanism_reasoning", sub
        return "gene_info", sub

    if has_drug:
        if sub in ("mechanism", "platelet_impact", "myopathy_mechanism"):
            return "mechanism_reasoning", sub
        return "drug_info", sub

    if is_follow_up:
        return "follow_up", sub

    return "general_scientific", sub


def build_rolling_summary(history: list, catalog=None) -> str:
    """Summarize older turns when a conversation grows long (> 8 messages)."""
    if not history or len(history) <= 8:
        return ""
    older = history[:-6]
    genes, drugs, user_topics = [], [], []
    for m in older:
        content = m.get("content") or ""
        ents = extract_entities(content, catalog)
        for g in ents["genes"] + ents["out_kb_genes"]:
            if g not in genes:
                genes.append(g)
        for d in ents["drugs"] + ents["out_kb_drugs"]:
            if d not in drugs:
                drugs.append(d)
        if m.get("role") == "user":
            short = content.strip().replace("\n", " ")[:90]
            if short:
                user_topics.append(short)
    parts = []
    if genes:
        parts.append(f"Genes discussed earlier: {', '.join(genes[:6])}")
    if drugs:
        parts.append(f"Drugs discussed earlier: {', '.join(drugs[:6])}")
    if user_topics:
        parts.append(f"Earlier user questions: {' -> '.join(user_topics[-4:])}")
    return " | ".join(parts)


class SessionMemoryStore:
    """Thread-safe, LRU-bounded per-session conversation memory (strictly isolated per sessionId)."""

    def __init__(self, max_sessions: int = 400, ttl_seconds: int = 3600):
        self.max_sessions = max_sessions
        self.ttl_seconds = ttl_seconds
        self._sessions = OrderedDict()
        self._lock = threading.Lock()

    def _evict_expired(self):
        now = time.monotonic()
        expired = [sid for sid, st in self._sessions.items() if (now - st["updated_at"]) > self.ttl_seconds]
        for sid in expired:
            self._sessions.pop(sid, None)
        while len(self._sessions) > self.max_sessions:
            self._sessions.popitem(last=False)

    def get_state(self, session_id: str) -> dict:
        if not session_id:
            return {"genes": [], "drugs": [], "phenotypes": [], "topic_terms": [], "lang": None, "summary": "", "turn_count": 0}
        with self._lock:
            self._evict_expired()
            st = self._sessions.get(session_id)
            if st:
                self._sessions.move_to_end(session_id)
                return dict(st)
        return {"genes": [], "drugs": [], "phenotypes": [], "topic_terms": [], "lang": None, "summary": "", "turn_count": 0}

    def update_state(self, session_id: str, state: dict):
        if not session_id:
            return
        with self._lock:
            self._evict_expired()
            state = dict(state)
            state["updated_at"] = time.monotonic()
            self._sessions[session_id] = state
            self._sessions.move_to_end(session_id)

    def clear_session(self, session_id: str):
        if not session_id:
            return
        with self._lock:
            self._sessions.pop(session_id, None)


def reconstruct_active_state(history: list, stored_state: dict, catalog=None) -> dict:
    """
    Reconstruct active conversation topic state by scanning ALL prior turns in `history`
    (most recent takes priority), merged with server-side session memory if present.
    Solves multi-hop follow-ups like Turn 1 (CYP2C19) -> Turn 2 (fungsinya) -> Turn 3 (aktivitasnya menurun) -> Turn 4 (obat apa saja).
    """
    genes = []
    drugs = []
    phenotypes = []
    topic_terms = []

    # Scan history newest-to-oldest to find active entities cleanly
    for msg in reversed(history or []):
        text = msg.get("content") or ""
        role = msg.get("role", "")
        ents = extract_entities(text, catalog)
        # User messages carry higher anchor weight than assistant lists
        if role == "user":
            for g in ents["genes"]:
                if g not in genes:
                    genes.append(g)
            for d in ents["drugs"]:
                if d not in drugs:
                    drugs.append(d)
            for p in ents["phenotypes"]:
                if p not in phenotypes:
                    phenotypes.append(p)
        else:
            # From assistant messages, only backfill if we haven't found an entity yet
            if not genes and ents["genes"]:
                genes.append(ents["genes"][0])
            if not drugs and ents["drugs"]:
                drugs.append(ents["drugs"][0])

    # Fallback to stored server-side session state if history was truncated
    if not genes and stored_state.get("genes"):
        genes = list(stored_state["genes"])
    if not drugs and stored_state.get("drugs"):
        drugs = list(stored_state["drugs"])
    if not phenotypes and stored_state.get("phenotypes"):
        phenotypes = list(stored_state["phenotypes"])

    # Capture conceptual topic terms if no gene/drug
    if not genes and not drugs and history:
        for msg in reversed(history[-4:]):
            if msg.get("role") == "user":
                low = (msg.get("content") or "").lower()
                for term in ("farmakogenomik", "pharmacogenomics", "poor metabolizer", "ultrarapid metabolizer", "cpic", "pharmgkb", "snp", "adme", "farmakokinetik", "farmakodinamik", "phenoconversion", "fenokonversi", "personalized medicine"):
                    if term in low and term not in topic_terms:
                        topic_terms.append(term)

    return {
        "genes": genes[:3],
        "drugs": drugs[:3],
        "phenotypes": phenotypes[:2],
        "topic_terms": topic_terms[:3],
        "summary": build_rolling_summary(history, catalog),
        "turn_count": len(history or []) // 2
    }


def analyze_turn(message: str, history: list, session_state: dict, catalog: dict, ui_lang: str = "en", conversation_lang: str = None) -> dict:
    """
    Full conversational NLU pipeline for a single user message:
      1. Detect language with sticky per-conversation locking (ID stays ID; EN stays EN)
      2. Correct domain typos softly
      3. Reconstruct multi-turn active topic memory
      4. Extract current entities + detect follow-up & resolve coreferences
      5. Classify intent & sub_intent
      6. Check GenePharm KB coverage (in_kb / partial_kb / out_of_kb)
      7. Build enriched RAG search query
    """
    prior_lang = conversation_lang if conversation_lang in ("id", "en") else (session_state or {}).get("lang")
    detected_lang = detect_query_language(message, history=history, session_lang=prior_lang, fallback=ui_lang)
    corrected_msg, typo_corrections = normalize_and_correct_typos(message)
    active_state = reconstruct_active_state(history, session_state, catalog)
    current_ents = extract_entities(corrected_msg, catalog)

    follow_up = is_follow_up_query(corrected_msg, current_ents, active_state)

    # Merge resolved entities (current turn overrides if switching to a brand new explicit gene/drug;
    # otherwise inherit active topic entities for true multi-turn continuity!)
    resolved_genes = list(current_ents["genes"])
    resolved_drugs = list(current_ents["drugs"])
    resolved_phenos = list(current_ents["phenotypes"])

    # Did the user switch to a completely new out-of-KB topic?
    switched_to_out_kb = bool(current_ents["out_kb_genes"] or current_ents["out_kb_drugs"])

    if not switched_to_out_kb:
        if follow_up:
            # Inherit active genes if user didn't mention a new gene
            if not resolved_genes and active_state["genes"]:
                resolved_genes = list(active_state["genes"][:2])
            # Inherit active drugs ONLY if user didn't ask broadly "obat apa saja yang dipengaruhi?"
            asks_all_drugs = any(p in corrected_msg.lower() for p in (
                "obat apa saja", "obat apa aja", "which drugs", "what drugs", "drugs affected", "semua obat"
            ))
            if not resolved_drugs and active_state["drugs"] and not asks_all_drugs:
                resolved_drugs = list(active_state["drugs"][:2])
            if not resolved_phenos and active_state["phenotypes"]:
                resolved_phenos = list(active_state["phenotypes"][:1])

    resolved_entities = {
        "genes": resolved_genes,
        "drugs": resolved_drugs,
        "out_kb_genes": current_ents["out_kb_genes"],
        "out_kb_drugs": current_ents["out_kb_drugs"],
        "rsids": current_ents["rsids"],
        "alleles": current_ents["alleles"],
        "phenotypes": resolved_phenos
    }

    intent, sub_intent = classify_intent(
        corrected_msg, current_ents, resolved_entities, follow_up, bool(history)
    )

    # Check KB coverage against verified GenePharm monograph pairs
    kb_coverage = "in_kb"
    missing_entities = []
    monographs = (catalog or {}).get("monographs") or []

    if intent in ("casual_greeting", "ambiguous"):
        kb_coverage = "not_applicable"
    elif current_ents["out_kb_genes"] or current_ents["out_kb_drugs"]:
        missing_entities = current_ents["out_kb_genes"] + current_ents["out_kb_drugs"]
        if resolved_genes or resolved_drugs:
            kb_coverage = "partial_kb"
        else:
            kb_coverage = "out_of_kb"
    elif resolved_genes and resolved_drugs and monographs:
        # Check if the specific gene + drug pair actually exists in GenePharm's 20 curated monographs
        pair_found = False
        for m in monographs:
            m_genes = {g.upper() for g in m.get("genes", [])}
            m_drug = (m.get("drug") or "").lower()
            m_gen = (m.get("generic_drug") or "").lower()
            for rg in resolved_genes:
                for rd in resolved_drugs:
                    g_ok = (rg.upper() in m_genes) or (rg == "HLA-B" and any(mg.startswith("HLA-B") for mg in m_genes))
                    d_ok = (rd.lower() in m_drug) or (rd.lower() in m_gen) or (m_drug in rd.lower())
                    if g_ok and d_ok:
                        pair_found = True
                        break
        if not pair_found:
            kb_coverage = "partial_kb"
            missing_entities = [f"{resolved_genes[0]} + {resolved_drugs[0]}"]

    # Build resolved standalone search query for RAG
    search_parts = [corrected_msg]
    if follow_up and not switched_to_out_kb:
        for g in resolved_genes:
            if g.lower() not in corrected_msg.lower():
                search_parts.append(g)
        for d in resolved_drugs:
            if d.lower() not in corrected_msg.lower():
                search_parts.append(d)
        for t in active_state.get("topic_terms") or []:
            if t.lower() not in corrected_msg.lower():
                search_parts.append(t)
    resolved_query = " ".join(search_parts).strip()

    # Compute updated session state for next turn
    next_state = {
        "genes": resolved_genes[:3] if resolved_genes else (active_state["genes"] if not switched_to_out_kb else []),
        "drugs": resolved_drugs[:3] if resolved_drugs else (active_state["drugs"] if (follow_up and not switched_to_out_kb) else []),
        "phenotypes": resolved_phenos[:2] if resolved_phenos else active_state["phenotypes"],
        "topic_terms": active_state["topic_terms"],
        "lang": detected_lang,
        "summary": active_state["summary"],
        "turn_count": active_state["turn_count"] + 1
    }

    return {
        "original_message": message,
        "corrected_message": corrected_msg,
        "typo_corrections": typo_corrections,
        "detected_lang": detected_lang,
        "intent": intent,
        "sub_intent": sub_intent,
        "is_follow_up": follow_up,
        "current_entities": current_ents,
        "resolved_entities": resolved_entities,
        "active_state_before": active_state,
        "next_session_state": next_state,
        "rolling_summary": active_state["summary"],
        "kb_coverage": kb_coverage,
        "missing_entities": missing_entities,
        "resolved_query": resolved_query
    }

