// Pace Tape case page, sections 10 to 12, the call to action and the next project. The legacy page's texts, word for
// word, in both languages.

const same = (text) => ({ en: text, uk: text });

// What kind of decision each of the ten was.
const TAGS = { product: { en: 'PRODUCT', uk: 'ПРОДУКТ' }, design: { en: 'DESIGN', uk: 'ДИЗАЙН' }, tested: { en: 'AFTER TESTING', uk: 'ПІСЛЯ ТЕСТУВАННЯ' } };

export const build = {
  kicker: { en: '10 / HOW IT WAS BUILT', uk: '10 / ЯК ЦЕ ЗБУДОВАНО' },
  title: { en: 'I designed and directed. Claude Code wrote the code.', uk: 'Я проєктував і керував. Код писав Claude Code.' },
  lead: { en: 'The code was written by Claude Code under my direction. Product, design and every decision below were mine. From the first sketches to the App Store release took about four weeks.', uk: 'Код написав Claude Code під моїм керівництвом. Продукт, дизайн і всі рішення нижче — мої. Від перших скетчів до релізу в App Store — близько чотирьох тижнів.' },
  // The way to the release, step by step; the release itself closes the row, on ink.
  steps: [
    { label: same('STEP 0'), title: { en: 'Sketches, logo & first prototypes', uk: 'Скетчі, логотип і перші прототипи' }, text: { en: 'First visual sketches and the logo in Illustrator (the three tapes, the paper-and-ink look), first prototypes in Figma.', uk: 'Перші візуальні скетчі й логотип в Illustrator (три стрічки, вигляд «папір і чорнило»), перші прототипи у Figma.' } },
    { label: same('STEP 1'), title: { en: 'Prototype + spec', uk: 'Прототип + специфікація' }, text: { en: 'Claude Design prototype and UI kit (EN + UK), README spec, tri-core engine.', uk: 'Прототип і UI-кіт у Claude Design (EN + UK), README-специфікація, рушій tri-core.' } },
    { label: { en: 'STAGE 1 · 24 SEPT 2026', uk: 'ЕТАП 1 · 24 ВЕР 2026' }, title: { en: 'Foundation', uk: 'Основа' }, text: { en: 'Engine ported 1:1 from the prototype’s tri-core, design system, sport screen, keypad.', uk: 'Рушій перенесено 1:1 з tri-core прототипу, дизайн-система, екран виду спорту, клавіатура.' } },
    { label: { en: 'STAGE 2 · 24 SEPT 2026', uk: 'ЕТАП 2 · 24 ВЕР 2026' }, title: { en: 'Features', uk: 'Функції' }, text: { en: 'Settings, Σ triathlon, ticker, onboarding, accessibility, Widgetbook component catalog.', uk: 'Налаштування, Σ тріатлон, стрічка, онбординг, доступність, каталог компонентів Widgetbook.' } },
    { label: { en: 'SUBMIT · 24 SEPT 2026', uk: 'ПОДАННЯ · 24 ВЕР 2026' }, title: same('App Store Connect'), text: { en: 'Privacy page, store screenshots, 1.0 with build 1 submitted. Release kept manual.', uk: 'Сторінка приватності, скриншоти, 1.0 зі збіркою 1 подано. Реліз — вручну.' } },
    { label: { en: 'FIGMA · 25 SEPT 2026', uk: 'FIGMA · 25 ВЕР 2026' }, title: { en: 'Design system from code', uk: 'Дизайн-система з коду' }, text: { en: 'Tokens and components generated from the code, with a parity check. From here on, every change is designed in Figma first.', uk: 'Токени й компоненти згенеровано з коду, з перевіркою відповідності. Відтепер кожну зміну я спершу проєктую у Figma.' } },
    { label: { en: 'TEST · 25 SEPT 2026', uk: 'ТЕСТ · 25 ВЕР 2026' }, title: same('TestFlight'), text: { en: 'Tested on my iPhone (screen recording) and collected testers’ feedback. Build 1 pulled from review.', uk: 'Протестував на своєму iPhone (запис екрана) і зібрав відгуки тестувальників. Збірку 1 відкликано з рев’ю.' } },
    { label: { en: 'FIX · 26 SEPT 2026', uk: 'ВИПРАВЛЕННЯ · 26 ВЕР 2026' }, title: { en: 'Figma → code', uk: 'Figma → код' }, text: { en: 'Options in Figma, my pick, final screens; builds 2, 3 and 4; 1.0 with build 4 resubmitted.', uk: 'Варіанти у Figma, мій вибір, фінальні екрани; збірки 2, 3 і 4; 1.0 зі збіркою 4 подано повторно.' }, link: { text: { en: 'Section 07 ↑', uk: 'Розділ 07 ↑' }, hash: 'testflight' } },
    { label: { en: 'REVIEW · 26–30 SEPT 2026', uk: 'РЕВ’Ю · 26–30 ВЕР 2026' }, title: same('App Review'), text: { en: 'Waiting for App Review, then approved.', uk: 'Очікування App Review, потім схвалено.' } },
  ],
  released: { date: { en: '1 OCT', uk: '1 ЖОВТ' }, text: { en: 'Version 1.0 released', uk: 'Версію 1.0 випущено' } },
  process: { en: 'Every change: options in Figma → my pick → staged prompt → tests → one commit → my review on the phone.', uk: 'Кожна зміна: варіанти у Figma → мій вибір → поетапний промпт → тести → один коміт → моє рев’ю на телефоні.' },
  decisionsTitle: { en: 'Key decisions that shaped the product', uk: 'Ключові рішення, що сформували продукт' },
  decisionsNote: { en: 'A selection of 10 — not the full list.', uk: 'Добірка з 10 — не повний список.' },
  // `why`: the reason, where the legacy page gave one.
  decisions: [
    { text: { en: 'Free. No ads, no login. Usage stats only with consent (since 1.2.0).', uk: 'Безкоштовно. Без реклами, без входу. Статистика використання — лише за згодою (з 1.2.0).' }, why: { en: 'Ads were the top complaint in interviews. A Pro tier may come later as a one-time purchase, never a subscription.', uk: 'Реклама — головна скарга в інтерв’ю. Pro може з’явитися пізніше як разова покупка, ніколи не підписка.' }, tag: TAGS.product },
    { text: { en: 'One screen per sport, three linked numbers: set any two, the third is calculated.', uk: 'Один екран на вид спорту, три пов’язані числа: задай будь-які два — третє обчислюється.' }, why: { en: '“Features I don’t need.” Everything else went to the backlog.', uk: '«Функції, які мені не потрібні». Усе інше пішло в беклог.' }, tag: TAGS.product },
    { text: { en: 'Swim, bike, run and a triathlon total (Σ) with T1 and T2 in one app.', uk: 'Плавання, вело, біг і підсумок тріатлону (Σ) з T1 і T2 в одному застосунку.' }, why: { en: '4 of the 6 competitors cover running only.', uk: '4 з 6 конкурентів покривають лише біг.' }, tag: TAGS.product },
    { text: { en: 'Ukrainian as a full language, written from scratch, not translated.', uk: 'Українська як повноцінна мова, написана з нуля, а не перекладена.' }, why: { en: 'None of the 6 competitors offers Ukrainian.', uk: 'Жоден із 6 конкурентів не має української.' }, tag: TAGS.product },
    { text: { en: 'Its own look instead of standard iOS UI: tape, stickers, hard shadows.', uk: 'Власний вигляд замість стандартного iOS UI: стрічка, стікери, жорсткі тіні.' }, why: { en: '2 of 6 disliked competitors’ design.', uk: '2 з 6 не сподобався дизайн конкурентів.' }, tag: TAGS.design },
    { text: { en: 'Accent colour only for the result; the number you’re editing is shown in ink.', uk: 'Акцентний колір — лише для результату; число, яке редагуєш, показано чорним.' }, tag: TAGS.design },
    { text: { en: 'Ticker: from an endless loop to one short joke per screen. It never moves the cards while you type and hides with Reduce Motion.', uk: 'Стрічка: замість нескінченного циклу — один короткий жарт на екран. Не зсуває картки під час введення й ховається з Reduce Motion.' }, tag: TAGS.design },
    { text: { en: 'Onboarding cut from 5 steps to 3: read the result, tap a number, drag it.', uk: 'Онбординг скорочено з 5 кроків до 3: прочитай результат, торкнись числа, перетягни його.' }, why: { en: 'After the TestFlight test (25.09) I cut it to 2 steps and removed the wait before the coach — see ‘Test → fix → ship’.', uk: 'Після тесту в TestFlight (25.09) я скоротив його до 2 кроків і прибрав очікування перед підказкою — див. «Тест → виправлення → реліз».' }, tag: TAGS.design },
    { text: { en: 'Keypad clarity fix: the edited card stays visible with a heavier outline and a caret, the other input dims.', uk: 'Ясність клавіатури: картка, що редагується, лишається видимою з товщою рамкою й курсором, інше поле приглушується.' }, tag: TAGS.tested },
    { text: { en: 'Release kept manual until tested on a real device.', uk: 'Реліз вручну — доки не перевірено на реальному пристрої.' }, tag: TAGS.tested },
  ],
};

export const results = {
  kicker: { en: '11 / RESULTS', uk: '11 / РЕЗУЛЬТАТИ' },
  title: { en: 'Live on the App Store.', uk: 'Уже в App Store.' },
  facts: { en: 'Version 1.0 (build 4) released 1 October 2026 · 1.2.0 on 5 November 2026 · 1.2.1 in November 2026 · available in 173 countries · no ads, no account; usage stats only with consent.', uk: 'Версію 1.0 (збірка 4) випущено 1 жовтня 2026 · 1.2.0 — 5 листопада 2026 · 1.2.1 — у листопаді 2026 · доступно в 173 країнах · без реклами, без акаунта; статистика використання лише за згодою.' },
  ask: { en: 'Download it and leave a rating.', uk: 'Завантажте його й залиште оцінку.' },
  store: { en: 'Get it on the App Store ↗', uk: 'Завантажити в App Store ↗' },
  // `tone`: the tile's ground; `unit` follows the number, smaller.
  stats: [
    { tone: 'red', value: '4', unit: { en: 'weeks', uk: 'тижні' }, text: { en: 'from the first sketch to the App Store', uk: 'від першого скетчу до App Store' }, note: { en: 'sketches, Figma, Claude Design, code, review', uk: 'скетчі, Figma, Claude Design, код, рев’ю' } },
    { tone: 'ink', value: '1', unit: { en: 'day', uk: 'день' }, text: { en: 'from TestFlight test to fixed build', uk: 'від тесту в TestFlight до виправленої збірки' }, note: { en: '7 bugs and 3 UX problems found on 25 Sept, builds 2 to 4 and resubmission on 26 Sept', uk: '7 багів і 3 UX-проблеми знайдено 25 вересня, збірки 2–4 й повторне подання 26 вересня' } },
    { tone: 'yellow', value: '0', unit: { en: 'rejections', uk: 'відмов' }, text: { en: 'from App Review', uk: 'від App Review' }, note: { en: 'build 1 was pulled by me after testing; build 4 approved first time', uk: 'збірку 1 я відкликав сам після тесту; збірку 4 схвалено з першого разу' } },
    { tone: 'blue', value: '139', unit: { en: 'tests', uk: 'тестів' }, text: { en: 'automated, all green', uk: 'автоматичних, усі зелені' }, note: { en: 'plus 75 render checks in the Widgetbook catalog', uk: 'плюс 75 рендер-перевірок у каталозі Widgetbook' } },
  ],
  takeawaysTitle: { en: 'WHAT I TOOK AWAY', uk: 'ЩО Я ЗАБИРАЮ З СОБОЮ' },
  takeaways: [
    { title: { en: 'Test on a real phone before you submit.', uk: 'Тестуй на справжньому телефоні до подання.' }, text: { en: 'Build 1 was already in review when my iPhone showed 7 bugs.', uk: 'Збірка 1 вже була на рев’ю, коли iPhone показав 7 багів.' } },
    { title: { en: 'A gesture nobody finds doesn’t exist.', uk: 'Жесту, якого ніхто не знаходить, не існує.' }, text: { en: 'The test showed a discoverability problem, not a direction problem — so I made the drag visible instead of replacing it.', uk: 'Тест показав, що жест не помічають, а не що напрямок хибний, — тож я зробив його помітним, а не замінив.' } },
    { title: { en: 'Figma first, then code.', uk: 'Спершу Figma, потім код.' }, text: { en: 'Since 25 Sept every change starts as options in Figma and ends with screenshots checked against it.', uk: 'З 25 вересня кожна зміна починається з варіантів у Figma й закінчується звіркою скриншотів із нею.' } },
  ],
};

export const afterLaunch = {
  kicker: { en: '12 / AFTER LAUNCH', uk: '12 / ПІСЛЯ РЕЛІЗУ' },
  // The newest release first, as on the legacy page.
  releases: [
    {
      title: { en: 'Two weeks later: version 1.2.1.', uk: 'Через два тижні — версія 1.2.1.' },
      lead: { en: 'One user put it simply: “tapping the arrow does nothing.” The usage stats agreed: 19 of 29 keypad opens between 5 and 16 November ended with nothing typed. So 1.2.1 makes every number easier to change, and fixes tips that looked like a broken button.', uk: 'Одна користувачка написала, що натискання на стрілку нічого не робить. Статистика це підтвердила: з 5 по 16 листопада 19 із 29 відкриттів клавіатури закінчилися без жодної введеної цифри. Тож 1.2.1 робить кожне число легшим для зміни й виправляє чайові, які виглядали як зламана кнопка.' },
      label: { en: 'WHAT’S NEW IN 1.2.1 · NOV 2026', uk: 'ЩО НОВОГО В 1.2.1 · ЛИСТ 2026' },
      items: [
      { title: { en: 'Step arrows', uk: 'Стрілки ‹ ›' }, text: { en: 'Every number has ‹ › now. Tap for one step, hold to keep going.', uk: 'Біля кожного числа тепер є ‹ ›. Тицьни для одного кроку, затисни, щоб число йшло далі.' } },
      { title: { en: 'Drag hint', uk: 'Підказка «тягни»' }, text: { en: 'When a sport opens, the arrows light up once to show that the number can be dragged. Only for people who haven’t dragged lately, and never with Reduce Motion.', uk: 'Коли відкривається вид спорту, стрілки один раз підсвічуються: число можна тягнути. Лише для тих, хто давно не тягнув, і ніколи зі зменшенням руху.' } },
      { title: same('VoiceOver'), text: { en: 'Each number is one adjustable control: swipe up or down to step.', uk: 'Кожне число тепер один регульований елемент: свайп угору чи вниз змінює його на крок.' } },
      { title: { en: 'Finish time', uk: 'Фінішний час' }, text: { en: 'The triathlon total is now called Finish time. Tap it to type the one you want.', uk: 'Підсумок тріатлону тепер називається «Фінішний час». Тицьни його й введи бажаний.' } },
      { title: { en: 'Pool', uk: 'Басейн' }, text: { en: 'The ⓘ explains the 25 and 50 times in one sentence.', uk: 'ⓘ пояснює час на 25 і 50 м одним реченням.' } },
      { title: { en: 'Aid station', uk: 'Пункт харчування' }, text: { en: 'A tip waiting for approval now says Waiting, and nothing is charged yet. A tip approved later still gets its thank-you.', uk: 'Чайові, що чекають підтвердження, тепер позначені «Чекає», і гроші ще не списано. Чайові, схвалені пізніше, теж отримують подяку.' } },
      ],
    },
    {
      title: { en: 'Five weeks later: version 1.2.0.', uk: 'Через п’ять тижнів — версія 1.2.0.' },
      lead: { en: 'I collected feedback in one backlog and shipped it as one update, so the app didn’t sit in the review queue for every small fix.', uk: 'Відгуки я збирав в один беклог і випустив одним оновленням, щоб застосунок не стояв у черзі на рев’ю через кожне дрібне виправлення.' },
      label: { en: 'WHAT’S NEW IN 1.2.0 · 5 NOV 2026', uk: 'ЩО НОВОГО В 1.2.0 · 5 ЛИСТ 2026' },
      items: [
      { title: { en: 'Treadmill', uk: 'Бігова доріжка' }, text: { en: 'Belt speed and incline in, the outdoor pace with the same effort out — the RE3 method, built on lab data from 673 runners.', uk: 'Швидкість і нахил доріжки на вході — темп на вулиці з тим самим зусиллям на виході. Метод RE3, побудований на лабораторних даних 673 бігунів.' } },
      { title: { en: 'Pool', uk: 'Басейн' }, text: { en: 'The times for 25 and 50 m right under the swim pace, to check against the pool clock.', uk: 'Час на 25 і 50 м просто під темпом плавання — щоб звірятися з годинником басейну.' } },
      { title: { en: 'Triathlon', uk: 'Тріатлон' }, text: { en: 'Type the finish time you want and the legs adjust; lock the legs you’re sure about.', uk: 'Введи бажаний фінішний час — етапи підлаштуються; закріпи ті, в яких упевнений.' } },
      { title: { en: 'Keypad', uk: 'Клавіатура' }, text: { en: 'Closes with a swipe, a tap outside or Done.', uk: 'Закривається свайпом, дотиком поза нею або кнопкою «Готово».' } },
      { title: { en: 'How the app works', uk: 'Як працює застосунок' }, text: { en: 'A new More menu explains every feature right on the screen.', uk: 'Нове меню «Більше» пояснює кожну функцію просто на екрані.' } },
      { title: { en: 'German and French', uk: 'Німецька й французька' }, text: { en: 'Four languages now: English, Ukrainian, German and French.', uk: 'Тепер чотири мови: англійська, українська, німецька й французька.' } },
      { title: { en: 'Reduce Motion', uk: 'Зменшення руху' }, text: { en: 'One switch in Settings replaces “Ticker jokes” and follows the iPhone setting.', uk: 'Один перемикач у налаштуваннях замість «Жартів у стрічці»; слідує за налаштуванням iPhone.' } },
      { title: { en: 'Usage stats', uk: 'Статистика використання' }, text: { en: 'Only with the user’s consent, and never the numbers themselves. Can be switched off any time in Settings.', uk: 'Лише за згодою користувача й ніколи не самі числа. Вимкнути можна будь-коли в налаштуваннях.' } },
      { title: { en: 'Hints', uk: 'Підказки' }, text: { en: 'Short hints instead of the onboarding tour.', uk: 'Короткі підказки замість онбординг-туру.' } },
      ],
    },
  ],
  backlogTitle: { en: 'STILL IN THE BACKLOG', uk: 'ДОСІ В БЕКЛОЗІ' },
  backlog: [
    { title: same('Android'), text: { en: 'Same Flutter code. It ships if people ask for it.', uk: 'Той самий код на Flutter. Вийде, якщо люди про нього попросять.' } },
    { title: { en: 'Spanish and Polish', uk: 'Іспанська й польська' }, text: { en: 'Next languages from the original plan. Ticker jokes are written from scratch for each one, not translated.', uk: 'Наступні мови з початкового плану. Жарти в стрічці пишу з нуля для кожної, а не перекладаю.' } },
    { title: { en: 'Test the direction', uk: 'Перевірити напрямок' }, text: { en: 'Ask people to change the pace and watch which way they drag.', uk: 'Попросити змінити темп і подивитися, куди люди тягнуть.' } },
  ],
};

export const cta = {
  kicker: { en: 'LIKE WHAT YOU SEE?', uk: 'СПОДОБАЛОСЬ?' },
  title: { en: 'Let’s build your product next.', uk: 'Зробімо твій продукт наступним.' },
  start: { en: 'Start a project →', uk: 'Почати проєкт →' },
  try: { en: 'Try Pace Tape ↗', uk: 'Спробувати Pace Tape ↗' },
};

// The next case study.
export const next = { label: { en: 'NEXT PROJECT', uk: 'НАСТУПНИЙ ПРОЄКТ' }, page: 'mocktail-finder', name: 'Mocktail Finder' };
