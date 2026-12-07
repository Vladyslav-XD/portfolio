// The Pace Tape story: 13 slides, from the canvas boards "Story · 01 · Pace Tape" (Main, pace-tape-02 … -15 and
// their -ua twins). Texts, hidden names and image descriptions are the boards', in both languages.
// A slide's `kind` picks its template (src/components/story/); `name` is its hidden name.

const INSIDE = { en: 'Inside the app', uk: 'Усередині застосунку' };
const MADE = { en: 'How it was made', uk: 'Як це зроблено' };

/** A screenshot slide: picture N of public/assets/images/stories/pace-tape/. */
const screen = (n, alt, extra = {}) => ({ kind: 'screen', name: INSIDE, label: INSIDE, image: `/assets/images/stories/pace-tape/screen-${n}.jpg`, alt, ...extra });

const same = (text) => ({ en: text, uk: text });

export const paceTape = {
  id: 'pace-tape',
  // The three tape colours under every screenshot, as on the boards.
  stripe: ['swim', 'bike', 'run'],
  slides: [
    {
      kind: 'pace-tape-cover',
      name: same('Pace Tape'),
      status: { en: 'Live on the App Store · 1.2.1', uk: 'Уже в App Store · 1.2.1' },
      title: same('Pace Tape'),
      tagline: { en: 'Calculate first, suffer later.', uk: 'Спершу порахуй — страждатимеш потім.' },
      tapesName: { en: 'Three tapes from the app icon: swim, bike and run', uk: 'Три стрічки з іконки застосунку: плавання, вело й біг' },
      tapes: [
        { colour: 'swim', word: { en: 'SWIM', uk: 'ПЛАВАННЯ' } },
        { colour: 'bike', word: { en: 'BIKE', uk: 'ВЕЛО' } },
        { colour: 'run', word: { en: 'RUN', uk: 'БІГ' } },
      ],
      meta: same('iOS · Flutter · 2026'),
      fact: { en: '4 weeks from the first sketch to the App Store', uk: '4 тижні від першого скетчу до App Store' },
    },
    {
      kind: 'did',
      name: { en: 'What I did', uk: 'Що я зробив' },
      label: { en: 'What I did · 2026', uk: 'Що я зробив · 2026' },
      heading: { en: 'One person, from research to release.', uk: 'Одна людина: від дослідження до релізу.' },
      facts: [
        { label: { en: 'Role', uk: 'Роль' }, value: same('Design engineer') },
        { label: { en: 'Platform', uk: 'Платформа' }, value: same('iOS (iPhone) · Flutter') },
        { label: { en: 'Tools', uk: 'Інструменти' }, value: same('Illustrator · Figma · FigJam · Claude Design · Claude Code · Xcode · Widgetbook · GitHub · TestFlight · App Store Connect · PostHog') },
      ],
      points: [
        { mark: 'swim', title: { en: 'Research', uk: 'Дослідження' }, text: { en: 'Interviews, surveys, App Store review mining', uk: 'Інтерв’ю, опитування, аналіз відгуків в App Store' } },
        { mark: 'run', title: { en: 'Product and business model', uk: 'Продукт і бізнес-модель' }, text: { en: 'Business model, unit economics, North Star', uk: 'Бізнес-модель, юніт-економіка, North Star' } },
        { mark: 'swim', title: { en: 'UX/UI and design system', uk: 'UX/UI і дизайн-система' }, text: { en: 'Tokens, components, VoiceOver, Dynamic Type', uk: 'Токени, компоненти, VoiceOver, Dynamic Type' } },
        { mark: 'run', title: { en: 'Build with AI agents', uk: 'Розробка з AI-агентами' }, text: { en: 'Spec-driven; a human review of every change', uk: 'Розробка за специфікацією; кожну зміну перевіряє людина' } },
        { mark: 'swim', title: { en: 'Test and release', uk: 'Тестування й реліз' }, text: { en: 'TestFlight beta, App Store release', uk: 'Бета в TestFlight, реліз в App Store' } },
        { mark: 'run', title: { en: 'Product analytics after launch', uk: 'Продуктова аналітика після запуску' }, text: { en: 'PostHog, only with consent; reviews and support email', uk: 'PostHog, лише за згодою; відгуки й листи в підтримку' } },
      ],
    },
    {
      kind: 'pace-tape-does',
      name: { en: 'What it does', uk: 'Що він робить' },
      // As the boards show it: the English board dropped the number, the Ukrainian one still has it (open question).
      label: { en: 'What it does', uk: '01 · Що він робить' },
      heading: { en: 'Pace, speed and finish time for swim, bike, run and triathlon.', uk: 'Темп, швидкість і фінішний час для плавання, вело, бігу й тріатлону.' },
      lead: { en: 'Set two numbers, the app gives the third. Drag a number, tap ‹ › or type it.', uk: 'Задай два числа, третє застосунок порахує сам. Тягни число, тицяй ‹ › або введи його.' },
      rows: [
        { colour: 'swim', label: { en: 'SWIM', uk: 'ПЛАВАННЯ' }, text: { en: 'Pace per 100 m, and your pace as time per 25 m and 50 m length.', uk: 'Темп на 100 м, а також твій темп як час на довжину 25 і 50 м.' } },
        { colour: 'bike', label: { en: 'BIKE', uk: 'ВЕЛО' }, text: { en: 'Speed in km/h over any distance.', uk: 'Швидкість у км/год на будь-якій дистанції.' } },
        { colour: 'run', label: { en: 'RUN', uk: 'БІГ' }, text: { en: 'Pace per km, presets from 5K to marathon. Treadmill speed and incline turned into road pace.', uk: 'Темп на км, готові дистанції від 5 км до марафону. Швидкість і нахил доріжки перетворюються на темп на вулиці.' } },
        { colour: 'total', label: same('Σ'), text: { en: 'Swim, T1, bike, T2 and run add up to one finish time. Sprint, Olympic, Half and Full. Or start from the finish time.', uk: 'Плавання, T1, вело, T2 і біг складаються в один фінішний час. Спринт, олімпійська, половинка й повна. Або почни з фінішного часу.' } },
      ],
      band: { en: 'Works offline · Light and dark · English · Українська · Deutsch · Français · No ads, no sign-up', uk: 'Працює офлайн · Світла й темна тема · English · Українська · Deutsch · Français · Без реклами й реєстрації' },
    },
    screen(1, { en: 'Pace Tape: Enter your goal time. Get your pace. Triathlon screen with the finish time', uk: 'Pace Tape: введи цільовий час і отримай темп. Екран тріатлону з фінішним часом' }),
    screen(2, { en: 'Pace Tape: Quick entry. Drag or type. Bike screen, 32 km/h over a half distance', uk: 'Pace Tape: швидке введення, тягни або вводь. Екран вело, 32 км/год на половинці' }),
    screen(3, { en: 'Pace Tape: Treadmill incline? Compare to the road. Treadmill screen', uk: 'Pace Tape: нахил доріжки? Порівняй із дорогою. Екран бігової доріжки' }),
    screen(4, { en: 'Pace Tape: 25 or 50? Wall to wall. Pool screen', uk: 'Pace Tape: 25 чи 50? Від стінки до стінки. Екран басейну' }),
    screen(5, { en: 'Pace Tape: 5 a.m. alarm? Lights out. Triathlon screen in the dark theme', uk: 'Pace Tape: будильник о 5:00? Світло вимкнено. Екран тріатлону в темній темі' }),
    screen(6, { en: 'Pace Tape: No ads. No sign-up. Run screen with the ticker', uk: 'Pace Tape: без реклами й реєстрації. Екран бігу з біжучим рядком' }, {
      link: { text: { en: 'The full app is on the App Store', uk: 'Повний застосунок в App Store' }, href: 'https://apps.apple.com/app/id6815571424' },
    }),
    {
      kind: 'made',
      compact: true,
      name: { en: 'Discover and define.', uk: 'Дослідження й визначення.' },
      label: MADE,
      heading: { en: 'Discover and define.', uk: 'Дослідження й визначення.' },
      groups: [
        {
          mark: 'swim',
          title: { en: 'Discover', uk: 'Дослідження' },
          rows: [
            { label: { en: 'Problem and vision', uk: 'Проблема й бачення' }, value: { en: 'Problem framing · Vision statement · Positioning statement · Requirements and constraints', uk: 'Problem framing · Vision statement · Positioning statement · Вимоги й обмеження' } },
            { label: { en: 'People', uk: 'Люди' }, value: { en: 'User interviews (custdev) · Screening and interview script · Surveys · Diary studies · Contextual observation', uk: 'User interviews (custdev) · Скринінг і сценарій · Опитування · Diary studies · Contextual observation' } },
            { label: { en: 'Synthesis and journey', uk: 'Синтез' }, value: { en: 'Jobs to be done · Empathy map · AI-assisted research synthesis · Proto-personas → personas · Customer journey map · Assumption mapping', uk: 'Jobs to be done · Empathy map · Синтез досліджень з AI · Proto-personas → personas · CJM · Assumption mapping' } },
            { label: { en: 'Market', uk: 'Ринок' }, value: { en: 'Desk research · Competitor and market analysis · Competitive testing · Review mining: App Store · SWOT · Market sizing: TAM · SAM · SOM', uk: 'Desk research · Аналіз конкурентів і ринку · Competitive testing · Review mining: App Store · SWOT · TAM · SAM · SOM' } },
          ],
        },
        {
          mark: 'bike',
          title: { en: 'Define', uk: 'Визначення' },
          rows: [
            { label: { en: 'Product', uk: 'Товар' }, value: { en: 'Problem statement · Value Proposition Canvas · Hypotheses · Critical event: first value', uk: 'Problem statement · Value Proposition Canvas · Гіпотези · Critical event: перша цінність' } },
            { label: { en: 'Structure', uk: 'Структура' }, value: { en: 'Information architecture · Task analysis · User flows · task flows · Screen map', uk: 'Інформаційна архітектура · Task analysis · User flows · task flows · Screen map' } },
            { label: { en: 'Scope and priorities', uk: 'Пріоритети' }, value: { en: 'Backlog: epics → user stories · Prioritisation: RICE · ICE · Impact / effort matrix · MVP scope', uk: 'Беклог: epics → user stories · RICE · ICE · Impact / effort · MVP' } },
            { label: { en: 'Business', uk: 'Бізнес' }, value: { en: 'Business Model Canvas · Lean Canvas · Unit economics: LTV · CAC · Scenarios: pessimistic · base · optimistic · Success metrics: North Star · AARRR', uk: 'Business Model Canvas · Lean Canvas · Юніт-економіка: LTV · CAC · Сценарії · North Star · AARRR' } },
          ],
        },
      ],
    },
    {
      kind: 'made',
      name: { en: 'Design and build.', uk: 'Дизайн і розробка.' },
      label: MADE,
      heading: { en: 'Design and build.', uk: 'Дизайн і розробка.' },
      groups: [
        {
          mark: 'run',
          grow: 4,
          title: { en: 'Design', uk: 'Дизайн' },
          rows: [
            { label: { en: 'Direction', uk: 'Напрям' }, value: { en: 'Moodboard · Sketches · Design options → one direction · Logo', uk: 'Мудборд · Скетчі · Варіанти дизайну → один напрям · Логотип' } },
            { label: { en: 'Interface', uk: 'Інтерфейс' }, value: { en: 'Wireframes · High-fidelity UI · Design system and tokens · Interactive prototypes · Motion and micro-interactions · Empty and error states', uk: 'Вайрфрейми · Детальний UI · Дизайн-система й токени · Інтерактивні прототипи · Анімація й мікровзаємодії · Порожні стани й помилки' } },
            { label: { en: 'Words and access', uk: 'Тексти й доступність' }, value: { en: 'UX writing · Localisation: English · Українська · Deutsch · Français · Accessibility: WCAG · VoiceOver · Dynamic Type · Reduce Motion', uk: 'UX-тексти · Локалізація: English · Українська · Deutsch · Français · Доступність: WCAG · VoiceOver · Dynamic Type · Reduce Motion' } },
            { label: { en: 'Quality', uk: 'Якість' }, value: { en: 'Design review and critique · Handoff specs', uk: 'Дизайн-рев’ю і критика · Специфікації для розробки' } },
          ],
        },
        {
          mark: 'swim',
          grow: 2,
          title: { en: 'Build with AI agents', uk: 'Розробка з AI-агентами' },
          rows: [
            { label: { en: 'Process', uk: 'Процес' }, value: { en: 'Spec-driven build · Prototype → code with agents · Human review of every change · Small commits in Git', uk: 'Розробка за специфікацією · Прототип → код з агентами · Людська перевірка кожної зміни · Невеликі коміти в Git' } },
            { label: { en: 'Quality', uk: 'Якість' }, value: { en: 'Automated tests · Component catalogue (Widgetbook) · Visual checks against Figma', uk: 'Автотести · Каталог компонентів (Widgetbook) · Візуальна звірка з Figma' } },
          ],
        },
      ],
    },
    {
      kind: 'made',
      name: { en: 'Validate and ship.', uk: 'Перевірка й реліз.' },
      label: MADE,
      heading: { en: 'Validate and ship.', uk: 'Перевірка й реліз.' },
      groups: [
        {
          mark: 'bike',
          grow: 3,
          title: { en: 'Validate and ship', uk: 'Перевірка й реліз' },
          rows: [
            { label: { en: 'Design checks', uk: 'Перевірки дизайну' }, value: { en: 'Heuristic evaluation · Accessibility audit · Card sorting · Tree testing · First-click test · 5-second test · Pluralistic walkthrough', uk: 'Евристична оцінка · Аудит доступності · Card sorting · Tree testing · First-click test · 5-second test · Pluralistic walkthrough' } },
            { label: { en: 'With people', uk: 'З людьми' }, value: { en: 'Prototype feedback and testing · Usability testing on a real device (TestFlight) · Benchmark testing: success, time, errors · Testing onboarding and help · SUS questionnaire', uk: 'Відгуки й тестування прототипу · Usability testing на справжньому пристрої (TestFlight) · Benchmark testing: успішність, час, помилки · Тестування онбордингу й довідки · Опитувальник SUS' } },
            { label: { en: 'Release', uk: 'Реліз' }, value: { en: 'Beta via external TestFlight · Privacy by design · analytics only with consent · App Store release · App Store optimisation (ASO)', uk: 'Бета через зовнішній TestFlight · Privacy by design · аналітика лише за згодою · Реліз в App Store · Оптимізація в App Store (ASO)' } },
          ],
        },
        {
          mark: 'run',
          grow: 2,
          title: { en: 'Tools', uk: 'Інструменти' },
          rows: [
            { label: { en: 'Design and build', uk: 'Дизайн і розробка' }, value: same('Illustrator ·\u00a0Figma · FigJam · Claude Design + Code · Xcode · Widgetbook · GitHub') },
            { label: { en: 'Ship and measure', uk: 'Реліз і вимірювання' }, value: same('TestFlight · App Store Connect · PostHog') },
          ],
        },
      ],
    },
    {
      kind: 'end',
      name: { en: 'Full case', uk: 'Повний кейс' },
      points: [
        { en: 'Research: competing apps and user interviews', uk: 'Дослідження: застосунки-конкуренти та інтерв’ю з людьми' },
        same('User stories'),
        { en: 'Design decisions, and the options I turned down', uk: 'Дизайн-рішення і варіанти, від яких я відмовився' },
        { en: 'The TestFlight round', uk: 'TestFlight-раунд' },
        { en: 'One design system in Figma and in code', uk: 'Одна дизайн-система у Figma і в коді' },
        { en: 'How I directed Claude Code to build it', uk: 'Як я керував Claude Code під час розробки' },
        { en: 'After launch: analytics, feedback and the 1.2.1 update', uk: 'Після запуску: аналітика, відгуки й оновлення 1.2.1' },
      ],
      // The section of the case page "Read the full case" opens at.
      caseHash: '#case-study',
    },
  ],
};
