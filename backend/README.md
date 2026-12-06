# Geno AI Backend & Modular RAG Knowledge System

Zero-dependency **Python 3.9+ SSE Streaming AI Backend** + **Hybrid Semantic/Vector RAG** + **Cloudflare Worker / Render / Railway** deployment configs for **GenePharm Explorer**.

## 1. Quick Start (Local Development — No `pip install` Required)

1. Copy the environment template and add your **Google Gemini API key** (free tier available at https://aistudio.google.com/apikey):
   ```bash
   cp backend/.env.example backend/.env
   # Edit backend/.env and set GEMINI_API_KEY=your_key_here
   ```
2. Start the full-stack server (serves both the GenePharm site and `/api/geno/*` on port `8080`):
   ```bash
   python3 backend/server.py
   ```
3. Open `http://127.0.0.1:8080/index.html` and click **Geno**!

## 2. Adding New Knowledge Documents (Modular RAG)

Drop any new `.md` (with `##` section headings) or `.json` file into `backend/knowledge/docs/` and rebuild the index:
```bash
python3 backend/build_kb.py
```
`build_kb.py` automatically indexes all 20 GenePharm monographs (EN + ID), 20 simulator models, 10 clinical cases, 24 quiz topics, and every document in `backend/knowledge/docs/`.

Set `GENO_ENABLE_EMBEDDINGS=1` in `backend/.env` to also cache dense neural vector embeddings (`text-embedding-004` / `text-embedding-3-small`) for hybrid vector + BM25 Reciprocal Rank Fusion retrieval.

## 3. Deploying Live for GitHub Pages

Because GitHub Pages hosts static files only, deploy the Geno AI backend on any free tier and point the frontend to its URL:

- **Option A — Render (Free Web Service)**: Push repo to GitHub → Render Dashboard → *New Blueprint* → select `render.yaml` → add secret `GEMINI_API_KEY`.
- **Option B — Railway / Docker**: Deploy using `backend/Dockerfile` or `backend/Procfile` and set `GEMINI_API_KEY`.
- **Option C — Cloudflare Workers (Free Edge)**:
  ```bash
  cd backend/cloudflare-worker
  npx wrangler secret put GEMINI_API_KEY
  npx wrangler deploy
  ```
- **Connect GitHub Pages Frontend**: Set `<meta name="geno-api-url" content="https://your-backend-url">` (or `window.GENEPHARM_GENO_API_URL`) in `assets/site.js` / HTML `<head>` — **never** place any API key in frontend code!

## 4. Switching AI Providers / Models

Update `backend/.env` anytime with zero code changes:
- **Gemini**: `GENO_AI_PROVIDER=gemini`, `GENO_AI_MODEL=gemini-2.5-flash`, `GEMINI_API_KEY=...`
- **OpenAI**: `GENO_AI_PROVIDER=openai`, `GENO_AI_MODEL=gpt-4o-mini`, `OPENAI_API_KEY=...`
- **OpenRouter / Groq**: `GENO_AI_PROVIDER=openai_compatible`, `GENO_AI_BASE_URL=https://openrouter.ai/api/v1`, `GENO_AI_API_KEY=...`

