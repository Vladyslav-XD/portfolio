// The Bookworm Community story: 10 slides, from the canvas boards bookworm-01 … -10 and their -ua twins.
// Texts, hidden names and image descriptions are the boards', in both languages.
// A slide's `kind` picks its template (src/components/story/); `name` is its hidden name. `mark` is one of the
// product's two colours: brown or orange.

const SCREENS = { en: 'Screens', uk: 'Екрани' };

/** A screenshot slide: one picture of public/assets/images/stories/bookworm-community/ and its caption. */
const screen = ({ file, heading, alt, caption, mark }) => ({
  kind: 'bookworm-community-screen', name: heading, label: SCREENS, heading,
  image: `/assets/images/stories/bookworm-community/${file}.jpg`, alt, caption, mark,
});

const same = (text) => ({ en: text, uk: text });

export const bookwormCommunity = {
  id: 'bookworm-community',
  slides: [
    {
      kind: 'bookworm-community-cover',
      name: { en: 'Cover', uk: 'Обкладинка' },
      label: { en: 'Kids book community · UX/UI · 2024', uk: 'Дитяча книжкова спільнота · UX/UI · 2024' },
      image: '/assets/images/stories/bookworm-community/cover.jpg',
      alt: { en: 'Bookworm Community illustration: a computer screen full of book shelves', uk: 'Ілюстрація Bookworm Community: екран комп’ютера, повний книжкових полиць' },
      title: same(['Bookworm', 'Community']),
      lead: { en: 'A safe, playful book community for kids aged 7–12, with parents close by.', uk: 'Безпечна ігрова книжкова спільнота для дітей 7–12 років, і батьки поруч.' },
    },
    {
      kind: 'bookworm-community-did',
      name: { en: 'What I did', uk: 'Що я зробив' },
      label: { en: 'What I did · 2024', uk: 'Що я зробив · 2024' },
      heading: { en: 'Research with kids, design for kids and parents.', uk: 'Дослідження з дітьми, дизайн для дітей і батьків.' },
      facts: [
        { label: { en: 'Role', uk: 'Роль' }, value: { en: 'UX/UI designer', uk: 'UX/UI-дизайнер' } },
        { label: { en: 'Platform', uk: 'Платформа' }, value: { en: 'Web · responsive · 6 weeks', uk: 'Веб · адаптивний · 6 тижнів' } },
        { label: { en: 'Tools', uk: 'Інструменти' }, value: same('Figma · Illustrator · Photoshop · Google Forms · SimilarWeb · Trello') },
      ],
      points: [
        { mark: 'orange', text: { en: 'Survey and interviews with kids and parents, competitor analysis', uk: 'Опитування й інтерв’ю з дітьми та батьками, аналіз конкурентів' } },
        { mark: 'orange', text: { en: 'Personas, jobs to be done, a priority matrix', uk: 'Персони, jobs to be done, priority matrix' } },
        { mark: 'brown', text: { en: 'A customer journey map and user flows', uk: 'Customer journey map і user flows' } },
        { mark: 'orange', text: { en: 'Style guide and screens: home, discover, profile, sign-up, log-in, 404', uk: 'Стайлгайд і екрани: головна, пошук книжок, профіль, реєстрація, вхід, 404' } },
        { mark: 'brown', text: { en: 'Usability testing and the fixes that followed', uk: 'Usability testing і виправлення після нього' } },
      ],
    },
    {
      kind: 'bookworm-community-research',
      name: { en: 'Research', uk: 'Дослідження' },
      label: { en: 'Research · 2024', uk: 'Дослідження · 2024' },
      heading: { en: 'What kids and parents told me.', uk: 'Що мені розповіли діти й батьки.' },
      lead: { en: 'A survey of 25 families, interviews with kids aged 7–12 and their parents, and a competitor analysis.', uk: 'Опитування 25 родин, інтерв’ю з дітьми 7–12 років і їхніми батьками та аналіз конкурентів.' },
      // The quotes are the case page's own.
      people: [
        {
          mark: 'orange',
          label: { en: 'The young reader', uk: 'Юна читачка' },
          quote: { en: '“I want my own bookshelf with cool covers — and a badge every time I finish a book!”', uk: '«Хочу власну поличку з класними обкладинками — і бейдж щоразу, як дочитаю книжку!»' },
          who: { en: 'Sofia, 9', uk: 'Софія, 9' },
          need: { en: 'Wants: books for her age, her own shelf, badges.', uk: 'Хоче: книжки за віком, власну полицю, бейджі.' },
        },
        {
          mark: 'brown',
          label: { en: 'The gatekeeper', uk: '«Воротар»' },
          quote: { en: '“She loves stories, but I worry about what she finds online. I need to see what she reads and who she talks to.”', uk: '«Вона обожнює історії, але я хвилююся, що вона знайде онлайн. Мені треба бачити, що вона читає і з ким спілкується.»' },
          who: { en: 'Olena, parent', uk: 'Олена, мама' },
          need: { en: 'Needs: safe content, control over friends and chat, screen-time limits.', uk: 'Потрібно: безпечний контент, контроль над друзями й чатом, ліміти екранного часу.' },
        },
      ],
      band: {
        label: { en: 'So I designed for both', uk: 'Тому я проєктував для обох' },
        text: { en: 'Play for the reader, control for the parent.', uk: 'Гра для читачки, контроль для батьків.' },
      },
    },
    {
      kind: 'bookworm-community-what',
      name: { en: 'What it is', uk: 'Що це' },
      label: { en: 'What it is', uk: 'Що це' },
      heading: { en: 'A joyful place where kids fall in love with reading.', uk: 'Радісне місце, де діти закохуються в читання.' },
      points: [
        { mark: 'brown', title: { en: 'Discovery as play', uk: 'Пошук як гра' }, text: { en: 'Make discovery feel like play, tuned to a child’s age and interests.', uk: 'Зробити пошук книжок грою, підлаштованою під вік та інтереси дитини.' } },
        { mark: 'orange', title: { en: 'Easy for a 7-year-old', uk: 'Зрозуміло й семирічній дитині' }, text: { en: 'Design a friendly, colourful interface a 7-year-old can navigate alone.', uk: 'Дружній барвистий інтерфейс, у якому семирічна дитина впорається сама.' } },
        { mark: 'brown', title: { en: 'Safe by design', uk: 'Безпечно з самого початку' }, text: { en: 'Keep kids safe with moderation, privacy by default and parental controls.', uk: 'Берегти дітей: модерація, приватність за замовчуванням і батьківський контроль.' } },
        { mark: 'brown', title: { en: 'A love of reading', uk: 'Любов до читання' }, text: { en: 'Spark a love of reading through recommendations, badges and friendly goals.', uk: 'Розпалювати любов до читання через поради, бейджі й дружні цілі.' } },
      ],
      band: { en: 'Kids 7–12 · web, responsive · 6 weeks', uk: 'Діти 7–12 · веб, адаптивний · 6 тижнів' },
    },
    screen({
      file: 'home',
      heading: { en: 'Home', uk: 'Головна' },
      alt: { en: 'Home hero: Your next great adventure starts with a book', uk: 'Перший екран головної: «Your next great adventure starts with a book»' },
      caption: { en: 'A hero for kids, trending books this week and the safe-space pillars for parents.', uk: 'Перший екран для дітей, популярні книжки тижня й опори безпеки для батьків.' },
      mark: 'brown',
    }),
    screen({
      file: 'discover',
      heading: { en: 'Discover', uk: 'Пошук книжок' },
      alt: { en: 'Discover Amazing Books: search, genre filters and a grid of rated books', uk: 'Discover Amazing Books: пошук, фільтри жанрів і сітка книжок з оцінками' },
      caption: { en: 'Search and browse by genre; every book carries a community rating and the kid’s own.', uk: 'Пошук і жанри; у кожної книжки є оцінка спільноти й власна оцінка дитини.' },
      mark: 'orange',
    }),
    screen({
      file: 'profile',
      heading: { en: 'My profile', uk: 'Мій профіль' },
      alt: { en: 'Profile: Sofia K., her bookshelf and Book Buddies', uk: 'Профіль: Sofia K., її полиця й Book Buddies' },
      caption: { en: 'A personal bookshelf, books-read count and Book Buddies with achievement badges.', uk: 'Особиста полиця, лічильник прочитаного й Book Buddies з бейджами досягнень.' },
      mark: 'brown',
    }),
    screen({
      file: 'log-in',
      heading: { en: 'Log in', uk: 'Вхід' },
      alt: { en: 'Log in: social buttons, username and password, and a parent account link', uk: 'Вхід: кнопки соцмереж, логін і пароль та посилання на батьківський акаунт' },
      caption: { en: 'Social or username log-in, plus a separate door for a parent account.', uk: 'Вхід через соцмережі або логін, плюс окремий вхід для батьківського акаунта.' },
      mark: 'orange',
    }),
    screen({
      file: 'not-found',
      heading: { en: 'When a page is lost', uk: 'Коли сторінку не знайдено' },
      alt: { en: '404 page: Oops! Nothing here, with a rocket and a Fly me home button', uk: 'Сторінка 404: «Oops! Nothing here», ракета й кнопка «Fly me home»' },
      caption: { en: 'A playful empty state keeps young readers oriented and one tap from home.', uk: 'Грайливий порожній стан не дає юному читачеві загубитися: додому один дотик.' },
      mark: 'brown',
    }),
    {
      kind: 'end',
      name: { en: 'The full case', uk: 'Повний кейс' },
      points: [
        { en: 'Research with kids and their parents', uk: 'Дослідження з дітьми та їхніми батьками' },
        { en: 'Personas and jobs to be done', uk: 'Персони та jobs to be done' },
        { en: 'Prioritisation and the customer journey map', uk: 'Пріоритезація і customer journey map' },
        same('User flows'),
        { en: 'The style guide', uk: 'Стайлгайд' },
        { en: 'User testing and iteration', uk: 'Тестування з користувачами та ітерації' },
      ],
    },
  ],
};
