// The Mocktail Finder story: 14 slides, from the canvas boards "Story · 02 · Mocktail Finder" (mocktail-finder-01 …
// -13 and -15, and their -ua twins). Texts, hidden names and image descriptions are the boards', in both languages.
// A slide's `kind` picks its template (src/components/story/); `name` is its hidden name.

const INSIDE = { en: 'Inside the app', uk: 'Усередині застосунку' };
const MADE = { en: 'How it was made', uk: 'Як це зроблено' };

/** A screenshot slide: App Store screen N of public/assets/images/stories/mocktail-finder/. */
const screen = (n, alt) => ({ kind: 'screen', name: INSIDE, label: INSIDE, image: `/assets/images/stories/mocktail-finder/screen-${n}.webp`, alt });

const same = (text) => ({ en: text, uk: text });

/** A "How it was made" slide: its heading is its name. */
const made = (heading, groups, extra = {}) => ({ kind: 'made', name: heading, label: MADE, heading, groups, ...extra });

/** A row of a "How it was made" group: its label and its methods. */
const row = (label, value) => ({ label, value });

export const mocktailFinder = {
  id: 'mocktail-finder',
  // The app's teal band under every screenshot, as on the boards.
  stripe: ['teal'],
  slides: [
    {
      kind: 'mocktail-finder-cover',
      name: same('Mocktail Finder'),
      status: { en: 'Live on the App Store · 1.2', uk: 'Уже в App Store · 1.2' },
      title: same(['Mocktail', 'Finder']),
      lead: { en: 'Your alcohol-free home bar: recipes, your own bar, a shopping list and recipe cards.', uk: 'Твій домашній бар без алкоголю: рецепти, власний бар, список покупок і картки рецептів.' },
      meta: { en: 'Mobile app · 2026', uk: 'Мобільний застосунок · 2026' },
      stack: same('iOS · Expo · React Native · TypeScript'),
    },
    {
      kind: 'did',
      name: { en: 'What I did', uk: 'Що я зробив' },
      label: { en: 'What I did · 2026', uk: 'Що я зробив · 2026' },
      heading: { en: 'From a course project to the App Store.', uk: 'Від курсового проєкту до App Store.' },
      facts: [
        { label: { en: 'Role', uk: 'Роль' }, value: same('Design engineer') },
        { label: { en: 'Platform', uk: 'Платформа' }, value: same('iOS · Expo · React Native') },
        { label: { en: 'Tools', uk: 'Інструменти' }, value: same('Figma · FigJam · Illustrator · Claude Design · Claude Code · Xcode · Expo EAS · GitHub · TestFlight · App Store Connect') },
      ],
      points: [
        { mark: 'teal', title: { en: 'Research', uk: 'Дослідження' }, text: { en: 'Interviews, surveys, App Store review mining', uk: 'Інтерв’ю, опитування, аналіз відгуків в App Store' } },
        { mark: 'ink', title: { en: 'Product and business model', uk: 'Продукт і бізнес-модель' }, text: { en: 'One-time purchases, no subscription', uk: 'Разові покупки, без підписки' } },
        { mark: 'teal', title: { en: 'UX/UI and design system', uk: 'UX/UI і дизайн-система' }, text: { en: 'Tokens, light and dark themes, EN and UA', uk: 'Токени, світла й темна теми, EN і UA' } },
        { mark: 'ink', title: { en: 'Build with AI agents', uk: 'Розробка з AI-агентами' }, text: { en: 'Offline catalogue built in; purchases and restore', uk: 'Офлайн-каталог; покупки та їх відновлення' } },
        { mark: 'teal', title: { en: 'Test and release', uk: 'Тестування й реліз' }, text: { en: 'TestFlight beta, App Store releases', uk: 'Бета в TestFlight, релізи в App Store' } },
        { mark: 'ink', title: { en: 'Product analytics after launch', uk: 'Продуктова аналітика після запуску' }, text: { en: 'App Store Connect metrics; reviews and support email; no data from the app', uk: 'Метрики App Store Connect; відгуки й листи в підтримку; застосунок даних не збирає' } },
      ],
    },
    {
      kind: 'mocktail-finder-is',
      name: { en: 'What it is', uk: 'Що це' },
      label: { en: 'What it is', uk: 'Що це' },
      heading: { en: 'Find, save and create a great alcohol-free drink in under a minute.', uk: 'Знайти, зберегти й створити чудовий безалкогольний напій менш ніж за хвилину.' },
      rows: [
        { title: { en: 'Find', uk: 'Знайти' }, text: { en: 'Drinks by character or ingredient, with filters, and Surprise for a random pick.', uk: 'Напої за характером чи інгредієнтом, з фільтрами, а Surprise підкаже випадковий.' } },
        { title: { en: 'Make and keep', uk: 'Готувати й зберігати' }, text: { en: 'Step-by-step recipes, favourites, and your own recipes with a photo.', uk: 'Покрокові рецепти, улюблене і власні рецепти з фото.' } },
        { title: { en: 'Pro · one purchase, no subscription', uk: 'Pro · одна покупка, без підписки' }, text: { en: 'My Bar shows what you can mix from what’s at home. A shopping list, servings from 1 to 12, recipe cards to share as a photo.', uk: 'My Bar показує, що можна змішати з того, що є вдома. Список покупок, від 1 до 12 порцій і картки рецептів, якими можна поділитися як фото.' } },
        { title: { en: 'Collections', uk: 'Колекції' }, text: { en: 'Six sets of ten tested 0.0% drinks with their own photos. Everything means Pro and all collections.', uk: 'Шість добірок по десять перевірених напоїв 0.0% з власними фото. Everything означає Pro і всі колекції.' } },
      ],
      band: { en: 'Offline · no account · no ads · no data collected · English · Українська · light and dark', uk: 'Офлайн · без акаунта · без реклами · без збору даних · English · Українська · світла й темна теми' },
    },
    screen(1, { en: 'App Store screen 1 of 7', uk: 'Екран з App Store, 1 з 7' }),
    screen(2, { en: 'App Store screen 2 of 7: a recipe', uk: 'Екран з App Store, 2 з 7: рецепт' }),
    screen(3, { en: 'App Store screen 3 of 7: sharing', uk: 'Екран з App Store, 3 з 7: як поділитися' }),
    screen(4, { en: 'App Store screen 4 of 7: favourites', uk: 'Екран з App Store, 4 з 7: улюблене' }),
    screen(5, { en: 'App Store screen 5 of 7: warm drinks', uk: 'Екран з App Store, 5 з 7: теплі напої' }),
    screen(6, { en: 'App Store screen 6 of 7: add your own', uk: 'Екран з App Store, 6 з 7: додай свій рецепт' }),
    screen(7, { en: 'App Store screen 7 of 7: themes', uk: 'Екран з App Store, 7 з 7: теми' }),
    made({ en: 'Discover and define.', uk: 'Дослідження й визначення.' }, [
      { mark: 'teal', title: { en: 'Discover', uk: 'Дослідження' }, rows: [
        row({ en: 'Problem and vision', uk: 'Проблема й бачення' }, { en: 'Problem framing · Vision statement · Positioning statement · Requirements and constraints', uk: 'Problem framing · Vision statement · Positioning statement · Вимоги й обмеження' }),
        row({ en: 'People', uk: 'Люди' }, { en: 'User interviews (custdev) · Screening and interview script · Surveys · Diary studies · Contextual observation', uk: 'User interviews (custdev) · Скринінг і сценарій · Опитування · Diary studies · Contextual observation' }),
        row({ en: 'Synthesis and journey', uk: 'Синтез' }, { en: 'Jobs to be done · Empathy map · AI-assisted research synthesis · Proto-personas → personas · Customer journey map · Assumption mapping', uk: 'Jobs to be done · Empathy map · Синтез досліджень з AI · Proto-personas → personas · CJM · Assumption mapping' }),
        row({ en: 'Market', uk: 'Ринок' }, { en: 'Desk research · Competitor and market analysis · Competitive testing · Review mining: App Store · SWOT · Market sizing: TAM · SAM · SOM', uk: 'Desk research · Аналіз конкурентів і ринку · Competitive testing · Review mining: App Store · SWOT · TAM · SAM · SOM' }),
      ] },
      { mark: 'mint', title: { en: 'Define', uk: 'Визначення' }, rows: [
        row({ en: 'Product', uk: 'Продукт' }, { en: 'Problem statement · Value Proposition Canvas · Hypotheses · Critical event: first value', uk: 'Problem statement · Value Proposition Canvas · Гіпотези · Critical event: перша цінність' }),
        row({ en: 'Structure', uk: 'Структура' }, { en: 'Information architecture · Task analysis · User flows · task flows · Screen map', uk: 'Інформаційна архітектура · Task analysis · User flows · task flows · Screen map' }),
        row({ en: 'Scope and priorities', uk: 'Пріоритети' }, { en: 'Backlog: epics → user stories · Prioritisation: RICE · ICE · Impact / effort matrix · MVP scope: 1.0 → 1.1 → 1.2', uk: 'Беклог: epics → user stories · RICE · ICE · Impact / effort · MVP: 1.0 → 1.1 → 1.2' }),
        row({ en: 'Business', uk: 'Бізнес' }, { en: 'One-time purchases, no subscription · Business Model Canvas · Lean Canvas · Unit economics: LTV · CAC · Scenarios: pessimistic · base · optimistic · Success metrics: North Star · AARRR', uk: 'Разові покупки, без підписки · Business Model Canvas · Lean Canvas · Юніт-економіка: LTV · CAC · Сценарії · North Star · AARRR' }),
      ] },
    ], { compact: true }),
    made({ en: 'Design and build.', uk: 'Дизайн і розробка.' }, [
      { mark: 'mint', grow: 4, title: { en: 'Design', uk: 'Дизайн' }, rows: [
        row({ en: 'Direction', uk: 'Напрям' }, { en: 'Moodboard · Sketches · Design options → one direction · App icon · Drink photos in one studio style', uk: 'Мудборд · Скетчі · Варіанти дизайну → один напрям · Іконка застосунку · Фото напоїв в одному студійному стилі' }),
        row({ en: 'Interface', uk: 'Інтерфейс' }, { en: 'Wireframes · High-fidelity UI · Design system and tokens · Interactive prototypes · Motion and micro-interactions · Empty and error states · Light and dark themes', uk: 'Вайрфрейми · Детальний UI · Дизайн-система й токени · Інтерактивні прототипи · Анімація й мікровзаємодії · Порожні стани й помилки · Світла й темна теми' }),
        row({ en: 'Words and access', uk: 'Тексти й доступність' }, { en: 'UX writing · Localisation: English · Українська · Onboarding: Bartender school · Accessibility: WCAG · VoiceOver · Dynamic Type · Reduce Motion', uk: 'UX-тексти · Локалізація: English · Українська · Онбординг: Bartender school · Доступність: WCAG · VoiceOver · Dynamic Type · Reduce Motion' }),
        row({ en: 'Quality', uk: 'Якість' }, { en: 'Design review and critique · Handoff specs · App Store screenshots', uk: 'Дизайн-рев’ю і критика · Специфікації для розробки · Скріншоти для App Store' }),
      ] },
      { mark: 'teal', grow: 3, title: { en: 'Build with AI agents', uk: 'Розробка з AI-агентами' }, rows: [
        row({ en: 'Process', uk: 'Процес' }, { en: 'Spec-driven build · Prototype → code with agents · Human review of every change · Small commits in Git', uk: 'Розробка за специфікацією · Прототип → код з агентами · Людська перевірка кожної зміни · Невеликі коміти в Git' }),
        row({ en: 'Quality', uk: 'Якість' }, { en: 'Automated tests · Component catalogue · Visual checks against Figma', uk: 'Автотести · Каталог компонентів · Візуальна звірка з Figma' }),
        row({ en: 'In the app', uk: 'У застосунку' }, { en: 'Offline: the catalogue is built in · In-app purchases and restore · Cloud builds: EAS Build · EAS Submit', uk: 'Офлайн: каталог вбудований · Покупки в застосунку та їх відновлення · Хмарні збірки: EAS Build · EAS Submit' }),
      ] },
    ]),
    made({ en: 'Validate and ship.', uk: 'Перевірка й реліз.' }, [
      { mark: 'teal', grow: 4, title: { en: 'Validate and ship', uk: 'Перевірка й реліз' }, rows: [
        row({ en: 'Release audit', uk: 'Аудит перед релізом' }, { en: 'What separated a course project from a product', uk: 'Що відрізняло курсовий проєкт від продукту' }),
        row({ en: 'Design checks', uk: 'Перевірки дизайну' }, { en: 'Heuristic evaluation · Accessibility audit · Card sorting · Tree testing · First-click test · 5-second test · Pluralistic walkthrough', uk: 'Евристична оцінка · Аудит доступності · Card sorting · Tree testing · First-click test · 5-second test · Pluralistic walkthrough' }),
        row({ en: 'With people', uk: 'З людьми' }, { en: 'Prototype feedback and testing · Usability testing on a real device (TestFlight) · Benchmark testing: success, time, errors · Testing onboarding and help · SUS questionnaire', uk: 'Відгуки й тестування прототипу · Usability testing на справжньому пристрої (TestFlight) · Benchmark testing: успішність, час, помилки · Тестування онбордингу й довідки · Опитувальник SUS' }),
        row({ en: 'Release', uk: 'Реліз' }, { en: 'Beta via external TestFlight · Privacy by design: no data collected · App Review · App Store releases: 1.0 · 1.1 · 1.2 · App Store optimisation (ASO) · Privacy and Support pages', uk: 'Бета через зовнішній TestFlight · Privacy by design: жодних даних не збираємо · App Review · Релізи в App Store: 1.0 · 1.1 · 1.2 · Оптимізація в App Store (ASO) · Сторінки Privacy і Support' }),
      ] },
      { mark: 'mint', grow: 2, title: { en: 'Tools', uk: 'Інструменти' }, rows: [
        row({ en: 'Design and build', uk: 'Дизайн і розробка' }, same('Figma · FigJam · Claude Design + Code · Expo · React Native · TypeScript · EAS · GitHub')),
        row({ en: 'Ship and measure', uk: 'Реліз і вимірювання' }, same('TestFlight · App Store Connect')),
      ] },
    ]),
    {
      kind: 'end',
      name: { en: 'The full case', uk: 'Повний кейс' },
      points: [
        { en: 'From a course project to the App Store', uk: 'Від курсового проєкту до App Store' },
        { en: 'User flow and information architecture', uk: 'User flow та інформаційна архітектура' },
        { en: 'Decisions where design meets code', uk: 'Рішення на стику дизайну й коду' },
        { en: 'The stack, and why each tool earns its place', uk: 'Стек і навіщо потрібен кожен інструмент' },
        { en: 'The App Store listing', uk: 'Сторінка в App Store' },
        { en: 'After launch: App Store metrics, reviews and new releases', uk: 'Після запуску: метрики App Store, відгуки й нові релізи' },
      ],
    },
  ],
};
