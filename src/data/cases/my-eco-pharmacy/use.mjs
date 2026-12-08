// My Eco Pharmacy case page: 07 on any background, 08 forbidden variations, 09 applications, the call to action and
// the next project. Texts are the legacy page's, word for word, in both languages.

import { added } from './intro.mjs';

/** The logo on the four backgrounds: full colour on chalk, the version on the white pill on green, orange and ink. */
export const grounds = {
  kicker: { en: '07 / ON ANY BACKGROUND', uk: '07 / НА БУДЬ-ЯКОМУ ФОНІ' },
  title: { en: 'Full colour on light, reversed on brand surfaces.', uk: 'Повний колір на світлому, реверс на брендових поверхнях.' },
  cells: [
    { ground: 'chalk', logo: 'colour' },
    { ground: 'green', logo: 'badge' },
    { ground: 'orange', logo: 'badge' },
    { ground: 'ink', logo: 'badge' },
  ],
  note: {
    en: 'Full colour on chalk and light surfaces; a single-colour cream version on green, orange and ink. Always keep strong contrast — never place the mark on a busy, low-contrast photo.',
    uk: 'Повний колір на крейді й світлих поверхнях; одноколірна кремова версія на зеленому, помаранчевому й чорному. Завжди тримай контраст — ніколи не став знак на строкате, малоконтрастне фото.',
  },
};

/** The six misuses: what is done to the logo (the style sheet does it), and the rule under it. */
export const misuse = {
  kicker: { en: '08 / FORBIDDEN VARIATIONS', uk: '08 / ЗАБОРОНЕНІ ВАРІАЦІЇ' },
  title: { en: 'Six ways to break the logo.', uk: 'Шість способів зламати лого.' },
  lead: {
    en: 'Examples of incorrect use — changing the proportions or colours, adding shadows, effects or distortions, or any other element that breaks the identity. When in doubt, place the master files exactly as they are.',
    uk: 'Приклади неправильного використання — зміна пропорцій чи кольорів, додавання тіней, ефектів чи спотворень, або будь-який інший елемент, що порушує айдентику. Якщо сумніваєшся — став майстер-файли точно як є.',
  },
  cells: [
    { kind: 'stretch', text: { en: 'DON’T STRETCH', uk: 'НЕ РОЗТЯГУЙ' } },
    { kind: 'recolour', text: { en: 'DON’T RECOLOUR', uk: 'НЕ ЗМІНЮЙ КОЛІР' } },
    { kind: 'shadow', text: { en: 'DON’T ADD SHADOWS', uk: 'НЕ ДОДАВАЙ ТІНІ' } },
    { kind: 'rotate', text: { en: 'DON’T ROTATE', uk: 'НЕ НАХИЛЯЙ' } },
    { kind: 'blur', text: { en: 'DON’T ADD EFFECTS', uk: 'НЕ ДОДАВАЙ ЕФЕКТИ' } },
    { kind: 'contrast', text: { en: 'KEEP STRONG CONTRAST', uk: 'ТРИМАЙ КОНТРАСТ' } },
  ],
};

export const applications = {
  kicker: { en: '09 / APPLICATIONS', uk: '09 / ЗАСТОСУВАННЯ' },
  title: { en: 'On screen, on the street, on the shelf.', uk: 'На екрані, на вулиці, на полиці.' },
  // The landing page on a laptop: a video, and the still picture that stands until it plays. Its name is new copy
  // (the story's).
  landing: {
    video: 'mep-landing.mp4',
    poster: 'mep-laptop.webp',
    name: added('The landing page on a laptop', 'Лендинг на ноутбуці'),
    label: { en: 'DIGITAL — LANDING PAGE', uk: 'ЦИФРА — ЛЕНДИНГ' },
  },
  pair: [
    { file: 'mep-sign.webp', alt: added('Illuminated round shop sign with the emblem', 'Кругла світлова вивіска з емблемою'), label: { en: 'RETAIL — ILLUMINATED SIGN', uk: 'РИТЕЙЛ — СВІТЛОВА ВИВІСКА' } },
    { file: 'mep-billboard.webp', alt: added('Digital citylight inviting pharmacists to join', 'Цифровий сітілайт, що запрошує фармацевтів у команду'), label: { en: 'RECRUITMENT — DIGITAL CITYLIGHT', uk: 'HR — ЦИФРОВИЙ СІТІЛАЙТ' } },
  ],
  wide: [
    {
      kind: 'charity',
      file: 'mep-busstop.webp',
      alt: added('Charity citylight supporting Ukraine\'s defenders', 'Благодійний сітілайт на підтримку Сил оборони України'),
      label: { en: 'SOCIAL — CHARITY CAMPAIGN', uk: 'СОЦІАЛЬНЕ — БЛАГОДІЙНІСТЬ' },
      text: { en: 'With the Serhiy Prytula Foundation — ₴5 from every pack to Ukraine’s defenders.', uk: 'Спільно з Фондом Сергія Притули — 5 ₴ з кожної упаковки на Сили оборони України.' },
    },
    {
      kind: 'merch',
      file: 'mep-merch.webp',
      alt: added('Tote bag, mug and eco paper bag with the logo', 'Шопер, чашка й паперовий екопакет з логотипом'),
      label: { en: 'MERCH — TOTE · MUG · ECO-BAG', uk: 'МЕРЧ — ШОПЕР · ЧАШКА · ЕКО-ПАКЕТ' },
      text: { en: '“Plastic? No, thanks!” — sustainability carried into everyday objects.', uk: '«Пластик? Ні, дякую!» — сталість, перенесена у щоденні речі.' },
    },
  ],
};

export const cta = {
  kicker: { en: 'WANT A BRAND THAT MEANS IT?', uk: 'ПОТРІБЕН БРЕНД ІЗ СЕНСОМ?' },
  title: { en: 'Let’s build your identity.', uk: 'Зробімо твою айдентику.' },
  start: { en: 'Start a project →', uk: 'Почати проєкт →' },
};

export const next = { label: { en: 'NEXT PROJECT', uk: 'НАСТУПНИЙ ПРОЄКТ' }, page: 'tverdokhlib', name: 'Tverdokhlib Running Team' };
