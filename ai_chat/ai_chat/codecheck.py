"""Kod muharriri uchun Python kodini TEKSHIRISH va TUZATISH (faqat standart kutubxona).

Muhim: bu modul kodni HECH QACHON ishga tushirmaydi. Faqat compile() / ast bilan
tahlil qiladi (compile bajarmaydi, faqat bayt-kodga o'giradi).

Natija: xatolar ro'yxati (qator, ustun, xato turi, tuzatish) — matnlarni brauzer
o'zi tanlangan tilda (uz/en/ru) chiroyli qilib chiqaradi.
"""
import ast
import builtins
import difflib
import io
import re
import tokenize

MAX_CODE = 300_000          # belgi
MAX_FIX_STEPS = 40

_BUILTINS = set(dir(builtins)) | {
    "__file__", "__name__", "__doc__", "__builtins__", "__spec__", "__loader__",
    "__package__", "__path__", "__annotations__", "exit", "quit", "reveal_type",
}

_CLOSER = {"(": ")", "[": "]", "{": "}"}
_QUOTE_FIX = {
    "\u201c": '"', "\u201d": '"', "\u201e": '"', "\u00ab": '"', "\u00bb": '"',
    "\u2018": "'", "\u2019": "'", "\u201a": "'",
    "\u2013": "-", "\u2014": "-", "\u2212": "-",
    "\u00a0": " ", "\u2002": " ", "\u2003": " ", "\u2009": " ", "\u3000": " ",
    "\u200b": "", "\u200c": "", "\u200d": "", "\ufeff": "",
}


# ---------------------------------------------------------------- yordamchilar
def _norm(code):
    return code.replace("\r\n", "\n").replace("\r", "\n")


def _offsets(code):
    """Har qator boshining absolyut o'rni (1-qator = indeks 0)."""
    offs = [0]
    for i, ch in enumerate(code):
        if ch == "\n":
            offs.append(i + 1)
    return offs


def _abs(code, offs, line, col):
    if line < 1:
        return 0
    if line > len(offs):
        return len(code)
    return min(offs[line - 1] + max(col, 0), len(code))


def apply_edit(code, edit):
    offs = _offsets(code)
    a = _abs(code, offs, edit["line"], edit["col"])
    b = _abs(code, offs, edit.get("end_line", edit["line"]), edit.get("end_col", edit["col"]))
    if b < a:
        a, b = b, a
    return code[:a] + edit.get("text", "") + code[b:]


def _lines(code):
    return code.split("\n")


def _code_end_col(line):
    """Qatorning izohsiz (# dan oldingi) qismi oxiri (bo'sh joylarsiz)."""
    in_s = None
    i = 0
    cut = len(line)
    while i < len(line):
        ch = line[i]
        if in_s:
            if ch == "\\":
                i += 2
                continue
            if ch == in_s:
                in_s = None
        else:
            if ch in ("'", '"'):
                in_s = ch
            elif ch == "#":
                cut = i
                break
        i += 1
    return len(line[:cut].rstrip())


def _indent_of(line):
    return len(line) - len(line.lstrip(" \t"))


# ---------------------------------------------------------------- sintaksis
def _syntax_error(code):
    """None yoki SyntaxError (compile — bajarmaydi)."""
    try:
        compile(code, "<kod>", "exec", dont_inherit=True)
        return None
    except SyntaxError as e:
        return e
    except (RecursionError, MemoryError):
        e = SyntaxError("too deeply nested")
        e.lineno, e.offset = 1, 1
        return e
    except (ValueError, OverflowError) as e:   # masalan, null bayt
        se = SyntaxError(str(e))
        se.lineno, se.offset = 1, 1
        return se


def _err_pos(e, code):
    n = len(_lines(code))
    line = e.lineno or 1
    off = e.offset or 1
    return (min(line, n + 1), max(off - 1, 0))


def _first_error_pos(code):
    e = _syntax_error(code)
    if e is None:
        return None
    return _err_pos(e, code)


def _classify(e, code):
    """SyntaxError -> (kind, params, severity). Matn emas, tur qaytaradi."""
    msg = (e.msg or "")
    low = msg.lower()
    m = None
    if "unterminated triple-quoted" in low:
        return "unterminated_triple", {}
    if "unterminated string" in low or "eol while scanning string" in low:
        return "unterminated_string", {}
    m = re.search(r"'(.)' was never closed", msg)
    if m:
        return "never_closed", {"ch": m.group(1)}
    m = re.search(r"unmatched '(.)'", msg)
    if m:
        return "unmatched", {"ch": m.group(1)}
    m = re.search(r"closing parenthesis '(.)' does not match opening parenthesis '(.)'", msg)
    if m:
        return "mismatch", {"close": m.group(1), "open": m.group(2)}
    if "unexpected eof" in low or "unexpected end of file" in low:
        return "eof", {}
    if "expected ':'" in low:
        return "expected_colon", {}
    if "perhaps you forgot a comma" in low:
        return "forgot_comma", {}
    if "expected an indented block" in low:
        m2 = re.search(r"on line (\d+)", msg)
        return "indent_block", {"hdr": int(m2.group(1)) if m2 else 0}
    if isinstance(e, IndentationError) and "unexpected indent" in low:
        return "unexpected_indent", {}
    if "unindent does not match" in low:
        return "unindent_mismatch", {}
    if "inconsistent use of tabs" in low:
        return "tab_error", {}
    if "missing parentheses in call to" in low:
        m2 = re.search(r"call to '(\w+)'", msg)
        return "print_paren", {"fn": m2.group(1) if m2 else "print"}
    if "maybe you meant '=='" in low:
        return "assign_eq", {}
    if "invalid character" in low or "invalid non-printable character" in low:
        return "bad_char", {}
    if "outside function" in low or "outside loop" in low or "'await' outside" in low:
        return "outside", {"text": msg}
    return "syntax", {}


# ---------------------------------------------------------------- tuzatish
def _try_candidates(code, e, cands):
    """Nomzod tahrirlardan birinchisini tanlaydi: xato oldinga siljisa yoki yo'qolsa."""
    old = _err_pos(e, code)
    for ed in cands:
        try:
            new_code = apply_edit(code, ed)
        except Exception:
            continue
        e2 = _syntax_error(new_code)
        if e2 is None:
            return ed
        if "unmatched" in (e2.msg or ""):
            continue
        if _err_pos(e2, new_code) > old:
            return ed
    return None


def _fix_for(code, e, kind, params):
    """Xato uchun bitta tahrir (yoki None)."""
    lines = _lines(code)
    line, col = _err_pos(e, code)
    cur = lines[line - 1] if 1 <= line <= len(lines) else ""

    if kind == "unterminated_string":
        # string boshlanishi: ustun col; qo'shtirnoq turini topamiz
        start = min(col, max(len(cur) - 1, 0))
        j = start
        while j < len(cur) and cur[j] not in "'\"":
            j += 1
        q = cur[j] if j < len(cur) else '"'
        return {"line": line, "col": len(cur.rstrip()), "text": q}

    if kind == "unterminated_triple":
        start = min(col, max(len(cur) - 1, 0))
        j = start
        while j < len(cur) and cur[j] not in "'\"":
            j += 1
        q = cur[j] if j < len(cur) else '"'
        last = len(lines)
        return {"line": last, "col": len(lines[-1]), "text": "\n" + q * 3}

    if kind == "never_closed":
        ch = params["ch"]
        closer = _CLOSER.get(ch, ")")
        open_line = line
        base_indent = _indent_of(lines[open_line - 1]) if open_line - 1 < len(lines) else 0
        last = open_line
        for k in range(open_line, len(lines)):       # open_line dan keyingi qatorlar
            s = lines[k]
            if not s.strip():
                continue
            if _indent_of(s) > base_indent:
                last = k + 1
            else:
                break
        target = lines[last - 1]
        c = _code_end_col(target)
        seg = target[:c]
        stripped = seg.rstrip(",")
        return {"line": last, "col": len(stripped), "end_col": len(seg), "text": closer}

    if kind == "unmatched":
        return {"line": line, "col": col, "end_col": col + 1, "text": ""}

    if kind == "mismatch":
        return {"line": line, "col": col, "end_col": col + 1, "text": _CLOSER.get(params["open"], ")")}

    if kind == "expected_colon":
        c = _code_end_col(cur)
        return {"line": line, "col": c, "text": ":"}

    if kind == "indent_block":
        hdr = params.get("hdr") or max(line - 1, 1)
        base = lines[hdr - 1] if 1 <= hdr <= len(lines) else ""
        ind = base[:_indent_of(base)] + "    "
        if line > len(lines) or line <= hdr:
            return {"line": len(lines), "col": len(lines[-1]), "text": ("\n" if lines[-1].strip() else "") + ind + "pass"}
        return {"line": line, "col": 0, "text": ind + "pass\n"}

    if kind == "unexpected_indent":
        prev = ""
        for k in range(line - 2, -1, -1):
            if lines[k].strip():
                prev = lines[k]
                break
        want = prev[:_indent_of(prev)]
        return {"line": line, "col": 0, "end_col": _indent_of(cur), "text": want}

    if kind == "unindent_mismatch":
        have = _indent_of(cur)
        indents = sorted({_indent_of(s) for s in lines[:line - 1] if s.strip()})
        if not indents:
            indents = [0]
        best = min(indents, key=lambda x: (abs(x - have), x))
        return {"line": line, "col": 0, "end_col": have, "text": " " * best}

    if kind == "tab_error":
        return _whole(code, _fix_tabs(code))

    if kind == "print_paren":
        fn = params.get("fn", "print")
        m = re.match(r"^(\s*)(%s)\s+(.*?)\s*$" % re.escape(fn), cur)
        if m:
            c = _code_end_col(cur)
            body = cur[len(m.group(1)) + len(fn):c].strip()
            return {"line": line, "col": len(m.group(1)), "end_col": c, "text": "%s(%s)" % (fn, body)}
        return None

    if kind == "assign_eq":
        # xato oralig'idagi yagona '=' ni '==' ga almashtiramiz
        el = getattr(e, "end_lineno", None) or line
        ec = (getattr(e, "end_offset", None) or col + 1) - 1
        seg_lines = lines[line - 1:el]
        text = "\n".join(seg_lines)
        base = col
        end = len("\n".join(seg_lines[:-1])) + (1 if len(seg_lines) > 1 else 0) + ec
        seg = text[base:end] if len(seg_lines) == 1 else text[base:]
        depth = 0
        for i, ch in enumerate(seg):
            if ch in "([{":
                depth += 1
            elif ch in ")]}":
                depth -= 1
            elif ch == "=" and depth == 0:
                prev = seg[i - 1] if i else ""
                nxt = seg[i + 1] if i + 1 < len(seg) else ""
                if prev not in "=!<>:" and nxt != "=":
                    return {"line": line, "col": base + i, "end_col": base + i + 1, "text": "=="}
        return None

    if kind == "bad_char":
        new = "".join(_QUOTE_FIX.get(ch, ch) for ch in code)
        if new != code:
            return _whole(code, new)
        return {"line": line, "col": col, "end_col": col + 1, "text": ""}

    if kind == "forgot_comma":
        el = getattr(e, "end_lineno", None) or line
        ec = (getattr(e, "end_offset", None) or len(cur) + 1) - 1
        cands = []
        try:
            toks = list(tokenize.generate_tokens(io.StringIO(code).readline))
        except Exception:
            toks = []
        real = [t for t in toks if t.type not in (tokenize.NL, tokenize.NEWLINE, tokenize.COMMENT,
                                                  tokenize.INDENT, tokenize.DEDENT, tokenize.ENDMARKER)]
        for a, b in zip(real, real[1:]):
            (l1, c1), (l2, c2) = a.end, b.start
            if (l1, c1) < (line, col) or (l1, c1) >= (el, ec):
                continue
            if a.type in (tokenize.NAME, tokenize.NUMBER, tokenize.STRING) or a.string in ")]}":
                if b.type in (tokenize.NAME, tokenize.NUMBER, tokenize.STRING) or b.string in "([{":
                    cands.append({"line": l1, "col": c1, "text": ","})
        return _try_candidates(code, e, cands)

    return None


def _generic_fix(code, e):
    """Aniq tur topilmasa: xato joyiga qavs/belgi qo'shib ko'ramiz (taxminiy)."""
    line, col = _err_pos(e, code)
    lines = _lines(code)
    cur = lines[line - 1] if 1 <= line <= len(lines) else ""
    prev_line = line - 1
    cands = []
    # oldingi qator oxiri va shu qator
    for ln in (prev_line, line):
        if 1 <= ln <= len(lines) and lines[ln - 1].strip():
            c = _code_end_col(lines[ln - 1])
            for ch in (")", "]", "}", ":", ","):
                cands.append({"line": ln, "col": c, "text": ch})
    cands.append({"line": line, "col": col, "text": ")"})
    if col < len(cur):
        cands.append({"line": line, "col": col, "end_col": col + 1, "text": ""})
    return _try_candidates(code, e, cands)


def _whole(code, new):
    ls = _lines(code)
    return {"line": 1, "col": 0, "end_line": len(ls), "end_col": len(ls[-1]), "text": new}


def _fix_tabs(code):
    return "\n".join(re.sub(r"^\t+", lambda m: "    " * len(m.group(0)), s) for s in _lines(code))


# ---------------------------------------------------------------- semantik (ogohlantirish)
def _undefined_names(code):
    try:
        tree = ast.parse(code)
    except Exception:
        return []
    bound = set(_BUILTINS)
    star = False
    for n in ast.walk(tree):
        if isinstance(n, ast.Name) and isinstance(n.ctx, (ast.Store, ast.Del)):
            bound.add(n.id)
        elif isinstance(n, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
            bound.add(n.name)
        elif isinstance(n, ast.arguments):
            for a in n.posonlyargs + n.args + n.kwonlyargs:
                bound.add(a.arg)
            if n.vararg:
                bound.add(n.vararg.arg)
            if n.kwarg:
                bound.add(n.kwarg.arg)
        elif isinstance(n, ast.Import):
            for a in n.names:
                bound.add(a.asname or a.name.split(".")[0])
        elif isinstance(n, ast.ImportFrom):
            for a in n.names:
                if a.name == "*":
                    star = True
                bound.add(a.asname or a.name)
        elif isinstance(n, ast.ExceptHandler) and n.name:
            bound.add(n.name)
        elif isinstance(n, (ast.Global, ast.Nonlocal)):
            bound.update(n.names)
        elif hasattr(ast, "MatchAs") and isinstance(n, ast.MatchAs) and n.name:
            bound.add(n.name)
        elif hasattr(ast, "MatchStar") and isinstance(n, ast.MatchStar) and n.name:
            bound.add(n.name)
        elif hasattr(ast, "MatchMapping") and isinstance(n, ast.MatchMapping) and n.rest:
            bound.add(n.rest)
    if star:
        return []
    out = []
    for n in ast.walk(tree):
        if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Load) and n.id not in bound:
            sug = difflib.get_close_matches(n.id, sorted(bound), n=1, cutoff=0.75)
            out.append({
                "line": n.lineno, "col": n.col_offset,
                "end_line": n.end_lineno or n.lineno, "end_col": n.end_col_offset or (n.col_offset + len(n.id)),
                "name": n.id, "suggest": sug[0] if sug else "",
            })
    out.sort(key=lambda d: (d["line"], d["col"]))
    return out


# ---------------------------------------------------------------- ochiq API
def check(code):
    """Xatolar ro'yxatini qaytaradi."""
    code = _norm(code or "")
    if len(code) > MAX_CODE:
        return {"ok": False, "code": code[:0], "diagnostics": [{
            "line": 1, "col": 0, "end_line": 1, "end_col": 1, "severity": "error",
            "kind": "too_big", "params": {}, "raw": "code too large", "fix": None}]}
    diags = []
    e = _syntax_error(code)
    if e is not None:
        kind, params = _classify(e, code)
        line, col = _err_pos(e, code)
        lines = _lines(code)
        end_line = getattr(e, "end_lineno", None) or line
        end_col = (getattr(e, "end_offset", None) or (col + 2)) - 1
        if end_line == line and end_col <= col:
            end_col = col + 1
        if line > len(lines):          # fayl oxiridagi xato
            line = len(lines)
            col = max(len(lines[-1]) - 1, 0)
            end_line, end_col = line, len(lines[-1])
        fix = None
        label = ""
        try:
            fx = _fix_for(code, e, kind, params)
            label = kind
            if fx is None and kind in ("syntax", "eof", "forgot_comma", "assign_eq", "never_closed"):
                fx = _generic_fix(code, e)
                label = "guess"
            if fx:
                fix = {"label": label, "edit": fx}
        except Exception:
            fix = None
        diags.append({
            "line": line, "col": col, "end_line": end_line, "end_col": end_col,
            "severity": "error", "kind": kind, "params": params,
            "raw": ("%s: %s" % (type(e).__name__, e.msg or "")).strip(), "fix": fix,
        })
    else:
        for u in _undefined_names(code):
            fix = None
            if u["suggest"]:
                fix = {"label": "rename", "edit": {
                    "line": u["line"], "col": u["col"], "end_line": u["end_line"], "end_col": u["end_col"],
                    "text": u["suggest"]}}
            diags.append({
                "line": u["line"], "col": u["col"], "end_line": u["end_line"], "end_col": u["end_col"],
                "severity": "error" if u["suggest"] else "warning",
                "kind": "undefined", "params": {"name": u["name"], "suggest": u["suggest"]},
                "raw": "NameError: name '%s' is not defined" % u["name"], "fix": fix,
            })
    return {"ok": not any(d["severity"] == "error" for d in diags), "diagnostics": diags}


def fix_all(code):
    """Xatolarni ketma-ket tuzatadi. Qaytaradi: yangi kod, nima qilingani, qolgan xatolar."""
    code = _norm(code or "")
    if len(code) > MAX_CODE:
        return {"code": code, "applied": [], "diagnostics": check(code)["diagnostics"]}
    applied = []
    seen = set()
    seen_codes = {code}
    for _ in range(MAX_FIX_STEPS):
        e = _syntax_error(code)
        if e is None:
            break
        kind, params = _classify(e, code)
        line, _c = _err_pos(e, code)
        if (kind, line, hash(code)) in seen:
            break
        seen.add((kind, line, hash(code)))
        fx = None
        try:
            fx = _fix_for(code, e, kind, params)
            if fx is None and kind in ("syntax", "eof", "forgot_comma", "assign_eq", "never_closed"):
                fx = _generic_fix(code, e)
                kind = "guess"
        except Exception:
            fx = None
        if not fx:
            break
        new_code = apply_edit(code, fx)
        ed_line = fx["line"] if kind not in ("tab_error", "bad_char") else line
        if new_code == code or new_code in seen_codes:
            break
        seen_codes.add(new_code)
        # Yangi xato avvalgisidan oldinroq chiqsa — bu tuzatish zarar qildi; bekor
        old_pos = _err_pos(e, code)
        new_pos = _first_error_pos(new_code)
        if new_pos is not None and new_pos < old_pos and kind == "guess":
            break
        applied.append({"kind": kind, "line": ed_line, "params": params})
        code = new_code

    # nomlardagi xatolarni (masalan, pritn -> print) tuzatish
    if _syntax_error(code) is None:
        names = [u for u in _undefined_names(code) if u["suggest"]]
        for u in sorted(names, key=lambda d: (d["line"], d["col"]), reverse=True):
            code = apply_edit(code, {"line": u["line"], "col": u["col"], "end_line": u["end_line"],
                                     "end_col": u["end_col"], "text": u["suggest"]})
            applied.append({"kind": "rename", "line": u["line"],
                            "params": {"name": u["name"], "suggest": u["suggest"]}})
        applied.sort(key=lambda a: a["line"])
    return {"code": code, "applied": applied, "diagnostics": check(code)["diagnostics"]}
