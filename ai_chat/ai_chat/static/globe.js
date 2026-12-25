/* Globus: 3D Yer — aylantirish, davlatni bosish yoki qidirish, ma'lumot va qit'a */
(() => {
  "use strict";
  const L = () => (window.AIChatHooks && AIChatHooks.lang && AIChatHooks.lang()) || "uz";
  const TX = {
    uz: { cities: "Shaharlar", regions: "Viloyatlar / hududlar", places: "Mashhur joylar", loading: "Ma'lumot yuklanmoqda…", noextra: "Bu davlat uchun shahar va viloyatlar ro'yxati yo'q. Admin → AI sozlamalarida AI model ulansa, istalgan davlat uchun chiqadi.", title: "Globus", ph: "Davlatni qidiring: Italiya, Yaponiya…", none: "Topilmadi", hint: "Sudrab aylantiring · davlatni bosing · yoki qidiring", cont: "qit'a", cap: "Poytaxti", area: "Maydoni", lang: "Tillar", cur: "Pul birligi", code: "Telefon kodi", bor: "Chegaradosh davlatlar", reg: "Hudud", ocean: "Okean (taxminan)", read: "O'qib berish", auto: "Avto-aylanish", loading: "Yuklanmoqda…", ofC: "{c} qit'asi", countries: "{n} ta davlat", ctry: "davlat", terr: "hudud", sentence: "{n} — {c} qit'asidagi ({s}) {t}.", unit: "km²", pts: ["Tinch okeani", "Atlantika okeani", "Hind okeani", "Shimoliy Muz okeani", "Janubiy okean"], reg3: { Africa: "Afrika", Americas: "Amerika", Asia: "Osiyo", Europe: "Yevropa", Oceania: "Okeaniya", Antarctic: "Antarktida" }, sub: { "Northern Africa": "Shimoliy Afrika", "Western Africa": "G'arbiy Afrika", "Middle Africa": "Markaziy Afrika", "Eastern Africa": "Sharqiy Afrika", "Southern Africa": "Janubiy Afrika", "North America": "Shimoliy Amerika", "Northern America": "Shimoliy Amerika", "Central America": "Markaziy Amerika", "South America": "Janubiy Amerika", Caribbean: "Karib havzasi", "Central Asia": "Markaziy Osiyo", "Eastern Asia": "Sharqiy Osiyo", "South-Eastern Asia": "Janubi-sharqiy Osiyo", "Southern Asia": "Janubiy Osiyo", "Western Asia": "G'arbiy Osiyo", "Northern Europe": "Shimoliy Yevropa", "Western Europe": "G'arbiy Yevropa", "Eastern Europe": "Sharqiy Yevropa", "Southern Europe": "Janubiy Yevropa", "Central Europe": "Markaziy Yevropa", "Australia and New Zealand": "Avstraliya va Yangi Zelandiya", Melanesia: "Melaneziya", Micronesia: "Mikroneziya", Polynesia: "Polineziya", Antarctic: "Antarktida" } },
    en: { cities: "Cities", regions: "Regions", places: "Famous places", loading: "Loading…", noextra: "No list of cities and regions for this country. Connect an AI model (Admin → AI settings) to get it for any country.", title: "Globe", ph: "Search a country: Italy, Japan…", none: "Not found", hint: "Drag to spin · click a country · or search", cont: "continent", cap: "Capital", area: "Area", lang: "Languages", cur: "Currency", code: "Calling code", bor: "Neighbouring countries", reg: "Region", ocean: "Ocean (approx.)", read: "Read aloud", auto: "Auto-rotate", loading: "Loading…", ofC: "{c}", countries: "{n} countries", ctry: "country", terr: "territory", sentence: "{n} is a {t} in {c} ({s}).", unit: "km²", pts: ["Pacific Ocean", "Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Southern Ocean"], reg3: { Africa: "Africa", Americas: "the Americas", Asia: "Asia", Europe: "Europe", Oceania: "Oceania", Antarctic: "Antarctica" }, sub: {} },
    ru: { cities: "Города", regions: "Области / регионы", places: "Известные места", loading: "Загрузка…", noextra: "Для этой страны нет списка городов и регионов. Подключите ИИ-модель (Admin → Настройки ИИ), и он появится для любой страны.", title: "Глобус", ph: "Найдите страну: Италия, Япония…", none: "Не найдено", hint: "Вращайте · нажмите на страну · или введите в поиск", cont: "континент", cap: "Столица", area: "Площадь", lang: "Языки", cur: "Валюта", code: "Телефонный код", bor: "Соседние страны", reg: "Регион", ocean: "Океан (примерно)", read: "Озвучить", auto: "Автовращение", loading: "Загрузка…", ofC: "{c}", countries: "{n} стран", ctry: "страна", terr: "территория", sentence: "{n} — {t} на континенте {c} ({s}).", unit: "км²", pts: ["Тихий океан", "Атлантический океан", "Индийский океан", "Северный Ледовитый океан", "Южный океан"], reg3: { Africa: "Африка", Americas: "Америка", Asia: "Азия", Europe: "Европа", Oceania: "Океания", Antarctic: "Антарктида" }, sub: { "Northern Africa": "Северная Африка", "Western Africa": "Западная Африка", "Middle Africa": "Центральная Африка", "Eastern Africa": "Восточная Африка", "Southern Africa": "Южная Африка", "North America": "Северная Америка", "Northern America": "Северная Америка", "Central America": "Центральная Америка", "South America": "Южная Америка", Caribbean: "Карибы", "Central Asia": "Центральная Азия", "Eastern Asia": "Восточная Азия", "South-Eastern Asia": "Юго-Восточная Азия", "Southern Asia": "Южная Азия", "Western Asia": "Западная Азия", "Northern Europe": "Северная Европа", "Western Europe": "Западная Европа", "Eastern Europe": "Восточная Европа", "Southern Europe": "Южная Европа", "Central Europe": "Центральная Европа", "Australia and New Zealand": "Австралия и Новая Зеландия", Melanesia: "Меланезия", Micronesia: "Микронезия", Polynesia: "Полинезия", Antarctic: "Антарктида" } },
  };
  const t = () => TX[L()] || TX.uz;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const nrm = (s) => String(s || "").toLowerCase().replace(/[ʻʼ‘’`´']/g, "").replace(/[-.]/g, " ").replace(/\s+/g, " ").trim();
  const loaded = {};
  const loadScript = (src) => (loaded[src] = loaded[src] || new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }));
  const HUE = { Africa: 38, Americas: 135, Asia: 14, Europe: 218, Oceania: 285, Antarctic: 200 };
  const CONT = [["Africa", 2, 5], ["Americas", -75, 5], ["Asia", 90, 40], ["Europe", 15, 52], ["Oceania", 140, -25], ["Antarctic", 0, -85]];
  const lev = (a, b) => { const m = a.length, n = b.length; if (Math.abs(m - n) > 3) return 9; let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; };

  let DATA = null, FEATS = null, byId = {};
  async function loadAll() {
    if (DATA) return;
    await Promise.all([loadScript("/vendor/d3.min.js"), loadScript("/vendor/topojson-client.min.js")]);
    const [d, topo] = await Promise.all([fetch("/vendor/world-data.json").then((r) => r.json()), fetch("/vendor/world-110m.json").then((r) => r.json())]);
    DATA = d; FEATS = topojson.feature(topo, topo.objects.countries).features;
    const dm = {}; d.forEach((c) => { dm[c.id] = c; });
    FEATS.forEach((f) => { f.c = dm[f.id] || null; if (f.c) f.c.f = f; byId[f.id] = f; });
    d.forEach((c) => { c.keys = [c.u, c.e, c.r, c.o, c.a, ...(c.nt || []), ...(c.alt || [])].map(nrm).filter(Boolean); });
  }
  const cname = (c) => (L() === "uz" ? c.u : L() === "ru" ? c.r : c.e);

  function search(q) {
    q = nrm(q); if (!q) return [];
    const res = [];
    DATA.forEach((c) => {
      let best = 99;
      c.keys.forEach((k, i) => {
        let s = 99;
        if (k === q) s = 0; else if (k.startsWith(q)) s = 1 + (i > 2 ? 1 : 0); else if (q.length >= 3 && k.includes(q)) s = 3;
        else if (q.length >= 4) { const dd = lev(q, k.slice(0, q.length + 1)); const d2 = lev(q, k); const m = Math.min(dd, d2); if (m <= 2) s = 4 + m; }
        if (s < best) best = s;
      });
      if (best < 99) res.push([best, c]);
    });
    res.sort((a, b) => a[0] - b[0] || (b[1].ind - a[1].ind) || (b[1].area - a[1].area));
    return res.slice(0, 6).map((r) => r[1]);
  }

  function infoOf(c) {
    const T = t(), reg = T.reg3[c.reg] || c.reg, sub = T.sub[c.sub] || c.sub || "";
    const kind = c.ind ? T.ctry : T.terr;
    let text = T.sentence.replace("{n}", cname(c)).replace("{c}", reg).replace("{s}", sub).replace("{t}", kind);
    if (c.cap) text += " " + T.cap + ": " + c.cap + ".";
    if (c.area) text += " " + T.area + ": " + c.area.toLocaleString("en-US").replace(/,/g, " ") + " " + T.unit + ".";
    return { reg, sub, text };
  }

  function oceanAt(lon, lat) {
    const T = t().pts;
    if (lat < -60) return T[4]; if (lat > 70) return T[3];
    if (lon > 20 && lon < 120 && lat < 28) return T[2];
    if (lon > -70 && lon <= 20) return T[1];
    return T[0];
  }

  let overlay = null, stop = null;
  async function open() {
    close();
    overlay = document.createElement("div"); overlay.className = "modal office-modal";
    overlay.innerHTML = `<div class="modal-card glass office-card gl-card"><div class="modal-head"><h3>🌍 ${esc(t().title)}</h3><button type="button" class="icon-btn" data-close aria-label="close">✕</button></div>
      <div class="gl-body"><div class="gl-left"><div class="gl-search"><input data-q placeholder="${esc(t().ph)}" autocomplete="off"><div class="gl-sug hidden"></div></div>
        <div class="gl-stage"><canvas></canvas><div class="gl-load">${esc(t().loading)}</div></div>
        <div class="gl-tools"><button data-a="zin">＋</button><button data-a="zout">−</button><button data-a="auto" class="on" title="${esc(t().auto)}">⟳</button><span class="gl-hint">${esc(t().hint)}</span></div></div>
        <div class="gl-info"></div></div></div>`;
    document.body.appendChild(overlay);
    overlay.addEventListener("mousedown", (e) => { if (e.target === overlay) close(); });
    overlay.querySelector("[data-close]").onclick = close;
    try { await loadAll(); } catch (e) { overlay.querySelector(".gl-load").textContent = "⚠"; return; }
    overlay.querySelector(".gl-load").remove();
    stop = start(overlay);
  }
  function close() { if (stop) { stop(); stop = null; } if (overlay) { overlay.remove(); overlay = null; } }

  function start(root) {
    const cv = root.querySelector("canvas"), ctx = cv.getContext("2d"), info = root.querySelector(".gl-info"), sug = root.querySelector(".gl-sug"), inp = root.querySelector("[data-q]");
    const proj = d3.geoOrthographic().clipAngle(90).precision(0.4), path = d3.geoPath(proj, ctx), grat = d3.geoGraticule10();
    let rot = [-60, -25], zoom = 1, sel = null, marker = null, auto = true, anim = null, drag = null, raf = 0, dead = false, size = 0, speak = true, ocean = null;
    const hash = (id) => (Number(id) * 2654435761) % 3;
    function fit() { const w = cv.parentElement.clientWidth; const dpr = Math.min(2, devicePixelRatio || 1); size = w; cv.width = w * dpr; cv.height = w * dpr; cv.style.height = w + "px"; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function draw() {
      const w = size, R = w / 2 * 0.88 * zoom; proj.translate([w / 2, w / 2]).scale(R).rotate([rot[0], rot[1], 0]);
      ctx.clearRect(0, 0, w, w);
      let g = ctx.createRadialGradient(w / 2, w / 2, R * 0.96, w / 2, w / 2, R * 1.25); g.addColorStop(0, "rgba(90,170,255,.55)"); g.addColorStop(1, "rgba(90,170,255,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(w / 2, w / 2, R * 1.25, 0, 7); ctx.fill();
      g = ctx.createRadialGradient(w / 2 - R * 0.3, w / 2 - R * 0.35, R * 0.1, w / 2, w / 2, R); g.addColorStop(0, "#2b7fd6"); g.addColorStop(1, "#0a2a66");
      ctx.beginPath(); path({ type: "Sphere" }); ctx.fillStyle = g; ctx.fill();
      ctx.beginPath(); path(grat); ctx.strokeStyle = "rgba(255,255,255,.10)"; ctx.lineWidth = 0.6; ctx.stroke();
      FEATS.forEach((f) => {
        const c = f.c; ctx.beginPath(); path(f);
        ctx.fillStyle = f === sel ? "#ffd24a" : `hsl(${c ? HUE[c.reg] || 150 : 150} 42% ${52 + hash(f.id) * 5}%)`; ctx.fill();
        ctx.strokeStyle = f === sel ? "#fff" : "rgba(255,255,255,.4)"; ctx.lineWidth = f === sel ? 1.6 : 0.6; ctx.stroke();
      });
      g = ctx.createRadialGradient(w / 2 - R * 0.35, w / 2 - R * 0.4, R * 0.2, w / 2, w / 2, R * 1.02); g.addColorStop(0, "rgba(255,255,255,.14)"); g.addColorStop(0.55, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,10,40,.6)");
      ctx.beginPath(); path({ type: "Sphere" }); ctx.fillStyle = g; ctx.fill();
      const mk = marker || (ocean && { ll: ocean });
      if (mk) { const p = proj(mk.ll), vis = d3.geoDistance(mk.ll, [-rot[0], -rot[1]]) < Math.PI / 2; if (p && vis) { const ph = (performance.now() % 1200) / 1200; ctx.strokeStyle = "#ffd24a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p[0], p[1], 5 + ph * 16, 0, 7); ctx.globalAlpha = 1 - ph; ctx.stroke(); ctx.globalAlpha = 1; ctx.fillStyle = "#ffd24a"; ctx.beginPath(); ctx.arc(p[0], p[1], 4, 0, 7); ctx.fill(); } }
    }
    function loop(ts) {
      if (dead) return;
      if (anim) { const k = Math.min(1, (ts - anim.t0) / anim.dur), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; rot = [anim.a[0] + (anim.b[0] - anim.a[0]) * e, anim.a[1] + (anim.b[1] - anim.a[1]) * e]; zoom = anim.z0 + (anim.z1 - anim.z0) * e; if (k >= 1) anim = null; }
      else if (auto && !drag && !sel && !marker && !ocean) rot[0] += 0.18;
      draw(); raf = requestAnimationFrame(loop);
    }
    function rotateTo(ll, z) {
      const a = rot.slice(), b = [-ll[0], Math.max(-70, Math.min(70, -ll[1]))];
      let dl = b[0] - a[0]; while (dl > 180) dl -= 360; while (dl < -180) dl += 360; b[0] = a[0] + dl;
      anim = { a, b, z0: zoom, z1: z, t0: performance.now(), dur: 1200 };
    }
    const zoomFor = (f) => { const ar = f ? d3.geoArea(f) : 0; return !f ? 2.4 : ar < 0.002 ? 2.6 : ar < 0.01 ? 2 : ar < 0.05 ? 1.45 : 1.1; };
    function say(txt) { if (speak && window.AIChatHooks && AIChatHooks.say) AIChatHooks.say(txt); }
    function card(c, say0) {
      const T = t(), I = infoOf(c);
      info.innerHTML = `<div class="gl-flag"><img class="gl-flagimg" alt="" src="/vendor/flags/${esc(String(c.a || "").toLowerCase())}.svg"></div><h4>${esc(cname(c))}</h4><div class="gl-sub">${esc(I.reg)} · ${esc(I.sub)}</div><p>${esc(I.text)}</p>
        <dl>${c.cap ? `<dt>${T.cap}</dt><dd>${esc(c.cap)}</dd>` : ""}${c.area ? `<dt>${T.area}</dt><dd>${c.area.toLocaleString("en-US")} ${T.unit}</dd>` : ""}${c.lang.length ? `<dt>${T.lang}</dt><dd>${esc(c.lang.join(", "))}</dd>` : ""}${c.cur.length ? `<dt>${T.cur}</dt><dd>${esc(c.cur.join(", "))}</dd>` : ""}${c.idd ? `<dt>${T.code}</dt><dd>${esc(c.idd)}</dd>` : ""}<dt>${T.bor}</dt><dd>${c.bor}</dd></dl>
        <button type="button" data-read>🔊 ${esc(T.read)}</button><div class="gl-extra"></div>`;
      const fim = info.querySelector(".gl-flagimg"); if (fim) fim.onerror = () => { fim.parentNode.textContent = c.flag || "🌍"; };   // rasm bo'lmasa emoji
      info.querySelector("[data-read]").onclick = () => { if (window.AIChatHooks && AIChatHooks.say) AIChatHooks.say(I.text); };
      fillExtra(c);
      if (say0) say(I.text);
    }
    // Shaharlar, viloyatlar, mashhur joylar (serverdan; joylar rasmi Vikipediyadan)
    let curC = null;
    async function fillExtra(c) {
      const T = t(); curC = c;
      const box = info.querySelector(".gl-extra"); if (!box) return;
      box.innerHTML = `<div class="gl-load">${esc(T.loading)}</div>`;
      let x = null;
      try { const r = await fetch("/api/country-extra?code=" + encodeURIComponent(c.a) + "&lang=" + L()); if (r.ok) x = await r.json(); } catch (e) { /* ignore */ }
      if (curC !== c || !box.isConnected) return;
      if (!x || !((x.cities || []).length || (x.regions || []).length || (x.places || []).length)) { box.innerHTML = `<div class="gl-load">${esc(T.noextra)}</div>`; return; }
      const chips = (a) => a.map((n) => `<span>${esc(n)}</span>`).join("");
      let h = "";
      if ((x.cities || []).length) h += `<h5>🏙 ${esc(T.cities)}</h5><div class="gl-chips">${chips(x.cities)}</div>`;
      if ((x.regions || []).length) h += `<h5>🗺 ${esc(T.regions)} · ${x.regions.length}</h5><div class="gl-chips scroll">${chips(x.regions)}</div>`;
      if ((x.places || []).length) h += `<h5>📍 ${esc(T.places)}</h5><div class="gl-places">${x.places.map((p, i) => `<a class="gl-pl" data-i="${i}" target="_blank" rel="noopener" href="https://${L()}.wikipedia.org/w/index.php?search=${encodeURIComponent(p[1])}"><span class="ph"></span><b>${esc(p[0])}</b></a>`).join("")}</div>`;
      box.innerHTML = h;
      x.places.forEach((p, i) => {
        fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(String(p[1]).replace(/ /g, "_"))).then((r) => (r.ok ? r.json() : null)).then((j) => {
          const src = j && j.thumbnail && j.thumbnail.source, el = box.querySelector(`.gl-pl[data-i="${i}"] .ph`);
          if (src && /^https:\/\/upload\.wikimedia\.org\//.test(src) && el && curC === c) el.style.backgroundImage = `url("${src}")`;
        }).catch(() => { /* rasm bo'lmasa — shunchaki nom */ });
      });
    }
    function showCountry(c, fly) {
      ocean = null; sel = c.f || null; marker = c.f ? null : { ll: [c.ll[1], c.ll[0]] };
      const ll = c.f ? d3.geoCentroid(c.f) : [c.ll[1], c.ll[0]];
      if (fly) rotateTo(ll, zoomFor(c.f));
      card(c, fly || true);
    }
    function showContinent(code) {
      const T = t(), name = T.reg3[code] || code, n = DATA.filter((c) => c.reg === code && c.ind).length, cc = CONT.find((x) => x[0] === code);
      sel = null; marker = null; ocean = null; if (cc) rotateTo([cc[1], cc[2]], 0.95);
      info.innerHTML = `<div class="gl-flag">🌍</div><h4>${esc(name)}</h4><div class="gl-sub">${esc(T.cont)}</div><p>${esc(T.countries.replace("{n}", n))}</p>`;
      say(name + ". " + T.countries.replace("{n}", n));
    }
    // qidiruv
    let last = [];
    const pick = (c) => { sug.classList.add("hidden"); inp.value = cname(c); auto = false; root.querySelector('[data-a="auto"]').classList.remove("on"); showCountry(c, true); };
    inp.addEventListener("input", () => {
      const q = nrm(inp.value); last = search(inp.value);
      const conts = q.length >= 3 ? CONT.filter((x) => nrm(t().reg3[x[0]]).startsWith(q)) : [];
      if (!last.length && !conts.length) { sug.innerHTML = q ? `<div class="gl-none">${esc(t().none)}</div>` : ""; sug.classList.toggle("hidden", !q); return; }
      sug.innerHTML = conts.map((x) => `<button type="button" data-cont="${x[0]}">🌍 ${esc(t().reg3[x[0]])}</button>`).join("") + last.map((c, i) => `<button type="button" data-i="${i}">${c.flag || ""} ${esc(cname(c))}</button>`).join("");
      sug.classList.remove("hidden");
    });
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); const b = sug.querySelector("button"); if (b) b.click(); else if (last[0]) pick(last[0]); } });
    sug.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.cont) { sug.classList.add("hidden"); auto = false; showContinent(b.dataset.cont); } else pick(last[+b.dataset.i]); });
    // sudrash va bosish
    cv.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, r: rot.slice(), moved: false }; cv.setPointerCapture(e.pointerId); anim = null; });
    cv.addEventListener("pointermove", (e) => {
      if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.hypot(dx, dy) > 4) drag.moved = true;
      if (drag.moved) { const k = 0.35 / zoom; rot = [drag.r[0] + dx * k, Math.max(-85, Math.min(85, drag.r[1] - dy * k))]; }
    });
    cv.addEventListener("pointerup", (e) => {
      const d = drag; drag = null; if (!d || d.moved) return;
      const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, ll = proj.invert([x, y]);
      if (!ll || !isFinite(ll[0]) || d3.geoDistance(ll, [-rot[0], -rot[1]]) > Math.PI / 2 - 0.02) return;
      const f = FEATS.find((ft) => d3.geoContains(ft, ll));
      auto = false; root.querySelector('[data-a="auto"]').classList.remove("on");
      if (f && f.c) { showCountry(f.c, true); inp.value = cname(f.c); }
      else {
        sel = null; marker = null; ocean = { ll }; const T = t(), nm = oceanAt(ll[0], ll[1]);
        info.innerHTML = `<div class="gl-flag">🌊</div><h4>${esc(nm)}</h4><div class="gl-sub">${esc(T.ocean)}</div>`; say(nm);
      }
    });
    cv.addEventListener("wheel", (e) => { e.preventDefault(); zoom = Math.max(0.7, Math.min(4, zoom * (e.deltaY < 0 ? 1.1 : 0.9))); }, { passive: false });
    root.querySelector(".gl-tools").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-a]"); if (!b) return;
      if (b.dataset.a === "zin") zoom = Math.min(4, zoom * 1.25); else if (b.dataset.a === "zout") zoom = Math.max(0.7, zoom / 1.25);
      else { auto = !auto; b.classList.toggle("on", auto); if (auto) { sel = null; marker = null; ocean = null; } }
    });
    const ro = new ResizeObserver(fit); ro.observe(cv.parentElement); fit();
    info.innerHTML = `<div class="gl-flag">🌍</div><h4>${esc(t().title)}</h4><p>${esc(t().hint)}</p>`;
    raf = requestAnimationFrame(loop);
    return () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); };
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && overlay) close(); });
  window.AIGlobe = { open, close };
})();
