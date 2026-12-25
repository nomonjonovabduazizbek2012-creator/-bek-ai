"""Qo'shimcha oflayn mavzular (brain.py ga qo'shiladi). Yangi mavzu qo'shish uchun
MORE_TOPICS, MORE_LABELS va MORE_PATTERNS ga bir xil kalit bilan yozing.
Admin panelning "Bilim bazasi" bo'limi orqali ham kod yozmasdan mavzu qo'shish mumkin."""

MORE_PATTERNS = [
    ("typescript", r"\b(typescript|тайпскрипт)\b"),
    ("java", r"\b(java|джава)\b"),
    ("cpp", r"(c\+\+|\bcpp\b|си плюс плюс)"),
    ("csharp", r"(c#|c sharp|си шарп)"),
    ("php", r"\b(php|пхп)\b"),
    ("go", r"(golang|\bgo (tili|language|programming)|язык go)"),
    ("rust", r"\b(rust|раст)\b"),
    ("mobile", r"(mobil ilova|mobile app|android|\bios\b|flutter|мобильн\w+ приложен)"),
    ("linux", r"\b(linux|ubuntu|линукс|убунту)\b"),
    ("docker", r"\b(docker|докер)\b"),
    ("ide", r"(vs ?code|visual studio code|pycharm|пайчарм)"),
    ("oop", r"(\boop\b|\bооп\b|object.oriented|объектно)"),
    ("algorithm", r"(algoritm|algorithm|алгоритм)"),
    ("frontend", r"(frontend|backend|fullstack|full stack|фронтенд|бэкенд)"),
    ("internet", r"\b(http|https|dns|brauzer|browser|браузер)\b"),
    ("security", r"(kiber|cyber|кибер)"),
    ("cloud", r"(\bcloud\b|bulutli|облач|\baws\b|\bazure\b)"),
    ("blockchain", r"(blockchain|blokcheyn|блокчейн|bitcoin|биткоин)"),
    ("llm", r"(chatgpt|\bgpt\b|\bllm\b|katta til model|large language|языков\w+ модел)"),
    ("neural", r"(neyron|neural|нейрон)"),
    ("learn", r"(dasturlash\w* (qanday )?organ|dasturchi bol|learn (to )?(code|programming)|learn coding|научиться программир|стать программист)"),
    ("prompt", r"(prompt|промпт)"),
    ("json", r"\bjson\b"),
]

MORE_LABELS = {
    "typescript": {"uz": "TypeScript nima?", "en": "What is TypeScript?", "ru": "Что такое TypeScript?"},
    "java": {"uz": "Java nima?", "en": "What is Java?", "ru": "Что такое Java?"},
    "cpp": {"uz": "C++ nima?", "en": "What is C++?", "ru": "Что такое C++?"},
    "csharp": {"uz": "C# nima?", "en": "What is C#?", "ru": "Что такое C#?"},
    "php": {"uz": "PHP nima?", "en": "What is PHP?", "ru": "Что такое PHP?"},
    "go": {"uz": "Go (Golang) nima?", "en": "What is Go (Golang)?", "ru": "Что такое Go (Golang)?"},
    "rust": {"uz": "Rust nima?", "en": "What is Rust?", "ru": "Что такое Rust?"},
    "mobile": {"uz": "Mobil ilova qanday yaratiladi?", "en": "How are mobile apps made?", "ru": "Как создают мобильные приложения?"},
    "linux": {"uz": "Linux nima?", "en": "What is Linux?", "ru": "Что такое Linux?"},
    "docker": {"uz": "Docker nima?", "en": "What is Docker?", "ru": "Что такое Docker?"},
    "ide": {"uz": "VS Code va PyCharm nima?", "en": "What are VS Code and PyCharm?", "ru": "Что такое VS Code и PyCharm?"},
    "oop": {"uz": "OOP nima?", "en": "What is OOP?", "ru": "Что такое ООП?"},
    "algorithm": {"uz": "Algoritm nima?", "en": "What is an algorithm?", "ru": "Что такое алгоритм?"},
    "frontend": {"uz": "Frontend va Backend nima?", "en": "What are frontend and backend?", "ru": "Что такое фронтенд и бэкенд?"},
    "internet": {"uz": "HTTP va internet qanday ishlaydi?", "en": "How do HTTP and the internet work?", "ru": "Как работают HTTP и интернет?"},
    "security": {"uz": "Kiberxavfsizlik nima?", "en": "What is cybersecurity?", "ru": "Что такое кибербезопасность?"},
    "cloud": {"uz": "Bulutli hisoblash (Cloud) nima?", "en": "What is cloud computing?", "ru": "Что такое облачные вычисления?"},
    "blockchain": {"uz": "Blockchain nima?", "en": "What is blockchain?", "ru": "Что такое блокчейн?"},
    "llm": {"uz": "ChatGPT qanday ishlaydi?", "en": "How does ChatGPT work?", "ru": "Как работает ChatGPT?"},
    "neural": {"uz": "Neyron tarmoq nima?", "en": "What is a neural network?", "ru": "Что такое нейронная сеть?"},
    "learn": {"uz": "Dasturlashni qanday o'rganaman?", "en": "How do I learn programming?", "ru": "Как научиться программированию?"},
    "prompt": {"uz": "Yaxshi prompt qanday yoziladi?", "en": "How do I write a good prompt?", "ru": "Как написать хороший промпт?"},
    "json": {"uz": "JSON nima?", "en": "What is JSON?", "ru": "Что такое JSON?"},
}

MORE_TOPICS = {
    "typescript": {
        "uz": """**TypeScript** — JavaScript'ga **turlar** qo'shadigan til (Microsoft yaratgan). Kod ishga tushishidan oldin xatolarni topadi, so'ng oddiy JavaScript'ga aylantiriladi.

```typescript
let yosh: number = 20;
yosh = "yigirma"; // xato: son o'rniga matn
```

Katta loyihalarda va React bilan keng ishlatiladi.""",
        "en": """**TypeScript** is JavaScript with **types** (created by Microsoft). It catches mistakes before the code runs and then compiles to plain JavaScript.

```typescript
let age: number = 20;
age = "twenty"; // error: text instead of a number
```

Widely used in large projects and with React.""",
        "ru": """**TypeScript** — это JavaScript с **типами** (создан Microsoft). Он находит ошибки до запуска кода и затем компилируется в обычный JavaScript.

```typescript
let age: number = 20;
age = "двадцать"; // ошибка: текст вместо числа
```

Часто используется в больших проектах и с React.""",
    },
    "java": {
        "uz": """**Java** — obyektga yo'naltirilgan, barqaror dasturlash tili (Sun Microsystems, 1995). Kod JVM (Java Virtual Machine) ustida ishlaydi, shuning uchun bir xil dastur turli tizimlarda yuradi.

**Qayerda ishlatiladi:**
- Yirik korxona tizimlari va banklar
- Android ilovalari (an'anaviy ravishda)
- Minecraft (Java Edition)

```java
System.out.println("Salom, dunyo!");
```""",
        "en": """**Java** is a stable, object-oriented programming language (Sun Microsystems, 1995). Code runs on the JVM (Java Virtual Machine), so the same program runs on many systems.

**Where it is used:**
- Large enterprise systems and banks
- Android apps (traditionally)
- Minecraft (Java Edition)

```java
System.out.println("Hello, world!");
```""",
        "ru": """**Java** — стабильный объектно-ориентированный язык (Sun Microsystems, 1995). Код работает на JVM (Java Virtual Machine), поэтому одна программа запускается на разных системах.

**Где используется:**
- Крупные корпоративные системы и банки
- Android-приложения (традиционно)
- Minecraft (Java Edition)

```java
System.out.println("Привет, мир!");
```""",
    },
    "cpp": {
        "uz": """**C++** — C tilining davomi, juda tez ishlaydigan til. Xotira va tezlik ustidan to'liq nazorat beradi.

**Qayerda ishlatiladi:**
- O'yinlar va o'yin dvigatellari
- Brauzerlar, operatsion tizim qismlari
- Tezlik muhim bo'lgan dasturlar

```cpp
#include <iostream>
int main() {
    std::cout << "Salom!" << std::endl;
}
```""",
        "en": """**C++** is an extension of C and a very fast language. It gives full control over memory and speed.

**Where it is used:**
- Games and game engines
- Browsers, parts of operating systems
- Performance-critical software

```cpp
#include <iostream>
int main() {
    std::cout << "Hello!" << std::endl;
}
```""",
        "ru": """**C++** — продолжение языка C, очень быстрый язык. Даёт полный контроль над памятью и скоростью.

**Где используется:**
- Игры и игровые движки
- Браузеры, части операционных систем
- Программы, где важна скорость

```cpp
#include <iostream>
int main() {
    std::cout << "Привет!" << std::endl;
}
```""",
    },
    "csharp": {
        "uz": """**C#** (си-шарп) — Microsoft yaratgan zamonaviy til, **.NET** platformasida ishlaydi.

**Qayerda ishlatiladi:**
- Windows dasturlari
- **Unity** o'yinlari
- Veb-saytlar (ASP.NET)

```csharp
Console.WriteLine("Salom!");
```""",
        "en": """**C#** (C-sharp) is a modern language from Microsoft that runs on the **.NET** platform.

**Where it is used:**
- Windows applications
- **Unity** games
- Websites (ASP.NET)

```csharp
Console.WriteLine("Hello!");
```""",
        "ru": """**C#** (си-шарп) — современный язык от Microsoft, работает на платформе **.NET**.

**Где используется:**
- Windows-приложения
- Игры на **Unity**
- Сайты (ASP.NET)

```csharp
Console.WriteLine("Привет!");
```""",
    },
    "php": {
        "uz": """**PHP** — serverda ishlaydigan veb-dasturlash tili. Ko'plab saytlar, jumladan **WordPress** PHP'da yozilgan. Mashhur framework — **Laravel**.

```php
<?php
echo "Salom, dunyo!";
?>
```""",
        "en": """**PHP** is a server-side web programming language. Many sites, including **WordPress**, are written in PHP. A popular framework is **Laravel**.

```php
<?php
echo "Hello, world!";
?>
```""",
        "ru": """**PHP** — серверный язык веб-программирования. На нём написано много сайтов, включая **WordPress**. Популярный фреймворк — **Laravel**.

```php
<?php
echo "Привет, мир!";
?>
```""",
    },
    "go": {
        "uz": """**Go (Golang)** — Google yaratgan oddiy va tez til. Bir vaqtda ko'p ishni bajarish (goroutine) uchun qulay.

**Qayerda ishlatiladi:** serverlar, bulutli xizmatlar. Docker va Kubernetes Go'da yozilgan.

```go
package main
import "fmt"
func main() { fmt.Println("Salom!") }
```""",
        "en": """**Go (Golang)** is a simple and fast language created at Google. It is great for doing many things at once (goroutines).

**Where it is used:** servers and cloud services. Docker and Kubernetes are written in Go.

```go
package main
import "fmt"
func main() { fmt.Println("Hello!") }
```""",
        "ru": """**Go (Golang)** — простой и быстрый язык, созданный в Google. Удобен для выполнения многих задач одновременно (горутины).

**Где используется:** серверы и облачные сервисы. Docker и Kubernetes написаны на Go.

```go
package main
import "fmt"
func main() { fmt.Println("Привет!") }
```""",
    },
    "rust": {
        "uz": """**Rust** — tez va xavfsiz til. Xotira xatolarini kod yozilayotganda (kompilyatsiyada) ushlaydi, shu bilan birga axlat yig'uvchisiz ishlaydi.

**Qayerda ishlatiladi:** tizim dasturlari, brauzer qismlari, tezlik va xavfsizlik muhim joylar.

```rust
fn main() {
    println!("Salom!");
}
```""",
        "en": """**Rust** is a fast and safe language. It catches memory mistakes at compile time and runs without a garbage collector.

**Where it is used:** system software, browser components, anywhere speed and safety matter.

```rust
fn main() {
    println!("Hello!");
}
```""",
        "ru": """**Rust** — быстрый и безопасный язык. Он ловит ошибки памяти на этапе компиляции и работает без сборщика мусора.

**Где используется:** системное ПО, компоненты браузеров, везде, где важны скорость и безопасность.

```rust
fn main() {
    println!("Привет!");
}
```""",
    },
    "mobile": {
        "uz": """**Mobil ilova** yaratishning asosiy yo'llari:
- **Android:** Kotlin (yoki Java), Android Studio
- **iPhone (iOS):** Swift, Xcode
- **Ikkalasi uchun bitta kod:** Flutter (Dart tili) yoki React Native (JavaScript)

Yangi boshlovchilarga odatda Flutter yoki React Native tavsiya etiladi, chunki bitta kod ikkala tizimda ishlaydi.""",
        "en": """The main ways to build a **mobile app**:
- **Android:** Kotlin (or Java), Android Studio
- **iPhone (iOS):** Swift, Xcode
- **One codebase for both:** Flutter (Dart) or React Native (JavaScript)

Beginners are often pointed to Flutter or React Native because one codebase runs on both systems.""",
        "ru": """Основные способы создать **мобильное приложение**:
- **Android:** Kotlin (или Java), Android Studio
- **iPhone (iOS):** Swift, Xcode
- **Один код для обоих:** Flutter (Dart) или React Native (JavaScript)

Новичкам часто советуют Flutter или React Native: один код работает на обеих системах.""",
    },
    "linux": {
        "uz": """**Linux** — ochiq kodli operatsion tizim yadrosi (Linus Torvalds, 1991). Ko'p serverlar Linux'da ishlaydi, Android ham Linux yadrosiga asoslangan. Mashhur variantlari: Ubuntu, Debian, Fedora.

**Asosiy buyruqlar:**
```bash
ls        # fayllar ro'yxati
cd papka  # papkaga o'tish
pwd       # hozirgi joy
```""",
        "en": """**Linux** is an open-source operating system kernel (Linus Torvalds, 1991). Most servers run Linux, and Android is also built on the Linux kernel. Popular distributions: Ubuntu, Debian, Fedora.

**Basic commands:**
```bash
ls        # list files
cd folder # change folder
pwd       # current location
```""",
        "ru": """**Linux** — ядро операционной системы с открытым кодом (Линус Торвальдс, 1991). Большинство серверов работает на Linux, Android тоже построен на ядре Linux. Популярные дистрибутивы: Ubuntu, Debian, Fedora.

**Основные команды:**
```bash
ls        # список файлов
cd folder # перейти в папку
pwd       # текущее место
```""",
    },
    "docker": {
        "uz": """**Docker** — dasturni barcha kerakli narsalari bilan **konteynerga** o'raydi. Shunda dastur "mening kompyuterimda ishlayapti" muammosisiz hamma joyda bir xil ishlaydi.

```bash
docker build -t mening-ilovam .
docker run -p 8000:8000 mening-ilovam
```""",
        "en": """**Docker** packs an app with everything it needs into a **container**, so it runs the same everywhere, without the "it works on my machine" problem.

```bash
docker build -t my-app .
docker run -p 8000:8000 my-app
```""",
        "ru": """**Docker** упаковывает приложение со всем необходимым в **контейнер**, и оно работает одинаково везде, без проблемы «у меня на компьютере работает».

```bash
docker build -t my-app .
docker run -p 8000:8000 my-app
```""",
    },
    "ide": {
        "uz": """**Kod muharriri (IDE)** — kod yoziladigan dastur.
- **VS Code** — yengil, bepul, istalgan til uchun (kengaytmalar bilan)
- **PyCharm** — Python uchun maxsus: xatolarni ko'rsatadi, kodni tez ishga tushiradi

**Maslahat:** Python bilan ishlasangiz PyCharm qulay, veb (HTML/CSS/JS) uchun VS Code juda yaxshi.""",
        "en": """A **code editor (IDE)** is the program you write code in.
- **VS Code** — lightweight, free, works for any language (with extensions)
- **PyCharm** — made for Python: shows errors and runs code quickly

**Tip:** PyCharm is comfortable for Python; VS Code is great for web (HTML/CSS/JS).""",
        "ru": """**Редактор кода (IDE)** — программа, в которой пишут код.
- **VS Code** — лёгкий, бесплатный, подходит для любого языка (с расширениями)
- **PyCharm** — создан для Python: показывает ошибки и быстро запускает код

**Совет:** для Python удобен PyCharm, для веба (HTML/CSS/JS) отлично подходит VS Code.""",
    },
    "oop": {
        "uz": """**OOP (obyektga yo'naltirilgan dasturlash)** — dasturni real hayotdagi "obyektlar" ko'rinishida yozish.

**To'rt tayanch:**
- **Inkapsulyatsiya** — ma'lumotni ichkarida saqlash
- **Meros olish** — bir klass boshqasidan xususiyat oladi
- **Polimorfizm** — bir xil nom, turli xatti-harakat
- **Abstraksiya** — keraksiz tafsilotni yashirish

```python
class Mushuk:
    def __init__(self, ism):
        self.ism = ism
    def ovoz(self):
        return self.ism + ": miyov!"
```""",
        "en": """**OOP (object-oriented programming)** means writing programs as real-world "objects".

**Four pillars:**
- **Encapsulation** — keeping data inside
- **Inheritance** — one class takes features from another
- **Polymorphism** — same name, different behavior
- **Abstraction** — hiding unneeded detail

```python
class Cat:
    def __init__(self, name):
        self.name = name
    def sound(self):
        return self.name + ": meow!"
```""",
        "ru": """**ООП (объектно-ориентированное программирование)** — написание программ в виде «объектов», как в реальной жизни.

**Четыре столпа:**
- **Инкапсуляция** — хранение данных внутри
- **Наследование** — один класс берёт свойства другого
- **Полиморфизм** — одно имя, разное поведение
- **Абстракция** — скрытие лишних деталей

```python
class Cat:
    def __init__(self, name):
        self.name = name
    def sound(self):
        return self.name + ": мяу!"
```""",
    },
    "algorithm": {
        "uz": """**Algoritm** — masalani hal qilish uchun aniq, bosqichma-bosqich ko'rsatmalar. Masalan, retsept ham algoritm.

**Misollar:** saralash, qidirish, eng qisqa yo'lni topish.

Algoritm qanchalik tez ishlashi **Big O** bilan o'lchanadi (masalan, O(n) — ma'lumot ko'paysa vaqt shuncha oshadi).

```python
def faktorial(n):
    return 1 if n <= 1 else n * faktorial(n - 1)
```""",
        "en": """An **algorithm** is a clear, step-by-step set of instructions for solving a problem. A recipe is an algorithm too.

**Examples:** sorting, searching, finding the shortest path.

How fast an algorithm runs is measured with **Big O** (for example O(n) — time grows in step with the data).

```python
def factorial(n):
    return 1 if n <= 1 else n * factorial(n - 1)
```""",
        "ru": """**Алгоритм** — чёткая пошаговая инструкция для решения задачи. Рецепт — тоже алгоритм.

**Примеры:** сортировка, поиск, поиск кратчайшего пути.

Скорость алгоритма измеряют с помощью **Big O** (например, O(n) — время растёт вместе с объёмом данных).

```python
def factorial(n):
    return 1 if n <= 1 else n * factorial(n - 1)
```""",
    },
    "frontend": {
        "uz": """**Frontend** — foydalanuvchi ko'radigan qism: sahifa, tugmalar, dizayn (HTML, CSS, JavaScript, React).

**Backend** — ko'rinmas qism: server, baza, mantiq, xavfsizlik (Python, Node.js, Java, PHP).

**Fullstack** — ikkalasini ham biladigan dasturchi.

Misol: tugmani bosdingiz (frontend), ma'lumot serverga ketdi, bazaga yozildi (backend).""",
        "en": """**Frontend** is the part users see: pages, buttons, design (HTML, CSS, JavaScript, React).

**Backend** is the invisible part: server, database, logic, security (Python, Node.js, Java, PHP).

**Fullstack** means a developer who knows both.

Example: you press a button (frontend), the data goes to the server and is saved in the database (backend).""",
        "ru": """**Frontend** — часть, которую видит пользователь: страницы, кнопки, дизайн (HTML, CSS, JavaScript, React).

**Backend** — невидимая часть: сервер, база данных, логика, безопасность (Python, Node.js, Java, PHP).

**Fullstack** — разработчик, который знает обе.

Пример: вы нажали кнопку (frontend), данные ушли на сервер и сохранились в базе (backend).""",
    },
    "internet": {
        "uz": """**Internet qanday ishlaydi:**
1. Brauzerga manzil yozasiz (masalan, site.uz)
2. **DNS** manzilni serverning IP raqamiga aylantiradi
3. Brauzer serverga **HTTP** so'rov yuboradi
4. Server javob qaytaradi, brauzer sahifani ko'rsatadi

**Muhim kodlar:** 200 — hammasi joyida, 404 — topilmadi, 500 — server xatosi. **HTTPS** — himoyalangan (shifrlangan) ulanish.""",
        "en": """**How the internet works:**
1. You type an address in the browser (for example site.com)
2. **DNS** turns the address into the server's IP number
3. The browser sends an **HTTP** request to the server
4. The server replies and the browser shows the page

**Key codes:** 200 — OK, 404 — not found, 500 — server error. **HTTPS** is a protected (encrypted) connection.""",
        "ru": """**Как работает интернет:**
1. Вы вводите адрес в браузере (например, site.com)
2. **DNS** превращает адрес в IP-номер сервера
3. Браузер отправляет серверу **HTTP**-запрос
4. Сервер отвечает, и браузер показывает страницу

**Важные коды:** 200 — всё хорошо, 404 — не найдено, 500 — ошибка сервера. **HTTPS** — защищённое (зашифрованное) соединение.""",
    },
    "security": {
        "uz": """**Kiberxavfsizlik** — ma'lumot va tizimlarni hujumlardan himoya qilish.

**Oddiy qoidalar:**
- Uzun va har sayt uchun boshqa parol (parol menejeri yordam beradi)
- **Ikki bosqichli tasdiqlash (2FA)** yoqing
- Shubhali havola va xatlarga (**fishing**) bosmang
- Dastur va tizimni yangilab turing
- Faqat HTTPS saytlarga shaxsiy ma'lumot kiriting""",
        "en": """**Cybersecurity** is protecting data and systems from attacks.

**Simple rules:**
- Long, unique passwords for each site (a password manager helps)
- Turn on **two-factor authentication (2FA)**
- Don't click suspicious links or emails (**phishing**)
- Keep software and your system updated
- Enter personal data only on HTTPS sites""",
        "ru": """**Кибербезопасность** — защита данных и систем от атак.

**Простые правила:**
- Длинные и разные пароли для каждого сайта (поможет менеджер паролей)
- Включите **двухфакторную аутентификацию (2FA)**
- Не нажимайте на подозрительные ссылки и письма (**фишинг**)
- Обновляйте программы и систему
- Вводите личные данные только на HTTPS-сайтах""",
    },
    "cloud": {
        "uz": """**Bulutli hisoblash (Cloud)** — o'z serveringizni sotib olmasdan, internet orqali ijaraga olingan kompyuter quvvati, xotira va xizmatlardan foydalanish.

**Mashhur xizmatlar:** AWS, Microsoft Azure, Google Cloud.

**Afzalligi:** kerak bo'lganda kengaytirish mumkin, faqat ishlatganingiz uchun to'laysiz.""",
        "en": """**Cloud computing** means using computing power, storage and services rented over the internet instead of buying your own servers.

**Popular providers:** AWS, Microsoft Azure, Google Cloud.

**Benefit:** you can scale up when needed and pay only for what you use.""",
        "ru": """**Облачные вычисления (Cloud)** — использование арендованных через интернет вычислительных мощностей, хранилища и сервисов вместо покупки собственных серверов.

**Популярные сервисы:** AWS, Microsoft Azure, Google Cloud.

**Плюс:** можно масштабироваться при необходимости и платить только за использованное.""",
    },
    "blockchain": {
        "uz": """**Blockchain** — ma'lumotlar bloklarga yozilib, bir-biriga zanjirdek bog'lanadigan taqsimlangan daftar. U ko'plab kompyuterlarda bir vaqtda saqlanadi, shuning uchun yozuvni yashirincha o'zgartirish juda qiyin.

**Misol:** Bitcoin (2009) shu texnologiyaga asoslangan.

**Qayerda ishlatiladi:** kriptovalyutalar, shartnomalar (smart contract), ta'minot zanjirini kuzatish.

Bu umumiy ma'lumot, investitsiya maslahati emas.""",
        "en": """**Blockchain** is a distributed ledger where data is written in blocks linked together like a chain. It is stored on many computers at once, so secretly changing a record is very hard.

**Example:** Bitcoin (2009) is built on this technology.

**Where it is used:** cryptocurrencies, smart contracts, supply-chain tracking.

This is general information, not investment advice.""",
        "ru": """**Блокчейн** — распределённый реестр, где данные записываются в блоки, связанные друг с другом как цепочка. Он хранится сразу на многих компьютерах, поэтому тайно изменить запись очень трудно.

**Пример:** Bitcoin (2009) построен на этой технологии.

**Где используется:** криптовалюты, смарт-контракты, отслеживание цепочек поставок.

Это общая информация, а не инвестиционный совет.""",
    },
    "llm": {
        "uz": """**ChatGPT** kabi tizimlar **katta til modellari (LLM)** hisoblanadi. Ular juda ko'p matndan o'rganib, gapdagi keyingi so'zni (aniqrog'i, bo'lakni — token) taxmin qilish orqali javob tuzadi.

**Cheklovlar:** ba'zan ishonchli ko'rinadigan, lekin noto'g'ri javob beradi (gallyutsinatsiya), shuning uchun muhim ma'lumotni tekshirib ko'ring.

Bu ilova ham admin panel orqali haqiqiy AI modelga ulanishi mumkin.""",
        "en": """Systems like **ChatGPT** are **large language models (LLMs)**. They learn from huge amounts of text and build answers by predicting the next piece of text (a token).

**Limits:** they can sometimes sound confident but be wrong (hallucination), so double-check important facts.

This app can also be connected to a real AI model through the admin panel.""",
        "ru": """Системы вроде **ChatGPT** — это **большие языковые модели (LLM)**. Они учатся на огромном количестве текстов и строят ответ, предсказывая следующий фрагмент текста (токен).

**Ограничения:** иногда они звучат уверенно, но ошибаются (галлюцинации), поэтому важные факты стоит проверять.

Это приложение тоже можно подключить к настоящей ИИ-модели через админ-панель.""",
    },
    "neural": {
        "uz": """**Neyron tarmoq** — inson miyasidan ilhomlangan model. U ko'p qatlamli sun'iy "neyronlar"dan iborat: kirish ma'lumotni oladi, ichki qatlamlar uni qayta ishlaydi, chiqish javob beradi.

Tarmoq xatosidan o'rganib, ichki og'irliklarni asta-sekin sozlaydi.

**Chuqur o'rganish (deep learning)** — juda ko'p qatlamli tarmoqlar. Rasm tanish, tarjima va chatbotlar shu asosda ishlaydi.""",
        "en": """A **neural network** is a model inspired by the human brain. It is made of layers of artificial "neurons": the input takes data, hidden layers process it, the output gives the answer.

It learns from its errors by slowly adjusting its internal weights.

**Deep learning** means networks with many layers. Image recognition, translation and chatbots work on this basis.""",
        "ru": """**Нейронная сеть** — модель, вдохновлённая мозгом человека. Она состоит из слоёв искусственных «нейронов»: вход получает данные, скрытые слои их обрабатывают, выход даёт ответ.

Сеть учится на своих ошибках, постепенно подстраивая внутренние веса.

**Глубокое обучение (deep learning)** — сети со множеством слоёв. На этом основаны распознавание изображений, перевод и чат-боты.""",
    },
    "learn": {
        "uz": """**Dasturlashni o'rganish yo'l xaritasi:**
1. **Mantiq asoslari:** o'zgaruvchi, shart, takrorlash, funksiya
2. **Birinchi til:** Python (oson boshlanadi)
3. **Kichik loyihalar:** kalkulator, to'g'ri javobni topish o'yini, vazifalar ro'yxati
4. **Git va GitHub:** kodni saqlash
5. **Veb:** HTML, CSS, JavaScript
6. **Katta loyiha:** o'zingiz yoqtirgan g'oyani amalga oshiring

**Maslahat:** har kuni oz bo'lsa ham yozing. Faqat video ko'rish emas, o'zingiz kod yozing va xatolarni o'zingiz topishga urining.""",
        "en": """**A roadmap for learning programming:**
1. **Logic basics:** variables, conditions, loops, functions
2. **First language:** Python (easy to start with)
3. **Small projects:** calculator, number guessing game, to-do list
4. **Git and GitHub:** saving your code
5. **Web:** HTML, CSS, JavaScript
6. **A bigger project:** build an idea you like

**Tip:** write code a little every day. Don't only watch videos, write code yourself and try to find the bugs yourself.""",
        "ru": """**Дорожная карта изучения программирования:**
1. **Основы логики:** переменные, условия, циклы, функции
2. **Первый язык:** Python (легко начать)
3. **Небольшие проекты:** калькулятор, игра «угадай число», список дел
4. **Git и GitHub:** хранение кода
5. **Веб:** HTML, CSS, JavaScript
6. **Большой проект:** воплотите идею, которая вам нравится

**Совет:** пишите код понемногу каждый день. Не только смотрите видео, а пишите код сами и ищите ошибки самостоятельно.""",
    },
    "prompt": {
        "uz": """**Yaxshi prompt (AI ga so'rov) qoidalari:**
- **Aniq vazifa** bering: "yoz", "tushuntir", "taqqosla"
- **Kontekst** qo'shing: kim uchun, qaysi daraja
- **Format** ayting: ro'yxat, jadval, 5 ta gap
- **Misol** keltiring: qanday natija xohlaysiz
- Javob yoqmasa, **aniqlashtiring**, qayta so'rang

**Misol:** "Python'dagi ro'yxatlarni 10 yoshli bolaga 3 ta misol bilan tushuntir." — "Python haqida gapir" dan ancha yaxshi.""",
        "en": """**Rules for a good prompt (a request to AI):**
- Give a **clear task:** "write", "explain", "compare"
- Add **context:** who it is for, what level
- State the **format:** list, table, 5 sentences
- Give an **example** of the result you want
- If you dislike the answer, **clarify** and ask again

**Example:** "Explain Python lists to a 10-year-old with 3 examples." is much better than "Tell me about Python".""",
        "ru": """**Правила хорошего промпта (запроса к ИИ):**
- Дайте **чёткую задачу:** «напиши», «объясни», «сравни»
- Добавьте **контекст:** для кого, какой уровень
- Укажите **формат:** список, таблица, 5 предложений
- Приведите **пример** желаемого результата
- Если ответ не понравился, **уточните** и спросите снова

**Пример:** «Объясни списки в Python 10-летнему ребёнку на 3 примерах» гораздо лучше, чем «Расскажи про Python».""",
    },
    "json": {
        "uz": """**JSON** — ma'lumot almashish uchun matnli format. Odam ham, dastur ham oson o'qiydi. API'lar odatda javobni JSON'da qaytaradi.

```json
{
  "ism": "Ali",
  "yosh": 20,
  "tillar": ["Python", "JavaScript"]
}
```

Python'da: `import json`, so'ng `json.loads(matn)` va `json.dumps(obyekt)`.""",
        "en": """**JSON** is a text format for exchanging data. Both people and programs read it easily. APIs usually return responses in JSON.

```json
{
  "name": "Ali",
  "age": 20,
  "languages": ["Python", "JavaScript"]
}
```

In Python: `import json`, then `json.loads(text)` and `json.dumps(obj)`.""",
        "ru": """**JSON** — текстовый формат для обмена данными. Его легко читают и люди, и программы. API обычно возвращают ответы в JSON.

```json
{
  "name": "Али",
  "age": 20,
  "languages": ["Python", "JavaScript"]
}
```

В Python: `import json`, затем `json.loads(text)` и `json.dumps(obj)`.""",
    },
}
