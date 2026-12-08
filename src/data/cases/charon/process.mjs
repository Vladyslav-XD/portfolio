// CHARON case page, sections 02 (the eight stages) and 03 (the user flow, the flow map, wireframe and final). The
// legacy page's texts, word for word, in both languages; its image descriptions get new Ukrainian (added()).

import { added, same } from './intro.mjs';

// What the legacy page's week labels say.
const WEEK_1 = { en: 'RESEARCH · WEEK 1', uk: 'ДОСЛІДЖЕННЯ · ТИЖДЕНЬ 1' };
const DESIGN = { en: 'DESIGN · WEEK 2', uk: 'ДИЗАЙН · ТИЖДЕНЬ 2' };

export const process = {
  kicker: { en: '02 / PROCESS — FROM RESEARCH TO A LIVE SITE', uk: '02 / ПРОЦЕС — ВІД ДОСЛІДЖЕННЯ ДО ЖИВОГО САЙТУ' },
  title: { en: 'Eight stages. Copy was locked before pixels, pixels before code.', uk: 'Вісім стадій. Текст затверджено до пікселів, пікселі — до коду.' },
  lead: { en: 'Three weeks, one person. Each stage produced one artefact the next stage could not start without.', uk: 'Три тижні, одна людина. Кожна стадія давала один артефакт, без якого наступна не могла початись.' },
  // The eight cards; `tone` is the card's ground: paper, surface, night (black in both themes) or violet.
  stages: [
    {
      tone: 'paper', phase: WEEK_1, title: { en: 'Category immersion', uk: 'Занурення в категорію' },
      text: { en: 'Read how funeral pricing actually works in IE / UA / RO; what “eco”, “aquamation”, “promession” legally mean; where the taboo sits in each language.', uk: 'Як реально працює ціноутворення похорону в IE / UA / RO; що юридично означають «еко», «аквамація», «промесія»; де саме проходить межа табу в кожній мові.' },
      chips: [{ en: 'Desk research', uk: 'Кабінетне дослідження' }, { en: 'Price ranges', uk: 'Діапазони цін' }, { en: '15 ceremonies', uk: '15 церемоній' }],
    },
    {
      tone: 'paper', phase: WEEK_1, title: { en: 'Competitor scan', uk: 'Аналіз конкурентів' },
      text: { en: 'Three live agency sites, side by side. Pattern found everywhere: no prices, grey templates, “dignity” copy — and no catalogue of alternatives anywhere.', uk: 'Три реальні сайти агенцій пліч-о-пліч. Патерн усюди: жодних цін, сірі шаблони, тексти про «гідність» — і жодного каталогу альтернатив.' },
      chips: [{ en: '3 sites', uk: '3 сайти' }, { en: 'Heuristic audit', uk: 'Евристичний аудит' }, { en: 'Gap: prices', uk: 'Прогалина: ціни' }],
    },
    {
      tone: 'night', phase: { en: 'STRATEGY · WEEK 1', uk: 'СТРАТЕГІЯ · ТИЖДЕНЬ 1' }, title: { en: 'Positioning & tone', uk: 'Позиціювання й тон' },
      text: { en: 'The one decision everything hangs on: honesty with one smile per screen. Four writing rules fixed here and never changed.', uk: 'Рішення, на якому тримається все: чесність з однією усмішкою на екран. Чотири правила письма зафіксовано тут і більше не змінювались.' },
      chips: [{ en: 'Tone of voice', uk: 'Тон голосу' }, { en: '4 rules', uk: '4 правила' }, same('EN + UA')],
    },
    {
      tone: 'surface', phase: { en: 'DEFINE · WEEK 1–2', uk: 'ВИЗНАЧЕННЯ · ТИЖДЕНЬ 1–2' }, title: { en: 'Content & flow', uk: 'Контент і потік' },
      text: { en: 'All copy written first, both languages. Then the single-page flow: land → trust → choose → stack → hand over, with every edge state listed.', uk: 'Спершу весь текст, обома мовами. Потім потік однієї сторінки: прибуття → довіра → вибір → доповнення → передача, з переліком усіх крайніх випадків.' },
      chips: [{ en: 'Copy deck', uk: 'Тексти' }, same('User flow'), { en: 'Edge states', uk: 'Крайні випадки' }],
    },
    {
      tone: 'surface', phase: DESIGN, title: { en: 'Wireframes', uk: 'Вайрфрейми' },
      text: { en: 'Low-fi structure for hero, services, tiers, cart, contact. Locked before any colour: what goes where and why.', uk: 'Лоу-фай структура hero, послуг, тарифів, кошика, контакту. Затверджено ще до кольору: що, де і чому.' },
      chips: [same('Low-fi'), { en: '5 blocks', uk: '5 блоків' }, { en: 'Cart logic', uk: 'Логіка кошика' }],
    },
    {
      tone: 'paper', phase: DESIGN, title: { en: 'Visual system', uk: 'Візуальна система' },
      text: { en: 'Two near-blacks, one violet that glows, a heavy serif, a mono for everything else, a 1.4px icon set. Atmosphere layer designed as a system of small behaviours.', uk: 'Два майже-чорні, один фіолет, що світиться, важка антиква, моно для решти, іконки 1.4px. Атмосфера — система дрібних ефектів.' },
      chips: [{ en: 'Palette', uk: 'Палітра' }, { en: 'Type', uk: 'Шрифт' }, { en: 'Icons', uk: 'Іконки' }, { en: 'Motion', uk: 'Моушн' }],
    },
    {
      tone: 'surface', phase: { en: 'BUILD · WEEK 3', uk: 'ЗБІРКА · ТИЖДЕНЬ 3' }, title: { en: 'Build & QA', uk: 'Збірка та QA' },
      text: { en: 'Built with AI coding tools (Claude) from the locked design and copy — one HTML file, vanilla JS, Web Audio. Then QA by hand: reduced motion, keyboard, contrast, 900 / 620 breakpoints, empty-cart, double-add and 404 states.', uk: 'Зібрано за допомогою AI-інструментів для коду (Claude) на основі затвердженого дизайну й текстів — один HTML-файл, чистий JS, Web Audio. Далі QA вручну: reduced motion, клавіатура, контраст, брейкпоінти 900 / 620, стани порожнього кошика, подвійного додавання й 404.' },
      // The legacy page lost the HTML/CSS/JS chip to a broken tag and printed its markup as text; here it is a chip.
      chips: [{ en: 'AI coding · Claude', uk: 'AI-кодинг · Claude' }, same('HTML/CSS/JS'), same('Web Audio'), { en: 'A11y pass', uk: 'A11y-перевірка' }],
    },
    {
      tone: 'violet', phase: { en: 'SHIP · WEEK 3', uk: 'ЗАПУСК · ТИЖДЕНЬ 3' }, title: { en: 'Live', uk: 'Онлайн' },
      text: { en: 'Deployed as a static site with a designed 404. Bilingual, no framework, no tracking. Open questions carried into the hypotheses at the end of this case.', uk: 'Задеплоєно як статичний сайт із власною 404. Двомовний, без фреймворка, без трекінгу. Відкриті питання винесено в гіпотези наприкінці кейсу.' },
      chips: [{ en: 'Static deploy', uk: 'Статичний деплой' }, { en: '404 page', uk: 'Сторінка 404' }, { en: 'Next: user test', uk: 'Далі: тест з користувачами' }],
    },
  ],
};

const DECISION = { en: 'DECISION', uk: 'РІШЕННЯ' };

export const journey = {
  kicker: { en: '03 / USER FLOW — ONE PATH, FIVE DECISIONS', uk: '03 / USER FLOW — ОДИН ШЛЯХ, П’ЯТЬ РІШЕНЬ' },
  title: { en: 'A single page, read top to bottom. Each step had to earn the next scroll.', uk: 'Одна сторінка, зверху донизу. Кожен крок мав заслужити наступний скрол.' },
  lead: { en: 'The planner arrives sceptical and leaves with a list. That is the whole flow — the design work was deciding what each step must prove before the person moves on.', uk: 'Відвідувач приходить скептиком і йде зі списком. Це весь потік — дизайнерська робота полягала в тому, щоб вирішити, що кожен крок має довести, перш ніж людина рухається далі.' },
  decision: DECISION,
  steps: [
    {
      title: { en: 'Land', uk: 'Прибуття' },
      text: { en: 'Prove the tone in 3 seconds: preloader joke → headline → “1 OBOL”. If the humour offends, better it happens here, for free.', uk: 'Довести тон за 3 секунди: жарт прелоадера → заголовок → «1 OBOL». Якщо гумор не зайде — краще тут, на першому екрані.' },
      image: 'charon-hero.webp', alt: added('Hero: Everyone boards the boat, 1 OBOL coin', 'Перший екран: Everyone boards the boat, монета 1 OBOL'),
    },
    {
      title: { en: 'Trust', uk: 'Довіра' },
      text: { en: 'Manifesto + three stats. “0 client complaints” is the one smile; the rest is straight talk about what the agency does and doesn’t do.', uk: 'Маніфест + три цифри. «0 скарг клієнтів» — одна усмішка; решта — пряма мова про те, що агенція робить і чого не робить.' },
      image: 'charon-about.png', alt: added('Philosophy section with three stats', 'Секція філософії з трьома цифрами'),
    },
    {
      title: { en: 'Choose', uk: 'Вибір' },
      text: { en: '15 cards, every price visible, 4 filters. Selecting lights a candle on the card — the state is the reward.', uk: '15 карток, усі ціни видимі, 4 фільтри. Вибір запалює свічку на картці — сам стан стає нагородою.' },
      image: 'charon-services-lit.webp', alt: added('Services grid with three lit cards', 'Сітка послуг із трьома освітленими картками'),
    },
    {
      title: { en: 'Stack', uk: 'Доповнення' },
      text: { en: 'Tiers are “+ price” add-ons, never packages — so choosing a tier never undoes the ceremony already chosen.', uk: 'Тарифи — доповнення з ціною «+», а не пакети — тож вибір тарифу ніколи не скасовує вже обрану церемонію.' },
      image: 'charon-pricing.png', alt: added('Three add-on tiers', 'Три тарифи-доповнення'),
    },
    {
      title: { en: 'Hand over', uk: 'Передача' },
      text: { en: 'Cart → three-field form, message pre-filled with the list. Objections are pre-answered in FAQ just above it.', uk: 'Кошик → форма з трьох полів, повідомлення вже містить список. Заперечення зняті у FAQ одразу над нею.' },
      image: 'charon-contacts.png', alt: added('Contact form Write into the dark', 'Форма зв’язку Write into the dark'),
    },
  ],
};

export const flow = {
  label: { en: 'FLOW MAP · INCLUDING THE STATES NOBODY SCREENSHOTS', uk: 'КАРТА ПОТОКУ · ВКЛЮЧНО ЗІ СТАНАМИ, ЯКІ РІДКО ПОТРАПЛЯЮТЬ У СКРІНШОТИ' },
  // The path; `lit` steps are the violet ones.
  path: [
    { text: { en: 'PRELOADER 2.5s', uk: 'ПРЕЛОАДЕР 2,5с' } },
    { text: same('HERO') },
    { text: { en: 'SERVICES · FILTER', uk: 'ПОСЛУГИ · ФІЛЬТР' } },
    { text: { en: 'ADD → CART', uk: 'ДОДАТИ → КОШИК' }, lit: true },
    { text: { en: 'TIERS (OPTIONAL)', uk: 'ТАРИФИ (ОПЦІЙНО)' } },
    { text: { en: 'CHECKOUT → FORM', uk: 'ОФОРМЛЕННЯ → ФОРМА' }, lit: true },
  ],
  states: [
    { en: 'EMPTY CART → “Pick a way to go and it appears here”', uk: 'ПОРОЖНІЙ КОШИК → «Обери спосіб піти — і він з’явиться тут»' },
    { en: 'ADD SAME ITEM TWICE → toggles off, candle goes out', uk: 'ДОДАТИ ДВІЧІ → позиція прибирається, свічка гасне' },
    { en: 'TIER WITHOUT CEREMONY → allowed; total shows “+” only', uk: 'ТАРИФ БЕЗ ЦЕРЕМОНІЇ → дозволено; підсумок показує лише «+»' },
    { en: 'SUBMIT → “Sent across the Styx.” · cart clears', uk: 'НАДІСЛАТИ → «Вирушило за Стікс.» · кошик порожніє' },
    { en: 'EN ⇄ UA ANY TIME → cart & prices re-render, state kept', uk: 'EN ⇄ UA БУДЬ-КОЛИ → кошик і ціни перемальовуються, стан збережено' },
    { en: 'SOUND OFF BY DEFAULT → music only after a click', uk: 'ЗВУК ВИМКНЕНО → музика лише після кліку' },
    { en: 'REDUCED MOTION → ravens perch, fog still, candle static', uk: 'REDUCED MOTION → ворони сидять, туман стоїть, свічка статична' },
    { en: '404 → “This soul has already crossed.” → home', uk: '404 → «Ця душа вже переправилась.» → на головну' },
  ],
};

export const wireframes = {
  label: { en: 'WIREFRAME → FINAL', uk: 'WIREFRAME → ФІНАЛ' },
  note: { en: 'Structure was locked in low-fi first; the atmosphere came after, on top of it.', uk: 'Структуру спершу зафіксовано у low-fi; атмосфера прийшла потім, поверх неї.' },
  hero: {
    low: same('HERO · LOW-FI'),
    coin: 'FARE',
    text: { en: 'Two columns: claim + primary action on the left, one object of curiosity on the right. The object became the obol — the coin for the ferryman.', uk: 'Дві колонки: заголовок + головна дія зліва, один об’єкт цікавості справа. Об’єкт став оболом — монетою для перевізника.' },
    final: { en: 'HERO · FINAL', uk: 'HERO · ФІНАЛ' },
    image: 'charon-hero.webp',
    alt: added('Final hero: Everyone boards the boat, 1 OBOL coin, three metrics', 'Фінальний перший екран: Everyone boards the boat, монета 1 OBOL, три цифри'),
  },
  services: {
    low: { en: 'SERVICES · LOW-FI', uk: 'ПОСЛУГИ · LOW-FI' },
    text: { en: 'Filter row + uniform cards: title, one line, price, add. The one thing added later was the candle — a state indicator that fits the world.', uk: 'Ряд фільтрів + однакові картки: назва, один рядок, ціна, додати. Єдине, що додалось пізніше — свічка: індикатор стану, який пасує цьому світу.' },
    final: { en: 'SERVICES · FINAL', uk: 'ПОСЛУГИ · ФІНАЛ' },
    image: 'charon-services-lit.webp',
    alt: added('Final services grid with three selected cards', 'Фінальна сітка послуг із трьома обраними картками'),
  },
};
