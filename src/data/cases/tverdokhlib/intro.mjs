// Tverdokhlib Running Team case page: the title, the hero, 01 the story behind the logo and 02 the club. Texts,
// hidden names and links are the legacy page's (tverdokhlib.html, its data-en / data-ua), word for word, in both
// languages; tests/static/case-texts.test.mjs keeps them. An image description or hidden name the legacy page had in
// English only got new Ukrainian: added(), which Vlad approved on 8 Dec 2026.

export const same = (text) => ({ en: text, uk: text });
/** New Ukrainian copy (rebuild step 4), approved by Vlad on 8 Dec 2026. */
export const added = (en, uk) => ({ en, uk });
// New copy that waits for Vlad's proofread; added() once he has approved it.
export const draft = (en, uk) => ({ en, uk });

export const meta = {
  // The English title is the legacy page's; the Ukrainian one is new (added: approved on 8 Dec 2026).
  title: added('Tverdokhlib Running Team — Brand Identity · Vlad Filon', 'Tverdokhlib Running Team · Бренд-айдентика · Влад Філон'),
};

/** The four backgrounds of the hero's stage, in the order of its buttons; the emblem of each (design fixes E14, E24):
    the teal-filled badge on chalk, the full-colour emblem on orange, the badge without its shadow on teal and ink. */
export const hero = {
  kicker: { en: 'BRAND IDENTITY · LOGOBOOK', uk: 'БРЕНД-АЙДЕНТИКА · ЛОГОБУК' },
  year: same('2024'),
  title: ['Tverdokhlib', 'Running Team'],
  lead: {
    en: 'A complete identity for a running club — one emblem, built to hold its meaning from a stadium banner down to a profile avatar.',
    uk: 'Повна ідентичність для бігового клубу — одна емблема, що тримає свій сенс від банера на стадіоні до аватарки профілю.',
  },
  facts: [
    { label: { en: 'ROLE', uk: 'РОЛЬ' }, text: { en: 'Brand Identity', uk: 'Бренд-айдентика' } },
    { label: { en: 'DELIVERABLE', uk: 'ДЕЛІВЕРАБЛ' }, text: { en: 'Logo system · Guidelines', uk: 'Лого-система · Гайдлайни' } },
    { label: { en: 'TOOLS', uk: 'ІНСТРУМЕНТИ' }, text: same('Illustrator · Photoshop · Figma') },
  ],
  hint: { en: '↻ TAP A BACKGROUND', uk: '↻ ОБЕРИ ФОН' },
  emblemAlt: added('Tverdokhlib Running Team — emblem', 'Емблема Tverdokhlib Running Team'),
  backgrounds: [
    { key: 'chalk', emblem: 'teal', name: added('On chalk', 'На крейді') },
    { key: 'teal', emblem: 'badge', name: added('On teal', 'На бірюзі') },
    { key: 'orange', emblem: 'full', name: added('On orange', 'На помаранчі') },
    { key: 'ink', emblem: 'badge', name: added('On ink', 'На чорному') },
  ],
};

export const story = {
  kicker: { en: '01 / THE STORY BEHIND THE LOGO', uk: '01 / ІСТОРІЯ ЗА ЛОГОТИПОМ' },
  title: { en: 'Helsinki, 1994 — the moment in the mark.', uk: 'Гельсінкі, 1994 — мить, що стала знаком.' },
  lead: {
    en: 'The club was founded by a family of athletes across several generations, so the logo points to a specific historical moment. In 1994, in the men’s 400 m hurdles final at the European Championships in Helsinki, the founder’s father — Oleh Tverdokhlib — won the race and set a Ukrainian record of 48.06 seconds. That triumph became the foundation of the identity: the silhouette in the logo stands for victory, sporting heritage and the power of tradition the team was born from — a reminder that the club is built on a real history of records, races and years of work on the track.',
    uk: 'Клуб заснувала родина спортсменів кількох поколінь, тож логотип відсилає до конкретної історичної миті. 1994 року у фіналі бігу на 400 м з бар’єрами на Чемпіонаті Європи в Гельсінкі батько засновника — Олег Твердохліб — переміг і встановив рекорд України 48.06 секунди. Цей тріумф став основою ідентичності: силует у лого означає перемогу, спортивну спадщину й силу традиції, з якої народилася команда, — нагадування, що клуб стоїть на справжній історії рекордів, забігів і років роботи на доріжці.',
  },
  photo: { alt: added('Oleh Tverdokhlib winning, arm raised', 'Олег Твердохліб перемагає з піднятою рукою'), caption: { en: '01 — THE PHOTOGRAPH · 1994', uk: '01 — ФОТО · 1994' } },
  silhouette: { alt: added('Traced runner silhouette', 'Обведений силует бігуна'), caption: { en: '02 — TRACED TO THE SILHOUETTE', uk: '02 — ОБВЕДЕНО В СИЛУЕТ' } },
  record: '48.06',
  recordText: { en: 'SECONDS — UKRAINIAN RECORD, 400 M HURDLES, 1994', uk: 'СЕКУНД — РЕКОРД УКРАЇНИ, 400 М З БАР’ЄРАМИ, 1994' },
};

export const club = {
  kicker: { en: '02 / THE CLUB', uk: '02 / КЛУБ' },
  title: { en: 'A running club built on real history.', uk: 'Біговий клуб на справжній історії.' },
  text: [
    {
      en: 'Tverdokhlib Team brings together people who train under experienced coaches and want to grow in a structured, safe way — from complete beginners to marathon athletes. The coaching team blends years of experience, modern methods and an individual approach to every runner.',
      uk: 'Tverdokhlib Team об’єднує людей, які тренуються під керівництвом досвідчених тренерів і хочуть розвиватися структуровано й безпечно — від новачків до марафонців. Тренери поєднують багаторічний досвід, сучасні методики та індивідуальний підхід до кожного бігуна.',
    },
    {
      en: 'The name comes from the surname of the co-founder’s father — a European champion and record holder. It stands for sporting heritage, perseverance and high standards in every training session.',
      uk: 'Назва походить від прізвища батька співзасновника — чемпіона Європи й рекордсмена. Вона означає спортивну спадщину, наполегливість і високі стандарти на кожному тренуванні.',
    },
  ],
  name: {
    label: { en: 'WHERE THE NAME COMES FROM', uk: 'ЗВІДКИ НАЗВА' },
    text: { en: 'It carries a champion’s surname — and the standard that comes with it.', uk: 'Вона несе прізвище чемпіона — і стандарт, що йде з ним.' },
  },
  coach: { alt: added('Anatoly Tverdokhlib, head coach', 'Анатолій Твердохліб, головний тренер'), caption: { en: 'ANATOLY TVERDOKHLIB · HEAD COACH', uk: 'АНАТОЛІЙ ТВЕРДОХЛІБ · ГОЛОВНИЙ ТРЕНЕР' } },
  // The four values, each in its colour: teal, orange, ink, and an outline on the paper.
  values: [
    { tone: 'teal', text: { en: 'Professionalism', uk: 'Професіоналізм' } },
    { tone: 'orange', text: { en: 'Safe progress', uk: 'Безпечний прогрес' } },
    { tone: 'ink', text: { en: 'Focus on results', uk: 'Орієнтація на результат' } },
    { tone: 'outline', text: { en: 'Team spirit', uk: 'Командний дух' } },
  ],
};
