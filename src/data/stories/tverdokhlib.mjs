// The Tverdokhlib Running Team story: 9 slides, from the canvas boards tverdokhlib-01 … -09 and their -ua twins.
// Texts, hidden names and image descriptions are the boards', in both languages. A slide's `kind` picks its
// template (src/components/story/); `name` is its hidden name. `alt` is the description of a slide's one <img>;
// pictures drawn by the style sheet (stories/tverdokhlib.css) carry theirs as `name`.

const same = (text) => ({ en: text, uk: text });
const APPLICATIONS = { en: 'Applications', uk: 'Застосування' };
const IN_MARK = { en: 'In the mark:', uk: 'У знаку:' };
const PICTURES = '/assets/images/stories/tverdokhlib';

/** The name of the cover's emblem button on one background (design fixes E14). */
const onBackground = (en, uk) => ({ en: `Emblem on ${en}. Tap to change the background.`, uk: `Емблема на ${uk}. Торкнись, щоб змінити фон.` });

/** A photo slide of the applications: the picture fills the space above its caption. */
const application = ({ picture, file, edge, title, text, alt, extra = {} }) => ({
  kind: 'tverdokhlib-application', name: title, label: APPLICATIONS, picture, image: `${PICTURES}/${file}`, alt, edge, title, text, ...extra,
});

export const tverdokhlib = {
  id: 'tverdokhlib',
  slides: [
    {
      kind: 'tverdokhlib-cover',
      name: same('Tverdokhlib Running Team'),
      label: { en: 'Brand identity · Logobook · 2024', uk: 'Бренд-айдентика · Логобук · 2024' },
      // A tap on the stage moves to the next background; the emblem for each is the style sheet's (design fixes E24).
      stage: [
        { state: 'chalk', name: onBackground('chalk', 'крейді') },
        { state: 'teal', name: onBackground('teal', 'бірюзі') },
        { state: 'orange', name: onBackground('orange', 'помаранчі') },
        { state: 'ink', name: onBackground('ink', 'чорному') },
      ],
      hint: { en: 'Tap the emblem', uk: 'Торкнись емблеми' },
      title: same(['Tverdokhlib', 'Running Team']),
      lead: { en: 'A complete identity for a running club: one emblem, from a stadium banner down to a profile avatar.', uk: 'Повна айдентика бігового клубу: одна емблема від банера на стадіоні до аватарки профілю.' },
    },
    {
      kind: 'tverdokhlib-did',
      name: { en: 'What I did', uk: 'Що я зробив' },
      label: { en: 'What I did · 2024', uk: 'Що я зробив · 2024' },
      heading: { en: 'One emblem, from a banner to an avatar.', uk: 'Одна емблема від банера до аватарки.' },
      facts: [
        { label: { en: 'Role', uk: 'Роль' }, value: { en: 'Brand identity designer', uk: 'Дизайнер айдентики' } },
        { label: { en: 'Tools', uk: 'Інструменти' }, value: same('Illustrator · Photoshop · Figma') },
      ],
      points: [
        { mark: 'teal', text: { en: 'Research: talks with the founders and the coach, other running clubs’ logos, references, audience interviews and surveys, brand positioning, moodboard', uk: 'Дослідження: розмови із засновниками й тренером, логотипи інших бігових клубів, референси, інтерв’ю й опитування аудиторії, позиціонування бренду, мудборд' } },
        { mark: 'orange', text: { en: 'Logo versions for different surfaces', uk: 'Версії логотипа для різних носіїв' } },
        { mark: 'teal', text: { en: 'Colour palette and typeface', uk: 'Палітра кольорів і шрифт' } },
        { mark: 'orange', text: { en: 'Logobook: clear space, minimum size, backgrounds, misuse', uk: 'Логобук: охоронне поле, мінімальний розмір, фони, неправильне використання' } },
        { mark: 'teal', text: { en: 'Kit and merch: tee, socks, club flag', uk: 'Форма й мерч: футболка, шкарпетки, клубний прапор' } },
      ],
    },
    {
      kind: 'tverdokhlib-research',
      name: { en: 'Research', uk: 'Дослідження' },
      label: { en: 'Research · 2024', uk: 'Дослідження · 2024' },
      heading: { en: 'What the research gave the mark.', uk: 'Що дослідження дало знаку.' },
      // Each card shows a close-up of the emblem (decorative): crop 1, 2 or 3 of the style sheet.
      cards: [
        { mark: 'teal', source: { en: '01 · Talks with the founders and the coach', uk: '01 · Розмови із засновниками й тренером' }, finding: { en: 'Heritage, perseverance, high standards.', uk: 'Спадщина, наполегливість, високі стандарти.' }, inMark: { en: 'the family name on the arc and the founding year.', uk: 'прізвище по дузі й рік заснування.' } },
        { mark: 'orange', source: { en: '02 · Other running clubs’ logos', uk: '02 · Логотипи інших бігових клубів' }, finding: { en: 'Stand apart with a real story.', uk: 'Вирізнитися справжньою історією.' }, inMark: { en: 'the 1994 finish, not a generic runner.', uk: 'фініш 1994 року, а не типовий бігун.' } },
        { mark: 'teal', source: { en: '03 · References: stadium, running track, athletics', uk: '03 · Референси: стадіон, бігова доріжка, легка атлетика' }, finding: { en: 'The shape of a stadium.', uk: 'Форма стадіону.' }, inMark: { en: 'lanes that loop around the runner.', uk: 'доріжки, що замикаються навколо бігуна.' } },
      ],
      inMarkLabel: IN_MARK,
    },
    {
      kind: 'tverdokhlib-mark',
      name: { en: 'The mark', uk: 'Знак' },
      label: { en: 'The mark · Helsinki, 1994', uk: 'Знак · Гельсінкі, 1994' },
      heading: { en: 'From the photograph to the emblem.', uk: 'Від фотографії до емблеми.' },
      // The photo is the slide's one <img> (`image`, described by `alt`); the silhouette and the emblem are drawn.
      image: `${PICTURES}/photo-1994.jpg`,
      alt: { en: 'Oleh Tverdokhlib at the finish, Helsinki, 1994', uk: 'Олег Твердохліб на фініші, Гельсінкі, 1994' },
      steps: [
        { picture: 'photo', caption: { en: 'Photo', uk: 'Фото' } },
        { picture: 'silhouette', name: { en: 'The runner traced to a silhouette', uk: 'Бігун, обведений у силует' }, caption: { en: 'Silhouette', uk: 'Силует' } },
        { picture: 'emblem', name: { en: 'The finished emblem', uk: 'Готова емблема' }, caption: { en: 'Emblem', uk: 'Емблема' } },
      ],
      parts: [
        { mark: 'teal', number: '01', title: { en: 'The name on the arc', uk: 'Назва по дузі' }, text: { en: 'Tverdokhlib Running Team along the outer oval.', uk: 'Tverdokhlib Running Team по зовнішньому овалу.' } },
        { mark: 'orange', number: '02', title: { en: 'The running track', uk: 'Бігова доріжка' }, text: { en: 'Lanes loop like a stadium: unity, the shared path.', uk: 'Доріжки замикаються, як на стадіоні: єдність і спільний шлях.' } },
        { mark: 'teal', number: '03', title: { en: 'The runner at the finish', uk: 'Бігун на фініші' }, text: { en: 'Oleh Tverdokhlib, the co-founder’s father, wins the 400 m hurdles at the 1994 European Championships in 48.06, a Ukrainian record.', uk: 'Олег Твердохліб, батько співзасновника, виграє 400 м з бар’єрами на чемпіонаті Європи 1994 за 48,06 с, рекорд України.' } },
        // "Since 2018" stays English: it is written on the emblem (design fixes E2).
        { mark: 'orange', number: '04', title: { en: '“Since 2018”', uk: '«Since 2018»' }, text: { en: 'Founding markers on the left and right.', uk: 'Позначки року заснування зліва й справа.' } },
      ],
    },
    {
      kind: 'tverdokhlib-colour',
      name: { en: 'Colour and type', uk: 'Колір і шрифт' },
      label: { en: 'Colour and type', uk: 'Колір і шрифт' },
      heading: { en: 'Track teal, lane orange, chalk.', uk: 'Бірюза доріжки, помаранч ліній, крейда.' },
      swatches: [
        { colour: 'teal', label: { en: 'Track teal · #188294', uk: 'Бірюза доріжки · #188294' }, text: { en: 'Stability and confidence: the cool morning air of the stadium.', uk: 'Стабільність і впевненість: прохолодне ранкове повітря стадіону.' } },
        { colour: 'orange', label: { en: 'Lane orange · #E25737', uk: 'Помаранч ліній · #E25737' }, text: { en: 'The colour of the track: energy, speed, acceleration.', uk: 'Колір доріжки: енергія, швидкість, прискорення.' } },
        { colour: 'chalk', label: { en: 'Chalk · #FEFEFE', uk: 'Крейда · #FEFEFE' }, text: { en: 'Clarity and structure: sharp type, the lightness after a long run.', uk: 'Чіткість і структура: гострий шрифт і легкість після довгого бігу.' } },
      ],
      type: { label: { en: 'Type · Space Grotesk', uk: 'Шрифт · Space Grotesk' }, text: { en: 'Clean, structured, modern. Legible at small sizes and in digital interfaces.', uk: 'Чистий, структурований, сучасний. Добре читається на малих розмірах і в цифрових інтерфейсах.' } },
      versions: [
        { picture: 'primary', name: { en: 'Primary emblem', uk: 'Основна емблема' }, caption: { en: 'Primary', uk: 'Основна' } },
        { picture: 'simplified', name: { en: 'Simplified emblem', uk: 'Спрощена емблема' }, caption: { en: 'Simplified', uk: 'Спрощена' } },
        { picture: 'compact', name: { en: 'Compact mark', uk: 'Компактний знак' }, caption: { en: 'Compact', uk: 'Компактна' } },
      ],
    },
    application({
      picture: 'tee', file: 'tee.jpg', edge: 'teal',
      title: { en: 'Ringer tee', uk: 'Футболка-рінгер' },
      text: { en: 'The primary emblem on the chest.', uk: 'Основна емблема на грудях.' },
      alt: { en: 'Ringer tee with the primary emblem on a running track', uk: 'Футболка-рінгер з основною емблемою на біговій доріжці' },
    }),
    application({
      picture: 'socks', file: 'socks.jpg', edge: 'orange',
      title: { en: 'Club socks', uk: 'Клубні шкарпетки' },
      text: { en: 'The compact mark on the cuff.', uk: 'Компактний знак на манжеті.' },
      alt: { en: 'Club socks with the compact mark on a running track', uk: 'Клубні шкарпетки з компактним знаком на біговій доріжці' },
    }),
    application({
      picture: 'instagram', file: 'instagram.webp', edge: 'teal',
      title: { en: 'One avatar, full recognition', uk: 'Один аватар, повне впізнавання' },
      text: { en: '@tverdokhlebteam: the circular mark stays legible down to a thumbnail.', uk: '@tverdokhlebteam: круглий знак читається навіть на мініатюрі.' },
      alt: { en: 'The club Instagram profile with the compact mark as the avatar', uk: 'Профіль клубу в Instagram з компактним знаком на аватарці' },
      // The avatar at four sizes (decorative pictures, with their sizes as labels).
      extra: { avatars: ['84 px', '54 px', '36 px', '22 px'] },
    }),
    {
      kind: 'end',
      name: { en: 'The full case', uk: 'Повний кейс' },
      points: [
        { en: 'The story behind the logo', uk: 'Історія за логотипом' },
        { en: 'Anatomy of the mark', uk: 'Анатомія знака' },
        { en: 'Clear space and minimum size', uk: 'Охоронне поле й мінімальний розмір' },
        { en: 'Colour and typography', uk: 'Колір і типографіка' },
        { en: 'Backgrounds and misuse', uk: 'Фони й неправильне використання' },
        { en: 'Applications: kit, walls, social', uk: 'Застосування: форма, стіни, соцмережі' },
      ],
    },
  ],
};
