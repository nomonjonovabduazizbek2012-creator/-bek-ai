/* GIF tanlagich — faqat Premium foydalanuvchilar uchun.
 * GIF qidiruv Giphy orqali (server GIPHY_API_KEY yoki giphy_key.txt bilan sozlangan bo'lsa);
 * kalit yo'q bo'lsa ham Premium foydalanuvchi o'z qurilmasidan GIF yuklab yubora oladi. */
(() => {
  "use strict";
  const TXT = {
    uz: { title: "GIF", search: "GIF qidirish…", own: "➕ Qo'shish", locked: "GIF faqat Premium ⭐ foydalanuvchilar uchun", loading: "Yuklanmoqda…", none: "GIF topilmadi", nokey: "Hozircha GIF yo'q. «➕ Qo'shish» tugmasini bosib o'z GIF yoki videongizni tanlang — u shu yerda doim saqlanib turadi.", err: "GIF yuklanmadi. Internetni tekshiring.", sending: "Yuborilmoqda…", bad: "Faqat GIF yoki qisqa video (mp4/webm) tanlang", big: "Fayl 7 MB dan oshmasin", fail: "Yuborilmadi", trending: "Mashhur GIFlar", mine: "Mening GIFlarim", del: "O'chirish", saved: "Saqlandi ✓" },
    en: { title: "GIF", search: "Search GIFs…", own: "➕ Add", locked: "GIFs are for Premium ⭐ users only", loading: "Loading…", none: "No GIFs found", nokey: "No GIFs yet. Tap “➕ Add” and pick your own GIF or video — it stays saved here.", err: "Could not load GIFs. Check your internet.", sending: "Sending…", bad: "Choose a GIF or a short video (mp4/webm)", big: "File must be under 7 MB", fail: "Could not send", trending: "Trending GIFs", mine: "My GIFs", del: "Delete", saved: "Saved ✓" },
    ru: { title: "GIF", search: "Поиск GIF…", own: "➕ Добавить", locked: "GIF только для Premium ⭐", loading: "Загрузка…", none: "GIF не найдены", nokey: "Пока нет GIF. Нажмите «➕ Добавить» и выберите свой GIF или видео — он сохранится здесь.", err: "Не удалось загрузить GIF. Проверьте интернет.", sending: "Отправка…", bad: "Выберите GIF или короткое видео (mp4/webm)", big: "Файл не больше 7 МБ", fail: "Не отправлено", trending: "Популярные GIF", mine: "Мои GIF", del: "Удалить", saved: "Сохранено ✓" },
  };
  const L = () => { let l = "uz"; try { l = localStorage.getItem("ai_lang") || document.documentElement.lang || "uz"; } catch (e) { /* ignore */ } return TXT[l] || TXT.uz; };
  const $ = (id) => document.getElementById(id);
  const toast = (m) => { const t = $("toast"); if (!t) return; t.textContent = m; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2600); };

  let panel = null, timer = 0, busy = false, seq = 0;

  function build() {
    panel = document.createElement("div");
    panel.id = "gifPanel"; panel.className = "gif-panel glass hidden";
    panel.innerHTML = '<div class="gif-top"><input id="gifQ" type="search" autocomplete="off"><button type="button" id="gifOwn" class="gif-own"></button><button type="button" id="gifX" class="gif-x" aria-label="close">✕</button></div>' +
      '<div id="gifMsg" class="gif-msg"></div><div id="gifGrid" class="gif-grid"></div><input id="gifFile" type="file" accept="image/gif,video/mp4,video/webm" hidden>';
    document.body.appendChild(panel);
    $("gifX").addEventListener("click", close);
    $("gifOwn").addEventListener("click", () => $("gifFile").click());
    $("gifQ").addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(load, 380); });
    $("gifFile").addEventListener("change", onFile);
    document.addEventListener("click", (e) => { if (!panel.classList.contains("hidden") && !panel.contains(e.target) && !e.target.closest(".gif-btn")) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  function labels() { const t = L(); $("gifQ").placeholder = t.search; $("gifOwn").textContent = t.own; }

  function premium() { return window.AIChatHooks && window.AIChatHooks.isPremium(); }

  function open() {
    if (!premium()) { toast(L().locked); return; }
    if (!panel) build();
    labels();
    panel.classList.remove("hidden");
    $("gifQ").value = "";
    load();
    if (!matchMedia("(pointer: coarse)").matches) $("gifQ").focus();
  }
  function close() { if (panel) panel.classList.add("hidden"); }

  async function load() {
    const my = ++seq, t = L();
    const q = $("gifQ").value.trim();
    const msg = $("gifMsg"), grid = $("gifGrid");
    msg.textContent = t.loading; grid.innerHTML = "";
    try {
      const r = await fetch("/api/gifs?q=" + encodeURIComponent(q), { credentials: "same-origin" });
      if (my !== seq) return;
      if (r.status === 403) { msg.textContent = t.locked; return; }
      const j = await r.json();
      if (j.no_key) { msg.textContent = t.nokey; return; }
      if (j.error) { msg.textContent = t.err; return; }
      if (!j.gifs.length) { msg.textContent = t.none; return; }
      msg.textContent = q ? "" : (j.mine ? t.mine : t.trending);
      j.gifs.forEach((g) => {
        const w = document.createElement("div"); w.className = "gif-cell";
        const b = document.createElement("button"); b.type = "button"; b.className = "gif-item";
        let im;
        if (g.kind === "video") { im = document.createElement("video"); im.src = g.preview; im.muted = true; im.loop = true; im.autoplay = true; im.playsInline = true; im.setAttribute("muted", ""); }
        else { im = document.createElement("img"); im.src = g.preview; im.loading = "lazy"; im.alt = "GIF"; }
        b.appendChild(im);
        b.addEventListener("click", () => pick(g));
        w.appendChild(b);
        if (g.mine) {
          const d = document.createElement("button"); d.type = "button"; d.className = "gif-del"; d.title = t.del; d.textContent = "✕";
          d.addEventListener("click", async (e) => { e.stopPropagation(); try { await fetch("/api/me/gifs/" + g.dbid, { method: "DELETE", credentials: "same-origin" }); } catch (er) { /* ignore */ } load(); });
          w.appendChild(d);
        }
        grid.appendChild(w);
      });
    } catch (e) { if (my === seq) msg.textContent = t.err; }
  }

  async function pick(g) {
    if (busy) return; busy = true;
    const t = L(); $("gifMsg").textContent = t.sending;
    try {
      let url = g.url;
      if (!g.local) {   // Giphy: serverga yuklab olinadi; kutubxona elementi esa tayyor (/uploads/...)
        const r = await fetch("/api/gifs/save", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: g.url }) });
        if (!r.ok) throw new Error("save");
        url = (await r.json()).url;
      }
      close();
      await window.AIChatHooks.sendGif(url);
    } catch (e) { toast(t.fail); $("gifMsg").textContent = ""; }
    finally { busy = false; }
  }

  async function onFile() {
    const f = $("gifFile").files[0]; $("gifFile").value = "";
    const t = L();
    if (!f) return;
    if (!/^(image\/gif|video\/(mp4|webm))$/.test(f.type)) { toast(t.bad); return; }
    if (f.size > 7.5 * 1024 * 1024) { toast(t.big); return; }
    if (busy) return; busy = true; $("gifMsg").textContent = t.sending;
    try {
      const data = await new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = rej; fr.readAsDataURL(f); });
      const r = await fetch("/api/me/gifs", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ data }) });
      if (!r.ok) throw new Error("upload");
      busy = false; toast(t.saved);
      await load();   // yuklangan fayl ro'yxatga qo'shildi va doim saqlanib turadi; yuborish uchun ustiga bosiladi
      return;
    } catch (e) { toast(t.fail); $("gifMsg").textContent = ""; }
    finally { busy = false; }
  }

  function init() {
    document.querySelectorAll(".gif-btn").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); panel && !panel.classList.contains("hidden") ? close() : open(); }));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
