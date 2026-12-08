// Race Planner case page: 03 Research (four competitors and the gap), 04 User flow (three phases) and 05 The solution
// (four pillars). Texts are the legacy page's, word for word, in both languages. Decision 8 of rebuild step 4: the
// flow keeps "Telegram", as the 2024 design had it.

import { draft } from './intro.mjs';

const same = (text) => ({ en: text, uk: text });
const STRENGTH = { en: 'STRENGTH', uk: 'СИЛЬНО' };
const GAP = { en: 'GAP', uk: 'ПРОГАЛИНА' };

export const research = {
  kicker: draft('03 / RESEARCH · COMPETITOR ANALYSIS', '03 / ДОСЛІДЖЕННЯ · АНАЛІЗ КОНКУРЕНТІВ'),
  title: { en: 'I benchmarked the apps runners already use.', uk: 'Я порівняв застосунки, якими бігуни вже користуються.' },
  lead: {
    en: 'Before designing, I analysed leading event and activity apps across user experience, content, functionality and reviews — to find the gap none of them filled for runners.',
    uk: 'Перед дизайном я проаналізував провідні застосунки для подій та активностей за досвідом, контентом, функціоналом і відгуками — щоб знайти прогалину, яку жоден із них не закриває для бігунів.',
  },
  strength: STRENGTH,
  gapLabel: GAP,
  apps: [
    {
      name: same('Spocort'),
      who: { en: 'Athletes, coaches & fitness enthusiasts improving training and connecting with peers.', uk: 'Спортсмени, тренери й любителі фітнесу, що покращують тренування та спілкуються.' },
      strength: { en: 'Clear icons and imagery aid navigation.', uk: 'Зрозумілі іконки та зображення допомагають навігації.' },
      gap: { en: 'Interface feels overloaded for new users; event search and filtering need work.', uk: 'Інтерфейс перевантажений для новачків; пошук і фільтри подій потребують доопрацювання.' },
    },
    {
      name: same('Strava'),
      who: { en: 'Runners, cyclists & swimmers tracking workouts and competing with friends.', uk: 'Бігуни, велосипедисти й плавці, що відстежують тренування й змагаються з друзями.' },
      strength: { en: 'Intuitive, map-based design with detailed analytics and clean visuals.', uk: 'Інтуїтивний дизайн на основі карт із детальною аналітикою та чистим візуалом.' },
      gap: { en: 'Focused on individual activities, not events — limited event information.', uk: 'Сфокусований на індивідуальних активностях, а не подіях — обмаль інформації про забіги.' },
    },
    {
      name: same('AreaLive'),
      who: { en: 'Athletes & fans looking for live streams and sporting events.', uk: 'Спортсмени й фанати, що шукають трансляції та спортивні події.' },
      strength: { en: 'Effective event search by location; modern, appealing visuals.', uk: 'Ефективний пошук подій за локацією; сучасний привабливий візуал.' },
      gap: { en: 'Built for viewing, not participating; event info hard to navigate.', uk: 'Створений для перегляду, а не участі; інформацію про події складно опанувати.' },
    },
    {
      name: same('Eventbrite'),
      who: { en: 'General public booking events of all kinds, including sports.', uk: 'Широка аудиторія, що бронює події всіх типів, зокрема спортивні.' },
      strength: { en: 'Intuitive filtering by category, date and location; up-to-date content.', uk: 'Інтуїтивні фільтри за категорією, датою й локацією; актуальний контент.' },
      gap: { en: 'Running events aren’t a dedicated category; sport filters lack precision.', uk: 'Бігові події не виділені окремо; спортивні фільтри недостатньо точні.' },
    },
  ],
  gap: {
    en: 'The gap: none combine race discovery, in-app registration and runner motivation in one focused place. That became Race Planner’s wedge.',
    uk: 'Прогалина: жоден не поєднує пошук забігів, реєстрацію в застосунку та мотивацію бігуна в одному сфокусованому місці. Саме це стало нішею Race Planner.',
  },
};

const YES = { en: 'YES', uk: 'ТАК' };
const NO = { en: 'NO', uk: 'НІ' };

/*
 * The user flow: three phases, each a row of steps with an arrow between them. A step's `kind`: `ink` (dark box),
 * `magenta`, `blue` or `red` (coloured boxes), `outline` (a box with a hairline), `question` (yellow, with a
 * diamond), `branch` (YES and NO, each to a box), `via` (the three ways to authorise), `done` (the stamp).
 */
export const flow = {
  kicker: draft('04 / USER FLOW', '04 / ШЛЯХ КОРИСТУВАЧА'),
  title: { en: 'From “I want to run a race” to a confirmed spot.', uk: 'Від «хочу пробігти забіг» до підтвердженого місця.' },
  lead: {
    en: 'I mapped the full journey — discovery, registration and verification — including every decision and branch, so onboarding and event participation stay seamless.',
    uk: 'Я змапив увесь шлях — пошук, реєстрацію та верифікацію — з кожним рішенням і відгалуженням, щоб онбординг і участь у події лишались безшовними.',
  },
  phases: [
    {
      letter: 'A',
      tone: 'red',
      name: { en: 'DISCOVER', uk: 'ПОШУК' },
      steps: [
        { kind: 'ink', text: { en: 'Open app', uk: 'Відкрити застосунок' } },
        { kind: 'magenta', text: { en: 'Onboarding', uk: 'Онбординг' } },
        { kind: 'question', text: { en: 'Allow location?', uk: 'Дозвіл геолокації?' } },
        { kind: 'branch', yes: YES, no: NO, ifYes: { en: 'Event list near you', uk: 'Список подій поруч' }, ifNo: { en: 'Browse & filter', uk: 'Огляд і фільтр' } },
        { kind: 'outline', text: { en: 'Select event', uk: 'Обрати подію' } },
        { kind: 'blue', text: { en: 'Read event info', uk: 'Деталі події' } },
      ],
    },
    {
      letter: 'B',
      tone: 'blue',
      name: { en: 'REGISTER', uk: 'РЕЄСТРАЦІЯ' },
      steps: [
        { kind: 'ink', text: { en: 'Tap “Register”', uk: 'Натиснути «Реєстрація»' } },
        { kind: 'question', text: { en: 'Have an account?', uk: 'Є акаунт?' } },
        { kind: 'branch', yes: YES, no: NO, ifYes: { en: 'Pay & confirm', uk: 'Оплата й підтвердження' }, ifNo: { en: 'Create account', uk: 'Створити акаунт' } },
        { kind: 'via', text: { en: 'AUTHORISE VIA', uk: 'АВТОРИЗАЦІЯ ЧЕРЕЗ' }, ways: ['Telegram', 'Viber', 'SMS'] },
      ],
    },
    {
      letter: 'C',
      tone: 'magenta',
      name: { en: 'VERIFY & CONFIRM', uk: 'ВЕРИФІКАЦІЯ' },
      steps: [
        { kind: 'outline', text: { en: 'Enter phone', uk: 'Ввести телефон' } },
        { kind: 'question', text: { en: 'SMS code received?', uk: 'SMS-код отримано?' } },
        { kind: 'outline', text: { en: 'Enter SMS code', uk: 'Ввести SMS-код' } },
        { kind: 'question', text: { en: 'Code correct?', uk: 'Код вірний?' } },
        { kind: 'red', text: { en: 'Confirmation', uk: 'Підтвердження' }, tick: '✓' },
        // The stamp at the end follows the confirmation without an arrow, as on the legacy page.
        { kind: 'done', text: draft('DONE!', 'ГОТОВО!') },
      ],
    },
  ],
};

export const solution = {
  kicker: draft('05 / THE SOLUTION', '05 / РІШЕННЯ'),
  title: { en: ['Four pillars.', 'Discover, register, motivate, manage.'], uk: ['Чотири опори.', 'Знайти, зареєструвати, мотивувати, керувати.'] },
  lead: {
    en: 'Race Planner addresses every challenge with four connected jobs — so a runner always knows where discovery ends and registration begins.',
    uk: 'Race Planner закриває кожен виклик чотирма пов’язаними задачами — тож бігун завжди знає, де закінчується пошук і починається реєстрація.',
  },
  // `tone`: the colour of the number.
  pillars: [
    { tone: 'red', title: { en: 'Comprehensive Search', uk: 'Повний пошук' }, text: { en: 'Find races globally, tailored to distance, date, location and goals.', uk: 'Пошук забігів у світі за дистанцією, датою, локацією та цілями.' } },
    { tone: 'blue', title: { en: 'Simplified Registration', uk: 'Проста реєстрація' }, text: { en: 'Sign up directly in the app, with saved details and clear status.', uk: 'Реєстрація прямо в застосунку зі збереженими даними й чітким статусом.' } },
    { tone: 'magenta', title: { en: 'Personalised Motivation', uk: 'Персональна мотивація' }, text: { en: 'Achievements and progress tracking that keep the goal alive.', uk: 'Досягнення та відстеження прогресу, що тримають ціль живою.' } },
    { tone: 'ink', title: { en: 'Race Logistics', uk: 'Логістика забігу' }, text: { en: 'Budgeting and scheduling tools to manage travel and race day.', uk: 'Інструменти бюджету й розкладу для поїздки та дня старту.' } },
  ],
};
