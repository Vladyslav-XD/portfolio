// Language Course Landing case page: the title, the hero, 01 The brief and 02 UI kit. Texts are the legacy page's
// (language-course.html), word for word, in both languages; tests/static/case-texts.test.mjs keeps them.

const same = (text) => ({ en: text, uk: text });
// An image description the legacy page had in English only: its Ukrainian is new copy (rebuild step 4),
// approved by Vlad on 8 Dec 2026.
const added = (en, uk) => ({ en, uk });

export const meta = {
  title: { en: 'Language Course Landing — Case Study · Vlad Filon', uk: 'Language Course Landing · Кейс · Влад Філон' },
};

export const hero = {
  kicker: { en: 'WEB DESIGN · LANDING PAGE', uk: 'ВЕБ-ДИЗАЙН · ЛЕНДИНГ' },
  year: '2025',
  // The product's name, in two lines; the second in red.
  title: ['perfect', 'English'],
  lead: {
    en: 'A conversion-focused landing page for an online English school — a clean UI kit, three course tiers, teacher profiles and an application form, tuned to turn visitors into students.',
    uk: 'Лендинг для онлайн-школи англійської, орієнтований на конверсію — чистий UI-кіт, три тарифи, профілі викладачів і форма заявки, щоб перетворювати відвідувачів на учнів.',
  },
  facts: [
    { label: { en: 'ROLE', uk: 'РОЛЬ' }, text: { en: 'Web Designer', uk: 'Веб-дизайнер' } },
    { label: { en: 'DELIVERABLE', uk: 'ДЕЛІВЕРАБЛ' }, text: { en: 'Responsive landing · UI kit', uk: 'Адаптивний лендинг · UI-кіт' } },
    { label: { en: 'TOOLS', uk: 'ІНСТРУМЕНТИ' }, text: same('Figma · Relume · Photoshop') },
  ],
  cover: { file: 'cover.png', alt: added('Landing page design for language courses', 'Дизайн лендингу для мовних курсів') },
};

export const brief = {
  kicker: { en: '01 / THE BRIEF', uk: '01 / ЗАВДАННЯ' },
  title: { en: 'Make learning English feel inviting.', uk: 'Зробити вивчення англійської привабливим.' },
  lead: {
    en: 'The task was to redesign the landing page for English courses — intuitive, engaging and visually appealing, so it not only captures attention but motivates people to apply. Every element, from colour to typography, was chosen to boost readability and motivation.',
    uk: 'Завдання — переробити лендинг курсів англійської: інтуїтивний, залучальний і візуально привабливий, щоб не лише привертати увагу, а й мотивувати залишити заявку. Кожен елемент — від кольору до типографіки — обрано заради читабельності й мотивації.',
  },
  aims: [
    { title: { en: 'Intuitive', uk: 'Інтуїтивний' }, text: { en: 'An interface that’s easy to scan and act on — no friction between interest and the application form.', uk: 'Інтерфейс, який легко сканувати й діяти — без тертя між інтересом і формою заявки.' } },
    { title: { en: 'Engaging', uk: 'Залучальний' }, text: { en: 'Friendly visuals, a warm palette and real faces that make an online school feel human.', uk: 'Дружні візуали, тепла палітра й реальні обличчя, що олюднюють онлайн-школу.' } },
    { title: { en: 'Motivating', uk: 'Мотивувальний' }, text: { en: 'Clear value, honest pricing and social proof that nudge the visitor toward “Leave an application”.', uk: 'Зрозуміла цінність, чесні ціни й соціальний доказ, що підштовхують до «Залишити заявку».' } },
  ],
  band: { en: 'Three goals, one job — get the right visitor to apply.', uk: 'Три цілі, одна задача — підвести потрібного відвідувача до заявки.' },
};

export const kit = {
  kicker: { en: '02 / UI KIT', uk: '02 / UI-КІТ' },
  title: { en: 'A small, sharp system.', uk: 'Невелика, чітка система.' },
  lead: {
    en: 'One wordmark, six colours, two button states and a rounded, friendly typeface — enough to build every screen consistently.',
    uk: 'Один логотип, шість кольорів, два стани кнопок і округлий дружній шрифт — достатньо, щоб збирати всі екрани послідовно.',
  },
  logotype: { en: 'LOGOTYPE', uk: 'ЛОГОТИП' },
  // The wordmark: "perfect" in navy, "ENGLISH" in red.
  wordmark: ['perfect', 'ENGLISH'],
  wordmarkNote: { en: 'Navy + red, lowercase “perfect”, uppercase “ENGLISH”.', uk: 'Темно-синій + червоний, мала «perfect», велика «ENGLISH».' },
  buttons: { en: 'BUTTONS', uk: 'КНОПКИ' },
  // The button of the landing page, in English on both pages: it is the product's own text.
  button: 'Leave an application',
  fullWidth: { en: 'full-width · mobile', uk: 'на всю ширину · мобайл' },
  colours: { en: 'COLOURS', uk: 'КОЛЬОРИ' },
  copyHint: { en: '↳ CLICK TO COPY HEX', uk: '↳ КЛІКНИ, ЩОБ СКОПІЮВАТИ' },
  // What a colour's code says for a moment after a click has copied it.
  copied: { en: 'COPIED ✓', uk: 'СКОПІЙОВАНО ✓' },
  // `colour`: the swatch's class; `light`: a light swatch, with navy text and a hairline around it.
  swatches: [
    { colour: 'navy', name: { en: 'Deep navy', uk: 'Глибокий синій' }, hex: '#122A66' },
    { colour: 'royal', name: { en: 'Royal blue', uk: 'Королівський синій' }, hex: '#234299' },
    { colour: 'red', name: { en: 'Signal red', uk: 'Сигнальний червоний' }, hex: '#E1251B' },
    { colour: 'light', name: { en: 'Light blue', uk: 'Світло-синій' }, hex: '#A9BEEF' },
    { colour: 'cloud', name: { en: 'Cloud grey', uk: 'Хмарний сірий' }, hex: '#EEF0F4' },
    { colour: 'white', name: { en: 'White', uk: 'Білий' }, hex: '#FFFFFF' },
  ],
  note: {
    en: 'Navy carries structure and trust, red marks the single most important word or action, light blue and grey keep large areas calm.',
    uk: 'Синій тримає структуру й довіру, червоний виділяє одне найважливіше слово чи дію, світло-синій і сірий лишають великі площини спокійними.',
  },
};
