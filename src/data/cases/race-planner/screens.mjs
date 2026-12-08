// Race Planner case page: 06 Onboarding (a carousel of six screens), 07 Sign in, registration and recovery (two tabs
// of steps beside the screen of the chosen step), 08 Key screens (six phones in a row), the call to action and the
// next project. Texts are the legacy page's, word for word, in both languages; the steps of 07 are the ones the legacy
// page's script wrote.

import { draft } from './intro.mjs';

// An image description or hidden name the legacy page had in English only (or not at all): its Ukrainian is new copy
// (rebuild step 4), approved by Vlad on 8 Dec 2026.
const added = (en, uk) => ({ en, uk });

const APP_LANGUAGE = { en: 'Shown in the app’s own visual language', uk: 'У власній візуальній мові застосунку' };

export const onboarding = {
  kicker: draft('06 / ONBOARDING', '06 / ОНБОРДИНГ'),
  note: APP_LANGUAGE,
  previous: added('Previous', 'Попередній'),
  next: added('Next', 'Наступний'),
  // The name of a dot, before its number: "Slide 1".
  slide: added('Slide', 'Слайд'),
  slides: [
    { file: 'rp-s-welcome.webp', alt: added('Welcome', 'Ласкаво просимо'), title: { en: 'Welcome aboard', uk: 'Ласкаво просимо' }, text: { en: 'Your personal assistant for discovering and registering for races worldwide.', uk: 'Твій персональний асистент для пошуку й реєстрації на забіги по всьому світу.' } },
    { file: 'rp-s-find.webp', alt: added('Find race', 'Пошук забігу'), title: { en: 'Find your race', uk: 'Знайди свій забіг' }, text: { en: 'Search for races that suit you. Filter by distance, location, date and event type.', uk: 'Шукай забіги, що пасують саме тобі. Фільтри за дистанцією, локацією, датою та типом.' } },
    { file: 'rp-s-event.webp', alt: added('Event details', 'Деталі події'), title: { en: 'Know every detail', uk: 'Знай усі деталі' }, text: { en: 'Routes, entry conditions and reviews from other runners — all in one place.', uk: 'Маршрути, умови участі та відгуки інших бігунів — усе в одному місці.' } },
    { file: 'rp-s-signup.webp', alt: added('Quick sign up', 'Швидка реєстрація'), title: { en: 'Sign up in a tap', uk: 'Реєстрація в один тап' }, text: { en: 'Register for your favourite events in just a few taps. No hassle, just running.', uk: 'Реєструйся на улюблені події за кілька тапів. Жодних складнощів — лише біг.' } },
    { file: 'rp-s-season.webp', alt: added('Plan your season', 'Сплануй сезон'), title: { en: 'Plan your season', uk: 'Сплануй сезон' }, text: { en: 'Create a personal race calendar and get ready for new achievements.', uk: 'Створи персональний календар забігів і готуйся до нових досягнень.' } },
    { file: 'rp-s-splash.webp', alt: added('Your perfect run', 'Твій ідеальний забіг'), title: { en: 'Your perfect run', uk: 'Твій ідеальний забіг' }, text: { en: 'Just a tap away. Engaging animation and bold type reflect unstoppable momentum.', uk: 'Лише один тап. Жива анімація та сміливий шрифт передають невпинний рух.' } },
  ],
};

export const signIn = {
  kicker: draft('07 / SIGN IN, REGISTRATION & RECOVERY', '07 / ВХІД, РЕЄСТРАЦІЯ ТА ВІДНОВЛЕННЯ'),
  note: APP_LANGUAGE,
  title: { en: 'Effortless ways in — designed for the moments that usually break.', uk: 'Легкі способи увійти — для моментів, які зазвичай ламаються.' },
  lead: {
    en: 'Step through the real registration and recovery journeys — including incorrect-input states, so users always get immediate feedback.',
    uk: 'Пройди реальні сценарії реєстрації та відновлення — разом зі станами помилкового вводу, щоб користувач завжди отримував зворотний зв’язок.',
  },
  // Two journeys, each a tab with its steps; a step shows its screen (`screen`, the picture's name).
  journeys: [
    {
      id: 'reg',
      tab: { en: 'REGISTRATION', uk: 'РЕЄСТРАЦІЯ' },
      steps: [
        { screen: 'signin', title: { en: 'Sign in', uk: 'Вхід' }, text: { en: 'Email, password or social — Apple, Google or email.', uk: 'Email, пароль або соцмережі — Apple, Google чи email.' } },
        { screen: 'create', title: { en: 'Create account', uk: 'Створити акаунт' }, text: { en: 'Quick sign-up with email and password confirmation.', uk: 'Швидка реєстрація з email і підтвердженням пароля.' } },
        { screen: 'phone', title: { en: 'Confirm phone', uk: 'Підтвердити телефон' }, text: { en: 'Choose the country code and enter the phone number.', uk: 'Обери код країни та введи номер телефону.' } },
        { screen: 'code', title: { en: 'Enter SMS code', uk: 'Ввести SMS-код' }, text: { en: 'Enter the activation code sent to the phone.', uk: 'Введи код активації, надісланий на телефон.' } },
        { screen: 'codeerr', title: { en: 'Wrong-code state', uk: 'Стан «неправильний код»' }, text: { en: 'A clear inline error so users can recover instantly.', uk: 'Чітка інлайн-помилка, щоб користувач одразу виправився.' } },
        { screen: 'success', title: { en: 'Success', uk: 'Готово' }, text: { en: '“Welcome, Kenji!” — registration is complete.', uk: '«Welcome, Kenji!» — реєстрація завершена.' } },
      ],
    },
    {
      id: 'rec',
      tab: { en: 'PASSWORD RECOVERY', uk: 'ВІДНОВЛЕННЯ' },
      steps: [
        { screen: 'forgot', title: { en: 'Forgot password', uk: 'Відновлення пароля' }, text: { en: 'Enter the email associated with your account.', uk: 'Введи email, прив’язаний до акаунта.' } },
        { screen: 'checkemail', title: { en: 'Check email', uk: 'Перевір пошту' }, text: { en: 'Enter the code we sent to verify and reset.', uk: 'Введи код, який ми надіслали, щоб підтвердити й скинути.' } },
      ],
    },
  ],
  screens: [
    { name: 'signin', file: 'rp-r-signin.webp', alt: added('Sign in', 'Вхід') },
    { name: 'create', file: 'rp-r-create.webp', alt: added('Create account', 'Створити акаунт') },
    { name: 'phone', file: 'rp-r-phone.webp', alt: added('Confirm phone', 'Підтвердити телефон') },
    { name: 'code', file: 'rp-r-code.webp', alt: added('Enter SMS code', 'Ввести SMS-код') },
    { name: 'codeerr', file: 'rp-r-codeerr.webp', alt: added('Wrong code state', 'Стан «неправильний код»') },
    { name: 'success', file: 'rp-r-success.webp', alt: added('Registration successful', 'Реєстрацію завершено') },
    { name: 'forgot', file: 'rp-r-forgot.webp', alt: added('Forgot password', 'Відновлення пароля') },
    { name: 'checkemail', file: 'rp-r-checkemail.webp', alt: added('Check email', 'Перевір пошту') },
  ],
};

export const keyScreens = {
  kicker: draft('08 / KEY SCREENS', '08 / КЛЮЧОВІ ЕКРАНИ'),
  note: APP_LANGUAGE,
  title: { en: 'The product, at a glance.', uk: 'Продукт з першого погляду.' },
  lead: {
    en: 'Discovery, registration and personalised motivation — the screens that pitch Race Planner in seconds.',
    uk: 'Пошук, реєстрація та персональна мотивація — екрани, що презентують Race Planner за секунди.',
  },
  hint: { en: '↔ scroll to explore', uk: '↔ гортай, щоб переглянути' },
  // The row scrolls sideways, so it takes the keyboard's focus and has a name (the story's words for these screens).
  name: added('Key screens', 'Ключові екрани'),
  // `tone`: the colour of the number.
  screens: [
    { file: 'rp-k-home.webp', tone: 'red', alt: added('Discover races — home', 'Пошук забігів: головний екран'), title: { en: 'Find your perfect race', uk: 'Знайди свій ідеальний забіг' }, text: { en: 'Search and filter by distance, location and event type.', uk: 'Пошук і фільтри за дистанцією, локацією й типом події.' } },
    { file: 'rp-k-schedule.webp', tone: 'blue', alt: added('Schedule — upcoming events calendar', 'Розклад: календар найближчих подій'), title: { en: 'Stay organised', uk: 'Тримай усе під контролем' }, text: { en: 'A personal race calendar with reminders so you never miss a start.', uk: 'Персональний календар забігів із нагадуваннями, щоб не пропустити старт.' } },
    { file: 'rp-k-event.webp', tone: 'magenta', alt: added('Event details — London Marathon', 'Деталі події: Лондонський марафон'), title: { en: 'Know every detail', uk: 'Знай усі деталі' }, text: { en: 'Routes, entry conditions and reviews from other runners.', uk: 'Маршрути, умови участі та відгуки інших бігунів.' } },
    { file: 'rp-k-register.webp', tone: 'ink', alt: added('Register — tickets and entry', 'Реєстрація: квитки й участь'), title: { en: 'Fast event signup', uk: 'Швидка реєстрація на подію' }, text: { en: 'Register in-app and see exactly what your entry includes.', uk: 'Реєстрація прямо в застосунку — і чітко видно, що входить у пакет.' } },
    { file: 'rp-k-congrats.webp', tone: 'red', alt: added('Achievement — Marathon Master', 'Досягнення: Marathon Master'), title: { en: 'Achieve your goals', uk: 'Досягай своїх цілей' }, text: { en: 'Personalised milestones celebrate every finish line.', uk: 'Персональні віхи святкують кожну фінішну пряму.' } },
    { file: 'rp-k-achievements.webp', tone: 'blue', alt: added('Achievements — rewards collection', 'Досягнення: колекція нагород'), title: { en: 'Stay inspired', uk: 'Лишайся натхненним' }, text: { en: 'A growing collection of rewards keeps the motivation alive.', uk: 'Зростаюча колекція нагород тримає мотивацію живою.' } },
  ],
};

export const cta = {
  kicker: { en: 'LIKE WHAT YOU SEE?', uk: 'СПОДОБАЛОСЬ?' },
  title: { en: 'Let’s build your product next.', uk: 'Зробімо твій продукт наступним.' },
  start: { en: 'Start a project →', uk: 'Почати проєкт →' },
};

// The next case study.
export const next = { label: { en: 'NEXT PROJECT', uk: 'НАСТУПНИЙ ПРОЄКТ' }, page: 'language-course', name: 'Language Course Landing' };
