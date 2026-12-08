// Tverdokhlib Running Team case page: 03 the anatomy of the mark, 04 clear space and minimum size, 05 colour,
// 06 typography and 07 the mark system. Texts are the legacy page's, word for word, in both languages.

import { added, same } from './intro.mjs';

const PRIMARY = added('Primary emblem', 'Основна емблема');
const COMPACT = added('Compact mark', 'Компактний знак');
const TOP = added('Clear-space module measuring the top margin', 'Модуль охоронного поля відмірює верхній відступ');
const SIDE = added('Clear-space module measuring the side margin', 'Модуль охоронного поля відмірює бічний відступ');

/** Each part of the emblem: its dot on the emblem (a button with a hidden name) and its card. `colour`: the dot and
    the number. */
export const anatomy = {
  kicker: { en: '03 / ANATOMY OF THE MARK', uk: '03 / АНАТОМІЯ ЗНАКА' },
  title: { en: 'An emblem you read at a glance.', uk: 'Емблема, яку зчитуєш миттєво.' },
  hint: { en: '↳ HOVER OR TAP A PART OR A LABEL TO CONNECT THEM', uk: '↳ НАВЕДИ АБО ТОРКНИСЬ ЧАСТИНИ ЧИ ПІДПИСУ, ЩОБ ЗВ’ЯЗАТИ ЇХ' },
  emblemAlt: PRIMARY,
  parts: [
    { region: 'name', colour: 'blue', dot: added('The name on the arc', 'Назва по дузі'), title: { en: 'The name on the arc', uk: 'Назва по дузі' }, text: { en: 'TVERDOKHLIB RUNNING TEAM curves along the outer oval.', uk: 'TVERDOKHLIB RUNNING TEAM вигинається по зовнішньому овалу.' } },
    { region: 'track', colour: 'orange', dot: added('The running track', 'Бігова доріжка'), title: { en: 'The running track', uk: 'Бігова доріжка' }, text: { en: 'Stylised lanes loop like a stadium oval — unity and the shared path.', uk: 'Стилізовані доріжки замикаються в овал — єдність і спільний шлях.' } },
    { region: 'finish', colour: 'ink', dot: added('The silhouette at the finish', 'Силует на фініші'), title: { en: 'The silhouette at the finish', uk: 'Силует на фініші' }, text: { en: 'The runner crossing the line — the 1994 moment, at the centre.', uk: 'Бігун на фініші — мить 1994 року, у центрі.' } },
    { region: 'since', colour: 'teal', dot: added('Since 2018 markers', 'Маркери «Since 2018»'), title: { en: '“Since 2018”', uk: '«Since 2018»' }, text: { en: 'Founding markers anchor the left and right of the badge.', uk: 'Маркери заснування закріплюють боки бейджа.' } },
  ],
};

export const space = {
  kicker: { en: '04 / CLEAR SPACE & MINIMUM SIZE', uk: '04 / ОХОРОННЕ ПОЛЕ ТА МІН. РОЗМІР' },
  title: { en: 'Room to breathe — measured by the runner.', uk: 'Простір, що дихає — мірою бігуна.' },
  lead: {
    en: 'Minimum clear space keeps the logo legible and stops it blending into other elements. The spacing module is the runner figure itself — keep at least its height free on every side. Below the minimum size the text, track and figure lose clarity and merge together, so it counts as incorrect use.',
    uk: 'Мінімальне охоронне поле тримає лого читабельним і не дає йому зливатися з іншими елементами. Модуль відступу — сама фігура бігуна: лишай не менше її висоти з кожного боку. Менше за мінімальний розмір текст, доріжка й фігура втрачають чіткість і зливаються — це вважається некоректним використанням.',
  },
  primary: {
    label: { en: 'PRIMARY EMBLEM — CLEAR SPACE', uk: 'ОСНОВНА ЕМБЛЕМА — ОХОРОННЕ ПОЛЕ' },
    alt: PRIMARY, top: TOP, side: SIDE,
    width: same('3 cm'), height: same('4 cm'),
    note: { en: 'Clear space X = the runner figure’s height — keep at least that free on every side. Minimum size 30 mm / 320 px.', uk: 'Охоронне поле X = висота фігури бігуна — лишай не менше з кожного боку. Мінімальний розмір 30 мм / 320 px.' },
  },
  compact: {
    label: { en: 'COMPACT MARK — CLEAR SPACE', uk: 'КОМПАКТНИЙ ЗНАК — ОХОРОННЕ ПОЛЕ' },
    alt: COMPACT, top: TOP, side: SIDE,
    min: same('min 320 px'),
    note: { en: 'Same module at small scale. Minimum size 15 mm / 320 px.', uk: 'Той самий модуль на малому масштабі. Мінімальний розмір 15 мм / 320 px.' },
  },
};

/** A swatch is a button: a click copies its hex and says so for a moment (COPIED ✓). */
export const colour = {
  kicker: { en: '05 / COLOUR', uk: '05 / КОЛІР' },
  title: { en: 'Track teal, lane orange, chalk.', uk: 'Бірюза доріжки, помаранч ліній, крейда.' },
  hint: { en: '↳ CLICK A SWATCH TO COPY ITS HEX', uk: '↳ КЛІКНИ ПЛАШКУ, ЩОБ СКОПІЮВАТИ HEX' },
  copied: { en: 'COPIED ✓', uk: 'СКОПІЙОВАНО ✓' },
  swatches: [
    { tone: 'teal', name: 'Track Teal', hex: '#188294', text: { en: 'Stability, confidence, a systematic approach — the cool morning air of the stadium.', uk: 'Стабільність, упевненість, системність — прохолодне ранкове повітря стадіону.' } },
    { tone: 'orange', name: 'Lane Orange', hex: '#E25737', text: { en: 'The colour of the track itself: energy, speed, the acceleration when seconds matter.', uk: 'Колір самої доріжки: енергія, швидкість, прискорення, коли вирішують секунди.' } },
    { tone: 'chalk', name: 'Chalk', hex: '#FEFEFE', text: { en: 'Clarity and structure — sharp type and the lightness after a long run.', uk: 'Чіткість і структура — гострий шрифт і легкість після довгого бігу.' } },
  ],
};

export const type = {
  kicker: { en: '06 / TYPOGRAPHY', uk: '06 / ТИПОГРАФІКА' },
  title: { en: 'Space Grotesk — clean, structured, modern.', uk: 'Space Grotesk — чистий, структурований, сучасний.' },
  specimen: 'Aa Bb Cc',
  letters: ['ABCDEFGHIJKLM', 'NOPQRSTUVWXYZ', '0123456789'],
  text: {
    en: 'Space Grotesk carries the identity: a geometric grotesk with no unnecessary decoration, legible at small sizes and in digital interfaces. It reinforces the structured, rational approach to training.',
    uk: 'Айдентику несе Space Grotesk: геометричний гротеск без зайвого декору, читабельний на малих розмірах і в цифрі. Він підсилює структурований, раціональний підхід до тренувань.',
  },
  weights: ['Display · 700', 'Text · 500'],
};

/** The three marks, each on its own ground: the primary emblem on chalk (the teal-filled badge, design fixes E24),
    the simplified one on teal, the compact one on orange (without its shadow, J12). */
export const marks = {
  kicker: { en: '07 / THE MARK SYSTEM', uk: '07 / СИСТЕМА ЗНАКІВ' },
  title: { en: 'Three marks, one badge.', uk: 'Три знаки, один бейдж.' },
  items: [
    { ground: 'chalk', emblem: 'teal', alt: PRIMARY, label: { en: 'PRIMARY EMBLEM', uk: 'ОСНОВНА ЕМБЛЕМА' }, text: { en: 'Full track, name and detailed silhouette — tees, windbreakers, posters, print.', uk: 'Повна доріжка, назва й деталізований силует — футболки, вітровки, постери, друк.' } },
    { ground: 'teal', emblem: 'simplified', alt: added('Simplified emblem', 'Спрощена емблема'), label: { en: 'SIMPLIFIED EMBLEM', uk: 'СПРОЩЕНА ЕМБЛЕМА' }, text: { en: 'Text removed, cleaner silhouette — smaller merch where shape wins over detail.', uk: 'Без тексту, чистіший силует — дрібний мерч, де форма важливіша за деталь.' } },
    { ground: 'orange', emblem: 'compact', alt: COMPACT, label: { en: 'COMPACT MARK', uk: 'КОМПАКТНИЙ ЗНАК' }, text: { en: 'Circular cut for social avatars and small digital — never below 24 px.', uk: 'Кругла форма для аватарів і дрібної цифри — не менше 24 px.' } },
  ],
};
