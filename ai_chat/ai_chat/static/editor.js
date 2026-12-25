/* Kod muharriri: HTML, CSS, JavaScript, React, Python.
 * Xato bo'lsa qizil chiziq + xato matni + «Tuzatish». Kod brauzerning izolyatsiyalangan oynasida (sandbox iframe) ishlaydi;
 * Python kodi brauzerdagi Pyodide'da (Web Worker) ishlaydi — server kodni HECH QACHON bajarmaydi. */
(() => {
  "use strict";

  /* ============ Matnlar ============ */
  const UI = {
    uz: { title: "Kod muharriri", run: "Ishga tushirish", stop: "To'xtatish", fix: "Hammasini tuzatish", dl: "Yuklab olish", menu: "Namuna", close: "Yopish", sampleOk: "Toza namuna", sampleBad: "Xatoli namuna (sinash uchun)", dlAll: "Veb-sahifani bitta HTML qilib yuklash", clear: "Tozalash",
      problems: "Muammolar", noProblems: "Xato yo'q ✓", errors: "xato", warns: "ogohlantirish", line: "Qator", col: "ustun", fixBtn: "Tuzatish", console: "Natija / Konsol", clearCon: "Tozalash", preview: "Ko'rinish", stdin: "Kiritish (input uchun, har qator alohida)", loading: "Yuklanmoqda…", loadFail: "Muharrirni yuklab bo'lmadi", fixed: "{n} ta xato tuzatildi", nothing: "Tuzatadigan narsa topilmadi", left: "{n} ta xato qoldi — qo'lda tuzating", fixErrFirst: "Diqqat: kodda xato bor. «Tuzatish» tugmasini bosing", py: "Python ishga tushmoqda…", pyLoad: "Python yuklanmoqda (birinchi marta bir necha soniya, internet kerak)…", pyFail: "Python yuklanmadi. Internet borligini tekshiring.", done: "Tugadi", stopped: "To'xtatildi", offline: "Server bilan aloqa yo'q: faqat qavs/qo'shtirnoq tekshirildi", runErr: "Ishlash vaqtidagi xato", importErr: "Faqat React va ReactDOM mavjud; boshqa import ishlamaydi", noApp: "App komponenti topilmadi (function App() yozing)", saved: "Saqlandi", rendering: "Ishga tushdi", tabHtml: "HTML", tabCss: "CSS", tabJs: "JavaScript", tabReact: "React", tabPy: "Python", webNote: "HTML + CSS + JS birga ishlaydi" },
    en: { title: "Code editor", run: "Run", stop: "Stop", fix: "Fix all", dl: "Download", menu: "Samples", close: "Close", sampleOk: "Clean sample", sampleBad: "Sample with errors (to try)", dlAll: "Download web page as one HTML file", clear: "Clear",
      problems: "Problems", noProblems: "No errors ✓", errors: "errors", warns: "warnings", line: "Line", col: "col", fixBtn: "Fix", console: "Output / Console", clearCon: "Clear", preview: "Preview", stdin: "Input (for input(); one line each)", loading: "Loading…", loadFail: "Could not load the editor", fixed: "{n} error(s) fixed", nothing: "Nothing to fix", left: "{n} error(s) left — fix them by hand", fixErrFirst: "Heads up: the code has errors. Press “Fix”", py: "Running Python…", pyLoad: "Loading Python (a few seconds the first time, needs internet)…", pyFail: "Python failed to load. Check your internet.", done: "Done", stopped: "Stopped", offline: "No server connection: only brackets/quotes were checked", runErr: "Runtime error", importErr: "Only React and ReactDOM are available; other imports do not work", noApp: "App component not found (write function App())", saved: "Saved", rendering: "Started", tabHtml: "HTML", tabCss: "CSS", tabJs: "JavaScript", tabReact: "React", tabPy: "Python", webNote: "HTML + CSS + JS run together" },
    ru: { title: "Редактор кода", run: "Запустить", stop: "Остановить", fix: "Исправить всё", dl: "Скачать", menu: "Примеры", close: "Закрыть", sampleOk: "Чистый пример", sampleBad: "Пример с ошибками (для проверки)", dlAll: "Скачать веб-страницу одним HTML-файлом", clear: "Очистить",
      problems: "Проблемы", noProblems: "Ошибок нет ✓", errors: "ошибок", warns: "предупреждений", line: "Строка", col: "столбец", fixBtn: "Исправить", console: "Результат / Консоль", clearCon: "Очистить", preview: "Просмотр", stdin: "Ввод (для input(); по одной строке)", loading: "Загрузка…", loadFail: "Не удалось загрузить редактор", fixed: "Исправлено ошибок: {n}", nothing: "Нечего исправлять", left: "Осталось ошибок: {n} — исправьте вручную", fixErrFirst: "Внимание: в коде есть ошибки. Нажмите «Исправить»", py: "Python запускается…", pyLoad: "Загрузка Python (первый раз несколько секунд, нужен интернет)…", pyFail: "Python не загрузился. Проверьте интернет.", done: "Готово", stopped: "Остановлено", offline: "Нет связи с сервером: проверены только скобки/кавычки", runErr: "Ошибка выполнения", importErr: "Доступны только React и ReactDOM; другие импорты не работают", noApp: "Компонент App не найден (напишите function App())", saved: "Сохранено", rendering: "Запущено", tabHtml: "HTML", tabCss: "CSS", tabJs: "JavaScript", tabReact: "React", tabPy: "Python", webNote: "HTML + CSS + JS работают вместе" },
  };
  const MSG = {
    uz: { missing_el: "HTML'da '{name}' topilmadi — JS shu yerda xato beradi (null)", missing_el_s: "HTML'da '{name}' topilmadi. «{suggest}» emasmi?", bad_tag_name: "'<{tag}>' — teg nomi raqam bilan boshlanmaydi", bad_tag_name_s: "'<{tag}>' noto'g'ri teg nomi. «{suggest}» bo'lishi kerak", bad_close_name: "'</{tag}>' noto'g'ri. «</{suggest}>» bo'lishi kerak", space_after_lt: "'<' dan keyin bo'shliq bo'lmasligi kerak", attr_space: "Atributlar orasida bo'shliq kerak", dup_attr: "'{name}' atributi takrorlangan", unterminated_string: "Matn (qo'shtirnoq) yopilmagan", unterminated_triple: "Uch qo'shtirnoqli matn yopilmagan", unterminated_template: "Shablon satri (`) yopilmagan", unterminated_comment: "Izoh yopilmagan", never_closed: "'{ch}' qavs yopilmagan", unmatched: "Ortiqcha '{ch}' qavs", mismatch: "Qavslar mos emas: '{open}' ochilgan, lekin '{close}' bilan yopilgan", eof: "Kod tugallanmagan (qavs yoki blok yopilmagan)", expected_colon: "':' (ikki nuqta) yetishmayapti", forgot_comma: "Vergul (,) unutilgan bo'lishi mumkin", indent_block: "Bu yerda ichki blok (probel bilan surilgan qator) kerak", unexpected_indent: "Ortiqcha probel (surilish)", unindent_mismatch: "Surilish oldingi qatorlarga mos kelmaydi", tab_error: "Tab va probel aralashib ketgan", print_paren: "{fn} qavs bilan yoziladi: {fn}(...)", assign_eq: "Taqqoslash uchun '==' kerak, '=' emas", bad_char: "Noto'g'ri belgi (aqlli qo'shtirnoq yoki ko'rinmas belgi)", outside: "Bu buyruq noto'g'ri joyda", syntax: "Sintaksis xatosi", unexpected_token: "Kutilmagan belgi — qavs, vergul yoki nuqtali vergul tushib qolgan bo'lishi mumkin", jsx_close: "<{tag}> yopilmagan: </{tag}> kerak", jsx_adjacent: "JSX elementlarni bitta teg (<div> yoki <>) ichiga o'rang", redeclared: "'{name}' nomi ikki marta e'lon qilingan", missing_semicolon: "Nuqtali vergul (;) yetishmayapti", reserved: "Bu so'z zahiralangan, nom bo'la olmaydi", typo: "'{name}' xato yozilgan. «{suggest}» emasmi?", assign_in_cond: "Shartda '=' turibdi; taqqoslash uchun '===' kerak", jsx_attr: "React'da '{name}' emas, '{suggest}' yoziladi", undefined: "'{name}' topilmadi (e'lon qilinmagan)", undefined_s: "'{name}' topilmadi. «{suggest}» emasmi?", too_big: "Kod juda katta", unclosed_tag: "<{tag}> teg yopilmagan (</{tag}> kerak)", stray_close: "Ortiqcha yopuvchi </{tag}> teg", tag_not_closed: "Teg '>' bilan tugamagan", unclosed_comment: "Izoh yopilmagan", unclosed_quote: "Qo'shtirnoq yopilmagan", unknown_tag: "'<{tag}>' — noma'lum teg", unknown_tag_s: "'<{tag}>' — noto'g'ri teg. «{suggest}» emasmi?", dup_id: "'{id}' id takrorlangan", attr_typo: "'{name}' atributi xato yozilgan. «{suggest}» emasmi?", img_alt: "Rasmda alt matni yo'q", missing_colon: "'{name}' dan keyin ':' kerak", extra_brace: "Ortiqcha '}'", unclosed_brace: "'{' yopilmagan, '}' kerak", prop_typo: "'{name}' — noto'g'ri xususiyat. «{suggest}» emasmi?", unknown_prop: "'{name}' — noma'lum CSS xususiyati", empty_value: "'{name}' qiymati yo'q", paren_open: "Qavs yopilmagan: ')' kerak", paren_extra: "Ortiqcha ')' qavs", bad_color: "Rang kodi noto'g'ri: {value}", unit_typo: "'{name}' — noto'g'ri birlik. «{suggest}» emasmi?", no_unit: "'{name}' uchun birlik yo'q (masalan px)", runtime: "{text}" },
    en: { missing_el: "'{name}' does not exist in the HTML — this causes a null error", missing_el_s: "'{name}' does not exist in the HTML. Did you mean “{suggest}”?", bad_tag_name: "'<{tag}>' — a tag name cannot start with a digit", bad_tag_name_s: "'<{tag}>' is not a valid tag. Did you mean “{suggest}”?", bad_close_name: "'</{tag}>' is wrong; it should be “</{suggest}>”", space_after_lt: "No space is allowed after '<'", attr_space: "A space is needed between attributes", dup_attr: "Attribute '{name}' is repeated", unterminated_string: "String is not closed (missing quote)", unterminated_triple: "Triple-quoted string is not closed", unterminated_template: "Template string (`) is not closed", unterminated_comment: "Comment is not closed", never_closed: "'{ch}' was never closed", unmatched: "Unmatched '{ch}'", mismatch: "Brackets do not match: '{open}' closed with '{close}'", eof: "Code is unfinished (unclosed bracket or block)", expected_colon: "Missing ':'", forgot_comma: "A comma (,) may be missing", indent_block: "An indented block is needed here", unexpected_indent: "Unexpected indent", unindent_mismatch: "Indentation does not match earlier lines", tab_error: "Tabs and spaces are mixed", print_paren: "{fn} needs parentheses: {fn}(...)", assign_eq: "Use '==' to compare, not '='", bad_char: "Invalid character (smart quote or invisible character)", outside: "This statement is in the wrong place", syntax: "Syntax error", unexpected_token: "Unexpected token — a bracket, comma or semicolon may be missing", jsx_close: "<{tag}> is not closed: </{tag}> needed", jsx_adjacent: "Wrap adjacent JSX elements in one tag (<div> or <>)", redeclared: "'{name}' is declared twice", missing_semicolon: "Missing semicolon (;)", reserved: "Reserved word cannot be used as a name", typo: "'{name}' looks misspelled. Did you mean “{suggest}”?", assign_in_cond: "'=' inside a condition; use '===' to compare", jsx_attr: "In React use '{suggest}', not '{name}'", undefined: "'{name}' is not defined", undefined_s: "'{name}' is not defined. Did you mean “{suggest}”?", too_big: "Code is too large", unclosed_tag: "<{tag}> is not closed (needs </{tag}>)", stray_close: "Unexpected closing </{tag}>", tag_not_closed: "Tag is missing '>'", unclosed_comment: "Comment is not closed", unclosed_quote: "Quote is not closed", unknown_tag: "'<{tag}>' is an unknown tag", unknown_tag_s: "'<{tag}>' is not a tag. Did you mean “{suggest}”?", dup_id: "Duplicate id '{id}'", attr_typo: "Attribute '{name}' looks misspelled. Did you mean “{suggest}”?", img_alt: "Image has no alt text", missing_colon: "Missing ':' after '{name}'", extra_brace: "Extra '}'", unclosed_brace: "'{' is not closed, '}' needed", prop_typo: "'{name}' is not a CSS property. Did you mean “{suggest}”?", unknown_prop: "'{name}' is an unknown CSS property", empty_value: "'{name}' has no value", paren_open: "Parenthesis not closed: ')' needed", paren_extra: "Extra ')'", bad_color: "Invalid colour code: {value}", unit_typo: "'{name}' is not a valid unit. Did you mean “{suggest}”?", no_unit: "'{name}' needs a unit (e.g. px)", runtime: "{text}" },
    ru: { missing_el: "'{name}' нет в HTML — из-за этого будет ошибка null", missing_el_s: "'{name}' нет в HTML. Может, «{suggest}»?", bad_tag_name: "'<{tag}>' — имя тега не может начинаться с цифры", bad_tag_name_s: "'<{tag}>' — неверный тег. Может, «{suggest}»?", bad_close_name: "'</{tag}>' неверно; нужно «</{suggest}>»", space_after_lt: "После '<' не должно быть пробела", attr_space: "Между атрибутами нужен пробел", dup_attr: "Атрибут '{name}' повторяется", unterminated_string: "Строка не закрыта (нет кавычки)", unterminated_triple: "Строка с тройными кавычками не закрыта", unterminated_template: "Шаблонная строка (`) не закрыта", unterminated_comment: "Комментарий не закрыт", never_closed: "'{ch}' не закрыта", unmatched: "Лишняя '{ch}'", mismatch: "Скобки не совпадают: '{open}' закрыта как '{close}'", eof: "Код не завершён (не закрыта скобка или блок)", expected_colon: "Не хватает ':'", forgot_comma: "Возможно, пропущена запятая (,)", indent_block: "Здесь нужен блок с отступом", unexpected_indent: "Лишний отступ", unindent_mismatch: "Отступ не совпадает с предыдущими строками", tab_error: "Перемешаны табуляция и пробелы", print_paren: "{fn} пишется со скобками: {fn}(...)", assign_eq: "Для сравнения нужно '==', а не '='", bad_char: "Недопустимый символ (умные кавычки или невидимый символ)", outside: "Эта команда в неверном месте", syntax: "Синтаксическая ошибка", unexpected_token: "Неожиданный символ — возможно, пропущена скобка, запятая или точка с запятой", jsx_close: "<{tag}> не закрыт: нужен </{tag}>", jsx_adjacent: "Оберните соседние JSX-элементы в один тег (<div> или <>)", redeclared: "'{name}' объявлено дважды", missing_semicolon: "Не хватает точки с запятой (;)", reserved: "Зарезервированное слово нельзя использовать как имя", typo: "'{name}' написано с ошибкой. Может, «{suggest}»?", assign_in_cond: "В условии '='; для сравнения нужно '==='", jsx_attr: "В React пишут '{suggest}', а не '{name}'", undefined: "'{name}' не определено", undefined_s: "'{name}' не определено. Может, «{suggest}»?", too_big: "Код слишком большой", unclosed_tag: "<{tag}> не закрыт (нужен </{tag}>)", stray_close: "Лишний закрывающий </{tag}>", tag_not_closed: "У тега нет '>'", unclosed_comment: "Комментарий не закрыт", unclosed_quote: "Кавычка не закрыта", unknown_tag: "'<{tag}>' — неизвестный тег", unknown_tag_s: "'<{tag}>' — не тег. Может, «{suggest}»?", dup_id: "Повтор id '{id}'", attr_typo: "Атрибут '{name}' с ошибкой. Может, «{suggest}»?", img_alt: "У изображения нет alt", missing_colon: "После '{name}' нужен ':'", extra_brace: "Лишняя '}'", unclosed_brace: "'{' не закрыта, нужна '}'", prop_typo: "'{name}' — не свойство CSS. Может, «{suggest}»?", unknown_prop: "'{name}' — неизвестное свойство CSS", empty_value: "У '{name}' нет значения", paren_open: "Скобка не закрыта: нужна ')'", paren_extra: "Лишняя ')'", bad_color: "Неверный код цвета: {value}", unit_typo: "'{name}' — неверная единица. Может, «{suggest}»?", no_unit: "Для '{name}' нужна единица (например px)", runtime: "{text}" },
  };

  const lang = () => { let l = "uz"; try { l = localStorage.getItem("ai_lang") || document.documentElement.lang || "uz"; } catch (e) { /* ignore */ } return UI[l] ? l : "uz"; };
  const u = () => UI[lang()];
  const fill = (s, p) => String(s).replace(/\{(\w+)\}/g, (_, k) => (p && p[k] !== undefined ? p[k] : ""));
  function describe(d) {
    const M = MSG[lang()];
    let k = d.kind;
    if ((k === "undefined" || k === "unknown_tag" || k === "bad_tag_name" || k === "missing_el") && d.params && d.params.suggest) k += "_s";
    return fill(M[k] || M.runtime.replace("{text}", d.raw || k), Object.assign({ text: d.raw }, d.params));
  }

  /* ============ Namunalar ============ */
  const OK = {
    html: '<!DOCTYPE html>\n<html lang="uz">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <link rel="stylesheet" href="style.css">\n  <title>Mening sahifam</title>\n</head>\n<body>\n<div class="card">\n  <h1>Salom, dunyo!</h1>\n  <p id="out">Tugmani bosing</p>\n  <button id="btn">Bosing</button>\n</div>\n\n  <script src="script.js"></script>\n</body>\n</html>\n',
    css: "body {\n  font-family: system-ui, sans-serif;\n  background: #101a3a;\n  color: #fff;\n  display: grid;\n  place-items: center;\n  min-height: 100vh;\n  margin: 0;\n}\n.card {\n  background: rgba(255, 255, 255, 0.1);\n  padding: 24px 32px;\n  border-radius: 16px;\n  text-align: center;\n}\nbutton {\n  padding: 8px 18px;\n  border: 0;\n  border-radius: 10px;\n  background: #7c5cff;\n  color: #fff;\n  cursor: pointer;\n}\n",
    js: "let count = 0;\nconst btn = document.getElementById('btn');\nconst out = document.getElementById('out');\n\nbtn.addEventListener('click', () => {\n  count++;\n  out.textContent = 'Bosildi: ' + count;\n  console.log('Bosildi', count);\n});\n",
    react: "function App() {\n  const [n, setN] = React.useState(0);\n  return (\n    <div className=\"card\">\n      <h1>React hisoblagich</h1>\n      <p>Son: {n}</p>\n      <button onClick={() => setN(n + 1)}>+1</button>\n    </div>\n  );\n}\n",
    python: "def fib(n):\n    a, b = 0, 1\n    for _ in range(n):\n        yield a\n        a, b = b, a + b\n\nprint('Fibonachchi:')\nfor x in fib(10):\n    print(x)\n",
  };
  const BAD = {
    html: '<div class="card"\n  <h1>Salom\n  <p id="out>Tugma</p>\n  <button id="btn">Bosing\n</dvi>\n<img src="a.png">\n',
    css: "body {\n  colr: white\n  background: #12;\n  width: 100;\n  margin: 10xp;\n.card {\n  padding: 20px\n",
    js: "function hisobla(a, b {\n  consle.log(a + b);\n  retrun a + b\n}\nlet s = 'salom;\nif (s = 1) { documnet.getElementByID('x') }\n",
    react: "function App() {\n  const [n, setN] = React.useState(0);\n  return (\n    <div class=\"card\">\n      <h1>Hisoblagich</h1>\n      <p>Son: {n}</p>\n  );\n}\n",
    python: "def salom(ism)\n    print('Salom, ' + ism\n\nnumbers = [1, 2 3]\nif len(numbers) = 3:\nprint(sumn(numbers))\n",
  };
  const FILES = { html: "index.html", css: "style.css", js: "script.js", react: "App.jsx", python: "main.py" };
  const TABS = ["html", "css", "js", "react", "python"];
  const WEB = new Set(["html", "css", "js"]);

  /* ============ Holat ============ */
  const S = { tab: "html", docs: Object.assign({}, OK), ed: null, loaded: false, diags: [], runDiag: null, ranCode: "", rid: 0, worker: null, pyBusy: false, mounted: false };
  try { const sv = JSON.parse(localStorage.getItem("aichat_code_v1") || "null"); if (sv && sv.docs) { Object.assign(S.docs, sv.docs); if (TABS.includes(sv.tab)) S.tab = sv.tab; } } catch (e) { /* ignore */ }
  let saveT = 0;
  const save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem("aichat_code_v1", JSON.stringify({ tab: S.tab, docs: S.docs })); } catch (e) { /* ignore */ } }, 400); };

  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function toast(m) { const t = document.getElementById("toast"); if (!t) return; t.textContent = m; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2600); }

  /* ============ Kutubxonani yuklash ============ */
  let libP = null;
  function loadLib() {
    if (window.AIEd) return Promise.resolve();
    if (libP) return libP;
    libP = new Promise((res, rej) => {
      const s = document.createElement("script"); s.src = "/vendor/ai-editor.js";
      s.onload = () => res(); s.onerror = () => { libP = null; rej(new Error("lib")); };
      document.head.appendChild(s);
    });
    return libP;
  }

  /* ============ Interfeys ============ */
  const root = document.createElement("div");
  root.id = "ceRoot"; root.className = "ce hidden";
  root.innerHTML = `
    <div class="ce-top">
      <div class="ce-brand"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg><b data-k="title"></b></div>
      <div class="ce-tabs" id="ceTabs"></div>
      <div class="ce-actions">
        <button class="ce-btn run" id="ceRun" type="button"></button>
        <button class="ce-btn fix" id="ceFix" type="button"></button>
        <button class="ce-btn" id="ceDl" type="button"></button>
        <details class="ce-menu"><summary class="ce-btn" data-k="menu"></summary>
          <div class="ce-menu-list"><button type="button" data-m="ok"></button><button type="button" data-m="bad"></button><button type="button" data-m="all"></button><button type="button" data-m="clear"></button></div>
        </details>
        <button class="ce-btn x" id="ceClose" type="button" aria-label="close">✕</button>
      </div>
    </div>
    <div class="ce-main">
      <div class="ce-left">
        <div class="ce-editor" id="ceEditor"><div class="ce-loading" id="ceLoading"></div></div>
        <div class="ce-status" id="ceStatus"></div>
      </div>
      <div class="ce-right">
        <div class="ce-prev" id="cePrevBox"><div class="ce-label" data-k="preview"></div><iframe id="cePrev" sandbox="allow-scripts allow-modals allow-forms allow-popups" title="preview"></iframe></div>
        <div class="ce-con" id="ceConBox">
          <div class="ce-label"><span data-k="console"></span><button type="button" class="ce-mini" id="ceConClear" data-k="clearCon"></button></div>
          <div class="ce-stdin" id="ceStdinBox"><label data-k="stdin"></label><textarea id="ceStdin" rows="2" spellcheck="false"></textarea></div>
          <div class="ce-out" id="ceOut"></div>
        </div>
      </div>
    </div>
    <div class="ce-problems" id="ceProblems"></div>`;
  document.body.appendChild(root);

  function labels() {
    const d = u();
    root.querySelectorAll("[data-k]").forEach((el) => { el.textContent = d[el.dataset.k] || ""; });
    $("#ceRun").innerHTML = (S.pyBusy ? "■ " + d.stop : "▶ " + d.run);
    $("#ceFix").innerHTML = "🛠 " + d.fix;
    $("#ceDl").innerHTML = "⬇ " + d.dl;
    root.querySelector('[data-m="ok"]').textContent = d.sampleOk;
    root.querySelector('[data-m="bad"]').textContent = d.sampleBad;
    root.querySelector('[data-m="all"]').textContent = d.dlAll;
    root.querySelector('[data-m="clear"]').textContent = d.clear;
    const tabNames = { html: d.tabHtml, css: d.tabCss, js: d.tabJs, react: d.tabReact, python: d.tabPy };
    $("#ceTabs").innerHTML = TABS.map((t) => `<button type="button" class="ce-tab${t === S.tab ? " on" : ""}" data-t="${t}">${tabNames[t]}<i class="ce-badge hidden" data-b="${t}"></i></button>`).join("");
    renderBadges(); renderProblems(); layoutPanes();
    const sidebar = document.getElementById("codeBtnLabel"); if (sidebar) sidebar.textContent = d.title;
  }

  function layoutPanes() {
    const py = S.tab === "python";
    $("#cePrevBox").classList.toggle("hidden", py);
    $("#ceStdinBox").classList.toggle("hidden", !py);
    $("#ceConBox").classList.toggle("tall", py);
  }

  /* ============ Xatolarni olish ============ */
  function lineOffsets(code) { const o = [0]; for (let i = 0; i < code.length; i++) if (code[i] === "\n") o.push(i + 1); return o; }
  const absPos = (offs, code, line, col) => Math.min(code.length, (offs[Math.max(0, Math.min(line, offs.length) - 1)] || 0) + Math.max(0, col));

  async function getDiags(code) {
    const tab = S.tab;
    if (tab !== "python") {
      if (!window.AIEd) return [];
      const base = window.AIEd.lint(tab, code);
      return tab === "js" ? base.concat(missingEls(code, S.docs.html || "")) : base;
    }
    try {
      const r = await fetch("/api/code/check", { method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin", body: JSON.stringify({ code }) });
      if (!r.ok) throw new Error("http " + r.status);
      const j = await r.json();
      const offs = lineOffsets(code);
      return (j.diagnostics || []).map((d) => {
        const from = absPos(offs, code, d.line, d.col);
        let to = absPos(offs, code, d.end_line || d.line, d.end_col || d.col + 1);
        if (to <= from) to = Math.min(code.length, from + 1);
        let fix = null;
        if (d.fix && d.fix.edit) {
          const e = d.fix.edit;
          const a = absPos(offs, code, e.line, e.col);
          const b = absPos(offs, code, e.end_line || e.line, e.end_col !== undefined ? e.end_col : e.col);
          fix = { label: d.fix.label, edits: [{ from: a, to: b, text: e.text || "" }] };
        }
        return { from, to, severity: d.severity, kind: d.kind, params: d.params || {}, raw: d.raw || "", fix };
      });
    } catch (e) {
      return localPyLint(code);
    }
  }

  function missingEls(js, html) {
    const ids = new Set(), classes = new Set();
    html.replace(/\bid\s*=\s*["']([^"']+)["']/g, (m, v) => { ids.add(v); return m; });
    html.replace(/\bclass\s*=\s*["']([^"']+)["']/g, (m, v) => { v.split(/\s+/).forEach((c) => classes.add(c)); return m; });
    const out = [];
    const near = (w, set) => { let best = "", bd = 99; for (const x of set) { const d = window.AIEd.dist(w.toLowerCase(), x.toLowerCase()); const inc = x.toLowerCase().includes(w.toLowerCase()) || w.toLowerCase().includes(x.toLowerCase()); const sc = inc ? 1 : d; if (sc < bd) { bd = sc; best = x; } } return bd <= 3 ? best : ""; };
    const check = (name, kind, at, len) => {
      const set = kind === "id" ? ids : classes;
      if (set.has(name)) return;
      if (js.split(name).length > 2 || html.includes(name)) return;     // JS o'zi yaratayotgan bo'lishi mumkin
      const sug = near(name, set);
      out.push({ from: at, to: at + len, severity: "error", kind: "missing_el", params: { name, suggest: sug }, raw: "",
        fix: sug ? { label: "rename", edits: [{ from: at, to: at + len, text: sug }] } : null });
    };
    let m; const r1 = /getElementById\(\s*(["'])([^"']+)\1\s*\)/g;
    while ((m = r1.exec(js))) { const at = m.index + m[0].indexOf(m[2], 15); check(m[2], "id", at, m[2].length); }
    const r2 = /querySelector(?:All)?\(\s*(["'])([#.])([\w-]+)\1\s*\)/g;
    while ((m = r2.exec(js))) { const at = m.index + m[0].indexOf(m[2] + m[3]) + 1; check(m[3], m[2] === "#" ? "id" : "class", at, m[3].length); }
    return out;
  }

  function localPyLint(code) { // server bo'lmasa: faqat qavs/qo'shtirnoq muvozanati
    const st = []; const diags = [];
    let q = null;
    for (let i = 0; i < code.length; i++) {
      const c = code[i];
      if (q) { if (c === "\\") i++; else if (c === q || c === "\n") q = null; continue; }
      if (c === "#") { while (i < code.length && code[i] !== "\n") i++; continue; }
      if (c === '"' || c === "'") { q = c; continue; }
      if ("([{".includes(c)) st.push([c, i]);
      else if (")]}".includes(c)) { if (!st.length) diags.push({ from: i, to: i + 1, severity: "error", kind: "unmatched", params: { ch: c }, raw: "", fix: null }); else st.pop(); }
    }
    st.forEach(([c, i]) => diags.push({ from: i, to: i + 1, severity: "error", kind: "never_closed", params: { ch: c }, raw: "", fix: null }));
    S.offline = true;
    return diags;
  }

  function lineCol(code, pos) { let l = 1, last = 0; for (let i = 0; i < pos && i < code.length; i++) if (code[i] === "\n") { l++; last = i + 1; } return { line: l, col: pos - last + 1 }; }

  function allDiags(code) {
    let ds = S.diags.slice();
    const r = S.runDiag;
    if (r && r.tab === S.tab && r.code === code && r.line > 0) {
      const offs = lineOffsets(code);
      const from = offs[r.line - 1] || 0; const to = offs[r.line] !== undefined ? offs[r.line] - 1 : code.length;
      ds.push({ from, to: Math.max(to, from + 1), severity: "error", kind: "runtime", params: {}, raw: r.msg, fix: null, runtime: true });
    }
    return ds;
  }

  function fixLabel(d) {
    if (!d.fix) return "";
    if (d.fix.label === "rename" && d.params && d.params.suggest) return "→ " + d.params.suggest;
    return u().fixBtn;
  }

  async function cmSource(view) {
    const code = view.state.doc.toString();
    const ds = await getDiags(code);
    if (view.state.doc.toString() !== code) return []; // eskirgan natija
    S.diags = ds;
    S.diagCode = code; S.diagTab = S.tab;
    S.diagsByTab = S.diagsByTab || {}; S.diagsByTab[S.tab] = ds;
    renderProblems(); renderBadges(); renderStatus();
    return allDiags(code).map((d) => ({
      from: d.from, to: Math.min(d.to, code.length), severity: d.severity === "error" ? "error" : "warning",
      message: describe(d) + (d.raw && d.kind !== "runtime" ? "\n(" + d.raw + ")" : ""),
      actions: d.fix ? [{ name: fixLabel(d), apply(v) { applyFix(d); } }] : [],
    }));
  }

  function applyFix(d) {
    if (!d.fix || !S.ed) return;
    const v = S.ed.view;
    v.dispatch({ changes: d.fix.edits.map((e) => ({ from: e.from, to: e.to, insert: e.text })) });
    v.focus();
  }

  /* ============ Muammolar paneli ============ */
  function renderProblems() {
    const box = $("#ceProblems"); if (!box) return;
    const code = S.ed ? S.ed.getDoc() : S.docs[S.tab];
    const ds = allDiags(code);
    const fr = S.runDiag;
    if (fr && fr.tab !== S.tab && S.docs[fr.tab] === fr.code) ds.push({ from: 0, to: 1, severity: "error", kind: "runtime", params: {}, raw: fr.msg, fix: null, foreign: fr });
    const d = u();
    const errs = ds.filter((x) => x.severity === "error").length, warns = ds.length - errs;
    if (!ds.length) { box.innerHTML = `<div class="ce-ok">${d.noProblems}</div>`; box.classList.remove("has"); return; }
    box.classList.add("has");
    box.innerHTML = `<div class="ce-phead"><b>${d.problems}</b><span class="e">${errs} ${d.errors}</span><span class="w">${warns} ${d.warns}</span>${S.offline && S.tab === "python" ? `<em>${esc(d.offline)}</em>` : ""}</div><div class="ce-plist"></div>`;
    const list = $(".ce-plist", box);
    ds.slice(0, 200).forEach((x, i) => {
      const lc = x.foreign ? { line: x.foreign.line || "?", col: "" } : lineCol(code, x.from);
      const tabName = x.foreign ? ` [${({ html: "HTML", css: "CSS", js: "JS", react: "React", python: "Python" })[x.foreign.tab]}]` : "";
      const row = document.createElement("div"); row.className = "ce-prow " + (x.severity === "error" ? "err" : "warn");
      row.innerHTML = `<span class="ic">${x.severity === "error" ? "✕" : "▲"}</span><span class="pos">${d.line} ${lc.line}${lc.col !== "" ? ":" + lc.col : ""}${tabName}</span><span class="tx">${esc(describe(x))}${x.raw && x.kind !== "runtime" ? `<small>${esc(x.raw)}</small>` : ""}</span>`;
      if (x.fix) { const b = document.createElement("button"); b.type = "button"; b.className = "ce-mini fixit"; b.textContent = fixLabel(x); b.addEventListener("click", (e) => { e.stopPropagation(); applyFix(x); }); row.appendChild(b); }
      row.addEventListener("click", () => {
        if (x.foreign) { switchTab(x.foreign.tab); setTimeout(() => { if (S.ed && x.foreign.line > 0) { const o = lineOffsets(S.ed.getDoc()); S.ed.goto(o[x.foreign.line - 1] || 0); } }, 60); return; }
        S.ed && S.ed.goto(x.from);
      });
      list.appendChild(row);
    });
  }

  function renderBadges() {
    const by = S.diagsByTab || {};
    TABS.forEach((t) => {
      const el = root.querySelector(`[data-b="${t}"]`); if (!el) return;
      const n = (by[t] || []).filter((x) => x.severity === "error").length;
      el.textContent = n || ""; el.classList.toggle("hidden", !n);
    });
  }

  function renderStatus() {
    if (!S.ed) return;
    const st = S.ed.view.state; const pos = st.selection.main.head; const line = st.doc.lineAt(pos);
    const ds = allDiags(S.ed.getDoc());
    const e = ds.filter((x) => x.severity === "error").length, w = ds.length - e;
    const d = u();
    $("#ceStatus").innerHTML = `<span>${d.line} ${line.number}, ${d.col} ${pos - line.from + 1}</span><span class="${e ? "bad" : "good"}">${e ? e + " " + d.errors : d.noProblems}</span>${w ? `<span class="warnc">${w} ${d.warns}</span>` : ""}<span class="file">${FILES[S.tab]}</span>`;
  }

  /* ============ Muharrirni qurish ============ */
  async function mountEditor() {
    if (S.mounted) return;
    $("#ceLoading").textContent = u().loading;
    try { await loadLib(); } catch (e) { $("#ceLoading").textContent = u().loadFail; return; }
    $("#ceLoading").remove();
    S.ed = window.AIEd.create({
      parent: $("#ceEditor"), lang: S.tab, doc: S.docs[S.tab],
      source: cmSource,
      onChange: () => { S.docs[S.tab] = S.ed.getDoc(); save(); if (S.runDiag && S.runDiag.tab === S.tab && S.runDiag.code !== S.docs[S.tab]) { S.runDiag = null; } },
      onCursor: renderStatus,
    });
    S.mounted = true;
    renderStatus();
  }

  function switchTab(t) {
    if (t === S.tab || !S.ed) return;
    S.docs[S.tab] = S.ed.getDoc();
    S.tab = t; S.diags = [];
    S.ed.setLang(t); S.ed.setDoc(S.docs[t]);
    labels(); save();
    // yangi tabdagi xatolarni darrov tekshiramiz
    S.ed.relint();
  }

  /* ============ Tuzatish ============ */
  async function fixAllNow() {
    if (!S.ed) return;
    const code = S.ed.getDoc();
    let res = null;
    if (S.tab === "python") {
      try {
        const r = await fetch("/api/code/fix", { method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin", body: JSON.stringify({ code }) });
        if (!r.ok) throw new Error("http");
        const j = await r.json();
        res = { code: j.code, applied: j.applied || [], left: (j.diagnostics || []).filter((d) => d.severity === "error").length };
      } catch (e) { toast(u().offline); return; }
    } else {
      const r = window.AIEd.fixAll(S.tab, code);
      res = { code: r.code, applied: r.applied, left: window.AIEd.lint(S.tab, r.code).filter((d) => d.severity === "error").length };
    }
    if (res.code === code) { toast(res.left ? fill(u().left, { n: res.left }) : u().nothing); return; }
    S.ed.setDoc(res.code);
    S.runDiag = null;
    toast(fill(u().fixed, { n: res.applied.length }) + (res.left ? " · " + fill(u().left, { n: res.left }) : ""));
  }

  /* ============ Ishga tushirish ============ */
  const HINT = { uz: "Element topilmadi: JS dagi id/class nomi HTML dagisi bilan bir xil emas. Muammolar ro'yxatidagi «Tuzatish» tugmasini bosing.", en: "Element not found: the id/class in JS differs from the HTML. Press “Fix” in the problems list.", ru: "Элемент не найден: id/class в JS не совпадает с HTML. Нажмите «Исправить» в списке проблем." };
  const hintNull = () => HINT[lang()];
  const out = () => $("#ceOut");
  function conLine(kind, text) {
    const o = out();
    const d = document.createElement("div"); d.className = "ce-line " + kind; d.textContent = text;
    o.appendChild(d); o.scrollTop = o.scrollHeight;
  }
  const conClear = () => { out().innerHTML = ""; };

  function safeJSON(s) { return JSON.stringify(s).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029"); }

  const BRIDGE = "<script>(function(){var ID=__ID__;function P(t,a,l){try{parent.postMessage({__aied:1,id:ID,t:t,a:a,l:l},'*')}catch(e){}}" +
    "function fmt(v){try{if(typeof v==='string')return v;if(v instanceof Error)return v.stack||String(v);if(typeof v==='function')return String(v);return JSON.stringify(v,function(k,x){return typeof x==='bigint'?String(x):x},2)}catch(e){return String(v)}}" +
    "['log','info','warn','error','debug'].forEach(function(k){var o=console[k];console[k]=function(){P(k,[].map.call(arguments,fmt));try{o.apply(console,arguments)}catch(e){}}});" +
    "function ln(e){var s=(e&&e.stack)||'';var m=/usercode\\.js:(\\d+):(\\d+)/.exec(s)||/eval:(\\d+):(\\d+)/.exec(s);return m?+m[1]:0}" +
    "window.__aiErr=function(e){P('error',[(e&&e.name?e.name+': ':'')+((e&&e.message)||e)],ln(e))};" +
    "window.addEventListener('error',function(ev){var l=0;if(ev.filename&&/usercode/.test(ev.filename))l=ev.lineno;else l=ln(ev.error);P('error',[ev.message],l)});" +
    "window.addEventListener('unhandledrejection',function(ev){var r=ev.reason;P('error',['Promise: '+fmt((r&&r.message)||r)],ln(r))});" +
    "P('ready',[])})();<\/script>";

  const runner = (code) => "<script>" + code.replace(/<\/script/gi, "<\\/script") + "\n//# sourceURL=usercode.js\n<\/script>";

  function webDoc(id) {
    const bridge = BRIDGE.replace("__ID__", String(id));
    const cssText = S.docs.css.replace(/<\/style/gi, "<\\/style");
    const style = "<style>" + cssText + "</style>";
    let h = S.docs.html, usedCss = false, usedJs = false;
    // <link href="style.css"> va <script src="script.js"> — tablardagi kodga ulanadi
    h = h.replace(/<link\b[^>]*href\s*=\s*["']?(?:\.\/)?style\.css["']?[^>]*>/i, () => { usedCss = true; return style; });
    h = h.replace(/<script\b[^>]*src\s*=\s*["']?(?:\.\/)?script\.js["']?[^>]*>\s*<\/script>/i, () => { usedJs = true; return runner(S.docs.js); });
    if (/<head[^>]*>/i.test(h)) h = h.replace(/<head(\s[^>]*)?>/i, (m) => m + bridge + (usedCss ? "" : style));
    else h = bridge + (usedCss ? "" : style) + h;
    if (!usedJs) { const sc = runner(S.docs.js); h = /<\/body>/i.test(h) ? h.replace(/<\/body>/i, () => sc + "</body>") : h + sc; }
    return h;
  }

  function prepReact(code) {
    const nl = (m) => "\n".repeat((m.match(/\n/g) || []).length);
    let name = "";
    code = code.replace(/^[ \t]*import\s+[\s\S]*?from\s+['"]([^'"]+)['"];?[ \t]*$/gm, (m, mod) => {
      if (/^react(-dom(\/client)?)?$/.test(mod)) {
        const named = m.match(/\{([^}]*)\}/);
        const src = mod.startsWith("react-dom") ? "ReactDOM" : "React";
        return (named ? "const {" + named[1].replace(/\s+as\s+/g, ": ") + "} = " + src + ";" : "") + nl(m);
      }
      return m;
    });
    code = code.replace(/^[ \t]*export\s+default\s+(function|class)\s+([A-Za-z_$][\w$]*)/m, (m, k, n) => { name = n; return k + " " + n; });
    code = code.replace(/^[ \t]*export\s+default\s+([A-Za-z_$][\w$]*)\s*;?[ \t]*$/m, (m, n) => { name = n; return ""; });
    code = code.replace(/^[ \t]*export\s+default\s+/m, () => { name = "__App"; return "const __App = "; });
    code = code.replace(/^([ \t]*)export\s+(const|let|var|function|class)\b/gm, "$1$2");
    if (/^\s*import\s/m.test(code)) return { error: u().importErr };
    if (!/createRoot\s*\(|ReactDOM\.render\s*\(/.test(code)) {
      const comp = name || (/\b(?:function|const|let|class)\s+App\b/.test(code) ? "App" : "");
      if (!comp) return { error: u().noApp };
      code += "\nReactDOM.createRoot(document.getElementById('root')).render(React.createElement(" + comp + "));\n";
    }
    return { code };
  }

  function reactDoc(id, compiled) {
    const origin = location.origin;
    const bridge = BRIDGE.replace("__ID__", String(id));
    const style = "<style>" + S.docs.css.replace(/<\/style/gi, "<\\/style") + "</style>";
    return "<!DOCTYPE html><html><head><meta charset=\"utf-8\">" + bridge + style + "</head><body><div id=\"root\"></div>" +
      "<script src=\"" + origin + "/vendor/react.production.min.js\"><\/script><script src=\"" + origin + "/vendor/react-dom.production.min.js\"><\/script>" +
      runner(compiled) + "</body></html>";
  }

  function onMsg(ev) {
    const d = ev.data;
    if (!d || !d.__aied || d.id !== S.rid) return;
    if (d.t === "ready") return;
    const text = (d.a || []).join(" ");
    conLine(d.t === "error" ? "err" : d.t === "warn" ? "warn" : d.t === "info" ? "info" : "log", (d.t === "error" && d.l ? "[JS qator " + d.l + "] " : "") + text);
    if (d.t === "error" && /Cannot read properties of null/.test(text)) conLine("info", "💡 " + hintNull());
    if (d.t === "error") {
      const tab = S.tab === "react" ? "react" : "js";
      S.runDiag = { tab, code: S.docs[tab], line: d.l || 0, msg: text };
      if (S.ed && S.tab === tab) { S.ed.relint(); renderProblems(); renderStatus(); }
    }
  }
  window.addEventListener("message", onMsg);

  function checkBeforeRun(tabs) {
    // tanlangan tablardagi sintaksis xatolar haqida konsolda ogohlantirish
    let bad = 0;
    tabs.forEach((t) => { const ds = window.AIEd.lint(t, S.docs[t]).filter((x) => x.severity === "error"); bad += ds.length; });
    if (bad) conLine("warn", "⚠ " + u().fixErrFirst + " (" + bad + ")");
  }

  async function run() {
    if (!S.ed) return;
    S.docs[S.tab] = S.ed.getDoc();
    S.runDiag = null; conClear();
    const t = S.tab;
    if (t === "python") return runPython();
    stopPython();
    S.rid++;
    const iframe = $("#cePrev");
    if (WEB.has(t)) {
      checkBeforeRun(["html", "css", "js"]);
      iframe.srcdoc = webDoc(S.rid);
      S.ranCode = S.docs.js;
      return;
    }
    // React
    checkBeforeRun(["react"]);
    const pre = prepReact(S.docs.react);
    if (pre.error) { conLine("err", pre.error); S.runDiag = { tab: "react", code: S.docs.react, line: 0, msg: pre.error }; renderProblems(); return; }
    let compiled;
    try { compiled = window.AIEd.jsx(pre.code); }
    catch (e) {
      const m = /\((\d+):(\d+)\)/.exec(e.message || "");
      conLine("err", (e.message || String(e)));
      S.runDiag = { tab: "react", code: S.docs.react, line: m ? +m[1] : 0, msg: e.message || String(e) };
      S.ed.relint(); renderProblems();
      return;
    }
    iframe.srcdoc = reactDoc(S.rid, compiled);
  }

  /* ---------- Python (Pyodide, Web Worker) ---------- */
  const PY_WORKER = `
    let py = null;
    const post = (t, a) => postMessage({ t, a });
    self.onmessage = async (e) => {
      const m = e.data;
      if (m.type !== 'run') return;
      try {
        if (!py) {
          post('status', 'load');
          importScripts('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js');
          py = await loadPyodide();
        }
      } catch (err) { post('loadfail', String(err && err.message || err)); return; }
      const lines = (m.stdin || '').split('\\n');
      if (lines.length && lines[lines.length - 1] === '') lines.pop();
      py.setStdout({ batched: (s) => post('out', s) });
      py.setStderr({ batched: (s) => post('err', s) });
      py.setStdin({ stdin: () => (lines.length ? lines.shift() : undefined) });
      post('status', 'run');
      let g = null;
      try {
        try { await py.loadPackagesFromImports(m.code); } catch (e2) { /* paket topilmasa, kod o'zi xato beradi */ }
        g = py.globals.get('dict')();
        await py.runPythonAsync(m.code, { globals: g });
      } catch (err) { post('trace', String(err && err.message || err)); }
      finally { try { if (g) g.destroy(); } catch (e3) {} }
      post('done', '');
    };`;

  function stopPython(silent) {
    if (S.worker) { S.worker.terminate(); S.worker = null; }
    if (S.pyBusy) { S.pyBusy = false; labels(); if (!silent) conLine("info", u().stopped); }
  }

  function runPython() {
    if (S.pyBusy) { stopPython(); return; }
    if (!S.worker) {
      S.worker = new Worker(URL.createObjectURL(new Blob([PY_WORKER], { type: "text/javascript" })));
      S.worker.onmessage = (ev) => {
        const { t, a } = ev.data;
        if (t === "status") conLine("info", a === "load" ? u().pyLoad : u().py);
        else if (t === "out") conLine("log", a);
        else if (t === "err") conLine("err", a);
        else if (t === "loadfail") { conLine("err", u().pyFail + " " + a); S.pyBusy = false; S.worker = null; labels(); }
        else if (t === "trace") {
          conLine("err", a);
          const m = [...a.matchAll(/File "<exec>", line (\d+)/g)].pop();
          S.runDiag = { tab: "python", code: S.docs.python, line: m ? +m[1] : 0, msg: (a.trim().split("\n").pop() || a) };
          if (S.ed && S.tab === "python") { S.ed.relint(); renderProblems(); renderStatus(); }
        } else if (t === "done") { S.pyBusy = false; labels(); conLine("info", "— " + u().done); }
      };
    }
    S.pyBusy = true; labels();
    S.worker.postMessage({ type: "run", code: S.docs.python, stdin: $("#ceStdin").value });
  }

  /* ============ Yuklab olish ============ */
  function saveFile(name, text, type) {
    const b = new Blob([text], { type: type || "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(b);
    const a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 20000);
  }
  function downloadOne() { if (S.ed) S.docs[S.tab] = S.ed.getDoc(); saveFile(FILES[S.tab], S.docs[S.tab]); }
  function downloadAll() {
    if (S.ed) S.docs[S.tab] = S.ed.getDoc();
    let h = S.docs.html;
    const style = "<style>\n" + S.docs.css + "\n</style>";
    const sc = "<script>\n" + S.docs.js.replace(/<\/script/gi, "<\\/script") + "\n<\/script>";
    h = /<\/head>/i.test(h) ? h.replace(/<\/head>/i, () => style + "</head>") : style + h;
    h = /<\/body>/i.test(h) ? h.replace(/<\/body>/i, () => sc + "</body>") : h + sc;
    if (!/<html/i.test(h)) h = '<!DOCTYPE html>\n<html lang="uz">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Sahifa</title>\n</head>\n<body>\n' + h + "\n</body>\n</html>\n";
    saveFile("sahifa.html", h, "text/html;charset=utf-8");
  }

  /* ============ Ochish / yopish ============ */
  async function open() {
    root.classList.remove("hidden"); document.body.classList.add("ce-open");
    labels();
    await mountEditor();
    if (S.ed) { S.ed.setLang(S.tab); if (S.ed.getDoc() !== S.docs[S.tab]) S.ed.setDoc(S.docs[S.tab]); S.ed.relint(); }
    document.querySelector("#sidebar") && document.querySelector("#sidebar").classList.remove("open");
    const ov = document.getElementById("overlay"); if (ov) ov.classList.remove("show");
  }
  function close() { root.classList.add("hidden"); document.body.classList.remove("ce-open"); stopPython(true); }

  root.addEventListener("click", (e) => {
    const tab = e.target.closest(".ce-tab"); if (tab) { switchTab(tab.dataset.t); return; }
    const m = e.target.closest("[data-m]");
    if (m) {
      const k = m.dataset.m;
      const details = m.closest("details"); if (details) details.open = false;
      if (k === "all") { downloadAll(); return; }
      if (!S.ed) return;
      if (k === "clear") S.ed.setDoc("");
      else if (k === "ok") S.ed.setDoc(OK[S.tab]);
      else if (k === "bad") S.ed.setDoc(BAD[S.tab]);
      S.runDiag = null; S.ed.focus && S.ed.view.focus();
    }
  });
  $("#ceRun").addEventListener("click", run);
  $("#ceFix").addEventListener("click", fixAllNow);
  $("#ceDl").addEventListener("click", downloadOne);
  $("#ceClose").addEventListener("click", close);
  $("#ceConClear").addEventListener("click", conClear);
  document.addEventListener("keydown", (e) => {
    if (root.classList.contains("hidden")) return;
    if (e.key === "Escape" && !document.querySelector(".cm-tooltip")) close();
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); run(); }
  });
  window.addEventListener("langchange", labels);

  function hookButton() {
    const b = document.getElementById("codeBtn");
    if (b) b.addEventListener("click", open);
    labels();
  }
  window.AICodeEditor = { open, close };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", hookButton); else hookButton();
})();
