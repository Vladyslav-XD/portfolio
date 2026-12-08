// My Eco Pharmacy case page: 03 colour, 04 typography, 05 clear space and minimum size, 06 black and white. Texts
// are the legacy page's, word for word, in both languages. The texts the legacy page had in English only on both pages
// (the names of the colours, the two weights, the line under the smallest logo) got Ukrainian on 8 Dec 2026 (Vlad's
// answer; he approved them that day, with «Помаранчевий» for the orange).

import { added } from './intro.mjs';

export const colour = {
  kicker: { en: '03 / COLOUR', uk: '03 / КОЛІР' },
  title: { en: 'Living green, energetic orange, clean white.', uk: 'Живий зелений, енергійний помаранч, чиста білизна.' },
  hint: { en: '↳ CLICK A SWATCH TO COPY ITS HEX', uk: '↳ КЛІКНИ ПЛАШКУ, ЩОБ СКОПІЮВАТИ HEX' },
  // What a swatch says in place of its hex once a click has copied it (the legacy page's script).
  copied: { en: 'COPIED ✓', uk: 'СКОПІЙОВАНО ✓' },
  swatches: [
    { tone: 'green', name: added('Green', 'Зелений'), hex: '#4F8A2C', text: { en: 'Nature, life and harmony — eco-consciousness, trust, calm and health.', uk: 'Природа, життя й гармонія — екосвідомість, довіра, спокій і здоров’я.' } },
    { tone: 'orange', name: added('Orange', 'Помаранчевий'), hex: '#FB5410', text: { en: 'Energy, optimism and innovation — progress, openness, warmth and friendliness.', uk: 'Енергія, оптимізм та інновації — прогрес, відкритість, тепло й дружність.' } },
    { tone: 'white', name: added('White', 'Білий'), hex: '#FCFCFC', text: { en: 'Cleanliness, simplicity and transparency — honesty, quality and a sense of lightness.', uk: 'Чистота, простота й прозорість — чесність, якість і відчуття легкості.' } },
  ],
};

export const type = {
  kicker: { en: '04 / TYPOGRAPHY', uk: '04 / ТИПОГРАФІКА' },
  title: { en: 'Nunito — rounded, friendly, reliable.', uk: 'Nunito — округлий, дружній, надійний.' },
  specimen: 'Aa Bb Cc',
  letters: ['ABCDEFGHIJKLM', 'NOPQRSTUVWXYZ', '0123456789 — АБВГ'],
  text: {
    en: 'Nunito carries the identity: soft, rounded forms read as friendliness, trust and openness — exactly the welcome an eco pharmacy wants. It stays clear at small sizes across screen and print, and its balance of strict geometry and softness mirrors the brand itself: ecological, yet dependable.',
    uk: 'Айдентику несе Nunito: м’які округлі форми читаються як доброзичливість, довіра й відкритість — саме той прийом, якого хоче еко-аптека. Він лишається чітким на малих розмірах в екрані й друці, а баланс суворої геометрії та м’якості віддзеркалює сам бренд: екологічний, але надійний.',
  },
  weights: [added('Display · 900', 'Заголовки · 900'), added('Text · 600', 'Текст · 600')],
};

export const space = {
  kicker: { en: '05 / CLEAR SPACE & MINIMUM SIZE', uk: '05 / ОХОРОННЕ ПОЛЕ ТА МІН. РОЗМІР' },
  title: { en: 'Room to breathe, a floor it can’t cross.', uk: 'Простір, щоб дихати, і межа, яку не можна переходити.' },
  lead: {
    en: 'Clear space keeps the logo legible and stops it merging with other elements: keep at least the height of the letter “А” from the wordmark free on every side. Below the minimum size the wordmark and the leaves lose clarity — so it has a hard floor.',
    uk: 'Охоронне поле тримає лого читабельним і не дає зливатися з іншими елементами: лишай не менше висоти літери «А» з напису з кожного боку. Менше за мінімальний розмір напис і листя втрачають чіткість — тож є жорстка межа.',
  },
  clear: {
    label: { en: 'CLEAR SPACE = А', uk: 'ОХОРОННЕ ПОЛЕ = А' },
    file: 'mep-clearspace.png',
    alt: added('Clear-space construction grid — the margin around the logo equals the height of the letter А', 'Сітка побудови охоронного поля: відступ навколо логотипа дорівнює висоті літери «А»'),
    note: { en: 'The clear space equals the height of the letter “А” — one grid unit free on every side.', uk: 'Охоронне поле дорівнює висоті літери «А» — одна клітинка сітки з кожного боку.' },
  },
  minimum: {
    label: { en: 'MINIMUM SIZE', uk: 'МІНІМАЛЬНИЙ РОЗМІР' },
    // English only on both pages of the legacy site; Ukrainian since 8 Dec 2026.
    size: added('20 mm / 120 px — full logo', '20 мм / 120 px: повний логотип'),
    note: { en: 'Never reproduce the full logo below 20 mm in print or 120 px on screen.', uk: 'Ніколи не відтворюй повне лого менше за 20 мм у друці або 120 px на екрані.' },
  },
};

export const mono = {
  kicker: { en: '06 / BLACK & WHITE', uk: '06 / ЧОРНО-БІЛИЙ' },
  title: { en: 'One ink, two sides.', uk: 'Один колір, два боки.' },
  lead: {
    en: 'When colour isn’t an option — engraving, a stamp, single-colour print, a fax or an official document — the logo holds as one solid ink. Positive for light surfaces, knocked out for dark ones, with the leaves always reading as the negative space inside the capsule.',
    uk: 'Коли колір недоступний — гравіювання, печатка, одноколірний друк, факс чи офіційний документ — лого тримається одним суцільним кольором. Позитив для світлих поверхонь, вивідка для темних, а листя завжди читається як негативний простір усередині капсули.',
  },
  // The one-colour logo: in ink on chalk, in cream on ink.
  sides: [
    { ground: 'chalk', logo: 'mono', tag: { en: 'POSITIVE · INK', uk: 'ПОЗИТИВ · ЧОРНИЙ' } },
    { ground: 'ink', logo: 'cream', tag: { en: 'REVERSE · KNOCKOUT', uk: 'ВИВІДКА · РЕВЕРС' } },
  ],
  note: {
    en: 'Use a single brand ink or pure black; never mix tones or introduce a second colour in the one-colour lockup.',
    uk: 'Використовуй один брендовий колір або чистий чорний; ніколи не змішуй відтінки й не додавай другий колір в одноколірному варіанті.',
  },
};
