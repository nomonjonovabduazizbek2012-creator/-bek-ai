/* Chap menyu: «Qo'shimcha» va «Ilovalar» qutilari */
(function () {
  const L = { uz: ["Qo'shimcha", "Ilovalar"], en: ["More", "Apps"], ru: ["Дополнительно", "Приложения"] };
  const svg = (d) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const APPS = [
    ["Instagram", "https://www.instagram.com/", "#e1306c", '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.3 6.7h.01"/>'],
    ["TikTok", "https://www.tiktok.com/", "#25c7c9", '<path d="M13 3v12.5a3.8 3.8 0 1 1-3.8-3.8M13 3c.4 3 2.6 4.8 5.5 5"/>'],
    ["WhatsApp", "https://web.whatsapp.com/", "#25d366", '<path d="M3.5 20.5l1.3-4.3A8.6 8.6 0 1 1 8 19.3z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l.8-1.6-2.3-1.1-.9 1c-1.3-.5-2.2-1.5-2.7-2.7l1-.9-1-2.2z"/>'],
  ];
  function lang() {
    const l = (document.documentElement.lang || "uz").slice(0, 2);
    return L[l] ? l : "uz";
  }
  function box(id, icon) {
    const head = document.createElement("button");
    head.type = "button"; head.className = "side-btn box-head"; head.id = id + "Btn";
    head.setAttribute("aria-expanded", "false");
    head.innerHTML = `${svg(icon)}<span></span><i class="box-arrow">${svg('<path d="M6 9l6 6 6-6"/>')}</i>`;
    const body = document.createElement("div");
    body.className = "side-box"; body.id = id; body.hidden = true;
    head.addEventListener("click", () => {
      body.hidden = !body.hidden;
      head.setAttribute("aria-expanded", String(!body.hidden));
    });
    return [head, body];
  }
  function mount() {
    const code = document.getElementById("codeBtn");
    if (!code || document.getElementById("moreBox")) return;
    const [moreHead, more] = box("moreBox", '<path d="M12 5v14M5 12h14"/>');
    const [appsHead, apps] = box("appsBox", '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>');
    code.before(moreHead, more, appsHead, apps);
    [code, document.getElementById("officeBtns"), document.getElementById("adminBtn")].forEach((el) => el && more.appendChild(el));
    APPS.forEach(([name, url, color, icon]) => {
      const a = document.createElement("a");
      a.className = "side-btn"; a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
      a.innerHTML = `${svg(icon)}<span>${name}</span>`;
      a.querySelector("svg").style.color = color;
      apps.appendChild(a);
    });
    labels();
  }
  function labels() {
    ["moreBoxBtn", "appsBoxBtn"].forEach((id, i) => {
      const s = document.querySelector("#" + id + " span");
      if (s) s.textContent = L[lang()][i];
    });
  }
  window.addEventListener("langchange", labels);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
