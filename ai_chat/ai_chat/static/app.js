(() => {
  "use strict";

  /* ============ Tillar ============ */
  const LANGS = {
    uz: { name: "O'zbekcha", country: "O'zbekiston", speech: "uz-UZ" },
    en: { name: "English", country: "United Kingdom", speech: "en-US" },
    ru: { name: "Русский", country: "Россия", speech: "ru-RU" },
  };

  const FLAGS = {
    uz: '<svg viewBox="0 0 30 20" preserveAspectRatio="none"><rect width="30" height="20" fill="#fff"/><rect width="30" height="6.2" fill="#0099b5"/><rect y="13.8" width="30" height="6.2" fill="#1eb53a"/><rect y="6.2" width="30" height="0.8" fill="#ce1126"/><rect y="13" width="30" height="0.8" fill="#ce1126"/><circle cx="5.2" cy="3.1" r="2" fill="#fff"/><circle cx="6" cy="3.1" r="1.7" fill="#0099b5"/><g fill="#fff"><circle cx="9" cy="1.5" r=".4"/><circle cx="10.6" cy="1.5" r=".4"/><circle cx="12.2" cy="1.5" r=".4"/><circle cx="9.8" cy="3" r=".4"/><circle cx="11.4" cy="3" r=".4"/><circle cx="10.6" cy="4.5" r=".4"/></g></svg>',
    en: '<svg viewBox="0 0 60 40" preserveAspectRatio="none"><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#c8102e" stroke-width="3"/><path d="M30 0V40M0 20H60" stroke="#fff" stroke-width="13"/><path d="M30 0V40M0 20H60" stroke="#c8102e" stroke-width="8"/></svg>',
    ru: '<svg viewBox="0 0 30 20" preserveAspectRatio="none"><rect width="30" height="20" fill="#fff"/><rect y="6.67" width="30" height="6.67" fill="#0039a6"/><rect y="13.33" width="30" height="6.67" fill="#d52b1e"/></svg>',
  };
  const flag = (code) => `<span class="flag">${FLAGS[code]}</span>`;

  const I18N = {
    uz: {
      authTitle: "AI ga xush kelibsiz", authSub: "Davom etish uchun hisobingizga kiring",
      login: "Kirish", register: "Ro'yxatdan o'tish",
      name: "Ismingiz", email: "Elektron pochta", password: "Parol",
      loginBtn: "Kirish", registerBtn: "Hisob yaratish",
      newProject: "Yangi loyiha", newProjectTitle: "Yangi loyiha", admin: "Admin", recent: "Yaqinda",
      dlBtn: "Yuklab olish", dlTitle: "Ilovani o'rnatish", dlSub: "O'rnatilgach ikonka ekraningizda paydo bo'ladi va ilova alohida oynada ochiladi.", dlNow: "Hozir o'rnatish", dlThis: "Sizning qurilmangiz", dlAndroid: "Telefon (Android)", dlApple: "Apple (iPhone, iPad, Mac)", dlWin: "Windows", dlAndroidSteps: ["Saytni Chrome brauzerida oching", "Yuqori o'ngdagi ⋮ menyuni bosing", "«Ilovani o'rnatish» yoki «Bosh ekranga qo'shish» ni tanlang", "Tasdiqlang: ikonka ekraningizda paydo bo'ladi"], dlAppleSteps: ["iPhone/iPad: saytni Safari'da oching", "Pastdagi «Ulashish» (□↑) tugmasini bosing", "«Bosh ekranga qo'shish» ni tanlab, «Qo'shish» ni bosing", "Mac: Safari → Fayl → «Dock'ka qo'shish» (yoki Chrome/Edge'da manzil qatoridagi o'rnatish belgisi)"], dlWinSteps: ["Saytni Chrome yoki Edge'da oching", "Manzil qatorining o'ng tomonidagi o'rnatish belgisini (⊕) bosing", "Yoki ⋮ menyu → «Saqlash va ulashish» → «Sahifani ilova sifatida o'rnatish»", "«O'rnatish» ni bosing: ikonka Ish stoli va Start menyusida paydo bo'ladi"], dlHttps: "Diqqat: o'rnatish uchun sayt HTTPS (yoki localhost) orqali ochilishi kerak. Hozirgi manzilda brauzer o'rnatishga ruxsat bermaydi.", dlInstalled: "Ilova o'rnatildi ✓", groups: "Guruhlar", newGroup: "Yangi guruh", groupName: "Guruh nomi", addMembers: "A'zolarni qo'shing", addMember: "A'zo qo'shish", searchPh: "Ism yoki pochta bo'yicha qidiring", create: "Yaratish", save: "Saqlash", leave: "Guruhdan chiqish", deleteGroup: "Guruhni o'chirish", members: "a'zo", owner: "ega", noGroups: "Guruhlar yo'q", noMsgs: "Xabarlar yo'q", gPlaceholder: "Xabar yozing...", gHint: "AI javobi uchun xabarga @AI deb yozing", delGroupConfirm: "Guruh o'chirilsinmi? Barcha xabarlar yo'qoladi.", leaveConfirm: "Guruhdan chiqasizmi?", noResults: "Hech kim topilmadi", sys: {"created": "{n} guruhni yaratdi", "added": "{n} qo'shildi", "left": "{n} guruhdan chiqdi", "removed": "{n} guruhdan chiqarildi", "renamed": "Guruh nomi o'zgardi: {n}", "photo": "{n} guruh rasmini o'zgartirdi"}, planFree: "Free", planPremium: "Premium ⭐", planReq: "Salom! Premium tarifga o'tkazishingizni so'rayman.", premiumNote: "Premium'ni admin beradi. So'rov yozing.", micTitle: "Ovozli xabar", recording: "Yozilmoqda… (qayta bosing — yuboriladi)", micDenied: "Mikrofonga ruxsat berilmagan", noMic: "Bu brauzer ovoz yozolmaydi (yoki sayt HTTPS emas)", photoChange: "Rasm qo'yish", photoRemove: "Rasmni olib tashlash", groupSettings: "Guruh sozlamalari", sendFail: "Yuborilmadi", emojiTitle: "Smaylik", emojiFree: "Oddiy smaylik", emojiPremium: "⭐ Premium smaylik", emojiLocked: "Premium smaylik faqat Premium foydalanuvchilar uchun", emojiLockNote: "🔒 Premium kerak", pcBtn: "Ulash", pcTitle: "Kompyuter va telefonni ulash", pcSub: "Qurilmani tanlang: nomini bossangiz ulanadi. Ulangach ovoz bilan boshqarasiz: «Instagramni och», «Google'da ob-havo qidir», «yoz: salom», «enter bos». Faqat shu gapirish oynasi qoladi.", pc_windows: "Windows kompyuter", pc_mac: "Mac (MacBook)", pc_phone: "Telefon", pcDownload: "⬇ Agentni yuklash", pcConnect: "🔗 Ulash", pcStart: "🎙 Boshlash", pcStop: "To'xtatish", pcDisconnect: "Uzish", pcConnected: "Ulangan ✓", pcSearching: "Ulanmoqda…", pcHow: "Qanday ulanadi?", pcOn: "Ulangan", pcNotFound: "Agent topilmadi. Uni yuklab oling va ishga tushiring (qora oyna ochiq tursin), keyin yana «Ulash» ni bosing.", pcNotAllowed: "Agent bu saytga ruxsat bermagan. Agentni shu saytdan yuklab oling (config.json).", pcWrongOs: "Bu boshqa tizim uchun agent ishlayapti. To'g'ri kartani tanlang.", pcDenied: "Ulanish rad etildi", pcDone: "Ulandi! «Boshlash» ni bosing.", pcPhoneOk: "Telefon rejimi yoqildi. «Boshlash» ni bosing.", pcOpenBtn: "↗ {n} ni ochish", pcNoRec: "Bu brauzer ovozni eshitolmaydi (Chrome yoki Edge kerak, sayt HTTPS yoki localhost bo'lsin)", pcAskTitle: "Ulansinmi?", pcAskText: "AI shu kompyuterda sichqoncha va klaviaturani boshqarishiga, sayt va dasturlarni ochishiga ruxsat berasizmi? Ulanishni istalgan payt uzishingiz mumkin.", scanTitle: "Ekran rasmini olaymi?", scanText: "Ish stolini ochib, ekran rasmini olaman va ilovalaringizni (masalan Roblox, Chrome, Telegram) aniqlab olaman. Keyin istalgan payt «Roblox och» desangiz, shu ilova ochiladi. Diqqat: rasm ilovalarni aniqlash uchun ulangan AI modelga yuboriladi va saqlanmaydi. Ekranda maxfiy narsa bo'lsa, avval yopib qo'ying. Yoki o'zingiz skrinshot yuklang.", scanYes: "Ha, ekranni ol", scanUpload: "Rasm yuklash", scanLater: "Keyinroq", scanBusy: "Ilovalar aniqlanyapti…", scanBusyText: "Biroz kuting, ekran rasmi tahlil qilinyapti.", scanReviewTitle: "Topilgan ilovalar", scanReviewText: "Noto'g'risini ✕ bilan olib tashlang yoki o'zingiz qo'shing. Saqlagach «<nom> och» desangiz ochiladi.", scanAddPh: "Ilova nomini yozing", scanAddBtn: "Qo'shish", scanSave: "Saqlash", scanCancel: "Bekor qilish", scanNone: "Ilova topilmadi. Boshqa rasm bilan urinib ko'ring yoki o'zingiz qo'shing.", scanFail: "Ekran rasmini olib bo'lmadi. Agent ishlayotganini tekshiring yoki rasmni o'zingiz yuklang.", scanNoLlm: "AI model ulanmagan (Admin → AI sozlamalari). Ilovalarni aniqlash uchun kerak.", scanSaved: "Saqlandi: {n} ta ilova", scanRescan: "Ilovalarni aniqlash", pcOk: "OK", pcNo: "Yo'q", pcListening: "Eshityapman…", pcHeard: "Eshitdim:", pcExamplesShort: "«Instagramni och» · «to'xta»", pcExamples: "Buyruqlar:\n• «Instagramni och», «YouTube och», «Google'dan Telegramni och»\n• «Google'da ob-havo qidir», «YouTube'da musiqa qidir»\n• «Bloknot och», «kalkulyator och»\n• «yoz: salom dunyo», «enter bos», «yangi tab»\n• «pastga aylantir», «ovozni oshir», «orqaga»\n• «Googlega yoz» → «nima deb yozay?» → aytganingiz yoziladi; yoki «salom deb yoz»\n• «ekranga qayt» (ish stoli), «Telegramni och», «profilga kir»\n• «Instagram profilga kir» (username'ni bir marta aytasiz), «obunachilarni ko'r», «ekranni o'qi»\n• «to'xta» — ovozli boshqaruvni to'xtatadi", pcSteps: {"windows": ["«Agentni yuklash» ni bosing, ZIP ni oching", "Start-AI-Agent.bat ni ikki marta bosing (Python kerak; qora oyna ochiq tursin)", "Bu yerda «Ulash» → OK"], "mac": ["«Agentni yuklash» ni bosing, ZIP ni oching", "Terminalda: python3 pc_agent.py (yoki start-ai-agent.command). Tizim sozlamalari → Maxfiylik → Accessibility'da Terminal'ga ruxsat bering", "Bu yerda «Ulash» → OK"], "phone": ["«Ulash» ni bosing", "Telefonda sichqoncha/klaviaturani boshqarib bo'lmaydi; ovoz bilan «Instagramni och» desangiz, ochish tugmasi chiqadi, bir marta bosasiz", "Mikrofon uchun sayt HTTPS bo'lishi kerak"]}, lessonsBtn: "Darslar", lessonsSub: "Backend, Frontend, dasturlash tillari va Linux — 175 ta dars — hammasi ochiq, qulfsiz. Darsni bosing: tushuntirish, ovozli javob va o'rganish havolalari chiqadi.", lessonsSearch: "Dars qidirish…", lessonsNone: "Dars topilmadi", voiceTitle: "Ovozli suhbat", vListening: "Tinglayapman…", vThinking: "O'ylayapman…", vSpeaking: "Gapiryapman…", vReady: "Ovozli rejim yoqildi", vNoSR: "Brauzer ovozni tinglay olmaydi (Chrome yoki Edge ishlating). Javoblar ovozda o'qiladi.", vDenied: "Mikrofonga ruxsat berilmagan", vNoSpeech: "Ovoz eshitilmadi, ovozli rejim o'chirildi", vNetwork: "Ovozni aniqlash xizmatiga ulanib bo'lmadi", vLangNo: "Bu til uchun ovozni aniqlash qo'llanmaydi", vNoVoice: "Bu tilda ovoz topilmadi, o'xshash ovoz ishlatiladi. Windows: Sozlamalar → Vaqt va til → Nutq → Ovozlar qo'shish", speakTitle: "Ovozda o'qish", adminOpenPanel: "Admin panelni ochish →", myMessages: "Xabarlaringiz va javoblar", adminReplyLabel: "Admin javobi", adminYou: "Siz", noChats: "Hozircha loyihalar yo'q", logout: "Chiqish",
      askAI: "AI dan so'rang", send: "Yuborish", addImage: "Rasm qo'shish",
      welcomeTitle: "Bugun nimani o'rganamiz?", welcomeSub: "Savolingizni yozing yoki «salom» deb boshlang.",
      hintDefault: "Yuborish — Enter, yangi qator — Shift+Enter", hintEnter: "Yuborish uchun Enter tugmasini bosing ↵", hintTap: "Yuborish tugmasini bosing ↑", hintTapDefault: "Yuborish uchun ↑ tugmasini bosing",
      adminTitle: "Adminga xabar", adminPlaceholder: "Xabaringizni yozing...", adminSend: "Yuborish",
      adminSent: "Xabar adminga yuborildi ✓", adminInbox: "Foydalanuvchilar xabarlari", adminEmpty: "Xabarlar yo'q",
      delConfirm: "Bu loyiha o'chirilsinmi?", wait: "Rasm yuklanmoqda, biroz kuting...", maxImages: "Ko'pi bilan 6 ta rasm mumkin",
      errors: {
        name_short: "Ism kamida 2 ta belgidan iborat bo'lsin", email_invalid: "Elektron pochta noto'g'ri",
        pw_short: "Parol kamida 6 ta belgidan iborat bo'lsin", email_taken: "Bu pochta allaqachon ro'yxatdan o'tgan",
        bad_login: "Pochta yoki parol noto'g'ri", fill: "Barcha maydonlarni to'ldiring",
        network: "Internet bilan aloqa yo'q", server_error: "Xatolik yuz berdi, qayta urinib ko'ring",
        bad_image: "Rasmni o'qib bo'lmadi", image_too_large: "Rasm juda katta", empty: "Xabar bo'sh", blocked: "Hisobingiz bloklangan", rate_limited: "Juda tez yozyapsiz, biroz kuting", forbidden: "Ruxsat yo'q", premium_emoji: "Premium smaylik uchun Premium kerak", premium_groups: "Ko'proq guruh uchun Premium kerak", group_name: "Guruh nomi 1–40 belgidan iborat bo'lsin", too_many: "Chegaraga yetdingiz", already_member: "Bu foydalanuvchi allaqachon a'zo",
      },
    },
    en: {
      authTitle: "Welcome to AI", authSub: "Sign in to your account to continue",
      login: "Log in", register: "Sign up",
      name: "Your name", email: "Email", password: "Password",
      loginBtn: "Log in", registerBtn: "Create account",
      newProject: "New project", newProjectTitle: "New project", admin: "Admin", recent: "Recent",
      dlBtn: "Download", dlTitle: "Install the app", dlSub: "Once installed, the icon appears on your screen and the app opens in its own window.", dlNow: "Install now", dlThis: "Your device", dlAndroid: "Phone (Android)", dlApple: "Apple (iPhone, iPad, Mac)", dlWin: "Windows", dlAndroidSteps: ["Open the site in Chrome", "Tap the ⋮ menu at the top right", "Choose “Install app” or “Add to Home screen”", "Confirm: the icon appears on your screen"], dlAppleSteps: ["iPhone/iPad: open the site in Safari", "Tap the Share button (□↑) at the bottom", "Choose “Add to Home Screen”, then tap “Add”", "Mac: Safari → File → “Add to Dock” (or the install icon in the address bar of Chrome/Edge)"], dlWinSteps: ["Open the site in Chrome or Edge", "Click the install icon (⊕) at the right of the address bar", "Or ⋮ menu → “Save and share” → “Install page as app”", "Click “Install”: the icon appears on the Desktop and Start menu"], dlHttps: "Note: to install, the site must be opened over HTTPS (or localhost). On the current address the browser will not allow installing.", dlInstalled: "App installed ✓", groups: "Groups", newGroup: "New group", groupName: "Group name", addMembers: "Add members", addMember: "Add member", searchPh: "Search by name or email", create: "Create", save: "Save", leave: "Leave group", deleteGroup: "Delete group", members: "members", owner: "owner", noGroups: "No groups yet", noMsgs: "No messages", gPlaceholder: "Write a message...", gHint: "Mention @AI in a message to get an AI reply", delGroupConfirm: "Delete this group? All messages will be lost.", leaveConfirm: "Leave this group?", noResults: "Nobody found", sys: {"created": "{n} created the group", "added": "{n} was added", "left": "{n} left the group", "removed": "{n} was removed", "renamed": "Group renamed to {n}", "photo": "{n} changed the group photo"}, planFree: "Free", planPremium: "Premium ⭐", planReq: "Hello! Please upgrade my account to Premium.", premiumNote: "Premium is granted by the admin. Send a request.", micTitle: "Voice message", recording: "Recording… (tap again to send)", micDenied: "Microphone permission denied", noMic: "This browser cannot record audio (or the site is not HTTPS)", photoChange: "Set photo", photoRemove: "Remove photo", groupSettings: "Group settings", sendFail: "Could not send", emojiTitle: "Emoji", emojiFree: "Standard emoji", emojiPremium: "⭐ Premium emoji", emojiLocked: "Premium emoji are for Premium users only", emojiLockNote: "🔒 Premium required", pcBtn: "Connect", pcTitle: "Connect computer and phone", pcSub: "Pick a device: tap its name to connect. Once connected, control by voice: “open Instagram”, “search weather on Google”, “type: hello”, “press enter”. Only the small listening window stays.", pc_windows: "Windows computer", pc_mac: "Mac (MacBook)", pc_phone: "Phone", pcDownload: "⬇ Download agent", pcConnect: "🔗 Connect", pcStart: "🎙 Start", pcStop: "Stop", pcDisconnect: "Disconnect", pcConnected: "Connected ✓", pcSearching: "Connecting…", pcHow: "How to connect?", pcOn: "Connected", pcNotFound: "Agent not found. Download and run it (keep the black window open), then tap “Connect” again.", pcNotAllowed: "The agent does not allow this site. Download the agent from this site (config.json).", pcWrongOs: "An agent for another system is running. Pick the right card.", pcDenied: "Connection declined", pcDone: "Connected! Tap “Start”.", pcPhoneOk: "Phone mode on. Tap “Start”.", pcOpenBtn: "↗ Open {n}", pcNoRec: "This browser cannot listen (use Chrome or Edge; site must be HTTPS or localhost)", pcAskTitle: "Connect?", pcAskText: "Allow the AI to control the mouse and keyboard on this computer and open sites and apps? You can disconnect at any time.", scanTitle: "Take a screenshot?", scanText: "I will show the desktop, take a screenshot and detect your apps (for example Roblox, Chrome, Telegram). After that, saying «open Roblox» at any time will open it. Note: the picture is sent to the connected AI model only to detect the apps and is not stored. Close anything private first. Or upload a screenshot yourself.", scanYes: "Yes, take it", scanUpload: "Upload image", scanLater: "Later", scanBusy: "Detecting apps…", scanBusyText: "Please wait, the screenshot is being analysed.", scanReviewTitle: "Apps found", scanReviewText: "Remove wrong ones with ✕ or add your own. After saving, say «open <name>» to launch.", scanAddPh: "Type an app name", scanAddBtn: "Add", scanSave: "Save", scanCancel: "Cancel", scanNone: "No apps found. Try another image or add them yourself.", scanFail: "Could not take the screenshot. Check that the agent is running or upload an image yourself.", scanNoLlm: "No AI model connected (Admin → AI settings). It is needed to detect apps.", scanSaved: "Saved: {n} apps", scanRescan: "Detect apps", pcOk: "OK", pcNo: "No", pcListening: "Listening…", pcHeard: "Heard:", pcExamplesShort: "“open Instagram” · “stop”", pcExamples: "Commands:\n• “open Instagram”, “open YouTube”, “open Telegram from Google”\n• “search weather on Google”, “search music on YouTube”\n• “open notepad”, “open calculator”\n• “type: hello world”, “press enter”, “new tab”\n• “scroll down”, “volume up”, “back”\n• “write to Google” → “what should I type?” → what you say is typed; or “hello, type it”\n• “go to desktop”, “open Telegram”, “open profile”\n• “open Instagram profile” (say your username once), “check followers”, “read the screen”\n• “stop” — stops voice control", pcSteps: {"windows": ["Tap “Download agent” and unzip", "Double-click Start-AI-Agent.bat (needs Python; keep the black window open)", "Here: “Connect” → OK"], "mac": ["Tap “Download agent” and unzip", "In Terminal: python3 pc_agent.py (or start-ai-agent.command). System Settings → Privacy → Accessibility: allow Terminal", "Here: “Connect” → OK"], "phone": ["Tap “Connect”", "A phone cannot be mouse/keyboard-controlled; say “open Instagram” and an open button appears, tap it once", "The microphone needs the site to be HTTPS"]}, lessonsBtn: "Lessons", lessonsSub: "Backend, Frontend, programming languages and Linux — 175 lessons — all open, nothing locked. Tap a lesson for the explanation, voice answer and learning links.", lessonsSearch: "Search lessons…", lessonsNone: "No lessons found", voiceTitle: "Voice chat", vListening: "Listening…", vThinking: "Thinking…", vSpeaking: "Speaking…", vReady: "Voice mode is on", vNoSR: "This browser cannot listen (use Chrome or Edge). Replies will be read aloud.", vDenied: "Microphone permission denied", vNoSpeech: "No speech heard, voice mode turned off", vNetwork: "Could not reach the speech recognition service", vLangNo: "Speech recognition is not supported for this language", vNoVoice: "No voice found for this language, a similar voice will be used.", speakTitle: "Read aloud", adminOpenPanel: "Open admin panel →", myMessages: "Your messages and replies", adminReplyLabel: "Admin reply", adminYou: "You", noChats: "No projects yet", logout: "Log out",
      askAI: "Ask AI", send: "Send", addImage: "Add image",
      welcomeTitle: "What shall we learn today?", welcomeSub: "Type your question or start with “hello”.",
      hintDefault: "Enter to send, Shift+Enter for a new line", hintEnter: "Press Enter to send ↵", hintTap: "Tap the send button ↑", hintTapDefault: "Tap ↑ to send",
      adminTitle: "Message the admin", adminPlaceholder: "Write your message...", adminSend: "Send",
      adminSent: "Message sent to the admin ✓", adminInbox: "User messages", adminEmpty: "No messages",
      delConfirm: "Delete this project?", wait: "Uploading image, please wait...", maxImages: "Up to 6 images allowed",
      errors: {
        name_short: "Name must be at least 2 characters", email_invalid: "Invalid email",
        pw_short: "Password must be at least 6 characters", email_taken: "This email is already registered",
        bad_login: "Wrong email or password", fill: "Please fill in all fields",
        network: "No connection to the server", server_error: "Something went wrong, please try again",
        bad_image: "Could not read the image", image_too_large: "Image is too large", empty: "Message is empty", blocked: "Your account is blocked", rate_limited: "You are typing too fast, please wait", forbidden: "Not allowed", premium_emoji: "Premium emoji need a Premium plan", premium_groups: "More groups need a Premium plan", group_name: "Group name must be 1–40 characters", too_many: "Limit reached", already_member: "This user is already a member",
      },
    },
    ru: {
      authTitle: "Добро пожаловать в AI", authSub: "Войдите в аккаунт, чтобы продолжить",
      login: "Вход", register: "Регистрация",
      name: "Ваше имя", email: "Эл. почта", password: "Пароль",
      loginBtn: "Войти", registerBtn: "Создать аккаунт",
      newProject: "Новый проект", newProjectTitle: "Новый проект", admin: "Админ", recent: "Недавние",
      dlBtn: "Скачать", dlTitle: "Установить приложение", dlSub: "После установки значок появится на экране, а приложение откроется в отдельном окне.", dlNow: "Установить сейчас", dlThis: "Ваше устройство", dlAndroid: "Телефон (Android)", dlApple: "Apple (iPhone, iPad, Mac)", dlWin: "Windows", dlAndroidSteps: ["Откройте сайт в Chrome", "Нажмите меню ⋮ справа вверху", "Выберите «Установить приложение» или «Добавить на главный экран»", "Подтвердите: значок появится на экране"], dlAppleSteps: ["iPhone/iPad: откройте сайт в Safari", "Нажмите кнопку «Поделиться» (□↑) внизу", "Выберите «На экран Домой», затем «Добавить»", "Mac: Safari → Файл → «Добавить в Dock» (или значок установки в адресной строке Chrome/Edge)"], dlWinSteps: ["Откройте сайт в Chrome или Edge", "Нажмите значок установки (⊕) справа в адресной строке", "Или меню ⋮ → «Сохранить и поделиться» → «Установить страницу как приложение»", "Нажмите «Установить»: значок появится на рабочем столе и в меню «Пуск»"], dlHttps: "Внимание: для установки сайт должен открываться по HTTPS (или localhost). По текущему адресу браузер не разрешит установку.", dlInstalled: "Приложение установлено ✓", groups: "Группы", newGroup: "Новая группа", groupName: "Название группы", addMembers: "Добавьте участников", addMember: "Добавить участника", searchPh: "Поиск по имени или почте", create: "Создать", save: "Сохранить", leave: "Выйти из группы", deleteGroup: "Удалить группу", members: "участн.", owner: "владелец", noGroups: "Групп пока нет", noMsgs: "Нет сообщений", gPlaceholder: "Напишите сообщение...", gHint: "Напишите @AI в сообщении, чтобы получить ответ ИИ", delGroupConfirm: "Удалить группу? Все сообщения будут потеряны.", leaveConfirm: "Выйти из группы?", noResults: "Никого не найдено", sys: {"created": "{n} создал(а) группу", "added": "{n} добавлен(а)", "left": "{n} вышел(ла) из группы", "removed": "{n} удалён(а) из группы", "renamed": "Группа переименована: {n}", "photo": "{n} изменил(а) фото группы"}, planFree: "Free", planPremium: "Premium ⭐", planReq: "Здравствуйте! Прошу перевести мой аккаунт на Premium.", premiumNote: "Premium выдаёт админ. Отправьте запрос.", micTitle: "Голосовое сообщение", recording: "Запись… (нажмите ещё раз — отправить)", micDenied: "Нет доступа к микрофону", noMic: "Браузер не может записывать звук (или сайт не HTTPS)", photoChange: "Установить фото", photoRemove: "Убрать фото", groupSettings: "Настройки группы", sendFail: "Не отправлено", emojiTitle: "Смайлик", emojiFree: "Обычные смайлики", emojiPremium: "⭐ Премиум-смайлики", emojiLocked: "Премиум-смайлики только для Premium", emojiLockNote: "🔒 Нужен Premium", pcBtn: "Подключить", pcTitle: "Подключение компьютера и телефона", pcSub: "Выберите устройство: нажмите на название, и оно подключится. После подключения управляйте голосом: «открой Instagram», «найди погоду в Google», «напечатай: привет», «нажми enter». Остаётся только маленькое окно прослушивания.", pc_windows: "Компьютер Windows", pc_mac: "Mac (MacBook)", pc_phone: "Телефон", pcDownload: "⬇ Скачать агент", pcConnect: "🔗 Подключить", pcStart: "🎙 Начать", pcStop: "Остановить", pcDisconnect: "Отключить", pcConnected: "Подключено ✓", pcSearching: "Подключение…", pcHow: "Как подключить?", pcOn: "Подключено", pcNotFound: "Агент не найден. Скачайте и запустите его (чёрное окно не закрывайте), затем снова нажмите «Подключить».", pcNotAllowed: "Агент не разрешает этот сайт. Скачайте агент с этого сайта (config.json).", pcWrongOs: "Запущен агент для другой системы. Выберите нужную карточку.", pcDenied: "Подключение отклонено", pcDone: "Подключено! Нажмите «Начать».", pcPhoneOk: "Режим телефона включён. Нажмите «Начать».", pcOpenBtn: "↗ Открыть {n}", pcNoRec: "Браузер не умеет слушать (нужен Chrome или Edge; сайт по HTTPS или localhost)", pcAskTitle: "Подключить?", pcAskText: "Разрешить ИИ управлять мышью и клавиатурой на этом компьютере и открывать сайты и программы? Отключить можно в любой момент.", scanTitle: "Сделать снимок экрана?", scanText: "Я покажу рабочий стол, сделаю снимок и определю ваши приложения (например Roblox, Chrome, Telegram). Потом в любой момент скажете «открой Roblox» — и оно откроется. Внимание: снимок отправляется подключённой ИИ-модели только для определения приложений и не сохраняется. Закройте всё личное заранее. Или загрузите скриншот сами.", scanYes: "Да, сделать", scanUpload: "Загрузить фото", scanLater: "Позже", scanBusy: "Определяю приложения…", scanBusyText: "Подождите, снимок анализируется.", scanReviewTitle: "Найденные приложения", scanReviewText: "Уберите лишнее через ✕ или добавьте своё. После сохранения скажите «открой <название>».", scanAddPh: "Название приложения", scanAddBtn: "Добавить", scanSave: "Сохранить", scanCancel: "Отмена", scanNone: "Приложения не найдены. Попробуйте другой снимок или добавьте сами.", scanFail: "Не удалось сделать снимок. Проверьте, что агент запущен, или загрузите фото сами.", scanNoLlm: "ИИ-модель не подключена (Admin → Настройки ИИ). Она нужна для определения приложений.", scanSaved: "Сохранено приложений: {n}", scanRescan: "Определить приложения", pcOk: "OK", pcNo: "Нет", pcListening: "Слушаю…", pcHeard: "Услышал:", pcExamplesShort: "«открой Instagram» · «стоп»", pcExamples: "Команды:\n• «открой Instagram», «открой YouTube», «открой Telegram через Google»\n• «найди погоду в Google», «найди музыку в YouTube»\n• «открой блокнот», «открой калькулятор»\n• «напечатай: привет», «нажми enter», «новая вкладка»\n• «прокрути вниз», «громче», «назад»\n• «Googlega yoz» → «что напечатать?» → сказанное печатается\n• «на рабочий стол», «открой Telegram», «открой профиль»\n• «открой профиль Instagram» (username скажете один раз), «сколько подписчиков», «прочитай экран»\n• «стоп» — остановить голосовое управление", pcSteps: {"windows": ["Нажмите «Скачать агент» и распакуйте ZIP", "Дважды щёлкните Start-AI-Agent.bat (нужен Python; чёрное окно не закрывайте)", "Здесь: «Подключить» → OK"], "mac": ["Нажмите «Скачать агент» и распакуйте ZIP", "В Терминале: python3 pc_agent.py (или start-ai-agent.command). Настройки → Конфиденциальность → Универсальный доступ: разрешите Терминал", "Здесь: «Подключить» → OK"], "phone": ["Нажмите «Подключить»", "Мышью/клавиатурой телефон управлять нельзя; скажите «открой Instagram», появится кнопка, нажмите её один раз", "Для микрофона сайт должен быть по HTTPS"]}, lessonsBtn: "Уроки", lessonsSub: "Backend, Frontend, языки программирования и Linux — 175 уроков — все открыты, без замков. Нажмите на урок: объяснение, голосовой ответ и ссылки для изучения.", lessonsSearch: "Поиск уроков…", lessonsNone: "Уроки не найдены", voiceTitle: "Голосовой чат", vListening: "Слушаю…", vThinking: "Думаю…", vSpeaking: "Говорю…", vReady: "Голосовой режим включён", vNoSR: "Браузер не умеет слушать (используйте Chrome или Edge). Ответы будут озвучены.", vDenied: "Нет доступа к микрофону", vNoSpeech: "Речь не услышана, голосовой режим выключен", vNetwork: "Не удалось подключиться к сервису распознавания речи", vLangNo: "Распознавание речи для этого языка не поддерживается", vNoVoice: "Для этого языка нет голоса, будет использован похожий.", speakTitle: "Озвучить", adminOpenPanel: "Открыть админ-панель →", myMessages: "Ваши сообщения и ответы", adminReplyLabel: "Ответ админа", adminYou: "Вы", noChats: "Проектов пока нет", logout: "Выйти",
      askAI: "Спросить AI", send: "Отправить", addImage: "Добавить фото",
      welcomeTitle: "Чему научимся сегодня?", welcomeSub: "Напишите вопрос или начните со слова «привет».",
      hintDefault: "Enter — отправить, Shift+Enter — новая строка", hintEnter: "Нажмите Enter, чтобы отправить ↵", hintTap: "Нажмите кнопку отправки ↑", hintTapDefault: "Нажмите ↑, чтобы отправить",
      adminTitle: "Написать админу", adminPlaceholder: "Напишите сообщение...", adminSend: "Отправить",
      adminSent: "Сообщение отправлено админу ✓", adminInbox: "Сообщения пользователей", adminEmpty: "Сообщений нет",
      delConfirm: "Удалить этот проект?", wait: "Фото загружается, подождите...", maxImages: "Можно не более 6 фото",
      errors: {
        name_short: "Имя должно быть не короче 2 символов", email_invalid: "Неверная почта",
        pw_short: "Пароль должен быть не короче 6 символов", email_taken: "Эта почта уже зарегистрирована",
        bad_login: "Неверная почта или пароль", fill: "Заполните все поля",
        network: "Нет связи с сервером", server_error: "Произошла ошибка, попробуйте ещё раз",
        bad_image: "Не удалось прочитать изображение", image_too_large: "Изображение слишком большое", empty: "Сообщение пустое", blocked: "Ваш аккаунт заблокирован", rate_limited: "Вы пишете слишком быстро, подождите", forbidden: "Нет доступа", premium_emoji: "Для премиум-смайликов нужен Premium", premium_groups: "Для большего числа групп нужен Premium", group_name: "Название группы: от 1 до 40 символов", too_many: "Достигнут лимит", already_member: "Пользователь уже участник",
      },
    },
  };

  /* ============ Holat ============ */
  const $ = (id) => document.getElementById(id);
  const state = { user: null, chats: [], current: null, lang: "uz", mode: "login", sending: false, pending: [] };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const t = () => I18N[state.lang];
  const hintDefault = () => (coarse ? t().hintTapDefault : t().hintDefault);

  function detectLang() {
    try {
      const saved = localStorage.getItem("ai_lang");
      if (saved && LANGS[saved]) return saved;
    } catch (e) { /* ignore */ }
    const nav = (navigator.language || "uz").slice(0, 2).toLowerCase();
    return LANGS[nav] ? nav : "uz";
  }

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ============ API ============ */
  async function api(method, path, body) {
    let res;
    try {
      res = await fetch(path, {
        method,
        credentials: "same-origin",
        headers: body !== undefined ? { "Content-Type": "application/json" } : {},
        body: body !== undefined ? JSON.stringify(body) : undefined,
      });
    } catch (e) {
      const err = new Error("network"); err.code = "network"; throw err;
    }
    let data = {};
    try { data = await res.json(); } catch (e) { /* bo'sh javob */ }
    if (!res.ok) {
      const err = new Error(data.error || "server_error");
      err.code = data.error || "server_error";
      err.status = res.status;
      if (res.status === 401 && state.user && path !== "/api/login") { showAuth(); }
      throw err;
    }
    return data;
  }
  const errText = (e) => t().errors[e && e.code] || t().errors.server_error;

  /* ============ Markdown (oddiy) ============ */
  function md(src) {
    let s = esc(src);
    const blocks = [];
    s = s.replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    s = s.replace(/```(\w*)\n([\s\S]*?)```/g, (m, lang, code) => { blocks.push(code.replace(/\n$/, "")); return "\u0000" + (blocks.length - 1) + "\u0000"; });
    s = s.replace(/`([^`\n]+)`/g, "<code>$1</code>");
    s = s.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");
    const out = [];
    let inList = false;
    for (const line of s.split("\n")) {
      if (/^- /.test(line)) {
        if (!inList) { out.push("<ul>"); inList = true; }
        out.push("<li>" + line.slice(2) + "</li>");
      } else {
        if (inList) { out.push("</ul>"); inList = false; }
        out.push(line === "" ? '<div class="sp"></div>' : "<div>" + line + "</div>");
      }
    }
    if (inList) out.push("</ul>");
    return out.join("").replace(/\u0000(\d+)\u0000/g, (m, i) => "<pre><code>" + blocks[+i] + "</code></pre>");
  }

  /* ============ Tilni qo'llash ============ */
  function applyI18n() {
    const d = t();
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = d[el.dataset.i18n]; });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => { el.title = d[el.dataset.i18nTitle]; });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = d[el.dataset.i18nPh]; });
    $("input").placeholder = d.askAI;
    if ($("gInput")) $("gInput").placeholder = d.gPlaceholder;
    document.querySelectorAll("[data-steps]").forEach((ol) => { ol.innerHTML = (d.pcSteps[ol.dataset.steps] || []).map((x) => "<li>" + esc(x) + "</li>").join(""); });
    if (typeof pcRender === "function" && $("pcBar")) pcRender();
    renderPlan();
    if (group.cur) $("gHint").textContent = d.gHint;
    $("adminText").placeholder = d.adminPlaceholder;
    $("welcomeTitle").textContent = d.welcomeTitle;
    $("welcomeSub").textContent = d.welcomeSub;
    $("hint").textContent = hintDefault();
    $("authSubmit").textContent = state.mode === "login" ? d.loginBtn : d.registerBtn;
    updateTitle();
    renderChats();
    renderLangMenus();
    window.dispatchEvent(new Event("langchange"));
    if (typeof updateVoiceUI === "function") updateVoiceUI();
  }

  function setLang(code) {
    state.lang = code;
    try { localStorage.setItem("ai_lang", code); } catch (e) { /* ignore */ }
    applyI18n();
    if (typeof onVoiceLangChange === "function") onVoiceLangChange();
  }

  function renderLangMenus() {
    document.querySelectorAll("[data-lang-menu]").forEach((el) => {
      const items = Object.entries(LANGS).map(([k, v]) =>
        `<button class="lang-opt ${k === state.lang ? "active" : ""}" data-code="${k}" type="button">${flag(k)}<span class="names"><b>${v.name}</b><small>${v.country}</small></span></button>`
      ).join("");
      el.innerHTML = `<button class="lang-btn" type="button" aria-haspopup="true">${flag(state.lang)}<span class="lang-name">${LANGS[state.lang].name}</span><span class="caret">▾</span></button><div class="lang-menu hidden">${items}</div>`;
      const menu = el.querySelector(".lang-menu");
      el.querySelector(".lang-btn").addEventListener("click", (ev) => {
        ev.stopPropagation();
        const wasHidden = menu.classList.contains("hidden");
        closeLangMenus();
        if (wasHidden) menu.classList.remove("hidden");
      });
      menu.querySelectorAll(".lang-opt").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.code)));
    });
  }
  function closeLangMenus() { document.querySelectorAll(".lang-menu").forEach((m) => m.classList.add("hidden")); }

  /* ============ Kirish / ro'yxatdan o'tish ============ */
  function showAuth() {
    pcStop(false); leaveGroupView(); clearInterval(group.listTimer); group.list = [];
    state.user = null; state.chats = []; state.current = null;
    $("app").classList.add("hidden");
    $("auth").classList.remove("hidden");
    setMode(state.mode);
  }

  function setMode(mode) {
    state.mode = mode;
    document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === mode));
    document.querySelectorAll(".reg-only").forEach((el) => el.classList.toggle("hidden", mode !== "register"));
    $("fPass").autocomplete = mode === "login" ? "current-password" : "new-password";
    $("authSubmit").textContent = mode === "login" ? t().loginBtn : t().registerBtn;
    $("authError").textContent = "";
  }

  async function submitAuth(ev) {
    ev.preventDefault();
    const name = $("fName").value.trim(), email = $("fEmail").value.trim(), password = $("fPass").value;
    if (!email || !password || (state.mode === "register" && !name)) { $("authError").textContent = t().errors.fill; return; }
    $("authSubmit").disabled = true; $("authError").textContent = "";
    try {
      const data = state.mode === "login"
        ? await api("POST", "/api/login", { email, password })
        : await api("POST", "/api/register", { name, email, password });
      $("fPass").value = "";
      await showApp(data.user);
    } catch (e) {
      $("authError").textContent = errText(e);
    } finally {
      $("authSubmit").disabled = false;
    }
  }

  /* ============ Asosiy ilova ============ */
  async function showApp(user) {
    state.user = user;
    $("auth").classList.add("hidden");
    $("app").classList.remove("hidden");
    $("userName").textContent = user.name;
    $("userEmail").textContent = user.email;
    $("avatar").textContent = user.name.trim().charAt(0).toUpperCase();
    renderPlan();
    newProject();
    try {
      const data = await api("GET", "/api/chats");
      state.chats = data.chats;
    } catch (e) { state.chats = []; }
    renderChats();
    loadGroups(); loadVoiceCfg(); loadPlanInfo();
    clearInterval(group.listTimer);
    group.listTimer = setInterval(() => { if (!document.hidden) { loadGroups(); refreshPlan(); } }, 12000);
    $("input").focus();
  }

  function updateTitle() {
    const ct = $("chatTitle");
    if (group.cur) {
      ct.textContent = group.cur.name + " · " + group.members.length + " " + t().members;
      ct.classList.add("clickable");
      return;
    }
    ct.classList.remove("clickable");
    const c = state.current;
    ct.textContent = c && c.title ? c.title : "AI";
  }

  function renderChats() {
    const list = $("chatList");
    if (!list) return;
    if (!state.chats.length) {
      list.innerHTML = `<div class="empty-list">${esc(t().noChats)}</div>`;
      return;
    }
    list.innerHTML = "";
    state.chats.forEach((c, i) => {
      const row = document.createElement("div");
      row.className = "chat-item" + (state.current && state.current.id === c.id ? " active" : "");
      row.style.animationDelay = Math.min(i, 8) * 30 + "ms";
      const open = document.createElement("button");
      open.className = "open"; open.type = "button";
      open.textContent = c.title || t().newProjectTitle;
      open.addEventListener("click", () => openChat(c.id));
      const del = document.createElement("button");
      del.className = "del"; del.type = "button"; del.textContent = "✕"; del.setAttribute("aria-label", "delete");
      del.addEventListener("click", (ev) => { ev.stopPropagation(); removeChat(c.id); });
      row.append(open, del);
      list.appendChild(row);
    });
  }

  function newProject() {
    leaveGroupView();
    state.current = null;
    $("thread").innerHTML = "";
    $("welcome").classList.remove("hidden");
    clearPending();
    $("input").value = ""; autosize();
    $("hint").textContent = hintDefault();
    updateTitle(); renderChats(); closeSide();
  }

  async function openChat(id) {
    closeSide();
    leaveGroupView();
    if (state.current && state.current.id === id) return;
    try {
      const data = await api("GET", "/api/chats/" + id);
      state.current = data.chat;
      const thread = $("thread");
      thread.innerHTML = "";
      $("welcome").classList.toggle("hidden", data.messages.length > 0);
      data.messages.forEach((m) => thread.appendChild(buildMessage(m)));
      const last = data.messages[data.messages.length - 1];
      if (last && last.role === "assistant" && last.suggestions.length) setChips(last.suggestions);
      clearPending();
      $("hint").textContent = hintDefault();
      updateTitle(); renderChats(); scrollDown();
    } catch (e) { toast(errText(e)); }
  }

  async function removeChat(id) {
    if (!confirm(t().delConfirm)) return;
    try {
      await api("DELETE", "/api/chats/" + id);
      state.chats = state.chats.filter((c) => c.id !== id);
      if (state.current && state.current.id === id) newProject(); else renderChats();
    } catch (e) { toast(errText(e)); }
  }

  /* ============ Xabarlar ============ */
  function buildMessage(m) {
    const row = document.createElement("div");
    row.className = "msg " + (m.role === "user" ? "user" : "ai");
    if (m.role !== "user") {
      const ava = document.createElement("div"); ava.className = "ai-ava"; ava.textContent = "AI"; row.appendChild(ava);
    }
    const bubble = document.createElement("div"); bubble.className = "bubble";
    if (m.images && m.images.length) {
      const wrap = document.createElement("div"); wrap.className = "imgs";
      m.images.forEach((u) => {
        wrap.appendChild(mediaNode(u));
      });
      bubble.appendChild(wrap);
    }
    if (m.text) {
      const body = document.createElement("div"); body.className = "body";
      body.innerHTML = m.role === "user" ? esc(m.text).replace(/\n/g, "<br>") : md(m.text);
      bubble.appendChild(body);
    }
    if (m.role !== "user" && m.text) addSpeakBtn(bubble, m);
    row.appendChild(bubble);
    return row;
  }

  function scrollDown() { const m = $("messages"); m.scrollTo({ top: m.scrollHeight, behavior: "instant" }); }

  function removeChips() { document.querySelectorAll(".chips").forEach((c) => c.remove()); }

  function setChips(suggestions) {
    removeChips();
    if (!suggestions || !suggestions.length) return;
    const box = document.createElement("div"); box.className = "chips";
    suggestions.forEach((s) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "chip"; b.textContent = s.text;
      b.addEventListener("click", () => {
        if (s.key === "lessons") { openLessons(); return; }
        box.querySelectorAll(".chip").forEach((x) => x.classList.remove("picked"));
        b.classList.add("picked");
        const inp = $("input");
        inp.value = s.text; autosize(); inp.focus();
        $("hint").textContent = coarse ? t().hintTap : t().hintEnter;
      });
      box.appendChild(b);
    });
    $("thread").appendChild(box);
    scrollDown();
  }

  function addTyping() {
    const row = document.createElement("div"); row.className = "msg ai";
    row.innerHTML = '<div class="ai-ava">AI</div><div class="bubble"><span class="typing"><i></i><i></i><i></i></span></div>';
    $("thread").appendChild(row); scrollDown();
    return row;
  }

  function typeAnswer(m) {
    return new Promise((resolve) => {
      const row = buildMessage({ role: "assistant", text: "", images: m.images || [] });
      const bubble = row.querySelector(".bubble");
      const body = document.createElement("div"); body.className = "body cursor";
      bubble.appendChild(body);
      $("thread").appendChild(row);
      const text = m.text;
      const finish = () => { body.classList.remove("cursor"); body.innerHTML = md(text); addSpeakBtn(bubble, m); setChips(m.suggestions); scrollDown(); resolve(); };
      if (reduceMotion) { finish(); return; }
      const step = Math.max(2, Math.ceil(text.length / 160));
      let i = 0;
      const timer = setInterval(() => {
        i += step;
        if (i >= text.length) { clearInterval(timer); finish(); return; }
        body.innerHTML = md(text.slice(0, i));
        scrollDown();
      }, 16);
    });
  }

  async function send(opts) {
    opts = opts || {};
    if (state.sending) return null;
    const input = $("input");
    const text = (opts.text !== undefined ? opts.text : input.value).trim();
    if (state.pending.some((p) => p.loading)) { toast(t().wait); return null; }
    const images = state.pending.filter((p) => p.url).map((p) => p.url);
    if (!text && !images.length) return null;

    state.sending = true; $("sendBtn").disabled = true;
    let typing = null;
    let result = null;
    try {
      if (!state.current) {
        const r = await api("POST", "/api/chats", {});
        state.current = r.chat;
        state.chats.unshift(r.chat);
        renderChats();
      }
      $("welcome").classList.add("hidden");
      removeChips();
      $("thread").appendChild(buildMessage({ role: "user", text, images }));
      input.value = ""; autosize(); clearPending();
      $("hint").textContent = hintDefault();
      typing = addTyping();

      const r = await api("POST", `/api/chats/${state.current.id}/message`, { text, images, lang: state.lang, voice: !!opts.voice });
      typing.remove(); typing = null;
      state.current = r.chat;
      const idx = state.chats.findIndex((c) => c.id === r.chat.id);
      if (idx >= 0) state.chats.splice(idx, 1);
      state.chats.unshift(r.chat);
      updateTitle(); renderChats();
      const sp = opts.voice ? speak(r.assistant_message, true) : null;
      await typeAnswer(r.assistant_message);
      if (sp) await sp;
      result = r.assistant_message;
    } catch (e) {
      if (typing) typing.remove();
      toast(errText(e));
    } finally {
      state.sending = false; $("sendBtn").disabled = false;
      if (!coarse && !opts.voice) input.focus();
    }
    return result;
  }

  function autosize() {
    const el = $("input");
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 160) + "px";
  }

  /* ============ Rasm yuklash ============ */
  function clearPending() { state.pending = []; renderPreview(); }

  function renderPreview() {
    const box = $("preview");
    box.innerHTML = "";
    state.pending.forEach((p) => {
      const th = document.createElement("div");
      th.className = "thumb" + (p.loading ? " loading" : "");
      const img = document.createElement("img"); img.src = p.data; img.alt = "";
      const x = document.createElement("button"); x.type = "button"; x.textContent = "✕"; x.setAttribute("aria-label", "remove");
      x.addEventListener("click", () => { state.pending = state.pending.filter((q) => q !== p); renderPreview(); });
      th.append(img, x);
      box.appendChild(th);
    });
  }

  function compress(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const max = 1600;
        const k = Math.min(1, max / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * k)), h = Math.max(1, Math.round(img.height * k));
        const c = document.createElement("canvas"); c.width = w; c.height = h;
        const ctx = c.getContext("2d");
        ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        resolve(c.toDataURL("image/jpeg", 0.86));
      };
      img.onerror = () => { URL.revokeObjectURL(url); const e = new Error("bad_image"); e.code = "bad_image"; reject(e); };
      img.src = url;
    });
  }

  async function addFiles(files) {
    for (const file of files) {
      if (!file.type.startsWith("image/")) continue;
      if (state.pending.length >= 6) { toast(t().maxImages); break; }
      const entry = { data: "", url: "", loading: true };
      try {
        entry.data = await compress(file);
        state.pending.push(entry); renderPreview();
        const r = await api("POST", "/api/upload", { data: entry.data });
        entry.url = r.url; entry.loading = false;
      } catch (e) {
        state.pending = state.pending.filter((q) => q !== entry);
        toast(errText(e));
      }
      renderPreview();
    }
  }

  /* ============ Admin oynasi (adminga yozish va javoblar) ============ */
  async function loadMine() {
    try {
      const r = await api("GET", "/api/messages/mine");
      $("adminList").innerHTML = r.messages.length
        ? r.messages.map((m) => `<div class="admin-item"><small>${esc(t().adminYou)} · ${new Date(m.created * 1000).toLocaleString()}</small><p>${esc(m.text)}</p>` +
            (m.reply ? `<div class="reply"><small>${esc(t().adminReplyLabel)}</small><p>${esc(m.reply)}</p></div>` : "") + `</div>`).join("")
        : `<div class="empty-list">${esc(t().adminEmpty)}</div>`;
    } catch (e) { /* ignore */ }
  }

  const planInfo = { free_emoji: [], premium_emoji: [], img_left: 0, img_on: false };
  async function loadPlanInfo() {
    try { Object.assign(planInfo, await api("GET", "/api/plan-info")); } catch (e) { /* ignore */ }
  }

  function renderPlan() {
    const b = $("planBadge");
    if (!b || !state.user) return;
    const prem = state.user.plan === "premium";
    b.textContent = prem ? t().planPremium : t().planFree;
    b.className = "plan-badge " + (prem ? "premium" : "free");
    b.title = prem ? "" : t().premiumNote;
    $("avatar").classList.toggle("premium", prem);
    $("userName").innerHTML = esc(state.user.name) + (prem ? `<span class="pstar status-mark" title="${esc(statusTxt().title)}">${statusInner(state.user.status)}</span>` : "");
    $("userName").classList.toggle("clickable", prem);
  }

  /* ---------- Telegram kabi emoji-status (Premium) ---------- */
  const isStatusMedia = (v) => typeof v === "string" && v.startsWith("/uploads/");
  const statusInner = (v) => !v ? "⭐" : isStatusMedia(v)
    ? (/\.(mp4|webm)(\?|$)/i.test(v) ? `<video class="status-gif" src="${esc(v)}" autoplay loop muted playsinline></video>` : `<img class="status-gif" src="${esc(v)}" alt="">`)
    : esc(v);
  const STATUS_TXT = {
    uz: { title: "Emoji-status", pick: "Ismingiz yonida ko'rinadigan emojini tanlang", clear: "Olib tashlash (⭐)", ok: "Status o'rnatildi ✓", cleared: "Status olib tashlandi", fail: "Saqlanmadi" },
    en: { title: "Emoji status", pick: "Pick the emoji shown next to your name", clear: "Remove (⭐)", ok: "Status set ✓", cleared: "Status removed", fail: "Not saved" },
    ru: { title: "Эмодзи-статус", pick: "Выберите эмодзи рядом с вашим именем", clear: "Убрать (⭐)", ok: "Статус установлен ✓", cleared: "Статус убран", fail: "Не сохранено" },
  };
  const statusTxt = () => STATUS_TXT[state.lang] || STATUS_TXT.uz;

  const PROFILE_TXT = {
    uz: { title: "Profil", plan: "Tarif", status: "Status (ism yonidagi belgi)", myGifs: "Mening GIFlarim (status qilish uchun bosing)", add: "➕ GIF qo'shish", clear: "Statusni olib tashlash (⭐)", logout: "Chiqish", noGifs: "Hozircha GIF yo'q. «➕ GIF qo'shish» ni bosing.", bad: "Faqat GIF yoki qisqa video (mp4/webm)", big: "Fayl 7 MB dan oshmasin", added: "GIF saqlandi ✓" },
    en: { title: "Profile", plan: "Plan", status: "Status (mark next to your name)", myGifs: "My GIFs (tap to use as status)", add: "➕ Add GIF", clear: "Remove status (⭐)", logout: "Log out", noGifs: "No GIFs yet. Tap “➕ Add GIF”.", bad: "Only GIF or a short video (mp4/webm)", big: "File must be under 7 MB", added: "GIF saved ✓" },
    ru: { title: "Профиль", plan: "Тариф", status: "Статус (значок рядом с именем)", myGifs: "Мои GIF (нажмите, чтобы поставить статус)", add: "➕ Добавить GIF", clear: "Убрать статус (⭐)", logout: "Выйти", noGifs: "Пока нет GIF. Нажмите «➕ Добавить GIF».", bad: "Только GIF или короткое видео (mp4/webm)", big: "Файл не больше 7 МБ", added: "GIF сохранён ✓" },
  };
  async function openProfile() {
    if (!state.user) return;
    const old = $("statusPanel"); if (old) { old.remove(); return; }
    const prem = state.user.plan === "premium";
    const px = PROFILE_TXT[state.lang] || PROFILE_TXT.uz, tx = statusTxt();
    if (prem) { try { await loadPlanInfo(); } catch (e) { /* ignore */ } }
    const pn = document.createElement("div"); pn.id = "statusPanel"; pn.className = "profile-panel glass";
    const draw = async () => {
      let gifs = [];
      if (prem) { try { gifs = ((await api("GET", "/api/gifs")).gifs || []).filter((g) => g.local); } catch (e) { /* ignore */ } }
      const list = (planInfo.premium_emoji || []).concat(planInfo.free_emoji || []);
      const cur = state.user.status || "";
      pn.innerHTML = `<div class="status-head"><b>${esc(px.title)}</b><button type="button" class="icon-btn" data-x="1" aria-label="close">✕</button></div>` +
        `<div class="profile-head"><div class="avatar ${prem ? "premium" : ""}">${esc(state.user.name.trim().charAt(0).toUpperCase())}</div>` +
        `<div class="pinfo"><b>${esc(state.user.name)}${prem ? `<span class="pstar">${statusInner(cur)}</span>` : ""}</b><small>${esc(state.user.email)}</small><br><small>${esc(px.plan)}: ${esc(prem ? t().planPremium : t().planFree)}</small></div></div>` +
        (prem ? `<div class="profile-sec">${esc(tx.pick)}</div><div class="emoji-grid">${list.map((e) => `<button type="button" data-e="${e}">${e}</button>`).join("")}</div>` +
          `<div class="profile-sec">${esc(px.myGifs)}</div>` +
          `<div class="profile-gifs">${gifs.map((g) => `<button type="button" data-g="${esc(g.url)}" class="${cur === g.url ? "on" : ""}">${g.kind === "video" ? `<video src="${esc(g.url)}" muted loop autoplay playsinline></video>` : `<img src="${esc(g.url)}" alt="">`}</button>`).join("") || `<small>${esc(px.noGifs)}</small>`}</div>` +
          `<div class="profile-actions"><button type="button" data-add="1">${esc(px.add)}</button><button type="button" data-e="">${esc(px.clear)}</button></div>` +
          `<input type="file" data-file="1" accept="image/gif,video/mp4,video/webm" hidden>` : `<div class="status-sub">${esc(t().premiumNote)}</div>`) +
        `<div class="profile-actions"><button type="button" data-out="1">${esc(px.logout)}</button></div>`;
    };
    const setStatus = async (v) => {
      try {
        const r = await api("POST", "/api/me/status", { emoji: v });
        state.user.status = r.status; renderPlan(); toast(r.status ? tx.ok : tx.cleared); draw();
      } catch (e) { toast(errText(e) || tx.fail); }
    };
    pn.addEventListener("click", async (ev) => {
      if (ev.target.closest("[data-x]")) { pn.remove(); return; }
      if (ev.target.closest("[data-out]")) { pn.remove(); $("logoutBtn").click(); return; }
      if (ev.target.closest("[data-add]")) { pn.querySelector("[data-file]").click(); return; }
      const g = ev.target.closest("button[data-g]"); if (g) { setStatus(g.dataset.g); return; }
      const b = ev.target.closest("button[data-e]"); if (b) setStatus(b.dataset.e);
    });
    pn.addEventListener("change", async (ev) => {
      const inp = ev.target.closest("[data-file]"); if (!inp) return;
      const f = inp.files[0]; inp.value = ""; if (!f) return;
      if (!/^(image\/gif|video\/(mp4|webm))$/.test(f.type)) { toast(px.bad); return; }
      if (f.size > 7.5 * 1024 * 1024) { toast(px.big); return; }
      try {
        const data = await new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = rej; fr.readAsDataURL(f); });
        await api("POST", "/api/me/gifs", { data }); toast(px.added); draw();
      } catch (e) { toast(errText(e) || tx.fail); }
    });
    document.body.appendChild(pn);
    await draw();
    setTimeout(() => document.addEventListener("click", function off(ev) {
      if (!pn.isConnected) { document.removeEventListener("click", off); return; }
      if (!pn.contains(ev.target) && !ev.target.closest(".user-chip")) { pn.remove(); document.removeEventListener("click", off); }
    }), 0);
  }
  const openStatusPicker = openProfile;

  const isVideoUrl = (u) => /\.(mp4|webm)(\?|$)/i.test(u || "");
  function mediaNode(u, cls) {
    if (isVideoUrl(u)) {
      const v = document.createElement("video");
      v.src = u; v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true; v.className = (cls || "") + " gifvid";
      v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.preload = "auto";
      v.addEventListener("click", () => window.open(u, "_blank", "noopener"));
      return v;
    }
    const img = document.createElement("img"); img.src = u; img.alt = ""; img.loading = "lazy"; if (cls) img.className = cls;
    img.addEventListener("click", () => window.open(u, "_blank", "noopener"));
    return img;
  }
  const statusMark = (m) => (m.plan === "premium" ? `<span class="pstar">${statusInner(m.status)}</span>` : "");

  async function refreshPlan() {
    try { const r = await api("GET", "/api/me"); if (r.user && state.user && (r.user.plan !== state.user.plan || (r.user.status || "") !== (state.user.status || ""))) { state.user.plan = r.user.plan; state.user.status = r.user.status || ""; renderPlan(); renderEmoji(); } } catch (e) { /* ignore */ }
  }

  function openAdmin() {
    closeSide();
    $("adminText").value = ""; $("adminStatus").textContent = ""; $("adminStatus").classList.remove("err");
    $("adminModal").classList.remove("hidden");
    $("adminPanelLink").classList.toggle("hidden", !state.user.is_admin);
    loadMine();
    $("adminText").focus();
  }

  async function sendAdmin() {
    const text = $("adminText").value.trim();
    const st = $("adminStatus");
    if (!text) return;
    try {
      await api("POST", "/api/admin/messages", { text });
      st.classList.remove("err"); st.textContent = t().adminSent; $("adminText").value = "";
      loadMine();
    } catch (e) { st.classList.add("err"); st.textContent = errText(e); }
  }

  /* ============ Ovoz: AI gapiradi va tinglaydi (brauzerning o'z imkoniyati) ============ */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const synth = window.speechSynthesis;
  const voice = { on: false, rec: null, state: "off", silent: 0, err: "" };
  let voices = [];
  let speakToken = 0;
  let speakingNow = false;
  const warnedVoice = {};
  const voiceCfg = { server: false, sheva: [] };

  async function loadVoiceCfg() {
    try { const r = await api("GET", "/api/voice-config"); voiceCfg.server = !!r.server; voiceCfg.sheva = r.sheva || []; } catch (e) { /* ignore */ }
  }

  // Sheva lug'ati: admin belgilagan so'zlar ovozda boshqacha (so'zlashuv shevasida) aytiladi
  function applySheva(text) {
    if (state.lang !== "uz" || !voiceCfg.sheva.length) return text;
    let out = text;
    voiceCfg.sheva.forEach(([a, b]) => {
      if (!a) return;
      const rx = new RegExp("(^|[^\\p{L}\\p{N}'’ʻʼ])" + a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\p{L}\\p{N}])", "giu");
      out = out.replace(rx, (m0, pre) => pre + b);
    });
    return out;
  }

  function loadVoices() { if (synth) voices = synth.getVoices() || []; }
  if (synth) {
    loadVoices();
    if (synth.addEventListener) synth.addEventListener("voiceschanged", loadVoices);
  }

  const normLang = (l) => String(l || "").toLowerCase().replace("_", "-");

  const FEMALE_RE = /female|zira|hazel|aria|jenny|samantha|susan|emel|irina|svetlana|ekaterina|yelda|madina|sevil|nova|karen|moira|tessa|fiona|victoria|zoe|libby|sonia|emma|ava|michelle|katja|anna|elena|milena/i;
  const MALE_RE = /(^|[^a-z])male|david|mark|guy|ryan|george|daniel|james|alex|tolga|pavel|dmitry|dmitri|yuri|ivan|sardor|eric|brian|thomas|fred|christopher|davis|andrew|jorge|oliver|ahmet|cem|maxim|filipp|aleksandr/i;

  function pickVoice(code) {
    const base = LANGS[code].speech;
    const byPrefix = (p) => voices.filter((v) => normLang(v.lang).startsWith(p));
    let list = byPrefix(base.slice(0, 2));
    let fallback = false;
    if (!list.length && code === "uz") { list = byPrefix("tr"); fallback = list.length > 0; }  // lotin yozuvi turkcha ovozda yaxshiroq o'qiladi
    if (!list.length) return { voice: null, lang: base, fallback: false };
    const males = list.filter((v) => MALE_RE.test(v.name) && !FEMALE_RE.test(v.name));   // erkak ovozi birinchi
    const pool = males.length ? males : list;
    const best = pool.find((v) => /natural|online/i.test(v.name)) || pool.find((v) => /google/i.test(v.name))
      || pool.find((v) => normLang(v.lang) === normLang(base)) || pool[0];
    return { voice: best, lang: best.lang, fallback };
  }

  function stripForSpeech(text) {
    let s = String(text || "").split("\u{1F517}")[0];
    s = s.replace(/```[\s\S]*?```/g, " ")
      .replace(/\[([^\]\n]*)\]\([^)\s]*\)/g, "$1")
      .replace(/`([^`]*)`/g, (m, c) => (/[(){}\[\]<>=;/\\.:$#@|]/.test(c) ? " " : c))
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, "")
      .replace(/https?:\/\/\S+/g, " ")
      .replace(/<[^>\n]*>/g, " ").replace(/\{[^}\n]*\}/g, " ")
      .replace(/\*\*/g, "")
      .replace(/^\s*[-•]\s+/gm, "")
      .replace(/\bF(\d+)\./g, "Frontend $1.")
      .replace(/C\+\+/g, "C plyus plyus").replace(/C#/g, "C diyez")
      .replace(/([^.!?…:\s])[ \t]*\n+/g, "$1. ")
      .replace(/[_*|]/g, " ");
    const P = "\"'«»“”„.,:;!?-–—•()";
    const bad = /[(){}\[\]<>=@#$;\\^~]|::/;
    s = s.split(/\s+/).filter((tok) => {
      let a = 0, b = tok.length;
      while (a < b && P.includes(tok[a])) a++;
      while (b > a && P.includes(tok[b - 1])) b--;
      return !bad.test(tok.slice(a, b));
    }).join(" ");
    return s.replace(/→/g, ", keyin ").replace(/←/g, " ").replace(/&/g, " va ").replace(/%/g, " foiz")
      .replace(/[—–]/g, ", ").replace(/\+/g, " plyus ").replace(/\//g, " ")
      .replace(/([\p{L}])\.(?=\p{L})/gu, "$1 ")
      .replace(/\(\s*\)/g, " ").replace(/\s+([,.!?;:])/g, "$1").replace(/[,.]{2,}/g, ".")
      .replace(/\s+/g, " ").trim();
  }

  function chunkText(text, max) {
    const parts = text.match(/[^.!?…]+[.!?…]*\s*/g) || [text];
    const out = [];
    let cur = "";
    parts.forEach((p) => {
      if ((cur + p).length > max && cur) { out.push(cur.trim()); cur = ""; }
      cur += p;
      while (cur.length > max) { out.push(cur.slice(0, max)); cur = cur.slice(max); }
    });
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  function firstSentences(text, n, maxLen) {
    const parts = text.match(/[^.!?…]+[.!?…]*\s*/g) || [text];
    let out = "";
    for (let i = 0; i < parts.length && i < n; i++) {
      if ((out + parts[i]).length > maxLen && out) break;
      out += parts[i];
    }
    return (out || text).slice(0, maxLen).trim();
  }

  let ttsStop = null;
  const ttsAudio = new Audio();
  const SILENT_WAV = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=";

  function stopSpeaking() {
    speakToken++;
    speakingNow = false;
    if (ttsStop) { const f = ttsStop; ttsStop = null; f(); }
    try { ttsAudio.pause(); } catch (e) { /* ignore */ }
    if (synth) { try { synth.cancel(); } catch (e) { /* ignore */ } }
  }

  function playBlob(blob) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(blob);
      const cleanup = () => { URL.revokeObjectURL(url); ttsAudio.onended = null; ttsAudio.onerror = null; ttsStop = null; };
      ttsStop = () => { cleanup(); resolve(); };
      ttsAudio.onended = () => { cleanup(); resolve(); };
      ttsAudio.onerror = () => { cleanup(); reject(new Error("play")); };
      ttsAudio.src = url;
      const p = ttsAudio.play();
      if (p && p.catch) p.catch((e) => { cleanup(); reject(e); });
    });
  }

  async function fetchTts(body) {
    const res = await fetch("/api/tts", {
      method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error("tts " + res.status);
    return res.blob();
  }

  function speakBrowser(txt, my) {
    return new Promise((resolve) => {
      const pv = pickVoice(state.lang);
      if ((!pv.voice || pv.fallback) && !warnedVoice[state.lang] && state.lang === "uz") {
        warnedVoice[state.lang] = true; toast(t().vNoVoice);
      }
      const chunks = chunkText(txt, 170);
      let i = 0;
      const next = () => {
        if (my !== speakToken || i >= chunks.length) { resolve(); return; }
        const u = new SpeechSynthesisUtterance(chunks[i++]);
        u.lang = pv.lang;
        if (pv.voice) u.voice = pv.voice;
        u.pitch = 1.3;    // yoshroq (o'g'il bola) ohang
        u.rate = 1;
        u.onend = next;
        u.onerror = () => resolve();
        synth.speak(u);
      };
      next();
    });
  }

  async function speak(m, short) {
    if (!synth && !voiceCfg.server) return;
    stopSpeaking();
    const my = ++speakToken;
    let txt = stripForSpeech(m.text);
    const full = !!(m.voice && m.kb_id);        // bilim bazasida "ovozga qo'shilgan" javob: to'liq o'qiladi
    if (m.kind === "smalltalk") {
      const q = txt.indexOf("?");
      if (q > 0) txt = txt.slice(0, q + 1);
    } else if (short && !full) {
      txt = firstSentences(txt, 3, 420);
    } else {
      txt = txt.slice(0, 1500);
    }
    if (!txt) return;
    txt = applySheva(txt);
    speakingNow = true;
    if (voice.on) setVState("speaking");
    try {
      if (voiceCfg.server) {
        try {
          const blob = await fetchTts(full ? { kb: m.kb_id, lang: state.lang } : { text: txt, lang: state.lang });
          if (my !== speakToken) return;
          await playBlob(blob);
          return;
        } catch (e) { if (my !== speakToken) return; /* server ovozi ishlamadi: brauzer ovoziga o'tamiz */ }
      }
      if (synth) await speakBrowser(txt, my);
    } finally {
      if (my === speakToken) {
        speakingNow = false;
        if (voice.on && voice.state === "speaking") setVState("thinking");
      }
    }
  }

  function addSpeakBtn(bubble, m) {
    if (!synth || !m.text || bubble.querySelector(".tts")) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "tts"; b.title = t().speakTitle; b.setAttribute("aria-label", t().speakTitle);
    b.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M4 9v6h4l5 4V5L8 9H4z M16 9a4 4 0 010 6 M18.5 6.5a8 8 0 010 11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
    b.addEventListener("click", () => {
      if (speakingNow) { stopSpeaking(); if (voice.on && voice.state === "speaking") setVState("thinking"); return; }
      speak(m, false);
    });
    bubble.appendChild(b);
  }

  function setVState(st) {
    voice.state = st;
    updateVoiceUI();
  }

  function updateVoiceUI() {
    const btn = $("voiceBtn"), label = $("voiceLabel");
    if (!btn) return;
    btn.className = "voice-btn" + (voice.on ? " on " + voice.state : "");
    const texts = { listening: t().vListening, thinking: t().vThinking, speaking: t().vSpeaking, ready: t().vReady };
    const txt = voice.on ? (texts[voice.state] || "") : "";
    label.textContent = txt;
    label.classList.toggle("hidden", !txt);
    btn.title = t().voiceTitle;
  }

  function stopRec() {
    const rec = voice.rec;
    voice.rec = null;
    if (rec) { try { rec.abort(); } catch (e) { /* ignore */ } }
  }

  function stopVoice() {
    voice.on = false;
    stopRec();
    stopSpeaking();
    voice.state = "off";
    updateVoiceUI();
  }

  function listen() {
    if (!voice.on) return;
    if (!SR) { setVState("ready"); return; }
    stopRec();
    const rec = new SR();
    voice.rec = rec;
    rec.lang = LANGS[state.lang].speech;
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    let finalText = "";
    voice.err = "";
    rec.onstart = () => { if (voice.rec === rec) setVState("listening"); };
    rec.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalText += r[0].transcript; else interim += r[0].transcript;
      }
      $("input").value = (finalText + " " + interim).trim(); autosize();
    };
    rec.onerror = (e) => { if (voice.rec === rec) voice.err = e.error || ""; };
    rec.onend = async () => {
      if (voice.rec !== rec) return;            // to'xtatilgan yoki almashtirilgan
      voice.rec = null;
      if (!voice.on) return;
      const err = voice.err; voice.err = "";
      if (err === "not-allowed" || err === "service-not-allowed") { toast(t().vDenied); stopVoice(); return; }
      if (err === "language-not-supported") { toast(t().vLangNo); stopVoice(); return; }
      if (err === "network") { toast(t().vNetwork); stopVoice(); return; }
      const heard = (finalText || $("input").value).trim();
      if (!heard) {
        voice.silent++;
        if (voice.silent >= 3) { toast(t().vNoSpeech); stopVoice(); return; }
        listen();
        return;
      }
      voice.silent = 0;
      setVState("thinking");
      const m = await send({ text: heard, voice: true });
      if (!voice.on) return;
      if (!m) { stopVoice(); return; }
      listen();
    };
    try { rec.start(); } catch (e) { stopVoice(); }
  }

  function startVoice() {
    if (!SR && !synth) { toast(t().vNoSR); return; }
    voice.on = true; voice.silent = 0;
    if (synth) { try { synth.speak(new SpeechSynthesisUtterance("")); } catch (e) { /* ovozni ochish uchun */ } }
    try { ttsAudio.src = SILENT_WAV; const pr = ttsAudio.play(); if (pr && pr.catch) pr.catch(() => {}); } catch (e) { /* ignore */ }
    if (!SR) toast(t().vNoSR);
    setVState("ready");
    listen();
  }

  function onVoiceBtn() {
    if (!voice.on) { startVoice(); return; }
    if (voice.state === "speaking") { stopSpeaking(); return; }   // gapini bo'lib, o'zi tinglashga o'tadi
    stopVoice();
  }

  function onVoiceLangChange() {
    if (!voice.on) return;
    stopRec(); stopSpeaking();
    if (!state.sending) listen();
  }

  /* ============ O'rnatish (Yuklab olish: telefon, Windows, Apple) ============ */
  let installEvt = null;
  const isStandalone = () => (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;

  function platformKey() {
    const ua = navigator.userAgent || "";
    const plat = navigator.platform || "";
    if (/iPhone|iPad|iPod/i.test(ua) || (/Mac/i.test(plat) && navigator.maxTouchPoints > 1)) return "apple";
    if (/Android/i.test(ua)) return "android";
    if (/Mac/i.test(plat)) return "apple";
    return "windows";
  }

  function openInstall() {
    const d = t();
    const cur = platformKey();
    const all = [["android", "📱", d.dlAndroid, d.dlAndroidSteps], ["apple", "🍎", d.dlApple, d.dlAppleSteps], ["windows", "💻", d.dlWin, d.dlWinSteps]];
    all.sort((a, b) => (b[0] === cur) - (a[0] === cur));
    $("installCards").innerHTML = all.map(([k, ic, title, steps]) =>
      `<div class="os-card${k === cur ? " active" : ""}"><div class="os-head"><span class="os-ic">${ic}</span><b>${esc(title)}</b>` +
      (k === cur ? `<span class="tag-now">${esc(d.dlThis)}</span>` : "") + `</div>` +
      (k === cur && installEvt ? `<button type="button" class="btn-primary os-install" data-act="install">${esc(d.dlNow)}</button>` : "") +
      `<ol>${steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol></div>`).join("");
    $("installNote").textContent = d.dlHttps;
    $("installNote").classList.toggle("hidden", !!window.isSecureContext);
    $("installModal").classList.remove("hidden");
  }

  function bindInstall() {
    window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvt = e; });
    window.addEventListener("appinstalled", () => {
      installEvt = null; $("installModal").classList.add("hidden"); $("dlBtn").classList.add("hidden"); toast(t().dlInstalled);
    });
    $("dlBtn").addEventListener("click", openInstall);
    $("installClose").addEventListener("click", () => $("installModal").classList.add("hidden"));
    $("installModal").addEventListener("click", async (e) => {
      if (e.target === $("installModal")) { $("installModal").classList.add("hidden"); return; }
      if (e.target.closest("[data-act='install']") && installEvt) {
        const ev = installEvt; installEvt = null;
        try { ev.prompt(); await ev.userChoice; } catch (err) { /* ignore */ }
        $("installModal").classList.add("hidden");
      }
    });
    if (isStandalone()) $("dlBtn").classList.add("hidden");
    if ("serviceWorker" in navigator && window.isSecureContext) navigator.serviceWorker.register("/sw.js").catch(() => { /* ignore */ });
  }

  /* ============ Guruhlar (Telegram'ga o'xshash) ============ */
  const GCOLORS = ["#7c5cff", "#22d3ee", "#ff5fa2", "#34d399", "#fbbf24", "#fb7185", "#60a5fa", "#a78bfa"];
  const gcolor = (id) => GCOLORS[Math.abs(Number(id) || 0) % GCOLORS.length];
  const gAva = (g, cls) => g.photo
    ? `<span class="g-ava ${cls || ""}" style="background-image:url('${esc(g.photo)}')"></span>`
    : `<span class="g-ava ${cls || ""}" style="background:${gcolor(g.id)}">${esc(g.name.charAt(0).toUpperCase())}</span>`;
  const group = { list: [], cur: null, members: [], lastId: 0, seen: new Set(), timer: null, listTimer: null, sending: false, picked: [] };

  function sysText(code) {
    const i = String(code).indexOf(":");
    const type = i < 0 ? String(code) : code.slice(0, i);
    const name = i < 0 ? "" : code.slice(i + 1);
    return ((t().sys || {})[type] || "{n}").replace("{n}", name);
  }

  async function loadGroups() {
    if (!state.user) return;
    try { const r = await api("GET", "/api/groups"); group.list = r.groups; renderGroups(); } catch (e) { /* ignore */ }
  }

  function renderGroups() {
    const box = $("groupList");
    if (!box) return;
    if (!group.list.length) { box.innerHTML = `<div class="empty-list">${esc(t().noGroups)}</div>`; return; }
    box.innerHTML = "";
    group.list.forEach((g) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "group-item" + (group.cur && group.cur.id === g.id ? " active" : "");
      const last = g.last_text ? esc((g.last_name || "") + ": " + g.last_text.replace(/\s+/g, " ").slice(0, 40)) : esc(t().noMsgs);
      const unread = g.unread && !(group.cur && group.cur.id === g.id) ? `<span class="g-badge">${g.unread}</span>` : "";
      b.innerHTML = `${gAva(g)}<span class="g-main"><b>${esc(g.name)}</b><small>${last}</small></span>${unread}`;
      b.addEventListener("click", () => openGroup(g.id));
      box.appendChild(b);
    });
  }

  function setGroupView(on) {
    $("app").classList.toggle("in-group", on);
    $("messages").classList.toggle("hidden", on);
    $("composerWrap").classList.toggle("hidden", on);
    $("gMessages").classList.toggle("hidden", !on);
    $("gSettings").classList.toggle("hidden", !on);
    $("gComposerWrap").classList.toggle("hidden", !on);
  }

  function leaveGroupView() {
    if (rec.mr && rec.mr.state === "recording") stopRec(true);
    if (!group.cur) return;
    clearInterval(group.timer); group.timer = null;
    group.cur = null; group.members = [];
    setGroupView(false); updateTitle(); renderGroups();
  }

  function buildGroupMsg(m) {
    const row = document.createElement("div");
    if (m.kind === "system") { row.className = "gsys"; row.textContent = sysText(m.text); return row; }
    const mine = m.kind === "user" && m.user_id === state.user.id;
    const isAi = m.kind === "ai";
    row.className = "msg gmsg " + (mine ? "user" : "ai");
    if (!mine) {
      const ava = document.createElement("div");
      ava.className = "ai-ava";
      if (isAi) ava.textContent = "AI"; else { ava.style.background = gcolor(m.user_id); ava.textContent = (m.name || "?").charAt(0).toUpperCase(); }
      row.appendChild(ava);
    }
    const time = new Date(m.created * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.innerHTML = (mine ? "" : `<div class="g-name" style="color:${isAi ? "var(--accent2)" : gcolor(m.user_id)}">${esc(m.name)}${statusMark(m)}</div>`) +
      (m.atype === "video" ? `<video class="gimg gvid gifvid" src="${esc(m.attach)}" autoplay loop muted playsinline></video>` : "") +
      (m.atype === "image" ? `<img class="gimg" src="${esc(m.attach)}" alt="" loading="lazy">` : "") +
      (m.atype === "audio" ? `<audio controls preload="metadata" src="${esc(m.attach)}"></audio>` : "") +
      (m.text ? `<div class="body">${isAi ? md(m.text) : esc(m.text).replace(/\n/g, "<br>")}</div>` : "") + `<div class="g-time">${time}</div>`;
    row.appendChild(bubble);
    return row;
  }

  function scrollGroup() { const m = $("gMessages"); m.scrollTo({ top: m.scrollHeight, behavior: "instant" }); }

  function appendGroupMsgs(msgs, force) {
    const box = $("gMessages");
    const near = force || box.scrollHeight - box.scrollTop - box.clientHeight < 140;
    let added = 0;
    msgs.forEach((m) => {
      if (group.seen.has(m.id)) return;
      group.seen.add(m.id); group.lastId = Math.max(group.lastId, m.id);
      $("gThread").appendChild(buildGroupMsg(m)); added++;
    });
    if (added && near) scrollGroup();
  }

  async function openGroup(id) {
    closeSide(); stopVoice();
    try {
      const r = await api("GET", "/api/groups/" + id);
      group.cur = r.group; group.members = r.members; group.seen = new Set(); group.lastId = 0;
      state.current = null; renderChats();
      $("gThread").innerHTML = "";
      setGroupView(true);
      appendGroupMsgs(r.messages, true);
      $("gHint").textContent = t().gHint;
      updateTitle(); renderGroups(); loadGroups();
      clearInterval(group.timer); group.timer = setInterval(pollGroup, 2500);
      if (!coarse) $("gInput").focus();
    } catch (e) { toast(errText(e)); }
  }

  async function pollGroup() {
    if (!group.cur || document.hidden) return;
    const id = group.cur.id;
    try {
      const r = await api("GET", `/api/groups/${id}/messages?after=${group.lastId}`);
      if (group.cur && group.cur.id === id) appendGroupMsgs(r.messages);
    } catch (e) { /* ignore */ }
  }

  function autosizeG() { const el = $("gInput"); el.style.height = "auto"; el.style.height = Math.min(el.scrollHeight, 140) + "px"; }

  async function sendGroup() {
    const input = $("gInput");
    const text = input.value.trim();
    if (!text || !group.cur || group.sending) return;
    group.sending = true; $("gSend").disabled = true;
    input.value = ""; autosizeG();
    let typing = null;
    if (/(^|\s)@ai\b/i.test(text)) {
      typing = document.createElement("div"); typing.className = "msg ai";
      typing.innerHTML = '<div class="ai-ava">AI</div><div class="bubble"><span class="typing"><i></i><i></i><i></i></span></div>';
    }
    try {
      const r = await api("POST", `/api/groups/${group.cur.id}/messages`, { text, lang: state.lang });
      appendGroupMsgs(r.messages, true);
      loadGroups();
    } catch (e) { toast(errText(e)); input.value = text; autosizeG(); }
    finally { group.sending = false; $("gSend").disabled = false; if (typing && typing.parentNode) typing.remove(); if (!coarse) input.focus(); }
    return typing;
  }

  async function postGroup(payload) {
    const r = await api("POST", `/api/groups/${group.cur.id}/messages`, Object.assign({ lang: state.lang }, payload));
    appendGroupMsgs(r.messages, true); loadGroups();
  }

  async function sendGroupFile(file) {
    if (!file || !group.cur) return;
    try {
      const data = await compress(file);
      const up = await api("POST", "/api/upload", { data });
      await postGroup({ attach: up.url, text: $("gInput").value.trim() });
      $("gInput").value = ""; autosizeG();
    } catch (e) { toast(errText(e)); }
  }

  const rec = { mr: null, chunks: [], stream: null, t0: 0, timer: null, cancel: false };

  function recUi(on) {
    $("gRecBar").classList.toggle("hidden", !on);
    $("gComposer").classList.toggle("hidden", on && false);
    $("gMic").classList.toggle("recording", on);
    if (!on) { clearInterval(rec.timer); rec.timer = null; $("gRecTime").textContent = "0:00"; }
  }

  async function startRec() {
    if (!navigator.mediaDevices || !window.MediaRecorder || !window.isSecureContext) { toast(t().noMic); return; }
    try { rec.stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch (e) { toast(t().micDenied); return; }
    const types = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"];
    const mime = types.find((x) => MediaRecorder.isTypeSupported(x)) || "";
    rec.chunks = []; rec.cancel = false;
    rec.mr = new MediaRecorder(rec.stream, mime ? { mimeType: mime } : undefined);
    rec.mr.ondataavailable = (e) => { if (e.data && e.data.size) rec.chunks.push(e.data); };
    rec.mr.onstop = onRecStop;
    rec.mr.start();
    rec.t0 = Date.now();
    $("gRecText").textContent = t().recording;
    recUi(true);
    rec.timer = setInterval(() => {
      const s = Math.floor((Date.now() - rec.t0) / 1000);
      $("gRecTime").textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
      if (s >= 120) stopRec(false);
    }, 250);
  }

  function stopRec(cancel) {
    rec.cancel = !!cancel;
    if (rec.mr && rec.mr.state !== "inactive") rec.mr.stop(); else recUi(false);
  }

  async function onRecStop() {
    if (rec.stream) rec.stream.getTracks().forEach((x) => x.stop());
    recUi(false);
    const type = (rec.mr && rec.mr.mimeType || "audio/webm").split(";")[0];
    const blob = new Blob(rec.chunks, { type });
    if (rec.cancel || blob.size < 800 || !group.cur) return;
    try {
      const data = await new Promise((res, rej) => {
        const fr = new FileReader(); fr.onload = () => res(String(fr.result).replace(/^(data:[^;]+)(;[^,]*?)?;base64,/, "$1;base64,")); fr.onerror = rej; fr.readAsDataURL(blob);
      });
      const up = await api("POST", "/api/upload", { data });
      await postGroup({ attach: up.url });
    } catch (e) { toast(errText(e)); }
  }

  async function setGroupPhoto(file) {
    if (!file || !group.cur) return;
    try {
      const data = await compress(file);
      const up = await api("POST", "/api/upload", { data });
      await api("POST", `/api/groups/${group.cur.id}/photo`, { url: up.url });
      refreshGroup();
    } catch (e) { toast(errText(e)); }
  }

  function renderEmoji() {
    const prem = state.user && state.user.plan === "premium";
    const mk = (list, locked) => list.map((e) => `<button type="button" data-e="${e}" data-p="${locked ? 1 : 0}">${e}</button>`).join("");
    $("emojiFree").innerHTML = mk(planInfo.free_emoji, false);
    $("emojiPrem").innerHTML = mk(planInfo.premium_emoji, !prem);
    $("emojiPrem").classList.toggle("locked", !prem);
    $("emojiLock").textContent = prem ? "" : t().emojiLockNote;
  }

  function insertEmoji(e) {
    const el = $("gInput");
    const s = el.selectionStart == null ? el.value.length : el.selectionStart, en = el.selectionEnd == null ? s : el.selectionEnd;
    el.value = el.value.slice(0, s) + e + el.value.slice(en);
    el.selectionStart = el.selectionEnd = s + e.length;
    autosizeG();
    if (!coarse) el.focus();
  }

  function bindSearch(input, box, exclude, onPick) {
    let timer = null, seq = 0;
    input.addEventListener("input", () => {
      clearTimeout(timer);
      const q = input.value.trim();
      if (q.length < 2) { box.innerHTML = ""; return; }
      timer = setTimeout(async () => {
        const my = ++seq;
        try {
          const r = await api("GET", "/api/users/search?q=" + encodeURIComponent(q));
          if (my !== seq) return;
          const ex = exclude();
          const users = r.users.filter((u) => !ex.includes(u.id));
          box.innerHTML = users.length ? "" : `<div class="empty-list">${esc(t().noResults)}</div>`;
          users.forEach((u) => {
            const b = document.createElement("button");
            b.type = "button"; b.className = "res";
            b.innerHTML = `<span class="g-ava" style="background:${gcolor(u.id)}">${esc(u.name.charAt(0).toUpperCase())}</span><span class="g-main"><b>${esc(u.name)}</b><small>${esc(u.hint)}</small></span>`;
            b.addEventListener("click", () => { onPick(u); input.value = ""; box.innerHTML = ""; });
            box.appendChild(b);
          });
        } catch (e) { /* ignore */ }
      }, 250);
    });
  }

  function renderPicked() {
    const box = $("gPicked");
    box.innerHTML = "";
    group.picked.forEach((u) => {
      const c = document.createElement("span");
      c.className = "pchip"; c.textContent = u.name;
      const x = document.createElement("button");
      x.type = "button"; x.textContent = "✕";
      x.addEventListener("click", () => { group.picked = group.picked.filter((p) => p.id !== u.id); renderPicked(); });
      c.appendChild(x); box.appendChild(c);
    });
  }

  function openNewGroup() {
    closeSide();
    group.picked = []; renderPicked();
    $("gName").value = ""; $("gSearch").value = ""; $("gResults").innerHTML = ""; $("gError").textContent = "";
    $("groupModal").classList.remove("hidden");
    $("gName").focus();
  }

  async function createGroup() {
    const name = $("gName").value.trim();
    if (!name) { $("gError").textContent = t().errors.group_name; return; }
    $("gCreate").disabled = true; $("gError").textContent = "";
    try {
      const r = await api("POST", "/api/groups", { name, members: group.picked.map((u) => u.id) });
      $("groupModal").classList.add("hidden");
      await loadGroups();
      openGroup(r.group.id);
    } catch (e) { $("gError").textContent = errText(e); }
    finally { $("gCreate").disabled = false; }
  }

  function renderInfo() {
    const g = group.cur;
    if (!g) return;
    const owner = g.role === "owner";
    $("infoTitle").textContent = g.name;
    $("infoAva").outerHTML = gAva(g, "big").replace("<span ", '<span id="infoAva" ');
    $("infoPhotoRow").classList.toggle("hidden", !owner);
    $("infoPhotoDel").classList.toggle("hidden", !g.photo);
    $("infoCount").textContent = group.members.length + " " + t().members;
    $("infoRename").classList.toggle("hidden", !owner);
    $("infoName").value = g.name;
    $("infoDelete").classList.toggle("hidden", !owner);
    $("infoMembers").innerHTML = group.members.map((m) =>
      `<div class="mem"><span class="g-ava" style="background:${gcolor(m.id)}">${esc(m.name.charAt(0).toUpperCase())}</span>` +
      `<span class="g-main"><b>${esc(m.name)}${statusMark(m)}${m.id === state.user.id ? " (" + esc(t().adminYou) + ")" : ""}</b>${m.role === "owner" ? `<small>${esc(t().owner)}</small>` : ""}</span>` +
      (owner && m.id !== state.user.id ? `<button type="button" class="mem-del" data-id="${m.id}" aria-label="remove">✕</button>` : "") + `</div>`).join("");
  }

  async function refreshGroup() {
    if (!group.cur) return;
    try {
      const r = await api("GET", "/api/groups/" + group.cur.id);
      group.cur = r.group; group.members = r.members;
      renderInfo(); updateTitle(); loadGroups();
    } catch (e) { toast(errText(e)); }
  }

  function openInfo() {
    if (!group.cur) return;
    $("iSearch").value = ""; $("iResults").innerHTML = "";
    renderInfo();
    $("infoModal").classList.remove("hidden");
  }

  async function groupGone() {
    $("infoModal").classList.add("hidden");
    newProject(); await loadGroups();
  }

  function closeModals() {
    ["adminModal", "installModal", "groupModal", "infoModal"].forEach((id) => $(id).classList.add("hidden"));
  }

  function bindExtras() {
    bindInstall();
    $("newGroup").addEventListener("click", openNewGroup);
    $("groupClose").addEventListener("click", () => $("groupModal").classList.add("hidden"));
    $("groupModal").addEventListener("click", (e) => { if (e.target === $("groupModal")) $("groupModal").classList.add("hidden"); });
    $("gCreate").addEventListener("click", createGroup);
    $("gName").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); createGroup(); } });
    bindSearch($("gSearch"), $("gResults"), () => group.picked.map((u) => u.id), (u) => { group.picked.push(u); renderPicked(); });

    $("chatTitle").addEventListener("click", () => { if (group.cur) openInfo(); });
    $("infoClose").addEventListener("click", () => $("infoModal").classList.add("hidden"));
    $("infoModal").addEventListener("click", (e) => { if (e.target === $("infoModal")) $("infoModal").classList.add("hidden"); });
    bindSearch($("iSearch"), $("iResults"), () => group.members.map((m) => m.id), async (u) => {
      try { await api("POST", `/api/groups/${group.cur.id}/members`, { user_id: u.id }); refreshGroup(); } catch (e) { toast(errText(e)); }
    });
    $("infoMembers").addEventListener("click", async (e) => {
      const b = e.target.closest(".mem-del");
      if (!b) return;
      try { await api("DELETE", `/api/groups/${group.cur.id}/members/${b.dataset.id}`); refreshGroup(); } catch (err) { toast(errText(err)); }
    });
    $("infoSave").addEventListener("click", async () => {
      const name = $("infoName").value.trim();
      if (!name || name === group.cur.name) return;
      try { await api("POST", `/api/groups/${group.cur.id}/rename`, { name }); refreshGroup(); } catch (e) { toast(errText(e)); }
    });
    $("infoLeave").addEventListener("click", async () => {
      if (!confirm(t().leaveConfirm)) return;
      try { await api("DELETE", `/api/groups/${group.cur.id}/members/${state.user.id}`); groupGone(); } catch (e) { toast(errText(e)); }
    });
    $("infoDelete").addEventListener("click", async () => {
      if (!confirm(t().delGroupConfirm)) return;
      try { await api("DELETE", "/api/groups/" + group.cur.id); groupGone(); } catch (e) { toast(errText(e)); }
    });

    $("gSend").addEventListener("click", () => { if (rec.mr && rec.mr.state === "recording") stopRec(false); else sendGroup(); });
    $("gAttach").addEventListener("click", () => $("gFile").click());
    $("gEmoji").addEventListener("click", () => {
      const p = $("gEmojiPanel");
      if (p.classList.contains("hidden")) { loadPlanInfo().then(renderEmoji); renderEmoji(); }
      p.classList.toggle("hidden");
    });
    $("gEmojiPanel").addEventListener("click", (ev) => {
      const b = ev.target.closest("button[data-e]"); if (!b) return;
      if (b.dataset.p === "1" && (!state.user || state.user.plan !== "premium")) { toast(t().emojiLocked); return; }
      insertEmoji(b.dataset.e);
    });
    $("gFile").addEventListener("change", () => { const f = $("gFile").files[0]; $("gFile").value = ""; sendGroupFile(f); });
    $("gMic").addEventListener("click", () => { if (rec.mr && rec.mr.state === "recording") stopRec(false); else startRec(); });
    $("gRecCancel").addEventListener("click", () => stopRec(true));
    $("gSettings").addEventListener("click", openInfo);
    $("gMessages").addEventListener("click", (e) => {
      const im = e.target.closest(".gimg"); if (!im) return;
      const lb = document.createElement("div"); lb.className = "lightbox"; lb.innerHTML = im.tagName === "VIDEO" ? `<video src="${esc(im.src)}" autoplay loop muted playsinline controls></video>` : `<img src="${esc(im.src)}" alt="">`;
      lb.addEventListener("click", () => lb.remove()); document.body.appendChild(lb);
    });
    $("infoPhotoBtn").addEventListener("click", () => $("infoPhotoFile").click());
    $("infoPhotoFile").addEventListener("change", () => { const f = $("infoPhotoFile").files[0]; $("infoPhotoFile").value = ""; setGroupPhoto(f); });
    $("infoPhotoDel").addEventListener("click", async () => {
      try { await api("POST", `/api/groups/${group.cur.id}/photo`, { url: "" }); refreshGroup(); } catch (e) { toast(errText(e)); }
    });
    document.querySelector(".user-chip").addEventListener("click", (e) => {
      if (e.target.closest("#planBadge") && state.user.plan !== "premium") { openAdmin(); $("adminText").value = t().planReq; return; }
      openProfile();
    });
    $("gInput").addEventListener("input", autosizeG);
    $("gInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing && !coarse) { e.preventDefault(); sendGroup(); }
    });
    $("gInput").placeholder = t().gPlaceholder;
  }

  /* ============ Kompyuter / telefon ulash: ovoz bilan boshqarish ============ */
  const AGENT = "http://127.0.0.1:8765";
  const pc = { mode: "", token: "", listening: false, rec: null, pip: null, els: null, busy: false, last: "", status: "idle", lastCmd: null };
  try { pc.token = localStorage.getItem("pcTok") || ""; pc.mode = localStorage.getItem("pcMode") || ""; } catch (e) { /* ignore */ }
  const cleanAppName = (v, n) => String(v || "").replace(/[^\p{L}\p{N} .+&'-]/gu, "").replace(/\s+/g, " ").trim().slice(0, n || 40);
  function loadKnownApps() {
    try {
      const a = JSON.parse(localStorage.getItem("pcApps") || "[]");
      return (Array.isArray(a) ? a : []).map((x) => ({ name: cleanAppName(x && x.name), aliases: ((x && x.aliases) || []).map((y) => cleanAppName(y, 30)).filter(Boolean).slice(0, 5) })).filter((x) => x.name.length >= 2).slice(0, 40);
    } catch (e) { return []; }
  }
  pc.apps = loadKnownApps();
  pc.scanAsked = false;

  const SITES = [
    [/insta ?gram|инстаграм/, "Instagram", "https://www.instagram.com/"], [/you ?tube|ютуб/, "YouTube", "https://www.youtube.com/"],
    [/telegram|телеграм/, "Telegram", "https://web.telegram.org/"], [/facebook|фейсбук|feysbuk/, "Facebook", "https://www.facebook.com/"],
    [/whats ?app|вотсап|ватсап/, "WhatsApp", "https://web.whatsapp.com/"], [/tik ?tok|тикток/, "TikTok", "https://www.tiktok.com/"],
    [/gmail|gmeyl|g-mail|pochta|почт/, "Gmail", "https://mail.google.com/"], [/github|гитхаб/, "GitHub", "https://github.com/"],
    [/linkedin|линкедин/, "LinkedIn", "https://www.linkedin.com/"], [/twitter|твиттер|(^|\s)x\.com/, "X", "https://x.com/"],
    [/wikipedia|vikipediya|википедия/, "Wikipedia", "https://uz.wikipedia.org/"], [/xarita|maps|карты/, "Maps", "https://www.google.com/maps"],
    [/chat ?gpt|чат ?гпт/, "ChatGPT", "https://chatgpt.com/"], [/google|googl|gogl|гугл|гоогл|gugl|gugul|brauzer|browser|браузер/, "Google", "https://www.google.com/"],
  ];
  const APPS_RX = [
    [/bloknot|notepad|блокнот/, "notepad", "Notepad"], [/kalkulyator|calculator|калькулятор/, "calculator", "Calculator"],
    [/paint|пейнт/, "paint", "Paint"], [/word|ворд/, "word", "Word"], [/excel|эксель|эксел/, "excel", "Excel"],
    [/powerpoint|пауэр/, "powerpoint", "PowerPoint"], [/explorer|provodnik|проводник|fayllar/, "explorer", "Explorer"],
    [/chrome|хром/, "chrome", "Chrome"], [/(^|\s)edge|эдж/, "edge", "Edge"], [/firefox|фаерфокс/, "firefox", "Firefox"],
    [/sozlamalar|settings|настройки/, "settings", "Settings"], [/spotify|спотифай/, "spotify", "Spotify"],
    [/steam|стим/, "steam", "Steam"], [/discord|дискорд/, "discord", "Discord"], [/vs ?code|вс ?код/, "vscode", "VS Code"],
  ];
  const nrm = (s) => String(s || "").toLowerCase().replace(/[’ʻʼ`´‘]/g, "'").replace(/[.,!?;:]+/g, " ").replace(/\s+/g, " ").trim();

  /* ---- ekrandan aniqlangan ilovalar: «roblox», «roblokis», «роблокс» hammasi bitta ilova */
  const CYR = { "а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "е": "e", "ё": "e", "ж": "j", "з": "z", "и": "i", "й": "y", "к": "k", "л": "l", "м": "m", "н": "n", "о": "o", "п": "p", "р": "r", "с": "s", "т": "t", "у": "u", "ф": "f", "х": "x", "ц": "s", "ч": "c", "ш": "s", "щ": "s", "ъ": "", "ы": "i", "ь": "", "э": "e", "ю": "u", "я": "a", "ў": "u", "қ": "k", "ғ": "g", "ҳ": "h" };
  // So'zning «skeleti»: lotinga o'giriladi, x→ks, qo'sh harflar birlashadi, birinchi harfdan keyingi unlilar tashlanadi
  function skel(str) {
    let z = String(str || "").toLowerCase().replace(/[а-яёўқғҳ]/g, (c) => CYR[c] || "").replace(/[^a-z0-9]/g, "");
    z = z.replace(/x/g, "ks").replace(/q/g, "k").replace(/w/g, "v").replace(/c/g, "k").replace(/(.)\1+/g, "$1");
    return z ? z[0] + z.slice(1).replace(/[aeiouy]/g, "") : "";
  }
  function lev(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  // Aytilgan gapdan saqlangan ilovani topadi. exact=true: faqat to'liq mos kelganda (oddiy «roblox» deyilganda)
  function matchKnownApp(x, exact) {
    if (!pc.apps || !pc.apps.length) return null;
    const rest = x.replace(/(^|\s)(och\w*|ishga tushir\w*|open\w*|launch|открой\w*|открыть|запусти\w*|включи\w*|iltimos|menga|please|пожалуйста|o'yinini|oyinini|dasturini|ilovasini)(?=\s|$)/g, " ");
    const pk = skel(rest);
    if (pk.length < 3) return null;
    let best = null, bs = 0, bl = 0;
    pc.apps.forEach((a) => {
      const names = [a.name].concat(a.aliases || []);
      const first = a.name.split(" ")[0]; if (first && first.length >= 4) names.push(first);
      names.forEach((nm) => {
        const ak = skel(nm); if (ak.length < 3) return;
        let sc = 0;
        if (pk === ak) sc = 4;
        else if (!exact) {
          if (ak.length >= 4 && pk.includes(ak)) sc = 3;
          else if (pk.length >= 4 && pk.length >= ak.length * 0.6 && ak.includes(pk)) sc = 2;
          else if (ak.length >= 4 && lev(pk, ak) <= (ak.length >= 7 ? 2 : 1)) sc = 1;
        }
        if (sc > bs || (sc === bs && sc > 0 && ak.length > bl)) { best = a; bs = sc; bl = ak.length; }
      });
    });
    return bs ? best : null;
  }

  // Ovozli matnni buyruqqa aylantiradi (AI javobi emas, faqat foydalanuvchining o'z gapi)
  function parseCmd(raw) {
    const x = nrm(raw);
    if (!x) return null;
    if (/^(to'xta|toxta|stop|стоп|хватит|tugat|o'chir tinglashni|bo'ldi)( |$)/.test(x)) return { type: "stop" };
    // «yoz» (yoki «Googlega yoz») — keyingi gapni aynan yozadi
    if (/^(?:\S+(?:ga|da)\s+)?(?:yozib ber|yozing|yozay|yoz|type|write|напиши|напечатай|набери)$/.test(x)) return { type: "dictate" };
    let m = raw.trim().match(/^(?:\S+(?:ga|da)\s+)?(?:yozib\s+ber|yozing|yoz|type|write|напечатай|напиши|набери)[:,]?\s+(.+)$/i);
    if (m) return { type: "do", body: { action: "type", text: m[1].slice(0, 500) }, say: "type", name: "" };
    m = raw.trim().match(/^(.+?)\s+deb\s+(?:yozib\s+ber|yozing|yoz)\w*[.!]?$/i);   // «salom deb yoz»
    if (m) return { type: "do", body: { action: "type", text: m[1].replace(/^\S+(?:ga|da)\s+/i, (t0) => (/^(google|gugil|gugl|gogl|qidiruv)/i.test(t0) ? "" : t0)).slice(0, 500) }, say: "type", name: "" };
    if (/(ekranga qayt|bosh ekran|ish stoliga|ish stoli|stolga|desktop|рабочий стол|на рабочий)/.test(x)) return { type: "do", body: { action: "key", combo: pc.mode === "mac" ? "cmd+f3" : "win+d" }, say: "done", name: "" };
    /* ---- Instagram: Reels, Story, Direct ---- */
    const IG_REELS = /(\breels?\w*|\brelis+\w*|\brels\w*|\brils\w*|рилс\w*|риллс\w*|рилз\w*)/, IG_STORY = /(\bstor(?:i|y|ie)\w*|\bistor(?:i|y)\w*|истори\w*|сторис\w*)/;
    const IG_GO = /(kir|och|qo'y|qoy|ko'r|kor\b|ber\b|ishga|open|go\b|play|watch|открой|включи|смотр\w*|зайди|покажи|давай)/;
    const IG_NEXT = /(keyingi|keyin\b|next|следующ\w*|дальше)/, IG_PREV = /(oldingi|avvalgi|prev\w*|предыдущ\w*|назад)/;
    if (IG_REELS.test(x)) {
      if (IG_NEXT.test(x)) return { type: "do", body: { action: "key", combo: "down" }, say: "done", name: "" };
      if (IG_PREV.test(x)) return { type: "do", body: { action: "key", combo: "up" }, say: "done", name: "" };
      return { type: "do", body: { action: "open_url", url: "https://www.instagram.com/reels/" }, say: "open", name: "Reels" };
    }
    if (IG_STORY.test(x)) {
      if (IG_NEXT.test(x)) return { type: "do", body: { action: "key", combo: "right" }, say: "done", name: "" };
      if (IG_PREV.test(x)) return { type: "do", body: { action: "key", combo: "left" }, say: "done", name: "" };
      if (IG_GO.test(x)) return { type: "igstory" };
    }
    if (/(direct|директ)/.test(x) || (/(xabarlar|сообщени\w*)/.test(x) && (pc.ctx === "instagram" || /(insta ?gram|инстаграм)/.test(x)))) {
      if (/(insta ?gram|инстаграм|direct|директ)/.test(x) || (IG_GO.test(x) && pc.ctx === "instagram"))
        return { type: "do", body: { action: "open_url", url: "https://www.instagram.com/direct/inbox/" }, say: "open", name: "Direct" };
    }
    if (/(ilovalarni (aniqla|yangila|qayta|tani|skaner\w*)|ilovalarimni aniqla|ekrandagi ilovalar|(scan|detect|find) (my |the )?apps|найди приложения|определи приложения)/.test(x)) return { type: "scanapps" };
    if (/(qaysi ilovalar|ilovalar ro'yxati|ilovalarim|list (my )?apps|какие приложения|список приложений)/.test(x)) return { type: "listapps" };
    if (/(obunachi|follower|подписчик)/.test(x)) return { type: "followers" };
    if (/(ekranni o'qi|ekranni skaner\w*|skaner\w*|skanerla\w*|сканир\w*|scan (the )?screen|ekranda nima|ekranga qara|ekranni ko'r|read (the )?screen|что на экране|прочитай экран)/.test(x)) return { type: "readscreen" };
    if (/(profil|profile|профиль)/.test(x) && /(kir|och|ko'r|bor|открой|зайди|go|open)/.test(x) && !/(insta ?gram|инстаграм)/.test(x)) {
      if (pc.ctx === "telegram" || /(telegram|телеграм)/.test(x)) return { type: "tgprofile" };
      return { type: "igprofile", user: "" };
    }
    if (/(skrinshot|screenshot|скриншот|sikachat|ekran rasm|ekranni rasmga|rasmga ol|снимок экрана)/.test(x))
      return { type: "do", body: { action: "key", combo: pc.mode === "mac" ? "cmd+shift+3" : "win+printscreen" }, say: "shot", name: "" };
    if (/(word|ворд|excel|эксель|эксел|powerpoint|пауэр\w*)/.test(x) && /(yarat|yangi|hujjat|jadval|taqdimot|создай|новый|new|create)/.test(x)) {
      const app = /(excel|эксель|эксел)/.test(x) ? "excel" : /(powerpoint|пауэр)/.test(x) ? "powerpoint" : "word";
      return { type: "do", body: { action: "new_doc", app }, say: "newdoc", name: app === "excel" ? "Excel" : app === "word" ? "Word" : "PowerPoint" };
    }
    if (/(insta ?gram|инстаграм)/.test(x) && /(profil|profile|профиль)/.test(x)) {
      const u = x.match(/(?:profil\w*|profile|профиль)\s+(?:ni\s+)?([a-z0-9._]{2,30})(?:\s+(?:och\w*|ko'r\w*|kir\w*))?$/);
      return { type: "igprofile", user: u && !/^(och|kir|ko'r|ni|ga)/.test(u[1]) ? u[1] : "" };
    }
    m = raw.trim().match(/^(?:qidiruvga|qidiruv oynasiga|qidiruv|в поиск|search box)\s*(?:yoz\w*|kirit\w*|напиши|type)?:?\s+(.+)$/i);
    if (m) return { type: "do", seq: [{ action: "key", combo: "ctrl+f" }, { action: "type", text: m[1].slice(0, 300) }], body: { action: "type", text: m[1] }, say: "type", name: "" };
    const hasOpen = /(^|\s)(och\w*|ishga tushir\w*|open\w*|launch|открой\w*|открыть|запусти\w*|включи\w*)(\s|$)/.test(x);
    const hasSearch = /(^|\s)(qidir\w*|izla\w*|search\w*|find|найди\w*|поищи|ищи)(\s|$)/.test(x);
    if (hasSearch) {
      const site = SITES.find((s) => s[0].test(x) && s[1] === "YouTube");
      let q = x.replace(/(^|\s)(qidir\w*|izla\w*|search\w*|find|найди\w*|поищи|ищи|da|dan|ni|в|на|in|for|bo'yicha|haqida)(?=\s|$)/g, " ").replace(/(^|\s)(google|youtube|гугл|ютуб)\S*/g, " ").replace(/\s+/g, " ").trim();
      if (q) {
        const url = site ? "https://www.youtube.com/results?search_query=" + encodeURIComponent(q) : "https://www.google.com/search?q=" + encodeURIComponent(q);
        return { type: "do", body: { action: "open_url", url }, say: "search", name: q };
      }
    }
    if (hasOpen || /^[\w' ]{2,24}$/.test(x) && SITES.some((s) => s[0].test(x) && x.split(" ").length <= 2)) {
      const specific = SITES.filter((s) => s[1] !== "Google").find((s) => s[0].test(x));
      const site = specific || SITES.find((s) => s[0].test(x));
      if (site) {
        const viaGoogle = specific && /(google|googl|gogl|гугл|gugl|gugul)\S*/.test(x);
        const cmd = { type: "do", body: { action: "open_url", url: site[2] }, say: "open", name: site[1] };
        if ((site[1] === "Telegram" || site[1] === "WhatsApp") && !/(veb|web|сайт|sayt|site)/.test(x)) {
          cmd.fallback = cmd.body; cmd.body = { action: "open_app", app: site[1].toLowerCase() };
        } else if (viaGoogle) cmd.seq = [{ action: "open_url", url: "https://www.google.com/" }, cmd.body];
        return cmd;
      }
      const app = APPS_RX.find((a) => a[0].test(x));
      if (app) return { type: "do", body: { action: "open_app", app: app[1] }, say: "open", name: app[2] };
      const known = matchKnownApp(x);       // ekran rasmidan aniqlangan ilova (masalan Roblox)
      if (known) return { type: "do", body: { action: "open_any", name: known.name }, say: "open", name: known.name };
      const rest = x.replace(/(^|\s)(och\w*|ishga tushir\w*|open\w*|launch|открой\w*|открыть|запусти\w*|включи\w*|iltimos|menga|please|пожалуйста)(?=\s|$)/g, " ").replace(/\s+/g, " ").trim();
      if (rest && rest.split(" ").length <= 5) {
        if (/(sayt|site|сайт|\.)/.test(rest)) return { type: "do", body: { action: "open_url", url: "https://www.google.com/search?q=" + encodeURIComponent(rest) }, say: "search", name: rest };
        const nm = rest.replace(/'\w+/g, "").replace(/(^|\s)(ni|ga|ni)(?=\s|$)/g, " ").replace(/\s+/g, " ").trim();
        if (nm) return { type: "do", body: { action: "open_any", name: nm }, say: "open", name: nm };
      }
    }
    if (!hasOpen && x.split(" ").length <= 3) {       // faqat ilova nomi aytilsa: «roblox»
      const kn = matchKnownApp(x, true);
      if (kn) return { type: "do", body: { action: "open_any", name: kn.name }, say: "open", name: kn.name };
    }
    const K = (combo, say) => ({ type: "do", body: { action: "key", combo }, say: say || "done", name: "" });
    if (/(^|\s)(oynani yop|close window|закрой окно)/.test(x)) return K("alt+f4");
    if (/(qulfla|lock (screen|pc)|заблокируй)/.test(x)) return K("win+l");
    if (/(oynani almashtir|boshqa oyna|switch window|переключи окно)/.test(x)) return K("alt+tab");
    if (/(vazifa dispetcher|task manager|диспетчер задач)/.test(x)) return K("ctrl+shift+esc");
    if (/(kattalashtir|maximi[sz]e|razvern|разверни)/.test(x)) return K("win+up");
    if (/(kichraytir|minimi[sz]e|сверни)/.test(x)) return K("win+down");
    if (/(to'liq ekran|fullscreen|полный экран)/.test(x)) return K("f11");
    if (/(keyingi (tab|varaq)|next tab|следующая вкладка)/.test(x)) return K("ctrl+tab");
    if (/(qidiruv oyna|windows qidiruv|win qidir)/.test(x)) return K("win+s");
    if (/(yangi oyna|new window|новое окно)/.test(x)) return K("ctrl+n");
    if (/(^|\s)(escape|esc|bekor)(\s|$)/.test(x)) return K("esc");
    if (/(yangi tab|yangi varaq|new tab|новая вкладка)/.test(x)) return K("ctrl+t");
    if (/(tabni yop|varaqni yop|close tab|закрой вкладку)/.test(x)) return K("ctrl+w");
    if (/(^|\s)(enter|entir|энтер|ввод)(\s|$)/.test(x)) return K("enter");
    if (/(orqaga|back|назад)/.test(x)) return K("alt+left");
    if (/(oldinga|forward|вперед|вперёд)/.test(x)) return K("alt+right");
    if (/(yangila|refresh|reload|обнови)/.test(x)) return K("f5");
    if (/(hammasini tanla|select all|выдели все|выдели всё)/.test(x)) return K("ctrl+a");
    if (/(nusxa|copy|копируй|скопируй)/.test(x)) return K("ctrl+c");
    if (/(qo'y|qo'ying|paste|вставь)/.test(x)) return K("ctrl+v");
    if (/(saqla|save|сохрани)/.test(x)) return K("ctrl+s");
    if (/(bekor qil|undo|отмени)/.test(x)) return K("ctrl+z");
    if (/(stolga|ish stoli|show desktop|рабочий стол)/.test(x)) return K("win+d");
    if (/(ovozni o'chir|mute|без звука)/.test(x)) return { type: "do", body: { action: "volume", dir: "mute" }, say: "done", name: "" };
    if (/(ovozni oshir|ovozni baland|volume up|громче|ovoz oshir)/.test(x)) return { type: "do", body: { action: "volume", dir: "up" }, say: "done", name: "" };
    if (/(ovozni kamay|ovozni pasay|volume down|тише|ovoz kamay)/.test(x)) return { type: "do", body: { action: "volume", dir: "down" }, say: "done", name: "" };
    if (/(pastga|down|вниз)/.test(x) && /(tushir|aylantir|scroll|прокрут|lis)/.test(x)) return { type: "do", body: { action: "scroll", amount: 5 }, say: "done", name: "" };
    if (/(yuqoriga|up|вверх)/.test(x) && /(chiq|aylantir|scroll|прокрут|lis)/.test(x)) return { type: "do", body: { action: "scroll", amount: -5 }, say: "done", name: "" };
    m = x.match(/(?:sichqoncha|mouse|мышь|мышку)\w*\s+(yuqoriga|pastga|chapga|o'ngga|up|down|left|right|вверх|вниз|влево|вправо)/);
    if (m) {
      const d = { yuqoriga: [0, -150], up: [0, -150], "вверх": [0, -150], pastga: [0, 150], down: [0, 150], "вниз": [0, 150], chapga: [-150, 0], left: [-150, 0], "влево": [-150, 0] }[m[1]] || [150, 0];
      return { type: "do", body: { action: "move_rel", dx: d[0], dy: d[1] }, say: "done", name: "" };
    }
    if (/(o'ng tugma|right click|правый клик)/.test(x)) return { type: "do", body: { action: "click", button: "right" }, say: "done", name: "" };
    if (/(ikki marta|double|двойной)/.test(x)) return { type: "do", body: { action: "click", double: true }, say: "done", name: "" };
    if (/(^|\s)(bos|bosing|click|клик|нажми|bosgin)(\s|$)/.test(x)) return { type: "do", body: { action: "click" }, say: "done", name: "" };
    return null;
  }

  const PCT = {
    uz: { storyOk: "Story ochilyapti", storyNo: "Story topilmadi. Instagramga kirganingizni tekshiring", scanOk: "{n} ta ilova saqlandi", scanNone: "Ilova topilmadi", scanFail: "Ekran rasmini olib bo'lmadi", scanList: "Ilovalaringiz: {n}", scanEmpty: "Hali ilova saqlanmagan. «Ilovalarni aniqla» deng", shot: "Ekran rasmi olindi", newdoc: "{n} hujjati yaratilyapti", open: "{n} ochilyapti", search: "{n} qidirilyapti", type: "Yozildi", done: "Bajarildi", askwrite: "Nima deb yozay?", igask: "Instagram username'ingizni ayting", igbad: "Tushunmadim. Username'ni qayta, aniq ayting", tgprof: "Telegram profili ochilyapti", looking: "Ekranga qarayapman", nollm: "Ekranni o'qish uchun admin panelda AI model (API kalit) ulangan bo'lishi kerak", novis: "Ekranni o'qib bo'lmadi", askname: "Instagram nomini yozing", igph: "foydalanuvchi nomi", cancel: "Bekor qilindi", igInfo: "@{u} profili ochildi. Obunachilari {f}, obuna bo'lganlari {g}, postlari {p}", igFol: "@{u} profilining obunachilari: {f}", unknown: "Voy, tushunmadim-ku. Yana bir marta aniqroq ayting-chi", heard: "Siz «{n}» dedingizmi? Menga boshqacha eshitildi", fail: "Bajarib bo'lmadi", stop: "Ovozli boshqaruv to'xtadi", start: "Eshityapman. Buyruq bering", lost: "Agent bilan aloqa uzildi", mac: "Bu buyruq Mac'da qo'llanmaydi", app: "Bu dastur topilmadi" },
    en: { storyOk: "Opening the story", storyNo: "Could not find a story. Make sure you are logged in to Instagram", scanOk: "{n} apps saved", scanNone: "No apps found", scanFail: "Could not take the screenshot", scanList: "Your apps: {n}", scanEmpty: "No apps saved yet. Say detect my apps", shot: "Screenshot taken", newdoc: "Creating a new {n} file", open: "Opening {n}", search: "Searching {n}", type: "Typed", done: "Done", askwrite: "What should I type?", igask: "Say your Instagram username", igbad: "I did not get that. Say the username again clearly", tgprof: "Opening the Telegram profile", looking: "Looking at the screen", nollm: "To read the screen, the admin must connect an AI model (API key) in the admin panel", novis: "Could not read the screen", askname: "Type the Instagram name", igph: "username", cancel: "Cancelled", igInfo: "Opened @{u}. Followers {f}, following {g}, posts {p}", igFol: "@{u} has {f} followers", unknown: "Hmm, I did not catch that. Say it once more, please", heard: "Did you say «{n}»? That is not clear to me", fail: "Could not do that", stop: "Voice control stopped", start: "Listening. Give a command", lost: "Lost connection to the agent", mac: "Not supported on Mac", app: "App not found" },
    ru: { storyOk: "Открываю историю", storyNo: "История не найдена. Проверьте, что вы вошли в Instagram", scanOk: "Сохранено приложений: {n}", scanNone: "Приложения не найдены", scanFail: "Не удалось сделать снимок", scanList: "Ваши приложения: {n}", scanEmpty: "Приложений пока нет. Скажите определи приложения", shot: "Скриншот сделан", newdoc: "Создаю новый файл {n}", open: "Открываю {n}", search: "Ищу {n}", type: "Напечатано", done: "Готово", askwrite: "Что напечатать?", igask: "Назовите ваш username в Instagram", igbad: "Не понял. Повторите username чётко", tgprof: "Открываю профиль Telegram", looking: "Смотрю на экран", nollm: "Чтобы читать экран, админ должен подключить ИИ-модель (API-ключ) в админ-панели", novis: "Не удалось прочитать экран", askname: "Введите имя в Instagram", igph: "имя пользователя", cancel: "Отменено", igInfo: "Открыл @{u}. Подписчиков {f}, подписок {g}, публикаций {p}", igFol: "У @{u} подписчиков: {f}", unknown: "Ой, не понял. Скажи ещё раз, пожалуйста", heard: "Ты сказал «{n}»? Мне это непонятно", fail: "Не удалось выполнить", stop: "Голосовое управление остановлено", start: "Слушаю. Дайте команду", lost: "Связь с агентом потеряна", mac: "На Mac не поддерживается", app: "Приложение не найдено" },
  };
  const pct = (k, n) => ((PCT[state.lang] || PCT.uz)[k] || "").replace("{n}", n || "");

  async function agentFetch(path, opts) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), (opts && opts.timeout) || 4000);
    try {
      const res = await fetch(AGENT + path, Object.assign({ signal: ctl.signal, headers: Object.assign({ "Content-Type": "application/json" }, pc.token ? { "X-Agent-Token": pc.token } : {}) }, opts || {}));
      return { status: res.status, data: await res.json() };
    } finally { clearTimeout(timer); }
  }

  async function agentPing() {
    try { const r = await agentFetch("/ping", { timeout: 1800 }); return r.data && r.data.name === "ai-agent" ? r.data : null; } catch (e) { return null; }
  }

  function pcSave() { try { localStorage.setItem("pcTok", pc.token); localStorage.setItem("pcMode", pc.mode); } catch (e) { /* ignore */ } }

  /* ---- holat ko'rsatish (modal, pastdagi panel, PiP oynasi) */
  function pcRender() {
    const d = t();
    const label = { idle: "", listening: d.pcListening, heard: d.pcHeard, busy: "…", speaking: "🔊" }[pc.status] || "";
    const on = pc.listening;
    $("pcBar").classList.toggle("hidden", !on || !!pc.pip);
    $("pcBarText").textContent = (label + " " + (pc.last ? "«" + pc.last + "»" : "")).trim();
    $("pcBarWave").className = "pc-wave " + (pc.status === "listening" ? "live" : "");
    if (pc.els) {
      pc.els.status.textContent = label;
      pc.els.text.textContent = pc.last ? "«" + pc.last + "»" : d.pcExamplesShort;
      pc.els.wave.className = "wave " + (pc.status === "listening" ? "live" : "");
    }
    renderConnect();
  }

  async function pcOpenPip() {
    if (!("documentPictureInPicture" in window)) return false;
    try {
      const w = await window.documentPictureInPicture.requestWindow({ width: 340, height: 150 });
      const doc = w.document;
      doc.head.innerHTML = '<meta charset="utf-8"><style>' +
        "body{margin:0;font-family:system-ui,sans-serif;color:#fff;background:linear-gradient(135deg,#2a1a6e,#0f3d6e,#143d3a);height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;padding:10px;box-sizing:border-box}" +
        ".wave{display:flex;gap:5px;align-items:center;height:34px}.wave i{width:6px;height:10px;border-radius:3px;background:#7dd3fc;display:block}" +
        ".wave.live i{animation:b .9s ease-in-out infinite}.wave.live i:nth-child(2){animation-delay:.15s}.wave.live i:nth-child(3){animation-delay:.3s}.wave.live i:nth-child(4){animation-delay:.45s}.wave.live i:nth-child(5){animation-delay:.6s}" +
        "@keyframes b{50%{height:30px}}#s{font-weight:700;font-size:15px}#x{font-size:13px;opacity:.85;max-height:40px;overflow:hidden}" +
        "button{border:0;border-radius:999px;padding:6px 16px;font-weight:700;background:#ff4d6d;color:#fff;cursor:pointer}</style>";
      doc.body.innerHTML = '<div class="wave" id="w"><i></i><i></i><i></i><i></i><i></i></div><div id="s"></div><div id="x"></div><button id="b"></button>';
      doc.getElementById("b").textContent = t().pcStop;
      doc.getElementById("b").addEventListener("click", () => pcStop(true));
      pc.els = { status: doc.getElementById("s"), text: doc.getElementById("x"), wave: doc.getElementById("w") };
      pc.pip = w;
      w.addEventListener("pagehide", () => { pc.pip = null; pc.els = null; pcRender(); });
      return true;
    } catch (e) { return false; }
  }

  /* ---- ulash */
  function renderConnect() {
    const d = t();
    ["windows", "mac", "phone"].forEach((k) => {
      const card = $("pc-" + k); if (!card) return;
      const conn = pc.mode === k && (k === "phone" || !!pc.token);
      card.classList.toggle("active", conn);
      card.querySelector(".pc-state").textContent = conn ? d.pcConnected + (pc.host && k !== "phone" ? " · " + pc.host : "") : "";
      card.querySelector(".os-head").classList.toggle("pick", !conn);
      card.querySelector("[data-pc='connect']").classList.toggle("hidden", conn);
      card.querySelector("[data-pc='start']").classList.toggle("hidden", !conn || pc.listening);
      card.querySelector("[data-pc='stop']").classList.toggle("hidden", !(conn && pc.listening));
      card.querySelector("[data-pc='disconnect']").classList.toggle("hidden", !conn);
      card.querySelector(".pc-examples").classList.toggle("hidden", !conn);
      const sb = card.querySelector("[data-pc='scan']"); if (sb) sb.classList.toggle("hidden", !conn);
    });
  }

  function pcMsg(k, text, bad) {
    const el = $("pc-" + k).querySelector(".pc-msg");
    el.textContent = text || ""; el.classList.toggle("err", !!bad);
  }

  function pcAskOk() {
    return new Promise((resolve) => {
      const m = $("pcAsk"); m.classList.remove("hidden"); $("pcAskOk").focus();
      const done = (v) => { m.classList.add("hidden"); $("pcAskOk").onclick = null; $("pcAskNo").onclick = null; resolve(v); };
      $("pcAskOk").onclick = () => done(true); $("pcAskNo").onclick = () => done(false);
    });
  }

  async function pcConnect(k) {
    if (k === "phone") {
      pc.mode = "phone"; pc.token = ""; pcSave(); pcMsg("phone", t().pcPhoneOk); renderConnect(); return;
    }
    pcMsg(k, t().pcSearching);
    await new Promise((r) => setTimeout(r, 700));
    const ping = await agentPing();
    if (!ping) { pcMsg(k, t().pcNotFound, true); return; }
    if (!ping.allowed) { pcMsg(k, t().pcNotAllowed, true); return; }
    if (ping.os === "Darwin" && k === "windows" || ping.os === "Windows" && k === "mac") { pcMsg(k, t().pcWrongOs, true); return; }
    if (!(await pcAskOk())) { pcMsg(k, t().pcDenied, true); return; }
    try {
      const r = await agentFetch("/pair", { method: "POST", body: JSON.stringify({ confirm: true }) });
      if (!r.data || !r.data.token) throw new Error("pair");
      pc.token = r.data.token; pc.mode = k; pc.host = ping.host || ""; pcSave(); pcMsg(k, t().pcDone); renderConnect();
      if (!pc.apps.length) setTimeout(pcScanFlow, 400);        // ulangandan keyin boshida ekran rasmini so'raydi
    } catch (e) { pcMsg(k, t().pcNotFound, true); }
  }

  async function pcDisconnect(k) {
    pcStop(false);
    if (pc.token) { try { await agentFetch("/unpair", { method: "POST", body: "{}" }); } catch (e) { /* ignore */ } }
    pc.token = ""; pc.mode = ""; pcSave(); pcMsg(k, ""); renderConnect();
  }

  /* ---- tinglash va bajarish */
  async function pcSay(text) {
    if (!text) return;
    pc.status = "speaking"; pcRender();
    try { await speak({ text, kind: "smalltalk" }, true); } catch (e) { /* ignore */ }
  }

  function pcListenOnce() {
    if (!pc.listening || !SR) return;
    const rec = new SR();
    pc.rec = rec;
    rec.lang = LANGS[state.lang].speech; rec.continuous = false; rec.interimResults = false; rec.maxAlternatives = 5;
    let got = false;
    rec.onresult = async (e) => {
      const alts = Array.from(e.results[0]).map((r) => r.transcript);
      const txt = alts.find((s) => parseCmd(s) || matchPcCustom(s)) || alts[0]; got = true;
      pc.last = txt; pc.status = "heard"; pcRender();
      await pcHandle(txt);
    };
    rec.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") { toast(t().micDenied); pcStop(false); }
    };
    rec.onend = () => { pc.rec = null; if (pc.listening && !pc.busy) setTimeout(() => { if (pc.listening && !pc.busy && !pc.rec) { pc.status = "listening"; pcRender(); pcListenOnce(); } }, got ? 200 : 100); };
    try { rec.start(); pc.status = "listening"; pcRender(); } catch (e) { setTimeout(pcListenOnce, 600); }
  }

  async function loadPcCmds() {
    try { pc.custom = (await api("GET", "/api/pc-cmds")).items || []; } catch (e) { pc.custom = pc.custom || []; }
  }

  function matchPcCustom(raw) {
    const x = " " + nrm(raw) + " ";
    let best = null, bl = 0;
    (pc.custom || []).forEach((c) => {
      String(c.phrases || "").split(/[,\n;]/).forEach((ph) => {
        const p = nrm(ph);
        if (p.length >= 2 && x.includes(" " + p + " ") && p.length > bl) { best = c; bl = p.length; }
      });
    });
    if (!best) return null;
    const reply = best["reply_" + state.lang] || best.reply_uz || best.reply_en || best.reply_ru || "";
    if (best.action === "say") return { type: "say", reply };
    const body = { open_url: { action: "open_url", url: best.value }, open_app: { action: "open_app", app: best.value },
      type: { action: "type", text: best.value }, key: { action: "key", combo: best.value } }[best.action];
    return body ? { type: "do", body, say: "done", name: "", reply } : null;
  }

  const pcReply = (cmd) => cmd.reply || pct(cmd.say, cmd.name);

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const TG_MENU = { x: 30, y: 30 }, TG_PROFILE = { x: 110, y: 105 };   // Telegram Desktop: menyu va «Mening profilim» o'rni (oyna burchagidan, piksel)
  const agentDo = (b, timeout) => agentFetch("/do", { method: "POST", body: JSON.stringify(b), timeout: timeout || 6000 });
  const LANGN = { uz: "Uzbek", en: "English", ru: "Russian" };
  // Ekranda (PiP oynasi yoki sahifada) matn kiritish oynasi; Enter — tasdiqlash, Esc — bekor
  function pcAskText(label, ph, prefill) {
    return new Promise((resolve) => {
      const doc = pc.pip ? pc.pip.document : document, inPip = !!pc.pip, hidden = [];
      const box = doc.createElement("div"); box.id = "pcNameBox";
      box.style.cssText = inPip ? "display:flex;flex-direction:column;gap:7px;width:100%;text-align:left" :
        "position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:300;background:#1d1a52;border:1px solid rgba(255,255,255,.22);border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:8px;width:min(340px,92vw);color:#fff;font-family:system-ui,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.5)";
      box.innerHTML = '<b style="font-size:14px"></b><input autocomplete="off" spellcheck="false" style="width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;border:0;font-size:15px;outline:none;color:#111"><div style="display:flex;gap:6px"><button data-ok style="flex:1;border:0;border-radius:10px;padding:8px;font-weight:700;background:#22d3ee;color:#04202a;cursor:pointer"></button><button data-no style="border:0;border-radius:10px;padding:8px 12px;background:rgba(255,255,255,.18);color:#fff;cursor:pointer">✕</button></div>';
      box.querySelector("b").textContent = label;
      const inp = box.querySelector("input"); inp.placeholder = ph || ""; inp.value = prefill || "";
      box.querySelector("[data-ok]").textContent = "OK";
      let done = false;
      const finish = (v) => { if (done) return; done = true; box.remove(); hidden.forEach(([el, d]) => { el.style.display = d; }); resolve(v); };
      if (inPip) ["w", "s", "x", "b"].forEach((id) => { const el = doc.getElementById(id); if (el) { hidden.push([el, el.style.display]); el.style.display = "none"; } });
      box.querySelector("[data-ok]").addEventListener("click", () => finish(inp.value));
      box.querySelector("[data-no]").addEventListener("click", () => finish(null));
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") finish(inp.value); else if (e.key === "Escape") finish(null); });
      doc.body.appendChild(box);
      setTimeout(() => { try { if (inPip) pc.pip.focus(); inp.focus(); inp.select(); } catch (e) { /* ignore */ } }, 120);
    });
  }
  async function pcOpenIg(user) {
    try { localStorage.setItem("pcIg", user); } catch (e) { /* ignore */ }
    pc.ctx = "instagram"; pc.igInfo = null;
    await agentDo({ action: "open_url", url: "https://www.instagram.com/" + user + "/" });
    let info = null;
    try { const r = await api("GET", "/api/ig-info?u=" + encodeURIComponent(user)); if (r && r.ok) info = r; } catch (e) { /* ignore */ }
    if (info) {
      pc.igInfo = { user, followers: info.followers, following: info.following, posts: info.posts };
      await pcSay(pct("igInfo").replace("{u}", user).replace("{f}", info.followers).replace("{g}", info.following).replace("{p}", info.posts));
      return;
    }
    await pcSay(pct("open", "Instagram @" + user));
    await sleep(3500);       // sahifa yuklansin, keyin ekrandan o'qiladi
    await pcAskScreen("This is an Instagram profile page. Say the profile name, number of posts, followers and following, and the short bio if visible. If a login page or error is shown, say that.");
  }
  async function pcAskScreen(question) {
    await pcSay(pct("looking"));
    await sleep(500);
    const r = await agentDo({ action: "screenshot" }, 25000);
    if (!(r.data && r.data.ok)) { await pcSay(pct("novis")); return; }
    try {
      const a = await api("POST", "/api/vision", { image: "data:image/png;base64," + r.data.msg, question: question + " Reply in " + (LANGN[state.lang] || "Uzbek") + ", one or two short sentences." });
      await pcSay(a.answer || pct("novis"));
    } catch (e) { await pcSay(e && (e.status === 503 || e.message === "no_llm") ? pct("nollm") : pct("novis")); }
  }
  /* ============ Ulangandan keyin: ekran rasmi → ilovalarni aniqlash ============ */
  function saveKnownApps() { try { localStorage.setItem("pcApps", JSON.stringify(pc.apps)); } catch (e) { /* ignore */ } }
  function mergeApps(oldList, add) {
    const out = (oldList || []).slice(), seen = new Set(out.map((a) => a.name.toLowerCase()));
    (add || []).forEach((a) => {
      const name = cleanAppName(a && a.name); if (name.length < 2 || seen.has(name.toLowerCase())) return;
      seen.add(name.toLowerCase());
      out.push({ name, aliases: ((a && a.aliases) || []).map((y) => cleanAppName(y, 30)).filter(Boolean).slice(0, 5) });
    });
    return out.slice(0, 40);
  }
  function imgToJpeg(src, maxW) {
    return new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => {
        const k = Math.min(1, maxW / im.naturalWidth), c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k));
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/jpeg", 0.88));
      };
      im.onerror = () => reject(new Error("bad_image"));
      im.src = src;
    });
  }
  // choice: "auto" (ish stolini ochib, agent rasmga oladi) yoki File (foydalanuvchi yuklagan rasm). Topilgan ilovalar ro'yxatini qaytaradi.
  async function pcScanCapture(choice) {
    let jpeg;
    if (choice === "auto") {
      const dsk = pc.mode === "mac" ? "cmd+f3" : "win+d";
      try { await agentDo({ action: "key", combo: dsk }); } catch (e) { /* ignore */ }
      await sleep(1300);
      let r;
      try { r = await agentDo({ action: "screenshot" }, 25000); } finally {
        try { await agentDo({ action: "key", combo: dsk }); } catch (e) { /* ignore */ }   // oynalarni joyiga qaytaradi
      }
      if (!(r && r.data && r.data.ok)) throw new Error("shot");
      jpeg = await imgToJpeg("data:image/png;base64," + r.data.msg, 2200);
    } else {
      const url = URL.createObjectURL(choice);
      try { jpeg = await imgToJpeg(url, 2200); } finally { URL.revokeObjectURL(url); }
    }
    try {
      const a = await api("POST", "/api/screen-apps", { image: jpeg });
      return Array.isArray(a.apps) ? a.apps : [];
    } catch (e) { throw (e && (e.status === 503 || e.code === "no_llm")) ? new Error("no_llm") : new Error("llm"); }
  }
  function pcPickImage() {   // foydalanuvchi bosishi bilan fayl tanlash oynasi; bekor qilinsa null
    return new Promise((resolve) => {
      const inp = $("pcScanFile"); inp.value = "";
      inp.onchange = () => resolve(inp.files[0] || null);
      inp.oncancel = () => resolve(null);
      inp.click();
    });
  }
  const scanBtn = (label, cls, fn) => { const b = document.createElement("button"); b.type = "button"; b.className = cls; b.textContent = label; b.addEventListener("click", fn); return b; };
  function scanScreen(title, text, msg) {
    $("pcScanTitle").textContent = title; $("pcScanText").textContent = text || ""; $("pcScanMsg").textContent = msg || "";
    $("pcScanMsg").classList.toggle("err", !!msg);
    $("pcScanList").classList.add("hidden"); $("pcScanAdd").classList.add("hidden"); $("pcScanBtns").innerHTML = "";
    $("pcScan").classList.remove("hidden");
  }
  function scanAsk() {       // "auto" | Promise<File|null> | null (keyinroq)
    return new Promise((resolve) => {
      const d = t();
      scanScreen(d.scanTitle, d.scanText);
      $("pcScanBtns").append(
        scanBtn(d.scanYes, "btn-primary", () => resolve("auto")),
        scanBtn(d.scanUpload, "btn-ghost sm", () => resolve(pcPickImage())),
        scanBtn(d.scanLater, "btn-ghost sm", () => resolve(null)));
    });
  }
  function scanReview(list) {   // foydalanuvchi ro'yxatni tekshiradi; saqlansa massiv, bekor bo'lsa null
    return new Promise((resolve) => {
      const d = t(); let items = list.map((a) => ({ name: a.name, aliases: a.aliases || [] }));
      scanScreen(d.scanReviewTitle, d.scanReviewText);
      const box = $("pcScanList"), inp = $("pcScanInp");
      const draw = () => {
        box.innerHTML = "";
        items.forEach((a, i) => {
          const chip = document.createElement("span"); chip.className = "pc-app";
          const lab = document.createElement("span"); lab.textContent = a.name;
          const x = document.createElement("button"); x.type = "button"; x.textContent = "✕"; x.setAttribute("aria-label", "remove");
          x.addEventListener("click", () => { items.splice(i, 1); draw(); });
          chip.append(lab, x); box.appendChild(chip);
        });
        box.classList.toggle("hidden", !items.length);
        $("pcScanMsg").textContent = items.length ? "" : d.scanNone;
      };
      const add = () => { const n = cleanAppName(inp.value); if (n.length >= 2 && !items.some((a) => a.name.toLowerCase() === n.toLowerCase())) { items.push({ name: n, aliases: [] }); draw(); } inp.value = ""; inp.focus(); };
      inp.placeholder = d.scanAddPh; $("pcScanAddBtn").textContent = d.scanAddBtn;
      $("pcScanAddBtn").onclick = add; inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); add(); } };
      $("pcScanAdd").classList.remove("hidden"); draw();
      $("pcScanBtns").append(scanBtn(d.scanSave, "btn-primary", () => resolve(items)), scanBtn(d.scanCancel, "btn-ghost sm", () => resolve(null)));
    });
  }
  // Boshida so'raydi → rasm → ilovalar → tekshirish → saqlash
  async function pcScanFlow() {
    if (pc.scanning) return;
    pc.scanning = true; pc.scanAsked = true;
    const d = t();
    try {
      const choice = await scanAsk();
      if (!choice) return;
      scanScreen(d.scanBusy, d.scanBusyText);
      const file = choice === "auto" ? "auto" : await choice;       // yuklash bekor qilinsa null
      if (!file) return;
      let found;
      try { found = await pcScanCapture(file); } catch (e) {
        scanScreen(d.scanTitle, d.scanText, e && e.message === "no_llm" ? d.scanNoLlm : d.scanFail);
        await new Promise((r) => { $("pcScanBtns").append(scanBtn("OK", "btn-primary", r)); });
        return;
      }
      const res = await scanReview(mergeApps(pc.apps, found));
      if (res) { pc.apps = mergeApps([], res); saveKnownApps(); toast(d.scanSaved.replace("{n}", pc.apps.length)); }
    } finally { $("pcScan").classList.add("hidden"); pc.scanning = false; }
  }

  // true — buyruq shu yerda bajarildi
  async function pcSpecial(cmd, txt) {
    if (pc.mode === "phone") { await pcSay(pct("mac")); return true; }
    if (cmd.type === "dictate") { pc.dictate = true; await pcSay(pct("askwrite")); return true; }
    if (cmd.type === "igprofile") {
      let saved = ""; try { saved = localStorage.getItem("pcIg") || ""; } catch (e) { /* ignore */ }
      await pcSay(pct("askname"));
      const raw = await pcAskText(pct("askname"), pct("igph"), saved);
      const u = String(raw || "").trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i, "").replace(/^@/, "").split(/[/?#\s]/)[0].toLowerCase();
      if (!raw || !/^[a-z0-9._]{1,30}$/.test(u)) { await pcSay(pct("cancel")); return true; }
      await pcOpenIg(u); return true;
    }
    if (cmd.type === "tgprofile") {
      await agentDo(Object.assign({ action: "click_win" }, TG_MENU)); await sleep(900);
      await agentDo(Object.assign({ action: "click_win" }, TG_PROFILE));
      await pcSay(pct("tgprof")); return true;
    }
    if (cmd.type === "followers") {
      if (pc.igInfo && pc.igInfo.followers) { await pcSay(pct("igFol").replace("{u}", pc.igInfo.user).replace("{f}", pc.igInfo.followers)); return true; }
      await pcAskScreen("This is a screenshot of the user's screen showing a social media profile (e.g. Instagram). How many followers does the profile have? Also give the following count if visible. If it is not visible, say so."); return true;
    }
    if (cmd.type === "readscreen") { await pcAskScreen("Briefly say what is on the screen and read out the main visible text."); return true; }
    if (cmd.type === "scanapps") {           // ovozli buyruq = rozilik: rasmni olib, ro'yxatga qo'shib, ovozda aytadi
      try {
        const found = await pcScanCapture("auto");
        if (!found.length) { await pcSay(pct("scanNone")); return true; }
        pc.apps = mergeApps(pc.apps, found); saveKnownApps();
        await pcSay(pct("scanOk", pc.apps.length) + ". " + pc.apps.slice(0, 6).map((a) => a.name).join(", "));
      } catch (e) { await pcSay(e && e.message === "no_llm" ? pct("nollm") : pct("scanFail")); }
      return true;
    }
    if (cmd.type === "igstory") {           // Instagram bosh sahifasini ochib, birinchi story doirasini topib bosadi
      try {
        pc.ctx = "instagram";
        await agentDo({ action: "open_url", url: "https://www.instagram.com/" });
        await sleep(4500);
        const r = await agentDo({ action: "screenshot" }, 25000);
        if (!(r && r.data && r.data.ok)) throw new Error("shot");
        const jpeg = await imgToJpeg("data:image/png;base64," + r.data.msg, 1600);
        const loc = await api("POST", "/api/screen-locate", { image: jpeg, target: "the first story circle (avatar ring) in the stories row at the top of the Instagram feed" });
        if (loc.found) { await agentDo({ action: "click", x: loc.x, y: loc.y }); await pcSay(pct("storyOk")); } else await pcSay(pct("storyNo"));
      } catch (e) { await pcSay(e && (e.status === 503 || e.code === "no_llm") ? pct("nollm") : pct("storyNo")); }
      return true;
    }
    if (cmd.type === "listapps") {
      await pcSay(pc.apps.length ? pct("scanList", pc.apps.slice(0, 12).map((a) => a.name).join(", ")) : pct("scanEmpty")); return true;
    }
    return false;
  }

  async function pcHandle(txt) {
    pc.busy = true;
    try {
      if (pc.dictate) {            // «yoz» dan keyingi gap aynan yoziladi
        pc.dictate = false;
        const pre = parseCmd(txt);
        if (!(pre && pre.type === "stop")) {
          await agentDo({ action: "type", text: String(txt).trim().slice(0, 500) });
          await pcSay(pct("type")); return;
        }
      }
      if (pc.awaitIg) {            // Instagram username'i
        pc.awaitIg = false;
        const u = nrm(txt).replace(/\s+nuqta\s+/g, ".").replace(/\s+(pastki chiziq|tire)\s+/g, "_").replace(/^@/, "").replace(/\s+/g, "");
        if (/^[a-z0-9._]{2,30}$/.test(u)) { await pcOpenIg(u); return; }
        pc.awaitIg = true; await pcSay(pct("igbad")); return;
      }
      let cmd = parseCmd(txt);
      if (cmd && ["dictate", "igprofile", "tgprofile", "followers", "readscreen", "scanapps", "listapps", "igstory"].includes(cmd.type)) {
        try { await pcSpecial(cmd, txt); } catch (e) { await pcSay(pct("lost")); }
        return;
      }
      if (!cmd || cmd.type !== "stop") { const cc = matchPcCustom(txt); if (cc) cmd = cc; }
      if (cmd && cmd.type === "say") { await pcSay(cmd.reply || pct("done")); return; }
      if (!cmd) { await pcSay(pct("unknown") + ". " + pct("heard", String(txt).slice(0, 60))); return; }
      if (cmd.type === "stop") { await pcSay(pct("stop")); pcStop(true); return; }
      pc.lastCmd = cmd;
      if (pc.mode === "phone") {
        if (cmd.body.action === "open_url") {
          $("pcPhoneOpen").href = cmd.body.url; $("pcPhoneOpen").textContent = (cmd.name || "").trim() ? t().pcOpenBtn.replace("{n}", cmd.name) : t().pcOpenBtn.replace("{n}", "↗");
          $("pcPhoneOpen").classList.remove("hidden");
          await pcSay(pcReply(cmd));
        } else await pcSay(pct("mac"));
        return;
      }
      try {
        let r;
        for (const [i, b] of (cmd.seq || [cmd.body]).entries()) {
          if (i) await new Promise((res) => setTimeout(res, 700));
          r = await agentFetch("/do", { method: "POST", body: JSON.stringify(b) });
          if (r.data && r.data.error === "app_not_found" && cmd.fallback) r = await agentFetch("/do", { method: "POST", body: JSON.stringify(cmd.fallback) });
          if (!(r.data && r.data.ok)) break;
        }
        if (r.status === 401) { pc.token = ""; pcSave(); renderConnect(); await pcSay(pct("lost")); pcStop(false); return; }
        if (r.data && r.data.ok) { const u0 = String(cmd.body.url || ""); pc.ctx = /instagram\.com/.test(u0) ? "instagram" : cmd.body.app === "telegram" ? "telegram" : /web\.telegram/.test(u0) ? "telegram" : pc.ctx; await pcSay(pcReply(cmd)); }
        else if (r.data && r.data.error === "app_not_found") await pcSay(pct("app"));
        else if (r.data && /mac/.test(r.data.error || "")) await pcSay(pct("mac"));
        else await pcSay(pct("fail"));
      } catch (e) { await pcSay(pct("lost")); pcStop(false); }
    } finally { pc.busy = false; if (pc.listening) { pc.status = "listening"; pcRender(); if (!pc.rec) pcListenOnce(); } }
  }

  async function pcStart() {
    if (!SR) { toast(t().pcNoRec); return; }
    loadPcCmds();
    if (voice.on) stopVoice();
    if (!pc.apps.length && !pc.scanAsked && pc.mode !== "phone" && pc.token) await pcScanFlow();   // sahifa qayta ochilgan bo'lsa ham bir marta so'raydi
    pc.listening = true; pc.last = ""; pc.status = "listening";
    $("connectModal").classList.add("hidden");
    await pcOpenPip();
    pcRender();
    await pcSay(pct("start"));
    if (pc.listening && !pc.rec) pcListenOnce();
  }

  function pcStop(say) {
    pc.listening = false; pc.status = "idle";
    if (pc.rec) { try { pc.rec.abort(); } catch (e) { /* ignore */ } pc.rec = null; }
    if (pc.pip) { try { pc.pip.close(); } catch (e) { /* ignore */ } pc.pip = null; pc.els = null; }
    stopSpeaking();
    $("pcPhoneOpen").classList.add("hidden");
    pcRender();
  }

  function openConnect() {
    const cur = platformKey();
    const order = cur === "apple" ? ["mac", "windows", "phone"] : cur === "android" ? ["phone", "windows", "mac"] : ["windows", "mac", "phone"];
    order.forEach((k, i) => { $("pc-" + k).style.order = i; });
    renderConnect();
    $("connectModal").classList.remove("hidden");
  }


  /* ============ Backend darslari (83 ta, hammasi ochiq) ============ */
  let lessonsCache = null;
  async function openLessons() {
    $("lessonsModal").classList.remove("hidden");
    $("lessonSearch").value = "";
    if (!lessonsCache) {
      try { lessonsCache = (await api("GET", "/api/lessons")).items || []; } catch (e) { lessonsCache = []; }
    }
    renderLessons($("lessonSearch").value);
    $("lessonSearch").focus();
  }
  function lessonLabel(it) { return it["button_" + state.lang] || it.button_uz; }
  function renderLessons(q) {
    q = q.trim().toLowerCase();
    const box = $("lessonList"); box.innerHTML = "";
    let last = null, n = 0;
    (lessonsCache || []).forEach((it) => {
      const lab = lessonLabel(it);
      if (q && !(lab + " " + it.grp).toLowerCase().includes(q)) return;
      n++;
      if (it.grp !== last) { last = it.grp; const h = document.createElement("div"); h.className = "lesson-grp"; h.textContent = it.grp; box.appendChild(h); }
      const b = document.createElement("button");
      b.type = "button"; b.className = "lesson-item"; b.textContent = lab;
      b.addEventListener("click", () => { $("lessonsModal").classList.add("hidden"); const inp = $("input"); inp.value = it.button_uz; autosize(); send(); });
      box.appendChild(b);
    });
    if (!n) box.innerHTML = '<div class="muted-p">' + esc(t().lessonsNone) + "</div>";
  }
  function bindLessons() {
    $("lessonsBtn").addEventListener("click", openLessons);
    $("lessonsClose").addEventListener("click", () => $("lessonsModal").classList.add("hidden"));
    $("lessonsModal").addEventListener("click", (e) => { if (e.target === $("lessonsModal")) $("lessonsModal").classList.add("hidden"); });
    $("lessonSearch").addEventListener("input", (e) => renderLessons(e.target.value));
  }

  function bindPc() {
    $("pcBtn").addEventListener("click", openConnect);
    $("connectClose").addEventListener("click", () => $("connectModal").classList.add("hidden"));
    $("connectModal").addEventListener("click", (e) => {
      if (e.target === $("connectModal")) { $("connectModal").classList.add("hidden"); return; }
      const head = e.target.closest(".os-head");
      if (head && head.closest(".pc-card")) { const k0 = head.closest(".pc-card").dataset.k; const conn = pc.mode === k0 && (k0 === "phone" || !!pc.token); if (!conn) pcConnect(k0); return; }
      const b = e.target.closest("[data-pc]"); if (!b) return;
      const k = b.closest(".os-card").dataset.k, a = b.dataset.pc;
      if (a === "connect") pcConnect(k); else if (a === "start") pcStart(); else if (a === "stop") pcStop(true); else if (a === "disconnect") pcDisconnect(k); else if (a === "scan") pcScanFlow();
    });
    $("pcBarStop").addEventListener("click", () => pcStop(true));
  }

  /* ============ Yordamchilar ============ */
  let toastTimer;
  function toast(msg) {
    const el = $("toast"); el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }
  const openSide = () => $("app").classList.add("side-open");
  const closeSide = () => $("app").classList.remove("side-open");

  /* ============ Hodisalar ============ */
  function bind() {
    document.querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => setMode(b.dataset.tab)));
    $("authForm").addEventListener("submit", submitAuth);
    $("newProject").addEventListener("click", newProject);
    $("adminBtn").addEventListener("click", openAdmin);
    $("adminClose").addEventListener("click", () => $("adminModal").classList.add("hidden"));
    $("adminModal").addEventListener("click", (e) => { if (e.target === $("adminModal")) $("adminModal").classList.add("hidden"); });
    $("adminSend").addEventListener("click", sendAdmin);
    $("openSide").addEventListener("click", openSide);
    $("closeSide").addEventListener("click", closeSide);
    $("overlay").addEventListener("click", closeSide);
    $("logoutBtn").addEventListener("click", async () => { stopVoice(); try { await api("POST", "/api/logout", {}); } catch (e) { /* ignore */ } showAuth(); });
    $("sendBtn").addEventListener("click", () => send());
    $("voiceBtn").addEventListener("click", (e) => { if (!voice.on && window.AIAvatar && window.AIAvatar.onClick()) return; onVoiceBtn(e); });
    $("plusBtn").addEventListener("click", () => $("fileInput").click());
    $("fileInput").addEventListener("change", (e) => { const f = Array.from(e.target.files); e.target.value = ""; addFiles(f); });
    $("input").addEventListener("input", autosize);
    $("input").addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing && !coarse) { e.preventDefault(); send(); }
    });
    $("input").addEventListener("paste", (e) => {
      const files = Array.from((e.clipboardData && e.clipboardData.files) || []).filter((f) => f.type.startsWith("image/"));
      if (files.length) { e.preventDefault(); addFiles(files); }
    });
    document.addEventListener("click", closeLangMenus);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { closeLangMenus(); closeModals(); closeSide(); $("connectModal").classList.add("hidden"); }
    });
    bindExtras();
    bindPc();
    bindLessons();
  }

  async function init() {
    state.lang = detectLang();
    bind();
    applyI18n();
    try {
      const me = await api("GET", "/api/me");
      await showApp(me.user);
    } catch (e) {
      showAuth();
    }
  }
  // GIF tanlagich (gif.js) uchun: faqat kerakli narsalar ochiladi
  window.AIChatHooks = {
    isPremium: () => !!(state.user && state.user.plan === "premium"),
    voiceOn: () => voice.on,
    voiceState: () => voice.state,
    stopVoice: () => { if (voice.on) stopVoice(); },
    async say(txt) { try { await speak({ text: txt, kind: "topic" }, true); } catch (e) { /* ignore */ } },
    lang: () => state.lang,
    async greet(txt) {       // ovozli rejimni yoqadi, salom aytadi, keyin tinglaydi
      if (!voice.on) startVoice();
      try { await speak({ text: txt, kind: "smalltalk" }, true); } catch (e) { /* ignore */ }
      if (voice.on && !state.sending) listen();
    },
    async sendGif(url) {
      const inGroup = group.cur && !$("gComposerWrap").classList.contains("hidden");
      if (inGroup) { await postGroup({ attach: url, text: "" }); return; }
      if (state.pending.length >= 6) { toast(t().maxImages); return; }
      state.pending.push({ data: url, url, loading: false });
      if (!/\.(mp4|webm)(\?|$)/i.test(url)) renderPreview();
      await send();
    },
  };
  init();
})();
