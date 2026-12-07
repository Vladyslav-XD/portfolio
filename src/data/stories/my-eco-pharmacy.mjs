// The Pharmacy Brand System story (My Eco Pharmacy): 12 slides, from the canvas boards my-eco-pharmacy-01 … -12 and
// their -ua twins. Texts, hidden names and image descriptions are the boards', in both languages. A slide's `kind`
// picks its template (src/components/story/); `name` is its hidden name. `alt` is the description of a slide's one
// <img>; pictures drawn by the style sheet (stories/my-eco-pharmacy.css) carry theirs as `name`.

const same = (text) => ({ en: text, uk: text });
const APPLICATIONS = { en: 'Applications', uk: 'Застосування' };
const PICTURES = '/assets/images/stories/my-eco-pharmacy';
// The logos are SVG files, whose size the build does not read: their own width and height are written here.
const LOGO = { src: `${PICTURES}/logo.svg`, width: 328, height: 117 };
const LOGO_ONE_COLOUR = { src: `${PICTURES}/logo-one-colour.svg`, width: 377, height: 134 };

/** A photo slide of the applications: the picture fills the space above its caption. */
const application = ({ picture, file, edge, title, text, alt }) => ({
  kind: 'my-eco-pharmacy-application', name: title, label: APPLICATIONS, picture, image: `${PICTURES}/${file}`, alt, edge, title, text,
});

export const myEcoPharmacy = {
  id: 'my-eco-pharmacy',
  slides: [
    {
      kind: 'my-eco-pharmacy-cover',
      name: { en: 'My Eco Pharmacy', uk: 'Моя Еко Аптека' },
      label: { en: 'My Eco Pharmacy · Brand identity · 2021', uk: 'Моя Еко Аптека · Бренд-айдентика · 2021' },
      logo: LOGO,
      alt: { en: 'My Eco Pharmacy logo', uk: 'Логотип «Моя Еко Аптека»' },
      title: same(['Pharmacy', 'Brand', 'System']),
      lead: { en: 'A sustainability-led identity and the campaigns that carried it, for a Ukrainian pharmacy chain.', uk: 'Айдентика на принципах сталого розвитку й кампанії, що її несли, для української аптечної мережі.' },
    },
    {
      kind: 'my-eco-pharmacy-did',
      name: { en: 'What I did', uk: 'Що я зробив' },
      label: { en: 'What I did · 2021', uk: 'Що я зробив · 2021' },
      heading: { en: 'From naming to a charity citylight.', uk: 'Від неймінгу до благодійного сітілайта.' },
      facts: [
        { label: { en: 'Role', uk: 'Роль' }, value: { en: 'Brand designer and brand marketer', uk: 'Бренд-дизайнер і бренд-маркетолог' } },
        { label: { en: 'Tools', uk: 'Інструменти' }, value: same('Illustrator · Photoshop · Figma · Trello') },
      ],
      points: [
        { mark: 'green', text: { en: 'Research: stakeholder interviews, competitor brand audit, audience interviews and surveys, personas, brand positioning, moodboard', uk: 'Дослідження: інтерв’ю з власниками, аудит брендів конкурентів, інтерв’ю й опитування аудиторії, персони, позиціонування бренду, мудборд' } },
        { mark: 'ink', text: { en: 'Name and brand concept', uk: 'Назва й концепція бренду' } },
        { mark: 'green', text: { en: 'Logobook', uk: 'Логобук' } },
        { mark: 'ink', text: { en: 'Design system', uk: 'Дизайн-система' } },
        { mark: 'green', text: { en: 'Campaigns on screen and on the street', uk: 'Кампанії на екрані й на вулиці' } },
        { mark: 'ink', text: { en: 'Merch', uk: 'Мерч' } },
      ],
    },
    {
      kind: 'my-eco-pharmacy-research',
      name: { en: 'Research', uk: 'Дослідження' },
      label: { en: 'Research · 2021', uk: 'Дослідження · 2021' },
      heading: { en: 'What makes a pharmacy feel like mine.', uk: 'Що робить аптеку моєю.' },
      text: { en: 'Interviews with the owners, other pharmacy brands, and interviews and surveys with clients: why they choose a pharmacy and trust it.', uk: 'Інтерв’ю з власниками, бренди інших аптек, інтерв’ю й опитування клієнтів: чому вони обирають аптеку й довіряють їй.' },
      group: { en: 'What went into the brand', uk: 'Що з цього пішло в бренд' },
      points: [
        { mark: 'green', text: { en: 'A name every client can call their own', uk: 'Назва, яку кожен клієнт може назвати своєю' } },
        { mark: 'orange', text: { en: 'Sustainability as a structure, not a slogan', uk: 'Сталість як структура, а не гасло' } },
        { mark: 'green', text: { en: 'A mark that joins medicine and nature: a capsule that grows leaves', uk: 'Знак, що поєднує медицину й природу: капсула, з якої ростуть листки' } },
        { mark: 'orange', text: { en: 'Calm green for trust, warm orange for openness', uk: 'Спокійний зелений для довіри, теплий помаранчевий для відкритості' } },
      ],
      band: { en: 'Every touchpoint carries one idea: care for people and nature.', uk: 'Кожна точка контакту несе одну ідею: турботу про людей і природу.' },
    },
    {
      kind: 'my-eco-pharmacy-concept',
      name: { en: 'The concept', uk: 'Концепт' },
      label: { en: 'The concept', uk: 'Концепт' },
      heading: { en: 'A pharmacy built on sustainable development.', uk: 'Аптека, побудована на сталому розвитку.' },
      text: { en: 'Sustainability built into how the pharmacy actually runs: not a slogan but a structure.', uk: 'Сталість, вбудована в те, як аптека справді працює: не гасло, а структура.' },
      pillars: [
        { mark: 'green', number: '01', title: { en: 'Economy', uk: 'Економіка' }, text: { en: 'Responsibility in running the business and fair treatment of partners and clients.', uk: 'Відповідальність у веденні бізнесу та справедливе ставлення до партнерів і клієнтів.' } },
        { mark: 'orange', number: '02', title: { en: 'Environment', uk: 'Довкілля' }, text: { en: 'Ecological awareness, a smaller footprint and support for a healthy way of living.', uk: 'Екологічна свідомість, менший вплив на природу та підтримка здорового способу життя.' } },
        { mark: 'green', number: '03', title: { en: 'Society', uk: 'Соціум' }, text: { en: 'Tolerance, care for people and strengthening the health of the community.', uk: 'Толерантність, турбота про людей і зміцнення здоров’я громади.' } },
      ],
      band: { en: 'Every pillar leads to one outcome: sustainable development.', uk: 'Кожна опора веде до одного результату: сталого розвитку.' },
    },
    {
      kind: 'my-eco-pharmacy-mark',
      name: { en: 'The mark', uk: 'Знак' },
      label: { en: 'The mark', uk: 'Знак' },
      heading: { en: 'A capsule that grows leaves.', uk: 'Капсула, що проростає листям.' },
      // The logo, enlarged in a window on the capsule: a close-up drawn by the style sheet, with its name.
      closeUp: { en: 'The capsule with two leaves inside, enlarged from the logo', uk: 'Капсула з двома листками всередині, збільшена з логотипа' },
      parts: [
        { title: { en: 'Capsule', uk: 'Капсула' }, text: { en: 'Medicine and trust', uk: 'Ліки й довіра' } },
        { title: { en: 'Leaves', uk: 'Листя' }, text: { en: 'Nature, the organic', uk: 'Природа, органічність' } },
      ],
      nameLabel: { en: 'The name', uk: 'Назва' },
      // The words of the name stay Ukrainian on both pages (marked lang="uk").
      words: [
        { word: 'Моя', colour: 'green', lead: { en: '“My”:', uk: 'Особиста причетність:' }, text: { en: 'every client can say, this is my pharmacy.', uk: 'кожен клієнт може сказати: це моя аптека.' } },
        { word: 'Еко', colour: 'green', lead: { en: '“Eco”:', uk: 'Сталість:' }, text: { en: 'sustainability in practice.', uk: 'на практиці.' } },
        { word: 'Аптека', colour: 'orange', lead: { en: '“Pharmacy”:', uk: 'Довіра:' }, text: { en: 'trust and professionalism.', uk: 'надійність і професіоналізм.' } },
      ],
    },
    {
      kind: 'my-eco-pharmacy-colour',
      name: { en: 'Colour and type', uk: 'Колір і шрифт' },
      label: { en: 'Colour and type', uk: 'Колір і шрифт' },
      heading: { en: 'Living green, energetic orange, clean white.', uk: 'Живий зелений, енергійний помаранч, чистий білий.' },
      swatches: [
        { colour: 'green', label: { en: 'Green · #4F8A2C', uk: 'Зелений · #4F8A2C' }, text: { en: 'Nature, life and harmony: trust, calm and health.', uk: 'Природа, життя й гармонія: довіра, спокій і здоров’я.' } },
        { colour: 'orange', label: { en: 'Orange · #FB5410', uk: 'Помаранч · #FB5410' }, text: { en: 'Energy and optimism: openness and warmth.', uk: 'Енергія й оптимізм: відкритість і тепло.' } },
        { colour: 'white', label: { en: 'White · #FCFCFC', uk: 'Білий · #FCFCFC' }, text: { en: 'Cleanliness, simplicity and transparency.', uk: 'Чистота, простота й прозорість.' } },
      ],
      type: { label: { en: 'Type · Nunito', uk: 'Шрифт · Nunito' }, text: { en: 'Rounded, friendly, reliable. Clear at small sizes on screen and in print.', uk: 'Округлий, дружній, надійний. Чіткий на малих розмірах на екрані й у друці.' } },
      logo: LOGO_ONE_COLOUR,
      alt: { en: 'The logo in one colour on brand green', uk: 'Одноколірний логотип на брендовому зеленому' },
    },
    application({
      picture: 'landing', file: 'landing.jpg', edge: 'green',
      title: { en: 'Landing page', uk: 'Лендинг' },
      text: { en: 'The identity on screen.', uk: 'Айдентика на екрані.' },
      alt: { en: 'The landing page on a laptop', uk: 'Лендинг на ноутбуці' },
    }),
    application({
      picture: 'sign', file: 'sign.jpg', edge: 'orange',
      title: { en: 'Illuminated sign', uk: 'Світлова вивіска' },
      text: { en: 'A round shop sign with the emblem.', uk: 'Кругла вивіска аптеки з емблемою.' },
      alt: { en: 'An illuminated round shop sign with the emblem', uk: 'Кругла світлова вивіска з емблемою' },
    }),
    application({
      picture: 'citylight', file: 'citylight.jpg', edge: 'green',
      title: { en: 'Recruitment citylight', uk: 'Сітілайт для найму' },
      text: { en: 'A digital citylight inviting pharmacists to join.', uk: 'Цифровий сітілайт, що запрошує фармацевтів у команду.' },
      alt: { en: 'A digital citylight inviting pharmacists to join', uk: 'Цифровий сітілайт, що запрошує фармацевтів у команду' },
    }),
    application({
      picture: 'charity', file: 'charity.jpg', edge: 'orange',
      title: { en: 'Charity campaign', uk: 'Благодійна кампанія' },
      text: { en: 'With the Serhiy Prytula Foundation: ₴5 from every pack to Ukraine’s defenders.', uk: 'Разом із Фондом Сергія Притули: 5 ₴ з кожної упаковки на Сили оборони України.' },
      alt: { en: 'A charity citylight at a bus stop', uk: 'Благодійний сітілайт на зупинці' },
    }),
    {
      // Three close-ups of one photo, drawn by the style sheet, each named.
      kind: 'my-eco-pharmacy-merch',
      name: { en: 'Tote, mug, eco-bag', uk: 'Шопер, чашка, екопакет' },
      label: APPLICATIONS,
      edge: 'green',
      items: [
        { picture: 'tote', name: { en: 'Tote bag with the logo', uk: 'Шопер з логотипом' } },
        { picture: 'mug', name: { en: 'Mug with the logo', uk: 'Чашка з логотипом' } },
        { picture: 'bag', name: { en: 'Paper eco-bag with the logo', uk: 'Паперовий екопакет з логотипом' } },
      ],
      title: { en: 'Tote, mug, eco-bag', uk: 'Шопер, чашка, екопакет' },
      text: { en: '“Plastic? No, thanks!” Sustainability carried into everyday objects.', uk: '«Пластик? Ні, дякую!» Сталість у щоденних речах.' },
    },
    {
      kind: 'end',
      name: { en: 'The full case', uk: 'Повний кейс' },
      points: [
        { en: 'The concept: a pharmacy built on sustainable development', uk: 'Концепт: аптека, побудована на сталому розвитку' },
        { en: 'Naming and the logo', uk: 'Неймінг і логотип' },
        { en: 'Colour and typography', uk: 'Колір і типографіка' },
        { en: 'Clear space, minimum size and one-colour versions', uk: 'Охоронне поле, мінімальний розмір і одноколірні версії' },
        { en: 'Backgrounds and forbidden variations', uk: 'Фони й заборонені варіації' },
        { en: 'Applications: on screen, on the street, on the shelf', uk: 'Застосування: на екрані, на вулиці, на полиці' },
      ],
    },
  ],
};
