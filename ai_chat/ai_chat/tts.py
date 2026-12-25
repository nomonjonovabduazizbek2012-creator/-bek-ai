"""Server tomonda ovoz sintezi (ixtiyoriy). Azure Speech REST API, faqat standart kutubxona.

Nima uchun: brauzerning o'z ovozlari o'zbekchada ko'pincha yo'q yoki sifatsiz. Azure'da tabiiy
o'zbek erkak ovozi bor (uz-UZ-SardorNeural). Ovoz "bolaroq" eshitilishi uchun pitch (+%) oshiriladi.
"""
import hashlib
import re
import urllib.error
import urllib.request
from xml.sax.saxutils import escape

TIMEOUT = 30
MAX_CHARS = 1500
VOICE_RE = re.compile(r"^[A-Za-z]{2,3}-[A-Za-z]{2,4}-[A-Za-z0-9]+$")
PCT_RE = re.compile(r"^[+-]?\d{1,3}%$")
REGION_RE = re.compile(r"^[a-z0-9-]{3,30}$")
LANG_CODE = {"uz": "uz-UZ", "en": "en-US", "ru": "ru-RU"}
DEFAULT_VOICES = {"uz": "uz-UZ-SardorNeural", "en": "en-US-GuyNeural", "ru": "ru-RU-DmitryNeural"}


class TTSError(Exception):
    pass


_CODEY = re.compile(r"[(){}\[\]<>=@#$;\\^~]|::")
_PUNCT = "\"'«»“”„.,:;!?-–—•"


def clean_for_speech(text):
    """Ovozda faqat odam gapiradigan matn qoladi: kod, belgi, havola, strelka va h.k. olib tashlanadi."""
    s = str(text or "")
    s = s.split("\U0001F517", 1)[0]  # 🔗 dan keyingi havolalar o'qilmaydi
    s = re.sub(r"```[\s\S]*?```", " ", s)
    s = re.sub(r"\[([^\]\n]*)\]\([^)\s]*\)", r"\1", s)
    s = re.sub(r"`([^`]*)`", lambda m: " " if re.search(r"[(){}\[\]<>=;/\\.:$#@|]", m.group(1)) else m.group(1), s)
    s = re.sub("[\U0001F300-\U0001FAFF☀-➿️]", "", s)
    s = re.sub(r"https?://\S+", " ", s)
    s = re.sub(r"<[^>\n]*>", " ", s)
    s = re.sub(r"\{[^}\n]*\}", " ", s)
    s = s.replace("**", "")
    s = re.sub(r"(?m)^\s*[-•]\s+", "", s)
    s = re.sub(r"\bF(\d+)\.", r"Frontend \1.", s)
    s = s.replace("C++", "C plyus plyus").replace("C#", "C diyez").replace("F#", "F diyez")
    s = re.sub(r"([^.!?…:\s])[ \t]*\n+", r"\1. ", s)
    s = s.replace("_", " ").replace("*", " ").replace("|", " ")
    out = []
    for tok in s.split():
        core = tok.strip(_PUNCT + "()")
        if _CODEY.search(core):
            continue
        out.append(tok)
    s = " ".join(out)
    for a, b in (("→", ", keyin "), ("←", " "), ("&", " va "), ("%", " foiz"), ("—", ", "), ("–", ", "), ("+", " plyus "), ("/", " ")):
        s = s.replace(a, b)
    s = re.sub(r"(?<=[^\W\d_])\.(?=[^\W\d_])", " ", s)  # settings.py -> settings py
    s = re.sub(r"\(\s*\)", " ", s)
    s = re.sub(r"\s+([,.!?;:])", r"\1", s)
    s = re.sub(r"[,.]{2,}", ".", s)
    return re.sub(r"\s+", " ", s).strip()


def parse_sheva(text):
    """'qanday = qanaqa' ko'rinishidagi satrlarni [(eski, yangi), ...] ga aylantiradi."""
    pairs = []
    for line in str(text or "").splitlines():
        if "=" not in line:
            continue
        a, b = line.split("=", 1)
        a, b = a.strip(), b.strip()
        if a and len(a) <= 60 and len(b) <= 60:
            pairs.append([a, b])
        if len(pairs) >= 200:
            break
    return pairs


def apply_sheva(text, pairs):
    out = text
    for a, b in pairs:
        out = re.sub(r"(?<![\w'’ʻʼ])" + re.escape(a) + r"(?![\w])", lambda m, b=b: b, out, flags=re.IGNORECASE)
    return out


def _pct(value, default):
    value = str(value or "").strip()
    return value if PCT_RE.match(value) else default


def settings_view(cfg, lang):
    voice = cfg.get("tts_voice_" + lang) or DEFAULT_VOICES.get(lang, DEFAULT_VOICES["uz"])
    if not VOICE_RE.match(voice):
        voice = DEFAULT_VOICES.get(lang, DEFAULT_VOICES["uz"])
    return voice, _pct(cfg.get("tts_pitch"), "+18%"), _pct(cfg.get("tts_rate"), "+0%")


def cache_name(cfg, lang, text):
    voice, pitch, rate = settings_view(cfg, lang)
    key = "|".join([voice, pitch, rate, text]).encode("utf-8")
    return hashlib.sha256(key).hexdigest() + ".mp3"


def synthesize(cfg, text, lang):
    """Matnni MP3 ovozga aylantiradi (bytes). Xato bo'lsa TTSError."""
    if cfg.get("tts_provider") != "azure":
        raise TTSError("Server ovozi yoqilmagan")
    key = (cfg.get("tts_key") or "").strip()
    if not key:
        raise TTSError("Ovoz xizmati kaliti kiritilmagan")
    base = (cfg.get("tts_base_url") or "").strip().rstrip("/")
    if not base:
        region = (cfg.get("tts_region") or "").strip().lower()
        if not REGION_RE.match(region):
            raise TTSError("Hudud (region) noto'g'ri, masalan: westeurope")
        base = "https://%s.tts.speech.microsoft.com" % region
    text = clean_for_speech(text)[:MAX_CHARS]
    if not text:
        raise TTSError("Matn bo'sh")
    voice, pitch, rate = settings_view(cfg, lang)
    xml_lang = LANG_CODE.get(lang, "uz-UZ")
    ssml = (
        '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="%s">'
        '<voice name="%s"><prosody pitch="%s" rate="%s">%s</prosody></voice></speak>'
        % (xml_lang, voice, pitch, rate, escape(text))
    )
    req = urllib.request.Request(
        base + "/cognitiveservices/v1",
        data=ssml.encode("utf-8"),
        method="POST",
        headers={
            "Ocp-Apim-Subscription-Key": key,
            "Content-Type": "application/ssml+xml",
            "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3",
            "User-Agent": "AIChat",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT) as resp:
            data = resp.read()
    except urllib.error.HTTPError as e:
        raise TTSError("HTTP %s" % e.code)
    except (urllib.error.URLError, OSError) as e:
        raise TTSError("Ulanish xatosi: %s" % (getattr(e, "reason", e),))
    if not data:
        raise TTSError("Bo'sh ovoz keldi")
    return data
