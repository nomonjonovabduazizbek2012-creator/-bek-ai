# AI Chat

Python (faqat standart kutubxona) bilan yozilgan, ChatGPT'ga o'xshash veb-ilova.
Hech qanday paket o'rnatish shart emas — faqat **Python 3.9+** kerak.

## Ishga tushirish

PyCharm'da `server.py` ni oching va yashil ▶ tugmasini bosing.
Yoki: Windows `run.bat`, Mac/Linux `bash run.sh`, yoki `python server.py`.

- Sayt: http://localhost:8000
- Admin panel: http://localhost:8000/admin
- Telefondan (bir xil Wi-Fi): `http://<kompyuter-IP>:8000`

## Yangilashda ma'lumotlar saqlanishi

Eski versiya ustiga yangi fayllarni nusxalang, lekin **`data/` papkasini o'chirmang**
(unda foydalanuvchilar, suhbatlar va rasmlar bor). Baza o'zi yangilanadi.

## Imkoniyatlar

- Ro'yxatdan o'tish, kirish (parollar PBKDF2 bilan himoyalangan)
- Chap tomonda: Yangi loyiha, Admin, Yaqinda (saqlangan loyihalar)
- Til: O'zbekcha / English / Русский (interfeys va AI javoblari tanlangan tilda)
- `+` tugmasi: rasm yuklash (kompyuter yoki telefon galereyasi/kamerasi)
- **Ovozli suhbat:** o'ng pastdagi to'lqin tugmasi. Bosilsa AI tinglaydi, javobni tanlangan tilda ovozda aytadi va yana tinglaydi. «Salom» desangiz: «Salom, <ismingiz>! Sizga qanday yordam bera olaman?». Har bir javobda 🔊 tugmasi ham bor
- **Yuklab olish** tugmasi (tepada): Telefon (Android) / Apple / Windows uchun o'rnatish; o'rnatilgach ikonka ekranda paydo bo'ladi (PWA)
- **Guruhlar** (Telegram kabi): guruh yaratish, a'zo qo'shish/chiqarish, nom o'zgartirish, o'qilmagan belgisi. Xabarga `@AI` yozsangiz, AI guruhda javob beradi
- Guruhda: **rasm yuborish**, **ovozli xabar** (mikrofon tugmasi; HTTPS/localhost kerak), guruh rasmi va sozlamalari (⚙ yoki guruh nomini bosing)
- Profilda **Free / Premium** nishoni. Free'ni bossangiz adminga «Premium bering» so'rovi yoziladi; Premium'ni admin beradi (Admin → Foydalanuvchilar → «Premium berish»)
- **Premium** (admin beradi) farqlari: 🎨 matndan **rasm yaratish** (sutkasiga 20 ta), ⭐ **premium smaylik** to'plami (guruhda; Free foydalanuvchi yubora olmaydi), ismi yonida ⭐ va oltin halqa, 20 tagacha guruh (Free: 3 ta)
- **Rasm yaratish:** chatda «Mushuk rasmini yarat», «Draw a cat», «Нарисуй кота»; guruhda «@AI rasm yarat: tog'». Free foydalanuvchiga «Premium kerak» deb javob beradi
- 35 ta tayyor mavzu (Python, JavaScript, React, HTML, CSS, AI, Docker, Linux va boshqalar)
- Tashqi AI modelni ulasangiz, **istalgan savolga** ChatGPT kabi javob beradi (rasmni ham ko'radi)

## Admin panel (/admin)

Birinchi ro'yxatdan o'tgan foydalanuvchi admin bo'ladi.

- **Boshqaruv** — statistika va AI holati
- **Foydalanuvchilar** — qidirish, bloklash, admin qilish, o'chirish
- **Suhbatlar** — hamma foydalanuvchilarning yozishmalarini ko'rish
- **Xabarlar** — foydalanuvchilar adminga yozganlari; javob yozsangiz, foydalanuvchi o'z oynasida ko'radi
- **Bilim bazasi** — kalit so'z va javoblarni (uz/en/ru) kod yozmasdan qo'shish. **Tugma qo'shish**: yozilgan tugma foydalanuvchi chatida chiqadi. Saqlashda «AI ovozga qo'shilsinmi?» (OK / Yo'q) so'raladi: OK bo'lsa javob AI ovozida to'liq aytiladi
- **Guruhlar** — barcha guruhlar ro'yxati (yozishmalar ko'rinmaydi), o'chirish
- **Ovoz** — server ovozi (Azure), ovoz nomlari, ohang, **sheva lug'ati**, sinab ko'rish
- **AI sozlamalari** — provayder, API kalit, model, qo'shimcha ko'rsatma, ulanishni tekshirish

## Tashqi AI'ni ulash (ixtiyoriy, pullik)

1. OpenAI (platform.openai.com) yoki Anthropic (console.anthropic.com) saytidan API kalit oling
2. Admin panel → **AI sozlamalari**: provayderni tanlang, kalit va model nomini kiriting
3. **Ulanishni tekshirish** tugmasini bosing, keyin Saqlang

OpenAI'ga mos boshqa xizmatlar (OpenRouter, Groq, DeepSeek) uchun «Manzil» maydoniga ularning API manzilini yozing.
Kalit faqat serverda (`data/app.db`) saqlanadi. Muhit o'zgaruvchisi bilan ham berish mumkin: `AI_API_KEY`, `AI_PROVIDER`, `AI_MODEL`, `AI_BASE_URL`.

Javob tartibi: salomlashuv → admin bilim bazasi → tashqi AI (ulangan bo'lsa) → tayyor mavzular.
Tashqi AI xato bersa, foydalanuvchi tayyor javob oladi, xato admin panelda ko'rinadi.

## Kompyuterni ovoz bilan boshqarish (Ulash tugmasi)

Tepadagi **Ulash** tugmasi: Windows / Mac / Telefon. Ulangach «Instagramni och», «Google'da ob-havo qidir», «bloknot och», «yoz: salom», «enter bos», «pastga aylantir», «ovozni oshir», «to'xta» kabi buyruqlarni aytasiz.
1. Saytda Ulash → Windows (yoki Mac) → **Agentni yuklash** (ZIP). Ichida `pc_agent.py` (faqat Python kerak)
2. Windows: `Start-AI-Agent.bat`; Mac: `python3 pc_agent.py` (Accessibility ruxsati kerak). Qora oyna ochiq tursin
3. Saytda **Ulash → OK** → **Boshlash**. Chrome/Edge'da kichik «doim ustida» tinglash oynasi (Picture-in-Picture) chiqadi
- Xavfsizlik: agent faqat `127.0.0.1` da, faqat ruxsat berilgan saytdan (Origin) va faqat OK bosib olingan maxfiy token bilan ishlaydi. Faqat tayyor amallar (sayt/dastur ochish, yozish, tugma, sichqoncha, ovoz); terminal buyruqlari yo'q. Buyruqlarni faqat sizning ovozingiz beradi, AI javoblari hech narsani boshqarmaydi
- Uzish: saytda «Uzish», yoki `python pc_agent.py --forget`. Sinash: `--dry-run`. Windows'da avto-ishga tushirish: `--install-startup`
- Telefon: sichqoncha/klaviatura boshqarib bo'lmaydi; «Instagramni och» desangiz, ochish tugmasi chiqadi

## Rasm yaratish sozlamasi (Admin → Rasm)

- **Pollinations** (standart): bepul, kalit kerak emas. Diqqat: bu uchinchi tomon xizmati, foydalanuvchi yozgan tavsif shu saytga yuboriladi; tezligi va ishlashi kafolatlanmaydi
- **OpenAI**: `gpt-image-1` yoki `dall-e-3`, kalit kerak (pullik). Kalit faqat serverda saqlanadi
- Tashqi AI ulangan bo'lsa, o'zbekcha/ruscha tavsif avtomatik inglizchaga o'giriladi (rasm sifati yaxshiroq bo'ladi)
- «Sinab ko'rish» tugmasi bilan tekshiring

## O'g'il bola ovozi va shevalar

Brauzer ovozi bilan o'zbekcha erkak ovozi kafolatlanmaydi (Chrome'da o'zbek ovozi yo'q; Edge'da «Sardor» bor).
Hamma qurilmada ravon o'zbek o'g'il bola ovozi uchun: Admin → **Ovoz** → Azure Speech kaliti (portal.azure.com → Speech) va hududni kiriting.
Ovoz `uz-UZ-SardorNeural`, ohang +18% (bolaroq). Kalit faqat serverda saqlanadi, brauzerga berilmaydi. Server ovozi haqiqiy Azure bilan men tomondan sinalmagan (soxta server bilan sinaldi).
**Shevalar:** sun'iy ovoz viloyat shevalarini o'zi bilmaydi. «Sheva lug'ati»ga `qanday = qanaqa` ko'rinishida so'zlarni yozasiz, ovoz shuni o'qiydi.

## Ilovani o'rnatish (PWA)

O'rnatish faqat **HTTPS** yoki `localhost`da ishlaydi (`http://192.168...` da brauzer ruxsat bermaydi).

## Ovoz haqida

Ovoz brauzerning o'z imkoniyatidan foydalanadi (bepul, kalit kerak emas):
- Tinglash uchun **Chrome yoki Edge** kerak. Firefox tinglamaydi (javobni o'qib beradi)
- Mikrofon faqat `localhost` yoki **HTTPS** sahifada ishlaydi. Telefondan `http://192.168...` orqali ochsangiz, mikrofon bloklanadi (javobni o'qib berish ishlaydi). Telefonda ham tinglash uchun saytni HTTPS bilan joylashtirish kerak
- O'zbekcha ovoz ko'p kompyuterlarda yo'q. Topilmasa, turkcha ovoz ishlatiladi (o'xshash talaffuz). Yaxshiroq natija uchun Windows: Sozlamalar → Vaqt va til → Nutq → Ovozlar qo'shish

## Fayllar

| Fayl | Vazifasi |
|------|----------|
| `server.py` | Veb-server, API, baza (SQLite), admin API |
| `brain.py`, `topics_more.py` | Tayyor mavzular va javob tanlash |
| `llm.py` | OpenAI va Anthropic ulanishi |
| `imggen.py` | Matndan rasm yaratish |
| `tts.py` | Server ovozi (Azure) va sheva lug'ati |
| `static/` | Sahifalar: `index.html`, `app.js`, `style.css`, `admin.html`, `admin.js`, `admin.css` |
| `data/` | Ishga tushgandan keyin yaratiladi (baza va rasmlar) |

## Eslatma

Internetga chiqarishdan oldin HTTPS (nginx yoki Caddy orqali) qo'shing va cookie'ga `Secure` bayrog'ini yoqing.

## v7: Backend darslari (83 ta)
- Bilim bazasiga 83 ta dars avtomatik qo'shiladi (`curriculum.py`): tugma ("N-dars. Nomi"), ma'lumot javobi, **ovozli javob** (ovozga qo'shilgan) va o'rganish havolalari (YouTube, Google, rasmiy hujjatlar).
- Hammasi ochiq, qulfsiz. Chap menyuda «Backend darslari» (qidiruv bilan) va chatda «📚 Backend darslari» tugmasi.
- «5-dars», «dars 20», «урок 7» deb yozsa ham mos dars chiqadi.
- Havolalar javobda «🔗» dan keyin turadi; ovoz ularni o'qimaydi.
- Darslarni Admin → Bilim bazasi orqali tahrirlash mumkin.

## v8: Frontend darslari + kengaytirilgan ma'lumot
- Yangi 20 ta Frontend darsi (HTML, CSS, JavaScript, React, Tailwind, Git, loyihalar): tugma «F1…F20», ovozli javob, YouTube/Google/rasmiy hujjat havolalari.
- Har dars javobiga «Qanday o'rganish kerak» bo'limi qo'shildi; Backend darslari oxirida Notion kursi havolasi bor.
- Eski bazada backend darslari matni yangilanadi (Admin'da qo'lda tahrirlangan dars matni bir marta qayta yoziladi).

## v9: Aniq ovoz + Tillar + Linux
- Ovozli o'qishda kod, belgi (→ | { } = _ * va h.k.), havola va strelkalar o'qilmaydi; "C++" → "C plyus plyus"; server (Azure) va brauzer ovozi bir xil qoidada tozalaydi (`tts.clean_for_speech` va `stripForSpeech`).
- Yangi: 17 ta dasturlash tili darsi («Til 1…17»: JS, TS, Java, C, C++, C#, Go, Rust, PHP, Kotlin, Swift, Dart, SQL, Bash, Ruby, solishtirish) va 25 ta Linux darsi («Linux 1…25»). Jami 145 ta dars, hammasi ovozli va ochiq.

## v10
- «Ulash» oynasi: qurilma nomini bossangiz «Ulanmoqda…» chiqadi va ulanadi; ulangach kompyuter nomi ko'rinadi. Qo'llanma «Qanday ulanadi?» ichiga yig'ildi.
- Admin → Suhbatlar: markdown/havolalar chiroyli ko'rinadi; har AI javobini o'zgartirish (✏️), o'chirish (🗑), istalgan xabardan keyin (o'rtasiga) yoki oxiriga AI nomidan xabar yozish. Foydalanuvchi suhbatni qayta ochganda ko'radi.
- Admin → Guruhlar: smaylik ro'yxatini (oddiy va Premium) tahrirlash; standart ro'yxat ~235 + ~150 smaylikka kengaytirildi.
- 30 ta yangi «Backend N» darsi (Flask, FastAPI, JWT, xavfsizlik, Redis, Celery, testlar, system design...). Jami 175 dars.

## v11
- Agent (Windows): sayt/Google ochilganda brauzer oynasi kichraytirilgan bo'lsa ham oldinga chiqariladi.
- Admin → «AI ekran boshqaruv»: o'z ovozli buyruqlaringiz (ibora uz/en/ru → havola ochish, dastur, matn yozish, tugma bosish yoki faqat javob) va 3 tilda ovozli javob.

## v11.1
- «Google'dan Instagramni och» avval Google'ni, keyin Instagram'ni ochadi; «brauzerni och», «gugl och» kabi variantlar qo'shildi; noma'lum «X ni och» Google'da X ni qidiradi.

## v12
- Yangi logotip: quloqchinli yuz (face.svg, ikonlar yangilandi).
- Ovozli kompyuter boshqaruvi: tezroq ochish; Telegram/WhatsApp/Steam/Discord kompyuterdagi dasturdan ochiladi (topilmasa web'dan); «Excel/Word yarat», «skrinshot qil», «Instagram profil <nom>», «qidiruvga yoz …», noma'lum «X ni och» Start menyu orqali; oyna/qulflash/almashtirish tugmalari; tushunmasa ko'cha tilida javob va eshitganini aytadi; 5 ta variantdan eng mosini tanlaydi.

## v13: Rasm → PDF va Kod muharriri
- **Rasm → PDF:** chatga rasm yuborsangiz, ostida «PDF tayyor» kartochkasi chiqadi (burchagida **PDF yuklab olish** tugmasi; bir nechta rasm bo'lsa «Hammasi bitta PDF» ham bor). AI yaratgan rasmlar va katta ko'rinishdagi rasm burchagida ham PDF tugmasi bor. PDF brauzerning o'zida quriladi (`static/imgpdf.js`), rasm tashqariga yuborilmaydi.
- **Kod muharriri** (chap menyu → «Kod muharriri»): HTML, CSS, JavaScript, React va Python tablari. Kod yozganingizda xatolar **qizil** chiziq bilan ko'rsatiladi, pastda «Muammolar» ro'yxatida xato matni (tanlangan tilda + asl xato matni) chiqadi. Har xato yonida **Tuzatish** tugmasi, tepada **Hammasini tuzatish**.
- ▶ **Ishga tushirish** (Ctrl+Enter): HTML+CSS+JS birga ko'rinishda ishlaydi; React tabida `App` komponenti chiqadi; Python natijasi konsolda. Ishlash vaqtidagi xatolar ham qizil (qator bilan) ko'rinadi. «Namuna → Xatoli namuna» orqali sinab ko'rish mumkin. Kod avtomatik saqlanadi, tab faylini yoki butun sahifani yuklab olish mumkin.
- Xavfsizlik: JS/React kod izolyatsiyalangan `sandbox` iframe'da ishlaydi. Python kodi **serverda bajarilmaydi**: server faqat sintaksisni tekshiradi (`codecheck.py`, `/api/code/check`, `/api/code/fix`), ishga tushirish brauzerdagi Pyodide'da (Web Worker, «To'xtatish» tugmasi bor).
- Python'ni ishga tushirish uchun birinchi marta internet kerak (Pyodide CDN'dan yuklanadi). Qolgan hammasi (muharrir, React, tekshirgichlar) `static/vendor/` ichida, internetsiz ishlaydi.
- Faqat HTTPS/localhost talab qilinadigan joy yo'q; PWA keshi `ai-chat-v5` ga yangilandi.

## v14: HTML xatolari, GIF (Premium), HTML/CSS/Backend tushuntirishlari
- **Kod muharriri:** HTML tekshirgichi endi `<1h>`, `<dvi>`, `</dvi>`, `< div>`, `class="a"id="b"` kabi xatolarni ham topadi va tuzatadi (masalan, `<1h>salm<1h>` → `<h1>salm</h1>`). «Hammasini tuzatish» HTML, CSS, JS, React va Python uchun ishlaydi.
- **AI bilimi:** «HTML nima?», «CSS nima?», «Backend nima?» (yoki «bekend», «frontend») deb so'ralsa, 0 dan boshlab to'liq tushuntiriladi: nima ekani, teglar va ularning vazifalari, nima uchun kerakligi, tez-tez xatolar, keyingi qadam (uz/en/ru). Matnlar `topics_web.py` da.
- **GIF (faqat Premium):** yozish maydonidagi **GIF** tugmasi (asosiy chat va guruhlarda). Free foydalanuvchiga «faqat Premium» deb chiqadi.
  - **GIF qidirish** uchun Giphy kaliti kerak (bepul: developers.giphy.com): kalitni `GIPHY_API_KEY` muhit o'zgaruvchisiga yozing yoki `giphy_key.txt` faylga (server.py yoniga) qo'ying. Windows: `set GIPHY_API_KEY=kalitingiz` va keyin `run.bat`.
  - Kalit bo'lmasa ham Premium foydalanuvchi **«Qurilmadan GIF»** orqali o'z .gif faylini yuboradi.
  - Tanlangan GIF serverga yuklab olinadi (`/uploads/`), faqat `media*.giphy.com` manzillari qabul qilinadi.

## v15: muharrir xatolari, GIF kutubxonasi (admin), emoji-status (Premium)
- **Kod muharriri:** HTML'dagi `<link href="style.css">` va `<script src="script.js">` endi CSS va JS tablariga avtomatik ulanadi. JS'dagi `getElementById('x')` / `querySelector('#x')` HTML'da yo'q bo'lsa, qizil xato chiqadi va eng o'xshash nom taklif qilinadi (`Cannot read properties of null` xatosining asosiy sababi). Ishlash vaqtidagi xato boshqa tabda bo'lsa ham «Muammolar»da ko'rinadi. HTML tabida `!` yozib **Tab** bossangiz tayyor shablon (head, meta, link, script) chiqadi.
- **Admin panel → «GIF kutubxona»:** rasm, GIF yoki qisqa video (mp4/webm, 8 MB gacha) yuklanadi. Premium foydalanuvchilar **GIF** tugmasidan tanlab yuboradi; video chatda ovozsiz takrorlanuvchi GIF bo'lib ko'rinadi (haqiqiy .gif ga o'girish uchun ffmpeg kerak bo'lardi, shuning uchun video sifatida saqlanadi).
- **Premium emoji-status:** Premium foydalanuvchi profil kartochkasidagi ⭐ / ism / Premium belgisini bossa, emoji tanlaydi. Tanlangan emoji Telegramdagidek ismi yonida (profilda, guruh xabarlarida, a'zolar ro'yxatida) ko'rinadi; tanlanmasa ⭐ turadi.
- Profil kartochkasida uzun email endi chiqib ketmaydi.

## Ovozli boshqaruv — yangi buyruqlar
- «Googleni och» → «Googlega yoz» → «nima deb yozay?» → aytganingiz yoziladi (yoki «salom deb yoz»)
- «ekranga qayt» — ish stoliga (Win+D)
- «Telegramni och», «profilga kir» — Telegram Desktop menyusini bosadi. Oyna ichidagi o'rni kompyuterga qarab farq qilishi mumkin:
  kerak bo'lsa `static/app.js` dagi `TG_MENU` va `TG_PROFILE` (piksel) qiymatlarini o'zgartiring.
- «Instagram profilga kir» — username'ni bir marta aytasiz va saqlanadi.
- «obunachilarni ko'r», «ekranni o'qi» — agent ekran rasmini oladi va admin panelda ulangan AI modelga (vision) yuboradi.
  AI model (API kalit) ulanmagan bo'lsa bu buyruqlar ishlamaydi. Rasm faqat shu buyruq aytilganda yuboriladi.

## v16: ulangandan keyin ekran rasmi → ilovalarni aniqlash
- **Ulash → OK** bosilgach (ilovalar hali saqlanmagan bo'lsa) AI boshida so'raydi: «Ekran rasmini olaymi?». Uchta tugma: **Ha, ekranni ol** (agent ish stolini ochib rasmga oladi va oynalarni joyiga qaytaradi), **Rasm yuklash** (o'zingiz skrinshot tanlaysiz) yoki **Keyinroq**.
- Rasm ulangan AI modelga (Admin → AI sozlamalari, vision kerak) faqat ilovalarni aniqlash uchun yuboriladi (`/api/screen-apps`) va **saqlanmaydi**. Ekranda maxfiy narsa bo'lsa, avval yoping.
- Topilgan ilovalar (masalan Roblox, Chrome) ro'yxati chiqadi: noto'g'risini ✕ bilan olib tashlaysiz, o'zingiz qo'shasiz, **Saqlash**. Ro'yxat shu brauzerda (`localStorage`, `pcApps`) saqlanadi.
- Keyin istalgan payt «**Roblox och**» desangiz ochiladi. Talaffuz farqlari hisobga olinadi («roblox», «roblokis», «роблокс» — hammasi bitta); ilova Start menyu (Mac'da Spotlight) orqali ochiladi. Faqat «roblox» deyish ham yetadi.
- Yangi ovozli buyruqlar: «**ilovalarni aniqla**» (qayta rasmga olib ro'yxatni yangilaydi), «**qaysi ilovalar bor**» (ro'yxatni aytadi). Ulash oynasida ham «Ilovalarni aniqlash» tugmasi bor.
- Mavjud buyruqlar (Instagram, Telegram, Chrome, Word...) avvalgidek ishlaydi: ro'yxatdagi ilova faqat ular topilmaganda tekshiriladi.
- Telefon rejimida ekran rasmi olinmaydi (kompyuter kerak).

## v17
**Globus** — davlat tanlansa: haqiqiy **bayroq rasmi** (250 ta SVG, internetsiz), **shaharlar**, **viloyatlar/hududlar** va **mashhur joylar** (rasmlari Vikipediyadan, bosilsa maqola ochiladi).
- ~27 davlat (O'zbekiston, Qozog'iston, Qirg'iziston, Tojikiston, Turkmaniston, Rossiya, Turkiya, Xitoy, Hindiston, AQSh, Yaponiya, Germaniya, Fransiya, Italiya, Ispaniya, BAA va b.) uchun ro'yxat tayyor, internetsiz ishlaydi (`geo_extra.py`).
- Qolgan davlatlar uchun ulangan AI modeldan so'raladi va bazada saqlanadi (`/api/country-extra`) — AI ulanmagan bo'lsa ko'rsatma chiqadi.

**Ekran boshqaruvi — Instagram** (kompyuter ulangan bo'lsa):
- «reelsga kir» / «relis och» / «reliss qo'y» → Reels ochiladi; «keyingi reels» / «oldingi reels» → ↓ / ↑.
- «storyni ko'r» / «istoriya och» → Instagram ochilib, AI ekrandan birinchi story doirasini topib bosadi (`/api/screen-locate`, AI vision kerak). «keyingi story» → →.
- «directni och» / «instagram xabarlar» → Direct.
- «ekranni skaner qil» → ekranda nima borligini aytadi; «ilovalarni skaner qil» → ilovalar ro'yxatini yangilaydi.
