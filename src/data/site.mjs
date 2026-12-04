// Texts and facts shared by every page. All copy is { en, uk }.

export const site = {
  origin: 'https://www.vladfilon.com',
  ogImage: '/assets/meta/og-image.png',
  icon: '/assets/meta/favicon.png',
  musicTrack: '/assets/audio/vf-theme.mp3',
  // Vercel Web Analytics, served by Vercel from the site's own origin.
  analyticsScript: '/_vercel/insights/script.js',
  // Microsoft Clarity: the tag of the site's project, loaded from Clarity's own host at run time.
  // The project is the one of the legacy pages (CLARITY_ID in assets/js/vf-analytics.js).
  clarityTag: 'https://www.clarity.ms/tag/y1t5p0bp2z',
  // Google Analytics 4: gtag.js for the site's measurement ID, loaded from Google's host at run time, after "Allow".
  googleTag: 'https://www.googletagmanager.com/gtag/js?id=G-JBVL0WE7ST',
  logo: 'VF',
  author: 'Vlad Filon',
  brand: 'VLAD FILON',
};

/** Pages that are not rebuilt yet (the case pages): each has one address for both languages. */
const LEGACY_PAGES = ['pace-tape', 'mocktail-finder', 'charon', 'drug-dozy', 'coffee-audit', 'tverdokhlib', 'language-course', 'race-planner', 'bookworm-community', 'smart-school', 'my-eco-pharmacy'];
export const legacyRoutes = Object.fromEntries(LEGACY_PAGES.map((id) => [id, `/${id}.html`]));

/** Header navigation. `phone` lists the pages whose phone menu has the item; without it, every phone menu has it. */
export const navigation = [
  { id: 'work', label: { en: 'Work', uk: 'Роботи' }, page: 'home', hash: '#works' },
  { id: 'about', label: { en: 'About', uk: 'Про мене' }, page: 'home', hash: '#about' },
  { id: 'faq', label: { en: 'FAQ', uk: 'FAQ' }, page: 'home', hash: '#faq', phone: ['home'] },
  { id: 'art', label: { en: 'Paintings', uk: 'Картини' }, page: 'art', hash: '' },
];

export const letsTalk = { label: { en: 'Let’s Talk', uk: 'Поговорімо' }, page: 'home', hash: '#cta' };

export const labels = {
  skip: { en: 'Skip to content', uk: 'Перейти до вмісту' },
  // Read after the visible logo: "VF, Vlad Filon, home".
  home: { en: 'Vlad Filon, home', uk: 'Влад Філон, на головну' },
  back: { en: 'Back', uk: 'Назад' },
  menu: { en: 'Menu', uk: 'Меню' },
  menuOpen: { en: 'MENU', uk: 'МЕНЮ' },
  menuClose: { en: 'CLOSE', uk: 'ЗАКРИТИ' },
  menuOpenName: { en: 'Open menu', uk: 'Відкрити меню' },
  menuCloseName: { en: 'Close menu', uk: 'Закрити меню' },
  theme: { en: 'THEME', uk: 'ТЕМА' },
  themeToDark: { en: 'Switch to dark theme', uk: 'Увімкнути темну тему' },
  themeToLight: { en: 'Switch to light theme', uk: 'Увімкнути світлу тему' },
  language: { en: 'LANGUAGE', uk: 'МОВА' },
  languageSwitch: { en: 'Change language to Ukrainian', uk: 'Змінити мову на англійську' },
  place: { en: 'Dublin, Ireland · © 2026', uk: 'Дублін, Ірландія · © 2026' },
};

/** The two language names as the switch shows them, the same on every page. */
export const languageNames = { en: 'EN', uk: 'УКР' };

export const music = {
  off: { en: 'Music', uk: 'Музика' },
  on: { en: 'Music on', uk: 'Музика грає' },
  resume: { en: 'Tap to play', uk: 'Натисни, щоб грала' },
  play: { en: 'Play', uk: 'Грати' },
};

export const viewer = {
  close: { en: 'Close', uk: 'Закрити' },
  previous: { en: 'Previous painting', uk: 'Попередня картина' },
  next: { en: 'Next painting', uk: 'Наступна картина' },
};
