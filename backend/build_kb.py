#!/usr/bin/env python3
"""
GenePharm Modular Knowledge Base Builder (v2.0)
Extracts 100% authentic internal GenePharm data:
  - 20 curated clinical monographs (EN + ID, all fields, PMIDs, DOIs, PubChem CIDs)
  - Auto-derived Gene Cross-Reference Summaries (connecting multi-drug genes like CYP2C19, CYP2D6, TPMT, NUDT15, HLA-B)
  - Virtual Patient Simulator models (EN + ID)
  - 10 Fictional Clinical Case Studies (EN + ID, including clinical reasoning questions & discussions)
  - 24 Interactive Quiz Questions & Misconceptions (EN + ID)
  - Knowledge Center & About GenePharm platform architecture (PubChem, Open Targets, CPIC APIs, Provenance)
  - Modular Markdown/JSON documents in backend/knowledge/docs/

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
DOCS_ID_DIR = BACKEND_DIR / "knowledge" / "docs_id"
OUT_INDEX = BACKEND_DIR / "knowledge" / "genepharm_index.json"
JSC = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc"

TAG_RE = re.compile(r"<[^>]+>")


def strip_html(text: str) -> str:
    if not text:
        return ""
    cleaned = TAG_RE.sub("", str(text))
    cleaned = cleaned.replace("&gt;", ">").replace("&lt;", "<").replace("&amp;", "&").replace("&quot;", '"')
    return re.sub(r"\s+", " ", cleaned).strip()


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
  quizId: quizId,
  uiEn: window.GENEPHARM_I18N_EN || {},
  uiId: window.GENEPHARM_I18N_ID || {}
}));
"""
    if os.path.exists(JSC):
        proc = subprocess.run([JSC, "-e", extractor_js], cwd=str(ROOT), capture_output=True, text=True)
        if proc.returncode != 0:
            raise RuntimeError(f"JSC extraction failed: {proc.stderr}")
        return json.loads(proc.stdout.strip())
    raise RuntimeError("JavaScriptCore not found; provide prebuilt genepharm_index.json or run on macOS/Node.")


def extract_refs(raw_refs):
    refs = []
    for r in raw_refs or []:
        refs.append({
            "title": r.get("title", ""),
            "organization": r.get("organization", ""),
            "year": str(r.get("year", "")),
            "pmid": r.get("pmid", ""),
            "doi": r.get("doi", ""),
            "evidenceLevel": r.get("evidenceLevel", ""),
            "supports": r.get("supports", ""),
            "url": r.get("url", "")
        })
    return refs


def split_genes(gene_str: str):
    parts = []
    for raw in re.split(r"[/,]+", gene_str or ""):
        g = raw.strip()
        if g:
            parts.append(g)
    return parts


def build_monograph_chunks(db_en, db_id):
    chunks = []
    id_map = {d["id"]: d for d in db_id}

    for d in db_en:
        did = d["id"]
        d_id = id_map.get(did, d)
        drug_short = (d.get("drugName") or "").split("(")[0].strip()
        generic_drug = (d.get("genericDrugName") or drug_short).strip()
        gene = d.get("geneSymbol", "")
        gene_parts = split_genes(gene)
        locus = d.get("geneLocus", "")
        authority = d.get("guidelineAuthority", "")
        cpic_level = d.get("cpicLevel", "")
        refs = extract_refs(d.get("references", []))

        variants_en = "; ".join(
            f"{v.get('allele', '')} ({v.get('rsid', '')}, {v.get('change', '')}): {v.get('impact', '')} — {v.get('risk', '')}"
            for v in d.get("variants", [])
        )
        variants_id = "; ".join(
            f"{v.get('allele', '')} ({v.get('rsid', '')}, {v.get('change', '')}): {v.get('impact', '')} — {v.get('risk', '')}"
            for v in d_id.get("variants", [])
        )
        pheno_en = "; ".join(
            f"{p.get('name', '')} [{p.get('score', '')}]: {p.get('impact', '')} ({p.get('risk', '')})"
            for p in d.get("phenotypes", [])
        )
        pheno_id = "; ".join(
            f"{p.get('name', '')} [{p.get('score', '')}]: {p.get('impact', '')} ({p.get('risk', '')})"
            for p in d_id.get("phenotypes", [])
        )
        recs_en = "; ".join(
            f"{rc.get('phenotype', '')} -> {rc.get('action', '')}: {rc.get('details', '')}"
            for rc in d.get("cpicRecs", [])
        )
        recs_id = "; ".join(
            f"{rc.get('phenotype', '')} -> {rc.get('action', '')}: {rc.get('details', '')}"
            for rc in d_id.get("cpicRecs", [])
        )

        pk_en = d.get("pkAdme") or {}
        pk_id = d_id.get("pkAdme") or {}
        params = d.get("params") or {}

        base_entities = sorted(set(
            [gene.lower(), drug_short.lower(), generic_drug.lower(), did]
            + [g.lower() for g in gene_parts]
            + [str(v.get("rsid", "")).lower() for v in d.get("variants", []) if v.get("rsid") and v.get("rsid") != "Not Applicable"]
            + [str(v.get("allele", "")).lower() for v in d.get("variants", []) if v.get("allele")]
        ))

        # Chunk 1: Overview, Gene Function, Pathophysiology, MoA, Target Pathway, ADME (EN + ID)
        text_overview_en = (
            f"Condition: {d.get('name', '')} ({d.get('altName', '')})\n"
            f"Gene: {gene} (Locus: {locus}, NCBI Gene ID: {d.get('ncbiGeneId', 'N/A')}, Ensembl: {d.get('ensemblId', 'N/A')})\n"
            f"Drug: {d.get('drugName', '')} | Class: {d.get('drugClass', '')} | Indication: {d.get('indication', '')}\n"
            f"Category: {d.get('category', '')} | Inheritance: {d.get('inheritance', '')} | Guideline: {authority} ({cpic_level})\n"
            f"Gene Roles: {', '.join(d.get('geneRoles') or [])} | Classification Note: {d.get('variantClassificationNote', '')}\n"
            f"Normal Gene Function: {d.get('normalGeneFunction', '')}\n"
            f"Pathophysiology: {d.get('pathophysiology', '')}\n"
            f"Mechanism of Action (MoA): {d.get('moa', '')}\n"
            f"Pharmacological Target: {d.get('pharmacologicalTarget', '')}\n"
            f"Target Pathway: {d.get('targetPathway', '')}\n"
            f"Genetic Influence on Drug Response: {d.get('geneticInfluenceOnDrug', '')}\n"
            f"ADME — Absorption: {pk_en.get('absorption', '')} | Distribution: {pk_en.get('distribution', '')} | "
            f"Metabolism: {pk_en.get('metabolism', '')} | Excretion: {pk_en.get('excretion', '')}"
        )
        text_overview_id = (
            f"Kondisi: {d_id.get('name', '')} ({d_id.get('altName', '')})\n"
            f"Gen: {gene} (Lokus: {locus}, NCBI Gene ID: {d_id.get('ncbiGeneId', 'N/A')}, Ensembl: {d_id.get('ensemblId', 'N/A')})\n"
            f"Obat: {d_id.get('drugName', '')} | Kelas: {d_id.get('drugClass', '')} | Indikasi: {d_id.get('indication', '')}\n"
            f"Kategori: {d_id.get('category', '')} | Pewarisan: {d_id.get('inheritance', '')} | Pedoman: {authority} ({cpic_level})\n"
            f"Peran Gen: {', '.join(d_id.get('geneRoles') or [])} | Catatan Klasifikasi: {d_id.get('variantClassificationNote', '')}\n"
            f"Fungsi Normal Gen: {d_id.get('normalGeneFunction', '')}\n"
            f"Patofisiologi: {d_id.get('pathophysiology', '')}\n"
            f"Mekanisme Kerja Obat (MoA): {d_id.get('moa', '')}\n"
            f"Target Farmakologis: {d_id.get('pharmacologicalTarget', '')}\n"
            f"Jalur Biologis (Target Pathway): {d_id.get('targetPathway', '')}\n"
            f"Pengaruh Genetik terhadap Respons Obat: {d_id.get('geneticInfluenceOnDrug', '')}\n"
            f"ADME — Absorpsi: {pk_id.get('absorption', '')} | Distribusi: {pk_id.get('distribution', '')} | "
            f"Metabolisme: {pk_id.get('metabolism', '')} | Ekskresi: {pk_id.get('excretion', '')}"
        )

        chunks.append({
            "id": f"db:{did}:overview",
            "source_type": "genepharm_database",
            "chunk_role": "overview",
            "title": f"{d.get('name', '')} ({gene} / {drug_short})",
            "title_id": f"{d_id.get('name', '')} ({gene} / {drug_short})",
            "disease_id": did,
            "gene": gene,
            "genes": gene_parts,
            "drug": drug_short,
            "generic_drug": generic_drug,
            "page_url": f"database.html?id={did}",
            "sim_url": f"simulator.html?id={did}",
            "entities": base_entities,
            "content": text_overview_en,
            "content_id": text_overview_id,
            "structured": {
                "condition_en": d.get("name", ""),
                "condition_id": d_id.get("name", ""),
                "category_en": d.get("category", ""),
                "category_id": d_id.get("category", ""),
                "locus": locus,
                "guideline_authority": authority,
                "cpic_level": cpic_level,
                "gene_roles_en": d.get("geneRoles") or [],
                "gene_roles_id": d_id.get("geneRoles") or [],
                "normal_function_en": d.get("normalGeneFunction", ""),
                "normal_function_id": d_id.get("normalGeneFunction", ""),
                "pathophysiology_en": d.get("pathophysiology", ""),
                "pathophysiology_id": d_id.get("pathophysiology", ""),
                "moa_en": d.get("moa", ""),
                "moa_id": d_id.get("moa", ""),
                "target_pathway_en": d.get("targetPathway", ""),
                "target_pathway_id": d_id.get("targetPathway", ""),
                "genetic_influence_en": d.get("geneticInfluenceOnDrug", ""),
                "genetic_influence_id": d_id.get("geneticInfluenceOnDrug", ""),
                "pk_en": pk_en,
                "pk_id": pk_id,
                "adverse_en": d.get("adverseReactions", ""),
                "adverse_id": d_id.get("adverseReactions", ""),
                "interactions_en": d.get("interactions", ""),
                "interactions_id": d_id.get("interactions", ""),
                "monitoring_en": d.get("monitoring", ""),
                "monitoring_id": d_id.get("monitoring", ""),
                "variants_en": d.get("variants") or [],
                "variants_id": d_id.get("variants") or [],
                "phenotypes_en": d.get("phenotypes") or [],
                "phenotypes_id": d_id.get("phenotypes") or [],
                "recs_en": d.get("cpicRecs") or [],
                "recs_id": d_id.get("cpicRecs") or [],
                "params": params
            },
            "citations": refs
        })

        # Chunk 2: Variants, Phenotypes, Guidelines, ADR, Interactions, Monitoring, Chemistry (EN + ID)
        text_clinical_en = (
            f"Gene–Drug Pair: {gene} & {d.get('drugName', '')} ({d.get('name', '')})\n"
            f"Guideline Authority: {authority} ({cpic_level})\n"
            f"Verified Genetic Variants: {variants_en}\n"
            f"Phenotype Matrix: {pheno_en}\n"
            f"Guideline Recommendations: {recs_en}\n"
            f"Adverse Drug Reactions (ADR): {d.get('adverseReactions', '')}\n"
            f"Drug Interactions & Phenoconversion: {d.get('interactions', '')}\n"
            f"Clinical Monitoring: {d.get('monitoring', '')}\n"
            f"Medicinal Chemistry (PubChem CID {params.get('pubchemCid', 'N/A')}): Formula={params.get('formula', 'N/A')}, "
            f"MW={params.get('mw', 'N/A')}, XLogP3={params.get('xlogp', 'N/A')}, HBD={params.get('hbd', 'N/A')}, "
            f"HBA={params.get('hba', 'N/A')}, SMILES={params.get('smiles', 'N/A')}"
        )
        text_clinical_id = (
            f"Pasangan Gen–Obat: {gene} & {d_id.get('drugName', '')} ({d_id.get('name', '')})\n"
            f"Otoritas Pedoman: {authority} ({cpic_level})\n"
            f"Varian Genetik Terverifikasi: {variants_id}\n"
            f"Matriks Fenotipe: {pheno_id}\n"
            f"Rekomendasi Pedoman: {recs_id}\n"
            f"Reaksi Obat Tidak Dikehendaki (ADR): {d_id.get('adverseReactions', '')}\n"
            f"Interaksi Obat & Fenokonversi: {d_id.get('interactions', '')}\n"
            f"Pemantauan Klinis: {d_id.get('monitoring', '')}\n"
            f"Kimia Medisinal (PubChem CID {params.get('pubchemCid', 'N/A')}): Formula={params.get('formula', 'N/A')}, "
            f"MW={params.get('mw', 'N/A')}, XLogP3={params.get('xlogp', 'N/A')}, HBD={params.get('hbd', 'N/A')}, "
            f"HBA={params.get('hba', 'N/A')}, SMILES={params.get('smiles', 'N/A')}"
        )
        chunks.append({
            "id": f"db:{did}:clinical",
            "source_type": "genepharm_database",
            "chunk_role": "clinical",
            "title": f"{gene} · {drug_short} — Variants, Phenotypes, Guidelines & Chemistry",
            "title_id": f"{gene} · {drug_short} — Varian, Fenotipe, Pedoman & Kimia Medisinal",
            "disease_id": did,
            "gene": gene,
            "genes": gene_parts,
            "drug": drug_short,
            "generic_drug": generic_drug,
            "page_url": f"database.html?id={did}",
            "sim_url": f"simulator.html?id={did}",
            "entities": base_entities,
            "content": text_clinical_en,
            "content_id": text_clinical_id,
            "citations": refs
        })
    return chunks


def build_gene_crossref_chunks(db_en, db_id):
    """
    Auto-derive Gene-Level Cross-Monograph Summaries directly from verified monographs.
    Ensures questions like 'What is CYP2C19?' -> 'Which drugs are affected?' retrieve
    ALL drugs linked to that gene in GenePharm without missing any monograph.
    """
    id_map = {d["id"]: d for d in db_id}
    by_gene = {}
    for d in db_en:
        d_id = id_map.get(d["id"], d)
        for g in split_genes(d.get("geneSymbol", "")):
            by_gene.setdefault(g, []).append((d, d_id))

    chunks = []
    for g, pairs in by_gene.items():
        first_en, first_id = pairs[0]
        drug_lines_en = []
        drug_lines_id = []
        all_refs = []
        seen_ref = set()
        related_drugs = []
        disease_ids = []
        for d, d_id in pairs:
            drug_short = (d.get("drugName") or "").split("(")[0].strip()
            related_drugs.append({
                "disease_id": d["id"],
                "drug": drug_short,
                "condition_en": d.get("name", ""),
                "condition_id": d_id.get("name", ""),
                "guideline": f"{d.get('guidelineAuthority', '')} ({d.get('cpicLevel', '')})",
                "influence_en": d.get("geneticInfluenceOnDrug", ""),
                "influence_id": d_id.get("geneticInfluenceOnDrug", "")
            })
            disease_ids.append(d["id"])
            drug_lines_en.append(
                f"- {drug_short} ({d.get('name', '')}, {d.get('guidelineAuthority', '')} {d.get('cpicLevel', '')}): "
                f"{d.get('geneticInfluenceOnDrug', '')}"
            )
            drug_lines_id.append(
                f"- {drug_short} ({d_id.get('name', '')}, {d_id.get('guidelineAuthority', '')} {d_id.get('cpicLevel', '')}): "
                f"{d_id.get('geneticInfluenceOnDrug', '')}"
            )
            for r in extract_refs(d.get("references", [])):
                rk = (r["title"].lower(), r["url"].lower())
                if r["title"] and rk not in seen_ref:
                    seen_ref.add(rk)
                    all_refs.append(r)

        content_en = (
            f"Gene Profile: {g} (Locus: {first_en.get('geneLocus', 'N/A')})\n"
            f"Biological Role: {', '.join(first_en.get('geneRoles') or [])}\n"
            f"Normal Gene Function: {first_en.get('normalGeneFunction', '')}\n"
            f"Drugs Affected by {g} in GenePharm Database ({len(pairs)} monographs):\n"
            + "\n".join(drug_lines_en)
        )
        content_id = (
            f"Profil Gen: {g} (Lokus: {first_id.get('geneLocus', 'N/A')})\n"
            f"Peran Biologis: {', '.join(first_id.get('geneRoles') or [])}\n"
            f"Fungsi Normal Gen: {first_id.get('normalGeneFunction', '')}\n"
            f"Daftar Obat yang Dipengaruhi oleh {g} di Database GenePharm ({len(pairs)} monograf):\n"
            + "\n".join(drug_lines_id)
        )
        slug = re.sub(r"[^a-z0-9]+", "-", g.lower()).strip("-")
        chunks.append({
            "id": f"gene-summary:{slug}",
            "source_type": "genepharm_gene_profile",
            "chunk_role": "gene_profile",
            "title": f"Gene Profile: {g} — Function & Affected Drugs ({len(pairs)} monographs)",
            "title_id": f"Profil Gen: {g} — Fungsi & Obat yang Dipengaruhi ({len(pairs)} monograf)",
            "disease_id": first_en["id"],
            "disease_ids": disease_ids,
            "gene": g,
            "genes": [g],
            "drug": ", ".join(r["drug"] for r in related_drugs),
            "page_url": f"database.html?id={first_en['id']}",
            "sim_url": f"simulator.html?id={first_en['id']}",
            "entities": [g.lower()] + [r["drug"].lower() for r in related_drugs],
            "content": content_en,
            "content_id": content_id,
            "structured": {
                "gene": g,
                "locus": first_en.get("geneLocus", ""),
                "roles_en": first_en.get("geneRoles") or [],
                "roles_id": first_id.get("geneRoles") or [],
                "normal_function_en": first_en.get("normalGeneFunction", ""),
                "normal_function_id": first_id.get("normalGeneFunction", ""),
                "related_drugs": related_drugs
            },
            "citations": all_refs[:5]
        })
    return chunks


def build_simulator_chunks(sim_en, sim_id, db_en, db_id):
    db_en_map = {d["id"]: d for d in db_en}
    db_id_map = {d["id"]: d for d in db_id}
    chunks = []
    for sid, model_en in sim_en.items():
        model_id = sim_id.get(sid, model_en)
        d = db_en_map.get(sid, {})
        d_id = db_id_map.get(sid, d)
        drug_short = (d.get("drugName") or "").split("(")[0].strip()
        refs = extract_refs(d.get("references", []))

        id_genes = {g.get("geneSymbol", ""): g for g in model_id.get("genes", [])}
        for g_en in model_en.get("genes", []):
            gsym = g_en.get("geneSymbol", "")
            g_id = id_genes.get(gsym, g_en)
            geno_lines_en = [
                f"- {geno.get('label', '')} ({geno.get('phenotype', '')}): "
                f"Protein={geno.get('proteinFunction', '')}; "
                f"Metabolism/Effect={geno.get('metabolismEffect', '')}; "
                f"Exposure={geno.get('exposureOrActivation', '')}; "
                f"Response={geno.get('therapeuticResponse', '')}; "
                f"ADR={geno.get('adrRisk', '')}; "
                f"Interpretation={geno.get('pharmacistInterpretation', '')}"
                for geno in g_en.get("genotypes", [])
            ]
            geno_lines_id = [
                f"- {geno.get('label', '')} ({geno.get('phenotype', '')}): "
                f"Fungsi Protein={geno.get('proteinFunction', '')}; "
                f"Efek Metabolisme/Transpor={geno.get('metabolismEffect', '')}; "
                f"Paparan/Aktivasi={geno.get('exposureOrActivation', '')}; "
                f"Respons Terapi={geno.get('therapeuticResponse', '')}; "
                f"Risiko ADR={geno.get('adrRisk', '')}; "
                f"Interpretasi Farmasis={geno.get('pharmacistInterpretation', '')}"
                for geno in g_id.get("genotypes", [])
            ]
            content_en = (
                f"Virtual Patient Simulator Model — {d.get('name', sid)} | Gene: {gsym} | Drug: {drug_short}\n"
                f"Mechanism Category: {model_en.get('mechanismCategory', '')}\n"
                f"Gene Role: {g_en.get('geneRoleNote', '')}\n"
                + "\n".join(geno_lines_en)
            )
            content_id = (
                f"Model Virtual Patient Simulator — {d_id.get('name', sid)} | Gen: {gsym} | Obat: {drug_short}\n"
                f"Kategori Mekanisme: {model_id.get('mechanismCategory', '')}\n"
                f"Peran Gen: {g_id.get('geneRoleNote', '')}\n"
                + "\n".join(geno_lines_id)
            )
            chunks.append({
                "id": f"sim:{sid}:{gsym.lower()}",
                "source_type": "genepharm_simulator",
                "chunk_role": "simulator",
                "title": f"Simulator: {gsym} · {drug_short}",
                "title_id": f"Simulator Pasien Virtual: {gsym} · {drug_short}",
                "disease_id": sid,
                "gene": gsym,
                "genes": split_genes(gsym),
                "drug": drug_short,
                "page_url": f"simulator.html?id={sid}",
                "sim_url": f"simulator.html?id={sid}",
                "entities": [gsym.lower(), drug_short.lower(), sid, "simulator", "simulasi"],
                "content": content_en,
                "content_id": content_id,
                "citations": refs
            })
    return chunks


def build_learning_chunks(cases_en, cases_id, quiz_en, quiz_id):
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
                "organization": "PubMed / CPIC Guideline",
                "year": "",
                "pmid": ref.get("pmid", ""),
                "doi": "",
                "url": ref.get("url", "")
            })
        rq_en = " | ".join(c.get("reasoningQuestions") or [])
        rq_id = " | ".join(c_id.get("reasoningQuestions") or [])
        content_en = (
            f"Fictional Clinical Case #{c.get('number')}: {c.get('title', '')} ({c.get('area', '')})\n"
            f"Patient: {c.get('patientProfile', '')} | Condition: {c.get('condition', '')} | Therapy: {c.get('medication', '')}\n"
            f"Genetic Result: {c.get('geneticResult', '')} | Clinical Findings: {c.get('clinicalFindings', '')}\n"
            f"Pharmacogenomic Problem: {c.get('pgxProblem', '')}\n"
            f"Clinical Reasoning Questions: {rq_en}\n"
            f"Evidence-Based Discussion: {c.get('discussion', '')}"
        )
        content_id = (
            f"Studi Kasus Klinis Fiktif #{c_id.get('number')}: {c_id.get('title', '')} ({c_id.get('area', '')})\n"
            f"Profil Pasien: {c_id.get('patientProfile', '')} | Kondisi: {c_id.get('condition', '')} | Terapi: {c_id.get('medication', '')}\n"
            f"Hasil Genetik: {c_id.get('geneticResult', '')} | Temuan Klinis: {c_id.get('clinicalFindings', '')}\n"
            f"Masalah Farmakogenomik: {c_id.get('pgxProblem', '')}\n"
            f"Pertanyaan Penalaran Klinis: {rq_id}\n"
            f"Pembahasan Berbasis Bukti: {c_id.get('discussion', '')}"
        )
        chunks.append({
            "id": f"case:{cid}",
            "source_type": "genepharm_case",
            "chunk_role": "clinical_case",
            "title": f"Clinical Case #{c.get('number')}: {c.get('title', '')}",
            "title_id": f"Kasus Klinis #{c_id.get('number')}: {c_id.get('title', '')}",
            "disease_id": c.get("diseaseId", ""),
            "gene": "",
            "genes": [],
            "drug": c.get("medication", ""),
            "page_url": "knowledge.html#clinical-cases",
            "sim_url": f"simulator.html?id={c.get('diseaseId', '')}" if c.get("diseaseId") else "",
            "entities": [c.get("diseaseId", "").lower(), "case", "kasus", f"case {c.get('number')}", f"kasus {c.get('number')}"],
            "content": content_en,
            "content_id": content_id,
            "citations": citations
        })

    # Group bilingual quiz pearls by topic
    id_quiz_map = {q.get("id"): q for q in quiz_id}
    by_topic = {}
    for q in quiz_en:
        by_topic.setdefault(q.get("topic", "Pharmacogenomics"), []).append(q)
    for topic, items in by_topic.items():
        slug = re.sub(r"[^a-z0-9]+", "-", topic.lower()).strip("-")
        lines_en = []
        lines_id = []
        cits = []
        seen_urls = set()
        for q in items:
            q_id = id_quiz_map.get(q.get("id"), q)
            ans_en = q["options"][q["correctIndex"]] if q.get("options") else ""
            ans_id = q_id["options"][q_id["correctIndex"]] if q_id.get("options") else ans_en
            lines_en.append(
                f"Q ({q.get('difficulty')}): {q.get('question')}\n"
                f"Key Answer: {ans_en}\n"
                f"Explanation: {q.get('explanation')}\n"
                f"Key Misconception: {q.get('misconception')}"
            )
            lines_id.append(
                f"Soal ({q_id.get('difficulty')}): {q_id.get('question')}\n"
                f"Jawaban Benar: {ans_id}\n"
                f"Penjelasan: {q_id.get('explanation')}\n"
                f"Miskonsepsi Kunci: {q_id.get('misconception')}"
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
            "chunk_role": "quiz",
            "title": f"Pharmacogenomics Quiz & Misconceptions: {topic}",
            "title_id": f"Kuis & Miskonsepsi Farmakogenomik: {topic}",
            "disease_id": "",
            "gene": "",
            "genes": [],
            "drug": "",
            "page_url": "knowledge.html#interactive-learning",
            "sim_url": "",
            "entities": [slug, "quiz", "kuis", "misconception", "miskonsepsi"],
            "content": "\n\n".join(lines_en),
            "content_id": "\n\n".join(lines_id),
            "citations": cits[:3]
        })
    return chunks


def build_platform_pages_chunks(ui_en, ui_id):
    """Extract authentic Knowledge Center & About GenePharm content directly from UI translations."""
    def g(d, k):
        return strip_html(d.get(k, ""))

    know_en = (
        f"GenePharm Knowledge Center — {g(ui_en, 'know.title')}\n"
        f"1. {g(ui_en, 'know.s1.title')}: {g(ui_en, 'know.s1.lead')} {g(ui_en, 'know.s1.b1')} {g(ui_en, 'know.s1.b2')} {g(ui_en, 'know.s1.b3')}\n"
        f"2. {g(ui_en, 'know.s2.title')}: {g(ui_en, 'know.s2.c1.title')} ({g(ui_en, 'know.s2.c1.body')}); "
        f"{g(ui_en, 'know.s2.c2.title')} ({g(ui_en, 'know.s2.c2.body')}); {g(ui_en, 'know.s2.c3.title')} ({g(ui_en, 'know.s2.c3.body')}).\n"
        f"3. {g(ui_en, 'know.s3.title')}: PK ({g(ui_en, 'know.s3.c1.body')}); PD ({g(ui_en, 'know.s3.c2.body')}); HLA Immune ({g(ui_en, 'know.s3.c3.body')}).\n"
        f"4. {g(ui_en, 'know.s4.title')}: {g(ui_en, 'know.s4.lead')} "
        f"UM ({g(ui_en, 'know.s4.r1.act')}: Active={g(ui_en, 'know.s4.r1.active')}; Prodrug={g(ui_en, 'know.s4.r1.pro')}); "
        f"RM ({g(ui_en, 'know.s4.r2.act')}: Active={g(ui_en, 'know.s4.r2.active')}; Prodrug={g(ui_en, 'know.s4.r2.pro')}); "
        f"NM ({g(ui_en, 'know.s4.r3.act')}: Active={g(ui_en, 'know.s4.r3.active')}; Prodrug={g(ui_en, 'know.s4.r3.pro')}); "
        f"IM ({g(ui_en, 'know.s4.r4.act')}: Active={g(ui_en, 'know.s4.r4.active')}; Prodrug={g(ui_en, 'know.s4.r4.pro')}); "
        f"PM ({g(ui_en, 'know.s4.r5.act')}: Active={g(ui_en, 'know.s4.r5.active')}; Prodrug={g(ui_en, 'know.s4.r5.pro')}).\n"
        f"5. {g(ui_en, 'know.s5.title')}: Level A ({g(ui_en, 'know.s5.a.title')} — {g(ui_en, 'know.s5.a.body')}); "
        f"Level B ({g(ui_en, 'know.s5.b.title')} — {g(ui_en, 'know.s5.b.body')}); "
        f"Level C ({g(ui_en, 'know.s5.c.title')} — {g(ui_en, 'know.s5.c.body')}); "
        f"Level D ({g(ui_en, 'know.s5.d.title')} — {g(ui_en, 'know.s5.d.body')})."
    )
    know_id = (
        f"Pusat Pengetahuan GenePharm — {g(ui_id, 'know.title')}\n"
        f"1. {g(ui_id, 'know.s1.title')}: {g(ui_id, 'know.s1.lead')} {g(ui_id, 'know.s1.b1')} {g(ui_id, 'know.s1.b2')} {g(ui_id, 'know.s1.b3')}\n"
        f"2. {g(ui_id, 'know.s2.title')}: {g(ui_id, 'know.s2.c1.title')} ({g(ui_id, 'know.s2.c1.body')}); "
        f"{g(ui_id, 'know.s2.c2.title')} ({g(ui_id, 'know.s2.c2.body')}); {g(ui_id, 'know.s2.c3.title')} ({g(ui_id, 'know.s2.c3.body')}).\n"
        f"3. {g(ui_id, 'know.s3.title')}: PK ({g(ui_id, 'know.s3.c1.body')}); PD ({g(ui_id, 'know.s3.c2.body')}); Imun HLA ({g(ui_id, 'know.s3.c3.body')}).\n"
        f"4. {g(ui_id, 'know.s4.title')}: {g(ui_id, 'know.s4.lead')} "
        f"UM ({g(ui_id, 'know.s4.r1.act')}: Obat Aktif={g(ui_id, 'know.s4.r1.active')}; Prodrug={g(ui_id, 'know.s4.r1.pro')}); "
        f"RM ({g(ui_id, 'know.s4.r2.act')}: Obat Aktif={g(ui_id, 'know.s4.r2.active')}; Prodrug={g(ui_id, 'know.s4.r2.pro')}); "
        f"NM ({g(ui_id, 'know.s4.r3.act')}: Obat Aktif={g(ui_id, 'know.s4.r3.active')}; Prodrug={g(ui_id, 'know.s4.r3.pro')}); "
        f"IM ({g(ui_id, 'know.s4.r4.act')}: Obat Aktif={g(ui_id, 'know.s4.r4.active')}; Prodrug={g(ui_id, 'know.s4.r4.pro')}); "
        f"PM ({g(ui_id, 'know.s4.r5.act')}: Obat Aktif={g(ui_id, 'know.s4.r5.active')}; Prodrug={g(ui_id, 'know.s4.r5.pro')}).\n"
        f"5. {g(ui_id, 'know.s5.title')}: Level A ({g(ui_id, 'know.s5.a.title')} — {g(ui_id, 'know.s5.a.body')}); "
        f"Level B ({g(ui_id, 'know.s5.b.title')} — {g(ui_id, 'know.s5.b.body')}); "
        f"Level C ({g(ui_id, 'know.s5.c.title')} — {g(ui_id, 'know.s5.c.body')}); "
        f"Level D ({g(ui_id, 'know.s5.d.title')} — {g(ui_id, 'know.s5.d.body')})."
    )

    about_en = (
        f"About GenePharm Explorer — Platform Architecture & Scientific API Integrations\n"
        f"Overview: {g(ui_en, 'about.s1.p1')} {g(ui_en, 'about.s1.p2')}\n"
        f"Scope: {g(ui_en, 'about.s3.b1')} {g(ui_en, 'about.s3.b2')} {g(ui_en, 'about.s3.b3')}\n"
        f"Hybrid 3-Layer Architecture:\n"
        f"- {g(ui_en, 'about.s6.l1.title')}: {g(ui_en, 'about.s6.l1.body')}\n"
        f"- {g(ui_en, 'about.s6.l2.title')}: {g(ui_en, 'about.s6.l2.body')}\n"
        f"- {g(ui_en, 'about.s6.l3.title')}: {g(ui_en, 'about.s6.l3.body')}\n"
        f"Disclaimer: {g(ui_en, 'about.s5.p1')} {g(ui_en, 'about.s5.p2')}"
    )
    about_id = (
        f"Tentang GenePharm Explorer — Arsitektur Platform & Integrasi API Ilmiah\n"
        f"Ringkasan: {g(ui_id, 'about.s1.p1')} {g(ui_id, 'about.s1.p2')}\n"
        f"Ruang Lingkup: {g(ui_id, 'about.s3.b1')} {g(ui_id, 'about.s3.b2')} {g(ui_id, 'about.s3.b3')}\n"
        f"Arsitektur Hibrida 3-Lapis:\n"
        f"- {g(ui_id, 'about.s6.l1.title')}: {g(ui_id, 'about.s6.l1.body')}\n"
        f"- {g(ui_id, 'about.s6.l2.title')}: {g(ui_id, 'about.s6.l2.body')}\n"
        f"- {g(ui_id, 'about.s6.l3.title')}: {g(ui_id, 'about.s6.l3.body')}\n"
        f"Disclaimer: {g(ui_id, 'about.s5.p1')} {g(ui_id, 'about.s5.p2')}"
    )

    return [
        {
            "id": "platform:knowledge-center",
            "source_type": "genepharm_platform",
            "chunk_role": "knowledge_center",
            "title": "GenePharm Knowledge Center — Pharmacogenomics Foundations, Phenotypes & CPIC Levels",
            "title_id": "Pusat Pengetahuan GenePharm — Dasar Farmakogenomik, Fenotipe & Tingkat Bukti CPIC",
            "disease_id": "",
            "gene": "",
            "genes": [],
            "drug": "",
            "page_url": "knowledge.html",
            "sim_url": "",
            "entities": ["knowledge", "cpic", "metabolizer", "snp", "rsid", "pharmacogenomics", "farmakogenomik", "fenotipe"],
            "content": know_en,
            "content_id": know_id,
            "citations": [
                {"title": "CPIC Guidelines Repository", "organization": "CPIC", "year": "", "pmid": "", "doi": "", "url": "https://cpicpgx.org/guidelines/"},
                {"title": "PharmGKB / ClinPGx Knowledge Base", "organization": "PharmGKB", "year": "", "pmid": "", "doi": "", "url": "https://www.pharmgkb.org/"}
            ]
        },
        {
            "id": "platform:about-architecture",
            "source_type": "genepharm_platform",
            "chunk_role": "platform_info",
            "title": "About GenePharm Explorer — 20 Monographs, Virtual Patient Simulator & Hybrid APIs (PubChem, Open Targets, CPIC)",
            "title_id": "Tentang GenePharm Explorer — 20 Monograf, Simulator Pasien Virtual & API Hibrida (PubChem, Open Targets, CPIC)",
            "disease_id": "",
            "gene": "",
            "genes": [],
            "drug": "",
            "page_url": "about.html",
            "sim_url": "simulator.html",
            "entities": ["genepharm", "pubchem", "opentargets", "open targets", "cpic", "api", "provenance", "about", "database", "simulator"],
            "content": about_en,
            "content_id": about_id,
            "citations": [
                {"title": "NCBI PubChem PUG REST API", "organization": "NCBI", "year": "", "pmid": "", "doi": "", "url": "https://pubchem.ncbi.nlm.nih.gov/"},
                {"title": "Open Targets Platform", "organization": "Open Targets", "year": "", "pmid": "", "doi": "", "url": "https://platform.opentargets.org/"}
            ]
        }
    ]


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
            raw_sections = re.split(r"\n(?=##\s+)", raw)

            # Load matching Indonesian companion doc if present
            id_path = DOCS_ID_DIR / path.name
            id_title = doc_title
            id_sections = []
            if id_path.exists():
                raw_id = id_path.read_text(encoding="utf-8")
                id_tm = re.match(r"^#\s+(.+)$", raw_id, re.M)
                id_title = id_tm.group(1).strip() if id_tm else doc_title
                id_sections = [s.strip() for s in re.split(r"\n(?=##\s+)", raw_id) if len(s.strip()) >= 60]

            sec_cursor = 0
            for idx, sec in enumerate(raw_sections):
                sec = sec.strip()
                if len(sec) < 60:
                    continue
                hm = re.match(r"^##?\s+(.+)$", sec, re.M)
                sec_title = hm.group(1).strip() if hm else f"{doc_title} (Part {idx+1})"
                if sec_title.lower() == "references":
                    continue
                sec_id = id_sections[sec_cursor] if sec_cursor < len(id_sections) else sec
                hm_id = re.match(r"^##?\s+(.+)$", sec_id, re.M)
                sec_title_id = hm_id.group(1).strip() if hm_id else sec_title
                sec_cursor += 1

                urls = re.findall(r"https?://[^\s\)]+", sec)
                cits = [{"title": sec_title, "organization": doc_title, "year": "", "pmid": "", "doi": "", "url": u} for u in urls[:2]]
                chunks.append({
                    "id": f"doc:{path.stem}:{idx}",
                    "source_type": "biomedical_knowledge",
                    "chunk_role": "foundational_doc",
                    "title": f"{doc_title} — {sec_title}",
                    "title_id": f"{id_title} — {sec_title_id}",
                    "disease_id": "",
                    "gene": "",
                    "genes": [],
                    "drug": "",
                    "page_url": "knowledge.html",
                    "sim_url": "",
                    "entities": [path.stem.lower()],
                    "content": sec,
                    "content_id": sec_id,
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
                        "chunk_role": "custom_doc",
                        "title": item.get("title", path.stem),
                        "title_id": item.get("title_id", item.get("title", path.stem)),
                        "disease_id": item.get("disease_id", ""),
                        "gene": item.get("gene", ""),
                        "genes": split_genes(item.get("gene", "")),
                        "drug": item.get("drug", ""),
                        "page_url": item.get("page_url", "knowledge.html"),
                        "sim_url": item.get("sim_url", ""),
                        "entities": item.get("entities", []),
                        "content": item["content"],
                        "content_id": item.get("content_id", item["content"]),
                        "citations": item.get("citations", [])
                    })
            except Exception as err:
                print(f"Warning: skipping invalid JSON doc {path.name}: {err}", file=sys.stderr)
    return chunks


def build_catalog(db_en):
    """Build exact catalog of verified genes, drugs, rsIDs, alleles, and monographs in GenePharm."""
    genes = sorted({g for d in db_en for g in split_genes(d.get("geneSymbol", ""))})
    drugs = sorted({(d.get("drugName") or "").split("(")[0].strip() for d in db_en if d.get("drugName")})
    generic_drugs = sorted({(d.get("genericDrugName") or "").strip() for d in db_en if d.get("genericDrugName")})
    rsids = sorted({
        v.get("rsid", "").strip()
        for d in db_en
        for v in (d.get("variants") or [])
        if v.get("rsid") and v.get("rsid") not in ("Not Applicable", "Data Not Available")
    })
    alleles = sorted({
        v.get("allele", "").strip()
        for d in db_en
        for v in (d.get("variants") or [])
        if v.get("allele")
    })
    monographs = [
        {
            "id": d["id"],
            "gene": d.get("geneSymbol", ""),
            "genes": split_genes(d.get("geneSymbol", "")),
            "drug": (d.get("drugName") or "").split("(")[0].strip(),
            "generic_drug": d.get("genericDrugName", ""),
            "authority": d.get("guidelineAuthority", ""),
            "cpic_level": d.get("cpicLevel", "")
        }
        for d in db_en
    ]
    return {
        "genes": genes,
        "drugs": drugs,
        "generic_drugs": generic_drugs,
        "rsids": rsids,
        "alleles": alleles,
        "monographs": monographs
    }


def main():
    datasets = extract_js_datasets()
    chunks = []
    chunks.extend(build_monograph_chunks(datasets["dbEn"], datasets["dbId"]))
    chunks.extend(build_gene_crossref_chunks(datasets["dbEn"], datasets["dbId"]))
    chunks.extend(build_simulator_chunks(datasets["simEn"], datasets["simId"], datasets["dbEn"], datasets["dbId"]))
    chunks.extend(build_learning_chunks(datasets["casesEn"], datasets["casesId"], datasets["quizEn"], datasets["quizId"]))
    chunks.extend(build_platform_pages_chunks(datasets["uiEn"], datasets["uiId"]))
    chunks.extend(load_modular_docs())

    catalog = build_catalog(datasets["dbEn"])

    OUT_INDEX.parent.mkdir(parents=True, exist_ok=True)
    payload = {
        "schema_version": "2.0",
        "total_chunks": len(chunks),
        "monograph_count": len(datasets["dbEn"]),
        "catalog": catalog,
        "chunks": chunks
    }
    OUT_INDEX.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(
        f"Built GenePharm RAG Knowledge Base v2.0: {OUT_INDEX} "
        f"({len(chunks)} chunks | {len(catalog['genes'])} genes | {len(catalog['drugs'])} drugs | "
        f"{len(catalog['rsids'])} rsIDs | {len(datasets['casesEn'])} cases | {len(datasets['quizEn'])} quiz Qs)"
    )


if __name__ == "__main__":
    main()
