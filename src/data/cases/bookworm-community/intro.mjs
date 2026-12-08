// Bookworm Community case page: the title, the hero, 00 (the product overview) and 01 (the problem and the goals).
// Texts are the legacy page's (bookworm-community.html), word for word, in both languages; tests/static/case-texts.test.mjs
// keeps them. The legacy page has no meta description: casePage takes the work row's (decision 4).

const same = (text) => ({ en: text, uk: text });
// An image description the legacy page had in English only: its Ukrainian is new copy (rebuild step 4),
// approved by Vlad on 8 Dec 2026.
const added = (en, uk) => ({ en, uk });

// New Ukrainian for a label the legacy page had in English on both pages (Vlad's answer of 8 Dec 2026): a draft until he
// has proofread it, then added().
export const draft = (en, uk) => ({ en, uk });

export const meta = {
  title: { en: 'Bookworm Community — Case Study · Vlad Filon', uk: 'Bookworm Community · Кейс · Влад Філон' },
};

export const hero = {
  meta: { en: 'KIDS BOOK COMMUNITY · UX / UI · 2024', uk: 'ДИТЯЧА КНИЖКОВА СПІЛЬНОТА · UX / UI · 2024' },
  title: same(['Bookworm', 'Community']),
  lead: {
    en: 'A safe, playful book community for kids aged 7–12 — where young readers discover books, recommend and discuss the ones they love, and build their own shelf, with parents close by.',
    uk: 'Безпечна, ігрова книжкова спільнота для дітей 7–12 років — де юні читачі відкривають книжки, радять і обговорюють улюблене та збирають власну полицю, поряд із батьками.',
  },
  facts: [
    { label: { en: 'ROLE', uk: 'РОЛЬ' }, text: { en: 'UX / UI · Research', uk: 'UX / UI · Дослідження' } },
    { label: { en: 'PLATFORM', uk: 'ПРИСТРІЙ ДИТИНИ' }, text: { en: 'Web · Responsive', uk: 'Веб · Адаптив' } },
    { label: { en: 'TIMELINE', uk: 'ТЕРМІН' }, text: { en: '6 weeks', uk: '6 тижнів' } },
  ],
  // The homepage in a browser window that leans towards the mouse.
  url: 'bookwormcommunity.com',
  image: { file: 'bw-hero.webp', alt: added('Bookworm Community homepage', 'Головна сторінка Bookworm Community') },
};

export const overview = {
  kicker: draft('00 / PRODUCT OVERVIEW', '00 / ОГЛЯД ПРОДУКТУ'),
  title: { en: 'A joyful place where kids fall in love with reading.', uk: 'Радісне місце, де діти закохуються в читання.' },
  text: {
    en: 'Bookworm Community is a book-discovery community built for children aged 7–12. It’s where kids recommend, rate and discuss books they’ve read — with age-tuned picks, a colourful shelf of their own and a safe space to share reviews with friends, all under gentle parental oversight. (The reading itself happens off-screen — here they find, log and talk about books.)',
    uk: 'Bookworm Community — книжкова спільнота для дітей 7–12 років. Тут діти радять, оцінюють і обговорюють прочитані книжки: добірки за віком, барвиста власна поличка та безпечний простір для відгуків із друзями — усе під делікатним батьківським наглядом. (Саме читання відбувається поза екраном — тут книжки знаходять, додають і обговорюють.)',
  },
  more: {
    en: 'This case study outlines the UX/UI process behind it — from research with children and parents to a prioritised, safety-first product.',
    uk: 'Цей кейс описує UX/UI-процес — від дослідження з дітьми й батьками до пріоритезованого продукту, де безпека на першому місці.',
  },
  tools: ['Figma', 'Illustrator', 'Photoshop', 'Google Forms', 'SimilarWeb'],
};

export const problem = {
  kicker: draft('01 / THE PROBLEM', '01 / ПРОБЛЕМА'),
  title: { en: 'Reading apps aren’t built for young readers.', uk: 'Застосунки для читання не створені для юних читачів.' },
  text: {
    en: 'Most reading platforms are designed for adults — dense catalogues, e-commerce flows and grown-up reviews. Children find them confusing and unsafe, while parents worry about privacy, screen time and who their kids talk to. Young readers need a space that feels like play, keeps them safe, and gently builds the habit of reading.',
    uk: 'Більшість платформ для читання створені для дорослих — переобтяжені каталоги, е-комерція та «дорослі» відгуки. Дітям у них незрозуміло й небезпечно, а батьки переживають за приватність, екранний час і те, з ким спілкується дитина. Юним читачам потрібен простір, що відчувається як гра, береже їх і м’яко формує звичку читати.',
  },
  goalsLabel: draft('01 / GOALS', '01 / ЦІЛІ'),
  goals: [
    { en: 'Make discovery feel like play, tuned to a child’s age and interests.', uk: 'Зробити пошук грою, підлаштованою під вік та інтереси дитини.' },
    { en: 'Design a friendly, colourful interface a 7-year-old can navigate alone.', uk: 'Створити дружній барвистий інтерфейс, у якому впорається й семирічна дитина.' },
    { en: 'Keep kids safe with moderation, privacy by default and parental controls.', uk: 'Берегти дітей: модерація, приватність за замовчуванням і батьківський контроль.' },
    { en: 'Spark a love of reading through recommendations, badges and friendly goals.', uk: 'Розпалювати любов до читання через поради, бейджі та дружні цілі.' },
  ],
};
