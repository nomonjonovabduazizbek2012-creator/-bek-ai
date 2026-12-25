#!/usr/bin/env python3
"""AI Agent: kompyuteringizni ovoz orqali boshqarish uchun kichik dastur (faqat standart kutubxona).

Nima qiladi: AI saytidan kelgan buyruqlarni bajaradi (sayt/dastur ochish, yozish, tugma bosish, sichqoncha).
Xavfsizlik:
  * faqat 127.0.0.1 da tinglaydi (tarmoqdan ko'rinmaydi);
  * faqat ruxsat berilgan sayt manzilidan (Origin) so'rov qabul qiladi;
  * ulanish uchun saytda OK bosilishi kerak, so'ng maxfiy token beriladi; tokensiz buyruq bajarilmaydi;
  * shell ishlatilmaydi, faqat tayyor amallar: open_url, open_app, type, key, click, move, scroll, volume.
To'xtatish: oynani yoping yoki Ctrl+C.
"""
import argparse
import ctypes
import json
import os
import platform
import secrets
import shutil
import subprocess
import sys
import threading
import struct
import time
import webbrowser
import zlib
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

VERSION = "1.0"
OS = platform.system()          # Windows / Darwin / Linux
HERE = Path(__file__).resolve().parent
STATE_DIR = Path.home() / ".ai_agent"
TOKEN_FILE = STATE_DIR / "tokens.json"
LOCK = threading.Lock()
DRY = False

APPS = {
    "Windows": {"notepad": "notepad", "calculator": "calc", "paint": "mspaint", "explorer": "explorer", "chrome": "chrome",
                "edge": "msedge", "word": "winword", "excel": "excel", "powerpoint": "powerpnt", "settings": "ms-settings:",
                "firefox": "firefox", "telegram": "tg://", "spotify": "spotify:", "vscode": "code",
                "whatsapp": "whatsapp:", "steam": "steam://open/main", "discord": "discord://"},
    "Darwin": {"notepad": "TextEdit", "calculator": "Calculator", "paint": "Preview", "explorer": "Finder", "chrome": "Google Chrome",
               "edge": "Microsoft Edge", "word": "Microsoft Word", "excel": "Microsoft Excel", "powerpoint": "Microsoft PowerPoint",
               "settings": "System Settings", "firefox": "Firefox", "safari": "Safari", "telegram": "Telegram", "spotify": "Spotify",
               "vscode": "Visual Studio Code", "whatsapp": "WhatsApp", "steam": "Steam", "discord": "Discord"},
    "Linux": {"notepad": "gedit", "calculator": "gnome-calculator", "explorer": "xdg-open", "chrome": "google-chrome",
              "firefox": "firefox", "telegram": "telegram-desktop", "spotify": "spotify", "vscode": "code", "discord": "discord"},
}

# ------------------------------------------------------------------ tokenlar
def load_tokens():
    try:
        return json.loads(TOKEN_FILE.read_text("utf-8"))
    except (OSError, ValueError):
        return {}


def save_tokens(t):
    try:
        STATE_DIR.mkdir(parents=True, exist_ok=True)
        TOKEN_FILE.write_text(json.dumps(t), "utf-8")
        try:
            os.chmod(TOKEN_FILE, 0o600)
        except OSError:
            pass
    except OSError as e:
        print("Token saqlanmadi:", e)


TOKENS = load_tokens()

# ------------------------------------------------------------------ tugmalar nomi
KEYS = {"enter": 0x0D, "tab": 0x09, "esc": 0x1B, "escape": 0x1B, "space": 0x20, "backspace": 0x08, "delete": 0x2E,
        "up": 0x26, "down": 0x28, "left": 0x25, "right": 0x27, "home": 0x24, "end": 0x23, "pageup": 0x21, "pagedown": 0x22,
        "ctrl": 0x11, "alt": 0x12, "shift": 0x10, "win": 0x5B, "cmd": 0x5B,
        "printscreen": 0x2C, "prtsc": 0x2C, "volume_up": 0xAF, "volume_down": 0xAE, "mute": 0xAD, "play": 0xB3}
for _i in range(1, 13):
    KEYS["f%d" % _i] = 0x6F + _i
EXTENDED = {0x26, 0x28, 0x25, 0x27, 0x24, 0x23, 0x21, 0x22, 0x2E, 0x5B}
MAC_CODES = {"enter": 36, "tab": 48, "esc": 53, "escape": 53, "space": 49, "backspace": 51, "delete": 117, "left": 123, "right": 124,
             "down": 125, "up": 126, "pageup": 116, "pagedown": 121, "home": 115, "end": 119, "f5": 96}
MAC_MODS = {"ctrl": "control down", "alt": "option down", "shift": "shift down", "win": "command down", "cmd": "command down"}


def parse_combo(combo):
    parts = [p.strip().lower() for p in str(combo).split("+") if p.strip()]
    if not parts or len(parts) > 4:
        raise ValueError("bad_key")
    for p in parts:
        if p not in KEYS and not (len(p) == 1 and p.isalnum()):
            raise ValueError("bad_key")
    return parts


# ------------------------------------------------------------------ Windows
if OS == "Windows":
    from ctypes import wintypes
    user32 = ctypes.windll.user32
    try:
        ctypes.windll.shcore.SetProcessDpiAwareness(2)
    except Exception:
        pass

    class MOUSEINPUT(ctypes.Structure):
        _fields_ = [("dx", wintypes.LONG), ("dy", wintypes.LONG), ("mouseData", wintypes.DWORD),
                    ("dwFlags", wintypes.DWORD), ("time", wintypes.DWORD), ("dwExtraInfo", ctypes.c_size_t)]

    class KEYBDINPUT(ctypes.Structure):
        _fields_ = [("wVk", wintypes.WORD), ("wScan", wintypes.WORD), ("dwFlags", wintypes.DWORD),
                    ("time", wintypes.DWORD), ("dwExtraInfo", ctypes.c_size_t)]

    class _U(ctypes.Union):
        _fields_ = [("mi", MOUSEINPUT), ("ki", KEYBDINPUT)]

    class INPUT(ctypes.Structure):
        _anonymous_ = ("u",)
        _fields_ = [("type", wintypes.DWORD), ("u", _U)]

    def _send(inp):
        user32.SendInput(1, ctypes.byref(inp), ctypes.sizeof(INPUT))

    def _key(vk, up=False, unicode_unit=None):
        flags = 0
        if up:
            flags |= 2
        if unicode_unit is not None:
            flags |= 4
        elif vk in EXTENDED:
            flags |= 1
        _send(INPUT(type=1, ki=KEYBDINPUT(0 if unicode_unit is not None else vk, unicode_unit or 0, flags, 0, 0)))

    def _mouse(flags, data=0):
        _send(INPUT(type=0, mi=MOUSEINPUT(0, 0, data & 0xFFFFFFFF, flags, 0, 0)))

    def win_type(text):
        raw = text.encode("utf-16-le")
        for i in range(0, len(raw), 2):
            unit = raw[i] | (raw[i + 1] << 8)
            _key(0, False, unit)
            _key(0, True, unit)
            time.sleep(0.004)

    def win_key(parts):
        vks = [KEYS[p] if p in KEYS else ord(p.upper()) for p in parts]
        for v in vks:
            _key(v)
        for v in reversed(vks):
            _key(v, True)

    def win_cursor():
        pt = wintypes.POINT()
        user32.GetCursorPos(ctypes.byref(pt))
        return pt.x, pt.y

    def win_screen():
        return user32.GetSystemMetrics(0), user32.GetSystemMetrics(1)

    def win_click(x, y, button, double):
        if x is not None:
            user32.SetCursorPos(int(x), int(y))
        down, up = (2, 4) if button == "left" else (8, 16)
        for _ in range(2 if double else 1):
            _mouse(down)
            _mouse(up)
            time.sleep(0.05)

    def win_focus_browser():
        """Brauzer oynasini (kichraytirilgan bo'lsa ham) oldinga chiqaradi."""
        u = ctypes.windll.user32
        u.SetForegroundWindow.argtypes = [ctypes.c_void_p]
        u.ShowWindow.argtypes = [ctypes.c_void_p, ctypes.c_int]
        u.IsIconic.argtypes = [ctypes.c_void_p]
        u.IsWindowVisible.argtypes = [ctypes.c_void_p]
        u.GetWindowTextLengthW.argtypes = [ctypes.c_void_p]
        u.GetWindowTextW.argtypes = [ctypes.c_void_p, ctypes.c_wchar_p, ctypes.c_int]
        names = ("google chrome", "microsoft edge", "mozilla firefox", "brave", "opera", "yandex")
        found = []
        proc = ctypes.WINFUNCTYPE(ctypes.c_bool, ctypes.c_void_p, ctypes.c_void_p)

        def cb(h, _):
            if u.IsWindowVisible(h):
                n = u.GetWindowTextLengthW(h)
                if n:
                    buf = ctypes.create_unicode_buffer(n + 1)
                    u.GetWindowTextW(h, buf, n + 1)
                    t = buf.value.lower()
                    if any(t.endswith(x) for x in names):
                        found.append(h)
            return True

        u.EnumWindows(proc(cb), 0)
        if not found:
            return False
        h = found[0]
        if u.IsIconic(h):
            u.ShowWindow(h, 9)  # SW_RESTORE
        u.keybd_event(0x12, 0, 0, 0)  # Alt: Windows oldinga chiqarishga ruxsat beradi
        u.keybd_event(0x12, 0, 2, 0)
        u.SetForegroundWindow(h)
        return True

    def win_focus_later(delay=1.0):
        def run():
            try:
                win_focus_browser()
            except Exception as e:  # noqa: BLE001
                print("  focus xatosi:", e)
        threading.Timer(delay, run).start()

    def win_open_app(cmd):
        try:
            os.startfile(cmd)  # noqa: S606 (cmd faqat tayyor ro'yxatdan)
        except OSError:
            exe = shutil.which(cmd)
            if not exe:
                raise ValueError("app_not_found")
            subprocess.Popen([exe])

# ------------------------------------------------------------------ macOS / Linux yordamchilari
def osa(*lines, args=()):
    cmd = ["osascript"]
    for ln in lines:
        cmd += ["-e", ln]
    subprocess.run(cmd + list(args), check=True, timeout=10)


def mac_screen():
    out = subprocess.run(["osascript", "-e", 'tell application "Finder" to get bounds of window of desktop'],
                         capture_output=True, text=True, timeout=10).stdout
    n = [int(v) for v in out.replace(" ", "").split(",") if v.strip().lstrip("-").isdigit()]
    return (n[2], n[3]) if len(n) == 4 else (1440, 900)


def mac_key(parts):
    mods = [MAC_MODS[p] for p in parts[:-1] if p in MAC_MODS]
    last = parts[-1]
    using = (" using {%s}" % ", ".join(mods)) if mods else ""
    if last in MAC_CODES:
        osa('tell application "System Events" to key code %d%s' % (MAC_CODES[last], using))
    else:
        osa('on run argv', 'tell application "System Events" to keystroke (item 1 of argv)%s' % using, 'end run', args=[last])


def xdo(*args):
    exe = shutil.which("xdotool")
    if not exe:
        raise ValueError("need_xdotool")
    subprocess.run([exe] + list(args), check=True, timeout=10)


# ------------------------------------------------------------------ amallar
def png_bytes(w, h, rgb):
    raw = b"".join(b"\x00" + bytes(rgb[y * w * 3:(y + 1) * w * 3]) for y in range(h))
    def chunk(t, d):
        return struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xffffffff)
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw, 3)) + chunk(b"IEND", b"")


def take_screenshot_b64():
    """Ekran rasmini PNG qilib (base64) qaytaradi. Faqat 'screenshot' buyrug'i kelganda ishlaydi."""
    import base64, tempfile
    if OS == "Windows":
        try:
            user32.SetProcessDPIAware()
        except Exception:
            pass
        gdi32 = ctypes.windll.gdi32
        user32.GetDC.restype = ctypes.c_void_p
        gdi32.CreateCompatibleDC.restype = ctypes.c_void_p
        gdi32.CreateCompatibleBitmap.restype = ctypes.c_void_p
        w, h = user32.GetSystemMetrics(0), user32.GetSystemMetrics(1)
        hdc = user32.GetDC(None)
        mdc = gdi32.CreateCompatibleDC(ctypes.c_void_p(hdc))
        bmp = gdi32.CreateCompatibleBitmap(ctypes.c_void_p(hdc), w, h)
        gdi32.SelectObject(ctypes.c_void_p(mdc), ctypes.c_void_p(bmp))
        gdi32.BitBlt(ctypes.c_void_p(mdc), 0, 0, w, h, ctypes.c_void_p(hdc), 0, 0, 0x00CC0020)
        bi = ctypes.create_string_buffer(struct.pack("<IiiHHIIiiII", 40, w, -h, 1, 32, 0, 0, 0, 0, 0, 0) + b"\0" * 4)
        buf = ctypes.create_string_buffer(w * h * 4)
        gdi32.GetDIBits(ctypes.c_void_p(mdc), ctypes.c_void_p(bmp), 0, h, buf, bi, 0)
        gdi32.DeleteObject(ctypes.c_void_p(bmp)); gdi32.DeleteDC(ctypes.c_void_p(mdc)); user32.ReleaseDC(None, ctypes.c_void_p(hdc))
        bgra = buf.raw
        rgb = bytearray(w * h * 3)
        rgb[0::3] = bgra[2::4]; rgb[1::3] = bgra[1::4]; rgb[2::3] = bgra[0::4]
        return base64.b64encode(png_bytes(w, h, rgb)).decode()
    path = os.path.join(tempfile.gettempdir(), "ai_agent_shot.png")
    if OS == "Darwin":
        subprocess.run(["screencapture", "-x", "-t", "png", path], check=True, timeout=10)
    else:
        exe = shutil.which("scrot") or shutil.which("gnome-screenshot")
        if not exe:
            raise ValueError("app_not_found")
        subprocess.run([exe, path] if "scrot" in exe else [exe, "-f", path], check=True, timeout=10)
    try:
        with open(path, "rb") as f:
            return base64.b64encode(f.read()).decode()
    finally:
        try:
            os.remove(path)
        except OSError:
            pass


def window_origin():
    """Old oynaning (foreground) chap-yuqori burchagi."""
    if OS == "Windows":
        rc = wintypes.RECT()
        user32.GetForegroundWindow.restype = ctypes.c_void_p
        user32.GetWindowRect(ctypes.c_void_p(user32.GetForegroundWindow()), ctypes.byref(rc))
        return rc.left, rc.top
    if OS == "Darwin":
        out = subprocess.run(["osascript", "-e", 'tell application "System Events" to get position of front window of (first process whose frontmost is true)'],
                             capture_output=True, text=True, timeout=5).stdout.strip().split(",")
        return int(out[0]), int(out[1])
    raise ValueError("unsupported_os")


def act(body):
    """Bitta buyruqni bajaradi. (ok, xabar) qaytaradi."""
    a = str(body.get("action", ""))
    if DRY:
        print("  [dry-run]", json.dumps(body, ensure_ascii=False)[:200])
        return True, "dry-run"

    if a == "open_url":
        u = urlparse(str(body.get("url", "")))
        if u.scheme not in ("http", "https") or not u.netloc:
            raise ValueError("bad_url")
        webbrowser.open(u.geturl(), new=2)
        if OS == "Windows":
            win_focus_later(0.35)
            win_focus_later(1.3)
        return True, "opened"

    if a == "open_any":  # Start menyu / Spotlight orqali istalgan dastur yoki faylni nomi bilan ochish
        name = str(body.get("name", "")).strip()[:60]
        if not name or "\n" in name or "\r" in name:
            raise ValueError("empty")
        if OS == "Windows":
            win_key(["win"])
            time.sleep(0.6)
            win_type(name)
            time.sleep(0.9)
            win_key(["enter"])
        elif OS == "Darwin":
            mac_key(["cmd", "space"])
            time.sleep(0.5)
            osa('on run argv', 'tell application "System Events" to keystroke (item 1 of argv)', 'end run', args=[name])
            time.sleep(0.6)
            mac_key(["enter"])
        else:
            raise ValueError("unsupported_os")
        return True, "opened"

    if a == "new_doc":  # bo'sh Word / Excel / PowerPoint hujjat yaratish
        app = str(body.get("app", "")).lower()
        win = {"word": ["winword", "/w"], "excel": ["excel", "/e"], "powerpoint": ["powerpnt", "/s"]}
        if app not in win:
            raise ValueError("unknown_app")
        if OS == "Windows":
            subprocess.Popen(["cmd", "/c", "start", ""] + win[app], creationflags=0x08000000)
        elif OS == "Darwin":
            subprocess.run(["open", "-a", APPS["Darwin"][app]], check=True, timeout=10)
        else:
            exe = shutil.which("libreoffice")
            if not exe:
                raise ValueError("app_not_found")
            subprocess.Popen([exe, {"word": "--writer", "excel": "--calc", "powerpoint": "--impress"}[app]])
        return True, "opened"

    if a == "screenshot":      # ovozli buyruq: «ekranni o'qi» / «obunachilarni ko'r»
        return True, take_screenshot_b64()

    if a == "click_win":       # faol oynaning chap-yuqori burchagidan (x, y) piksel narida bosish
        ox, oy = window_origin()
        x, y = ox + int(body.get("x", 0)), oy + int(body.get("y", 0))
        if OS == "Windows":
            win_click(x, y, "left", False)
        else:
            osa('tell application "System Events" to click at {%d, %d}' % (x, y))
        return True, "ok"

    if a == "focus":
        if OS == "Windows":
            return win_focus_browser(), "focused"
        return True, "ok"

    if a == "open_app":
        key = str(body.get("app", "")).lower()
        cmd = APPS.get(OS, {}).get(key)
        if not cmd:
            raise ValueError("unknown_app")
        if OS == "Windows":
            win_open_app(cmd)
        elif OS == "Darwin":
            subprocess.run(["open", "-a", cmd], check=True, timeout=10)
        else:
            exe = shutil.which(cmd)
            if not exe:
                raise ValueError("app_not_found")
            subprocess.Popen([exe])
        return True, "opened"

    if a == "type":
        text = str(body.get("text", ""))[:500]
        if not text:
            raise ValueError("empty")
        if OS == "Windows":
            win_type(text)
        elif OS == "Darwin":
            osa('on run argv', 'tell application "System Events" to keystroke (item 1 of argv)', 'end run', args=[text])
        else:
            xdo("type", "--delay", "20", "--", text)
        return True, "typed"

    if a == "key":
        parts = parse_combo(body.get("combo", ""))
        if OS == "Windows":
            win_key(parts)
        elif OS == "Darwin":
            mac_key(parts)
        else:
            xdo("key", "+".join({"ctrl": "ctrl", "alt": "alt", "shift": "shift", "win": "super", "cmd": "super"}.get(p, p) for p in parts))
        return True, "pressed"

    if a in ("click", "move", "move_rel", "scroll"):
        sw, sh = win_screen() if OS == "Windows" else (mac_screen() if OS == "Darwin" else (1920, 1080))
        if a == "scroll":
            amount = max(-20, min(20, int(body.get("amount", 3))))   # musbat = pastga
            if OS == "Windows":
                _mouse(0x800, -amount * 120)
            elif OS == "Darwin":
                mac_key(["pagedown" if amount > 0 else "pageup"])
            else:
                xdo("click", "5" if amount > 0 else "4")
            return True, "scrolled"
        x, y = body.get("x"), body.get("y")
        if x is not None and y is not None:
            x, y = float(x), float(y)
            if x <= 1.0 and y <= 1.0:
                x, y = x * sw, y * sh
            x, y = int(max(0, min(sw - 1, x))), int(max(0, min(sh - 1, y)))
        else:
            x = y = None
        if a == "move_rel":
            dx, dy = int(body.get("dx", 0)), int(body.get("dy", 0))
            if OS == "Windows":
                cx, cy = win_cursor()
                user32.SetCursorPos(max(0, min(sw - 1, cx + dx)), max(0, min(sh - 1, cy + dy)))
            elif OS == "Linux":
                xdo("mousemove_relative", "--", str(dx), str(dy))
            else:
                raise ValueError("unsupported_on_mac")
            return True, "moved"
        button = "right" if body.get("button") == "right" else "left"
        double = bool(body.get("double"))
        if OS == "Windows":
            if a == "move":
                user32.SetCursorPos(x, y)
            else:
                win_click(x, y, button, double)
        elif OS == "Darwin":
            if x is None:
                raise ValueError("need_xy_on_mac")
            if a == "click":
                osa('tell application "System Events" to click at {%d, %d}' % (x, y))
        else:
            if x is not None:
                xdo("mousemove", str(x), str(y))
            if a == "click":
                xdo("click", "3" if button == "right" else "1")
        return True, "ok"

    if a == "volume":
        d = str(body.get("dir", ""))
        if OS == "Windows":
            vk = {"up": "volume_up", "down": "volume_down", "mute": "mute"}.get(d)
            if not vk:
                raise ValueError("bad_request")
            for _ in range(5 if d != "mute" else 1):
                win_key([vk])
        elif OS == "Darwin":
            script = {"up": "set volume output volume ((output volume of (get volume settings)) + 12)",
                      "down": "set volume output volume ((output volume of (get volume settings)) - 12)",
                      "mute": "set volume output muted true"}.get(d)
            if not script:
                raise ValueError("bad_request")
            osa(script)
        else:
            xdo("key", {"up": "XF86AudioRaiseVolume", "down": "XF86AudioLowerVolume", "mute": "XF86AudioMute"}.get(d, "XF86AudioMute"))
        return True, "ok"

    raise ValueError("bad_request")


# ------------------------------------------------------------------ HTTP
ORIGINS = set()
PORT = 8765
calls = {}


def rate_ok(token):
    now = time.time()
    arr = [t for t in calls.get(token, []) if now - t < 1.0]
    if len(arr) >= 12:
        calls[token] = arr
        return False
    arr.append(now)
    calls[token] = arr
    return True


class Handler(BaseHTTPRequestHandler):
    server_version = "AIAgent/" + VERSION

    def log_message(self, *a):
        pass

    def host_ok(self):
        return (self.headers.get("Host") or "").lower() in ("127.0.0.1:%d" % PORT, "localhost:%d" % PORT)

    def origin(self):
        o = self.headers.get("Origin")
        return o if o in ORIGINS else None

    def reply(self, obj, status=200, origin=None):
        data = json.dumps(obj).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        if origin:
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Vary", "Origin")
        self.end_headers()
        self.wfile.write(data)

    def do_OPTIONS(self):
        o = self.origin()
        if not self.host_ok() or not o:
            self.send_response(403)
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", o)
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, X-Agent-Token")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Access-Control-Max-Age", "600")
        self.send_header("Vary", "Origin")
        self.end_headers()

    def body(self):
        try:
            n = int(self.headers.get("Content-Length") or 0)
            return json.loads(self.rfile.read(min(n, 20000)).decode("utf-8") or "{}")
        except (ValueError, OSError):
            return {}

    def do_GET(self):
        if not self.host_ok():
            return self.reply({"error": "forbidden"}, 403)
        if self.path.split("?")[0] == "/ping":
            o = self.origin()
            tok = self.headers.get("X-Agent-Token", "")
            paired = bool(o and tok in TOKENS and TOKENS[tok].get("origin") == o)
            return self.reply({"ok": True, "name": "ai-agent", "version": VERSION, "os": OS, "paired": paired,
                               "allowed": bool(o), "dry": DRY, "host": platform.node()[:40]}, 200, o)
        self.reply({"error": "not_found"}, 404)

    def do_POST(self):
        o = self.origin()
        if not self.host_ok() or not o:
            return self.reply({"error": "forbidden"}, 403)
        path = self.path.split("?")[0]
        data = self.body()
        if path == "/pair":
            if data.get("confirm") is not True:
                return self.reply({"error": "need_confirm"}, 400, o)
            tok = secrets.token_urlsafe(24)
            TOKENS[tok] = {"origin": o, "created": time.time()}
            save_tokens(TOKENS)
            print("[+] Ulandi:", o)
            return self.reply({"ok": True, "token": tok, "os": OS}, 200, o)
        tok = self.headers.get("X-Agent-Token", "")
        if tok not in TOKENS or TOKENS[tok].get("origin") != o:
            return self.reply({"error": "unauthorized"}, 401, o)
        if path == "/unpair":
            TOKENS.pop(tok, None)
            save_tokens(TOKENS)
            print("[-] Uzildi:", o)
            return self.reply({"ok": True}, 200, o)
        if path == "/do":
            if not rate_ok(tok):
                return self.reply({"error": "rate_limited"}, 429, o)
            try:
                with LOCK:
                    ok, msg = act(data)
                print("  >", data.get("action"), (data.get("url") or data.get("app") or data.get("combo") or data.get("text") or "")[:60])
                return self.reply({"ok": ok, "msg": msg}, 200, o)
            except ValueError as e:
                return self.reply({"ok": False, "error": str(e)}, 200, o)
            except (subprocess.SubprocessError, OSError) as e:
                return self.reply({"ok": False, "error": "failed", "detail": str(e)[:120]}, 200, o)
        self.reply({"error": "not_found"}, 404, o)


# ------------------------------------------------------------------ ishga tushirish
def startup_path():
    return Path(os.environ.get("APPDATA", "")) / "Microsoft" / "Windows" / "Start Menu" / "Programs" / "Startup" / "AI-Agent.bat"


def main():
    global PORT, DRY
    ap = argparse.ArgumentParser(description="AI Agent")
    ap.add_argument("--port", type=int, default=8765)
    ap.add_argument("--origin", action="append", default=[], help="ruxsat berilgan sayt manzili, masalan http://localhost:8000")
    ap.add_argument("--dry-run", action="store_true", help="buyruqlarni bajarmasdan faqat ko'rsatadi")
    ap.add_argument("--install-startup", action="store_true", help="Windows: kompyuter yonganda avtomatik ishga tushirish")
    ap.add_argument("--remove-startup", action="store_true")
    ap.add_argument("--forget", action="store_true", help="barcha ulanishlarni (tokenlarni) o'chirish")
    args = ap.parse_args()
    PORT, DRY = args.port, args.dry_run

    if args.forget:
        save_tokens({})
        print("Barcha ulanishlar o'chirildi.")
        return
    if args.install_startup or args.remove_startup:
        if OS != "Windows":
            print("Bu funksiya faqat Windows uchun.")
            return
        p = startup_path()
        if args.remove_startup:
            p.unlink(missing_ok=True) if sys.version_info >= (3, 8) else None
            print("Avtomatik ishga tushirish o'chirildi.")
        else:
            exe = Path(sys.executable)
            pyw = exe.with_name("pythonw.exe") if exe.with_name("pythonw.exe").exists() else exe
            p.write_text('@echo off\r\nstart "" "%s" "%s"\r\n' % (pyw, Path(__file__).resolve()), "utf-8")
            print("Qo'shildi:", p, "\nEndi kompyuter yonganda agent fonda ishlaydi (oyna ko'rinmaydi). O'chirish: --remove-startup")
        return

    ORIGINS.update({"http://localhost:8000", "http://127.0.0.1:8000"})
    ORIGINS.update(args.origin)
    try:
        cfg = json.loads((HERE / "config.json").read_text("utf-8"))
        ORIGINS.update(str(o).rstrip("/") for o in cfg.get("origins", []))
    except (OSError, ValueError):
        pass

    srv = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    print("=" * 60)
    print(" AI Agent %s ishlamoqda (%s)%s" % (VERSION, OS, "  [DRY-RUN]" if DRY else ""))
    print(" Manzil: http://127.0.0.1:%d (faqat shu kompyuterdan)" % PORT)
    print(" Ruxsat berilgan sayt(lar):", ", ".join(sorted(ORIGINS)))
    print(" Endi saytda «Ulash» tugmasini bosing va OK ni tanlang.")
    print(" To'xtatish: shu oynani yoping yoki Ctrl+C.")
    print("=" * 60)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        print("\nTo'xtadi.")


if __name__ == "__main__":
    main()
