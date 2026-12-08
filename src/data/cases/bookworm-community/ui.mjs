// Bookworm Community case page: 09 (the style guide), 10 (user testing), 11 (the key screens), the call to action and
// the next project. The legacy page's texts, word for word, in both languages. The labels and the type specimen's
// names the legacy page had in English only got Ukrainian on 8 Dec 2026 (Vlad's answer; draft() until his proofread).

import { draft } from './intro.mjs';

const same = (text) => ({ en: text, uk: text });
// An image description the legacy page had in English only: its Ukrainian is new copy (rebuild step 4),
// approved by Vlad on 8 Dec 2026.
const added = (en, uk) => ({ en, uk });

export const style = {
  kicker: draft('09 / STYLE GUIDE', '09 / СТАЙЛГАЙД'),
  note: { en: 'The UI section opens with the system that holds it together', uk: 'Розділ UI відкривається системою, що його тримає' },
  title: { en: 'A warm system, built for young eyes.', uk: 'Тепла система — для юних очей.' },
  lead: {
    en: 'Before any screen, I fixed the building blocks — colour, type and components — so every page feels like the same friendly, safe place.',
    uk: 'Перед будь-яким екраном я зафіксував будівельні блоки — колір, типографіку й компоненти — щоб кожна сторінка відчувалась одним дружнім, безпечним місцем.',
  },
  // swatch: the product colour shown above each card.
  colours: [
    { swatch: 'brown', name: { en: 'Storybook Brown', uk: 'Книжковий коричневий' }, hex: '#5A2D1B', text: { en: 'Cosy and bookish — leather, wood, library shelves. Used for ink and headings; warm, never harsh black.', uk: 'Затишний і «книжковий» — шкіра, дерево, полиці. Для тексту й заголовків; теплий, а не різкий чорний.' } },
    { swatch: 'orange', name: { en: 'Honey Orange', uk: 'Медовий помаранчевий' }, hex: '#E08A12', text: { en: 'Playful and inviting — the “call to adventure”. Reserved for primary actions and rewards a child wants to tap.', uk: 'Ігривий й запрошливий — «поклик до пригоди». Лише для головних дій і нагород, які хочеться натиснути.' } },
    { swatch: 'cream', name: { en: 'Paper Cream', uk: 'Паперовий кремовий' }, hex: '#FFF8DB', text: { en: 'The page of a storybook — soft on young eyes, calm and non-clinical. Backdrop for almost everything.', uk: 'Сторінка казки — м’яка для юних очей, спокійна й не«лікарняна». Фон для майже всього.' } },
  ],
  why: {
    en: 'Why warm tones for a kids’ reading site? Warm browns and honey evoke storybooks, libraries and being read to — safety and comfort. Cold blues or stark white read as “app” or “school test”; warmth signals play and belonging, encouraging a child to come back.',
    uk: 'Чому теплі тони для дитячого сайту читання? Теплі коричневі й медові відтінки відсилають до казок, бібліотек і читання вголос — це безпека й комфорт. Холодні сині чи стерильно-білий читаються як «додаток» чи «контрольна»; тепло — це гра й причетність, що кличе дитину повертатися.',
  },
  type: {
    label: draft('TYPEFACE', 'ШРИФТ'),
    sample: 'Aa',
    face: 'Roboto',
    about: { en: 'Rounded, highly legible, friendly — easy for new readers.', uk: 'Округлий, дуже читабельний, дружній — легкий для початківців.' },
    // kind: the specimen's look (h1, h2, body, button).
    scale: [
      { kind: 'h1', name: draft('Heading 1', 'Заголовок 1'), size: '24 / 36' },
      { kind: 'h2', name: draft('Heading 2', 'Заголовок 2'), size: '20 / 28' },
      { kind: 'body', name: { en: 'Body — Regular', uk: 'Основний' }, size: '16 / 24' },
      { kind: 'button', name: draft('Button', 'Кнопка'), size: '16 / 24' },
    ],
  },
  components: {
    label: { en: 'COMPONENTS', uk: 'КОМПОНЕНТИ' },
    buttons: [{ kind: 'primary', text: { en: 'Start reading', uk: 'Почати читати' } }, { kind: 'outline', text: { en: 'My shelf', uk: 'Моя полиця' } }, { kind: 'disabled', text: { en: 'Disabled', uk: 'Неактивна' } }],
    search: { en: 'Search for a story…', uk: 'Шукай історію…' },
    tags: [{ kind: 'fantasy', text: { en: 'Fantasy', uk: 'Фентезі' } }, { kind: 'animals', text: { en: 'Animals', uk: 'Тварини' } }, { kind: 'adventure', text: { en: 'Adventure', uk: 'Пригоди' } }, { kind: 'mystery', text: { en: 'Mystery', uk: 'Детектив' } }],
    book: { title: { en: 'The Dragon’s Library', uk: 'Бібліотека Дракона' }, by: { en: 'by E. Marlow · Age 8+', uk: 'E. Marlow · 8+' } },
  },
};

export const testing = {
  kicker: draft('10 / USER TESTING & ITERATION', '10 / ТЕСТУВАННЯ З КОРИСТУВАЧАМИ ТА ІТЕРАЦІЇ'),
  title: { en: 'Testing turned feedback into fixes.', uk: 'Тестування перетворило фідбек на правки.' },
  lead: {
    en: 'Testing sessions probed navigation, readability and access to core features. Each issue became a targeted change — here are the ones that mattered most.',
    uk: 'Сесії тестування перевіряли навігацію, читабельність і доступ до ключових фіч. Кожна проблема стала точковою зміною — ось найважливіші.',
  },
  rows: [
    { page: { en: 'Homepage', uk: 'Головна' }, problem: { en: 'Problem: the “Fall into Reading” banner overshadowed key sections; navigation lacked contrast.', uk: 'Проблема: банер «Fall into Reading» затінював ключові секції; навігації бракувало контрасту.' }, fix: { en: 'Fix: shrank the banner into a rotating carousel and raised nav contrast.', uk: 'Рішення: зменшив банер у карусель і підвищив контраст навігації.' } },
    { page: { en: 'Sign up', uk: 'Реєстрація' }, problem: { en: 'Problem: a long single-page form felt overwhelming; required vs optional fields were unclear.', uk: 'Проблема: довга форма на одній сторінці перевантажувала; неясно, які поля обов’язкові.' }, fix: { en: 'Fix: split into steps, labelled required fields, added “Sign up with email”.', uk: 'Рішення: розбив на кроки, позначив обов’язкові поля, додав «Sign up with email».' } },
    { page: { en: 'Login', uk: 'Вхід' }, problem: { en: 'Problem: the login button was small with no password-recovery and no error feedback.', uk: 'Проблема: мала кнопка входу, без відновлення пароля й без помилок.' }, fix: { en: 'Fix: larger high-contrast button, “Forgot password?” link, real-time validation.', uk: 'Рішення: більша контрастна кнопка, «Forgot password?», валідація в реальному часі.' } },
    { page: { en: 'Profile', uk: 'Профіль' }, problem: { en: 'Problem: “Edit profile” was hard to find; “Currently reading” took too much space.', uk: 'Проблема: «Edit profile» важко знайти; «Currently reading» займав забагато місця.' }, fix: { en: 'Fix: promoted “Edit profile” with an icon; made book lists a scrollable strip.', uk: 'Рішення: виділив «Edit profile» іконкою; списки книжок зробив стрічкою.' } },
    { page: same('404'), problem: { en: 'Problem: playful but with no clear way back and no search.', uk: 'Проблема: грайлива, але без чіткого шляху назад і пошуку.' }, fix: { en: 'Fix: added a prominent “Go back home” button and a search bar.', uk: 'Рішення: додав помітну кнопку «Go back home» і пошук.' } },
  ],
};

// tone: the label's colour (red, blue, ink) or the colour of the line under it (amber, green, magenta; K5).
export const screens = {
  kicker: draft('11 / KEY SCREENS', '11 / КЛЮЧОВІ ЕКРАНИ'),
  note: { en: 'Shown in the product’s own visual language', uk: 'У власній візуальній мові продукту' },
  title: { en: 'The product, screen by screen.', uk: 'Продукт, екран за екраном.' },
  list: [
    { tone: 'red', label: { en: '01 · HOME', uk: '01 · ГОЛОВНА' }, text: { en: 'Landing — hero, trending books this week, and the “safe space” pillars for parents.', uk: 'Лендінг — герой, популярні книжки тижня та стовпи безпеки для батьків.' }, url: 'bookwormcommunity.com/', file: 'bw-home.webp', alt: added('Bookworm — HOME', 'Bookworm: головна') },
    { tone: 'blue', label: { en: '02 · DISCOVER', uk: '02 · ПОШУК' }, text: { en: 'Search and browse by genre; every book carries a community rating and the kid’s own rating.', uk: 'Пошук і перегляд за жанром; кожна книжка має оцінку спільноти та власну оцінку дитини.' }, url: 'bookwormcommunity.com/discover', file: 'bw-discover.webp', alt: added('Bookworm — DISCOVER', 'Bookworm: пошук книжок') },
    { tone: 'amber', label: { en: '03 · MY PROFILE', uk: '03 · ПРОФІЛЬ' }, text: { en: 'Personal bookshelf, books-read count, currently reading, and Book Buddies with achievement badges.', uk: 'Особиста полиця, лічильник прочитаного, поточна книжка та друзі з бейджами досягнень.' }, url: 'bookwormcommunity.com/profile', file: 'bw-profile.webp', alt: added('Bookworm — MY PROFILE', 'Bookworm: мій профіль') },
    { tone: 'green', label: { en: '04 · SIGN UP', uk: '04 · РЕЄСТРАЦІЯ' }, text: { en: 'Create an account via social or email, with a clear terms gate before joining.', uk: 'Реєстрація через соцмережі або email, з обов’язковою згодою з умовами.' }, url: 'bookwormcommunity.com/signup', file: 'bw-signup.webp', alt: added('Bookworm — SIGN UP', 'Bookworm: реєстрація') },
    { tone: 'magenta', label: { en: '05 · LOG IN', uk: '05 · ВХІД' }, text: { en: 'Quick return — social or username, plus a separate door for a parent account.', uk: 'Швидкий вхід — соцмережі або логін, плюс окремий вхід для батьківського акаунта.' }, url: 'bookwormcommunity.com/login', file: 'bw-login.webp', alt: added('Bookworm — LOG IN', 'Bookworm: вхід') },
    { tone: 'ink', label: { en: '06 · 404 STATE', uk: '06 · СТАН 404' }, text: { en: 'A playful empty state keeps young readers oriented and one tap from home.', uk: 'Грайливий порожній стан тримає юного читача зорієнтованим — і за один тап від дому.' }, url: 'bookwormcommunity.com/oops', file: 'bw-404.webp', alt: added('Bookworm — 404 STATE', 'Bookworm: стан 404') },
  ],
};

export const cta = {
  kicker: { en: 'LIKE WHAT YOU SEE?', uk: 'СПОДОБАЛОСЬ?' },
  title: { en: 'Let’s build your product next.', uk: 'Зробімо твій продукт наступним.' },
  start: { en: 'Start a project →', uk: 'Почати проєкт →' },
};

// The next case study, as the legacy page's card names it.
export const next = { label: { en: 'NEXT PROJECT', uk: 'НАСТУПНИЙ ПРОЄКТ' }, page: 'race-planner', name: 'Race Planner' };
