/* Office: Excel (jadval), PowerPoint (slaydlar), Paint (rasm) — brauzerda ishlaydi, fayl yuklab olinadi */
(() => {
  "use strict";
  const LANG = () => (localStorage.getItem("ai_lang") || document.documentElement.lang || "uz").slice(0, 2);
  const TX = {
    uz: { excel: "Excel", globe: "Globus", ppt: "PowerPoint", paint: "Paint", close: "Yopish", dl: "⬇ .xlsx yuklab olish", csv: "CSV", open: "📂 Ochish", addRow: "＋ Qator", addCol: "＋ Ustun", dupRow: "⧉ Qatorni ko'paytirish", fillDown: "⬇ Pastga to'ldirish", fillRight: "➡ O'ngga to'ldirish", delRow: "🗑 Qator", delCol: "🗑 Ustun", bold: "B", sort: "A→Z", clear: "Tozalash", hintX: "Formula: =SUM(A1:A5), =A1*B1. Qatorni ko'paytirish: qatorni tanlab tugmani bosing. Oraliq: bosing, so'ng Shift+bosing.", sheet: "Jadval", cnt: "Nusxa soni", slides: "Slaydlar", newSlide: "＋ Slayd", dupSlide: "⧉ Nusxa", delSlide: "🗑 O'chirish", title: "Sarlavha", body: "Matn (har qator — alohida band)", bg: "Fon", tc: "Matn rangi", img: "🖼 Rasm", noImg: "Rasmni olib tashlash", dlp: "⬇ .pptx yuklab olish", show: "▶ Ko'rsatish", pen: "Qalam", eraser: "O'chirgich", line: "Chiziq", rect: "To'rtburchak", oval: "Doira", fill: "Bo'yash", text: "Matn", undo: "↶ Bekor", wipe: "🗑 Tozalash", png: "⬇ PNG yuklab olish", size: "Qalinlik", ask: "Matn yozing:", slideN: "Slayd" },
    en: { excel: "Excel", globe: "Globe", ppt: "PowerPoint", paint: "Paint", close: "Close", dl: "⬇ Download .xlsx", csv: "CSV", open: "📂 Open", addRow: "＋ Row", addCol: "＋ Column", dupRow: "⧉ Duplicate row", fillDown: "⬇ Fill down", fillRight: "➡ Fill right", delRow: "🗑 Row", delCol: "🗑 Column", bold: "B", sort: "A→Z", clear: "Clear", hintX: "Formula: =SUM(A1:A5), =A1*B1. Duplicate a row: select it and press the button. Range: click, then Shift+click.", sheet: "Sheet", cnt: "Copies", slides: "Slides", newSlide: "＋ Slide", dupSlide: "⧉ Copy", delSlide: "🗑 Delete", title: "Title", body: "Text (one bullet per line)", bg: "Background", tc: "Text colour", img: "🖼 Picture", noImg: "Remove picture", dlp: "⬇ Download .pptx", show: "▶ Present", pen: "Pen", eraser: "Eraser", line: "Line", rect: "Rectangle", oval: "Oval", fill: "Fill", text: "Text", undo: "↶ Undo", wipe: "🗑 Clear", png: "⬇ Download PNG", size: "Size", ask: "Type text:", slideN: "Slide" },
    ru: { excel: "Excel", globe: "Глобус", ppt: "PowerPoint", paint: "Paint", close: "Закрыть", dl: "⬇ Скачать .xlsx", csv: "CSV", open: "📂 Открыть", addRow: "＋ Строка", addCol: "＋ Столбец", dupRow: "⧉ Размножить строку", fillDown: "⬇ Заполнить вниз", fillRight: "➡ Заполнить вправо", delRow: "🗑 Строка", delCol: "🗑 Столбец", bold: "B", sort: "A→Я", clear: "Очистить", hintX: "Формула: =SUM(A1:A5), =A1*B1. Размножить строку: выберите её и нажмите кнопку. Диапазон: клик, затем Shift+клик.", sheet: "Таблица", cnt: "Копий", slides: "Слайды", newSlide: "＋ Слайд", dupSlide: "⧉ Копия", delSlide: "🗑 Удалить", title: "Заголовок", body: "Текст (каждая строка — пункт)", bg: "Фон", tc: "Цвет текста", img: "🖼 Картинка", noImg: "Убрать картинку", dlp: "⬇ Скачать .pptx", show: "▶ Показать", pen: "Карандаш", eraser: "Ластик", line: "Линия", rect: "Прямоугольник", oval: "Овал", fill: "Заливка", text: "Текст", undo: "↶ Отмена", wipe: "🗑 Очистить", png: "⬇ Скачать PNG", size: "Толщина", ask: "Введите текст:", slideN: "Слайд" },
  };
  const t = () => TX[LANG()] || TX.uz;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const loaded = {};
  function loadScript(src) {
    if (!loaded[src]) loaded[src] = new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    return loaded[src];
  }
  function download(blobOrUrl, name) {
    const a = document.createElement("a");
    a.href = typeof blobOrUrl === "string" ? blobOrUrl : URL.createObjectURL(blobOrUrl);
    a.download = name; document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------------- umumiy oyna ---------------- */
  let overlay = null, cleanup = null;
  function openWin(title, build) {
    close();
    overlay = document.createElement("div"); overlay.className = "modal office-modal";
    overlay.innerHTML = `<div class="modal-card glass office-card"><div class="modal-head"><h3>${esc(title)}</h3><button type="button" class="icon-btn" data-close aria-label="close">✕</button></div><div class="office-body"></div></div>`;
    overlay.addEventListener("mousedown", (e) => { if (e.target === overlay) close(); });
    overlay.querySelector("[data-close]").addEventListener("click", close);
    document.body.appendChild(overlay);
    cleanup = build(overlay.querySelector(".office-body")) || null;
  }
  function close() { if (cleanup) { try { cleanup(); } catch (e) { /* ignore */ } cleanup = null; } if (overlay) { overlay.remove(); overlay = null; } }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && overlay && !document.getElementById("pptShow")) close(); });

  /* ---------------- EXCEL ---------------- */
  const colName = (c) => { let s = ""; c++; while (c > 0) { const m = (c - 1) % 26; s = String.fromCharCode(65 + m) + s; c = Math.floor((c - 1) / 26); } return s; };
  const colIdx = (s) => s.split("").reduce((a, ch) => a * 26 + ch.charCodeAt(0) - 64, 0) - 1;
  const REF = /\$?([A-Z]{1,3})\$?(\d{1,4})/g;
  const FUNCS = { SUM: (...a) => flat(a).reduce((x, y) => x + num(y), 0), AVERAGE: (...a) => { const f = flat(a).filter(isNum); return f.length ? f.reduce((x, y) => x + num(y), 0) / f.length : 0; }, MIN: (...a) => Math.min(...flat(a).filter(isNum).map(num)), MAX: (...a) => Math.max(...flat(a).filter(isNum).map(num)), COUNT: (...a) => flat(a).filter(isNum).length, ABS: Math.abs, ROUND: (x, n = 0) => Math.round(x * 10 ** n) / 10 ** n, SQRT: Math.sqrt, IF: (c, a, b) => (c ? a : b), AND: (...a) => a.every(Boolean), OR: (...a) => a.some(Boolean) };
  const flat = (a) => a.reduce((x, y) => x.concat(Array.isArray(y) ? flat(y) : [y]), []);
  const isNum = (v) => v !== "" && v !== null && v !== undefined && !isNaN(Number(v));
  const num = (v) => (isNum(v) ? Number(v) : 0);

  function excel(body) {
    const T = t();
    let R = 40, C = 14;
    let data = Array.from({ length: R }, () => Array(C).fill(""));
    let bold = {}, bg = {};
    let sel = { r: 0, c: 0 }, sel2 = { r: 0, c: 0 };
    const rows0 = [["Nomi", "Soni", "Narxi", "Jami"], ["Non", "10", "4000", "=B2*C2"], ["Sut", "5", "12000", "=B3*C3"], ["", "", "Hammasi:", "=SUM(D2:D3)"]];
    rows0.forEach((r, i) => r.forEach((v, j) => { data[i][j] = v; })); bold["0,0"] = bold["0,1"] = bold["0,2"] = bold["0,3"] = true;

    body.innerHTML = `<div class="xl-bar">
      <button data-a="dl" class="pri">${esc(T.dl)}</button><button data-a="csv">${esc(T.csv)}</button><button data-a="open">${esc(T.open)}</button><span class="xl-sep"></span>
      <button data-a="addRow">${esc(T.addRow)}</button><button data-a="addCol">${esc(T.addCol)}</button>
      <button data-a="dupRow">${esc(T.dupRow)}</button><input data-cnt type="number" min="1" max="500" value="1" title="${esc(T.cnt)}" class="xl-cnt">
      <button data-a="fillDown">${esc(T.fillDown)}</button><button data-a="fillRight">${esc(T.fillRight)}</button><span class="xl-sep"></span>
      <button data-a="bold"><b>B</b></button><input type="color" data-bg value="#fde68a" title="${esc(T.bg)}"><button data-a="sort">${esc(T.sort)}</button>
      <button data-a="delRow">${esc(T.delRow)}</button><button data-a="delCol">${esc(T.delCol)}</button><button data-a="clear">${esc(T.clear)}</button>
      <input type="file" data-file accept=".xlsx,.xls,.csv" hidden></div>
      <div class="xl-fx"><span data-name>A1</span><input data-fx placeholder="=SUM(A1:A5)"></div>
      <div class="xl-wrap"><table class="xl"></table></div><p class="muted-p">${esc(T.hintX)}</p>`;
    const tbl = body.querySelector("table"), fx = body.querySelector("[data-fx]"), nm = body.querySelector("[data-name]"), cnt = body.querySelector("[data-cnt]");

    const cache = new Map();
    function val(r, c, stack = []) {
      const key = r + "," + c;
      if (r < 0 || c < 0 || r >= data.length || c >= data[0].length) return 0;
      if (stack.includes(key)) return "#CYCLE";
      if (cache.has(key)) return cache.get(key);
      const raw = data[r][c]; let out = raw;
      if (typeof raw === "string" && raw.startsWith("=")) out = evalF(raw.slice(1), stack.concat(key));
      else if (isNum(raw)) out = Number(raw);
      cache.set(key, out); return out;
    }
    function evalF(f, stack) {
      try {
        let s = f.replace(/;/g, ",").replace(/\^/g, "**").replace(/\s+/g, "").toUpperCase();
        s = s.replace(/\$?([A-Z]{1,3})\$?(\d{1,4}):\$?([A-Z]{1,3})\$?(\d{1,4})/g, (m, a, b, c, d) => `__R(${colIdx(a)},${+b - 1},${colIdx(c)},${+d - 1})`);
        s = s.replace(/(?<![A-Z_])\$?([A-Z]{1,3})\$?(\d{1,4})(?![\d(A-Z])/g, (m, a, b) => `__C(${colIdx(a)},${+b - 1})`);
        const idents = s.replace(/__[RC]\(/g, "").match(/[A-Z_]+/g) || [];
        if (idents.some((i) => !FUNCS[i])) return "#NAME?";
        if (!/^[A-Z0-9_+\-*/().,<>="%:]*$/.test(s)) return "#ERR";
        s = s.replace(/([^<>=!])=([^=])/g, "$1==$2").replace(/<>/g, "!=");
        const __C = (c, r) => { const v = val(r, c, stack); if (v === "#CYCLE") throw new Error("cycle"); return v === "" ? 0 : v; };
        const __R = (c1, r1, c2, r2) => { const o = []; for (let r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) o.push(val(r, c, stack)); return o; };
        const names = Object.keys(FUNCS);
        const v = new Function("__C", "__R", ...names, `"use strict";return (${s});`)(__C, __R, ...names.map((n) => FUNCS[n]));
        return typeof v === "number" ? (Number.isFinite(v) ? Math.round(v * 1e10) / 1e10 : "#DIV/0!") : v;
      } catch (e) { return e.message === "cycle" ? "#CYCLE" : "#ERR"; }
    }
    function shiftF(raw, dr, dc) {
      if (typeof raw !== "string" || !raw.startsWith("=")) return raw;
      return raw.replace(/(\$?)([A-Z]{1,3})(\$?)(\d{1,4})/g, (m, d1, c, d2, r) => (d1 ? d1 + c : colName(Math.max(0, colIdx(c) + dc))) + (d2 ? d2 + r : d2 + Math.max(1, +r + dr)));
    }
    function inSel(r, c) { const r1 = Math.min(sel.r, sel2.r), r2 = Math.max(sel.r, sel2.r), c1 = Math.min(sel.c, sel2.c), c2 = Math.max(sel.c, sel2.c); return r >= r1 && r <= r2 && c >= c1 && c <= c2; }
    function render() {
      cache.clear();
      let h = "<thead><tr><th></th>" + data[0].map((_, c) => `<th class="ch" data-ch="${c}">${colName(c)}</th>`).join("") + "</tr></thead><tbody>";
      data.forEach((row, r) => {
        h += `<tr><th class="rh" data-rh="${r}">${r + 1}</th>`;
        row.forEach((raw, c) => {
          const v = val(r, c), k = r + "," + c;
          h += `<td data-r="${r}" data-c="${c}" class="${inSel(r, c) ? "sel" : ""}${bold[k] ? " b" : ""}${typeof v === "number" ? " n" : ""}" ${bg[k] ? `style="background:${bg[k]}"` : ""}>${esc(v === "" ? "" : v)}</td>`;
        });
        h += "</tr>";
      });
      tbl.innerHTML = h + "</tbody>";
      nm.textContent = colName(sel.c) + (sel.r + 1);
      fx.value = data[sel.r][sel.c];
    }
    function commit() { if (fx.value !== data[sel.r][sel.c]) { data[sel.r][sel.c] = fx.value; render(); } }
    tbl.addEventListener("mousedown", (e) => {
      const td = e.target.closest("td"), rh = e.target.closest("[data-rh]"), ch = e.target.closest("[data-ch]");
      commit();
      if (td) { const p = { r: +td.dataset.r, c: +td.dataset.c }; sel2 = p; if (!e.shiftKey) sel = p; }
      else if (rh) { sel = { r: +rh.dataset.rh, c: 0 }; sel2 = { r: sel.r, c: data[0].length - 1 }; }
      else if (ch) { sel = { r: 0, c: +ch.dataset.ch }; sel2 = { r: data.length - 1, c: sel.c }; }
      else return;
      render(); if (td) fx.focus();
    });
    tbl.addEventListener("dblclick", () => fx.focus());
    fx.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); commit(); sel = sel2 = { r: Math.min(data.length - 1, sel.r + 1), c: sel.c }; render(); fx.focus(); }
      else if (e.key === "Tab") { e.preventDefault(); commit(); sel = sel2 = { r: sel.r, c: Math.min(data[0].length - 1, sel.c + 1) }; render(); fx.focus(); }
      else if (e.key === "ArrowDown" && !e.shiftKey) { commit(); sel = sel2 = { r: Math.min(data.length - 1, sel.r + 1), c: sel.c }; render(); e.preventDefault(); }
      else if (e.key === "ArrowUp") { commit(); sel = sel2 = { r: Math.max(0, sel.r - 1), c: sel.c }; render(); e.preventDefault(); }
    });
    fx.addEventListener("input", () => { data[sel.r][sel.c] = fx.value; const td = tbl.querySelector(`td[data-r="${sel.r}"][data-c="${sel.c}"]`); cache.clear(); if (td) td.textContent = val(sel.r, sel.c); });
    fx.addEventListener("blur", () => render());

    const rng = () => ({ r1: Math.min(sel.r, sel2.r), r2: Math.max(sel.r, sel2.r), c1: Math.min(sel.c, sel2.c), c2: Math.max(sel.c, sel2.c) });
    const acts = {
      addRow() { data.splice(sel.r + 1, 0, Array(data[0].length).fill("")); },
      addCol() { data.forEach((r) => r.splice(sel.c + 1, 0, "")); },
      dupRow() { // tanlangan qatorni N marta pastga ko'paytirish (formulalar moslanadi)
        const n = Math.max(1, Math.min(500, +cnt.value || 1));
        for (let i = 1; i <= n; i++) data.splice(sel.r + i, 0, data[sel.r].map((v) => shiftF(v, i, 0)));
      },
      fillDown() { const { r1, r2, c1, c2 } = rng(); if (r1 === r2) { const n = Math.max(1, Math.min(500, +cnt.value || 1)); for (let i = 1; i <= n; i++) { while (r1 + i >= data.length) data.push(Array(data[0].length).fill("")); for (let c = c1; c <= c2; c++) data[r1 + i][c] = shiftF(data[r1][c], i, 0); } sel2 = { r: r1 + n, c: sel2.c }; } else for (let r = r1 + 1; r <= r2; r++) for (let c = c1; c <= c2; c++) data[r][c] = shiftF(data[r1][c], r - r1, 0); },
      fillRight() { const { r1, r2, c1, c2 } = rng(); if (c1 === c2) { const n = Math.max(1, Math.min(25, +cnt.value || 1)); for (let i = 1; i <= n; i++) { while (c1 + i >= data[0].length) data.forEach((r) => r.push("")); for (let r = r1; r <= r2; r++) data[r][c1 + i] = shiftF(data[r][c1], 0, i); } sel2 = { r: sel2.r, c: c1 + n }; } else for (let c = c1 + 1; c <= c2; c++) for (let r = r1; r <= r2; r++) data[r][c] = shiftF(data[r][c1], 0, c - c1); },
      bold() { const { r1, r2, c1, c2 } = rng(); const on = !bold[r1 + "," + c1]; for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) bold[r + "," + c] = on; },
      sort() { const { c1 } = { c1: sel.c }; const head = data.shift(); data.sort((a, b) => { const x = a[c1], y = b[c1]; if (x === "" && y !== "") return 1; if (y === "" && x !== "") return -1; return isNum(x) && isNum(y) ? x - y : String(x).localeCompare(String(y)); }); data.unshift(head); },
      delRow() { if (data.length > 1) { const { r1, r2 } = rng(); data.splice(r1, r2 - r1 + 1); if (!data.length) data.push(Array(C).fill("")); sel = sel2 = { r: Math.min(r1, data.length - 1), c: sel.c }; } },
      delCol() { if (data[0].length > 1) { const { c1, c2 } = rng(); data.forEach((r) => r.splice(c1, c2 - c1 + 1)); sel = sel2 = { r: sel.r, c: Math.min(c1, data[0].length - 1) }; } },
      clear() { const { r1, r2, c1, c2 } = rng(); for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) { data[r][c] = ""; delete bold[r + "," + c]; delete bg[r + "," + c]; } },
    };
    const used = () => { let mr = 0, mc = 0; data.forEach((row, r) => row.forEach((v, c) => { if (v !== "") { mr = Math.max(mr, r); mc = Math.max(mc, c); } })); return { mr, mc }; };
    async function toXlsx() {
      await loadScript("/vendor/xlsx.mini.min.js");
      const { mr, mc } = used(), ws = {};
      for (let r = 0; r <= mr; r++) for (let c = 0; c <= mc; c++) {
        const raw = data[r][c]; if (raw === "") continue;
        const ref = colName(c) + (r + 1);
        if (typeof raw === "string" && raw.startsWith("=")) ws[ref] = { t: "n", f: raw.slice(1).replace(/;/g, ","), v: num(val(r, c)) };
        else ws[ref] = isNum(raw) ? { t: "n", v: Number(raw) } : { t: "s", v: String(raw) };
      }
      ws["!ref"] = "A1:" + colName(mc) + (mr + 1);
      const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, T.sheet);
      return wb;
    }
    body.querySelector(".xl-bar").addEventListener("click", async (e) => {
      const b = e.target.closest("button[data-a]"); if (!b) return;
      const a = b.dataset.a; commit();
      try {
        if (a === "dl") { const wb = await toXlsx(); XLSX.writeFile(wb, "jadval.xlsx"); return; }
        if (a === "csv") { const wb = await toXlsx(); download(new Blob(["\ufeff" + XLSX.utils.sheet_to_csv(wb.Sheets[T.sheet])], { type: "text/csv" }), "jadval.csv"); return; }
        if (a === "open") { body.querySelector("[data-file]").click(); return; }
        acts[a](); render();
      } catch (err) { console.error(err); }
    });
    body.querySelector("[data-bg]").addEventListener("input", (e) => { const { r1, r2, c1, c2 } = rng(); for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) bg[r + "," + c] = e.target.value; render(); });
    body.querySelector("[data-file]").addEventListener("change", async (e) => {
      const f = e.target.files[0]; e.target.value = ""; if (!f) return;
      await loadScript("/vendor/xlsx.mini.min.js");
      const wb = XLSX.read(await f.arrayBuffer(), { type: "array" }), ws = wb.Sheets[wb.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: "", raw: true });
      const nr = Math.max(40, rows.length + 5), nc = Math.max(14, ...rows.map((r) => r.length + 2));
      data = Array.from({ length: nr }, (_, r) => Array.from({ length: nc }, (_, c) => (rows[r] && rows[r][c] !== undefined ? String(rows[r][c]) : "")));
      bold = {}; bg = {}; sel = sel2 = { r: 0, c: 0 }; render();
    });
    render();
  }

  /* ---------------- POWERPOINT ---------------- */
  function ppt(body) {
    const T = t();
    let slides = [{ title: "Taqdimot sarlavhasi", body: "Birinchi fikr\nIkkinchi fikr\nUchinchi fikr", bg: "#1e3a8a", tc: "#ffffff", img: "" }];
    let cur = 0;
    body.innerHTML = `<div class="pp"><div class="pp-list"></div><div class="pp-main">
      <div class="pp-bar"><button data-a="new">${esc(T.newSlide)}</button><button data-a="dup">${esc(T.dupSlide)}</button><button data-a="del">${esc(T.delSlide)}</button><span class="xl-sep"></span>
      <button data-a="show">${esc(T.show)}</button><button data-a="dl" class="pri">${esc(T.dlp)}</button></div>
      <div class="pp-edit"><input data-f="title" placeholder="${esc(T.title)}"><textarea data-f="body" rows="6" placeholder="${esc(T.body)}"></textarea>
      <div class="pp-row"><label>${esc(T.bg)} <input type="color" data-f="bg"></label><label>${esc(T.tc)} <input type="color" data-f="tc"></label>
      <button data-a="img">${esc(T.img)}</button><button data-a="noimg">${esc(T.noImg)}</button><input type="file" data-file accept="image/*" hidden></div></div>
      <div class="pp-prev"></div></div></div>`;
    const list = body.querySelector(".pp-list"), prev = body.querySelector(".pp-prev");
    const f = (n) => body.querySelector(`[data-f="${n}"]`);
    const slideHtml = (s) => `<div class="pp-slide" style="background:${s.bg};color:${s.tc}"><h2>${esc(s.title)}</h2><div class="pp-cols"><ul>${s.body.split("\n").filter(Boolean).map((l) => `<li>${esc(l)}</li>`).join("")}</ul>${s.img ? `<img src="${s.img}" alt="">` : ""}</div></div>`;
    function render(full = true) {
      const s = slides[cur];
      list.innerHTML = slides.map((x, i) => `<div class="pp-th ${i === cur ? "on" : ""}" data-i="${i}"><small>${i + 1}</small>${slideHtml(x)}</div>`).join("");
      prev.innerHTML = slideHtml(s);
      if (full) { f("title").value = s.title; f("body").value = s.body; f("bg").value = s.bg; f("tc").value = s.tc; }
    }
    list.addEventListener("click", (e) => { const th = e.target.closest("[data-i]"); if (th) { cur = +th.dataset.i; render(); } });
    body.querySelectorAll("[data-f]").forEach((el) => el.addEventListener("input", () => { slides[cur][el.dataset.f] = el.value; render(false); }));
    const hx = (c) => c.replace("#", "").toUpperCase();
    body.querySelector(".pp-main").addEventListener("click", async (e) => {
      const b = e.target.closest("button[data-a]"); if (!b) return;
      const a = b.dataset.a;
      if (a === "new") { slides.splice(cur + 1, 0, { title: T.slideN + " " + (slides.length + 1), body: "", bg: slides[cur].bg, tc: slides[cur].tc, img: "" }); cur++; render(); }
      else if (a === "dup") { slides.splice(cur + 1, 0, { ...slides[cur] }); cur++; render(); }
      else if (a === "del") { if (slides.length > 1) { slides.splice(cur, 1); cur = Math.min(cur, slides.length - 1); render(); } }
      else if (a === "img") body.querySelector("[data-file]").click();
      else if (a === "noimg") { slides[cur].img = ""; render(false); }
      else if (a === "show") present();
      else if (a === "dl") {
        await loadScript("/vendor/pptxgen.bundle.js");
        const p = new PptxGenJS(); p.layout = "LAYOUT_WIDE";
        slides.forEach((s) => {
          const sl = p.addSlide(); sl.background = { color: hx(s.bg) };
          sl.addText(s.title, { x: 0.5, y: 0.4, w: 12.3, h: 1, fontSize: 36, bold: true, color: hx(s.tc) });
          const items = s.body.split("\n").filter(Boolean);
          if (items.length) sl.addText(items.map((l) => ({ text: l, options: { bullet: true, breakLine: true } })), { x: 0.6, y: 1.6, w: s.img ? 6.8 : 12, h: 5, fontSize: 24, color: hx(s.tc), valign: "top" });
          if (s.img) sl.addImage({ data: s.img, x: 7.8, y: 1.7, w: 5, h: 4.5, sizing: { type: "contain", w: 5, h: 4.5 } });
        });
        p.writeFile({ fileName: "taqdimot.pptx" });
      }
    });
    body.querySelector("[data-file]").addEventListener("change", (e) => {
      const fl = e.target.files[0]; e.target.value = ""; if (!fl) return;
      const fr = new FileReader(); fr.onload = () => { slides[cur].img = fr.result; render(false); }; fr.readAsDataURL(fl);
    });
    function present() {
      let i = cur; const w = document.createElement("div"); w.id = "pptShow"; w.className = "pp-show";
      const draw = () => { w.innerHTML = slideHtml(slides[i]) + `<small>${i + 1}/${slides.length} · ← → · Esc</small>`; };
      const key = (e) => { if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") i = Math.min(slides.length - 1, i + 1); else if (e.key === "ArrowLeft" || e.key === "PageUp") i = Math.max(0, i - 1); else if (e.key === "Escape") { off(); return; } else return; draw(); e.preventDefault(); };
      const off = () => { document.removeEventListener("keydown", key, true); w.remove(); };
      w.addEventListener("click", (e) => { if (e.clientX > innerWidth / 2) i = Math.min(slides.length - 1, i + 1); else i = Math.max(0, i - 1); draw(); });
      document.addEventListener("keydown", key, true); draw(); document.body.appendChild(w);
    }
    render();
  }

  /* ---------------- PAINT ---------------- */
  function paint(body) {
    const T = t();
    body.innerHTML = `<div class="pt-bar">
      <select data-tool><option value="pen">${esc(T.pen)}</option><option value="eraser">${esc(T.eraser)}</option><option value="line">${esc(T.line)}</option><option value="rect">${esc(T.rect)}</option><option value="oval">${esc(T.oval)}</option><option value="fill">${esc(T.fill)}</option><option value="text">${esc(T.text)}</option></select>
      <input type="color" data-col value="#ef4444"><label>${esc(T.size)} <input type="range" data-size min="1" max="40" value="4"></label>
      <button data-a="undo">${esc(T.undo)}</button><button data-a="wipe">${esc(T.wipe)}</button><button data-a="png" class="pri">${esc(T.png)}</button></div>
      <div class="pt-wrap"><canvas width="1000" height="600"></canvas></div>`;
    const cv = body.querySelector("canvas"), ctx = cv.getContext("2d", { willReadFrequently: true });
    const tool = body.querySelector("[data-tool]"), col = body.querySelector("[data-col]"), size = body.querySelector("[data-size]");
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, cv.width, cv.height);
    const hist = []; const snap = () => { hist.push(ctx.getImageData(0, 0, cv.width, cv.height)); if (hist.length > 30) hist.shift(); };
    let down = false, sx = 0, sy = 0, base = null;
    const pos = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * cv.width / r.width, y: (e.clientY - r.top) * cv.height / r.height }; };
    function floodFill(x, y, hex) {
      const img = ctx.getImageData(0, 0, cv.width, cv.height), d = img.data, W = cv.width, H = cv.height;
      x = Math.floor(x); y = Math.floor(y); const i0 = (y * W + x) * 4, tr = d[i0], tg = d[i0 + 1], tb = d[i0 + 2];
      const n = parseInt(hex.slice(1), 16), fr = n >> 16, fg = (n >> 8) & 255, fb = n & 255;
      if (tr === fr && tg === fg && tb === fb) return;
      const st = [[x, y]], ok = (i) => Math.abs(d[i] - tr) < 24 && Math.abs(d[i + 1] - tg) < 24 && Math.abs(d[i + 2] - tb) < 24;
      while (st.length) { const [px, py] = st.pop(); if (px < 0 || py < 0 || px >= W || py >= H) continue; const i = (py * W + px) * 4; if (!ok(i)) continue; d[i] = fr; d[i + 1] = fg; d[i + 2] = fb; d[i + 3] = 255; st.push([px + 1, py], [px - 1, py], [px, py + 1], [px, py - 1]); }
      ctx.putImageData(img, 0, 0);
    }
    cv.addEventListener("pointerdown", (e) => {
      const p = pos(e), tl = tool.value; snap();
      if (tl === "fill") { floodFill(p.x, p.y, col.value); return; }
      if (tl === "text") { const s = prompt(T.ask); if (s) { ctx.fillStyle = col.value; ctx.font = `${Math.max(14, size.value * 4)}px sans-serif`; ctx.fillText(s, p.x, p.y); } return; }
      down = true; sx = p.x; sy = p.y; cv.setPointerCapture(e.pointerId); base = ctx.getImageData(0, 0, cv.width, cv.height);
      ctx.lineWidth = size.value; ctx.lineCap = ctx.lineJoin = "round"; ctx.strokeStyle = tl === "eraser" ? "#fff" : col.value;
      if (tl === "pen" || tl === "eraser") { ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + 0.01, sy + 0.01); ctx.stroke(); }
    });
    cv.addEventListener("pointermove", (e) => {
      if (!down) return; const p = pos(e), tl = tool.value;
      if (tl === "pen" || tl === "eraser") { ctx.lineTo(p.x, p.y); ctx.stroke(); return; }
      ctx.putImageData(base, 0, 0); ctx.beginPath();
      if (tl === "line") { ctx.moveTo(sx, sy); ctx.lineTo(p.x, p.y); }
      else if (tl === "rect") ctx.rect(sx, sy, p.x - sx, p.y - sy);
      else if (tl === "oval") ctx.ellipse((sx + p.x) / 2, (sy + p.y) / 2, Math.abs(p.x - sx) / 2, Math.abs(p.y - sy) / 2, 0, 0, Math.PI * 2);
      ctx.stroke();
    });
    const up = () => { down = false; };
    cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
    body.querySelector(".pt-bar").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-a]"); if (!b) return;
      if (b.dataset.a === "undo") { const h = hist.pop(); if (h) ctx.putImageData(h, 0, 0); }
      else if (b.dataset.a === "wipe") { snap(); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, cv.width, cv.height); }
      else if (b.dataset.a === "png") download(cv.toDataURL("image/png"), "rasm.png");
    });
  }

  /* ---------------- sidebar tugmalari ---------------- */
  const ICON = {
    globe: '<svg viewBox="0 0 24 24" width="18" height="18"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>',
    excel: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 4h16v16H4z M4 9h16 M4 14h16 M10 4v16" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round"/></svg>',
    ppt: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M3 4h18v12H3z M12 16v4 M8 20h8 M7 12l3-3 2 2 4-4" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round"/></svg>',
    paint: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2.2-.5-1.2.3-2.3 1.6-2.3H17a4 4 0 0 0 4-4c0-5-4-9.5-9-9.5z" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="8" cy="11" r="1.2" fill="currentColor"/><circle cx="12" cy="7.5" r="1.2" fill="currentColor"/><circle cx="16" cy="11" r="1.2" fill="currentColor"/></svg>',
  };
  const APPS = { excel, ppt, paint };
  function mount() {
    const code = document.getElementById("codeBtn"); if (!code || document.getElementById("officeBtns")) return;
    const wrap = document.createElement("div"); wrap.id = "officeBtns"; wrap.className = "office-btns";
    ["excel", "globe", "ppt", "paint"].forEach((k) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "side-btn"; b.dataset.app = k;
      b.innerHTML = `${ICON[k]}<span data-l></span>`; b.addEventListener("click", () => { if (k === "globe") { if (window.AIGlobe) window.AIGlobe.open(); } else openWin(t()[k], APPS[k]); document.getElementById("sidebar")?.classList.remove("open"); });
      wrap.appendChild(b);
    });
    code.after(wrap); labels();
  }
  function labels() { document.querySelectorAll("#officeBtns [data-app]").forEach((b) => { b.querySelector("[data-l]").textContent = t()[b.dataset.app]; }); }
  window.addEventListener("langchange", labels);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
