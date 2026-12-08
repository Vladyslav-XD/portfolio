// Mocktail Finder case page: section 03 (from the course project to the App Store, a timeline), the four numbers and
// section 04 (my role). The legacy page's texts, word for word, in both languages. J11 (Vlad): the number of releases
// names version 1.2 as the story does ("App Store releases: 1.0 · 1.1 · 1.2").

export const course = {
  kicker: { en: '03 / FROM COURSE PROJECT TO APP STORE', uk: '03 / ВІД КУРСОВОГО ПРОЄКТУ ДО APP STORE' },
  title: { en: 'A working app is not a product. Fourteen days closed the gap.', uk: 'Робочий застосунок — ще не продукт. Чотирнадцять днів закрили цю різницю.' },
  lead: {
    en: 'The course gave me a working app. The release asked for everything a course doesn’t check: real content, real data handling, real review.',
    uk: 'Курс дав мені робочий застосунок. Реліз вимагав усього, що курс не перевіряє: справжнього контенту, справжньої роботи з даними, справжнього рев’ю.',
  },
  // `dot`: the colour of the stage's square on the line (`next`: an open, dashed one); `done` marks the approval.
  stages: [
    {
      dot: 'red',
      date: { en: '2026 · COURSE', uk: '2026 · КУРС' },
      title: { en: 'Course project', uk: 'Курсовий проєкт' },
      text: { en: 'Designed and built as my final project for a React Native course: research, user goals, flows, a UI system and a working app.', uk: 'Спроєктував і зібрав як фінальний проєкт курсу React Native: дослідження, цілі користувача, флоу, UI-система й робочий застосунок.' },
      steps: { en: 'Research · User goals · User flows · Architecture · UI system · Prototype · Build · Testing · Optimisation', uk: 'Дослідження · Цілі · Флоу · Архітектура · UI-система · Прототип · Збірка · Тестування · Оптимізація' },
    },
    {
      dot: 'yellow',
      date: { en: '8 SEP', uk: '8 ВЕР' },
      title: { en: 'Release audit', uk: 'Аудит перед релізом' },
      text: { en: 'What separated a course project from a product: template app config, the default icon, a test API key, data kept only in memory, mixed languages, a 5.5-second splash, no retry when the network failed.', uk: 'Що відділяло курсовий проєкт від продукту: шаблонна конфігурація, стандартна іконка, тестовий API-ключ, дані лише в пам’яті, змішані мови, 5,5-секундний сплеш, жодного повтору при збої мережі.' },
    },
    {
      dot: 'blue',
      date: { en: '9–13 SEP', uk: '9–13 ВЕР' },
      title: { en: 'Release preparation', uk: 'Підготовка до релізу' },
      text: { en: 'Data saved on the device, a new icon and splash, English copy throughout, safe areas and keyboard handling, error states with “Try again”, a shorter splash, a clean share format.', uk: 'Дані зберігаються на пристрої, нова іконка й сплеш, увесь текст англійською, безпечні зони й робота з клавіатурою, стани помилок із «Спробувати ще», коротший сплеш, чистий формат поширення.' },
    },
    {
      dot: 'ink',
      date: { en: '15 SEP', uk: '15 ВЕР' },
      title: { en: 'TestFlight on my iPhone', uk: 'TestFlight на моєму iPhone' },
      text: { en: 'Every card had the same subtitle, and the “100+ drinks” in the copy wasn’t true. I rewrote the copy, built character tags from the ingredients, made the filters real and added photos to your own recipes. Submitted for review.', uk: 'Усі картки мали однаковий підзаголовок, а «100+ напоїв» у тексті не відповідало дійсності. Я переписав тексти, зібрав теги характеру з інгредієнтів, зробив фільтри справжніми й додав фото до власних рецептів. Відправив на рев’ю.' },
    },
    {
      dot: 'red',
      date: { en: '16 SEP', uk: '16 ВЕР' },
      title: { en: 'App Review asks for more', uk: 'App Review просить більше' },
      text: { en: 'Common for new developer accounts. I answered the same day with a 3-minute screen recording from the iPhone and a written walkthrough.', uk: 'Звична річ для нових акаунтів розробника. Я відповів того ж дня: 3-хвилинний запис екрана з iPhone і письмовий покроковий опис.' },
    },
    {
      dot: 'teal',
      done: true,
      date: { en: '22 SEP', uk: '22 ВЕР' },
      title: { en: 'Approved', uk: 'Схвалено' },
      text: { en: 'Version 1.0 released in 173 countries and regions.', uk: 'Версія 1.0 вийшла в 173 країнах і регіонах.' },
    },
    {
      dot: 'next',
      date: { en: '24 SEP', uk: '24 ВЕР' },
      title: { en: 'Version 1.1 released', uk: 'Версію 1.1 випущено' },
      text: { en: 'New photos for every drink, the camera for recipe photos, edit and delete for your own recipes, and the app remembers light, dark or system theme.', uk: 'Нові фото для кожного напою, камера для фото рецептів, редагування й видалення власних рецептів, а застосунок пам’ятає світлу, темну чи системну тему.' },
    },
  ],
};

// The four numbers under the timeline; `tone`: the tile's ground.
export const numbers = [
  { tone: 'blue', value: '14', text: { en: 'DAYS FROM AUDIT TO APP STORE', uk: 'ДНІВ ВІД АУДИТУ ДО APP STORE' } },
  { tone: 'surface', value: '173', text: { en: 'COUNTRIES AND REGIONS', uk: 'КРАЇНИ Й РЕГІОНИ' } },
  // J11: three releases, named as the story names them (the legacy page counted 2 RELEASES, before 1.2).
  { tone: 'surface', value: '3', text: { en: 'APP STORE RELEASES: 1.0 · 1.1 · 1.2', uk: 'РЕЛІЗИ В APP STORE: 1.0 · 1.1 · 1.2' } },
  { tone: 'yellow', value: '0', text: { en: 'PERSONAL DATA COLLECTED', uk: 'ЗІБРАНИХ ПЕРСОНАЛЬНИХ ДАНИХ' } },
];

export const role = {
  kicker: { en: '04 / MY ROLE: DESIGN ENGINEER', uk: '04 / МОЯ РОЛЬ: ДИЗАЙН-ІНЖЕНЕР' },
  title: { en: 'One person, from research to release.', uk: 'Одна людина — від дослідження до релізу.' },
  leads: [
    { en: 'I worked with Claude, Anthropic’s AI, as a build partner: Claude Code for the code, Cowork for release operations and QA, Claude Design for the App Store screenshots.', uk: 'Я працював із Claude, ШІ від Anthropic, як із партнером зі збірки: Claude Code — для коду, Cowork — для релізних операцій і QA, Claude Design — для скріншотів App Store.' },
    { en: 'I owned the product decisions, the UX and the UI, reviewed and tested every change on the device, and ran the release myself: the Apple Developer account, the App Store Connect listing, the privacy answers and App Review.', uk: 'Продуктові рішення, UX і UI були на мені; кожну зміну я переглядав і тестував на пристрої, а реліз провів сам: акаунт Apple Developer, сторінка в App Store Connect, відповіді про приватність і App Review.' },
  ],
  // `tone`: the ground of the card's head.
  cards: [
    { tone: 'red', title: { en: 'Product', uk: 'Продукт' }, items: [
      { en: 'Scope for 1.0 vs 1.1.', uk: 'Обсяг 1.0 проти 1.1.' },
      { en: 'Honest content: no inflated claims.', uk: 'Чесний контент: жодних роздутих обіцянок.' },
      { en: 'Private by default: no account, no data collected.', uk: 'Приватність за замовчуванням: без акаунта, без збору даних.' },
    ] },
    { tone: 'blue', title: { en: 'Design', uk: 'Дизайн' }, items: [
      { en: 'UI system in light and dark.', uk: 'UI-система у світлій і темній темах.' },
      { en: 'Flows and states; App Store screenshots.', uk: 'Флоу й стани; скріншоти для App Store.' },
      { en: 'Drink photos in one studio style, generated from my own brief.', uk: 'Фото напоїв в одному студійному стилі, згенеровані за моїм брифом.' },
    ] },
    { tone: 'yellow', title: { en: 'Build', uk: 'Збірка' }, items: [
      { en: 'React Native and TypeScript app; on-device storage.', uk: 'Застосунок на React Native і TypeScript; зберігання на пристрої.' },
      { en: 'API integration with caching.', uk: 'Інтеграція з API і кешування.' },
      { en: 'Camera and photo library; a theme that persists.', uk: 'Камера й фотобібліотека; тема, що зберігається.' },
    ] },
    { tone: 'black', title: { en: 'Ship', uk: 'Реліз' }, items: [
      { en: 'Cloud builds; TestFlight tests on the iPhone.', uk: 'Хмарні збірки; тести в TestFlight на iPhone.' },
      { en: 'App Store Connect and App Review.', uk: 'App Store Connect і App Review.' },
      { en: 'Two releases in about two weeks.', uk: 'Два релізи приблизно за два тижні.' },
    ] },
  ],
};
