"""AI javoblari: kalit so'zlar bo'yicha ishlaydigan oddiy bilim bazasi (uz / en / ru).

Tashqi kutubxona kerak emas. Agar OPENAI_API_KEY berilgan bo'lsa, server.py
noma'lum savollarni OpenAI'ga yo'naltiradi (ixtiyoriy).
"""
import re

LANGS = ("uz", "en", "ru")

# Boshlang'ich tugmalar (tartib muhim)
MAIN_TOPICS = ["python", "javascript", "react", "html", "css", "ai"]
ALL_TOPICS = ["python", "javascript", "react", "html", "css", "ai",
              "nodejs", "django", "sql", "git", "ml", "api"]

LABELS = {
    "python": {"uz": "Python nima?", "en": "What is Python?", "ru": "Что такое Python?"},
    "javascript": {"uz": "JavaScript nima?", "en": "What is JavaScript?", "ru": "Что такое JavaScript?"},
    "react": {"uz": "React nima?", "en": "What is React?", "ru": "Что такое React?"},
    "html": {"uz": "HTML nima?", "en": "What is HTML?", "ru": "Что такое HTML?"},
    "css": {"uz": "CSS nima?", "en": "What is CSS?", "ru": "Что такое CSS?"},
    "ai": {"uz": "Sun'iy intellekt nima?", "en": "What is AI?", "ru": "Что такое искусственный интеллект?"},
    "nodejs": {"uz": "Node.js nima?", "en": "What is Node.js?", "ru": "Что такое Node.js?"},
    "django": {"uz": "Django nima?", "en": "What is Django?", "ru": "Что такое Django?"},
    "sql": {"uz": "SQL nima?", "en": "What is SQL?", "ru": "Что такое SQL?"},
    "git": {"uz": "Git nima?", "en": "What is Git?", "ru": "Что такое Git?"},
    "ml": {"uz": "Mashinali o'qitish nima?", "en": "What is machine learning?", "ru": "Что такое машинное обучение?"},
    "api": {"uz": "API nima?", "en": "What is an API?", "ru": "Что такое API?"},
}

# Kalit so'zlar (tartib muhim: aniqroqlari oldin)
PATTERNS = [
    ("nodejs", r"\b(node\.?js|node|нод)\b"),
    ("react", r"\b(react|reactjs|реакт)\b"),
    ("django", r"\b(django|джанго)\b"),
    ("python", r"\b(python|пайтон|питон)\b"),
    ("javascript", r"\b(javascript|js|жс|джаваскрипт)\b"),
    ("html", r"\bhtml\b"),
    ("css", r"\bcss\b"),
    ("sql", r"\b(sql|mysql|postgres\w*|database|baza|bazasi|база|базы)\b"),
    ("git", r"\b(git|github|гит|гитхаб)\b"),
    ("ml", r"(machine learning|mashinali|\bml\b|машинн\w* обучен)"),
    ("ai", r"(suniy intellekt|suniy aql|artificial intelligence|\bai\b|\bии\b|искусственн|нейросет)"),
    ("api", r"\b(api|апи)\b"),
]

GREET_RE = re.compile(r"\b(salom|assalomu alaykum|assalom|hello|hi|hey|привет|здравствуй\w*|салом)\b")
THANKS_RE = re.compile(r"(rahmat|raxmat|thanks|thank you|спасибо|благодар)")
HOW_RE = re.compile(r"(qalaysiz|qalaysan|ishlar qalay|how are you|как дела|как ты)")
WHO_RE = re.compile(r"(sen kimsan|siz kimsiz|kimsan|who are you|what can you do|nima qila olasan|ты кто|кто ты|что ты умеешь)")

TOPICS = {
    "python": {
        "uz": """**Python** — o'qish oson va juda kuchli dasturlash tili. 1991-yilda Guido van Rossum yaratgan.

**Nimalar uchun ishlatiladi:**
- Veb-saytlar (Django, Flask)
- Sun'iy intellekt va ma'lumotlar tahlili
- Avtomatlashtirish, skriptlar, Telegram botlar

```python
ism = input("Ismingiz: ")
print("Salom,", ism)
```

Boshlash uchun python.org saytidan o'rnating va oddiy dasturlardan boshlang.""",
        "en": """**Python** is an easy-to-read yet very powerful programming language, created by Guido van Rossum in 1991.

**What it is used for:**
- Websites (Django, Flask)
- AI and data analysis
- Automation, scripts, Telegram bots

```python
name = input("Your name: ")
print("Hello,", name)
```

To start, install it from python.org and begin with small programs.""",
        "ru": """**Python** — простой для чтения и очень мощный язык программирования, созданный Гвидо ван Россумом в 1991 году.

**Для чего используется:**
- Сайты (Django, Flask)
- Искусственный интеллект и анализ данных
- Автоматизация, скрипты, Telegram-боты

```python
name = input("Ваше имя: ")
print("Привет,", name)
```

Чтобы начать, установите его с python.org и пишите небольшие программы.""",
    },
    "javascript": {
        "uz": """**JavaScript (JS)** — brauzerda ishlaydigan dasturlash tili. Saytlarni jonlantiradi: tugmalar, animatsiyalar, formalar.

**Xususiyatlari:**
- Har bir brauzerda ishlaydi
- Node.js yordamida serverda ham ishlaydi
- React, Vue kabi kutubxonalar uning ustiga qurilgan

```javascript
const salom = (ism) => console.log("Salom, " + ism);
salom("Dunyo");
```""",
        "en": """**JavaScript (JS)** is the programming language of the browser. It brings websites to life: buttons, animations, forms.

**Key points:**
- Runs in every browser
- Runs on servers too via Node.js
- Libraries like React and Vue are built on it

```javascript
const hello = (name) => console.log("Hello, " + name);
hello("World");
```""",
        "ru": """**JavaScript (JS)** — язык программирования браузера. Он оживляет сайты: кнопки, анимации, формы.

**Особенности:**
- Работает в любом браузере
- Через Node.js работает и на сервере
- На нём построены React, Vue и другие библиотеки

```javascript
const hello = (name) => console.log("Привет, " + name);
hello("Мир");
```""",
    },
    "react": {
        "uz": """**React** — foydalanuvchi interfeyslarini qurish uchun JavaScript kutubxonasi (Meta tomonidan yaratilgan).

**Asosiy g'oyalar:**
- **Komponentlar** — qayta ishlatiladigan interfeys bo'laklari
- **State** — komponent holati, o'zgarsa sahifa avtomatik yangilanadi
- **JSX** — JavaScript ichida HTML'ga o'xshash yozuv

```jsx
function Salom({ ism }) {
  return <h1>Salom, {ism}!</h1>;
}
```

Boshlash uchun odatda Vite ishlatiladi: `npm create vite@latest`.""",
        "en": """**React** is a JavaScript library for building user interfaces, created by Meta.

**Core ideas:**
- **Components** — reusable pieces of UI
- **State** — component data; when it changes the page updates automatically
- **JSX** — HTML-like syntax inside JavaScript

```jsx
function Hello({ name }) {
  return <h1>Hello, {name}!</h1>;
}
```

Most people start with Vite: `npm create vite@latest`.""",
        "ru": """**React** — библиотека JavaScript для создания интерфейсов, разработана Meta.

**Основные идеи:**
- **Компоненты** — переиспользуемые части интерфейса
- **State** — состояние компонента, при изменении страница обновляется сама
- **JSX** — HTML-подобный синтаксис внутри JavaScript

```jsx
function Hello({ name }) {
  return <h1>Привет, {name}!</h1>;
}
```

Обычно начинают с Vite: `npm create vite@latest`.""",
    },
    "html": {
        "uz": """**HTML** — veb-sahifaning skeleti. U sahifada nima borligini belgilaydi: sarlavha, matn, rasm, havola.

**Asosiy teglar:**
- `<h1>` — sarlavha
- `<p>` — paragraf
- `<img>` — rasm
- `<a>` — havola

```html
<h1>Salom!</h1>
<p>Bu mening birinchi sahifam.</p>
```

HTML tuzilmani beradi, CSS ko'rinishni, JavaScript esa harakatni.""",
        "en": """**HTML** is the skeleton of a web page. It defines what is on the page: headings, text, images, links.

**Main tags:**
- `<h1>` — heading
- `<p>` — paragraph
- `<img>` — image
- `<a>` — link

```html
<h1>Hello!</h1>
<p>This is my first page.</p>
```

HTML gives structure, CSS gives looks, JavaScript gives behavior.""",
        "ru": """**HTML** — скелет веб-страницы. Он определяет, что есть на странице: заголовки, текст, картинки, ссылки.

**Основные теги:**
- `<h1>` — заголовок
- `<p>` — абзац
- `<img>` — картинка
- `<a>` — ссылка

```html
<h1>Привет!</h1>
<p>Это моя первая страница.</p>
```

HTML задаёт структуру, CSS — внешний вид, JavaScript — поведение.""",
    },
    "css": {
        "uz": """**CSS** — veb-sahifaning dizayni: ranglar, shriftlar, joylashuv va animatsiyalar.

**Imkoniyatlari:**
- Rang, shrift, o'lcham
- Flexbox va Grid bilan joylashuv
- Telefon va kompyuterga moslashish (media query)
- Animatsiyalar

```css
h1 {
  color: royalblue;
  font-size: 32px;
}
```""",
        "en": """**CSS** controls how a web page looks: colors, fonts, layout and animations.

**What it can do:**
- Colors, fonts, sizes
- Layout with Flexbox and Grid
- Adapt to phones and desktops (media queries)
- Animations

```css
h1 {
  color: royalblue;
  font-size: 32px;
}
```""",
        "ru": """**CSS** отвечает за внешний вид страницы: цвета, шрифты, расположение и анимации.

**Что умеет:**
- Цвета, шрифты, размеры
- Раскладка через Flexbox и Grid
- Адаптация под телефон и компьютер (media query)
- Анимации

```css
h1 {
  color: royalblue;
  font-size: 32px;
}
```""",
    },
    "ai": {
        "uz": """**Sun'iy intellekt (AI)** — kompyuterlarga odamga xos vazifalarni bajarishni o'rgatish: matnni tushunish, rasmni tanish, qaror qabul qilish.

**Qayerda uchraydi:**
- Chatbotlar va ovozli yordamchilar
- Rasm va matn yaratish
- Tarjima, tavsiya tizimlari
- Tibbiyot va transportda

**Qanday ishlaydi:** model juda ko'p ma'lumotdan o'rganadi va yangi savollarga javob berishda shu tajribadan foydalanadi.""",
        "en": """**Artificial intelligence (AI)** is teaching computers to do tasks that normally need humans: understanding text, recognizing images, making decisions.

**Where you see it:**
- Chatbots and voice assistants
- Image and text generation
- Translation, recommendation systems
- Medicine and transport

**How it works:** a model learns from huge amounts of data and uses that experience to answer new questions.""",
        "ru": """**Искусственный интеллект (ИИ)** — обучение компьютеров задачам, которые обычно решает человек: понимать текст, распознавать картинки, принимать решения.

**Где встречается:**
- Чат-боты и голосовые помощники
- Создание изображений и текста
- Перевод, рекомендательные системы
- Медицина и транспорт

**Как работает:** модель учится на огромном объёме данных и использует этот опыт, отвечая на новые вопросы.""",
    },
    "nodejs": {
        "uz": """**Node.js** — JavaScript'ni brauzerdan tashqarida, serverda ishlatish imkonini beradi.

**Nima uchun kerak:**
- Backend va API yozish
- Real vaqtli ilovalar (chat)
- npm orqali minglab tayyor paketlar

```javascript
console.log("Node.js ishlayapti!");
```

Ishga tushirish: `node app.js`""",
        "en": """**Node.js** lets you run JavaScript outside the browser, on a server.

**Why use it:**
- Backend and API development
- Real-time apps (chat)
- Thousands of ready packages through npm

```javascript
console.log("Node.js is running!");
```

Run it with: `node app.js`""",
        "ru": """**Node.js** позволяет запускать JavaScript вне браузера — на сервере.

**Зачем нужен:**
- Backend и API
- Приложения реального времени (чаты)
- Тысячи готовых пакетов через npm

```javascript
console.log("Node.js работает!");
```

Запуск: `node app.js`""",
    },
    "django": {
        "uz": """**Django** — Python'dagi mashhur veb-framework. "Batteries included" tamoyili bilan keladi: kerakli narsalarning ko'pi ichida tayyor.

**Ichida bor:**
- ORM (bazada ishlash)
- Autentifikatsiya (login, parol)
- Admin panel
- Xavfsizlik himoyalari

```bash
django-admin startproject mysite
python manage.py runserver
```""",
        "en": """**Django** is a popular Python web framework that comes "batteries included" — most things you need are built in.

**Built in:**
- ORM (working with databases)
- Authentication (login, passwords)
- Admin panel
- Security protections

```bash
django-admin startproject mysite
python manage.py runserver
```""",
        "ru": """**Django** — популярный веб-фреймворк на Python по принципу «всё включено»: большинство нужного уже встроено.

**Внутри есть:**
- ORM (работа с базой данных)
- Аутентификация (логин, пароль)
- Админ-панель
- Защита безопасности

```bash
django-admin startproject mysite
python manage.py runserver
```""",
    },
    "sql": {
        "uz": """**SQL** — ma'lumotlar bazasi bilan ishlash tili. U jadvallardagi ma'lumotni olish, qo'shish, o'zgartirish va o'chirish uchun ishlatiladi.

**Asosiy buyruqlar:**
- `SELECT` — o'qish
- `INSERT` — qo'shish
- `UPDATE` — yangilash
- `DELETE` — o'chirish

```sql
SELECT ism, yosh FROM foydalanuvchilar WHERE yosh > 18;
```

Mashhur bazalar: PostgreSQL, MySQL, SQLite.""",
        "en": """**SQL** is the language for working with databases. It is used to read, add, change and delete data in tables.

**Main commands:**
- `SELECT` — read
- `INSERT` — add
- `UPDATE` — change
- `DELETE` — remove

```sql
SELECT name, age FROM users WHERE age > 18;
```

Popular databases: PostgreSQL, MySQL, SQLite.""",
        "ru": """**SQL** — язык для работы с базами данных. С его помощью читают, добавляют, изменяют и удаляют данные в таблицах.

**Основные команды:**
- `SELECT` — чтение
- `INSERT` — добавление
- `UPDATE` — изменение
- `DELETE` — удаление

```sql
SELECT name, age FROM users WHERE age > 18;
```

Популярные базы: PostgreSQL, MySQL, SQLite.""",
    },
    "git": {
        "uz": """**Git** — kod o'zgarishlarini kuzatib boruvchi versiyalarni boshqarish tizimi. Xato qilsangiz, avvalgi holatga qaytishingiz mumkin. **GitHub** esa kodni internetda saqlash va birga ishlash joyi.

**Asosiy buyruqlar:**
```bash
git init
git add .
git commit -m "birinchi commit"
git push
```""",
        "en": """**Git** is a version control system that tracks changes in code. If you make a mistake, you can go back. **GitHub** is a place to store code online and collaborate.

**Main commands:**
```bash
git init
git add .
git commit -m "first commit"
git push
```""",
        "ru": """**Git** — система контроля версий, которая отслеживает изменения кода. Если ошиблись, можно вернуться назад. **GitHub** — место для хранения кода в интернете и совместной работы.

**Основные команды:**
```bash
git init
git add .
git commit -m "первый коммит"
git push
```""",
    },
    "ml": {
        "uz": """**Mashinali o'qitish (Machine Learning)** — sun'iy intellektning bir yo'nalishi. Dasturchi qoidalarni yozmaydi, kompyuter ma'lumotlardan qonuniyatlarni o'zi topadi.

**Turlari:**
- **Nazoratli o'qitish** — javoblari ma'lum misollardan o'rganish
- **Nazoratsiz o'qitish** — guruhlarni o'zi topish
- **Mustahkamlovchi o'qitish** — sinov va xato orqali o'rganish

Python'da buning uchun scikit-learn, PyTorch, TensorFlow kutubxonalari ishlatiladi.""",
        "en": """**Machine learning** is a branch of AI. Instead of writing rules by hand, the computer finds patterns in data on its own.

**Types:**
- **Supervised learning** — learning from examples with known answers
- **Unsupervised learning** — finding groups by itself
- **Reinforcement learning** — learning by trial and error

In Python it is done with scikit-learn, PyTorch and TensorFlow.""",
        "ru": """**Машинное обучение** — направление ИИ. Вместо ручного написания правил компьютер сам находит закономерности в данных.

**Виды:**
- **Обучение с учителем** — на примерах с известными ответами
- **Обучение без учителя** — самостоятельный поиск групп
- **Обучение с подкреплением** — методом проб и ошибок

В Python для этого используют scikit-learn, PyTorch и TensorFlow.""",
    },
    "api": {
        "uz": """**API** — dasturlar bir-biri bilan gaplashishi uchun "o'rtadagi eshik". Masalan, ilovangiz ob-havo xizmatidan ma'lumot so'raydi va javob oladi.

**Misol:** brauzerdan so'rov yuborish

```javascript
const res = await fetch("/api/me");
const data = await res.json();
```

Eng ko'p ishlatiladigan turi — REST API, ma'lumot odatda JSON formatida keladi.""",
        "en": """**API** is a "doorway" that lets programs talk to each other. For example, your app asks a weather service for data and gets an answer.

**Example:** sending a request from the browser

```javascript
const res = await fetch("/api/me");
const data = await res.json();
```

The most common kind is REST API, and data usually comes as JSON.""",
        "ru": """**API** — «дверь», через которую программы общаются друг с другом. Например, ваше приложение запрашивает данные у сервиса погоды и получает ответ.

**Пример:** запрос из браузера

```javascript
const res = await fetch("/api/me");
const data = await res.json();
```

Самый частый вид — REST API, данные обычно приходят в формате JSON.""",
    },
}

TEXT = {
    "greet": {
        "uz": "Salom, **{name}**! 👋\n\nSizga qanday yordam bera olaman? Quyidagi mavzulardan birini tanlang yoki o'z savolingizni yozing.",
        "en": "Hello, **{name}**! 👋\n\nHow can I help you? Pick a topic below or type your own question.",
        "ru": "Привет, **{name}**! 👋\n\nЧем я могу вам помочь? Выберите тему ниже или напишите свой вопрос.",
    },
    "thanks": {
        "uz": "Marhamat, **{name}**! 😊 Yana savolingiz bo'lsa, yozing.",
        "en": "You're welcome, **{name}**! 😊 Ask me anything else.",
        "ru": "Пожалуйста, **{name}**! 😊 Спрашивайте ещё.",
    },
    "how": {
        "uz": "Yaxshi, rahmat, **{name}**! 😊 Sizga qanday yordam bera olaman?",
        "en": "I'm doing great, thanks, **{name}**! 😊 How can I help you?",
        "ru": "Всё отлично, спасибо, **{name}**! 😊 Чем могу помочь?",
    },
    "who": {
        "uz": "Men **AI** — dasturlash va texnologiyalar bo'yicha yordamchiman. Python, JavaScript, React va boshqa mavzularni tushuntirib bera olaman. Savolingizni yozing yoki mavzuni tanlang.",
        "en": "I'm **AI**, an assistant for programming and technology. I can explain Python, JavaScript, React and more. Type your question or pick a topic.",
        "ru": "Я **AI** — помощник по программированию и технологиям. Могу объяснить Python, JavaScript, React и другое. Напишите вопрос или выберите тему.",
    },
    "unknown": {
        "uz": "Kechirasiz, bu savolga hozircha aniq javob topa olmadim. 🤔\n\nQuyidagi mavzulardan birini tanlang yoki chap tomondagi **Admin** orqali adminga yozing.",
        "en": "Sorry, I couldn't find a precise answer to that yet. 🤔\n\nPick one of the topics below or write to the admin using **Admin** on the left.",
        "ru": "Извините, пока не нашёл точного ответа на этот вопрос. 🤔\n\nВыберите одну из тем ниже или напишите админу через **Админ** слева.",
    },
    "image": {
        "uz": "🖼️ Rasmingiz qabul qilindi va loyihaga saqlandi. Hozircha rasm ichidagini tahlil qila olmayman, lekin matnli savollarga javob beraman.",
        "en": "🖼️ Your image was received and saved in the project. I can't analyze image contents yet, but I can answer text questions.",
        "ru": "🖼️ Ваше изображение получено и сохранено в проекте. Содержимое изображений я пока не анализирую, но отвечаю на текстовые вопросы.",
    },
}


def norm(text):
    text = text.lower()
    for ch in "'’ʻʼ`´":
        text = text.replace(ch, "")
    return text


def detect_topic(text):
    t = norm(text)
    for key, pattern in PATTERNS:
        if re.search(pattern, t):
            return key
    return None


def suggestions(lang, keys):
    return [{"key": k, "text": LABELS[k][lang]} for k in keys]


def default_suggestions(lang, custom=None):
    """Boshlang'ich tugmalar + admin bilim bazasida qo'shilgan tugmalar."""
    out = suggestions(lang, MAIN_TOPICS)
    out.insert(0, {"key": "imggen", "text": {"uz": "🎨 Rasm yaratish", "en": "🎨 Create image", "ru": "🎨 Создать картинку"}.get(lang, "🎨 Rasm yaratish")})
    out.insert(1, {"key": "lessons", "text": {"uz": "📚 Darslar: Backend, Frontend, Tillar, Linux", "en": "📚 Lessons: Backend, Frontend, Languages, Linux", "ru": "📚 Уроки: Backend, Frontend, Языки, Linux"}.get(lang, "📚 Darslar")})
    for item in custom or []:
        if item.get("category"):
            continue
        label = (item.get("button_" + lang) or item.get("button_uz") or item.get("button_en")
                 or item.get("button_ru") or "").strip()
        if label:
            out.append({"key": "kb%s" % item.get("id"), "text": label})
    return out[:16]


def related(current):
    """Joriy mavzudan keyin boshqa 4 ta mavzu tavsiya qilinadi."""
    others = [k for k in ALL_TOPICS if k != current]
    i = ALL_TOPICS.index(current) if current in ALL_TOPICS else 0
    rotated = others[i % len(others):] + others[:i % len(others)]
    return rotated[:4]


# ---------------------------------------------------------------- qo'shimcha mavzularni birlashtirish
import topics_more  # noqa: E402

PRIORITY = {"llm", "neural", "prompt", "learn", "mobile"}
_more_first = [p for p in topics_more.MORE_PATTERNS if p[0] in PRIORITY]
_more_rest = [p for p in topics_more.MORE_PATTERNS if p[0] not in PRIORITY]
import topics_office  # noqa: E402
import topics_web  # noqa: E402  (HTML/CSS/Backend/Frontend: 0 dan batafsil)

PATTERNS = topics_office.OFFICE_PATTERNS + topics_web.WEB_PATTERNS + _more_first + PATTERNS + _more_rest
LABELS.update(topics_more.MORE_LABELS)
LABELS.update(topics_web.WEB_LABELS)
LABELS.update(topics_office.OFFICE_LABELS)
TOPICS.update(topics_more.MORE_TOPICS)
TOPICS.update(topics_web.WEB_TOPICS)
TOPICS.update(topics_office.OFFICE_TOPICS)
ALL_TOPICS = ALL_TOPICS + [k for k in list(topics_more.MORE_TOPICS) + list(topics_web.WEB_TOPICS) + list(topics_office.OFFICE_TOPICS) if k not in ALL_TOPICS]
_COMPILED = [(k, re.compile(p)) for k, p in PATTERNS]


def detect_topic(text):  # noqa: F811  (yuqoridagi eskisini almashtiradi)
    t = norm(text)
    for key, rx in _COMPILED:
        if rx.search(t):
            return key
    return None


def match_custom(text, custom):
    """Admin qo'shgan mavzular: kalit so'zlar vergul bilan ajratilgan."""
    t = norm(text)
    for item in custom or []:
        for l in LANGS:  # tugma matnining o'zi bosilganda ham shu javob chiqadi
            label = norm(item.get("button_" + l, "")).strip()
            if label and label == t.strip():
                return item
        for kw in str(item.get("keywords", "")).split(","):
            kw = norm(kw).strip()
            if len(kw) >= 2 and re.search(r"(?<!\d)" + re.escape(kw) + r"(?!\d)", t):
                return item
    return None


def analyze(text, name, lang, has_images=False, custom=None):
    """(tur, javob matni, tavsiya tugmalari) qaytaradi.
    tur: "smalltalk" | "custom" | "topic" | "images" | "unknown"
    """
    if lang not in LANGS:
        lang = "uz"
    t = norm(text or "")
    prefix = TEXT["image"][lang] if has_images else ""

    def join(*parts):
        return "\n\n".join(p for p in parts if p)

    if not t.strip():
        return "images", prefix, default_suggestions(lang, custom)

    for key, regex in (("who", WHO_RE), ("how", HOW_RE), ("thanks", THANKS_RE), ("greet", GREET_RE)):
        # salomlashuv faqat qisqa gaplarda (uzun savol ichidagi "hi" ni e'tiborsiz qoldiramiz)
        if regex.search(t) and len(t.split()) <= 6 and not detect_topic(t):
            return "smalltalk", join(prefix, TEXT[key][lang].replace("{name}", name)), default_suggestions(lang, custom)

    item = match_custom(t, custom)
    if item:
        ans = item.get("answer_" + lang) or item.get("answer_uz") or item.get("answer_en") or item.get("answer_ru") or ""
        if ans:
            return "custom", join(prefix, ans), default_suggestions(lang, custom)

    topic = detect_topic(t)
    if topic:
        return "topic", join(prefix, TOPICS[topic][lang]), suggestions(lang, related(topic))

    return "unknown", join(prefix, TEXT["unknown"][lang]), default_suggestions(lang, custom)


def reply(text, name, lang, has_images=False, custom=None):
    """Eski interfeys: (javob, tugmalar, aniq javob topildimi)."""
    kind, out, sugg = analyze(text, name, lang, has_images, custom)
    return out, sugg, kind != "unknown"
