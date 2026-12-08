// Pace Tape case page, sections 01–05: context, research, insights, users, scope. The legacy page's texts, word for
// word, in both languages.

const same = (text) => ({ en: text, uk: text });
const NOT_COLLECTED = { en: 'Not collected', uk: 'Не збираються' };
const RUN = { en: 'Run', uk: 'Біг' };
const NO_ADS = { en: 'Free · no ads, no in-app purchases', uk: 'Безкоштовно · без реклами й покупок' };
const PERSONA = { en: 'PROTO-PERSONA · ASSUMPTION-BASED, TO VALIDATE', uk: 'ПРОТО-ПЕРСОНА · ПРИПУЩЕННЯ, ПЕРЕВІРИТИ' };

export const context = {
  kicker: { en: '01 / CONTEXT AND PROBLEM', uk: '01 / КОНТЕКСТ І ПРОБЛЕМА' },
  title: { en: 'A number you need at the start line shouldn’t take a minute.', uk: 'Число, потрібне на старті, не має забирати хвилину.' },
  // `colour`: the letter's colour.
  problems: [
    { letter: 'A', colour: 'red', title: { en: 'Calculators exist — clarity doesn’t', uk: 'Калькулятори є — ясності немає' }, text: { en: 'Many pace apps are cluttered, carry ads, or don’t make clear which number is being calculated.', uk: 'Багато застосунків для темпу перевантажені, мають рекламу або не показують, яке саме число рахується.' } },
    { letter: 'B', colour: 'blue', title: { en: 'Triathletes need one total', uk: 'Тріатлетам потрібен один підсумок' }, text: { en: 'Three sports plus T1 and T2 transitions — added into one finish time, not three separate tools.', uk: 'Три види спорту плюс транзити T1 і T2 — в одному фінішному часі, а не в трьох окремих інструментах.' } },
    { letter: 'C', colour: 'yellow', title: { en: 'A chatbot is slow for one number', uk: 'Чат-бот — повільно для одного числа' }, text: { en: 'Typing a question and reading a paragraph is slower than a screen that answers as you change a value.', uk: 'Написати питання й прочитати абзац — повільніше, ніж екран, що відповідає, поки ти змінюєш значення.' } },
  ],
  note: { en: 'A and C are my framing of the problem. Section 02 shows what the competitor pages and 6 interviews support.', uk: 'A і C — моє формулювання проблеми. Розділ 02 показує, що підтверджують сторінки конкурентів і 6 інтерв’ю.' },
};

export const research = {
  kicker: { en: '02 / RESEARCH', uk: '02 / ДОСЛІДЖЕННЯ' },
  title: { en: 'Six apps on the App Store, six conversations.', uk: 'Шість застосунків в App Store, шість розмов.' },
  competitors: { en: 'A · Competitor analysis', uk: 'A · Аналіз конкурентів' },
  swipe: { en: 'SWIPE SIDEWAYS ← →', uk: 'ГОРТАЙТЕ ВБІК ← →' },
  columns: [
    { en: 'APP', uk: 'ЗАСТОСУНОК' }, { en: 'PRICE / ADS', uk: 'ЦІНА / РЕКЛАМА' }, { en: 'SPORTS', uk: 'ВИДИ СПОРТУ' },
    { en: 'TRIATHLON TOTAL', uk: 'ПІДСУМОК ТРІАТЛОНУ' }, { en: 'INPUT', uk: 'ВВЕДЕННЯ' }, { en: 'DATA (APP PRIVACY)', uk: 'ДАНІ (APP PRIVACY)' },
    { en: 'LANGUAGES', uk: 'МОВИ' },
  ],
  // Each app: name, maker, App Store address, then the cells after the name.
  apps: [
    { name: 'Pace Calculator', maker: 'Polymorph Solutions', href: 'https://apps.apple.com/ie/app/pace-calculator/id502814541', cells: [{ en: 'Free · contains ads · Remove Ads €1.99', uk: 'Безкоштовно · з рекламою · прибрати рекламу €1.99' }, RUN, same('—'), { en: 'Fields + chat assistant', uk: 'Поля + чат-асистент' }, { en: 'Used to track you (location, identifiers, usage)', uk: 'Використовуються для відстеження (локація, ідентифікатори, використання)' }, same('EN, FR')] },
    { name: 'Paces', maker: 'Austin Louden', href: 'https://apps.apple.com/ie/app/paces-running-pace-calculator/id1464856286', cells: [NO_ADS, RUN, same('—'), { en: '±1 min buttons, distance picker', uk: 'Кнопки ±1 хв, вибір дистанції' }, NOT_COLLECTED, same('EN')] },
    { name: 'Pace: Running Pace Calculator', maker: 'Skipjack Studios', href: 'https://apps.apple.com/ie/app/pace-running-pace-calculator/id1500813672', cells: [{ en: 'Free · contains ads · Remove Ads €5.99', uk: 'Безкоштовно · з рекламою · прибрати рекламу €5.99' }, RUN, same('—'), { en: 'Sliders; Apple Watch', uk: 'Слайдери; Apple Watch' }, { en: 'Used to track you (identifiers, usage)', uk: 'Використовуються для відстеження (ідентифікатори, використання)' }, same('EN')] },
    { name: 'PaceAce', maker: 'CyberWisp', href: 'https://apps.apple.com/ie/app/paceace-run-pace-calculator/id1484278776', cells: [NO_ADS, { en: 'Run (splits)', uk: 'Біг (спліти)' }, same('—'), { en: 'Number keyboard; Apple Watch', uk: 'Цифрова клавіатура; Apple Watch' }, NOT_COLLECTED, same('EN')] },
    { name: 'TriCalc', maker: 'Robert Rusch', href: 'https://apps.apple.com/ie/app/tricalc-triathlon-calculator/id6761937622', cells: [{ en: 'Free · lifetime unlock €1.99 · no ads', uk: 'Безкоштовно · довічне розблокування €1.99 · без реклами' }, { en: 'Swim, bike, run', uk: 'Плавання, вело, біг' }, { en: 'Yes, with transitions', uk: 'Так, з транзитами' }, { en: 'Split fields', uk: 'Поля сплітів' }, NOT_COLLECTED, same('EN')] },
    { name: 'RunTriX', maker: 'Markus Malz', href: 'https://apps.apple.com/ie/app/runtrix/id6754517046', cells: [{ en: 'Free · Pro €9.99 or €19.99', uk: 'Безкоштовно · Pro €9.99 або €19.99' }, { en: 'Run, bike, triathlon', uk: 'Біг, вело, тріатлон' }, { en: 'Triathlon calculator', uk: 'Калькулятор тріатлону' }, { en: 'Calculators + Apple Health', uk: 'Калькулятори + Apple Health' }, NOT_COLLECTED, same('EN')] },
  ],
  ours: { name: 'Pace Tape', cells: [{ en: 'Free · no ads · no login · optional tip', uk: 'Безкоштовно · без реклами · без входу · донат за бажанням' }, { en: 'Swim, bike, run', uk: 'Плавання, вело, біг' }, { en: 'Yes — Σ with T1 + T2', uk: 'Так — Σ з T1 + T2' }, { en: 'Stopwatch keypad + drag to scrub', uk: 'Клавіатура-секундомір + перетягування' }, { en: 'Not linked to you · usage stats only with consent · works offline', uk: 'Не пов’язані з вами · статистика лише за згодою · працює офлайн' }, same('EN, UK, DE, FR')] },
  source: { en: 'Source: App Store product pages, IE storefront, checked 25.09.2026. — = not offered. Pace Tape row: version 1.2.0.', uk: 'Джерело: сторінки застосунків в App Store, ірландський регіон, перевірено 25.09.2026. — = немає. Рядок Pace Tape — версія 1.2.0.' },
  finding: { en: '2 of 6 show ads and track users. None offers Ukrainian. Pace Tape: free, no ads, no tracking; EN, UK, DE, FR.', uk: '2 з 6 показують рекламу й відстежують користувачів. Жоден не має української. Pace Tape: безкоштовно, без реклами, без відстеження; EN, UK, DE, FR.' },
  interviews: { en: 'B · User interviews', uk: 'B · Інтерв’ю з користувачами' },
  count: { number: '6', word: { en: 'interviews', uk: 'інтерв’ю' }, note: { en: 'Small sample — directional findings.', uk: 'Мала вибірка — орієнтовні висновки.' } },
  would: { label: { en: 'WOULD THEY USE ONE?', uk: 'ЧИ КОРИСТУВАЛИСЯ Б?' }, text: { en: 'Most participants said they would use a pace calculator app if it were light and easy to use.', uk: 'Більшість учасників сказали, що користувалися б калькулятором темпу, якби він був легким і простим.' } },
  dislike: {
    label: { en: 'WHAT THEY DISLIKE IN EXISTING APPS', uk: 'ЩО НЕ ПОДОБАЄТЬСЯ В ІСНУЮЧИХ' },
    chips: [{ en: 'Constant ads', uk: 'Постійна реклама' }, { en: 'Features they don’t need', uk: 'Непотрібні функції' }, { en: 'Complex interfaces', uk: 'Складні інтерфейси' }],
  },
  design: { label: { en: 'DESIGN', uk: 'ДИЗАЙН' }, text: { en: '2 of 6 said they don’t like the design of competitor apps.', uk: '2 з 6 сказали, що їм не подобається дизайн застосунків-конкурентів.' } },
  format: { label: { en: 'PARTICIPANTS & FORMAT', uk: 'УЧАСНИКИ Й ФОРМАТ' }, text: { en: '6 amateur runners · mixed format', uk: '6 бігунів-аматорів · змішаний формат' } },
  heard: {
    label: { en: 'WHAT WE HEARD (PARAPHRASED FROM NOTES)', uk: 'ЩО МИ ПОЧУЛИ (ПЕРЕКАЗ ІЗ НОТАТОК)' },
    items: [
      { en: 'I’d use one if it’s light and easy.', uk: 'Користувався б, якби був легким і простим.' },
      { en: 'Constant ads get in the way.', uk: 'Постійна реклама заважає.' },
      { en: 'Too many features I don’t need.', uk: 'Забагато функцій, які мені не потрібні.' },
      { en: 'The interface is too complicated.', uk: 'Інтерфейс надто складний.' },
      { en: 'I don’t like how these apps look. (2 of 6)', uk: 'Мені не подобається, як ці застосунки виглядають. (2 з 6)' },
    ],
  },
  swot: same('C · SWOT'),
  // `tone`: the cell's ground (red, paper, paper, ink).
  quadrants: [
    { tone: 'red', title: { en: 'Strengths', uk: 'Сильні сторони' }, items: [{ en: 'Answers what users asked for: light, no ads, simple', uk: 'Відповідає на запит користувачів: легкий, без реклами, простий' }, { en: 'Swim, bike, run and a triathlon total with T1/T2 in one free app', uk: 'Плавання, вело, біг і підсумок тріатлону з T1/T2 в одному безкоштовному застосунку' }, { en: 'Offline, no tracking, four languages incl. Ukrainian', uk: 'Офлайн, без відстеження, чотири мови, зокрема українська' }] },
    { tone: 'paper', title: { en: 'Weaknesses', uk: 'Слабкі сторони' }, items: [{ en: 'Small sample (6 interviews)', uk: 'Мала вибірка (6 інтерв’ю)' }, { en: 'iPhone only; no Apple Watch, unlike several running apps', uk: 'Лише iPhone; без Apple Watch, на відміну від кількох бігових застосунків' }, { en: 'No splits or saved plans yet', uk: 'Поки без сплітів і збережених планів' }] },
    { tone: 'paper', title: { en: 'Opportunities', uk: 'Можливості' }, items: [{ en: 'People are tired of ads and bloated apps', uk: 'Людей втомили реклама й перевантажені застосунки' }, { en: 'Planning features (target time, splits, Pace Band) as a Pro tier', uk: 'Функції планування (цільовий час, спліти, Pace Band) як Pro' }] },
    { tone: 'ink', title: { en: 'Threats', uk: 'Загрози' }, items: [{ en: 'Competitors can drop ads', uk: 'Конкуренти можуть прибрати рекламу' }, { en: 'AI chat can also calculate pace', uk: 'AI-чат теж може порахувати темп' }] },
  ],
};

export const insights = {
  kicker: { en: '03 / INSIGHT → PRINCIPLE', uk: '03 / ІНСАЙТ → ПРИНЦИП' },
  title: { en: 'Every complaint became a rule.', uk: 'Кожна скарга стала правилом.' },
  rows: [
    { from: { en: 'Constant ads', uk: 'Постійна реклама' }, to: { en: 'Free. No ads, no login.', uk: 'Безкоштовно. Без реклами, без входу.' } },
    { from: { en: 'Features they don’t need', uk: 'Непотрібні функції' }, to: { en: 'One screen per sport, three numbers. Σ only for triathlon.', uk: 'Один екран на вид спорту, три числа. Σ — лише для тріатлону.' } },
    { from: { en: 'Complex interfaces', uk: 'Складні інтерфейси' }, to: { en: 'The result is a coloured card. Time is typed like a stopwatch. Drag a number to change it second by second.', uk: 'Результат — кольорова картка. Час вводиться як на секундомірі. Перетягни число, щоб змінювати його посекундно.' } },
    { from: { en: '2 of 6 dislike the design', uk: '2 з 6 не подобається дизайн' }, to: { en: 'Its own look: tape, stickers, hard shadows.', uk: 'Власний вигляд: стрічка, стікери, жорсткі тіні.' } },
  ],
};

export const users = {
  kicker: { en: '04 / USERS', uk: '04 / КОРИСТУВАЧІ' },
  title: { en: 'Eight user stories, one screen each.', uk: 'Вісім user stories, кожна — на одному екрані.' },
  stories: [
    { en: 'As a runner, I want my finish time for a given pace.', uk: 'Як бігун, хочу знати фінішний час для заданого темпу.' },
    { en: 'As a runner, I want the pace I need for a target time.', uk: 'Як бігун, хочу знати темп, потрібний для цільового часу.' },
    { en: 'As a cyclist, I want speed, distance and time.', uk: 'Як велосипедист, хочу швидкість, дистанцію й час.' },
    { en: 'As a swimmer, I want pace per 100 m or 100 yd.', uk: 'Як плавець, хочу темп на 100 м або 100 ярдів.' },
    { en: 'As a triathlete, I want a total finish time with T1 and T2.', uk: 'Як тріатлет, хочу загальний фінішний час з T1 і T2.' },
    { en: 'I want to change a number fast without the keyboard (drag).', uk: 'Хочу швидко змінити число без клавіатури (перетягуванням).' },
    { en: 'I want km/mi and m/yd.', uk: 'Хочу км/милі та м/ярди.' },
    { en: 'I want a Ukrainian UI.', uk: 'Хочу український інтерфейс.' },
  ],
  personas: [
    { label: PERSONA, title: { en: 'The race-day runner', uk: 'Бігун у день старту' }, text: { en: 'Has a target time and needs the pace for it — or the finish for a pace — in seconds, on the phone, often with no signal.', uk: 'Має цільовий час і хоче знати темп — або фініш для темпу — за секунди, з телефона, часто без зв’язку.' } },
    { label: PERSONA, title: { en: 'The triathlete planning a race', uk: 'Тріатлет, що планує старт' }, text: { en: 'Thinks in three paces plus two transitions and wants one finish time that updates when any part changes.', uk: 'Мислить трьома темпами й двома транзитами і хоче один фінішний час, що оновлюється при зміні будь-якої частини.' }, warning: { en: 'Not covered by interviews (all runners) — to validate.', uk: 'Не охоплено інтерв’ю (усі — бігуни) — перевірити.' } },
  ],
};

export const scope = {
  kicker: { en: '05 / SCOPE AND BACKLOG', uk: '05 / СКОУП І БЕКЛОГ' },
  title: { en: 'Ship the calculator. Park the planner.', uk: 'Випустити калькулятор. Відкласти планувальник.' },
  // `tone`: the column's ground (ink, stone, paper, paper).
  columns: [
    { tone: 'ink', label: { en: 'MUST · MVP DONE', uk: 'MUST · MVP ГОТОВО' }, items: [{ en: 'Engine: pace / distance / time', uk: 'Рушій: темп / дистанція / час' }, { en: 'Swim, bike, run screens', uk: 'Екрани плавання, вело, бігу' }, { en: 'Σ triathlon with T1, T2', uk: 'Σ тріатлон з T1, T2' }, { en: 'Stopwatch keypad', uk: 'Клавіатура-секундомір' }, { en: 'km/mi · m/yd', uk: 'км/милі · м/ярди' }] },
    { tone: 'stone', label: { en: 'SHOULD · MVP DONE', uk: 'SHOULD · MVP ГОТОВО' }, items: [{ en: 'Drag to scrub', uk: 'Перетягування значень' }, { en: 'EN + UK, light/dark', uk: 'EN + UK, світла/темна' }, same('VoiceOver, Reduce Motion'), { en: 'Onboarding — 2 steps (3 in build 1)', uk: 'Онбординг — 2 кроки (3 у збірці 1)' }] },
    { tone: 'paper', label: { en: 'COULD · NEXT / PRO', uk: 'COULD · ДАЛІ / PRO' }, items: [{ en: 'Target-time planning', uk: 'Планування за цільовим часом' }, { en: 'Saved plans', uk: 'Збережені плани' }, { en: 'Per-km splits', uk: 'Спліти по кілометрах' }, { en: 'Pace Band (printable / lock screen)', uk: 'Pace Band (друк / екран блокування)' }, { en: 'Home screen widget', uk: 'Віджет на домашньому екрані' }] },
    { tone: 'paper', label: { en: 'WON’T (NOW)', uk: 'WON’T (ПОКИ)' }, items: [same('Android'), { en: 'Apple Watch (idea)', uk: 'Apple Watch (ідея)' }, { en: 'Accounts, sync, ads', uk: 'Акаунти, синхронізація, реклама' }] },
  ],
};
