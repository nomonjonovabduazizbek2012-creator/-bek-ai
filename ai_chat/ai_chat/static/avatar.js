/* Ovozli yordamchi: ekranda turuvchi AI (og'zi faqat gapirganda harakatlanadi), burchakka o'tkazish mumkin */
(() => {
  "use strict";
  const L = () => (window.AIChatHooks && AIChatHooks.lang && AIChatHooks.lang()) || "uz";
  const TX = {
    uz: { hello: "Salom! Sizga qanday yordam bera olaman?", dock: "Burchakka", close: "Yopish" },
    en: { hello: "Hello! How can I help you?", dock: "To corner", close: "Close" },
    ru: { hello: "Здравствуйте! Чем могу вам помочь?", dock: "В угол", close: "Закрыть" },
  };
  const t = () => TX[L()] || TX.uz;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // eski (kamera) versiyadan qolgan rasmni tozalaymiz
  try { localStorage.removeItem("aiFace"); } catch (e) { /* ignore */ }
  const old = document.getElementById("aiFaceStyle"); if (old) old.remove();

  const FACE = `<svg viewBox="0 0 512 512" class="av-svg"><defs>
    <linearGradient id="avg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7c5cff"/><stop offset="1" stop-color="#22d3ee"/></linearGradient>
    <radialGradient id="avs" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ffe9d2"/><stop offset="1" stop-color="#f5c79d"/></radialGradient></defs>
    <rect width="512" height="512" fill="url(#avg)"/>
    <path d="M120 292c0-96 56-150 136-150s136 54 136 150" fill="none" stroke="#1b1446" stroke-width="22" stroke-linecap="round"/>
    <rect x="86" y="268" width="46" height="92" rx="22" fill="#1b1446"/><rect x="380" y="268" width="46" height="92" rx="22" fill="#1b1446"/>
    <path d="M410 340c0 34-26 50-62 50" fill="none" stroke="#1b1446" stroke-width="12" stroke-linecap="round"/><circle cx="338" cy="392" r="13" fill="#1b1446"/>
    <circle cx="256" cy="288" r="134" fill="url(#avs)"/>
    <path d="M130 262c10-64 58-98 126-98s116 34 126 98c-34-30-76-44-126-44s-92 14-126 44z" fill="#2a1d5c"/>
    <g class="av-eyes"><ellipse cx="206" cy="298" rx="19" ry="25" fill="#1b1446"/><ellipse cx="306" cy="298" rx="19" ry="25" fill="#1b1446"/>
    <circle cx="213" cy="288" r="7" fill="#fff"/><circle cx="313" cy="288" r="7" fill="#fff"/></g>
    <ellipse cx="170" cy="342" rx="22" ry="14" fill="#ff8fa3" opacity=".55"/><ellipse cx="342" cy="342" rx="22" ry="14" fill="#ff8fa3" opacity=".55"/>
    <path class="m-smile" d="M212 352c14 26 74 26 88 0" fill="none" stroke="#1b1446" stroke-width="12" stroke-linecap="round"/>
    <g class="m-open"><ellipse cx="256" cy="362" rx="30" ry="22" fill="#4a0f2b"/><ellipse cx="256" cy="376" rx="16" ry="8" fill="#ff7a8a"/></g></svg>`;

  let stage = null, poll = null;
  const corner = () => { try { return localStorage.getItem("aiCorner") || ""; } catch (e) { return ""; } };
  const setCorner = (c) => { try { localStorage.setItem("aiCorner", c); } catch (e) { /* ignore */ } };
  function hide() { if (poll) clearInterval(poll); poll = null; if (stage) { stage.remove(); stage = null; } }
  function show() {
    hide();
    stage = document.createElement("div");
    const dockedAt = corner();
    stage.className = "av-stage" + (dockedAt ? " docked c-" + dockedAt : "");
    stage.innerHTML = `<div class="av-box"><div class="av-face">${FACE}</div><div class="av-cap">${esc(t().hello)}</div>
      <div class="av-tools"><button type="button" data-dock title="${esc(t().dock)}">⤡</button><button type="button" data-x title="${esc(t().close)}">✕</button></div></div>`;
    document.body.appendChild(stage);
    const face = stage.querySelector(".av-face");
    const dock = (c) => { stage.className = "av-stage docked c-" + c; stage.style.cssText = ""; setCorner(c); };
    stage.querySelector("[data-dock]").onclick = () => dock(corner() || "br");
    stage.querySelector("[data-x]").onclick = () => { if (window.AIChatHooks) AIChatHooks.stopVoice(); hide(); };
    // burchakdagi AI: bosilsa kattalashadi, sudralsa boshqa burchakka o'tadi
    let drag = null;
    face.addEventListener("pointerdown", (e) => { if (!stage.classList.contains("docked")) return; drag = { x: e.clientX, y: e.clientY, moved: false }; face.setPointerCapture(e.pointerId); });
    face.addEventListener("pointermove", (e) => { if (!drag) return; if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8) { drag.moved = true; stage.style.cssText = `left:${e.clientX - 44}px;top:${e.clientY - 44}px;right:auto;bottom:auto`; } });
    face.addEventListener("pointerup", (e) => {
      if (!drag) return; const d = drag; drag = null;
      if (d.moved) dock((e.clientY < innerHeight / 2 ? "t" : "b") + (e.clientX < innerWidth / 2 ? "l" : "r"));
      else { stage.className = "av-stage"; setCorner(""); }
    });
    // og'iz faqat AI gapirayotganda harakatlanadi
    poll = setInterval(() => {
      if (!window.AIChatHooks) return;
      stage.classList.toggle("talk", AIChatHooks.voiceState() === "speaking");
      if (!AIChatHooks.voiceOn() && !stage.dataset.starting) hide();
    }, 250);
  }
  let busy = false;
  async function start() {
    if (busy) return; busy = true;
    show(); stage.dataset.starting = "1";
    try { await AIChatHooks.greet(t().hello); } finally { if (stage) delete stage.dataset.starting; busy = false; }
  }
  window.AIAvatar = { onClick() { start(); return true; } };
})();
