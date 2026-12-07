"""
Provider-Agnostic Streaming AI Adapter for Geno
Default: Google Gemini API (gemini-2.5-flash)
Swappable via environment variables:
  GENO_AI_PROVIDER = gemini | openai | openai_compatible
  GENO_AI_MODEL    = gemini-2.5-flash | gemini-2.0-flash | gpt-4o-mini | ...
  GEMINI_API_KEY / OPENAI_API_KEY / GENO_AI_API_KEY / GENO_AI_BASE_URL
"""

import json
import os
import ssl
import urllib.error
import urllib.request


class AIProviderError(Exception):
    def __init__(self, message, status_code=502, code="provider_error"):
        super().__init__(message)
        self.status_code = status_code
        self.code = code


def get_provider_config():
    provider = (os.environ.get("GENO_AI_PROVIDER") or "gemini").strip().lower()
    if provider == "gemini":
        api_key = (os.environ.get("GEMINI_API_KEY") or os.environ.get("GENO_AI_API_KEY") or "").strip()
        model = (os.environ.get("GENO_AI_MODEL") or "gemini-2.5-flash").strip()
        base_url = (os.environ.get("GENO_AI_BASE_URL") or "https://generativelanguage.googleapis.com/v1beta").strip().rstrip("/")
    elif provider == "openai":
        api_key = (os.environ.get("OPENAI_API_KEY") or os.environ.get("GENO_AI_API_KEY") or "").strip()
        model = (os.environ.get("GENO_AI_MODEL") or "gpt-4o-mini").strip()
        base_url = (os.environ.get("GENO_AI_BASE_URL") or "https://api.openai.com/v1").strip().rstrip("/")
    else:
        api_key = (os.environ.get("GENO_AI_API_KEY") or os.environ.get("OPENAI_API_KEY") or "").strip()
        model = (os.environ.get("GENO_AI_MODEL") or "gpt-4o-mini").strip()
        base_url = (os.environ.get("GENO_AI_BASE_URL") or "https://openrouter.ai/api/v1").strip().rstrip("/")

    return {
        "provider": provider,
        "model": model,
        "api_key": api_key,
        "base_url": base_url,
        "configured": bool(api_key)
    }


def _stream_gemini(cfg, system_prompt, rag_context, history, user_message, timeout=45):
    """Yield text deltas in real time from Google Gemini streamGenerateContent SSE endpoint."""
    url = f"{cfg['base_url']}/models/{cfg['model']}:streamGenerateContent?alt=sse&key={cfg['api_key']}"

    contents = []
    for msg in (history or [])[-16:]:
        role = "model" if msg.get("role") == "assistant" else "user"
        text = (msg.get("content") or "").strip()
        if not text:
            continue
        # Merge consecutive same-role messages to keep Gemini turn alternation valid
        if contents and contents[-1]["role"] == role:
            contents[-1]["parts"][0]["text"] += "\n\n" + text[:2500]
        else:
            contents.append({"role": role, "parts": [{"text": text[:3500]}]})

    enriched_user = f"{rag_context}\n\n[USER QUESTION]\n{user_message}"
    if contents and contents[-1]["role"] == "user":
        contents[-1]["parts"][0]["text"] += "\n\n" + enriched_user
    else:
        contents.append({"role": "user", "parts": [{"text": enriched_user}]})

    payload = {
        "systemInstruction": {"parts": [{"text": system_prompt}]},
        "contents": contents,
        "generationConfig": {
            "temperature": float(os.environ.get("GENO_TEMPERATURE", "0.3")),
            "maxOutputTokens": int(os.environ.get("GENO_MAX_TOKENS", "1600")),
            "topP": 0.9
        }
    }

    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json", "Accept": "text/event-stream"},
        method="POST"
    )
    ctx = ssl.create_default_context()
    try:
        with urllib.request.urlopen(req, timeout=timeout, context=ctx) as resp:
            for raw_line in resp:
                line = raw_line.decode("utf-8", errors="ignore").strip()
                if not line or not line.startswith("data:"):
                    continue
                data_str = line[5:].strip()
                if data_str == "[DONE]":
                    break
                try:
                    evt = json.loads(data_str)
                except json.JSONDecodeError:
                    continue
                candidates = evt.get("candidates") or []
                if not candidates:
                    continue
                parts = candidates[0].get("content", {}).get("parts") or []
                for part in parts:
                    txt = part.get("text")
                    if txt:
                        yield txt
    except urllib.error.HTTPError as err:
        detail = ""
        try:
            detail = err.read().decode("utf-8", errors="ignore")[:300]
        except Exception:
            pass
        if err.code in (401, 403):
            raise AIProviderError("AI provider authentication failed. Please check GEMINI_API_KEY in backend/.env.", 401, "auth_error")
        if err.code == 429:
            raise AIProviderError("AI provider rate limit reached. Please wait a moment and try again.", 429, "upstream_rate_limit")
        raise AIProviderError(f"Gemini API error (HTTP {err.code}): {detail}", 502, "upstream_error")
    except TimeoutError:
        raise AIProviderError("AI request timed out. Please try again.", 504, "timeout")
    except Exception as err:
        raise AIProviderError(f"Failed to connect to Gemini API: {err}", 502, "network_error")


def _stream_openai_compatible(cfg, system_prompt, rag_context, history, user_message, timeout=45):
    """Yield text deltas in real time from OpenAI / OpenRouter / Groq chat completions SSE endpoint."""
    url = f"{cfg['base_url']}/chat/completions"

    messages = [{"role": "system", "content": system_prompt}]
    for msg in (history or [])[-16:]:
        role = "assistant" if msg.get("role") == "assistant" else "user"
        text = (msg.get("content") or "").strip()
        if text:
            messages.append({"role": role, "content": text[:3500]})
    messages.append({"role": "user", "content": f"{rag_context}\n\n[USER QUESTION]\n{user_message}"})

    payload = {
        "model": cfg["model"],
        "messages": messages,
        "temperature": float(os.environ.get("GENO_TEMPERATURE", "0.3")),
        "max_tokens": int(os.environ.get("GENO_MAX_TOKENS", "1600")),
        "stream": True
    }
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {cfg['api_key']}",
        "Accept": "text/event-stream"
    }
    if "openrouter.ai" in cfg["base_url"]:
        headers["HTTP-Referer"] = "https://wooharam-jason.github.io/GenePharm/"
        headers["X-Title"] = "GenePharm Geno AI Assistant"

    req = urllib.request.Request(url, data=json.dumps(payload).encode("utf-8"), headers=headers, method="POST")
    ctx = ssl.create_default_context()
    try:
        with urllib.request.urlopen(req, timeout=timeout, context=ctx) as resp:
            for raw_line in resp:
                line = raw_line.decode("utf-8", errors="ignore").strip()
                if not line or not line.startswith("data:"):
                    continue
                data_str = line[5:].strip()
                if data_str == "[DONE]":
                    break
                try:
                    evt = json.loads(data_str)
                except json.JSONDecodeError:
                    continue
                choices = evt.get("choices") or []
                if not choices:
                    continue
                delta = choices[0].get("delta", {}).get("content")
                if delta:
                    yield delta
    except urllib.error.HTTPError as err:
        detail = ""
        try:
            detail = err.read().decode("utf-8", errors="ignore")[:300]
        except Exception:
            pass
        if err.code in (401, 403):
            raise AIProviderError("AI provider authentication failed. Please check your API key in backend/.env.", 401, "auth_error")
        if err.code == 429:
            raise AIProviderError("AI provider rate limit reached. Please wait a moment and try again.", 429, "upstream_rate_limit")
        raise AIProviderError(f"AI API error (HTTP {err.code}): {detail}", 502, "upstream_error")
    except TimeoutError:
        raise AIProviderError("AI request timed out. Please try again.", 504, "timeout")
    except Exception as err:
        raise AIProviderError(f"Failed to connect to AI provider: {err}", 502, "network_error")


def stream_chat_completion(system_prompt, rag_context, history, user_message, timeout=45):
    cfg = get_provider_config()
    if not cfg["configured"]:
        raise AIProviderError("No AI API key configured on backend.", 503, "not_configured")
    if cfg["provider"] == "gemini":
        yield from _stream_gemini(cfg, system_prompt, rag_context, history, user_message, timeout=timeout)
    else:
        yield from _stream_openai_compatible(cfg, system_prompt, rag_context, history, user_message, timeout=timeout)

