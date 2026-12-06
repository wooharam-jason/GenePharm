#!/usr/bin/env python3
"""
GenePharm — Geno AI Backend Server (Pure Python 3.9+ Stdlib, Zero External Dependencies)
Features:
  - Real-time Server-Sent Events (SSE) streaming (/api/geno/chat)
  - Hybrid Semantic + Vector RAG over 100% authentic GenePharm Knowledge Base
  - Provider-agnostic AI adapter (default: Google Gemini gemini-2.5-flash)
  - Per-IP sliding-window rate limiting, strict input validation, CORS allowlist
  - Optional static file serving for seamless 1-command local full-stack preview
"""

import argparse
import collections
import http.server
import json
import mimetypes
import os
import re
import socketserver
import sys
import threading
import time
from pathlib import Path
from urllib.parse import urlparse

BACKEND_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = BACKEND_DIR.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from prompts import SYSTEM_PROMPT, build_rag_context_block
from providers import AIProviderError, get_provider_config, stream_chat_completion
from rag import GenePharmRAG


def load_dotenv(dotenv_path: Path):
    """Lightweight .env loader (never overwrites existing process env vars)."""
    if not dotenv_path.exists():
        return
    for raw_line in dotenv_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        k = k.strip()
        v = v.strip().strip('"').strip("'")
        if k and k not in os.environ:
            os.environ[k] = v


load_dotenv(BACKEND_DIR / ".env")
load_dotenv(PROJECT_ROOT / ".env")


class SlidingWindowRateLimiter:
    def __init__(self, max_requests: int = 24, window_seconds: int = 60):
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self._hits = collections.defaultdict(collections.deque)
        self._lock = threading.Lock()

    def allow(self, client_key: str):
        now = time.monotonic()
        with self._lock:
            dq = self._hits[client_key]
            while dq and (now - dq[0]) > self.window_seconds:
                dq.popleft()
            if len(dq) >= self.max_requests:
                retry_after = max(1, int(self.window_seconds - (now - dq[0])))
                return False, retry_after
            dq.append(now)
            return True, 0


def detect_query_language(text: str, fallback: str = "en") -> str:
    low = f" {(text or '').lower()} "
    id_markers = [
        " apa ", " kenapa ", " mengapa ", " bagaimana ", " gimana ", " bedanya ", " sih ",
        " obat ", " dosis ", " pasien ", " efek samping ", " jelaskan ", " bisa ", " kalau ",
        " apakah ", " gen ", " varian ", " interaksi ", " tolong ", " nggak ", " gak ", " tidak "
    ]
    hits = sum(1 for m in id_markers if m in low)
    if hits >= 1:
        return "id"
    en_markers = [" what ", " how ", " why ", " explain ", " compare ", " between ", " does ", " drug ", " gene "]
    if sum(1 for m in en_markers if m in low) >= 1:
        return "en"
    return "id" if fallback == "id" else "en"


def synthesize_rag_fallback(query: str, retrieved: dict, lang: str) -> str:
    """Grounded, transparent RAG-only summary when backend AI key is not yet configured."""
    chunks = retrieved.get("chunks") or []
    is_id = lang == "id"

    if not chunks:
        if is_id:
            return (
                "### Mode Retrieval Lokal Aktif (API Key AI Belum Diatur)\n\n"
                "Saya belum menemukan kecocokan langsung di indeks lokal GenePharm untuk pertanyaan ini, "
                "dan **GEMINI_API_KEY** belum diatur di `backend/.env` sehingga penalaran AI penuh belum aktif.\n\n"
                "- Coba tanyakan langsung nama gen/obat seperti `CYP2C19`, `clopidogrel`, `warfarin`, `DPYD`, `SLCO1B1`, `TPMT`, atau `poor metabolizer`.\n"
                "- Untuk mengaktifkan jawaban AI dinamis penuh (**Gemini 2.5 Flash**), tambahkan `GEMINI_API_KEY=...` di `backend/.env` lalu restart server.\n\n"
                "*Catatan: Informasi ini bersifat edukatif; konsultasikan keputusan terapi pasien dengan dokter atau apoteker klinis.*"
            )
        return (
            "### Local RAG Mode Active (AI API Key Not Yet Configured)\n\n"
            "I didn't find a direct match in the local GenePharm index for this query, and **GEMINI_API_KEY** is not yet configured in `backend/.env` for live LLM reasoning.\n\n"
            "- Try asking about a specific gene/drug such as `CYP2C19`, `clopidogrel`, `warfarin`, `DPYD`, `SLCO1B1`, `TPMT`, or `poor metabolizer`.\n"
            "- To enable full live **Gemini 2.5 Flash** conversational reasoning, add `GEMINI_API_KEY=...` to `backend/.env` and restart the server.\n\n"
            "*Educational note: Always consult a licensed physician or clinical pharmacist for patient-specific therapy decisions.*"
        )

    top = chunks[0]
    snippet = (top.get("content") or "").strip()
    if len(snippet) > 820:
        snippet = snippet[:820].rsplit(" ", 1)[0] + "..."

    if is_id:
        return (
            f"### Ringkasan Knowledge Base GenePharm: {top.get('title_id') or top.get('title')}\n\n"
            f"{snippet}\n\n"
            "> **Info Mode**: Backend RAG aktif menemukan konteks relevan dari database GenePharm. "
            "Tambahkan `GEMINI_API_KEY` di `backend/.env` untuk mengaktifkan jawaban percakapan AI penuh dari **Gemini 2.5 Flash**.\n\n"
            "*Catatan edukasi: Untuk keputusan dosis atau terapi pasien, selalu konsultasikan dengan dokter atau apoteker klinis.*"
        )
    return (
        f"### GenePharm Knowledge Base Summary: {top.get('title')}\n\n"
        f"{snippet}\n\n"
        "> **Mode Notice**: The RAG backend retrieved grounded context from GenePharm's Knowledge Base. "
        "Add `GEMINI_API_KEY` to `backend/.env` to enable full conversational reasoning with **Gemini 2.5 Flash**.\n\n"
        "*Educational note: Always consult a licensed physician or clinical pharmacist before making clinical or dosing decisions.*"
    )


RAG_ENGINE = GenePharmRAG()
RATE_LIMITER = SlidingWindowRateLimiter(
    max_requests=int(os.environ.get("GENO_RATE_LIMIT_RPM", "24")),
    window_seconds=60
)
SERVE_STATIC = True


def get_allowed_origins():
    raw = os.environ.get(
        "GENO_ALLOWED_ORIGINS",
        "https://wooharam-jason.github.io,http://127.0.0.1:8080,http://localhost:8080,http://127.0.0.1:8787,http://localhost:8787"
    )
    return [o.strip().rstrip("/") for o in raw.split(",") if o.strip()]


class GenoBackendHandler(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, fmt, *args):
        sys.stderr.write(f"[GenoAPI] {self.address_string()} - {fmt % args}\n")

    def _cors_origin(self):
        origin = (self.headers.get("Origin") or "").rstrip("/")
        if not origin:
            return None
        allowed = get_allowed_origins()
        if "*" in allowed or origin in allowed or origin.startswith("http://127.0.0.1:") or origin.startswith("http://localhost:"):
            return origin
        return None

    def _send_cors_headers(self):
        cors = self._cors_origin()
        if cors:
            self.send_header("Access-Control-Allow-Origin", cors)
            self.send_header("Vary", "Origin")
            self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type")

    def _send_json(self, payload, status=200):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self._send_cors_headers()
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _sse_write(self, event_name: str, data_obj: dict):
        msg = f"event: {event_name}\ndata: {json.dumps(data_obj, ensure_ascii=False)}\n\n".encode("utf-8")
        self.wfile.write(msg)
        self.wfile.flush()

    def _client_ip(self):
        fwd = self.headers.get("X-Forwarded-For")
        if fwd:
            return fwd.split(",")[0].strip()
        return self.client_address[0] if self.client_address else "unknown"

    def do_OPTIONS(self):
        self.send_response(204)
        self._send_cors_headers()
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path == "/api/geno/health":
            cfg = get_provider_config()
            self._send_json({
                "status": "ok",
                "service": "GenePharm Geno AI Backend",
                "provider": cfg["provider"],
                "model": cfg["model"],
                "aiConfigured": cfg["configured"],
                "kbChunks": len(RAG_ENGINE.chunks),
                "ragMode": "hybrid-vector-bm25" if (cfg["configured"] and os.environ.get("GENO_ENABLE_EMBEDDINGS") == "1") else "hybrid-bm25-semantic"
            })
            return

        if SERVE_STATIC:
            self._serve_static_file(path)
            return

        self._send_json({"error": "Not found"}, 404)

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path not in ("/api/geno/chat", "/api/geno/search"):
            self._send_json({"error": "Endpoint not found"}, 404)
            return

        # Rate limiting
        allowed, retry_after = RATE_LIMITER.allow(self._client_ip())
        if not allowed:
            self._send_json({
                "error": "Too many requests. Please wait before sending another message.",
                "code": "rate_limited",
                "retryAfter": retry_after
            }, 429)
            return

        # Parse & validate body
        try:
            content_len = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._send_json({"error": "Invalid Content-Length"}, 400)
            return

        if content_len <= 0 or content_len > 65536:
            self._send_json({"error": "Payload must be between 1 and 65536 bytes"}, 400)
            return

        try:
            raw = self.rfile.read(content_len)
            body = json.loads(raw.decode("utf-8"))
            if not isinstance(body, dict):
                raise ValueError("JSON body must be an object")
        except Exception:
            self._send_json({"error": "Invalid JSON body"}, 400)
            return

        if path == "/api/geno/search":
            self._handle_search(body)
        else:
            self._handle_chat_sse(body)

    def _handle_search(self, body: dict):
        query = (body.get("query") or "").strip()
        if not query or len(query) > 600:
            self._send_json({"error": "Query must be 1–600 characters"}, 400)
            return
        top_k = max(1, min(int(body.get("topK", 5)), 10))
        cfg = get_provider_config()
        res = RAG_ENGINE.retrieve(
            query,
            top_k=top_k,
            provider=cfg["provider"],
            api_key=cfg["api_key"],
            base_url=cfg["base_url"]
        )
        self._send_json({
            "query": query,
            "ragMode": res["rag_mode"],
            "results": [
                {
                    "id": c["id"],
                    "title": c["title"],
                    "sourceType": c["source_type"],
                    "score": c["_score"],
                    "pageUrl": c["page_url"],
                    "gene": c.get("gene", ""),
                    "drug": c.get("drug", "")
                }
                for c in res["chunks"]
            ],
            "citations": res["citations"],
            "dbLinks": res["db_links"]
        })

    def _handle_chat_sse(self, body: dict):
        message = (body.get("message") or "").strip()
        if not message or len(message) > 2000:
            self._send_json({"error": "Message must be between 1 and 2000 characters", "code": "invalid_input"}, 400)
            return

        ui_lang = body.get("lang", "en")
        if ui_lang not in ("en", "id"):
            ui_lang = "en"
        current_page = str(body.get("page", "home"))[:40]
        raw_history = body.get("history") or []
        history = []
        if isinstance(raw_history, list):
            for item in raw_history[-12:]:
                if isinstance(item, dict) and item.get("role") in ("user", "assistant") and isinstance(item.get("content"), str):
                    history.append({"role": item["role"], "content": item["content"][:3500]})

        cfg = get_provider_config()
        t0 = time.monotonic()

        # Run Hybrid RAG Retrieval
        retrieved = RAG_ENGINE.retrieve(
            message,
            history=history,
            top_k=5,
            provider=cfg["provider"],
            api_key=cfg["api_key"],
            base_url=cfg["base_url"]
        )
        rag_context = build_rag_context_block(retrieved, ui_lang=ui_lang, current_page=current_page)
        detected_lang = detect_query_language(message, fallback=ui_lang)

        # Start SSE Streaming Response
        self.send_response(200)
        self._send_cors_headers()
        self.send_header("Content-Type", "text/event-stream; charset=utf-8")
        self.send_header("Cache-Control", "no-cache, no-transform")
        self.send_header("X-Accel-Buffering", "no")
        self.send_header("Connection", "close")
        self.end_headers()

        try:
            self._sse_write("meta", {
                "provider": cfg["provider"],
                "model": cfg["model"],
                "aiConfigured": cfg["configured"],
                "ragMode": retrieved["rag_mode"],
                "detectedLang": detected_lang,
                "citations": retrieved["citations"],
                "dbLinks": retrieved["db_links"],
                "chunkCount": len(retrieved["chunks"])
            })

            if not cfg["configured"]:
                fallback_text = synthesize_rag_fallback(message, retrieved, detected_lang)
                # Stream word chunks smoothly so frontend streaming UX works identically
                words = re.findall(r"\S+\s*", fallback_text)
                for i in range(0, len(words), 4):
                    self._sse_write("token", {"text": "".join(words[i:i + 4])})
                    time.sleep(0.015)
                self._sse_write("done", {
                    "latencyMs": int((time.monotonic() - t0) * 1000),
                    "mode": "rag_fallback_no_key"
                })
                return

            emitted = 0
            for delta in stream_chat_completion(SYSTEM_PROMPT, rag_context, history, message, timeout=45):
                emitted += len(delta)
                self._sse_write("token", {"text": delta})

            if emitted == 0:
                self._sse_write("error", {
                    "code": "empty_response",
                    "message": "AI provider returned an empty response. Please try regenerating."
                })
                return

            self._sse_write("done", {
                "latencyMs": int((time.monotonic() - t0) * 1000),
                "mode": "live_ai_rag"
            })
        except AIProviderError as err:
            try:
                self._sse_write("error", {"code": err.code, "message": str(err)})
            except Exception:
                pass
        except BrokenPipeError:
            pass
        except Exception as err:
            try:
                self._sse_write("error", {"code": "internal_error", "message": f"Unexpected server error: {err}"})
            except Exception:
                pass

    def _serve_static_file(self, url_path: str):
        if url_path in ("", "/"):
            rel = "index.html"
        else:
            rel = url_path.lstrip("/")

        # Strictly prevent directory traversal and never expose backend/.env or .git
        norm = Path(rel)
        if ".." in norm.parts or (norm.parts and norm.parts[0] in ("backend", ".git", ".agent")):
            self._send_json({"error": "Forbidden"}, 403)
            return

        target = (PROJECT_ROOT / norm).resolve()
        if not str(target).startswith(str(PROJECT_ROOT.resolve())) or not target.is_file():
            self._send_json({"error": "File not found"}, 404)
            return

        ctype, _ = mimetypes.guess_type(str(target))
        content = target.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", ctype or "application/octet-stream")
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        self.wfile.write(content)


class ThreadingHTTPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


def main():
    global SERVE_STATIC
    parser = argparse.ArgumentParser(description="GenePharm Geno AI Backend Server")
    parser.add_argument("--host", default=os.environ.get("HOST", "0.0.0.0" if os.environ.get("PORT") else "127.0.0.1"))
    parser.add_argument("--port", type=int, default=int(os.environ.get("PORT", "8080")))
    parser.add_argument("--api-only", action="store_true", help="Disable static site serving (API endpoints only)")
    args = parser.parse_args()

    SERVE_STATIC = not args.api_only
    cfg = get_provider_config()

    if cfg["configured"] and os.environ.get("GENO_ENABLE_EMBEDDINGS", "0") == "1":
        threading.Thread(
            target=RAG_ENGINE.ensure_embeddings,
            args=(cfg["provider"], cfg["api_key"], cfg["base_url"]),
            daemon=True
        ).start()

    server = ThreadingHTTPServer((args.host, args.port), GenoBackendHandler)
    print(f"GenePharm Geno AI Backend listening on http://{args.host}:{args.port}")
    print(f"  Provider: {cfg['provider']} | Model: {cfg['model']} | AI Key Configured: {cfg['configured']}")
    print(f"  Knowledge Base: {len(RAG_ENGINE.chunks)} chunks loaded | Static Site: {SERVE_STATIC}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down Geno AI Backend...")
        server.server_close()


if __name__ == "__main__":
    main()

