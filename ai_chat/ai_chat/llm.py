"""Tashqi AI modellarga ulanish. Faqat standart kutubxona ishlatiladi.

Qo'llab-quvvatlanadi:
  - "openai"    : OpenAI va unga mos (OpenAI-compatible) xizmatlar (base_url o'zgartiriladi)
  - "anthropic" : Anthropic Messages API
"""
import base64
import json
import urllib.error
import urllib.request

DEFAULT_BASES = {
    "openai": "https://api.openai.com/v1",
    "anthropic": "https://api.anthropic.com/v1",
}
TIMEOUT = 60


class LLMError(Exception):
    pass


def _post(url, headers, payload):
    req = urllib.request.Request(url, data=json.dumps(payload).encode("utf-8"), headers=headers, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        try:
            detail = e.read().decode("utf-8", "replace")[:300]
        except Exception:
            detail = ""
        raise LLMError("HTTP %s: %s" % (e.code, detail))
    except urllib.error.URLError as e:
        raise LLMError("Tarmoq xatosi: %s" % (e.reason,))
    except OSError as e:
        raise LLMError("Ulanish xatosi: %s" % (e,))
    except ValueError:
        raise LLMError("Javob formati noto'g'ri")


def _b64(data):
    return base64.b64encode(data).decode("ascii")


def ask(cfg, system, history, images=None):
    """history: [{"role": "user"|"assistant", "content": str}, ...] (oxirgisi foydalanuvchiniki).
    images: [(mime, bytes), ...] — oxirgi foydalanuvchi xabariga biriktiriladi.
    Javob matnini qaytaradi yoki LLMError ko'taradi."""
    provider = cfg.get("provider")
    key = (cfg.get("api_key") or "").strip()
    model = (cfg.get("model") or "").strip()
    if provider not in DEFAULT_BASES:
        raise LLMError("AI provayder tanlanmagan")
    if not key:
        raise LLMError("API kalit kiritilmagan")
    if not model:
        raise LLMError("Model nomi kiritilmagan")
    if not history:
        raise LLMError("Xabar yo'q")
    base = (cfg.get("base_url") or DEFAULT_BASES[provider]).strip().rstrip("/")
    if provider == "anthropic":
        return _anthropic(base, key, model, system, history, images or [])
    return _openai(base, key, model, system, history, images or [])


def _openai(base, key, model, system, history, images):
    msgs = [{"role": "system", "content": system}]
    msgs += [{"role": m["role"], "content": m["content"]} for m in history]
    if images and msgs[-1]["role"] == "user":
        parts = [{"type": "text", "text": msgs[-1]["content"] or "Describe this image."}]
        for mime, data in images:
            parts.append({"type": "image_url", "image_url": {"url": "data:%s;base64,%s" % (mime, _b64(data))}})
        msgs[-1]["content"] = parts
    data = _post(
        base + "/chat/completions",
        {"Content-Type": "application/json", "Authorization": "Bearer " + key},
        {"model": model, "messages": msgs},
    )
    try:
        content = data["choices"][0]["message"]["content"]
    except (KeyError, IndexError, TypeError):
        raise LLMError("Kutilmagan javob: " + json.dumps(data, ensure_ascii=False)[:200])
    if isinstance(content, list):
        content = "".join(p.get("text", "") for p in content if isinstance(p, dict))
    if not content or not content.strip():
        raise LLMError("Bo'sh javob keldi")
    return content.strip()


def _anthropic(base, key, model, system, history, images):
    msgs = []
    for m in history:
        if msgs and msgs[-1]["role"] == m["role"]:
            msgs[-1]["content"] += "\n\n" + m["content"]
        else:
            msgs.append({"role": m["role"], "content": m["content"]})
    while msgs and msgs[0]["role"] != "user":
        msgs.pop(0)
    if not msgs or msgs[-1]["role"] != "user":
        raise LLMError("Xabarlar tartibi noto'g'ri")
    if images:
        parts = [{"type": "image", "source": {"type": "base64", "media_type": mime, "data": _b64(data)}}
                 for mime, data in images]
        parts.append({"type": "text", "text": msgs[-1]["content"] or "Describe this image."})
        msgs[-1]["content"] = parts
    data = _post(
        base + "/messages",
        {"Content-Type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01"},
        {"model": model, "max_tokens": 1500, "system": system, "messages": msgs},
    )
    try:
        text = "".join(b.get("text", "") for b in data["content"] if b.get("type") == "text")
    except (KeyError, TypeError, AttributeError):
        raise LLMError("Kutilmagan javob: " + json.dumps(data, ensure_ascii=False)[:200])
    if not text.strip():
        raise LLMError("Bo'sh javob keldi")
    return text.strip()
