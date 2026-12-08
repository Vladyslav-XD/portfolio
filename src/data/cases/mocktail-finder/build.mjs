// Mocktail Finder case page: sections 08 (decisions where design meets code), 09 (the stack) and 10 (the App Store
// listing), the call to action and the next project. The legacy page's texts, word for word, in both languages.

const same = (text) => ({ en: text, uk: text });
// An image description or hidden name the legacy page had in English only: its Ukrainian is new copy (rebuild step 4),
// approved by Vlad on 8 Dec 2026.
const added = (en, uk) => ({ en, uk });

const PROBLEM = { en: 'PROBLEM', uk: 'ПРОБЛЕМА' };
const DECISION = { en: 'DECISION', uk: 'РІШЕННЯ' };
const WHY = { en: 'WHY', uk: 'ЧОМУ' };

/** A decision: its number's colour (`yellow`: ink on a yellow mark, K5), its title, then its problem, decision, why. */
const call = (tone, title, ...texts) => ({ tone, title, rows: [PROBLEM, DECISION, WHY].map((name, index) => [name, texts[index]]) });

export const decisions = {
  kicker: { en: '08 / DECISIONS WHERE DESIGN MEETS CODE', uk: '08 / РІШЕННЯ НА СТИКУ ДИЗАЙНУ Й КОДУ' },
  title: { en: 'Small calls that decide how the app feels.', uk: 'Невеликі рішення, що визначають відчуття від застосунку.' },
  calls: [
    call('red', { en: 'Honest catalogue', uk: 'Чесний каталог' },
      { en: 'The copy promised “100+” drinks. The catalogue didn’t have them.', uk: 'Текст обіцяв «100+» напоїв. У каталозі їх не було.' },
      { en: 'Drop the count from the copy and put the value in quality: photos, tags, clear steps.', uk: 'Прибрати кількість із текстів і зробити цінністю якість: фото, теги, зрозумілі кроки.' },
      { en: 'A promise the user can check in a minute has to be true.', uk: 'Обіцянка, яку користувач перевірить за хвилину, має бути правдою.' }),
    call('blue', { en: 'Character tags', uk: 'Теги характеру' },
      { en: 'The list API returns only a name and a photo, so every card had the same placeholder subtitle.', uk: 'API списку повертає лише назву й фото, тож кожна картка мала однаковий підзаголовок-заглушку.' },
      { en: 'Derive tags (Iced, Citrus, Creamy, Sparkling…) from each drink’s ingredients.', uk: 'Виводити теги (Iced, Citrus, Creamy, Sparkling…) з інгредієнтів кожного напою.' },
      { en: 'The same tags power the filters, so one piece of data does two jobs.', uk: 'Ті самі теги живлять фільтри — одні дані виконують дві роботи.' }),
    call('yellow', { en: 'Three-state theme', uk: 'Тема з трьома станами' },
      { en: 'Light, dark and system are three states; the header has room for one button.', uk: 'Світла, темна й системна — це три стани, а в хедері місце для однієї кнопки.' },
      { en: 'A tap switches light/dark, press-and-hold goes back to following the iPhone, and a small dot shows system mode.', uk: 'Тап перемикає світлу/темну, довге натискання повертає до налаштувань iPhone, а маленька крапка показує системний режим.' },
      { en: 'A three-way tap would have made the everyday switch worse.', uk: 'Тристанний тап погіршив би щоденне перемикання.' }),
    call('ink', { en: 'Readable over any photo', uk: 'Читабельно поверх будь-якого фото' },
      { en: 'On recipe screens the status bar and titles sat on bright drink photos.', uk: 'На екранах рецептів статус-бар і заголовки лежали на яскравих фото напоїв.' },
      { en: 'A short dark fade under the status bar and an opaque sticky header.', uk: 'Коротке темне затемнення під статус-баром і непрозорий липкий хедер.' },
      { en: 'Text never depends on what the photo looks like.', uk: 'Текст ніколи не залежить від того, яке саме фото під ним.' }),
    call('red', { en: 'Camera without surprises', uk: 'Камера без сюрпризів' },
      { en: 'A permission prompt out of context feels like a trap, and a declined one is a dead end.', uk: 'Запит дозволу поза контекстом здається пасткою, а відхилений — глухим кутом.' },
      { en: 'One sheet (Take Photo / Choose from Library), a plain-language permission text, and a way to Settings if access was declined.', uk: 'Один лист (Take Photo / Choose from Library), зрозумілий текст дозволу й шлях до Налаштувань, якщо доступ відхилено.' },
      { en: 'The app asks only when you reach for the camera, and you can always recover.', uk: 'Застосунок питає лише тоді, коли ви тягнетеся до камери, і завжди є вихід.' }),
    call('blue', { en: 'Private by default', uk: 'Приватність за замовчуванням' },
      { en: 'A recipe app has no reason to know who you are.', uk: 'Рецептному застосунку нема потреби знати, хто ви.' },
      { en: 'No account, no ads, no analytics. Photos never leave the phone.', uk: 'Без акаунта, без реклами, без аналітики. Фото ніколи не покидають телефон.' },
      { en: 'The App Store label can honestly say “Data Not Collected”.', uk: 'Мітка в App Store може чесно казати «Data Not Collected».' }),
  ],
};

export const stack = {
  kicker: { en: '09 / STACK AND WHY', uk: '09 / СТЕК І ЧОМУ САМЕ ВІН' },
  title: { en: 'Each tool earns its place.', uk: 'Кожен інструмент — на своєму місці.' },
  tools: [
    { name: same('Expo SDK 54 + React Native 0.81'), text: { en: 'One codebase, cloud builds (EAS Build) and direct upload to App Store Connect (EAS Submit). No hand-maintained Xcode project.', uk: 'Одна кодова база, хмарні збірки (EAS Build) і пряме завантаження в App Store Connect (EAS Submit). Жодного Xcode-проєкту, який треба підтримувати вручну.' } },
    { name: same('TypeScript'), text: { en: 'Catches mistakes before a build reaches the phone.', uk: 'Ловить помилки ще до того, як збірка потрапить на телефон.' } },
    { name: same('Redux Toolkit + AsyncStorage'), text: { en: 'Favourites, your own recipes and the theme stay on the device. No backend, no accounts.', uk: 'Обране, власні рецепти й тема залишаються на пристрої. Без бекенду, без акаунтів.' } },
    { name: same('React Navigation'), text: { en: 'Three tabs, with the recipe, surprise and edit screens stacked on top.', uk: 'Три вкладки, а екрани рецепта, сюрпризу й редагування — стеком поверх.' } },
    { name: same('TheCocktailDB API (v2)'), text: { en: 'Curated drink data with a non-alcoholic filter. Recipe details are cached on the device for 30 days.', uk: 'Курована база напоїв із фільтром безалкогольних. Деталі рецептів кешуються на пристрої на 30 днів.' } },
    { name: same('expo-image-picker'), text: { en: 'The iOS photo picker hands the app only the chosen photo, so no library permission is needed. The camera asks for access only when used.', uk: 'Системний вибір фото iOS передає застосунку лише обране фото, тож доступ до бібліотеки не потрібен. Камера просить доступ лише під час використання.' } },
    { name: same('TestFlight · App Store Connect · GitHub · Vercel'), text: { en: 'Testing, release and source control. Vercel hosts this site, including the app’s privacy and support pages.', uk: 'Тестування, реліз і контроль версій. Vercel хостить цей сайт, зокрема сторінки приватності й підтримки застосунку.' } },
    { name: same('Claude Code · Cowork · Claude Design'), text: { en: 'AI tools for the code, release operations and the App Store screenshots.', uk: 'ШІ-інструменти для коду, релізних операцій і скриншотів App Store.' } },
  ],
};

export const store = {
  kicker: { en: '10 / ON THE APP STORE', uk: '10 / В APP STORE' },
  title: { en: 'Seven screenshots, one panorama.', uk: 'Сім скриншотів, одна панорама.' },
  lead: { en: 'The listing screenshots run edge to edge, so swiping through them reads as one continuous picture.', uk: 'Скриншоти сторінки йдуть край у край, тож гортання читається як одна суцільна картина.' },
  // The strip scrolls sideways on phones, so it takes the keyboard's focus and has a name.
  name: added('App Store screenshots', 'Скриншоти з App Store'),
  shots: [
    { file: 'mf11-store-01-hero.webp', alt: added('App Store screenshot 1: Real alcohol-free recipes, with photos', 'Скриншот 1 з App Store: справжні безалкогольні рецепти з фото') },
    { file: 'mf11-store-02-recipe.webp', alt: added('App Store screenshot 2: Ingredients and steps. Nothing else.', 'Скриншот 2 з App Store: інгредієнти й кроки. Більше нічого.') },
    { file: 'mf11-store-03-share.webp', alt: added('App Store screenshot 3: Share it in one tap', 'Скриншот 3 з App Store: поділись одним дотиком') },
    { file: 'mf11-store-04-favourites.webp', alt: added('App Store screenshot 4: Keep the ones you love', 'Скриншот 4 з App Store: зберігай улюблені') },
    { file: 'mf11-store-05-warm.webp', alt: added('App Store screenshot 5: Warm ones too', 'Скриншот 5 з App Store: теплі напої теж') },
    { file: 'mf11-store-06-add.webp', alt: added('App Store screenshot 6: Add your own, take or pick a photo', 'Скриншот 6 з App Store: додай свій рецепт, зніми або обери фото') },
    { file: 'mf11-store-07-theme.webp', alt: added('App Store screenshot 7: Light or dark. Your choice sticks.', 'Скриншот 7 з App Store: світла чи темна тема. Твій вибір зберігається.') },
  ],
  // The listing's facts; the last one on ink.
  chips: [
    { en: 'Free', uk: 'Безкоштовно' },
    same('4+'),
    { en: 'Food & Drink', uk: 'Їжа й напої' },
    { en: 'No account', uk: 'Без акаунта' },
    { en: 'No ads', uk: 'Без реклами' },
    same('Data Not Collected'),
  ],
  get: { en: 'Get it on the App Store ↗', uk: 'Завантажити в App Store ↗' },
};

export const cta = {
  kicker: { en: 'LIKE WHAT YOU SEE?', uk: 'СПОДОБАЛОСЬ?' },
  title: { en: 'Let’s build your product next.', uk: 'Зробімо твій продукт наступним.' },
  start: { en: 'Start a project →', uk: 'Почати проєкт →' },
};

// The next case study.
export const next = { label: { en: 'NEXT PROJECT', uk: 'НАСТУПНИЙ ПРОЄКТ' }, page: 'race-planner', name: 'Race Planner' };
