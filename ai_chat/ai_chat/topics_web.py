"""HTML, CSS, Backend va Frontend haqida 0 dan boshlab batafsil tushuntirishlar (uz / en / ru).
brain.py shu mavzularni eskilarining o'rniga ishlatadi."""

WEB_PATTERNS = [
    ("html", r"(\bhtml\w*|\bteglar\b|\bhtml teg)"),
    ("css", r"\bcss\w*\b"),
    ("backend", r"\b(backend|back-end|back end|bekend|bekkend|бэкенд|бекенд)\b"),
    ("frontend", r"\b(frontend|front-end|front end|fronted|frontent|фронтенд|fullstack|full stack)\b"),
]

WEB_LABELS = {
    "backend": {"uz": "Backend nima?", "en": "What is backend?", "ru": "Что такое backend?"},
}

HTML_UZ = """**HTML nima? (0 dan tushuntiraman)**

**HTML** — *HyperText Markup Language* («gipermatn belgilash tili»). Bu dasturlash tili emas, **belgilash tili**: u kompyuterga «bu — sarlavha, bu — matn, bu — rasm, bu — havola» deb **belgi qo'yib** ko'rsatadi. Internetdagi har bir sahifa (Google, Instagram, bu chat ham) HTML'dan boshlanadi.

**Oddiy o'xshatish:** sahifani uy deb tasavvur qiling.
- **HTML** — uyning devorlari, xonalari, eshigi (tuzilma, *skelet*)
- **CSS** — bo'yoq, mebel, dizayn
- **JavaScript** — elektr, eshikning ochilishi (harakat)

**1. Teg nima?**
Teg — burchakli qavs ichidagi buyruq. Ko'pincha **ochuvchi** va **yopuvchi** juft bo'ladi:
```html
<p>Salom, dunyo!</p>
```
- `<p>` — ochuvchi teg (paragraf boshlandi)
- `Salom, dunyo!` — mazmun
- `</p>` — yopuvchi teg (`/` belgisi bilan; paragraf tugadi)
Ochuvchi + mazmun + yopuvchi birgalikda **element** deyiladi.

**2. Atribut nima?** Tegga qo'shimcha ma'lumot beradi, ochuvchi tegning ichida yoziladi:
```html
<a href="https://google.com" target="_blank">Google'ga o'tish</a>
<img src="mushuk.jpg" alt="Mushuk rasmi" width="200">
```
`href` — havola manzili, `src` — rasm manzili, `alt` — rasm yuklanmasa yoki ko'rmaydigan odam uchun matn.

**3. Sahifaning umumiy tuzilishi**
```html
<!DOCTYPE html>
<html lang="uz">
  <head>
    <meta charset="utf-8">
    <title>Mening sahifam</title>
  </head>
  <body>
    <h1>Salom!</h1>
    <p>Bu mening birinchi sahifam.</p>
  </body>
</html>
```
- `<!DOCTYPE html>` — «bu zamonaviy HTML» deb brauzerga aytadi
- `<html>` — butun sahifa
- `<head>` — ko'rinmaydigan ma'lumot: sarlavha (tab nomi), kodlash, CSS ulanishi
- `<body>` — ekranda ko'rinadigan hamma narsa

**4. Asosiy teglar va vazifalari**
- `<h1>` … `<h6>` — sarlavhalar (h1 eng muhim, sahifada odatda bitta)
- `<p>` — paragraf (matn bloki)
- `<a href="...">` — havola (boshqa sahifaga o'tkazadi)
- `<img src="..." alt="...">` — rasm (yopuvchi tegi yo'q)
- `<ul>` / `<ol>` va `<li>` — nuqtali / raqamli ro'yxat
- `<div>` — umumiy quti (bloklarni guruhlash uchun)
- `<span>` — matn ichidagi kichik qism
- `<button>` — tugma
- `<input>` — kiritish maydoni (matn, parol, belgi…)
- `<form>` — ma'lumot yuboruvchi forma
- `<table>`, `<tr>`, `<td>` — jadval
- `<br>` — yangi qator, `<hr>` — chiziq
- Ma'noli bloklar: `<header>`, `<nav>` (menyu), `<main>`, `<section>`, `<article>`, `<footer>`

**5. Nima uchun HTML kerak? (sabablari)**
- **Brauzer faqat HTML'ni «tushunadi»** — boshqa hammasi (CSS, JS) shunga qo'shiladi.
- **Tuzilma beradi:** sarlavha, matn, rasm tartibi aniq bo'ladi.
- **Qidiruv tizimlari (SEO):** Google sahifani HTML teglari orqali tushunadi (`h1` — asosiy mavzu).
- **Qulaylik (accessibility):** ko'zi ojiz odamlar uchun ekran o'quvchilar `alt`, `h1`, `nav` kabilarga tayanadi.
- **Hamma qurilmada ishlaydi:** kompyuter, telefon, televizor.

**6. Brauzer HTML bilan nima qiladi?**
Faylni yuqoridan pastga o'qiydi → teglardan «daraxt» (DOM) quradi → CSS bilan bezaydi → ekranda chizadi. JavaScript shu daraxtni o'zgartira oladi.

**7. Boshlovchilar tez-tez qiladigan xatolar**
- Tegni yopmaslik: `<p>matn` (kerak: `<p>matn</p>`)
- Teg nomini noto'g'ri yozish: `<1h>` (kerak: `<h1>`), `<dvi>` (kerak: `<div>`)
- Tegni noto'g'ri tartibda yopish: `<b><i>matn</b></i>`
- Atribut qiymatidagi qo'shtirnoqni yopmaslik: `<a href="x>`
- `<img>` da `alt` yozmaslik

**Mashq qiling:** chap menyudagi **Kod muharriri** → HTML tabi. Xato qilsangiz qizil chiziq va xato matni chiqadi, «Tuzatish» tugmasi uni to'g'rilaydi.

**Keyingi qadam:** sahifani chiroyli qilish uchun **CSS**ni o'rganing."""

HTML_EN = """**What is HTML? (from zero)**

**HTML** stands for *HyperText Markup Language*. It is not a programming language but a **markup language**: it labels content so the computer knows "this is a heading, this is text, this is an image, this is a link". Every web page starts with HTML.

**Simple analogy:** think of a page as a house.
- **HTML** — walls, rooms, doors (structure)
- **CSS** — paint and furniture (looks)
- **JavaScript** — electricity and moving doors (behaviour)

**1. What is a tag?** A command in angle brackets, usually in an opening/closing pair:
```html
<p>Hello, world!</p>
```
Opening tag + content + closing tag (with `/`) together form an **element**.

**2. What is an attribute?** Extra information inside the opening tag:
```html
<a href="https://google.com" target="_blank">Go to Google</a>
<img src="cat.jpg" alt="A cat" width="200">
```

**3. Page structure**
```html
<!DOCTYPE html>
<html lang="en">
  <head><meta charset="utf-8"><title>My page</title></head>
  <body>
    <h1>Hello!</h1>
    <p>This is my first page.</p>
  </body>
</html>
```
`<head>` holds invisible info (title, encoding, CSS links); `<body>` holds everything you see.

**4. Main tags and what they do**
- `<h1>`–`<h6>` headings · `<p>` paragraph · `<a>` link · `<img>` image
- `<ul>/<ol>` + `<li>` lists · `<div>` generic box · `<span>` small inline part
- `<button>` button · `<input>` input field · `<form>` form · `<table>` table
- Semantic blocks: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`

**5. Why do we need HTML?**
- Browsers only understand HTML as the base — CSS and JS build on top of it.
- It gives structure; search engines (SEO) read tags like `h1`.
- Accessibility: screen readers rely on `alt`, headings and `nav`.
- It works on every device.

**6. Common beginner mistakes:** forgetting to close a tag, misspelled tag names (`<1h>` instead of `<h1>`), wrong closing order, unclosed quotes, missing `alt`.

**Practice:** open **Code editor** → HTML tab. Mistakes get red underlines with messages, and “Fix” corrects them.

**Next step:** learn **CSS** to style your page."""

HTML_RU = """**Что такое HTML? (с нуля)**

**HTML** — *HyperText Markup Language*, «язык гипертекстовой разметки». Это не язык программирования, а **язык разметки**: он помечает содержимое — «это заголовок, это текст, это картинка, это ссылка». Любая веб-страница начинается с HTML.

**Аналогия:** страница — это дом.
- **HTML** — стены, комнаты, двери (структура)
- **CSS** — краска и мебель (внешний вид)
- **JavaScript** — электричество и открывание дверей (поведение)

**1. Что такое тег?** Команда в угловых скобках, чаще всего парная:
```html
<p>Привет, мир!</p>
```
Открывающий тег + содержимое + закрывающий тег (со знаком `/`) вместе называются **элементом**.

**2. Что такое атрибут?** Дополнительная информация внутри открывающего тега:
```html
<a href="https://google.com" target="_blank">Перейти в Google</a>
<img src="cat.jpg" alt="Кот" width="200">
```

**3. Структура страницы**
```html
<!DOCTYPE html>
<html lang="ru">
  <head><meta charset="utf-8"><title>Моя страница</title></head>
  <body>
    <h1>Привет!</h1>
    <p>Это моя первая страница.</p>
  </body>
</html>
```
В `<head>` — невидимая информация (название вкладки, кодировка, подключение CSS), в `<body>` — всё, что видно на экране.

**4. Основные теги и их задачи**
- `<h1>`–`<h6>` заголовки · `<p>` абзац · `<a>` ссылка · `<img>` изображение
- `<ul>/<ol>` + `<li>` списки · `<div>` универсальный блок · `<span>` часть текста
- `<button>` кнопка · `<input>` поле ввода · `<form>` форма · `<table>` таблица
- Смысловые блоки: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`

**5. Зачем нужен HTML?**
- Браузер понимает именно HTML — CSS и JS добавляются сверху.
- Он задаёт структуру; поисковики (SEO) читают теги вроде `h1`.
- Доступность: программы чтения с экрана опираются на `alt`, заголовки и `nav`.
- Работает на любом устройстве.

**6. Частые ошибки новичков:** не закрыт тег, опечатка в имени тега (`<1h>` вместо `<h1>`), неверный порядок закрытия, незакрытые кавычки, нет `alt`.

**Практика:** **Редактор кода** → вкладка HTML. Ошибки подчёркиваются красным с пояснением, кнопка «Исправить» всё поправит.

**Дальше:** изучите **CSS**, чтобы оформить страницу."""

CSS_UZ = """**CSS nima? (0 dan tushuntiraman)**

**CSS** — *Cascading Style Sheets* («pog'onali uslublar jadvali»). HTML sahifaga **nima borligini** aytsa, CSS **qanday ko'rinishini** aytadi: rang, shrift, o'lcham, joylashuv, animatsiya. CSS'siz hamma sayt oddiy oq fonda qora matn bo'lib qolardi.

**Nega alohida?** Tuzilma (HTML) va dizayn (CSS) ajratilsa, bitta CSS fayl bilan yuzlab sahifa ko'rinishini bir zumda o'zgartirish mumkin.

**1. CSS qoidasi qanday yoziladi**
```css
h1 {
  color: royalblue;
  font-size: 32px;
}
```
- `h1` — **selektor** (kimga tegishli: barcha `<h1>` larga)
- `{ ... }` — qoidalar bloki
- `color` — **xususiyat** (nima o'zgaradi), `royalblue` — **qiymat** (qanday bo'ladi)
- Har qoida oxirida `;` bo'ladi, `:` xususiyat va qiymatni ajratadi

**2. Selektorlar — kimni bezaymiz?**
- `p` — teg bo'yicha (hamma paragraf)
- `.karta` — **class** bo'yicha (`<div class="karta">`) — eng ko'p ishlatiladi
- `#bosh` — **id** bo'yicha (`<h1 id="bosh">`, sahifada bitta bo'ladi)
- `a:hover` — sichqoncha ustiga kelganda
- `div p` — `div` ichidagi paragraflar

**3. CSS'ni HTML'ga ulash usullari**
```html
<link rel="stylesheet" href="style.css">   <!-- alohida fayl (eng yaxshisi) -->
<style> p { color: red; } </style>         <!-- sahifa ichida -->
<p style="color: red;">Matn</p>            <!-- teg ichida (kam tavsiya) -->
```

**4. Eng ko'p ishlatiladigan xususiyatlar**
- Rang: `color` (matn), `background` (fon)
- Matn: `font-size`, `font-family`, `font-weight`, `text-align`
- O'lcham: `width`, `height`
- Birliklar: `px` (piksel), `%` (foiz), `rem`/`em` (shrift o'lchamiga nisbatan), `vh`/`vw` (ekran o'lchami)
- Bezak: `border`, `border-radius` (yumaloq burchak), `box-shadow` (soya)

**5. Quti modeli (box model)** — har bir element to'rt qatlamli quti:
`content` (mazmun) → `padding` (ichki masofa) → `border` (hoshiya) → `margin` (tashqi masofa).

**6. Joylashuv**
```css
.qator { display: flex; gap: 12px; justify-content: center; align-items: center; }
```
`flex` — elementlarni qator yoki ustunda chiroyli joylashtiradi; `grid` — jadval ko'rinishidagi joylashuv; `position` — aniq joyga qo'yish.

**7. Telefonga moslashish (responsive)**
```css
@media (max-width: 600px) { .karta { width: 100%; } }
```

**8. «Cascade» degani nima?** Bir elementga bir nechta qoida tegsa, **o'ziga aniqroq** va **pastroqda yozilgan** qoida g'olib bo'ladi.

**9. Nima uchun CSS kerak? (sabablari)**
- Sayt chiroyli va tushunarli bo'lishi uchun (birinchi taassurot)
- Bitta joyda o'zgartirib, butun saytga qo'llash uchun
- Telefon va kompyuterga moslashish uchun
- Animatsiya va effektlar uchun (JavaScript'siz ham)

**10. Tez-tez uchraydigan xatolar**
- `;` yoki `}` ni unutish
- Xususiyat nomini noto'g'ri yozish: `colr` (kerak: `color`)
- Birlikni noto'g'ri yozish: `10xp` (kerak: `10px`), birliksiz `width: 100`
- Noto'g'ri rang kodi: `#12` (kerak: `#123` yoki `#112233`)

**Mashq qiling:** **Kod muharriri** → CSS tabi; xatolar qizil chiqadi va «Tuzatish» to'g'rilaydi. **Keyingi qadam:** JavaScript — sahifani «jonlantirish»."""

CSS_EN = """**What is CSS? (from zero)**

**CSS** (*Cascading Style Sheets*) controls how a page **looks**: colours, fonts, sizes, layout, animations. HTML says *what is on the page*; CSS says *how it looks*. Without CSS every site would be black text on white.

**Why separate?** Keep structure (HTML) and design (CSS) apart and one CSS file can restyle hundreds of pages.

**1. A CSS rule**
```css
h1 {
  color: royalblue;
  font-size: 32px;
}
```
`h1` is the **selector** (who), `color` is the **property** (what changes), `royalblue` is the **value**. Each declaration ends with `;`.

**2. Selectors:** `p` (tag) · `.card` (class, most used) · `#main` (id, one per page) · `a:hover` (mouse over) · `div p` (paragraphs inside a div).

**3. Adding CSS to HTML**
```html
<link rel="stylesheet" href="style.css">
<style> p { color: red; } </style>
<p style="color: red;">Text</p>
```
A separate file is best.

**4. Common properties:** `color`, `background`, `font-size`, `font-family`, `text-align`, `width`, `height`, `border`, `border-radius`, `box-shadow`. Units: `px`, `%`, `rem`, `em`, `vh`, `vw`.

**5. Box model:** content → padding → border → margin.

**6. Layout**
```css
.row { display: flex; gap: 12px; justify-content: center; align-items: center; }
```
`flex` and `grid` arrange elements; `position` places them exactly.

**7. Responsive design:** `@media (max-width: 600px) { ... }` adapts to phones.

**8. “Cascade”:** when several rules match, the more specific and the later one wins.

**9. Why CSS?** Nice and readable sites, one change affects the whole site, phone/desktop adaptation, animations without JavaScript.

**10. Common mistakes:** missing `;` or `}`, misspelled property (`colr`), wrong unit (`10xp`), bad colour code (`#12`).

**Practice:** **Code editor** → CSS tab. **Next:** JavaScript to bring the page to life."""

CSS_RU = """**Что такое CSS? (с нуля)**

**CSS** (*Cascading Style Sheets*, «каскадные таблицы стилей») отвечает за **внешний вид** страницы: цвета, шрифты, размеры, расположение, анимации. HTML говорит *что есть на странице*, CSS — *как это выглядит*. Без CSS любой сайт был бы чёрным текстом на белом фоне.

**Зачем отдельно?** Структура (HTML) и дизайн (CSS) разделены — один CSS-файл меняет вид сотен страниц.

**1. Правило CSS**
```css
h1 {
  color: royalblue;
  font-size: 32px;
}
```
`h1` — **селектор** (к кому), `color` — **свойство** (что меняем), `royalblue` — **значение**. Каждое объявление заканчивается `;`.

**2. Селекторы:** `p` (тег) · `.card` (класс, самый частый) · `#main` (id, один на странице) · `a:hover` (при наведении) · `div p` (абзацы внутри div).

**3. Подключение CSS**
```html
<link rel="stylesheet" href="style.css">
<style> p { color: red; } </style>
<p style="color: red;">Текст</p>
```
Лучше всего — отдельный файл.

**4. Частые свойства:** `color`, `background`, `font-size`, `font-family`, `text-align`, `width`, `height`, `border`, `border-radius`, `box-shadow`. Единицы: `px`, `%`, `rem`, `em`, `vh`, `vw`.

**5. Блочная модель:** content → padding → border → margin.

**6. Расположение**
```css
.row { display: flex; gap: 12px; justify-content: center; align-items: center; }
```
`flex` и `grid` раскладывают элементы; `position` ставит точно.

**7. Адаптивность:** `@media (max-width: 600px) { ... }` подстраивает под телефон.

**8. «Каскад»:** если подходит несколько правил, побеждает более точное и написанное позже.

**9. Зачем CSS?** Красивый и понятный сайт, одно изменение — весь сайт, адаптация под телефон и компьютер, анимации без JavaScript.

**10. Частые ошибки:** пропущены `;` или `}`, опечатка в свойстве (`colr`), неверная единица (`10xp`), неверный код цвета (`#12`).

**Практика:** **Редактор кода** → вкладка CSS. **Дальше:** JavaScript — чтобы «оживить» страницу."""

BACKEND_UZ = """**Backend nima? (0 dan tushuntiraman)**

**Backend** — saytning **ko'rinmaydigan, server tomonidagi qismi**. Siz ekranda ko'rgan hamma narsa (tugma, rasm, dizayn) — **frontend**. Tugmani bosganda esa «orqada» ishlaydigan narsa — ma'lumotni saqlash, tekshirish, hisoblash — bu **backend**.

**Restoran o'xshatishi:**
- **Frontend** — zal: stol, menyu, ofitsiant (mijoz ko'radigan joy)
- **Backend** — oshxona: oshpaz, mahsulotlar ombori (mijoz ko'rmaydi, lekin ovqatni shu yerda tayyorlaydi)
- **API** — ofitsiant: buyurtmani zaldan oshxonaga, ovqatni oshxonadan zalga olib boradi
- **Baza (database)** — ombor: hamma ma'lumot saqlanadigan joy

**1. Backend nima qiladi? (asosiy vazifalari)**
- **Ma'lumotni saqlaydi va o'qiydi:** foydalanuvchilar, xabarlar, buyurtmalar (bazada)
- **Mantiqni bajaradi:** narxni hisoblash, xabarni tekshirish, qidirish
- **Kimligingizni tekshiradi:** ro'yxatdan o'tish, login, parol (autentifikatsiya)
- **Ruxsatlarni nazorat qiladi:** kim nimani ko'ra oladi (masalan, admin va oddiy foydalanuvchi)
- **Xavfsizlikni ta'minlaydi:** parolni shifrlash, hujumlardan himoya
- **Boshqa xizmatlar bilan bog'laydi:** to'lov tizimi, pochta, SMS, sun'iy intellekt

**2. U qanday ishlaydi? (so'rov va javob)**
1. Siz tugmani bosasiz → brauzer serverga **so'rov** (request) yuboradi
2. Backend so'rovni qabul qilib, bazadan ma'lumot oladi/yozadi
3. Natijani **javob** (response) sifatida qaytaradi (odatda JSON)
4. Frontend javobni ekranda ko'rsatadi

Aloqa **HTTP** protokoli orqali bo'ladi. Asosiy so'rov turlari: `GET` (olish), `POST` (yuborish/yaratish), `PUT` (yangilash), `DELETE` (o'chirish). Javob holat kodlari: `200` — yaxshi, `404` — topilmadi, `500` — serverda xato.

**3. Eng kichik misol (Python, Flask)**
```python
from flask import Flask, jsonify
app = Flask(__name__)

@app.route("/salom")
def salom():
    return jsonify({"xabar": "Salom, dunyo!"})

app.run()
```
Brauzerda `http://localhost:5000/salom` ochilsa, server javob qaytaradi.

**4. Qaysi tillarda yoziladi?** Python (Django, Flask, FastAPI), JavaScript (Node.js, Express), Java (Spring), PHP (Laravel), C# (.NET), Go. Boshlovchiga **Python** yoki **Node.js** tavsiya etiladi.

**5. Ma'lumotlar bazasi:** SQL bazalar (PostgreSQL, MySQL, SQLite) — jadval ko'rinishida; NoSQL (MongoDB) — hujjat ko'rinishida.

**6. Nima uchun backend kerak? (sabablari)**
- Ma'lumot **saqlanishi** kerak: sahifani yopsangiz ham xabarlaringiz yo'qolmasligi uchun
- **Xavfsizlik:** parol va maxfiy kalitlarni brauzerda saqlab bo'lmaydi — ularni faqat server biladi
- **Umumiy ma'lumot:** bir odamning xabari boshqasiga yetishi uchun markaz kerak
- **Og'ir hisob-kitoblar** va sun'iy intellekt serverda bajariladi

**7. Backend dasturchi yo'li (0 dan):** 1) Python yoki JavaScript → 2) HTTP va API → 3) SQL va baza → 4) Flask/Django yoki Express → 5) Autentifikatsiya va xavfsizlik → 6) Git → 7) Docker va serverga joylash.

**Tez-tez xatolar:** parolni ochiq saqlash, foydalanuvchi kiritganini tekshirmaslik, xatolarni ushlamaslik.

**Eslatma:** bu loyihaning o'zi ham Python backend'da (`server.py`) ishlaydi. «Darslar» bo'limida Backend darslari bor."""

BACKEND_EN = """**What is backend? (from zero)**

**Backend** is the **invisible, server-side part** of a website. Everything you see (buttons, images, design) is the **frontend**. What happens "behind the scenes" when you press a button — storing, checking, calculating — is the **backend**.

**Restaurant analogy:**
- **Frontend** — the dining room: tables, menu, waiter
- **Backend** — the kitchen and storeroom: where food is actually made
- **API** — the waiter carrying orders and dishes between them
- **Database** — the storeroom with all the data

**1. What does a backend do?**
- Stores and reads data (users, messages, orders) in a database
- Runs the logic (prices, validation, search)
- Checks who you are (sign-up, login, passwords — authentication)
- Controls permissions (who can see what)
- Keeps things secure (password hashing, attack protection)
- Connects to other services (payments, email, SMS, AI)

**2. How does it work? (request → response)**
1. You click → the browser sends a **request** to the server
2. The backend reads/writes the database
3. It sends back a **response** (usually JSON)
4. The frontend shows it on screen

They talk over **HTTP**: `GET` (read), `POST` (create), `PUT` (update), `DELETE` (remove). Status codes: `200` OK, `404` not found, `500` server error.

**3. Smallest example (Python, Flask)**
```python
from flask import Flask, jsonify
app = Flask(__name__)

@app.route("/hello")
def hello():
    return jsonify({"message": "Hello, world!"})

app.run()
```

**4. Languages:** Python (Django, Flask, FastAPI), JavaScript (Node.js, Express), Java (Spring), PHP (Laravel), C# (.NET), Go. Beginners: Python or Node.js.

**5. Databases:** SQL (PostgreSQL, MySQL, SQLite) store tables; NoSQL (MongoDB) stores documents.

**6. Why do we need a backend?** Data must persist after you close the page; secrets and passwords can't live in the browser; people need a shared centre to exchange data; heavy work and AI run on the server.

**7. Roadmap from zero:** Python or JS → HTTP & APIs → SQL → Flask/Django or Express → authentication & security → Git → Docker & deployment.

Note: this very project runs on a Python backend (`server.py`)."""

BACKEND_RU = """**Что такое backend? (с нуля)**

**Backend** — **невидимая серверная часть** сайта. Всё, что вы видите (кнопки, картинки, дизайн), — **frontend**. А то, что происходит «за кулисами» при нажатии кнопки — хранение, проверка, расчёты, — это **backend**.

**Аналогия с рестораном:**
- **Frontend** — зал: столы, меню, официант
- **Backend** — кухня и склад: здесь готовят
- **API** — официант, который носит заказы и блюда
- **База данных** — склад со всеми данными

**1. Что делает backend?**
- Хранит и читает данные (пользователи, сообщения, заказы) в базе
- Выполняет логику (цены, проверки, поиск)
- Проверяет, кто вы (регистрация, вход, пароли — аутентификация)
- Управляет правами (кто что видит)
- Обеспечивает безопасность (хеширование паролей, защита от атак)
- Связывает с другими сервисами (платежи, почта, SMS, ИИ)

**2. Как это работает (запрос → ответ)**
1. Вы нажимаете → браузер отправляет **запрос** на сервер
2. Backend читает/записывает базу
3. Возвращает **ответ** (обычно JSON)
4. Frontend показывает его на экране

Общение идёт по **HTTP**: `GET` (получить), `POST` (создать), `PUT` (обновить), `DELETE` (удалить). Коды: `200` — ок, `404` — не найдено, `500` — ошибка сервера.

**3. Минимальный пример (Python, Flask)**
```python
from flask import Flask, jsonify
app = Flask(__name__)

@app.route("/hello")
def hello():
    return jsonify({"message": "Привет, мир!"})

app.run()
```

**4. Языки:** Python (Django, Flask, FastAPI), JavaScript (Node.js, Express), Java (Spring), PHP (Laravel), C# (.NET), Go. Новичкам — Python или Node.js.

**5. Базы данных:** SQL (PostgreSQL, MySQL, SQLite) — таблицы; NoSQL (MongoDB) — документы.

**6. Зачем нужен backend?** Данные должны сохраняться после закрытия страницы; пароли и ключи нельзя хранить в браузере; нужен общий центр для обмена данными; тяжёлые вычисления и ИИ работают на сервере.

**7. Путь с нуля:** Python или JS → HTTP и API → SQL → Flask/Django или Express → аутентификация и безопасность → Git → Docker и деплой.

Кстати, этот проект сам работает на Python-backend (`server.py`)."""

FRONTEND_UZ = """**Frontend nima? (0 dan tushuntiraman)**

**Frontend** — foydalanuvchi **ko'radigan va bosadigan** qism: sahifa, tugmalar, menyu, ranglar, animatsiyalar. Brauzerda (telefon yoki kompyuterda) ishlaydi.

**Uch asosiy ustun:**
- **HTML** — tuzilma (nima bor: sarlavha, matn, rasm)
- **CSS** — dizayn (qanday ko'rinadi)
- **JavaScript** — harakat (bosilganda nima bo'ladi)

Katta loyihalarda **React**, Vue kabi kutubxonalar ishlatiladi: sahifani kichik qayta ishlatiladigan bo'laklarga (komponentlarga) bo'ladi.

**Frontend dasturchi nima qiladi?**
- Dizaynni (rasmni) ishlaydigan sahifaga aylantiradi
- Sahifani telefon va kompyuterga moslashtiradi (responsive)
- Backend'dan ma'lumot oladi va ko'rsatadi (API orqali)
- Formalarni tekshiradi, animatsiya qo'shadi
- Sayt tez va hamma uchun qulay bo'lishini ta'minlaydi

**Backend bilan farqi:** frontend — «zal» (mijoz ko'radi), backend — «oshxona» (server, baza, xavfsizlik). Ikkalasini ham biladigan dasturchi — **fullstack**.

**Boshlash yo'li:** 1) HTML → 2) CSS → 3) JavaScript → 4) Git → 5) React → 6) API bilan ishlash.

**Mashq:** **Kod muharriri** (HTML, CSS, JavaScript, React tablari) — xatolarni qizil ko'rsatadi va tuzatadi. Batafsil: «HTML nima?», «CSS nima?», «Backend nima?» deb so'rang."""

FRONTEND_EN = """**What is frontend? (from zero)**

**Frontend** is the part users **see and click**: pages, buttons, menus, colours, animations. It runs in the browser (phone or computer).

**Three pillars:** **HTML** (structure) · **CSS** (design) · **JavaScript** (behaviour). Big projects add libraries like **React** or Vue that split a page into reusable components.

**What a frontend developer does:** turns designs into working pages, makes them responsive, fetches data from the backend through APIs, validates forms, adds animation, keeps sites fast and accessible.

**Versus backend:** frontend is the dining room, backend is the kitchen (server, database, security). Someone who does both is **fullstack**.

**Roadmap:** HTML → CSS → JavaScript → Git → React → working with APIs.

**Practice:** the **Code editor** (HTML, CSS, JavaScript, React tabs) shows errors in red and fixes them. Ask “What is HTML?”, “What is CSS?”, “What is backend?” for details."""

FRONTEND_RU = """**Что такое frontend? (с нуля)**

**Frontend** — часть, которую пользователь **видит и нажимает**: страницы, кнопки, меню, цвета, анимации. Работает в браузере (на телефоне или компьютере).

**Три основы:** **HTML** (структура) · **CSS** (дизайн) · **JavaScript** (поведение). В больших проектах добавляют **React** или Vue — они делят страницу на повторно используемые компоненты.

**Что делает frontend-разработчик:** превращает дизайн в рабочую страницу, делает её адаптивной, получает данные с backend через API, проверяет формы, добавляет анимации, следит за скоростью и доступностью.

**Отличие от backend:** frontend — зал, backend — кухня (сервер, база, безопасность). Кто умеет и то и другое — **fullstack**.

**Путь:** HTML → CSS → JavaScript → Git → React → работа с API.

**Практика:** **Редактор кода** (вкладки HTML, CSS, JavaScript, React) подсвечивает ошибки красным и исправляет их. Спросите «Что такое HTML?», «Что такое CSS?», «Что такое backend?»."""

WEB_TOPICS = {
    "html": {"uz": HTML_UZ, "en": HTML_EN, "ru": HTML_RU},
    "css": {"uz": CSS_UZ, "en": CSS_EN, "ru": CSS_RU},
    "backend": {"uz": BACKEND_UZ, "en": BACKEND_EN, "ru": BACKEND_RU},
    "frontend": {"uz": FRONTEND_UZ, "en": FRONTEND_EN, "ru": FRONTEND_RU},
}
