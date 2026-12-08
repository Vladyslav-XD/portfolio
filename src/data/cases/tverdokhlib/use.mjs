// Tverdokhlib Running Team case page: 08 backgrounds and misuse, 09 applications, the call to action and the next
// project. Texts are the legacy page's, word for word, in both languages.

import { added } from './intro.mjs';

/** The emblem on the four backgrounds (the teal-filled badge on chalk, design fixes E24; the badge without its
    shadow on teal and ink, E14), then the four misuses. A misuse on chalk shows the teal-filled badge too; the one on
    grey keeps the full-colour emblem. */
export const rules = {
  kicker: { en: '08 / BACKGROUNDS & MISUSE', uk: '08 / ФОНИ ТА ПОМИЛКИ' },
  title: { en: 'Correct on any surface — and what to never do.', uk: 'Коректно на будь-якій поверхні — і чого ніколи не робити.' },
  backgrounds: {
    label: { en: 'ON BACKGROUNDS', uk: 'НА ФОНАХ' },
    cells: [
      { ground: 'chalk', emblem: 'teal', alt: added('On chalk', 'На крейді') },
      { ground: 'teal', emblem: 'badge', alt: added('On teal', 'На бірюзі') },
      { ground: 'orange', emblem: 'full', alt: added('On orange', 'На помаранчі') },
      { ground: 'ink', emblem: 'badge', alt: added('On ink', 'На чорному') },
    ],
    // Rewritten to match the cells after design fixes E24 (Vlad's answer of 8 Dec 2026); the legacy note said "Full
    // colour on light and on the lane orange". New copy, waiting for his proofread.
    note: added('The teal badge on chalk; full colour on the lane orange; the reversed badge on teal and ink. Always keep strong contrast.', 'Бірюзовий бейдж на крейді; повнокольорова емблема на помаранчі ліній; реверсний бейдж на бірюзі та чорному. Завжди тримай сильний контраст.'),
  },
  misuse: {
    label: { en: 'DON’T', uk: 'НЕ МОЖНА' },
    cells: [
      { misuse: 'stretch', ground: 'chalk', emblem: 'teal', alt: added('Don\'t stretch', 'Не можна розтягувати'), text: { en: '✗ stretch', uk: '✗ розтягувати' } },
      { misuse: 'recolour', ground: 'chalk', emblem: 'teal', alt: added('Don\'t recolor', 'Не можна перефарбовувати'), text: { en: '✗ recolour', uk: '✗ перефарбовувати' } },
      { misuse: 'rotate', ground: 'chalk', emblem: 'teal', alt: added('Don\'t rotate', 'Не можна обертати'), text: { en: '✗ rotate', uk: '✗ обертати' } },
      { misuse: 'contrast', ground: 'grey', emblem: 'full', alt: added('Don\'t low contrast', 'Не можна: слабкий контраст'), text: { en: '✗ low contrast', uk: '✗ слабкий контраст' } },
    ],
    note: { en: 'Never stretch, recolour, rotate, add effects or place the mark on a busy, low-contrast surface.', uk: 'Ніколи не розтягуй, не перефарбовуй, не обертай, не додавай ефектів і не став знак на строкатий, малоконтрастний фон.' },
  },
};

export const applications = {
  kicker: { en: '09 / APPLICATIONS', uk: '09 / ЗАСТОСУВАННЯ' },
  title: { en: 'On kit, on walls, on the feed.', uk: 'На формі, на стінах, у стрічці.' },
  photos: [
    { file: 'trt-tee-real.webp', alt: added('Ringer tee with primary emblem on the track', 'Футболка-рінгер з основною емблемою на біговій доріжці'), label: { en: 'RINGER TEE — PRIMARY EMBLEM', uk: 'ФУТБОЛКА — ОСНОВНА ЕМБЛЕМА' } },
    { file: 'trt-socks-real.webp', alt: added('Club socks with compact mark on the track', 'Клубні шкарпетки з компактним знаком на біговій доріжці'), label: { en: 'CLUB SOCKS — COMPACT MARK', uk: 'ШКАРПЕТКИ — КОМПАКТНИЙ ЗНАК' } },
  ],
  banner: {
    alt: added('Club emblem', 'Емблема клубу'),
    name: ['TVERDOKHLIB', 'RUNNING', 'TEAM'],
    place: { en: 'EST. 2018 · DNIPRO', uk: 'ЗАСН. 2018 · ДНІПРО' },
  },
  phone: { alt: added('@tverdokhlebteam Instagram profile', 'Профіль @tverdokhlebteam в Instagram') },
  social: {
    label: { en: 'SOCIAL — @tverdokhlebteam', uk: 'СОЦМЕРЕЖІ — @tverdokhlebteam' },
    title: { en: 'One avatar, full recognition.', uk: 'Один аватар — повне впізнавання.' },
    text: { en: 'The circular mark holds its shape down to a thumbnail — the silhouette stays legible at every size the feed demands.', uk: 'Круглий знак тримає форму аж до мініатюри — силует лишається читабельним на будь-якому розмірі, якого вимагає стрічка.' },
    // The avatar at four sizes: decorative pictures, each with its size.
    sizes: [84, 54, 36, 22],
  },
};

export const cta = {
  kicker: { en: 'NEED AN IDENTITY THAT RUNS?', uk: 'ПОТРІБНА АЙДЕНТИКА, ЩО БІЖИТЬ?' },
  title: { en: 'Let’s build your mark.', uk: 'Зробімо твій знак.' },
  start: { en: 'Start a project →', uk: 'Почати проєкт →' },
};

export const next = { label: { en: 'NEXT PROJECT', uk: 'НАСТУПНИЙ ПРОЄКТ' }, page: 'bookworm-community', name: 'Bookworm Community' };
