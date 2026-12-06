#!/usr/bin/env python3
"""
GenePharm Modular Knowledge Base Builder
Extracts 100% authentic internal GenePharm data (database.js, database_en.js,
simulator.js, simulator_en.js, learning.js, learning_en.js) + modular Markdown/JSON
documents from backend/knowledge/docs/ into backend/knowledge/genepharm_index.json.

Zero fabricated data, zero invented DOIs/PMIDs. Re-run anytime new docs or entries are added.
"""

import json
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BACKEND_DIR = ROOT / "backend"
DOCS_DIR = BACKEND_DIR / "knowledge" / "docs"
OUT_INDEX = BACKEND_DIR / "knowledge" / "genepharm_index.json"
JSC = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc"


def extract_js_datasets():
    """Safely load GenePharm JS data modules via JavaScriptCore (macOS) or Node."""
    extractor_js = r"""
var window = globalThis;
window.addEventListener = function(){};
window.dispatchEvent = function(){};
var CustomEvent = function(n, o){ return { type: n, detail: o && o.detail }; };
var localStorage = { getItem: function(){ return null; }, setItem: function(){}, removeItem: function(){} };
var document = { documentElement: {}, body: { getAttribute: function(){ return null; } }, querySelectorAll: function(){ return []; }, getElementById: function(){ return null; }, addEventListener: function(){} };
function escapeHtml(s){ return String(s || ''); }

load("js/translations/en.js");
load("js/translations/id.js");
load("js/translations/database_en.js");
load("js/translations/simulator_en.js");
load("js/translations/learning_en.js");
load("js/database.js");
load("js/simulator.js");
load("js/learning.js");
load("js/i18n.js");

setGenePharmLang("en");
var dbEn = DEFAULT_CPIC_DISEASES.map(function(d){ return window.GenePharmI18n.localizeDisease(d); });
var simEn = {};
Object.keys(SIMULATOR_MODELS).forEach(function(id){
  simEn[id] = window.GenePharmI18n.localizeSimulatorModel(id, SIMULATOR_MODELS[id]);
});
var casesEn = CLINICAL_CASES.map(function(c){ return window.GenePharmI18n.localizeClinicalCase(c); });
var quizEn = QUIZ_QUESTIONS.map(function(q){ return window.GenePharmI18n.localizeQuizQuestion(q); });

setGenePharmLang("id");
var dbId = DEFAULT_CPIC_DISEASES;
var simId = SIMULATOR_MODELS;
var casesId = CLINICAL_CASES;
var quizId = QUIZ_QUESTIONS;

print(JSON.stringify({
  dbEn: dbEn,
  dbId: dbId,
  simEn: simEn,
  simId: simId,
  casesEn: casesEn,
  casesId: casesId,
  quizEn: quizEn,
  quizId: quizId
}));
"""
    if os.path.exists(JSC):
        proc = subprocess.run([JSC, "-e", extractor_js], cwd=str(ROOT), capture_output=True, text=True)
        if proc.returncode != 0:
            raise RuntimeError(f"JSC extraction failed: {proc.stderr}")
        return json.loads(proc.stdout.strip())
    raise RuntimeError("JavaScriptCore not found; provide prebuilt genepharm_index.json or run on macOS/Node.")


def build_monograph_chunks(db_en, db_id):
    chunks = []
    id_map = {d["id"]: d for d in db_id}

    for d in db_en:
        did = d["id"]
        d_id = id_map.get(did, d)
        drug_short = (d.get("drugName") or "").split("(")[0].strip()
        gene = d.get("geneSymbol", "")
        locus = d.get("geneLocus", "")
        authority = d.get("guidelineAuthority", "")
        cpic_level = d.get("cpicLevel", "")

        refs = []
        for r in d.get("references", []):
            refs.append({
                "title": r.get("title", ""),
                "organization": r.get("organization", ""),
                "year": str(r.get("year", "")),
                "pmid": r.get("pmid", ""),
                "doi": r.get("doi", ""),
                "url": r.get("url", "")
            })

        variants_txt = "; ".join(
            f"{v.get('allele', '')} ({v.get('rsid', '')}, {v.get('change', '')}): {v.get('impact', '')} — {v.get('risk', '')}"
            for v in d.get("variants", [])
        )
        pheno_txt = "; ".join(
            f"{p.get('name', '')} [{p.get('score', '')}]: {p.get('impact', '')} ({p.get('risk', '')})"
            for p in d.get("phenotypes", [])
        )
        recs_txt = "; ".join(
            f"{rc.get('phenotype', '')} -> {rc.get('action', '')}: {rc.get('details', '')}"
            for rc in d.get("cpicRecs", [])
        )
        pk = d.get("pkAdme") or {}
        params = d.get("params") or {}

        # Chunk 1: Overview, Pathophysiology, Pharmacology, ADME
        text_overview = (
            f"Condition (EN): {d.get('name', '')} | Condition (ID): {d_id.get('name', '')}\n"
            f"Gene: {gene} (Locus: {locus}) | Drug: {d.get('drugName', '')} | Drug Class: {d.get('drugClass', '')}\n"
            f"Category: {d.get('category', '')} | Inheritance: {d.get('inheritance', '')} | Guideline: {authority} ({cpic_level})\n"
            f"Gene Roles: {', '.join(d.get('geneRoles') or [])}\n"
            f"Normal Gene Function: {d.get('normalGeneFunction', '')}\n"
            f"Pathophysiology: {d.get('pathophysiology', '')}\n"
            f"Mechanism of Action (MoA): {d.get('moa', '')}\n"
            f"Genetic Influence on Drug Response: {d.get('geneticInfluenceOnDrug', '')}\n"
            f"ADME — Absorption: {pk.get('absorption', '')} | Distribution: {pk.get('distribution', '')} | "
            f"Metabolism: {pk.get('metabolism', '')} | Excretion: {pk.get('excretion', '')}\n"
            f"Indonesian Summary: {d_id.get('description', '')} {d_id.get('geneticInfluenceOnDrug', '')}"
        )
        chunks.append({
            "id": f"db:{did}:overview",
            "source_type": "genepharm_database",
            "title": f"{d.get('name', '')} ({gene} / {drug_short})",
            "title_id": f"{d_id.get('name', '')} ({gene} / {drug_short})",
            "disease_id": did,
            "gene": gene,
            "drug": drug_short,
            "page_url": f"database.html?id={did}",
            "sim_url": f"simulator.html?id={did}",
            "entities": [gene.lower(), drug_short.lower(), (d.get("genericDrugName") or "").lower(), did],
            "content": text_overview,
            "citations": refs
        })

        # Chunk 2: Variants, Phenotypes, Guidelines, ADR, Interactions, Monitoring, Chemistry
        text_clinical = (
            f"Gene–Drug Pair: {gene} & {d.get('drugName', '')} ({d.get('name', '')} / {d_id.get('name', '')})\n"
            f"Guideline Authority: {authority} ({cpic_level})\n"
            f"Verified Genetic Variants: {variants_txt}\n"
            f"Phenotype Matrix: {pheno_txt}\n"
            f"Guideline Recommendations: {recs_txt}\n"
            f"Adverse Drug Reactions (ADR): {d.get('adverseReactions', '')}\n"
            f"Drug Interactions & Phenoconversion: {d.get('interactions', '')}\n"
            f"Clinical Monitoring: {d.get('monitoring', '')}\n"
            f"Medicinal Chemistry: Formula={params.get('formula', 'N/A')}, MW={params.get('mw', 'N/A')}, "
            f"XLogP3={params.get('xlogp', 'N/A')}, HBD={params.get('hbd', 'N/A')}, HBA={params.get('hba', 'N/A')}, "
            f"PubChem CID={params.get('pubchemCid', 'N/A')}, SMILES={params.get('smiles', 'N/A')}"
        )
        chunks.append({
            "id": f"db:{did}:clinical",
            "source_type": "genepharm_database",
            "title": f"{gene} · {drug_short} — Variants, Phenotypes & Guidelines",
            "title_id": f"{gene} · {drug_short} — Varian, Fenotipe & Pedoman",
            "disease_id": did,
            "gene": gene,
            "drug": drug_short,
            "page_url": f"database.html?id={did}",
            "sim_url": f"simulator.html?id={did}",
            "entities": [gene.lower(), drug_short.lower(), (d.get("genericDrugName") or "").lower(), did]
            + [str(v.get("rsid", "")).lower() for v in d.get("variants", []) if v.get("rsid")],
            "content": text_clinical,
            "citations": refs
        })
    return chunks


def build_simulator_chunks(sim_en, db_en):
    db_map = {d["id"]: d for d in db_en}
    chunks = []
    for sid, model in sim_en.items():
        d = db_map.get(sid, {})
        drug_short = (d.get("drugName") or "").split("(")[0].strip()
        refs = [
            {
                "title": r.get("title", ""),
                "organization": r.get("organization", ""),
                "year": str(r.get("year", "")),
                "pmid": r.get("pmid", ""),
                "doi": r.get("doi", ""),
                "url": r.get("url", "")
            }
            for r in d.get("references", [])
        ]
        for g in model.get("genes", []):
            gsym = g.get("geneSymbol", "")
            geno_lines = []
            for geno in g.get("genotypes", []):
                geno_lines.append(
                    f"- {geno.get('label', '')} ({geno.get('phenotype', '')}): "
                    f"Protein={geno.get('proteinFunction', '')}; "
                    f"Exposure={geno.get('exposureOrActivation', '')}; "
                    f"Response={geno.get('therapeuticResponse', '')}; "
                    f"ADR={geno.get('adrRisk', '')}; "
                    f"Interpretation={geno.get('pharmacistInterpretation', '')}"
                )
            content = (
                f"Virtual Patient Simulator Model — {d.get('name', sid)} | Gene: {gsym} | Drug: {drug_short}\n"
                f"Mechanism Category: {model.get('mechanismCategory', '')}\n"
                f"Gene Role: {g.get('geneRoleNote', '')}\n"
                + "\n".join(geno_lines)
            )
            chunks.append({
                "id": f"sim:{sid}:{gsym.lower()}",
                "source_type": "genepharm_simulator",
                "title": f"Simulator: {gsym} · {drug_short}",
                "title_id": f"Simulator: {gsym} · {drug_short}",
                "disease_id": sid,
                "gene": gsym,
                "drug": drug_short,
                "page_url": f"simulator.html?id={sid}",
                "sim_url": f"simulator.html?id={sid}",
                "entities": [gsym.lower(), drug_short.lower(), sid, "simulator"],
                "content": content,
                "citations": refs
            })
    return chunks


def build_learning_chunks(cases_en, cases_id, quiz_en):
    chunks = []
    id_case_map = {c["id"]: c for c in cases_id}
    for c in cases_en:
        cid = c["id"]
        c_id = id_case_map.get(cid, c)
        ref = c.get("reference") or {}
        citations = []
        if ref.get("title"):
            citations.append({
                "title": ref.get("title", ""),
                "organization": "PubMed / Guideline",
                "year": "",
                "pmid": ref.get("pmid", ""),
                "doi": "",
                "url": ref.get("url", "")
            })
        content = (
            f"Fictional Clinical Case #{c.get('number')}: {c.get('title', '')} ({c.get('area', '')})\n"
            f"Patient: {c.get('patientProfile', '')} | Condition: {c.get('condition', '')} | Therapy: {c.get('medication', '')}\n"
            f"Genetic Result: {c.get('geneticResult', '')} | Findings: {c.get('clinicalFindings', '')}\n"
            f"Pharmacogenomic Problem: {c.get('pgxProblem', '')}\n"
            f"Evidence-Based Discussion: {c.get('discussion', '')}\n"
            f"Ringkasan ID: {c_id.get('title', '')} — {c_id.get('pgxProblem', '')}"
        )
        chunks.append({
            "id": f"case:{cid}",
            "source_type": "genepharm_case",
            "title": f"Clinical Case #{c.get('number')}: {c.get('title', '')}",
            "title_id": f"Kasus Klinis #{c.get('number')}: {c_id.get('title', '')}",
            "disease_id": c.get("diseaseId", ""),
            "gene": "",
            "drug": c.get("medication", ""),
            "page_url": "knowledge.html#clinical-cases",
            "sim_url": f"simulator.html?id={c.get('diseaseId', '')}" if c.get("diseaseId") else "",
            "entities": [c.get("diseaseId", "").lower(), "case", "kasus"],
            "content": content,
            "citations": citations
        })

    # Group quiz high-yield pearls by topic for dense misconception retrieval
    by_topic = {}
    for q in quiz_en:
        by_topic.setdefault(q.get("topic", "Pharmacogenomics"), []).append(q)
    for topic, items in by_topic.items():
        slug = re.sub(r"[^a-z0-9]+", "-", topic.lower()).strip("-")
        lines = []
        cits = []
        seen_urls = set()
        for q in items:
            ans = q["options"][q["correctIndex"]] if q.get("options") else ""
            lines.append(
                f"Q ({q.get('difficulty')}): {q.get('question')}\n"
                f"Key Answer: {ans}\n"
                f"Explanation: {q.get('explanation')}\n"
                f"Key Misconception: {q.get('misconception')}"
            )
            r = q.get("ref") or {}
            if r.get("url") and r["url"] not in seen_urls:
                seen_urls.add(r["url"])
                cits.append({
                    "title": r.get("title", ""),
                    "organization": "Scientific Reference",
                    "year": "",
                    "pmid": "",
                    "doi": "",
                    "url": r.get("url", "")
                })
        chunks.append({
            "id": f"quiz-topic:{slug}",
            "source_type": "genepharm_learning",
            "title": f"Pharmacogenomics Pearl: {topic}",
            "title_id": f"Konsep Kunci Farmakogenomik: {topic}",
            "disease_id": "",
            "gene": "",
            "drug": "",
            "page_url": "knowledge.html#interactive-learning",
            "sim_url": "",
            "entities": [slug, "quiz", "kuis"],
            "content": "\n\n".join(lines),
            "citations": cits[:3]
        })
    return chunks


def load_modular_docs():
    """Load any .md or .json documents from backend/knowledge/docs/ and split by ## headings."""
    chunks = []
    if not DOCS_DIR.exists():
        return chunks
    for path in sorted(DOCS_DIR.iterdir()):
        if path.suffix.lower() == ".md":
            raw = path.read_text(encoding="utf-8")
            doc_title_m = re.match(r"^#\s+(.+)$", raw, re.M)
            doc_title = doc_title_m.group(1).strip() if doc_title_m else path.stem
            sections = re.split(r"\n(?=##\s+)", raw)
            for idx, sec in enumerate(sections):
                sec = sec.strip()
                if len(sec) < 60:
                    continue
                hm = re.match(r"^##?\s+(.+)$", sec, re.M)
                sec_title = hm.group(1).strip() if hm else f"{doc_title} (Part {idx+1})"
                if sec_title.lower() == "references":
                    continue
                urls = re.findall(r"https?://[^\s\)]+", sec)
                cits = [{"title": sec_title, "organization": doc_title, "year": "", "pmid": "", "doi": "", "url": u} for u in urls[:2]]
                chunks.append({
                    "id": f"doc:{path.stem}:{idx}",
                    "source_type": "biomedical_knowledge",
                    "title": f"{doc_title} — {sec_title}",
                    "title_id": f"{doc_title} — {sec_title}",
                    "disease_id": "",
                    "gene": "",
                    "drug": "",
                    "page_url": "knowledge.html",
                    "sim_url": "",
                    "entities": [path.stem.lower()],
                    "content": sec,
                    "citations": cits
                })
        elif path.suffix.lower() == ".json":
            try:
                items = json.loads(path.read_text(encoding="utf-8"))
                if isinstance(items, dict):
                    items = [items]
                for idx, item in enumerate(items):
                    if not isinstance(item, dict) or not item.get("content"):
                        continue
                    chunks.append({
                        "id": item.get("id") or f"json:{path.stem}:{idx}",
                        "source_type": item.get("source_type", "custom_knowledge"),
                        "title": item.get("title", path.stem),
                        "title_id": item.get("title_id", item.get("title", path.stem)),
                        "disease_id": item.get("disease_id", ""),
                        "gene": item.get("gene", ""),
                        "drug": item.get("drug", ""),
                        "page_url": item.get("page_url", "knowledge.html"),
                        "sim_url": item.get("sim_url", ""),
                        "entities": item.get("entities", []),
                        "content": item["content"],
                        "citations": item.get("citations", [])
                    })
            except Exception as err:
                print(f"Warning: skipping invalid JSON doc {path.name}: {err}", file=sys.stderr)
    return chunks


def main():
    datasets = extract_js_datasets()
    chunks = []
    chunks.extend(build_monograph_chunks(datasets["dbEn"], datasets["dbId"]))
    chunks.extend(build_simulator_chunks(datasets["simEn"], datasets["dbEn"]))
    chunks.extend(build_learning_chunks(datasets["casesEn"], datasets["casesId"], datasets["quizEn"]))
    chunks.extend(load_modular_docs())

    OUT_INDEX.parent.mkdir(parents=True, exist_ok=True)
    payload = {
        "schema_version": "1.0",
        "total_chunks": len(chunks),
        "monograph_count": len(datasets["dbEn"]),
        "chunks": chunks
    }
    OUT_INDEX.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Built GenePharm RAG Knowledge Base: {OUT_INDEX} ({len(chunks)} chunks from {len(datasets['dbEn'])} monographs + simulator + cases + quizzes + modular docs)")


if __name__ == "__main__":
    main()

