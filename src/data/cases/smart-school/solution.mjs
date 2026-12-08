// IT Smart School case page: 06 The solution (the dashboard, the calendar, the journal, the messenger in two themes),
// 07 Colours and typeface, the call to action and the next project. Texts are the legacy page's, word for word, in
// both languages; the image descriptions got new Ukrainian (added: approved on 8 Dec 2026).

import { added, draft, english } from './intro.mjs';

export const solution = {
  kicker: draft('06 / THE SOLUTION', '06 / РІШЕННЯ'),
  title: { en: 'One hub. Every metric where you expect it.', uk: 'Один хаб. Кожна метрика там, де ти її очікуєш.' },
  lead: {
    en: 'A unified sidebar, a personalised dashboard, a colour-blocked calendar, a data-dense journal and an in-app messenger — one system that resolves the four frictions and gives every role a single source of truth.',
    uk: 'Уніфікований сайдбар, персоналізований дашборд, кольоровий календар, щільний журнал та вбудований месенджер — одна система, що усуває чотири тертя й дає кожній ролі єдине джерело правди.',
  },
  dashboard: {
    file: 'ss-dashboard.webp',
    alt: added(
      'Smart School dashboard — student, teacher and mentor cards with progress bars, today\'s schedule and next events',
      'Дашборд Smart School: картки студента, викладача й ментора зі шкалами прогресу, розклад на сьогодні та наступні події',
    ),
    label: draft('A · THE DASHBOARD', 'A · ДАШБОРД'),
    caption: { en: 'Student · Teacher · Mentor overview — every metric in one glance.', uk: 'Огляд Студент · Викладач · Ментор — усі метрики одним поглядом.' },
    features: [
      { title: { en: 'Unified navigation', uk: 'Уніфікована навігація' }, text: { en: 'One sidebar folds projects, messaging and schedules together — resolving Data Fragmentation.', uk: 'Один сайдбар об’єднує проєкти, повідомлення й розклади — усуваючи фрагментацію даних.' } },
      { title: { en: 'Personalised greeting', uk: 'Персональне привітання' }, text: { en: 'Profile-specific metrics and a direct greeting make a dense tool feel human.', uk: 'Метрики профілю й пряме привітання роблять щільний інструмент людяним.' } },
      { title: { en: 'Gamified progress', uk: 'Гейміфікований прогрес' }, text: { en: 'Star ratings and high-contrast bars give instant feedback on performance.', uk: 'Зіркові рейтинги й контрастні шкали дають миттєвий фідбек про успішність.' } },
    ],
  },
  // The two rows of a text beside a screen. `tone`: the colour of the row's label.
  rows: [
    {
      key: 'calendar',
      tone: 'blue',
      label: draft('B · CENTRALISED CALENDAR HUB', 'B · ЦЕНТРАЛІЗОВАНИЙ ХАБ КАЛЕНДАРЯ'),
      title: { en: 'Colour tells you the session at a glance', uk: 'Колір одразу підказує тип сесії' },
      text: {
        en: 'Distinct visual time-blocks let users recognise different session types instantly — lectures, live coding, reviews and breaks — removing Scheduling Friction. Day / Week / Month / Year views keep the whole timeline one click away.',
        uk: 'Виразні кольорові часові блоки дають миттєво впізнавати типи сесій — лекції, live-coding, рев’ю, перерви — усуваючи тертя розкладу. Види День / Тиждень / Місяць / Рік тримають увесь таймлайн за один клік.',
      },
      chips: [{ en: 'Colour-coded blocks', uk: 'Кольорові блоки' }, { en: '4 time scales', uk: '4 масштаби часу' }, { en: 'Contextual event markers', uk: 'Контекстні маркери подій' }],
      picture: {
        file: 'ss-calendar.webp',
        alt: added('Week calendar with colour-coded time blocks for different session types', 'Календар на тиждень із кольоровими часовими блоками для різних типів сесій'),
      },
    },
    {
      key: 'journal',
      tone: 'yellow',
      label: draft('C · TEACHER’S JOURNAL', 'C · ЖУРНАЛ ВИКЛАДАЧА'),
      title: { en: 'A data-dense table that stays readable', uk: 'Щільна таблиця, що лишається читабельною' },
      text: {
        en: 'The journal answers Alex’s goal directly: rapid sorting and search, grouped cohorts, and grade / attendance columns tuned for scanning large groups without losing the row you care about.',
        uk: 'Журнал прямо відповідає цілі Алекса: швидке сортування й пошук, згруповані потоки та колонки оцінок / відвідуваності, налаштовані для сканування великих груп без втрати потрібного рядка.',
      },
      chips: [{ en: 'Sort & search', uk: 'Сортування й пошук' }, { en: 'Grade management', uk: 'Керування оцінками' }, { en: 'Pagination', uk: 'Пагінація' }],
      picture: {
        file: 'ss-journal.webp',
        alt: added(
          'Teacher\'s journal — sortable table of students with group, homework, attendance, projects and mark columns',
          'Журнал викладача: таблиця студентів із сортуванням і колонками групи, домашніх завдань, відвідуваності, проєктів та оцінки',
        ),
      },
    },
  ],
  messenger: {
    label: draft('D · MESSENGER · ONE SYSTEM, TWO THEMES', 'D · МЕСЕНДЖЕР · ОДНА СИСТЕМА, ДВІ ТЕМИ'),
    title: { en: 'Built for light and dark from the same components', uk: 'Світла й темна теми з одних компонентів' },
    text: {
      en: 'A token-driven theme lets the in-app messenger — and every surface — switch between light and dark without a redesign, cutting eye-strain for long study sessions and meeting accessibility expectations.',
      uk: 'Тема на токенах дозволяє месенджеру — і кожному екрану — перемикатися між світлою й темною без редизайну, зменшуючи втому очей у довгих сесіях і відповідаючи вимогам доступності.',
    },
    themes: [
      { key: 'light', file: 'ss-messenger.webp', alt: added('Messenger in light theme — conversation list and thread', 'Месенджер у світлій темі: список розмов і чат'), caption: draft('LIGHT', 'СВІТЛА') },
      { key: 'dark', file: 'ss-messenger-dark.webp', alt: added('Messenger in dark theme — conversation list and thread', 'Месенджер у темній темі: список розмов і чат'), caption: draft('DARK', 'ТЕМНА') },
    ],
  },
};

export const type = {
  kicker: draft('07 / COLOURS & TYPEFACE', '07 / КОЛЬОРИ І ШРИФТ'),
  title: { en: 'For this SaaS product, I chose Inter.', uk: 'Для цього SaaS-продукту я обрав Inter.' },
  text: {
    en: 'Inter was designed for screens. It balances technical precision with high readability — essential when the interface is dense with grading matrices and schedules.',
    uk: 'Inter створений для екранів. Він поєднує технічну точність із високою читабельністю — критично, коли інтерфейс насичений матрицями оцінок і розкладами.',
  },
  specimen: 'Aa',
  // The four weights of the specimen, as the legacy page named them.
  weights: [
    { key: 'regular', name: english('REGULAR') },
    { key: 'medium', name: english('MEDIUM') },
    { key: 'bold', name: english('BOLD') },
    { key: 'black', name: english('BLACK') },
  ],
  paletteLabel: draft('PRODUCT PALETTE', 'ПАЛІТРА ПРОДУКТУ'),
  // The product's nine colours, in the legacy page's order; `key` is the swatch's class.
  palette: [
    { key: 'blue', hex: '#0177FD' },
    { key: 'ocean', hex: '#1071A5' },
    { key: 'violet', hex: '#7838DC' },
    { key: 'crimson', hex: '#BE123C' },
    { key: 'orange', hex: '#FF6E2B' },
    { key: 'amber', hex: '#FCC63A' },
    { key: 'green', hex: '#0A7C5B' },
    { key: 'mint', hex: '#E7F8F2' },
    { key: 'ice', hex: '#EFF6FF' },
  ],
  paletteNote: {
    en: 'A functional palette: blues carry the core UI, warm accents flag status and progress, soft tints hold dense data blocks apart.',
    uk: 'Функціональна палітра: сині несуть основний UI, теплі акценти позначають статус і прогрес, м’які відтінки розділяють щільні блоки даних.',
  },
};

export const cta = {
  kicker: { en: 'LIKE WHAT YOU SEE?', uk: 'СПОДОБАЛОСЬ?' },
  title: { en: 'Let’s design your platform next.', uk: 'Спроєктуймо твою платформу наступною.' },
  start: { en: 'Start a project →', uk: 'Почати проєкт →' },
};

// The next case study.
export const next = { label: { en: 'NEXT PROJECT', uk: 'НАСТУПНИЙ ПРОЄКТ' }, page: 'mocktail-finder', name: 'Mocktail Finder' };
