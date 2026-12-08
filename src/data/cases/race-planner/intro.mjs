// Race Planner case page: the title, the hero, 00 About the project, 01 The problem and the user, and the blue band
// of 02 (the product goal). Texts are the legacy page's (race-planner.html), word for word, in both languages;
// tests/static/case-texts.test.mjs keeps them. A kicker the legacy page had in English only got Ukrainian on
// 8 Dec 2026 (Vlad's answer: the portfolio's own words, as in the story and the work row; he approved them that
// day; the method name of 04, user flow, stays English). The product's name stays English on the Ukrainian page, marked as English there (the hero's part).

const same = (text) => ({ en: text, uk: text });
/** New Ukrainian for a kicker, a label or an image description of this page (rebuild step 4), approved by Vlad on
    8 Dec 2026. */
export const added = (en, uk) => ({ en, uk });
/** A method name stays English on the Ukrainian page too, marked lang="en" there (Vlad, 8 Dec 2026: «04 / USER FLOW»,
    as on Bookworm Community and IT Smart School). */
export const english = (text) => ({ en: text, uk: text, lang: 'en' });

export const meta = {
  title: { en: 'Race Planner — Case Study · Vlad Filon', uk: 'Race Planner · Кейс · Влад Філон' },
};

export const hero = {
  meta: { en: 'MOBILE APP · UX / UI · DEC 2024', uk: 'МОБ. ЗАСТОСУНОК · UX / UI · ГРУ 2024' },
  // The product's name, in two lines.
  title: ['Race', 'Planner'],
  lead: {
    en: 'Your personal assistant for discovering and registering for running events worldwide — choose a race, manage sign-up, and stay motivated to the start line.',
    uk: 'Твій персональний асистент для пошуку й реєстрації на бігові забіги по всьому світу — обери старт, керуй реєстрацією та лишайся в мотивації аж до старту.',
  },
  facts: [
    { label: { en: 'ROLE', uk: 'РОЛЬ' }, text: { en: 'UX / UI Design · Logo & visual identity', uk: 'UX / UI дизайн · Лого та візуальна ідентика' } },
    { label: { en: 'PLATFORM', uk: 'ПЛАТФОРМА' }, text: same('iOS · Android') },
    { label: { en: 'TYPE', uk: 'ТИП' }, text: { en: 'Product concept', uk: 'Концепт продукту' } },
  ],
  splash: { file: 'rp-s-splash.webp', alt: added('Race Planner splash screen', 'Заставка Race Planner') },
};

export const about = {
  kicker: added('00 / ABOUT THE PROJECT', '00 / ПРО ПРОЄКТ'),
  title: { en: 'A tool that saves time, inspires progress and keeps runners running.', uk: 'Інструмент, що економить час, надихає на прогрес і тримає бігунів у русі.' },
  leads: [
    {
      en: 'Race Planner is designed to revolutionise how runners plan and participate in events. Inspired by the challenges athletes face, the project bridges the gap between training and race day — providing a seamless platform for discovering events, simplifying registration, and enhancing motivation with personalised achievements.',
      uk: 'Race Planner покликаний змінити те, як бігуни планують і беруть участь у забігах. Натхненний викликами, з якими стикаються спортсмени, проєкт долає розрив між тренуваннями й днем старту — даючи цілісну платформу для пошуку подій, спрощення реєстрації та підсилення мотивації персональними досягненнями.',
    },
    {
      en: 'Through detailed research and collaboration with runners and race organisers, the goal was to create a tool that saves time, inspires progress, and fosters a vibrant community — ensuring every runner reaches their goals with confidence.',
      uk: 'Через ґрунтовне дослідження та співпрацю з бігунами й організаторами забігів мета була створити інструмент, що економить час, надихає на прогрес і будує живу спільноту — щоб кожен бігун упевнено досягав своїх цілей.',
    },
  ],
};

export const problem = {
  kicker: added('01 / THE PROBLEM', '01 / ПРОБЛЕМА'),
  title: { en: ['Runners are everywhere.', 'The races are scattered.'], uk: ['Бігунів багато.', 'Забіги — розкидані.'] },
  // `tone`: the colour of the number.
  points: [
    { tone: 'red', text: { en: 'Difficulty finding events that suit a runner’s goals and preferences.', uk: 'Складно знайти події, що відповідають цілям і вподобанням бігуна.' } },
    { tone: 'blue', text: { en: 'Tedious, clunky registration processes with no saved details.', uk: 'Втомливі, незручні процеси реєстрації без збережених даних.' } },
    { tone: 'amber', text: { en: 'Lack of personalised motivation and tools to track progress.', uk: 'Брак персональної мотивації та інструментів для відстеження прогресу.' } },
    { tone: 'ink', text: { en: 'Challenges in managing travel and race-day logistics.', uk: 'Складнощі з організацією поїздки та логістики дня старту.' } },
  ],
};

export const user = {
  kicker: { en: '01 / THE USER', uk: '01 / КОРИСТУВАЧ' },
  title: { en: 'The passionate runner.', uk: 'Захоплений бігун.' },
  text: {
    en: 'A runner who wants a convenient app to discover events worldwide. They value intuitive filters for location, distance and date that make it easy to find races that fit — plus calendar integration and reminders so they never miss an event.',
    uk: 'Бігун, якому потрібен зручний застосунок для пошуку подій у всьому світі. Він цінує інтуїтивні фільтри за локацією, дистанцією й датою, щоб легко знаходити «свої» забіги — а ще інтеграцію з календарем і нагадування, щоб не пропустити жодну подію.',
  },
  needs: [
    { en: 'Discover', uk: 'Пошук' },
    { en: 'Compare', uk: 'Порівняння' },
    { en: 'Register', uk: 'Реєстрація' },
    { en: 'Stay motivated', uk: 'Мотивація' },
  ],
};

export const goal = {
  kicker: added('02 / PRODUCT GOAL', '02 / ЦІЛЬ ПРОДУКТУ'),
  title: { en: 'One place to find a race, register for it, and stay on track.', uk: 'Одне місце, щоб знайти забіг, зареєструватися й лишатися в графіку.' },
  values: [
    {
      label: { en: 'VALUE · FOR RUNNERS', uk: 'ЦІННІСТЬ · ДЛЯ БІГУНІВ' },
      items: [
        { en: 'Save time with effortless planning', uk: 'Економія часу завдяки легкому плануванню' },
        { en: 'Stay motivated with personalised achievements', uk: 'Мотивація через персональні досягнення' },
        { en: 'Build connections within the running community', uk: 'Зв’язки всередині бігової спільноти' },
      ],
    },
    {
      label: { en: 'VALUE · FOR ORGANISERS', uk: 'ЦІННІСТЬ · ДЛЯ ОРГАНІЗАТОРІВ' },
      items: [
        { en: 'Boost event visibility', uk: 'Підвищення видимості події' },
        { en: 'Simplify registrations and participant engagement', uk: 'Спрощення реєстрацій і залучення учасників' },
        { en: 'Enhance participant satisfaction', uk: 'Підвищення задоволеності учасників' },
      ],
    },
  ],
};
