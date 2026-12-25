/* Rasm -> PDF. Tashqi kutubxonasiz: PDF fayl shu yerning o'zida quriladi.
 * - Foydalanuvchi rasm yuborsa, ostida PDF kartochka chiqadi; burchakda «yuklab olish» tugmasi.
 * - AI yaratgan rasmlar va katta ko'rinishdagi (lightbox) rasmlar burchagida ham PDF tugmasi bor. */
(() => {
  "use strict";

  const TXT = {
    uz: { ready: "Rasmingiz PDF holatida tayyor", all: "Hammasi bitta PDF", pages: "sahifa", dl: "PDF yuklab olish", busy: "PDF tayyorlanmoqda…", fail: "PDF yaratib bo'lmadi", open: "PDFni ochish" },
    en: { ready: "Your image is ready as a PDF", all: "All in one PDF", pages: "page(s)", dl: "Download PDF", busy: "Preparing PDF…", fail: "Could not create the PDF", open: "Open PDF" },
    ru: { ready: "Ваше изображение готово в виде PDF", all: "Всё в одном PDF", pages: "стр.", dl: "Скачать PDF", busy: "Готовлю PDF…", fail: "Не удалось создать PDF", open: "Открыть PDF" },
  };
  const tx = () => { let l = "uz"; try { l = localStorage.getItem("ai_lang") || document.documentElement.lang || "uz"; } catch (e) { /* ignore */ } return TXT[l] || TXT.uz; };

  /* ---------- PDF qurish ---------- */
  function buildPdf(pages) {
    const enc = new TextEncoder();
    const chunks = [];
    const offs = [];
    let len = 0;
    const push = (x) => { const b = typeof x === "string" ? enc.encode(x) : x; chunks.push(b); len += b.length; };
    const num = (v) => (Math.round(v * 100) / 100).toString();
    push(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a, 0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));
    const begin = (n) => { offs[n] = len; push(n + " 0 obj\n"); };
    const total = 2 + pages.length * 3;
    begin(1); push("<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
    begin(2);
    push("<< /Type /Pages /Count " + pages.length + " /Kids [" + pages.map((_, i) => (3 + i * 3) + " 0 R").join(" ") + "] >>\nendobj\n");
    pages.forEach((p, i) => {
      const land = p.w > p.h * 1.1;
      const PW = land ? 841.89 : 595.28, PH = land ? 595.28 : 841.89, M = 28;
      const k = Math.min((PW - 2 * M) / p.w, (PH - 2 * M) / p.h);
      const w = p.w * k, h = p.h * k, x = (PW - w) / 2, y = (PH - h) / 2;
      const pg = 3 + i * 3, ct = 4 + i * 3, im = 5 + i * 3;
      begin(pg);
      push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + num(PW) + " " + num(PH) + "] /Resources << /XObject << /Im0 " + im + " 0 R >> >> /Contents " + ct + " 0 R >>\nendobj\n");
      const content = "q " + num(w) + " 0 0 " + num(h) + " " + num(x) + " " + num(y) + " cm /Im0 Do Q";
      begin(ct);
      push("<< /Length " + content.length + " >>\nstream\n" + content + "\nendstream\nendobj\n");
      begin(im);
      push("<< /Type /XObject /Subtype /Image /Width " + p.w + " /Height " + p.h + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + p.jpeg.length + " >>\nstream\n");
      push(p.jpeg);
      push("\nendstream\nendobj\n");
    });
    const xref = len;
    let xr = "xref\n0 " + (total + 1) + "\n0000000000 65535 f \n";
    for (let n = 1; n <= total; n++) xr += String(offs[n]).padStart(10, "0") + " 00000 n \n";
    push(xr + "trailer\n<< /Size " + (total + 1) + " /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF\n");
    return new Blob(chunks, { type: "application/pdf" });
  }

  /* ---------- rasmni JPEG baytlariga o'girish ---------- */
  async function toJpeg(src) {
    let url = src, revoke = null;
    if (!/^data:|^blob:/.test(src)) {
      const r = await fetch(src, { credentials: "same-origin" });
      if (!r.ok) throw new Error("fetch");
      revoke = URL.createObjectURL(await r.blob());
      url = revoke;
    }
    const img = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error("img")); im.src = url; });
    const max = 2400, k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * k)), h = Math.max(1, Math.round(img.naturalHeight * k));
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.drawImage(img, 0, 0, w, h);
    if (revoke) URL.revokeObjectURL(revoke);
    const b64 = c.toDataURL("image/jpeg", 0.92).split(",")[1];
    const bin = atob(b64), bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return { jpeg: bytes, w, h };
  }

  const cache = new Map();
  async function makePdf(srcs) {
    const key = srcs.join("|");
    if (cache.has(key)) return cache.get(key);
    const pages = [];
    for (const s of srcs) pages.push(await toJpeg(s));
    const blob = buildPdf(pages);
    cache.set(key, blob);
    return blob;
  }

  const stamp = () => { const d = new Date(), p = (n) => String(n).padStart(2, "0"); return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + "-" + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds()); };
  function saveBlob(blob, name) {
    const u = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 30000);
  }
  function toast(m) { const t = document.getElementById("toast"); if (!t) return; t.textContent = m; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2400); }

  async function download(srcs, btn) {
    if (btn) btn.classList.add("busy");
    try { saveBlob(await makePdf(srcs), "rasm-" + stamp() + ".pdf"); }
    catch (e) { toast(tx().fail); }
    finally { if (btn) btn.classList.remove("busy"); }
  }
  async function openPdf(srcs) {
    try { window.open(URL.createObjectURL(await makePdf(srcs)), "_blank", "noopener"); } catch (e) { toast(tx().fail); }
  }

  const DL_SVG = '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 4v10M7.5 10l4.5 4.5 4.5-4.5M5 19h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';

  function dlButton(srcs, extra) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "pdf-dl " + (extra || ""); b.title = tx().dl; b.setAttribute("aria-label", tx().dl);
    b.innerHTML = DL_SVG + '<span class="pdf-lbl">PDF</span>';
    b.addEventListener("click", (e) => { e.stopPropagation(); e.preventDefault(); download(srcs, b); });
    return b;
  }

  function card(srcs, thumb, title, sub) {
    const c = document.createElement("div"); c.className = "pdf-card";
    c.tabIndex = 0; c.title = tx().open;
    const im = document.createElement("img"); im.src = thumb; im.alt = "";
    const badge = document.createElement("span"); badge.className = "pdf-badge"; badge.textContent = "PDF";
    const meta = document.createElement("div"); meta.className = "pdf-meta";
    meta.innerHTML = "<b></b><small></small>";
    meta.firstChild.textContent = title; meta.lastChild.textContent = sub;
    c.append(im, badge, meta, dlButton(srcs, "corner"));
    c.addEventListener("click", () => openPdf(srcs));
    c.addEventListener("keydown", (e) => { if (e.key === "Enter") openPdf(srcs); });
    return c;
  }

  /* ---------- chatga ulash ---------- */
  function addUserPdf(row) {
    if (row.dataset.pdf) return;
    const imgs = Array.from(row.querySelectorAll(".imgs img")).map((i) => i.currentSrc || i.src).filter((x) => x && !/\.gif(\?|$)/i.test(x));
    if (!imgs.length) return;
    row.dataset.pdf = "1";
    const t = tx();
    const out = document.createElement("div"); out.className = "msg ai pdf-row";
    const ava = document.createElement("div"); ava.className = "ai-ava"; ava.textContent = "AI";
    const bub = document.createElement("div"); bub.className = "bubble pdf-bubble";
    const lead = document.createElement("div"); lead.className = "body"; lead.textContent = "📄 " + t.ready;
    const list = document.createElement("div"); list.className = "pdf-list";
    imgs.forEach((s, i) => list.appendChild(card([s], s, "rasm-" + (i + 1) + ".pdf", "A4 · 1 " + t.pages)));
    if (imgs.length > 1) list.appendChild(card(imgs, imgs[0], t.all, "A4 · " + imgs.length + " " + t.pages));
    bub.append(lead, list); out.append(ava, bub);
    row.after(out);
  }

  function decorateAiImages(root) {
    root.querySelectorAll(".msg.ai .imgs img").forEach((img) => {
      if (img.dataset.pdfb || /\.gif(\?|$)/i.test(img.currentSrc || img.src)) return;
      img.dataset.pdfb = "1";
      const wrap = document.createElement("span"); wrap.className = "pdf-imgwrap";
      img.parentNode.insertBefore(wrap, img); wrap.appendChild(img);
      wrap.appendChild(dlButton([img.currentSrc || img.src], "corner"));
    });
  }

  function decorateLightbox(lb) {
    if (lb.dataset.pdfb) return;
    const img = lb.querySelector("img"); if (!img) return;
    lb.dataset.pdfb = "1";
    const b = dlButton([img.src], "lb");
    lb.appendChild(b);
  }

  function scan(thread) {
    thread.querySelectorAll(".msg.user").forEach(addUserPdf);
    decorateAiImages(thread);
  }

  function init() {
    const thread = document.getElementById("thread");
    if (thread) {
      let t = 0;
      new MutationObserver(() => { clearTimeout(t); t = setTimeout(() => scan(thread), 30); }).observe(thread, { childList: true, subtree: true });
    }
    new MutationObserver((muts) => {
      for (const m of muts) m.addedNodes.forEach((n) => { if (n.nodeType === 1 && n.classList.contains("lightbox")) decorateLightbox(n); });
    }).observe(document.body, { childList: true });
  }

  window.AIPdf = { buildPdf, makePdf, download };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
