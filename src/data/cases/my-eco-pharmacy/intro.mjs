// My Eco Pharmacy case page: the title, the logo, the hero, 01 the concept and 02 naming and the logo. Texts, hidden
// names and links are the legacy page's (my-eco-pharmacy.html and its logo board, their data-en / data-ua), word for
// word, in both languages; tests/static/case-texts.test.mjs keeps them. An image description or hidden name the
// legacy page had in English only got new Ukrainian: added(), which Vlad approved on 8 Dec 2026.

export const same = (text) => ({ en: text, uk: text });
/** New Ukrainian copy (rebuild step 4), approved by Vlad on 8 Dec 2026. */
export const added = (en, uk) => ({ en, uk });
/** New Ukrainian copy that waits for Vlad's proofread; added() once he has approved it. */
export const draft = (en, uk) => ({ en, uk });

export const meta = {
  // The English title is the legacy page's; the Ukrainian one is new (added: approved on 8 Dec 2026). The product's name stays as it is.
  title: added('My Eco Pharmacy — Case Study · Vlad Filon', 'My Eco Pharmacy · Кейс · Влад Філон'),
};

/** The logo, in each of its four versions: one description (the legacy logo board's; the Ukrainian is the story's). */
export const logo = { alt: added('My Eco Pharmacy logo', 'Логотип «Моя Еко Аптека»') };

/** The four backgrounds of the hero's stage, in the order of its buttons, and the version of the logo on each. */
export const hero = {
  kicker: { en: 'BRAND IDENTITY · LOGOBOOK', uk: 'БРЕНД-АЙДЕНТИКА · ЛОГОБУК' },
  year: same('2021'),
  // The product's name, in two lines, the same in both languages; the second line in the brand's orange.
  title: ['My Eco', 'Pharmacy'],
  lead: {
    en: 'A sustainability-led identity and brand marketing for a Ukrainian pharmacy chain — “Моя Еко Аптека”. One warm, eco-minded mark — and the campaigns that carried it — built to hold from a shop sign to a charity citylight.',
    uk: 'Айдентика та бренд-маркетинг української аптечної мережі «Моя Еко Аптека», побудовані на принципах сталого розвитку. Один теплий, еко-орієнтований знак — і кампанії, що його понесли, — від вивіски до благодійного сітілайту.',
  },
  facts: [
    { label: { en: 'ROLE', uk: 'РОЛЬ' }, text: { en: 'Brand Identity & Graphic Designer · Brand Marketer', uk: 'Дизайнер бренд-айдентики та графіки · Бренд-маркетолог' } },
    { label: { en: 'DELIVERABLE', uk: 'ДЕЛІВЕРАБЛ' }, text: { en: 'Logo system · Guidelines', uk: 'Лого-система · Гайдлайни' } },
    { label: { en: 'TOOLS', uk: 'ІНСТРУМЕНТИ' }, text: same('Illustrator · Photoshop · Figma · Trello') },
  ],
  hint: { en: '↻ TAP A BACKGROUND', uk: '↻ ОБЕРИ ФОН' },
  backgrounds: [
    { key: 'chalk', logo: 'colour', name: added('On chalk', 'На крейді') },
    { key: 'green', logo: 'badge', name: added('On green', 'На зеленому') },
    { key: 'orange', logo: 'badge', name: added('On orange', 'На помаранчевому') },
    { key: 'ink', logo: 'badge', name: added('On ink', 'На чорному') },
  ],
};

export const concept = {
  kicker: { en: '01 / THE CONCEPT', uk: '01 / КОНЦЕПТ' },
  title: { en: 'A pharmacy built on sustainable development.', uk: 'Аптека, побудована на сталому розвитку.' },
  lead: {
    en: 'The brief was an identity for a Ukrainian pharmacy that builds the principles of sustainable development into how it actually operates — not as a slogan, but as a structure. The whole image had to combine natural elements, a modern minimalist style and a clear association with eco-consciousness and care for health. It rests on three pillars.',
    uk: 'Завдання — айдентика української аптеки, що вбудовує принципи сталого розвитку у свою реальну діяльність — не як гасло, а як структуру. Увесь образ мав поєднати природні елементи, сучасний мінімалізм і чітку асоціацію з екосвідомістю та турботою про здоров’я. Він стоїть на трьох стовпах.',
  },
  pillars: [
    { title: { en: 'Economy', uk: 'Економіка' }, text: { en: 'Responsibility in running the business and fair treatment of partners and clients.', uk: 'Відповідальність у веденні бізнесу та справедливе ставлення до партнерів і клієнтів.' } },
    { title: { en: 'Environment', uk: 'Довкілля' }, text: { en: 'Ecological awareness, a smaller footprint and support for a healthy way of living.', uk: 'Екологічна свідомість, менший вплив на природу та підтримка здорового способу життя.' } },
    { title: { en: 'Society', uk: 'Соціум' }, text: { en: 'Tolerance, care for people and strengthening the health of the community.', uk: 'Толерантність, турбота про людей і зміцнення суспільного здоров’я.' } },
  ],
  band: { en: 'Three pillars, one outcome — sustainable development.', uk: 'Три стовпи, один результат — сталий розвиток.' },
};

export const naming = {
  kicker: { en: '02 / NAMING & THE LOGO', uk: '02 / НЕЙМІНГ І ЛОГОТИП' },
  title: { en: '“Моя Еко Аптека” — a capsule that grows leaves.', uk: '«Моя Еко Аптека» — капсула, що проростає листям.' },
  lead: {
    en: 'The mark fuses the two halves of the idea: a pharmaceutical capsule for medicine and trust, with stylised plant leaves inside it for nature and the organic. Together they say “a pharmacy that cares — for you and for the world.”',
    uk: 'Знак поєднує дві половини ідеї: фармацевтичну капсулу — про ліки й довіру — зі стилізованим листям усередині, про природу й органічність. Разом вони кажуть: «аптека, що дбає — про тебе й про світ».',
  },
  // The three words of the name stay Ukrainian on both pages, each in its colour of the logo.
  words: [
    { word: 'Моя', tone: 'green', text: { en: '“My” — personal involvement. Every client, pharmacist or partner can say: this is my pharmacy.', uk: '«Моя» — особиста залученість. Кожен клієнт, фармацевт чи партнер може сказати: це моя аптека.' } },
    { word: 'Еко', tone: 'green', text: { en: '“Eco” — sustainability in practice: smart use of resources, fair prices and accessible medicine.', uk: '«Еко» — сталість на практиці: розумне споживання ресурсів, чесні ціни й доступні ліки.' } },
    { word: 'Аптека', tone: 'orange', text: { en: '“Pharmacy” — not just a place to buy medicine, but a symbol of trust, reliability and professionalism.', uk: '«Аптека» — не просто місце продажу ліків, а символ довіри, надійності та професіоналізму.' } },
  ],
};
