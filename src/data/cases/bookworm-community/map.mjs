// Bookworm Community case page: 05 (the Impact–Effort matrix), 06 (the customer journey map), 07 (three user flows)
// and 08 (the design timeline). The legacy page's texts, word for word, in both languages. The kickers of 05 and 08
// got Ukrainian on 8 Dec 2026 (draft() until Vlad's proofread); the method names of 06 and 07 stay English.

import { draft } from './intro.mjs';

const same = (text) => ({ en: text, uk: text });
/** A text the legacy page shows in English in both languages: marked lang="en" on the Ukrainian page. */
const english = (text) => ({ ...same(text), english: true });

export const priorities = {
  kicker: draft('05 / PRIORITISATION', '05 / ПРІОРИТЕЗАЦІЯ'),
  title: { en: 'An Impact–Effort matrix decided what ships first.', uk: 'Матриця «Цінність–Зусилля» визначила, що йде першим.' },
  lead: {
    en: 'Brainstormed features were mapped by value and effort, so the team could focus on the high-value work that defines the product.',
    uk: 'Згенеровані фічі змаповано за цінністю та зусиллями, щоб команда сфокусувалась на високоцінній роботі, яка визначає продукт.',
  },
  // tone: the quadrant's colour (its top rule and its list marks): green → arrows, red ★, muted ·, blue ·.
  quadrants: [
    { tone: 'green', label: { en: 'HIGH VALUE · LOW EFFORT — DO FIRST', uk: 'ВИСОКА ЦІННІСТЬ · МАЛІ ЗУСИЛЛЯ — СПЕРШУ' }, items: [{ en: 'Video reviews & live streams to discuss books', uk: 'Відеовідгуки та стріми для обговорення книжок' }, { en: 'Reading-habit insights for users', uk: 'Інсайти про звички читання для користувачів' }, { en: 'A/B testing of new features', uk: 'A/B-тестування нових фіч' }] },
    { tone: 'red', label: { en: 'HIGH VALUE · HIGH EFFORT — INVEST', uk: 'ВИСОКА ЦІННІСТЬ · ВЕЛИКІ ЗУСИЛЛЯ — ІНВЕСТУВАТИ' }, items: [{ en: 'Recommendation engine that analyses reading taste', uk: 'Рушій рекомендацій, що аналізує смак читача' }, { en: 'Interactive themed discussion forums', uk: 'Інтерактивні тематичні форуми' }, { en: 'Achievements & rewards system', uk: 'Система досягнень і нагород' }, { en: '“Read Together” virtual reading rooms', uk: 'Віртуальні кімнати «Читаємо разом»' }] },
    { tone: 'muted', label: { en: 'LOW VALUE · LOW EFFORT — LATER', uk: 'НИЗЬКА ЦІННІСТЬ · МАЛІ ЗУСИЛЛЯ — ПОТІМ' }, items: [{ en: 'Book-themed quizzes (“Which character are you?”)', uk: 'Книжкові вікторини («Який ти персонаж?»)' }, { en: 'Publisher partnerships & virtual events', uk: 'Партнерства з видавцями та віртуальні події' }] },
    { tone: 'blue', label: { en: 'LOW VALUE · HIGH EFFORT — AVOID', uk: 'НИЗЬКА ЦІННІСТЬ · ВЕЛИКІ ЗУСИЛЛЯ — УНИКАТИ' }, items: [{ en: 'Branch-style mind-mapped discussions', uk: 'Деревоподібні обговорення (mind-map)' }, { en: 'Reader Exchange for swapping printed books', uk: 'Обмін паперовими книжками між читачами' }] },
  ],
};

export const journey = {
  kicker: english('06 / CUSTOMER JOURNEY MAP'),
  title: { en: 'The full journey — goal, emotion and fix at every stage.', uk: 'Повний шлях — ціль, емоція та рішення на кожному етапі.' },
  lead: {
    en: 'Six stages mapped across seven layers — goals, touchpoints, actions, emotions, barriers, ideas and solutions. Hover or tap a stage to follow it down the map.',
    uk: 'Шість етапів у семи шарах — цілі, точки контакту, дії, емоції, бар’єри, ідеї та рішення. Наведи на етап або торкнись його, щоб простежити його вниз картою.',
  },
  hint: { en: '↔ scroll · hover or tap a column', uk: '↔ гортай · наведи на колонку або торкнись її' },
  stages: [{ en: 'Home', uk: 'Головна' }, { en: 'Sign up', uk: 'Реєстрація' }, { en: 'My Shelf', uk: 'Моя поличка' }, { en: 'Find a book', uk: 'Пошук книжки' }, { en: 'Friends', uk: 'Друзі' }, { en: 'Parent zone', uk: 'Батьки' }],
  // Seven layers, one cell per stage. kind: 'emotion' (a face, larger and centred) or 'solution' (the dark last row).
  layers: [
    { label: { en: 'GOAL', uk: 'ЦІЛЬ' }, cells: [{ en: 'See fun books right away', uk: 'Одразу побачити цікаві книжки' }, { en: 'Get in quickly and safely', uk: 'Швидко й безпечно увійти' }, { en: 'Show off her collection', uk: 'Похизуватися колекцією' }, { en: 'Find the right next story', uk: 'Знайти влучну наступну історію' }, { en: 'Talk to school friends', uk: 'Спілкуватися з друзями зі школи' }, { en: 'Feel the app is safe', uk: 'Відчути, що застосунок безпечний' }] },
    { label: { en: 'TOUCHPOINT', uk: 'ТОЧКА КОНТАКТУ' }, cells: [{ en: 'Colourful home with picks', uk: 'Барвиста головна з добірками' }, { en: 'Kid sign-up + parent approval', uk: 'Реєстрація + згода батьків' }, { en: 'Shelf with covers & badges', uk: 'Поличка з обкладинками й бейджами' }, { en: 'Search, filters, age tags', uk: 'Пошук, фільтри, вікові теги' }, { en: 'Approved-friends list & chat', uk: 'Список друзів і чат' }, { en: 'Parent dashboard', uk: 'Батьківська панель' }] },
    { label: { en: 'ACTION', uk: 'ДІЯ' }, cells: [{ en: 'Browses, taps a cover', uk: 'Гортає, тапає обкладинку' }, { en: 'Picks an avatar, no real name', uk: 'Обирає аватар, без імені' }, { en: 'Adds books, earns a badge', uk: 'Додає книжки, отримує бейдж' }, { en: 'Filters by age & genre', uk: 'Фільтрує за віком і жанром' }, { en: 'Sends a friend request', uk: 'Надсилає запит у друзі' }, { en: 'Sets limits & sees history', uk: 'Ставить ліміти, бачить історію' }] },
    { kind: 'emotion', label: { en: 'EMOTION', uk: 'ЕМОЦІЯ' }, cells: ['🤩', '😟', '😄', '🙂', '😊', '😌'].map(same) },
    { label: { en: 'BARRIER', uk: 'БАР’ЄР' }, cells: [{ en: 'Too many choices at once', uk: 'Забагато вибору одразу' }, { en: 'Forms are long and grown-up', uk: 'Форми довгі й «дорослі»' }, { en: 'Hard to organise books', uk: 'Важко впорядкувати книжки' }, { en: 'Filters miss her age', uk: 'Фільтри не враховують вік' }, { en: 'Worry about strangers', uk: 'Страх перед незнайомцями' }, { en: 'Controls feel hidden', uk: 'Налаштування сховані' }] },
    { label: { en: 'IDEA', uk: 'ІДЕЯ' }, cells: [{ en: 'Curated rows, big tiles', uk: 'Куровані ряди, великі плитки' }, { en: 'One-tap, parent-linked sign-up', uk: 'Реєстрація в один тап, з батьками' }, { en: 'Drag-to-shelf, fun badges', uk: 'Перетягни на поличку, бейджі' }, { en: 'Age slider + genre chips', uk: 'Слайдер віку + чипи жанрів' }, { en: 'Approved-only friends', uk: 'Лише підтверджені друзі' }, { en: 'Clear, friendly controls', uk: 'Зрозумілі, дружні налаштування' }] },
    { kind: 'solution', label: { en: 'SOLUTION', uk: 'РІШЕННЯ' }, cells: [{ en: 'Playful home, age-tuned picks', uk: 'Ігрова головна, добірки за віком' }, { en: 'Kid + parent two-step sign-up', uk: 'Реєстрація у два кроки' }, { en: 'Decoratable shelf with rewards', uk: 'Поличка з нагородами' }, { en: 'Smart age & genre filtering', uk: 'Розумні фільтри віку й жанру' }, { en: 'Private, moderated friends', uk: 'Приватні, модеровані друзі' }, { en: 'Always-visible parent zone', uk: 'Завжди доступна батьк. зона' }] },
  ],
};

// The boxes of a flow. kind: screen (dark), decision (yellow, with a diamond), action (outlined), dashed, blue, star
// (the red last step), branch (two answers, each with its label and a box of its own kind).
const YES = { en: 'YES', uk: 'ТАК' };
const NO = { en: 'NO', uk: 'НІ' };
const node = (kind, text) => ({ kind, text });
const branch = (...answers) => ({ kind: 'branch', answers });
const answer = (tone, label, kind, text) => ({ tone, label, kind, text });

export const flows = {
  kicker: english('07 / USER FLOW'),
  title: { en: 'Three core journeys, with every decision mapped.', uk: 'Три ключові шляхи — із кожним рішенням.' },
  lead: {
    en: 'I traced every action and branch — from a child’s first registration (with parental approval) through discovery, community participation and account management — so nothing dead-ends.',
    uk: 'Я простежив кожну дію й гілку — від першої реєстрації дитини (з батьківським підтвердженням) через пошук, участь у спільноті та керування акаунтом — щоб жоден крок не вев у глухий кут.',
  },
  legend: [{ kind: 'screen', text: { en: 'Screen', uk: 'Екран' } }, { kind: 'decision', text: { en: 'Decision', uk: 'Рішення' } }, { kind: 'action', text: { en: 'Action', uk: 'Дія' } }],
  // tone: the lane's letter and the colour of its frame while the mouse is over it.
  lanes: [
    {
      letter: 'A', tone: 'red', title: { en: 'ONBOARD · with parental approval', uk: 'ОНБОРДИНГ · з батьківським підтвердженням' },
      nodes: [
        node('screen', { en: 'Open app', uk: 'Відкрити застосунок' }),
        node('decision', { en: 'Have an account?', uk: 'Є акаунт?' }),
        branch(answer('green', YES, 'action', { en: 'Log in', uk: 'Увійти' }), answer('red', NO, 'action', { en: 'Register (name, age, avatar)', uk: 'Реєстрація (ім’я, вік, аватар)' })),
        node('decision', { en: 'Under 13?', uk: 'Менше 13?' }),
        node('dashed', { en: 'Parent email confirmation', uk: 'Підтвердження e-mail батьків' }),
        node('blue', { en: 'Pick favourite genres', uk: 'Обрати жанри' }),
        node('screen', { en: 'Personalised dashboard', uk: 'Персональний дашборд' }),
      ],
    },
    {
      letter: 'B', tone: 'blue', title: { en: 'DISCOVER & ENGAGE', uk: 'ПОШУК І ВЗАЄМОДІЯ' },
      nodes: [
        node('action', { en: 'Browse / search books', uk: 'Огляд / пошук' }),
        node('decision', { en: 'Found a book?', uk: 'Знайшов книжку?' }),
        branch(answer('red', NO, 'action', { en: 'Filter by genre / age ↺', uk: 'Фільтр за жанром / віком ↺' }), answer('green', YES, 'blue', { en: 'Book details & reviews', uk: 'Деталі й відгуки' })),
        node('action', { en: 'Add to library', uk: 'Додати в бібліотеку' }),
        node('action', { en: 'Open Community thread', uk: 'Відкрити тред спільноти' }),
        node('decision', { en: 'Write a review?', uk: 'Написати відгук?' }),
        node('star', { en: 'Post review · earn badge', uk: 'Відгук · бейдж' }),
      ],
    },
    {
      letter: 'C', tone: 'magenta', title: { en: 'CONNECT & MANAGE', uk: 'ДРУЗІ І КЕРУВАННЯ' },
      nodes: [
        node('action', { en: 'Open a reader’s profile', uk: 'Відкрити профіль читача' }),
        node('action', { en: 'Send friend request', uk: 'Запит у друзі' }),
        node('decision', { en: 'Request accepted?', uk: 'Запит прийнято?' }),
        branch(answer('green', YES, 'action', { en: 'Friends · shared shelves', uk: 'Друзі · спільні полиці' }), answer('muted', { en: 'PEND', uk: 'ОЧІК' }, 'dashed-ink', { en: 'Pending notification', uk: 'Сповіщення в очікуванні' })),
        node('action', { en: 'Settings · privacy & genres', uk: 'Налаштування · приватність й жанри' }),
        node('decision', { en: 'Save changes?', uk: 'Зберегти зміни?' }),
        branch(answer('green', YES, 'screen', { en: 'Confirmation · back to dashboard', uk: 'Підтвердження · на дашборд' }), answer('red', NO, 'action', { en: 'Discard ↺', uk: 'Відхилити ↺' })),
      ],
    },
  ],
};

export const timeline = {
  kicker: draft('08 / DESIGN TIMELINE', '08 / ХРОНОЛОГІЯ ДИЗАЙНУ'),
  title: { en: 'Six weeks, understand to test.', uk: 'Шість тижнів — від розуміння до тесту.' },
  // tone: the phase name's colour (red and blue) or the colour of the line under it (yellow, amber, green; K5).
  phases: [
    { tone: 'red', name: { en: 'Understand', uk: 'Розуміння' }, work: { en: 'User research, interviews, competitive analysis', uk: 'Дослідження, інтерв’ю, аналіз конкурентів' }, when: { en: 'Week 1', uk: 'Тиждень 1' } },
    { tone: 'yellow', name: { en: 'Define', uk: 'Визначення' }, work: { en: 'Personas, empathy map, user journey', uk: 'Персони, мапа емпатії, шлях користувача' }, when: { en: 'Week 2', uk: 'Тиждень 2' } },
    { tone: 'blue', name: { en: 'Ideate', uk: 'Ідеація' }, work: { en: 'User flow, card sorting, information architecture', uk: 'Юзер-флоу, card sorting, інформаційна архітектура' }, when: { en: 'Week 3', uk: 'Тиждень 3' } },
    { tone: 'amber', name: { en: 'Design', uk: 'Дизайн' }, work: { en: 'Wireframes, hi-fi design, prototype', uk: 'Вайрфрейми, hi-fi дизайн, прототип' }, when: { en: 'Weeks 4–5', uk: 'Тижні 4–5' } },
    { tone: 'green', name: { en: 'Test', uk: 'Тест' }, work: { en: 'Feedback, conclusions, future concept', uk: 'Фідбек, висновки, майбутній концепт' }, when: { en: 'Week 6', uk: 'Тиждень 6' } },
  ],
};
