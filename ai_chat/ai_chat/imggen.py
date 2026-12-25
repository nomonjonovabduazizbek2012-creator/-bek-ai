"""Matndan rasm yaratish (ixtiyoriy). Faqat standart kutubxona.

Provayderlar:
  pollinations - bepul, kalitsiz (image.pollinations.ai). Uchinchi tomon xizmati: so'rov matni shu saytga yuboriladi.
  openai       - OpenAI-ga mos /images/generations (gpt-image-1, dall-e-3). Kalit serverda saqlanadi.
"""
import base64
import json
import random
import re
import urllib.error
import urllib.parse
import urllib.request

TIMEOUT = 120
MAX_BYTES = 8 * 1024 * 1024
POLLINATIONS = "https://image.pollinations.ai"
OPENAI = "https://api.openai.com/v1"
PROVIDERS = ("", "pollinations", "openai")


class ImageError(Exception):
    pass


# ---- niyatni aniqlash: "mushuk rasmini yarat", "draw a cat", "нарисуй кота"
_TAIL = r"(?:\s*(?:ber|bering|iltimos|plz|pls|please))*"
_UZ_VERB = r"(?:yarat\w*|chiz\w*|yasa\w*|generatsiya\w*)"
_PATTERNS = [
    re.compile(r"^(?:menga\s+)?(?:rasm|surat|tasvir|kartinka)(?:ini|ni|i)?\s+" + _UZ_VERB + _TAIL + r"[\s:,\-–—]*(?P<p>.*)$", re.I | re.S),
    re.compile(r"^(?:menga\s+)?(?P<p>.+?)\s+(?:ning\s+)?(?:rasm|surat|tasvir|kartinka)(?:ini|ni|i)?\s+" + _UZ_VERB + _TAIL + r"\s*$", re.I | re.S),
    re.compile(r"^(?:please\s+)?(?:draw|paint|sketch)(?:\s+me)?\s+(?P<p>.+)$", re.I | re.S),
    re.compile(r"^(?:please\s+)?(?:generate|create|make)(?:\s+me)?\s+(?:an?\s+|the\s+)?(?:image|picture|photo|drawing|illustration|artwork)\s*(?:of|with|:)?\s*(?P<p>.*)$", re.I | re.S),
    re.compile(r"^(?:пожалуйста[,\s]+)?(?:нарисуй|сгенерируй|создай|сделай)(?:\s+мне)?\s+(?:картинку|изображение|рисунок|фото|картину)?\s*(?:с|про|о|:)?\s*(?P<p>.*)$", re.I | re.S),
]
_LEAD = re.compile(r"^[^\w]+", re.U)


def detect(text):
    """Rasm so'ralgan bo'lsa (True, tavsif) qaytaradi; tavsif bo'sh bo'lishi mumkin. Aks holda None."""
    t = _LEAD.sub("", str(text or "").strip())[:600]
    if not t:
        return None
    for rx in _PATTERNS:
        m = rx.match(t)
        if m:
            p = re.sub(r"\s+", " ", m.group("p") or "").strip(" :,-–—.")
            if m.re is _PATTERNS[1]:
                p = re.sub(r"(?<=\w{3})ning$", "", p, flags=re.I)
                if len(p) < 2:
                    continue
            return (True, p[:400])
    return None


def _key(cfg):
    k = (cfg.get("img_key") or "").strip()
    if not k and cfg.get("provider") == "openai":
        k = (cfg.get("api_key") or "").strip()
    return k


def ready(cfg):
    p = cfg.get("img_provider")
    if p == "pollinations":
        return True
    if p == "openai":
        return bool(_key(cfg))
    return False


def _kind(raw):
    if raw[:3] == b"\xff\xd8\xff":
        return "jpg"
    if raw[:8] == b"\x89PNG\r\n\x1a\n":
        return "png"
    if raw[:4] == b"RIFF" and raw[8:12] == b"WEBP":
        return "webp"
    return None


def _http(req):
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT) as resp:
            return resp.read(MAX_BYTES + 1)
    except urllib.error.HTTPError as e:
        detail = ""
        try:
            detail = json.loads(e.read().decode("utf-8", "replace")).get("error", {}).get("message", "")
        except Exception:
            pass
        raise ImageError("HTTP %s %s" % (e.code, detail[:160]))
    except (urllib.error.URLError, OSError) as e:
        raise ImageError("Ulanish xatosi: %s" % (getattr(e, "reason", e),))


def generate(cfg, prompt):
    """(bytes, ext) qaytaradi. Xato bo'lsa ImageError."""
    prompt = re.sub(r"\s+", " ", str(prompt or "")).strip()[:600]
    if not prompt:
        raise ImageError("Tavsif bo'sh")
    p = cfg.get("img_provider")
    base = (cfg.get("img_base_url") or "").strip().rstrip("/")
    if p == "pollinations":
        url = "%s/prompt/%s?width=768&height=768&nologo=true&model=flux&seed=%d" % (
            base or POLLINATIONS, urllib.parse.quote(prompt, safe=""), random.randint(1, 10 ** 6))
        raw = _http(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 AIChat"}))
    elif p == "openai":
        key = _key(cfg)
        if not key:
            raise ImageError("Rasm yaratish kaliti kiritilmagan")
        model = (cfg.get("img_model") or "gpt-image-1").strip()
        payload = {"model": model, "prompt": prompt, "n": 1, "size": "1024x1024"}
        if model.startswith("dall-e"):
            payload["response_format"] = "b64_json"
        req = urllib.request.Request(
            (base or OPENAI) + "/images/generations", data=json.dumps(payload).encode("utf-8"), method="POST",
            headers={"Authorization": "Bearer " + key, "Content-Type": "application/json", "User-Agent": "AIChat"})
        try:
            data = json.loads(_http(req).decode("utf-8", "replace"))
            item = data["data"][0]
        except (ValueError, KeyError, IndexError, TypeError):
            raise ImageError("Kutilmagan javob")
        if item.get("b64_json"):
            try:
                raw = base64.b64decode(item["b64_json"])
            except Exception:
                raise ImageError("Rasm buzilgan")
        elif str(item.get("url", "")).startswith("https://"):
            raw = _http(urllib.request.Request(item["url"], headers={"User-Agent": "AIChat"}))
        else:
            raise ImageError("Rasm kelmadi")
    else:
        raise ImageError("Rasm yaratish yoqilmagan")
    if not raw or len(raw) > MAX_BYTES:
        raise ImageError("Rasm bo'sh yoki juda katta")
    ext = _kind(raw)
    if not ext:
        raise ImageError("Xizmat rasm qaytarmadi")
    return raw, ext
