// Pace Tape case page: the title, the hero and the opening of the case study. Texts, hidden names and links are the
// legacy page's (pace-tape.html), word for word, in both languages; tests/legacy/case-texts.test.mjs keeps them.

const same = (text) => ({ en: text, uk: text });
// An image description or hidden name the legacy page had in English only: its Ukrainian is new copy (rebuild step 4),
// listed for Vlad's OK.
const draft = (en, uk) => ({ en, uk, draft: true });

export const APP_STORE = 'https://apps.apple.com/app/id6815571424';

export const meta = {
  title: { en: 'Pace Tape · Vlad Filon', uk: 'Pace Tape · Влад Філон' },
  description: 'Pace Tape: a pace, speed and finish-time calculator for swim, bike, run and triathlon, with a triathlon total. iOS app designed, built and released on the App Store by design engineer Vlad Filon.',
};

export const hero = {
  status: { en: 'LIVE ON THE APP STORE', uk: 'УЖЕ В APP STORE' },
  version: { en: 'Version 1.2.1 · November 2026', uk: 'Версія 1.2.1 · листопад 2026' },
  icon: { src: '/assets/images/pace-tape/icon.webp', alt: draft('Pace Tape app icon', 'Іконка застосунку Pace Tape') },
  name: 'Pace Tape',
  tagline: { en: 'Calculate first, suffer later.', uk: 'Спершу порахуй — страждатимеш потім.' },
  lead: {
    en: 'Pace, speed and finish time for swim, bike, run and triathlon. Change a number — the answer is already there.',
    uk: 'Темп, швидкість і фінішний час для плавання, вело, бігу й тріатлону. Зміни число — відповідь уже готова.',
  },
  // The four promises; `mark` is the colour of the square before the word.
  promises: [
    { mark: 'red', word: { en: 'SIMPLE', uk: 'ПРОСТО' }, text: { en: 'One screen per sport, three numbers.', uk: 'Один екран на вид спорту, три числа.' } },
    { mark: 'blue', word: { en: 'CLEAR', uk: 'ЗРОЗУМІЛО' }, text: { en: 'The result is always the coloured card.', uk: 'Результат — завжди кольорова картка.' } },
    { mark: 'yellow', word: { en: 'FAST', uk: 'ШВИДКО' }, text: { en: 'Updates as you type or drag, even offline.', uk: 'Оновлюється, поки вводиш чи тягнеш, навіть офлайн.' } },
    { mark: 'ink', word: { en: 'HONEST', uk: 'ЧЕСНО' }, text: { en: 'Free, no ads, no account. Your numbers stay on your phone.', uk: 'Безкоштовно, без реклами й акаунта. Твої числа лишаються на телефоні.' } },
  ],
  store: { en: 'Get it on the App Store ↗', uk: 'Завантажити в App Store ↗' },
  support: { en: 'Support', uk: 'Підтримка' },
  privacy: { en: 'Privacy', uk: 'Приватність' },
  facts: { en: 'Free · iPhone, iOS 15 or later · English, Українська, Deutsch, Français', uk: 'Безкоштовно · iPhone, iOS 15 або новіша · English, Українська, Deutsch, Français' },
  more: { en: 'HOW IT WAS MADE', uk: 'ЯК ЦЕ ЗРОБЛЕНО' },
  explore: { en: 'Explore the design case study', uk: 'Відкрити дизайн-кейс' },
  // The three App Store screenshots of version 1.2.1, each in the page's language: pool, triathlon, treadmill. On
  // phones they scroll sideways, so the strip takes the keyboard's focus and has a name.
  shotsName: draft('App Store screenshots', 'Скриншоти з App Store'),
  shots: [
    { n: 4, alt: draft('Pace Tape pool screen: the times for 25 and 50 m under the swim pace', 'Екран басейну Pace Tape: час для 25 і 50 м під темпом плавання') },
    { n: 1, alt: draft('Pace Tape triathlon screen: enter your goal time, get your pace', 'Екран тріатлону Pace Tape: введи цільовий час, отримай темп') },
    { n: 3, alt: draft('Pace Tape treadmill screen: belt speed and incline compared to the road', 'Екран бігової доріжки Pace Tape: швидкість стрічки й нахил порівняно з дорогою') },
  ],
};

export const overview = {
  kicker: { en: 'THE DESIGN CASE STUDY', uk: 'ДИЗАЙН-КЕЙС' },
  tag: same('iOS · FLUTTER · 2026'),
  title: { en: 'From the first sketch to the App Store in four weeks.', uk: 'Від першого скетчу до App Store за чотири тижні.' },
  lead: { en: 'Research, design decisions, a TestFlight round and the release — how Pace Tape was made.', uk: 'Дослідження, дизайн-рішення, раунд TestFlight і реліз — як створювався Pace Tape.' },
  facts: [
    { label: { en: 'ROLE', uk: 'РОЛЬ' }, text: { en: 'Design engineer — product, UX/UI, design system, build with AI agents, App Store release', uk: 'Design engineer — продукт, UX/UI, дизайн-система, розробка з AI-агентами, реліз в App Store' } },
    { label: { en: 'PLATFORM', uk: 'ПЛАТФОРМА' }, text: same('iOS (iPhone) · Flutter · EN · UK · DE · FR') },
    {
      label: { en: 'TOOLS', uk: 'ІНСТРУМЕНТИ' },
      text: same('Illustrator · Figma · Claude Design · Claude Code · Widgetbook · App Store Connect'),
      note: { en: 'Figma: design system synced from code (tokens, components), decision boards with options, final screens before code.', uk: 'Figma: дизайн-система, синхронізована з кодом (токени, компоненти), дошки рішень із варіантами, фінальні екрани до коду.' },
    },
    { label: { en: 'WHO WROTE THE CODE', uk: 'ХТО ПИСАВ КОД' }, text: { en: 'Claude Code, under my direction. Product, design and decisions — mine.', uk: 'Claude Code під моїм керівництвом. Продукт, дизайн і рішення — мої.' } },
  ],
  catalog: { en: 'Component catalog (Widgetbook) ↗', uk: 'Каталог компонентів (Widgetbook) ↗' },
  catalogHref: '/pace-tape/widgetbook/',
};
