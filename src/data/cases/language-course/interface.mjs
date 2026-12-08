// Language Course Landing case page: sections 03 to 06 (the landing page, part by part), the call to action and the
// next project. Texts are the legacy page's, word for word, in both languages. A part is a screenshot (`image`) or
// one of the three parts the legacy page drew from the landing page's own markup (`mock`: src/data/cases/
// language-course/mocks.mjs).

// An image description the legacy page had in English only: its Ukrainian is new copy (rebuild step 4),
// approved by Vlad on 8 Dec 2026.
const added = (en, uk) => ({ en, uk });

export const sections = [
  {
    id: 'interface',
    tone: 'surface',
    kicker: { en: '03 / THE INTERFACE', uk: '03 / ІНТЕРФЕЙС' },
    title: { en: 'The interface, top to bottom.', uk: 'Інтерфейс, згори донизу.' },
    lead: { en: 'The hero leads with a promise and a single action; below it, four reasons to choose the school, each one a tidy card.', uk: 'Герой починається з обіцянки й однієї дії; нижче — чотири причини обрати школу, кожна — акуратна картка.' },
    parts: [
      { image: 'desktop-hero.webp', alt: added('Desktop interface — landing hero', 'Інтерфейс для комп’ютера: перший екран лендингу'), caption: { en: 'HERO — UNLOCK YOUR POTENTIAL', uk: 'ГЕРОЙ — РОЗКРИЙ СВІЙ ПОТЕНЦІАЛ' } },
      { image: 'about-us.webp', alt: added('About us — four reasons to choose the school', 'Про нас: чотири причини обрати школу'), caption: { en: 'ABOUT US — WHY CHOOSE US', uk: 'ПРО НАС — ЧОМУ МИ' } },
    ],
  },
  {
    id: 'packages',
    tone: 'paper',
    kicker: { en: '04 / COURSE PACKAGES', uk: '04 / ТАРИФИ' },
    title: { en: 'Three ways to learn.', uk: 'Три шляхи навчання.' },
    lead: { en: 'Econome, Standard and Individual — priced plainly at $35, $60 and $99, with the recommended plan pulled forward in solid blue.', uk: 'Econome, Standard та Individual — прозорі ціни $35, $60 і $99, з рекомендованим тарифом, виділеним суцільним синім.' },
    parts: [
      { mock: 'pricing', caption: { en: 'PRICING — THREE TIERS', uk: 'ТАРИФИ — ТРИ РІВНІ' } },
      { image: 'elevate.webp', alt: added('Elevate your English — package highlight card', 'Elevate your English: акцентна картка тарифу'), caption: { en: 'HIGHLIGHT — ELEVATE YOUR ENGLISH', uk: 'АКЦЕНТ — ELEVATE YOUR ENGLISH' } },
    ],
  },
  {
    id: 'proof',
    tone: 'surface',
    kicker: { en: '05 / TEAM & PROOF', uk: '05 / КОМАНДА І ДОВІРА' },
    title: { en: 'Learn from the best.', uk: 'Вчись у найкращих.' },
    lead: { en: 'Real teachers with real specialisms, then students in their own words — the trust layer that makes a stranger comfortable enough to apply.', uk: 'Справжні викладачі зі своїми спеціалізаціями, далі — студенти власними словами: шар довіри, що додає впевненості залишити заявку.' },
    parts: [
      { mock: 'teachers', caption: { en: 'TEACHERS — LEARN FROM THE BEST', uk: 'ВИКЛАДАЧІ — ВЧИСЬ У НАЙКРАЩИХ' } },
      { mock: 'reviews', caption: { en: 'REVIEWS — HEAR FROM OUR STUDENTS', uk: 'ВІДГУКИ — ГОЛОС СТУДЕНТІВ' } },
    ],
  },
  {
    id: 'conversion',
    tone: 'paper',
    kicker: { en: '06 / CONVERSION', uk: '06 / КОНВЕРСІЯ' },
    title: { en: 'One clear next step.', uk: 'Один зрозумілий наступний крок.' },
    lead: { en: 'Every section points to the same place: a short application form with a “choose your teacher” touch, anchored by a 10,000-lessons milestone.', uk: 'Кожна секція веде в одне місце: коротка форма заявки з вибором викладача, підкріплена віхою у 10 000 уроків.' },
    parts: [
      { image: 'form.webp', alt: added('Application form — leave an application, choose a teacher', 'Форма заявки: залишити заявку, обрати викладача'), caption: { en: 'APPLICATION — LEAVE AN APPLICATION', uk: 'ЗАЯВКА — ЗАЛИШИТИ ЗАЯВКУ' } },
    ],
  },
];

export const cta = {
  kicker: { en: 'NEED A LANDING THAT CONVERTS?', uk: 'ПОТРІБЕН ЛЕНДИНГ, ЩО КОНВЕРТУЄ?' },
  title: { en: 'Let’s build your landing.', uk: 'Зробімо твій лендинг.' },
  start: { en: 'Start a project →', uk: 'Почати проєкт →' },
};

// The next case study.
export const next = { label: { en: 'NEXT PROJECT', uk: 'НАСТУПНИЙ ПРОЄКТ' }, page: 'mocktail-finder', name: 'Mocktail Finder' };
