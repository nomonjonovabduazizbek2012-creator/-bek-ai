(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (ts) => (ts ? new Date(ts * 1000).toLocaleString() : "—");
  const state = { me: null, users: [], kb: [], tab: "dash", activeChat: null };

  const ERR = {
    image_too_large: "Fayl juda katta (rasm 8 MB, video 8 MB gacha)", bad_image: "Fayl turi noto'g'ri (rasm, GIF, mp4 yoki webm)", premium_gif: "Premium kerak",
    self_action: "O'zingizga bu amalni qo'llab bo'lmaydi", forbidden: "Ruxsat yo'q", not_found: "Topilmadi",
    kb_invalid: "Kalit so'z va kamida bitta javob kiriting", bad_url: "Manzil http:// yoki https:// bilan boshlansin",
    empty: "Matn bo'sh", bad_region: "Hudud noto'g'ri (masalan: westeurope)", bad_voice: "Ovoz nomi noto'g'ri (masalan: uz-UZ-SardorNeural)", bad_percent: "Foiz noto'g'ri (masalan: +18%)", tts_off: "Server ovozi yoqilmagan yoki kalit yo'q", tts_failed: "Ovoz xizmati xato berdi", rate_limited: "Juda tez, biroz kuting", network: "Server bilan aloqa yo'q", server_error: "Xatolik yuz berdi",
  };

  async function api(method, path, body) {
    let res;
    try {
      res = await fetch(path, {
        method, credentials: "same-origin",
        headers: body !== undefined ? { "Content-Type": "application/json" } : {},
        body: body !== undefined ? JSON.stringify(body) : undefined,
      });
    } catch (e) { const err = new Error("network"); err.code = "network"; throw err; }
    let data = {};
    try { data = await res.json(); } catch (e) { /* bo'sh */ }
    if (!res.ok) {
      const err = new Error(data.error || "server_error");
      err.code = data.error || "server_error"; err.status = res.status; err.detail = data.detail;
      throw err;
    }
    return data;
  }
  const errText = (e) => ERR[e && e.code] || ERR.server_error;

  let toastTimer;
  function toast(msg) {
    const el = $("toast"); el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  /* ---------- tablar ---------- */
  function showTab(tab) {
    state.tab = tab;
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    document.querySelectorAll(".tab-pane").forEach((p) => p.classList.toggle("hidden", p.id !== "tab-" + tab));
    const load = { dash: loadDash, users: loadUsers, chats: loadChats, msgs: loadMsgs, kb: loadKb, ai: loadAi, groups: loadGroups, pc: loadPcCmds, voice: loadVoice, images: loadImages, gifs: loadGifs }[tab];
    if (load) load();
  }

  /* ---------- boshqaruv ---------- */
  async function loadDash() {
    try {
      const s = await api("GET", "/api/admin/stats");
      $("aiStatus").innerHTML =
        `<span class="dot ${s.llm_ready ? "ok" : "off"}"></span>` +
        `<div><b>${s.llm_ready ? "Tashqi AI ulangan" : "Tashqi AI ulanmagan"}</b><br><small style="color:var(--muted)">` +
        (s.llm_ready ? esc(s.provider) + " · " + esc(s.model) : "Hozir faqat tayyor mavzular va bilim bazasi ishlayapti. «AI sozlamalari» bo'limida ulang.") + `</small></div>` +
        (s.last_error ? `<div class="err-text">Oxirgi xato: ${esc(s.last_error)}</div>` : "");
      const items = [
        [s.users, "Foydalanuvchilar"], [s.new_users_day, "Yangi (24 soat)"], [s.chats, "Loyihalar (suhbatlar)"],
        [s.messages, "Savollar jami"], [s.messages_day, "Savollar (24 soat)"], [s.images, "Rasmli xabarlar"],
        [s.unanswered, "Javobsiz xabarlar"], [s.admin_msgs, "Adminga xabarlar"], [s.kb, "Sizning bilim bazangiz"],
        [s.groups || 0, "Guruhlar"], [s.builtin_topics, "Tayyor mavzular"], [s.blocked, "Bloklanganlar"],
      ];
      $("stats").innerHTML = items.map((x) => `<div class="stat"><b>${x[0]}</b><span>${x[1]}</span></div>`).join("");
      badge(s.unanswered);
    } catch (e) { toast(errText(e)); }
  }

  function badge(n) {
    const b = $("badgeMsgs");
    b.textContent = n; b.classList.toggle("hidden", !n);
  }

  /* ---------- foydalanuvchilar ---------- */
  async function loadUsers() {
    try {
      const r = await api("GET", "/api/admin/users");
      state.users = r.users; state.me = r.me;
      renderUsers();
    } catch (e) { toast(errText(e)); }
  }

  function renderUsers() {
    const q = $("userSearch").value.trim().toLowerCase();
    const list = state.users.filter((u) => !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
    const head = "<thead><tr><th>Ism</th><th>Pochta</th><th>Holat</th><th>Loyiha</th><th>Savol</th><th>Sana</th><th></th></tr></thead>";
    const rows = list.map((u) => {
      const self = u.id === state.me;
      const tags = (u.plan === "premium" ? '<span class="tag prem">Premium ⭐</span> ' : '<span class="tag">Free</span> ') + (u.is_admin ? '<span class="tag admin">Admin</span> ' : "") + (u.blocked ? '<span class="tag blocked">Bloklangan</span>' : '<span class="tag ok">Faol</span>');
      const planBtn = `<button class="act" data-id="${u.id}" data-a="${u.plan === "premium" ? "make_free" : "make_premium"}">${u.plan === "premium" ? "Free qilish" : "Premium berish"}</button>`;
      const acts = self ? `<div class="acts">${planBtn}</div>` :
        `<div class="acts">${planBtn}
          <button class="act" data-id="${u.id}" data-a="${u.blocked ? "unblock" : "block"}">${u.blocked ? "Ochish" : "Bloklash"}</button>
          <button class="act" data-id="${u.id}" data-a="${u.is_admin ? "remove_admin" : "make_admin"}">${u.is_admin ? "Adminlikdan olish" : "Admin qilish"}</button>
          <button class="act danger" data-id="${u.id}" data-a="delete">O'chirish</button>
        </div>`;
      return `<tr><td><b>${esc(u.name)}</b></td><td>${esc(u.email)}</td><td>${tags}</td><td>${u.chats}</td><td>${u.msgs}</td><td>${fmt(u.created)}</td><td>${acts}</td></tr>`;
    }).join("");
    $("userTable").innerHTML = head + "<tbody>" + (rows || `<tr><td colspan="7" class="empty">Topilmadi</td></tr>`) + "</tbody>";
  }

  async function userAction(id, action) {
    const u = state.users.find((x) => x.id === id);
    if (action === "delete" && !confirm(`${u ? u.name : "Foydalanuvchi"} va uning barcha suhbatlari o'chiriladi. Davom etilsinmi?`)) return;
    if (action === "block" && !confirm("Foydalanuvchi bloklansinmi? U tizimdan chiqarib yuboriladi.")) return;
    try { await api("POST", "/api/admin/users/" + id, { action }); loadUsers(); }
    catch (e) { toast(errText(e)); }
  }

  /* ---------- suhbatlar ---------- */
  async function loadChats() {
    try {
      const r = await api("GET", "/api/admin/chats");
      $("chatsList").innerHTML = r.chats.length ? r.chats.map((c) =>
        `<button class="chat-row ${state.activeChat === c.id ? "active" : ""}" data-id="${c.id}"><b>${esc(c.title || "Yangi loyiha")}</b><small>${esc(c.name)} · ${c.count} ta xabar · ${fmt(c.updated)}</small></button>`
      ).join("") : `<div class="empty">Suhbatlar yo'q</div>`;
    } catch (e) { toast(errText(e)); }
  }

  function mdA(src) {
    let s = esc(src);
    s = s.replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    s = s.replace(/`([^`\n]+)`/g, "<code>$1</code>").replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");
    return s.split("\n").map((l) => (/^- /.test(l) ? "<div class=\"li\">• " + l.slice(2) + "</div>" : l === "" ? "<div class=\"sp\"></div>" : "<div>" + l + "</div>")).join("");
  }

  const composer = (after) => `<div class="cm-comp" data-after="${after}"><textarea rows="3" placeholder="AI nomidan yozing..."></textarea><div class="row"><button class="btn-primary cm-send">Yuborish</button><button class="btn-ghost cm-cancel">Bekor</button></div></div>`;

  async function openChat(id) {
    state.activeChat = id;
    document.querySelectorAll(".chat-row").forEach((b) => b.classList.toggle("active", +b.dataset.id === id));
    try {
      const r = await api("GET", "/api/admin/chats/" + id);
      state.chatMsgs = {};
      $("chatView").innerHTML = `<h3>${esc(r.chat.title || "Yangi loyiha")}</h3><div class="who">${esc(r.chat.name)} · ${esc(r.chat.email)}</div>` +
        r.messages.map((m) => {
          state.chatMsgs[m.id] = m.text;
          const ai = m.role !== "user";
          return `<div class="cm ${ai ? "ai" : "user"}" data-id="${m.id}"><div class="b">` +
            (m.images || []).map((u) => `<img src="${esc(u)}" alt="">`).join("") + mdA(m.text) +
            `</div><small>${ai ? (m.kind === "admin" ? "Admin (AI nomidan)" : "AI") : "Foydalanuvchi"} · ${fmt(m.created)}</small>` +
            `<div class="cm-acts">${ai ? '<button class="cm-edit">✏️ O\'zgartirish</button>' : ""}<button class="cm-after">➕ Shundan keyin yozish</button>${ai ? '<button class="cm-del">🗑</button>' : ""}</div></div>`;
        }).join("") + `<div class="cm-end"><b>AI nomidan yozish</b>${composer(0)}</div>`;
    } catch (e) { toast(errText(e)); }
  }

  async function chatAction(e) {
    const btn = e.target.closest("button"); if (!btn || !state.activeChat) return;
    const cm = btn.closest(".cm"), id = cm ? +cm.dataset.id : 0;
    try {
      if (btn.classList.contains("cm-edit")) {
        const b = cm.querySelector(".b");
        b.innerHTML = `<textarea rows="8" class="cm-ta"></textarea><div class="row"><button class="btn-primary cm-save">Saqlash</button><button class="btn-ghost cm-cancel2">Bekor</button></div>`;
        b.querySelector("textarea").value = state.chatMsgs[id] || "";
      } else if (btn.classList.contains("cm-cancel2")) { openChat(state.activeChat); }
      else if (btn.classList.contains("cm-save")) {
        const text = cm.querySelector(".cm-ta").value.trim(); if (!text) return toast("Matn bo'sh");
        await api("PUT", "/api/admin/msg/" + id, { text }); toast("Saqlandi"); openChat(state.activeChat);
      } else if (btn.classList.contains("cm-del")) {
        if (!confirm("Bu javob o'chirilsinmi?")) return;
        await api("DELETE", "/api/admin/msg/" + id); openChat(state.activeChat);
      } else if (btn.classList.contains("cm-after")) {
        document.querySelectorAll(".cm-comp.tmp").forEach((x) => x.remove());
        cm.insertAdjacentHTML("beforeend", composer(id).replace('class="cm-comp"', 'class="cm-comp tmp"'));
        cm.querySelector("textarea").focus();
      } else if (btn.classList.contains("cm-cancel")) {
        const c = btn.closest(".cm-comp"); if (c.classList.contains("tmp")) c.remove(); else c.querySelector("textarea").value = "";
      } else if (btn.classList.contains("cm-send")) {
        const c = btn.closest(".cm-comp"), text = c.querySelector("textarea").value.trim(); if (!text) return toast("Matn bo'sh");
        await api("POST", "/api/admin/chats/" + state.activeChat + "/messages", { text, after_id: +c.dataset.after || 0 });
        toast("Yuborildi"); openChat(state.activeChat);
      }
    } catch (err) { toast(errText(err)); }
  }

  /* ---------- xabarlar ---------- */
  async function loadMsgs() {
    try {
      const r = await api("GET", "/api/admin/messages");
      badge(r.messages.filter((m) => !m.reply).length);
      $("msgList").innerHTML = r.messages.length ? r.messages.map((m) =>
        `<div class="msg-card glass ${m.reply ? "" : "new"}" data-id="${m.id}">
          <div class="meta"><span><b>${esc(m.name)}</b> · ${esc(m.email)}</span><span>${fmt(m.created)}</span></div>
          <p>${esc(m.text)}</p>
          ${m.reply ? `<div class="reply-box"><small style="color:var(--accent2)">Sizning javobingiz · ${fmt(m.replied)}</small><p>${esc(m.reply)}</p></div>` : ""}
          <textarea rows="2" placeholder="${m.reply ? "Javobni o'zgartirish..." : "Javob yozing..."}"></textarea>
          <div class="row"><button class="btn-primary send-reply">Javob yuborish</button><button class="btn-ghost danger del-msg">O'chirish</button></div>
        </div>`
      ).join("") : `<div class="empty glass card">Xabarlar yo'q</div>`;
    } catch (e) { toast(errText(e)); }
  }

  /* ---------- bilim bazasi ---------- */
  async function loadKb() {
    try {
      const r = await api("GET", "/api/admin/kb");
      state.kb = r.items;
      $("kbList").innerHTML = r.items.length ? r.items.map((k) =>
        `<div class="msg-card glass kb-item" data-id="${k.id}">
          <div class="kw">🔑 ${esc(k.keywords)} ${k.voice ? '<span class="vtag">🔊 ovozda</span>' : ""}</div>
          ${(k.button_uz || k.button_en || k.button_ru) ? `<div class="ans">🔘 ${[k.button_uz, k.button_en, k.button_ru].filter(Boolean).map((b) => `<span class="btag">${esc(b)}</span>`).join(" ")}</div>` : ""}
          ${k.answer_uz ? `<div class="ans"><b>UZ:</b> ${esc(k.answer_uz)}</div>` : ""}
          ${k.answer_en ? `<div class="ans"><b>EN:</b> ${esc(k.answer_en)}</div>` : ""}
          ${k.answer_ru ? `<div class="ans"><b>RU:</b> ${esc(k.answer_ru)}</div>` : ""}
          <div class="row"><button class="btn-ghost kb-edit">Tahrirlash</button><button class="btn-ghost danger kb-del">O'chirish</button></div>
        </div>`
      ).join("") : `<div class="empty glass card">Hali o'zingizning javoblaringiz yo'q</div>`;
    } catch (e) { toast(errText(e)); }
  }

  function kbReset() {
    $("kbId").value = ""; $("kbKeywords").value = ""; $("kbUz").value = ""; $("kbEn").value = ""; $("kbRu").value = "";
    $("kbBtnUz").value = ""; $("kbBtnEn").value = ""; $("kbBtnRu").value = "";
    $("kbSave").textContent = "Saqlash";
  }

  /* ---------- AI sozlamalari ---------- */
  const MODEL_HINT = { openai: "masalan: gpt-4o-mini", anthropic: "masalan: claude-haiku-5-5", "": "" };
  const KEY_HINT = { openai: "sk-...", anthropic: "sk-ant-...", "": "" };

  function aiHints() {
    const p = $("aiProvider").value;
    $("aiModel").placeholder = MODEL_HINT[p] || "";
    $("aiKey").placeholder = KEY_HINT[p] || "";
  }

  async function loadAi() {
    try {
      const s = await api("GET", "/api/admin/settings");
      $("aiProvider").value = s.provider || "";
      $("aiModel").value = s.model || "";
      $("aiBase").value = s.base_url || "";
      $("aiExtra").value = s.system_extra || "";
      $("aiEnabled").checked = !!s.enabled;
      $("aiKey").value = "";
      $("keyInfo").textContent = s.has_key
        ? `Kalit saqlangan (${s.key_hint})${s.key_from_env ? " — muhit o'zgaruvchisidan olingan" : ""}. Almashtirish uchun yangisini kiriting, bo'sh qoldirsangiz eskisi qoladi.`
        : "Kalit hali kiritilmagan.";
      aiHints();
      $("aiStatusMsg").textContent = s.last_error ? "Oxirgi xato: " + s.last_error : "";
      $("aiStatusMsg").classList.toggle("err", !!s.last_error);
    } catch (e) { toast(errText(e)); }
  }

  function aiPayload() {
    return {
      provider: $("aiProvider").value, api_key: $("aiKey").value.trim(), model: $("aiModel").value.trim(),
      base_url: $("aiBase").value.trim(), system_extra: $("aiExtra").value, enabled: $("aiEnabled").checked,
    };
  }


  /* ---------- "AI ovozga qo'shilsinmi?" ---------- */
  function askVoice() {
    return new Promise((resolve) => {
      const m = $("voiceAsk");
      m.classList.remove("hidden");
      $("askOk").focus();
      const done = (v) => {
        m.classList.add("hidden");
        $("askOk").onclick = null; $("askNo").onclick = null; m.onclick = null; document.removeEventListener("keydown", onKey);
        resolve(v);
      };
      const onKey = (e) => { if (e.key === "Escape") done(false); };
      document.addEventListener("keydown", onKey);
      $("askOk").onclick = () => done(true);
      $("askNo").onclick = () => done(false);
      m.onclick = (e) => { if (e.target === m) done(false); };
    });
  }

  /* ---------- guruhlar ---------- */
  async function loadGroups() {
    try {
      const r = await api("GET", "/api/admin/groups");
      loadEmoji();
      $("groupTable").innerHTML = r.groups.length
        ? `<tr><th>Guruh</th><th>Ega</th><th>A'zolar</th><th>Xabarlar</th><th>Yaratilgan</th><th></th></tr>` +
          r.groups.map((g) => `<tr><td><b>${esc(g.name)}</b></td><td>${esc(g.owner)}</td><td>${g.members}</td><td>${g.msgs}</td><td>${fmt(g.created)}</td>` +
            `<td><button class="act danger" data-id="${g.id}">O'chirish</button></td></tr>`).join("")
        : `<tr><td class="empty">Hali guruhlar yo'q</td></tr>`;
    } catch (e) { toast(errText(e)); }
  }

  /* ---------- AI ekran boshqaruv ---------- */
  const PC_APPS = ["notepad", "calculator", "paint", "explorer", "chrome", "edge", "word", "excel", "powerpoint", "settings", "firefox", "safari", "telegram", "spotify", "vscode", "whatsapp", "steam", "discord"];
  const PC_ACT = { open_url: "🔗 Havola", open_app: "🖥 Dastur", type: "⌨ Yozish", key: "⌨ Tugma", say: "🔊 Javob" };
  async function loadPcCmds() {
    try {
      const r = await api("GET", "/api/admin/pc-cmds");
      $("pcList").innerHTML = r.items.length ? r.items.map((c) =>
        `<div class="msg-card glass"><div class="kw">🎙 ${esc(c.phrases)}</div><div class="ans"><b>${PC_ACT[c.action] || c.action}:</b> ${esc(c.value)}</div>` +
        [c.reply_uz, c.reply_en, c.reply_ru].filter(Boolean).map((x) => `<div class="ans">🔊 ${esc(x)}</div>`).join("") +
        `<div class="row"><button class="btn-ghost danger pc-del" data-id="${c.id}">O'chirish</button></div></div>`).join("")
        : `<div class="empty glass card">Hali o'z buyruqlaringiz yo'q</div>`;
    } catch (e) { toast(errText(e)); }
  }
  function pcFormSync() {
    const a = $("pcAction").value;
    $("pcApp").classList.toggle("hidden", a !== "open_app");
    $("pcValue").classList.toggle("hidden", a === "open_app" || a === "say");
    $("pcValLbl").classList.toggle("hidden", a === "say");
    $("pcValLbl").textContent = { open_url: "Havola", open_app: "Dastur", type: "Yoziladigan matn", key: "Tugmalar", say: "" }[a];
    $("pcValue").placeholder = { open_url: "https://...", type: "salom", key: "ctrl+t" }[a] || "";
  }
  async function pcSubmit(e) {
    e.preventDefault();
    const a = $("pcAction").value;
    const value = a === "open_app" ? $("pcApp").value : a === "say" ? "" : $("pcValue").value.trim();
    try {
      await api("POST", "/api/admin/pc-cmds", { phrases: $("pcPhrases").value, action: a, value, reply_uz: $("pcRepUz").value, reply_en: $("pcRepEn").value, reply_ru: $("pcRepRu").value });
      ["pcPhrases", "pcValue", "pcRepUz", "pcRepEn", "pcRepRu"].forEach((i) => { $(i).value = ""; });
      $("pcStatus").textContent = "Qo'shildi ✓"; loadPcCmds();
    } catch (err) { toast(errText(err)); }
  }

  /* ---------- smaylik ---------- */
  async function loadEmoji() {
    try {
      const r = await api("GET", "/api/admin/emoji");
      $("emFree").value = r.free; $("emPrem").value = r.premium; emCount();
    } catch (e) { toast(errText(e)); }
  }
  function emCount() {
    const n = (v) => (v.match(/\p{Extended_Pictographic}|\p{Regional_Indicator}/gu) || []).length;
    $("emInfo").textContent = `Oddiy: ~${n($("emFree").value)} · Premium: ~${n($("emPrem").value)}`;
  }
  async function saveEmoji(reset) {
    try {
      if (reset && !confirm("Standart smaylik ro'yxatiga qaytarilsinmi?")) return;
      const r = await api("POST", "/api/admin/emoji", { free: $("emFree").value, premium: $("emPrem").value, reset: !!reset });
      $("emFree").value = r.free; $("emPrem").value = r.premium; emCount(); toast("Saqlandi ✓");
    } catch (e) { toast(errText(e)); }
  }


  /* ---------- GIF kutubxonasi ---------- */
  async function loadGifs() {
    try {
      const r = await api("GET", "/api/admin/gifs");
      $("gifLib").innerHTML = r.items.length ? r.items.map((g) =>
        `<div class="gif-card">${g.kind === "video" ? `<video src="${esc(g.url)}" muted loop autoplay playsinline></video>` : `<img src="${esc(g.url)}" alt="">`}` +
        `<span class="gkind">${g.kind === "video" ? "VIDEO→GIF" : /\.gif$/i.test(g.url) ? "GIF" : "RASM"}</span><button class="gdel" data-id="${g.id}" type="button">O'chirish</button>` +
        `<div class="gtitle">${esc(g.title || "—")}</div></div>`).join("") : `<p class="note">Hozircha bo'sh. Yuqoridan fayl yuklang.</p>`;
    } catch (e) { toast(errText(e)); }
  }
  function readDataUrl(f) { return new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = rej; fr.readAsDataURL(f); }); }
  async function uploadGifs(files) {
    let ok = 0;
    for (const f of files) {
      if (!/^(image\/|video\/(mp4|webm))/.test(f.type)) { toast(f.name + ": " + ERR.bad_image); continue; }
      if (f.size > 7.5 * 1024 * 1024) { toast(f.name + ": " + ERR.image_too_large); continue; }
      $("gifInfo").textContent = "Yuklanmoqda: " + f.name + "…";
      try {
        await api("POST", "/api/admin/gifs", { data: await readDataUrl(f), title: $("gifTitle").value.trim() });
        ok++;
      } catch (e) { toast(f.name + ": " + errText(e)); }
    }
    $("gifInfo").textContent = ok ? ok + " ta fayl qo'shildi ✓" : "";
    if (ok) { $("gifTitle").value = ""; loadGifs(); }
  }

  /* ---------- rasm yaratish ---------- */
  async function loadImages() {
    try {
      const s = await api("GET", "/api/admin/images");
      $("iProvider").value = s.provider || ""; $("iModel").value = s.model || ""; $("iBase").value = s.base_url || ""; $("iKey").value = "";
      $("iKeyInfo").textContent = s.has_key ? `Kalit saqlangan (${s.key_hint}).` : "Alohida kalit yo'q.";
      $("iStatus").classList.remove("err");
      $("iStatus").textContent = s.ready ? "Rasm yaratish yoqilgan ✓" : "Rasm yaratish o'chiq yoki kalit yetishmaydi.";
    } catch (e) { toast(errText(e)); }
  }

  function imgPayload() {
    return { provider: $("iProvider").value, api_key: $("iKey").value.trim(), model: $("iModel").value.trim(), base_url: $("iBase").value.trim() };
  }

  function bindImages() {
    $("imgForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      try { await api("POST", "/api/admin/images", imgPayload()); await loadImages(); $("iStatus").textContent = "Saqlandi ✓"; }
      catch (err) { $("iStatus").classList.add("err"); $("iStatus").textContent = errText(err); }
    });
    $("iClear").addEventListener("click", async () => {
      if (!confirm("Rasm kaliti o'chirilsinmi?")) return;
      try { await api("POST", "/api/admin/images", Object.assign(imgPayload(), { api_key: "", clear_key: true })); loadImages(); }
      catch (err) { toast(errText(err)); }
    });
    $("iTest").addEventListener("click", async () => {
      const st = $("iStatus"), pv = $("iPreview");
      st.classList.remove("err"); st.textContent = "Rasm yaratilyapti… (30 soniyagacha)"; pv.classList.add("hidden");
      try {
        await api("POST", "/api/admin/images", imgPayload());
        const r = await api("POST", "/api/admin/images/test", {});
        if (!r.ok) { st.classList.add("err"); st.textContent = r.error; return; }
        pv.src = r.url; pv.classList.remove("hidden"); st.textContent = "Ishlayapti ✓";
      } catch (err) { st.classList.add("err"); st.textContent = errText(err); }
    });
  }

  /* ---------- ovoz ---------- */
  async function loadVoice() {
    try {
      const s = await api("GET", "/api/admin/voice");
      $("vProvider").value = s.provider || "";
      $("vRegion").value = s.region || ""; $("vBase").value = s.base_url || "";
      $("vUz").value = s.voice_uz || ""; $("vEn").value = s.voice_en || ""; $("vRu").value = s.voice_ru || "";
      $("vPitch").value = s.pitch || ""; $("vRate").value = s.rate || "";
      $("vSheva").checked = !!s.sheva_on; $("vShevaText").value = s.sheva || "";
      $("vKey").value = "";
      $("vKeyInfo").textContent = s.has_key ? `Kalit saqlangan (${s.key_hint}). Almashtirish uchun yangisini kiriting.` : "Kalit hali kiritilmagan.";
      $("vStatus").classList.remove("err");
      $("vStatus").textContent = s.ready ? "Server ovozi yoqilgan ✓" : "Server ovozi o'chiq — brauzer ovozi ishlatiladi.";
    } catch (e) { toast(errText(e)); }
  }

  function voicePayload() {
    return {
      provider: $("vProvider").value, api_key: $("vKey").value.trim(), region: $("vRegion").value.trim(), base_url: $("vBase").value.trim(),
      voice_uz: $("vUz").value.trim(), voice_en: $("vEn").value.trim(), voice_ru: $("vRu").value.trim(),
      pitch: $("vPitch").value.trim(), rate: $("vRate").value.trim(), sheva_on: $("vSheva").checked, sheva: $("vShevaText").value,
    };
  }

  function bindVoice() {
    $("voiceForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const st = $("vStatus");
      try { await api("POST", "/api/admin/voice", voicePayload()); await loadVoice(); st.textContent = "Saqlandi ✓"; }
      catch (err) { st.classList.add("err"); st.textContent = errText(err); }
    });
    $("vClear").addEventListener("click", async () => {
      if (!confirm("Ovoz kaliti o'chirilsinmi?")) return;
      try { await api("POST", "/api/admin/voice", Object.assign(voicePayload(), { api_key: "", clear_key: true })); loadVoice(); toast("Kalit o'chirildi"); }
      catch (err) { toast(errText(err)); }
    });
    $("vTest").addEventListener("click", async () => {
      const st = $("vStatus");
      st.classList.remove("err"); st.textContent = "Tekshirilmoqda…";
      try {
        await api("POST", "/api/admin/voice", voicePayload());
        const res = await fetch("/api/tts", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: "Salom, sizga qanday yordam bera olaman?", lang: "uz" }) });
        if (!res.ok) { let d = {}; try { d = await res.json(); } catch (x) { /* ignore */ } const er = new Error(d.error); er.code = d.error; er.detail = d.detail; throw er; }
        const blob = await res.blob();
        const au = new Audio(URL.createObjectURL(blob));
        await au.play();
        st.textContent = "Ovoz ishlayapti ✓";
        $("vKey").value = "";
      } catch (err) { st.classList.add("err"); st.textContent = errText(err) + (err.detail ? ": " + err.detail : ""); }
    });
    $("groupTable").addEventListener("click", async (e) => {
      const b = e.target.closest(".act"); if (!b) return;
      if (!confirm("Guruh va uning barcha xabarlari o'chirilsinmi?")) return;
      try { await api("DELETE", "/api/admin/groups/" + b.dataset.id); loadGroups(); } catch (err) { toast(errText(err)); }
    });
  }

  /* ---------- hodisalar ---------- */
  function bind() {
    bindVoice(); bindImages();
    $("nav").addEventListener("click", (e) => { const b = e.target.closest(".nav-btn"); if (b) showTab(b.dataset.tab); });
    $("userSearch").addEventListener("input", renderUsers);
    $("userTable").addEventListener("click", (e) => { const b = e.target.closest(".act"); if (b) userAction(+b.dataset.id, b.dataset.a); });
    $("chatView").addEventListener("click", chatAction);
    $("pcApp").innerHTML = PC_APPS.map((a) => `<option>${a}</option>`).join("");
    $("pcAction").addEventListener("change", pcFormSync); pcFormSync();
    $("pcForm").addEventListener("submit", pcSubmit);
    $("pcList").addEventListener("click", async (e) => { const b = e.target.closest(".pc-del"); if (!b) return; try { await api("DELETE", "/api/admin/pc-cmds/" + b.dataset.id); loadPcCmds(); } catch (err) { toast(errText(err)); } });
    $("emSave").addEventListener("click", () => saveEmoji(false));
    $("emReset").addEventListener("click", () => saveEmoji(true));
    $("emFree").addEventListener("input", emCount); $("emPrem").addEventListener("input", emCount);
    $("chatsList").addEventListener("click", (e) => { const b = e.target.closest(".chat-row"); if (b) openChat(+b.dataset.id); });

    $("msgList").addEventListener("click", async (e) => {
      const card = e.target.closest(".msg-card"); if (!card) return;
      const id = card.dataset.id;
      if (e.target.closest(".send-reply")) {
        const text = card.querySelector("textarea").value.trim();
        if (!text) return;
        try { await api("POST", `/api/admin/messages/${id}/reply`, { text }); toast("Javob yuborildi ✓"); loadMsgs(); }
        catch (err) { toast(errText(err)); }
      } else if (e.target.closest(".del-msg")) {
        if (!confirm("Xabar o'chirilsinmi?")) return;
        try { await api("DELETE", "/api/admin/messages/" + id); loadMsgs(); } catch (err) { toast(errText(err)); }
      }
    });

    $("kbForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const st = $("kbStatus");
      const payload = {
        id: $("kbId").value || undefined, keywords: $("kbKeywords").value,
        answer_uz: $("kbUz").value, answer_en: $("kbEn").value, answer_ru: $("kbRu").value,
        button_uz: $("kbBtnUz").value, button_en: $("kbBtnEn").value, button_ru: $("kbBtnRu").value,
      };
      if (!(payload.keywords.trim() || payload.button_uz.trim() || payload.button_en.trim() || payload.button_ru.trim()) ||
          !(payload.answer_uz.trim() || payload.answer_en.trim() || payload.answer_ru.trim())) {
        st.classList.add("err"); st.textContent = ERR.kb_invalid; return;
      }
      const wantVoice = await askVoice();
      payload.voice = wantVoice;
      $("kbSave").disabled = true;
      st.classList.remove("err");
      st.textContent = wantVoice ? "Ovozga qo'yilyapti…" : "Saqlanyapti…";
      try {
        const r = await api("POST", "/api/admin/kb", payload);
        let extra = "";
        if (wantVoice) {
          if (r.voice_status === "server") extra = " (AI ovozi tayyorlandi 🔊)";
          else if (r.voice_status === "browser") extra = " (foydalanuvchi qurilmasining ovozida aytiladi 🔊)";
          else if (r.voice_status === "error") extra = " — lekin server ovozi tayyorlanmadi" + (r.detail ? ": " + r.detail : "") + ". Brauzer ovozi ishlatiladi";
        }
        st.classList.toggle("err", r.voice_status === "error");
        st.textContent = "Saqlandi ✓" + extra; kbReset(); loadKb();
      } catch (err) { st.classList.add("err"); st.textContent = errText(err); }
      finally { $("kbSave").disabled = false; }
    });
    $("kbCancel").addEventListener("click", () => { kbReset(); $("kbStatus").textContent = ""; });
    $("kbList").addEventListener("click", async (e) => {
      const card = e.target.closest(".kb-item"); if (!card) return;
      const item = state.kb.find((k) => k.id === +card.dataset.id);
      if (e.target.closest(".kb-edit") && item) {
        $("kbId").value = item.id; $("kbKeywords").value = item.keywords;
        $("kbUz").value = item.answer_uz; $("kbEn").value = item.answer_en; $("kbRu").value = item.answer_ru;
        $("kbBtnUz").value = item.button_uz || ""; $("kbBtnEn").value = item.button_en || ""; $("kbBtnRu").value = item.button_ru || "";
        $("kbSave").textContent = "Yangilash"; window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (e.target.closest(".kb-del")) {
        if (!confirm("Bu javob o'chirilsinmi?")) return;
        try { await api("DELETE", "/api/admin/kb/" + card.dataset.id); loadKb(); } catch (err) { toast(errText(err)); }
      }
    });

    $("aiProvider").addEventListener("change", aiHints);
    $("aiForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const st = $("aiStatusMsg");
      try {
        await api("POST", "/api/admin/settings", aiPayload());
        st.classList.remove("err"); st.textContent = "Saqlandi ✓"; loadAi();
        setTimeout(() => { st.textContent = "Saqlandi ✓"; }, 400);
      } catch (err) { st.classList.add("err"); st.textContent = errText(err); }
    });
    $("aiTest").addEventListener("click", async () => {
      const st = $("aiStatusMsg");
      st.classList.remove("err"); st.textContent = "Tekshirilmoqda...";
      try {
        await api("POST", "/api/admin/settings", aiPayload());   // avval kiritilganini saqlaydi
        const r = await api("POST", "/api/admin/settings/test", {});
        if (r.ok) { st.classList.remove("err"); st.textContent = "Ulanish ishlayapti ✓\nJavob: " + r.text; }
        else { st.classList.add("err"); st.textContent = "Ulanmadi: " + r.error; }
        $("aiKey").value = "";
        const s = await api("GET", "/api/admin/settings");
        $("keyInfo").textContent = s.has_key ? `Kalit saqlangan (${s.key_hint}).` : "Kalit hali kiritilmagan.";
      } catch (err) { st.classList.add("err"); st.textContent = errText(err); }
    });
    $("aiClear").addEventListener("click", async () => {
      if (!confirm("API kalit o'chirilsinmi? AI faqat tayyor javoblarga qaytadi.")) return;
      try { await api("POST", "/api/admin/settings", Object.assign(aiPayload(), { api_key: "", clear_key: true })); loadAi(); toast("Kalit o'chirildi"); }
      catch (err) { toast(errText(err)); }
    });
  }

  async function init() {
    bind();
    try {
      const me = await api("GET", "/api/me");
      if (!me.user.is_admin) throw new Error("no");
      state.me = me.user.id;
      $("meName").textContent = me.user.name;
      $("panel").classList.remove("hidden");
      showTab("dash");
    } catch (e) {
      $("denied").classList.remove("hidden");
      if (e && e.status === 401) location.href = "/";
    }
  }
  $("gifPick").addEventListener("click", () => $("gifFiles").click());
  $("gifFiles").addEventListener("change", () => { const fs = Array.from($("gifFiles").files); $("gifFiles").value = ""; uploadGifs(fs); });
  $("gifLib").addEventListener("click", async (e) => {
    const b = e.target.closest(".gdel"); if (!b || !confirm("O'chirilsinmi?")) return;
    try { await api("DELETE", "/api/admin/gifs/" + b.dataset.id); loadGifs(); } catch (er) { toast(errText(er)); }
  });
  init();
})();
