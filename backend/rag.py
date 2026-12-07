"""
GenePharm Hybrid Semantic + Vector RAG Retrieval Engine (v2.0)
Combines:
  1. Intent-aware & Conversation-Context-aware query resolution
  2. Bilingual EN/ID pharmacogenomics normalization & clinical synonym expansion
  3. BM25 retrieval over both EN & ID GenePharm Knowledge Base chunks
  4. Optional Dense Neural Vector Embeddings (Gemini / OpenAI) with local disk cache
  5. High-precision entity-match & chunk-role boosting (gene profiles, monographs, simulator, cases)
  6. Strict out-of-KB & casual-greeting gating (prevents irrelevant citations/hallucinations)
"""

import hashlib
import json
import math
import os
import re
import ssl
import urllib.error
import urllib.request
from collections import Counter
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent
INDEX_PATH = BACKEND_DIR / "knowledge" / "genepharm_index.json"
DOCS_DIR = BACKEND_DIR / "knowledge" / "docs"
EMBED_CACHE_PATH = BACKEND_DIR / "knowledge" / "embeddings_cache.json"

STOPWORDS = {
    # English
    "the", "a", "an", "is", "are", "was", "were", "be", "been", "to", "of", "in", "on", "for",
    "with", "and", "or", "not", "this", "that", "it", "how", "what", "why", "when", "where",
    "does", "do", "can", "could", "should", "would", "about", "from", "by", "as", "at", "into",
    "between", "explain", "tell", "me", "please", "give", "show", "its", "their", "these", "those",
    # Indonesian (formal & informal)
    "yang", "dan", "di", "ke", "dari", "pada", "untuk", "dengan", "atau", "itu", "ini", "apa",
    "apakah", "bagaimana", "kenapa", "mengapa", "sih", "dong", "ya", "nih", "deh", "gimana",
    "bisa", "dapat", "kalau", "jika", "bila", "sama", "beda", "bedanya", "antara", "tolong",
    "jelaskan", "jelasin", "coba", "kasih", "tahu", "tentang", "adalah", "yaitu", "seperti",
    "juga", "tidak", "nggak", "gak", "ga", "harus", "perlu", "ada", "oleh", "dalam", "sebagai",
    "saja", "aja", "hal", "tersebut", "terhadap"
}

# Bilingual clinical & pharmacogenomics synonym expansion (EN <-> ID)
SYNONYM_MAP = {
    "pengencer": ["anticoagulant", "antiplatelet", "warfarin", "clopidogrel"],
    "jantung": ["cardiology", "coronary", "clopidogrel", "warfarin", "simvastatin"],
    "kolesterol": ["statin", "simvastatin", "slco1b1", "myopathy", "miopati"],
    "statin": ["simvastatin", "slco1b1", "oatp1b1", "myopathy", "miopati"],
    "otot": ["myopathy", "miopati", "simvastatin", "slco1b1", "statin", "rhabdomyolysis"],
    "miopati": ["myopathy", "simvastatin", "slco1b1", "oatp1b1", "statin"],
    "trombosit": ["platelet", "p2y12", "aggregation", "agregasi", "clopidogrel", "cyp2c19", "thrombosis"],
    "agregasi": ["aggregation", "platelet", "p2y12", "clopidogrel", "cyp2c19"],
    "asam urat": ["gout", "allopurinol", "hla-b*58:01", "rasburicase"],
    "kejang": ["epilepsy", "carbamazepine", "hla-b*15:02", "sjs"],
    "epilepsi": ["epilepsy", "carbamazepine", "hla-b*15:02"],
    "depresi": ["depression", "escitalopram", "ssri", "cyp2c19"],
    "lambung": ["gerd", "omeprazole", "ppi", "cyp2c19"],
    "maag": ["gerd", "omeprazole", "ppi", "cyp2c19"],
    "kanker payudara": ["breast", "olaparib", "tamoxifen", "brca1", "brca2", "cyp2d6"],
    "kanker usus": ["colorectal", "irinotecan", "fluorouracil", "ugt1a1", "dpyd"],
    "leukemia": ["all", "mercaptopurine", "tpmt", "nudt15", "thiopurine"],
    "nyeri": ["pain", "codeine", "morphine", "cyp2d6", "analgesic"],
    "transplantasi": ["transplant", "tacrolimus", "cyp3a5"],
    "hiv": ["abacavir", "efavirenz", "hla-b*57:01", "cyp2b6"],
    "hemolisis": ["hemolysis", "g6pd", "rasburicase"],
    "perdarahan": ["bleeding", "inr", "warfarin", "clopidogrel"],
    "ruam": ["hypersensitivity", "sjs", "ten", "scar", "hla-b"],
    "alergi": ["hypersensitivity", "hla-b*57:01", "hla-b*15:02", "hla-b*58:01"],
    "farmakogenomik": ["pharmacogenomics", "pharmacogenetics", "pgx"],
    "farmakogenetik": ["pharmacogenetics", "pharmacogenomics", "pgx"],
    "farmakokinetik": ["pharmacokinetics", "adme", "absorption", "distribution", "metabolism", "excretion"],
    "farmakodinamik": ["pharmacodynamics", "receptor", "target"],
    "metabolisme": ["metabolism", "cyp450", "metabolizer", "bioactivation", "clearance"],
    "transporter": ["slco1b1", "oatp1b1", "uptake", "hepatic"],
    "variasi": ["variant", "polymorphism", "snp", "allele", "mutation"],
    "mutasi": ["variant", "mutation", "polymorphism", "allele"],
    "alel": ["allele", "star-allele", "diplotype", "haplotype"],
    "genotipe": ["genotype", "diplotype", "allele"],
    "fenotipe": ["phenotype", "metabolizer"],
    "dosis": ["dosing", "dose", "cpic", "guideline", "recommendation"],
    "toksisitas": ["toxicity", "adr", "adverse", "myelosuppression"],
    "efek samping": ["adr", "adverse", "toxicity"],
    "interaksi": ["interaction", "phenoconversion"],
    "pedoman": ["guideline", "cpic", "dpwg", "pharmgkb", "fda"],
    "struktur": ["smiles", "3d", "chemistry", "formula", "pubchem", "lipinski"],
    "kimia": ["chemistry", "smiles", "xlogp3", "lipinski", "mw"],
    "lambat": ["poor", "decreased", "slow", "reduced"],
    "menurun": ["decreased", "reduced", "poor", "intermediate", "loss"],
    "cepat": ["ultrarapid", "rapid", "increased"],
    "efektivitas": ["efficacy", "response", "activation", "resistance"],
    "resistensi": ["resistance", "clopidogrel", "cyp2c19"],
    "simulasi": ["simulator", "pathway", "patient"],
    "kuis": ["quiz", "learning", "knowledge"],
    "kasus": ["case", "clinical"],
    "5-fu": ["fluorouracil", "5-fluorouracil", "dpyd"],
    "5fu": ["fluorouracil", "5-fluorouracil", "dpyd"],
    "6-mp": ["mercaptopurine", "6-mercaptopurine", "tpmt", "nudt15"],
    "ppi": ["omeprazole", "cyp2c19", "gerd"],
    "ssri": ["escitalopram", "cyp2c19", "depression"]
}

TOKEN_RE = re.compile(r"[a-z0-9]+(?:[\*\-:][a-z0-9]+)*", re.I)


def tokenize(text: str):
    raw = TOKEN_RE.findall((text or "").lower())
    out = []
    for tok in raw:
        if len(tok) <= 1 or tok in STOPWORDS:
            continue
        out.append(tok)
        if "*" in tok:
            base = tok.split("*")[0]
            if len(base) > 1:
                out.append(base)
        if "-" in tok:
            for part in tok.split("-"):
                if len(part) > 1 and part not in STOPWORDS:
                    out.append(part)
    return out


def expand_query_tokens(query: str):
    q_low = (query or "").lower()
    tokens = tokenize(q_low)
    extras = []
    for phrase, syns in SYNONYM_MAP.items():
        if phrase in q_low:
            extras.extend(syns)
    return tokens + extras


def cosine_similarity(vec_a, vec_b):
    if not vec_a or not vec_b or len(vec_a) != len(vec_b):
        return 0.0
    dot = sum(a * b for a, b in zip(vec_a, vec_b))
    na = math.sqrt(sum(a * a for a in vec_a))
    nb = math.sqrt(sum(b * b for b in vec_b))
    if na == 0.0 or nb == 0.0:
        return 0.0
    return dot / (na * nb)


class GenePharmRAG:
    def __init__(self, index_path=INDEX_PATH):
        self.index_path = Path(index_path)
        self.chunks = []
        self.catalog = {"genes": [], "drugs": [], "generic_drugs": [], "rsids": [], "alleles": [], "monographs": []}
        self.doc_freqs = Counter()
        self.chunk_tokens = []
        self.avg_doc_len = 1.0
        self.embeddings = {}
        self.embed_model_key = ""
        self.load()

    def load(self):
        if self.index_path.exists():
            data = json.loads(self.index_path.read_text(encoding="utf-8"))
            self.chunks = list(data.get("chunks", []))
            self.catalog = data.get("catalog") or self.catalog
        else:
            self.chunks = []

        # Dynamically append any newly dropped modular .md docs not yet in index
        existing_ids = {c["id"] for c in self.chunks}
        if DOCS_DIR.exists():
            for path in sorted(DOCS_DIR.iterdir()):
                if path.suffix.lower() == ".md":
                    raw = path.read_text(encoding="utf-8")
                    doc_title_m = re.match(r"^#\s+(.+)$", raw, re.M)
                    doc_title = doc_title_m.group(1).strip() if doc_title_m else path.stem
                    for idx, sec in enumerate(re.split(r"\n(?=##\s+)", raw)):
                        cid = f"doc:{path.stem}:{idx}"
                        sec = sec.strip()
                        if cid in existing_ids or len(sec) < 60:
                            continue
                        hm = re.match(r"^##?\s+(.+)$", sec, re.M)
                        sec_title = hm.group(1).strip() if hm else doc_title
                        if sec_title.lower() == "references":
                            continue
                        self.chunks.append({
                            "id": cid,
                            "source_type": "biomedical_knowledge",
                            "chunk_role": "foundational_doc",
                            "title": f"{doc_title} — {sec_title}",
                            "title_id": f"{doc_title} — {sec_title}",
                            "disease_id": "",
                            "gene": "",
                            "genes": [],
                            "drug": "",
                            "page_url": "knowledge.html",
                            "sim_url": "",
                            "entities": [path.stem.lower()],
                            "content": sec,
                            "content_id": sec,
                            "citations": []
                        })

        # Build BM25 statistics across BOTH English & Indonesian content
        self.doc_freqs = Counter()
        self.chunk_tokens = []
        total_len = 0
        for ch in self.chunks:
            searchable = (
                f"{ch.get('title', '')} {ch.get('title_id', '')} "
                f"{ch.get('gene', '')} {ch.get('drug', '')} "
                f"{' '.join(ch.get('entities') or [])} "
                f"{ch.get('content', '')} {ch.get('content_id', '')}"
            )
            toks = tokenize(searchable)
            tf = Counter(toks)
            self.chunk_tokens.append((tf, len(toks)))
            total_len += len(toks)
            for term in tf.keys():
                self.doc_freqs[term] += 1
        self.avg_doc_len = (total_len / max(1, len(self.chunks)))

        if EMBED_CACHE_PATH.exists():
            try:
                cache = json.loads(EMBED_CACHE_PATH.read_text(encoding="utf-8"))
                self.embed_model_key = cache.get("model", "")
                self.embeddings = cache.get("vectors", {})
            except Exception:
                self.embeddings = {}

    def _chunk_hash(self, ch):
        return hashlib.sha256((ch.get("title", "") + "\n" + ch.get("content", "")).encode("utf-8")).hexdigest()[:16]

    def _fetch_embedding(self, text: str, provider: str, api_key: str, base_url: str = ""):
        ctx = ssl.create_default_context()
        if provider == "gemini":
            model = os.environ.get("GENO_GEMINI_EMBED_MODEL", "text-embedding-004")
            url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:embedContent?key={api_key}"
            body = json.dumps({"content": {"parts": [{"text": text[:2000]}]}}).encode("utf-8")
            req = urllib.request.Request(url, data=body, headers={"Content-Type": "application/json"}, method="POST")
            with urllib.request.urlopen(req, timeout=8, context=ctx) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                return data.get("embedding", {}).get("values")
        elif provider in ("openai", "openai_compatible"):
            model = os.environ.get("GENO_OPENAI_EMBED_MODEL", "text-embedding-3-small")
            ep = (base_url.rstrip("/") if base_url else "https://api.openai.com/v1") + "/embeddings"
            body = json.dumps({"model": model, "input": text[:2000]}).encode("utf-8")
            req = urllib.request.Request(
                ep,
                data=body,
                headers={"Content-Type": "application/json", "Authorization": f"Bearer {api_key}"},
                method="POST"
            )
            with urllib.request.urlopen(req, timeout=8, context=ctx) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                return data["data"][0]["embedding"]
        return None

    def ensure_embeddings(self, provider: str, api_key: str, base_url: str = ""):
        if not api_key or os.environ.get("GENO_ENABLE_EMBEDDINGS", "0") != "1":
            return False
        model_key = f"{provider}:{os.environ.get('GENO_GEMINI_EMBED_MODEL', 'text-embedding-004') if provider == 'gemini' else os.environ.get('GENO_OPENAI_EMBED_MODEL', 'text-embedding-3-small')}"
        if self.embed_model_key != model_key:
            self.embeddings = {}
            self.embed_model_key = model_key

        updated = False
        for ch in self.chunks:
            key = f"{ch['id']}:{self._chunk_hash(ch)}"
            if key in self.embeddings:
                continue
            try:
                vec = self._fetch_embedding(f"{ch.get('title', '')}\n{ch.get('content', '')}", provider, api_key, base_url)
                if vec:
                    self.embeddings[key] = vec
                    updated = True
            except Exception:
                break

        if updated:
            try:
                EMBED_CACHE_PATH.write_text(
                    json.dumps({"model": self.embed_model_key, "vectors": self.embeddings}),
                    encoding="utf-8"
                )
            except Exception:
                pass
        return len(self.embeddings) >= max(1, len(self.chunks) // 2)

    def retrieve(
        self,
        query: str,
        history=None,
        analysis=None,
        top_k: int = 6,
        provider: str = "",
        api_key: str = "",
        base_url: str = ""
    ):
        """Intent-aware Hybrid BM25 + Entity/Role Boost + optional Dense Vector Cosine retrieval."""
        if not self.chunks:
            return {"chunks": [], "citations": [], "db_links": [], "rag_mode": "empty", "kb_coverage": "out_of_kb"}

        intent = (analysis or {}).get("intent", "general_scientific")
        sub_intent = (analysis or {}).get("sub_intent", "general")
        kb_coverage = (analysis or {}).get("kb_coverage", "in_kb")
        resolved_ents = (analysis or {}).get("resolved_entities") or {}
        resolved_genes = [g.lower() for g in resolved_ents.get("genes") or []]
        resolved_drugs = [d.lower() for d in resolved_ents.get("drugs") or []]

        # 1. Casual greetings & ambiguous queries do NOT force scientific database retrieval
        if intent in ("casual_greeting", "ambiguous"):
            return {
                "chunks": [],
                "citations": [],
                "db_links": [],
                "rag_mode": f"skipped_{intent}",
                "kb_coverage": "not_applicable"
            }

        # 2. Strictly out-of-KB queries (e.g., CYP2A6 + nicotine, ABCB1 + digoxin) -> don't feed misleading chunks
        if kb_coverage == "out_of_kb":
            return {
                "chunks": [],
                "citations": [],
                "db_links": [],
                "rag_mode": "out_of_kb_guard",
                "kb_coverage": "out_of_kb"
            }

        context_query = (analysis or {}).get("resolved_query") or query
        if not analysis and history and len(query.split()) <= 14:
            prev_users = [m.get("content", "") for m in history[-6:] if m.get("role") == "user"]
            if prev_users:
                context_query = f"{query} {' '.join(prev_users[-2:])}"

        q_tokens = expand_query_tokens(context_query)
        q_low = context_query.lower()
        n_docs = len(self.chunks)
        k1, b = 1.4, 0.75

        mentions_specific_entity = bool(resolved_genes or resolved_drugs) or any(
            (ch.get("gene") and any(len(g) >= 3 and g in q_low for g in re.split(r"[\s/,]+", ch["gene"].lower())))
            or (ch.get("drug") and len(ch["drug"]) >= 3 and ch["drug"].lower() in q_low)
            for ch in self.chunks
        )

        bm25_scores = []
        uniq_q_tokens = set(q_tokens)
        for idx, ch in enumerate(self.chunks):
            tf, doc_len = self.chunk_tokens[idx]
            score = 0.0
            for term in uniq_q_tokens:
                f = tf.get(term, 0)
                if f == 0:
                    continue
                df = self.doc_freqs.get(term, 0)
                idf = math.log(1.0 + (n_docs - df + 0.5) / (df + 0.5))
                denom = f + k1 * (1.0 - b + b * (doc_len / self.avg_doc_len))
                score += idf * (f * (k1 + 1.0) / denom)

            title_toks = set(tokenize(f"{ch.get('title', '')} {ch.get('title_id', '')}"))
            title_overlap = len(uniq_q_tokens & title_toks)
            if title_overlap > 0:
                score += title_overlap * 2.2

            source_type = ch.get("source_type", "")
            chunk_role = ch.get("chunk_role", "")
            ch_genes = [g.lower() for g in (ch.get("genes") or re.split(r"[\s/,]+", (ch.get("gene") or "").lower())) if g]
            ch_drug = (ch.get("drug") or "").lower()
            ch_generic = (ch.get("generic_drug") or "").lower()

            # Exact resolved gene & drug matching boosts
            gene_hit = False
            for rg in resolved_genes:
                if rg in ch_genes or (rg == "hla-b" and any(cg.startswith("hla-b") for cg in ch_genes)):
                    score += 8.5
                    gene_hit = True
            drug_hit = False
            for rd in resolved_drugs:
                if (ch_drug and (rd in ch_drug or ch_drug in rd)) or (ch_generic and (rd in ch_generic or ch_generic in rd)):
                    score += 8.5
                    drug_hit = True

            # Joint Gene + Drug exact pair bonus!
            if gene_hit and drug_hit:
                score += 7.0

            # Fallback string entity matching (when called without analysis)
            if not resolved_genes and not resolved_drugs:
                for gpart in ch_genes:
                    if len(gpart) >= 3 and gpart in q_low:
                        score += 6.5
                        gene_hit = True
                if ch_drug and len(ch_drug) >= 3 and ch_drug in q_low:
                    score += 6.5
                    drug_hit = True

            for ent in (ch.get("entities") or []):
                if ent and len(ent) >= 4 and ent in q_low:
                    score += 3.0

            # Intent-guided chunk role prioritization
            if intent == "gene_info" or sub_intent in ("affected_drugs", "function", "definition"):
                if chunk_role == "gene_profile" and gene_hit:
                    score += 9.0
                elif chunk_role == "overview" and gene_hit:
                    score += 3.0
            elif intent in ("gene_drug_interaction", "mechanism_reasoning"):
                if chunk_role in ("overview", "clinical") and (gene_hit or drug_hit):
                    score += 4.5
                elif chunk_role == "simulator" and (gene_hit and drug_hit):
                    score += 3.5
                elif chunk_role == "gene_profile" and gene_hit and not drug_hit:
                    score += 5.0
            elif intent == "clinical_case":
                if source_type == "genepharm_case":
                    score += 6.0
            elif intent == "platform_database":
                if source_type == "genepharm_platform":
                    score += 7.5
            elif intent in ("comparison", "general_scientific", "pk_pd") and not mentions_specific_entity:
                if source_type in ("biomedical_knowledge", "genepharm_platform") and score > 0:
                    score += 4.5

            bm25_scores.append((idx, score))

        bm25_scores.sort(key=lambda x: x[1], reverse=True)
        rag_mode = "hybrid-bm25-intent-rag"

        combined = {}
        for rank, (idx, sc) in enumerate(bm25_scores):
            if sc > 0:
                combined[idx] = sc + (1.0 / (40 + rank))

        # Optional Dense Neural Vector Fusion via Reciprocal Rank Fusion (RRF)
        if api_key and self.embeddings and os.environ.get("GENO_ENABLE_EMBEDDINGS", "0") == "1":
            try:
                q_vec = self._fetch_embedding(context_query, provider, api_key, base_url)
                if q_vec:
                    vec_ranks = []
                    for idx, ch in enumerate(self.chunks):
                        key = f"{ch['id']}:{self._chunk_hash(ch)}"
                        v = self.embeddings.get(key)
                        if v:
                            vec_ranks.append((idx, cosine_similarity(q_vec, v)))
                    vec_ranks.sort(key=lambda x: x[1], reverse=True)
                    for rank, (idx, sim) in enumerate(vec_ranks[:15]):
                        if sim > 0.35:
                            combined[idx] = combined.get(idx, 0.0) + sim * 5.0 + (1.5 / (30 + rank))
                    rag_mode = "hybrid-vector-bm25-intent"
            except Exception:
                pass

        ranked = sorted(combined.items(), key=lambda x: x[1], reverse=True)
        selected = []
        seen_ids = set()
        for idx, sc in ranked:
            if sc < 1.2 and len(selected) >= 2:
                break
            ch = self.chunks[idx]
            if ch["id"] in seen_ids:
                continue
            seen_ids.add(ch["id"])
            selected.append({**ch, "_score": round(sc, 3)})
            if len(selected) >= top_k:
                break

        # Collect deduplicated verified citations & GenePharm database links
        citations = []
        seen_cit = set()
        db_links = []
        seen_links = set()

        for ch in selected:
            # If a gene_profile covers multiple monographs, expose links to all of them
            if ch.get("chunk_role") == "gene_profile" and ch.get("structured", {}).get("related_drugs"):
                for rd in ch["structured"]["related_drugs"]:
                    did = rd.get("disease_id")
                    if did and did not in seen_links:
                        seen_links.add(did)
                        db_links.append({
                            "disease_id": did,
                            "gene": ch.get("gene", ""),
                            "drug": rd.get("drug", ""),
                            "label": f"{ch.get('gene', '')} · {rd.get('drug', '')}",
                            "database_url": f"database.html?id={did}",
                            "simulator_url": f"simulator.html?id={did}"
                        })
            else:
                did = ch.get("disease_id")
                if did and did not in seen_links:
                    seen_links.add(did)
                    db_links.append({
                        "disease_id": did,
                        "gene": ch.get("gene", ""),
                        "drug": ch.get("drug", ""),
                        "label": f"{ch.get('gene', '')} · {ch.get('drug', '')}".strip(" ·") or ch.get("title", ""),
                        "database_url": f"database.html?id={did}",
                        "simulator_url": f"simulator.html?id={did}"
                    })

            for r in ch.get("citations") or []:
                title = (r.get("title") or "").strip()
                url = (r.get("url") or "").strip()
                key = (title.lower(), url.lower())
                if not title or key in seen_cit:
                    continue
                seen_cit.add(key)
                citations.append({
                    "title": title,
                    "organization": r.get("organization", ""),
                    "year": r.get("year", ""),
                    "pmid": r.get("pmid", ""),
                    "doi": r.get("doi", ""),
                    "evidenceLevel": r.get("evidenceLevel", ""),
                    "url": url
                })

        return {
            "chunks": selected,
            "citations": citations[:5],
            "db_links": db_links[:3],
            "rag_mode": rag_mode,
            "kb_coverage": kb_coverage
        }
