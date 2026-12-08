// Mocktail Finder case page: the title, the hero, section 01 (the context) and the blue band of 02 (the product goal).
// Texts, hidden names and links are the legacy page's (mocktail-finder.html), word for word, in both languages;
// tests/static/case-texts.test.mjs keeps them. J11 (Vlad): version 1.2 is named as its story names it.

const same = (text) => ({ en: text, uk: text });
// A hidden name the legacy page had in English only: its Ukrainian is new copy (rebuild step 4),
// approved by Vlad on 8 Dec 2026.
const added = (en, uk) => ({ en, uk });

export const APP_STORE = 'https://apps.apple.com/app/id6811610325';

export const meta = {
  title: { en: 'Mocktail Finder — Case Study · Vlad Filon', uk: 'Mocktail Finder · Кейс · Влад Філон' },
  description: 'Mocktail Finder: an iOS app for alcohol-free drinks, taken from a course project to the App Store. Case study by design engineer Vlad Filon.',
};

export const hero = {
  meta: { en: 'MOBILE APP · 2026', uk: 'МОБІЛЬНИЙ ЗАСТОСУНОК · 2026' },
  // J11: "Live on the App Store · 1.2", as the story's cover says it.
  status: { en: 'LIVE ON THE APP STORE · 1.2', uk: 'УЖЕ В APP STORE · 1.2' },
  title: same(['Mocktail', 'Finder']),
  lead: {
    en: 'An iOS app for finding, saving and making alcohol-free drinks. I took it from a course project to the App Store — design, code and release.',
    uk: 'iOS-застосунок, щоб знаходити, зберігати й готувати безалкогольні напої. Я провів його від курсового проєкту до App Store — дизайн, код і реліз.',
  },
  store: { en: 'Get it on the App Store ↗', uk: 'Завантажити в App Store ↗' },
  github: { text: same('GitHub ↗'), href: 'https://github.com/Vladyslav-XD/mocktail-finder' },
  privacy: { en: 'Privacy', uk: 'Приватність' },
  support: { en: 'Support', uk: 'Підтримка' },
  facts: [
    { label: { en: 'ROLE', uk: 'РОЛЬ' }, text: { en: 'Design engineer', uk: 'Дизайн-інженер' } },
    { label: { en: 'PLATFORM', uk: 'ПЛАТФОРМА' }, text: same('iOS · App Store') },
    { label: { en: 'STACK', uk: 'СТЕК' }, text: same('Expo · React Native · TypeScript') },
    { label: { en: 'YEAR', uk: 'РІК' }, text: same('2026') },
  ],
  // The app's launch screen, drawn: its glass, five bubbles, its name and the loading bar.
  launch: {
    name: added('Mocktail Finder launch screen', 'Заставка застосунку Mocktail Finder'),
    glyph: 'mf11-glyph.png',
    word: 'Mocktail Finder',
  },
};

export const context = {
  kicker: { en: '01 / CONTEXT', uk: '01 / КОНТЕКСТ' },
  title: { en: ['Drinking culture changed.', 'The tools didn’t follow.'], uk: ['Культура пиття змінилась.', 'Інструменти — ні.'] },
  lead: {
    en: 'A growing “sober-curious” audience wants the ritual of a cocktail without the alcohol, but recipes still live in scattered blog posts, screenshots and bar menus. There was no calm, dedicated place for the alcohol-free drink.',
    uk: 'Дедалі більше людей «sober-curious» хочуть ритуалу коктейлю без алкоголю, але рецепти досі розкидані по блогах, скриншотах і барних меню. Не було спокійного, окремого місця для безалкогольного напою.',
  },
  signals: [
    {
      label: { en: 'SIGNAL 01', uk: 'СИГНАЛ 01' },
      title: { en: 'A ritual, not a compromise', uk: 'Ритуал, а не компроміс' },
      text: { en: 'People skipping alcohol still want a drink that feels considered: flavour, presentation and a name worth ordering.', uk: 'Ті, хто не п’є алкоголь, усе одно хочуть продуманого напою: смак, подачу й назву, яку хочеться замовити.' },
    },
    {
      label: { en: 'SIGNAL 02', uk: 'СИГНАЛ 02' },
      title: { en: 'Recipes live nowhere', uk: 'Рецепти ніде не живуть' },
      text: { en: 'Mocktail recipes are buried in long articles and saved photos. Nothing lets you browse, filter and keep them in one place.', uk: 'Рецепти губляться в довгих статтях і збережених фото. Ніщо не дає гортати, фільтрувати й тримати їх в одному місці.' },
    },
    {
      label: { en: 'SIGNAL 03', uk: 'СИГНАЛ 03' },
      title: { en: 'Generic apps miss the craft', uk: 'Загальні застосунки не про майстерність' },
      text: { en: 'Recipe apps treat drinks as an afterthought: no ingredient filters, no “surprise me”, no space to add your own.', uk: 'Рецептні застосунки ставляться до напоїв як до другорядного: без фільтрів за інгредієнтами, без «здивуй мене», без місця для власних.' },
    },
  ],
};

export const goal = {
  kicker: { en: '02 / PRODUCT GOAL', uk: '02 / ЦІЛЬ ПРОДУКТУ' },
  title: { en: 'Find, save and create a great alcohol-free drink in under a minute.', uk: 'Знайти, зберегти й створити чудовий безалкогольний напій менш ніж за хвилину.' },
  lead: {
    en: 'One clear job, done simply: one friendly place to find drinks by character or ingredient, keep the ones you love, and add your own.',
    uk: 'Одне чітке завдання, зроблене просто: одне дружнє місце, щоб знаходити напої за характером чи інгредієнтом, зберігати улюблені й додавати власні.',
  },
};
