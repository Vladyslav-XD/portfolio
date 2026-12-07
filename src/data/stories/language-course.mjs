// The Language Course Landing story: 8 slides, from the canvas boards language-course-01 … -08 and their -ua twins.
// Texts, hidden names and image descriptions are the boards', in both languages (design-fixes E15, E21, E22). The
// project name stays English on the Ukrainian page, in the cover's title and hidden name, as on the boards.
// A slide's `kind` picks its template (src/components/story/); `name` is its hidden name.

const same = (text) => ({ en: text, uk: text });

const INTERFACE = { en: 'The interface', uk: 'Інтерфейс' };
const SHOTS = '/assets/images/stories/language-course';

export const languageCourse = {
  id: 'language-course',
  slides: [
    {
      kind: 'language-course-cover',
      name: same('Language course landing'),
      label: { en: 'Web design · Landing page · 2025', uk: 'Вебдизайн · Лендинг · 2025' },
      image: `${SHOTS}/first-screen.jpg`,
      alt: { en: 'The landing page first screen: the logo and menu, “Unlock your potential, learn English with us”, and a student holding a British flag', uk: 'Перший екран лендингу: логотип і меню, напис «Unlock your potential, learn English with us» і студентка з британським прапорцем' },
      title: same(['Language course', 'landing']),
      lead: { en: 'A conversion-focused landing page for an online English school.', uk: 'Лендинг для онлайн-школи англійської, який веде відвідувача до заявки.' },
      // The palette under the cover (its proportions are in the style sheet).
      stripe: ['navy', 'red', 'light'],
    },
    {
      kind: 'language-course-did',
      name: { en: 'What I did', uk: 'Що я зробив' },
      label: { en: 'What I did · 2025', uk: 'Що я зробив · 2025' },
      heading: { en: 'From the brief to the application form.', uk: 'Від брифу до форми заявки.' },
      facts: [
        { label: { en: 'Role', uk: 'Роль' }, value: { en: 'Web designer', uk: 'Вебдизайнер' } },
        { label: { en: 'Tools', uk: 'Інструменти' }, value: same('Figma · Relume · Photoshop · Illustrator') },
      ],
      points: [
        { mark: 'navy', text: { en: 'Research: desk research, competitor analysis, user interviews and surveys, personas, jobs to be done, customer journey map', uk: 'Дослідження: desk research, аналіз конкурентів, інтерв’ю й опитування користувачів, персони, jobs to be done, customer journey map' } },
        { mark: 'red', text: { en: 'UI kit: logo, colours, typeface and buttons', uk: 'UI-кіт: логотип, кольори, шрифт і кнопки' } },
        { mark: 'navy', text: { en: 'Page sections: first screen, why choose the school, course packages, teachers, reviews', uk: 'Блоки сторінки: перший екран, чому обрати школу, пакети курсів, викладачі, відгуки' } },
        { mark: 'red', text: { en: 'Application form with a choice of teacher', uk: 'Форма заявки з вибором викладача' } },
        { mark: 'navy', text: { en: 'Layouts for phone and desktop', uk: 'Макети для телефона й комп’ютера' } },
      ],
    },
    {
      kind: 'language-course-research',
      name: { en: 'Research', uk: 'Дослідження' },
      label: { en: 'Research · 2025', uk: 'Дослідження · 2025' },
      heading: { en: 'What makes a visitor apply.', uk: 'Що спонукає відвідувача подати заявку.' },
      lead: { en: 'I went through other language schools’ websites and landing page best practices.', uk: 'Я переглянув сайти інших мовних шкіл і найкращі практики для лендингів.' },
      found: { en: 'What went onto the page', uk: 'Що з цього пішло на сторінку' },
      points: [
        { mark: 'navy', text: { en: 'One promise and one action on the first screen', uk: 'Одна обіцянка й одна дія на першому екрані' } },
        { mark: 'red', text: { en: 'Prices in plain sight, the recommended package highlighted', uk: 'Ціни на видноті, рекомендований пакет виділено' } },
        { mark: 'royal', text: { en: 'Real teachers and students’ reviews, so a stranger can trust the school', uk: 'Справжні викладачі й відгуки студентів, щоб незнайомець довіряв школі' } },
        { mark: 'red', text: { en: 'A short form with a choice of teacher', uk: 'Коротка форма з вибором викладача' } },
      ],
      band: { en: 'Every section leads to one place: the application form.', uk: 'Кожен розділ веде в одне місце: до форми заявки.' },
    },
    {
      kind: 'language-course-brief',
      name: { en: 'The brief', uk: 'Бриф' },
      label: { en: 'The brief', uk: 'Бриф' },
      heading: { en: 'Make learning English feel inviting.', uk: 'Щоб англійську хотілося вчити.' },
      lead: { en: 'Redesign the course landing so it catches attention and moves people to apply.', uk: 'Переробити лендинг курсів так, щоб він привертав увагу й вів людей до заявки.' },
      goals: [
        { mark: 'navy', title: { en: 'Intuitive', uk: 'Інтуїтивний' }, text: { en: 'Easy to scan and act on: no friction between interest and the form.', uk: 'Легко переглянути й діяти: ніщо не заважає дійти від інтересу до форми.' } },
        { mark: 'red', title: { en: 'Engaging', uk: 'Привабливий' }, text: { en: 'Friendly visuals, a warm palette and real faces.', uk: 'Дружні візуали, тепла палітра й справжні обличчя.' } },
        { mark: 'royal', title: { en: 'Motivating', uk: 'Мотивувальний' }, text: { en: 'Clear value, honest pricing and social proof.', uk: 'Зрозуміла цінність, чесні ціни й соціальний доказ.' } },
      ],
      band: { en: 'All for one job: get the right visitor to apply.', uk: 'Усе заради однієї задачі: привести потрібного відвідувача до заявки.' },
    },
    {
      kind: 'language-course-kit',
      name: { en: 'UI kit', uk: 'UI-кіт' },
      label: { en: 'UI kit', uk: 'UI-кіт' },
      heading: { en: 'A small, sharp system.', uk: 'Маленька й чітка система.' },
      lead: { en: 'A wordmark, a palette, button states and a rounded, friendly typeface: enough to build every screen.', uk: 'Логотип, палітра, стани кнопок і округлий дружній шрифт: цього досить, щоб зібрати кожен екран.' },
      swatches: [
        { colour: 'navy', name: { en: 'Deep navy', uk: 'Глибокий синій' }, hex: same('#122A66') },
        { colour: 'royal', name: { en: 'Royal blue', uk: 'Королівський синій' }, hex: same('#234299') },
        { colour: 'red', name: { en: 'Signal red', uk: 'Сигнальний червоний' }, hex: same('#E1251B') },
        { colour: 'light', name: { en: 'Light blue', uk: 'Світло-синій' }, hex: same('#A9BEEF') },
        { colour: 'cloud', name: { en: 'Cloud grey', uk: 'Хмарний сірий' }, hex: same('#EEF0F4') },
        { colour: 'white', name: { en: 'White', uk: 'Білий' }, hex: same('#FFFFFF') },
      ],
      note: { en: 'Navy carries structure and trust, red marks the one most important word or action, light blue and grey keep large areas calm.', uk: 'Синій тримає структуру й довіру, червоний виділяє одне найважливіше слово чи дію, світло-синій і сірий лишають великі площини спокійними.' },
      wordmark: { title: { en: 'Wordmark', uk: 'Логотип' }, text: { en: 'Navy and red: lowercase “perfect”, uppercase “ENGLISH”.', uk: 'Синій і червоний: «perfect» малими літерами, «ENGLISH» великими.' } },
    },
    {
      kind: 'language-course-shots',
      name: { en: 'The interface, top to bottom', uk: 'Інтерфейс згори донизу' },
      label: INTERFACE,
      shots: [
        { image: `${SHOTS}/hero.jpg`, alt: { en: 'Hero: Unlock your potential, learn English with us, with one Leave an application button', uk: 'Перший екран: «Unlock your potential, learn English with us» і одна кнопка «Leave an application»' }, title: { en: 'Hero.', uk: 'Перший екран.' }, text: { en: 'A promise and a single action.', uk: 'Обіцянка й одна дія.' } },
        { image: `${SHOTS}/about-us.jpg`, alt: { en: 'About us: an illustrated student next to reason cards', uk: 'Про нас: ілюстрація студента поруч із картками причин' }, title: { en: 'Why choose us.', uk: 'Чому обрати нас.' }, text: { en: 'One reason per card.', uk: 'По одній причині на картку.' } },
      ],
    },
    {
      kind: 'language-course-shots',
      name: { en: 'Packages and the form', uk: 'Пакети й форма' },
      label: INTERFACE,
      shots: [
        { image: `${SHOTS}/packages.jpg`, alt: { en: 'Highlight block: Elevate your English, with a Leave an application button', uk: 'Акцентний блок: «Elevate your English» з кнопкою «Leave an application»' }, title: { en: 'Packages.', uk: 'Пакети.' }, text: { en: '$35, $60 and $99, then a highlight.', uk: '$35, $60 і $99, а далі акцентний блок.' } },
        { image: `${SHOTS}/form.jpg`, alt: { en: 'Application form with a 10,000 lessons milestone and a choose-your-teacher option', uk: 'Форма заявки з віхою у 10 000 уроків і вибором викладача' }, title: { en: 'The form.', uk: 'Форма.' }, text: { en: 'With “choose your teacher”.', uk: 'З вибором викладача.' } },
      ],
    },
    {
      kind: 'end',
      name: { en: 'The full case', uk: 'Повний кейс' },
      points: [
        { en: 'The brief', uk: 'Бриф' },
        { en: 'The UI kit', uk: 'UI-кіт' },
        { en: 'The interface, top to bottom', uk: 'Інтерфейс згори донизу' },
        { en: 'Course packages', uk: 'Пакети курсів' },
        { en: 'Team and social proof', uk: 'Команда й соціальний доказ' },
        { en: 'Conversion: one clear next step', uk: 'Конверсія: один зрозумілий наступний крок' },
      ],
    },
  ],
};
