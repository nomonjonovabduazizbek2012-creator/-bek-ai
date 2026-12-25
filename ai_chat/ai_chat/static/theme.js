/* Fon mavzulari: 🎨 tugmasi bilan tanlanadi, brauzerda saqlanadi */
(() => {
  "use strict";
  const THEMES = [
    { id: "zumrad", uz: "Zumrad", en: "Emerald", ru: "Изумруд", sw: "linear-gradient(135deg,#0f766e,#064e3b)" },
    { id: "shafaq", uz: "Shafaq", en: "Dusk", ru: "Закат", sw: "linear-gradient(135deg,#be4d6e,#4a1d5c)" },
    { id: "okean", uz: "Okean", en: "Ocean", ru: "Океан", sw: "linear-gradient(135deg,#0891b2,#1e3a8a)" },
    { id: "binafsha", uz: "Binafsha", en: "Violet", ru: "Фиолет", sw: "linear-gradient(135deg,#7c3aed,#312e81)" },
    { id: "kumush", uz: "Kumush", en: "Slate", ru: "Графит", sw: "linear-gradient(135deg,#64748b,#1e293b)" },
    { id: "tun", uz: "Tun", en: "Night", ru: "Ночь", sw: "linear-gradient(135deg,#1d2a66,#0b1230)" },
    { id: "qora", uz: "Qora", en: "Black", ru: "Чёрный", sw: "linear-gradient(135deg,#27272a,#000)" },
  ];
  const lang = () => (localStorage.getItem("ai_lang") || "uz").slice(0, 2);
  const get = () => { try { return localStorage.getItem("ai_bg") || "zumrad"; } catch (e) { return "zumrad"; } };
  const apply = (id) => { document.documentElement.dataset.bg = id; try { localStorage.setItem("ai_bg", id); } catch (e) { /* ignore */ } };
  apply(get());

  function mount() {
    const bar = document.querySelector(".topbar"), lg = document.querySelector(".topbar [data-lang-menu]");
    if (!bar || !lg || document.getElementById("bgBtn")) return;
    const wrap = document.createElement("div"); wrap.className = "bg-picker";
    wrap.innerHTML = `<button id="bgBtn" type="button" class="dl-btn bg-btn" aria-label="Fon">🎨</button><div class="bg-pop hidden"></div>`;
    lg.parentNode.insertBefore(wrap, lg);
    const pop = wrap.querySelector(".bg-pop");
    const draw = () => { pop.innerHTML = THEMES.map((t) => `<button type="button" data-id="${t.id}" class="${get() === t.id ? "on" : ""}"><i style="background:${t.sw}"></i><span>${t[lang()] || t.uz}</span></button>`).join(""); };
    wrap.querySelector("#bgBtn").addEventListener("click", (e) => { e.stopPropagation(); draw(); pop.classList.toggle("hidden"); });
    pop.addEventListener("click", (e) => { const b = e.target.closest("button[data-id]"); if (b) { apply(b.dataset.id); draw(); } });
    document.addEventListener("click", (e) => { if (!wrap.contains(e.target)) pop.classList.add("hidden"); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
