// The Race Planner story: 11 slides, from the canvas boards "Story · 08 · Race Planner" (race-planner-01 … -11 and
// their -ua twins). Texts, hidden names and image descriptions are the boards', in both languages.
// A slide's `kind` picks its template (src/components/story/); `name` is its hidden name.

const KEY_SCREENS = { en: 'Key screens', uk: 'Ключові екрани' };

/** A key screen: its picture in public/assets/images/stories/race-planner/, its title (the slide's name) and its line. */
const screen = (file, title, text, alt) => ({ kind: 'race-planner-screen', name: title, label: KEY_SCREENS, title, text, image: `/assets/images/stories/race-planner/${file}.jpg`, alt });

const same = (text) => ({ en: text, uk: text });

export const racePlanner = {
  id: 'race-planner',
  slides: [
    {
      kind: 'race-planner-cover',
      name: same('Race Planner'),
      meta: { en: 'Mobile app · UX/UI · Dec 2024', uk: 'Мобільний застосунок · UX/UI · грудень 2024' },
      image: '/assets/images/stories/race-planner/wordmark.jpg',
      alt: { en: 'Race Planner wordmark in magenta', uk: 'Логотип Race Planner пурпуровим кольором' },
      title: same('Race Planner'),
      lead: { en: 'A personal assistant for discovering and registering for running events worldwide.', uk: 'Особистий помічник, щоб знаходити бігові події по всьому світу й реєструватися на них.' },
    },
    {
      kind: 'race-planner-did',
      name: { en: 'What I did', uk: 'Що я зробив' },
      label: { en: 'What I did · Dec 2024', uk: 'Що я зробив · грудень 2024' },
      heading: { en: 'From the problem to the store preview.', uk: 'Від проблеми до сторінки в магазині застосунків.' },
      facts: [
        { label: { en: 'Role', uk: 'Роль' }, value: { en: 'UX/UI designer', uk: 'UX/UI-дизайнер' } },
        { label: { en: 'Platform', uk: 'Платформа' }, value: { en: 'iOS · Android · concept', uk: 'iOS · Android · концепт' } },
        { label: { en: 'Tools', uk: 'Інструменти' }, value: same('Figma · FigJam · Lucidchart · Photoshop · Illustrator') },
      ],
      points: [
        { mark: 'ink', text: { en: 'Research: interviews with runners and race organisers, desk research, competitor analysis, surveys, personas, customer journey map', uk: 'Дослідження: інтерв’ю з бігунами й організаторами забігів, desk research, аналіз конкурентів, опитування, персони, customer journey map' } },
        { mark: 'magenta', text: { en: 'User flow from choosing a race to a confirmed spot', uk: 'Шлях користувача від вибору забігу до підтвердженої участі' } },
        { mark: 'ink', text: { en: 'Onboarding, sign-in, registration and password recovery, with error states', uk: 'Онбординг, вхід, реєстрація й відновлення пароля, зі станами помилок' } },
        { mark: 'magenta', text: { en: 'Logo, visual identity and screens for the app stores', uk: 'Логотип, айдентика й екрани для магазинів застосунків' } },
      ],
    },
    {
      kind: 'race-planner-research',
      name: { en: 'Research', uk: 'Дослідження' },
      label: { en: 'Research · Dec 2024', uk: 'Дослідження · грудень 2024' },
      heading: { en: 'What no app did for runners.', uk: 'Чого не робив для бігунів жоден застосунок.' },
      lead: { en: 'Talks with runners and race organisers, then the apps runners already use.', uk: 'Розмови з бігунами й організаторами забігів, потім застосунки, якими бігуни вже користуються.' },
      // Hidden words before each line, for screen readers: the ✓ and ✗ are drawings.
      good: { en: 'Good at:', uk: 'Сильна сторона:' },
      misses: { en: 'Misses:', uk: 'Чого бракує:' },
      apps: [
        { name: same('Spocort'), good: { en: 'Clear icons and imagery.', uk: 'Зрозумілі іконки й зображення.' }, misses: { en: 'Overloaded for new users; weak event search.', uk: 'Перевантажений для новачків, слабкий пошук подій.' } },
        { name: same('Strava'), good: { en: 'Map-based design, clean visuals.', uk: 'Дизайн на основі мапи, чисті візуали.' }, misses: { en: 'Built around workouts, not events.', uk: 'Про тренування, а не про події.' } },
        { name: same('AreaLive'), good: { en: 'Event search by location.', uk: 'Пошук подій за місцем.' }, misses: { en: 'Made for watching, not taking part.', uk: 'Щоб дивитися, а не брати участь.' } },
        { name: same('Eventbrite'), good: { en: 'Filters by category, date and place.', uk: 'Фільтри за категорією, датою й місцем.' }, misses: { en: 'No running category; rough sport filters.', uk: 'Немає категорії для бігу, грубі спортивні фільтри.' } },
      ],
      gap: {
        label: { en: 'The gap', uk: 'Прогалина' },
        text: { en: 'Race discovery, in-app registration and motivation in one place. That became Race Planner.', uk: 'Пошук забігу, реєстрація в застосунку й мотивація в одному місці. Так з’явився Race Planner.' },
      },
    },
    {
      kind: 'race-planner-is',
      name: { en: 'What it is', uk: 'Що це' },
      label: { en: 'What it is', uk: 'Що це' },
      heading: { en: 'Runners are everywhere. The races are scattered.', uk: 'Бігуни всюди. Забіги розкидані.' },
      rows: [
        { title: { en: 'Find', uk: 'Знайти' }, text: { en: 'Races worldwide, filtered by distance, date, location and goals.', uk: 'Забіги по всьому світу з фільтрами за дистанцією, датою, місцем і цілями.' } },
        { title: { en: 'Register', uk: 'Зареєструватися' }, text: { en: 'Sign up in the app, with saved details and a clear status.', uk: 'Реєстрація в застосунку, зі збереженими даними й зрозумілим статусом.' } },
        { title: { en: 'Stay motivated', uk: 'Не втратити мотивацію' }, text: { en: 'Achievements and progress that keep the goal alive.', uk: 'Досягнення й прогрес, які тримають ціль живою.' } },
        { title: { en: 'Plan the trip', uk: 'Спланувати поїздку' }, text: { en: 'A race calendar, reminders and tools for travel and race day.', uk: 'Календар забігів, нагадування й інструменти для поїздки та дня старту.' } },
      ],
      band: { en: 'iOS · Android · product concept · Dec 2024', uk: 'iOS · Android · концепт продукту · грудень 2024' },
    },
    screen('home',
      { en: 'Find your race', uk: 'Знайди свій забіг' },
      { en: 'Search and filter by distance, location and event type.', uk: 'Пошук і фільтри за дистанцією, місцем і типом події.' },
      { en: 'Home: search, distance filters, upcoming and popular races', uk: 'Головний екран: пошук, фільтри дистанцій, найближчі й популярні забіги' }),
    screen('event',
      { en: 'Know every detail', uk: 'Знай кожну деталь' },
      { en: 'Routes, entry conditions and reviews from other runners.', uk: 'Маршрути, умови участі й відгуки інших бігунів.' },
      { en: 'London Marathon event page with date, distance, description and reviews', uk: 'Сторінка Лондонського марафону: дата, дистанція, опис і відгуки' }),
    screen('register',
      { en: 'Fast event sign-up', uk: 'Швидка реєстрація на подію' },
      { en: 'Register in the app and see exactly what the entry includes.', uk: 'Реєструєшся в застосунку й бачиш, що саме входить у слот.' },
      { en: 'Register: ticket card with price and what the entry includes', uk: 'Реєстрація: картка квитка з ціною й тим, що входить у слот' }),
    screen('code',
      { en: 'When the code is wrong', uk: 'Коли код неправильний' },
      { en: 'Instant feedback when the SMS code is wrong, with a resend timer.', uk: 'Помилку в SMS-коді видно одразу, поруч таймер повторного надсилання.' },
      { en: 'Enter code screen with a wrong code message and a resend timer', uk: 'Екран введення коду з повідомленням про неправильний код і таймером' }),
    screen('calendar',
      { en: 'Stay organised', uk: 'Усе під контролем' },
      { en: 'A personal race calendar with reminders, so no start is missed.', uk: 'Особистий календар забігів з нагадуваннями, щоб не пропустити жоден старт.' },
      { en: 'Upcoming events calendar with a race card', uk: 'Календар найближчих подій з карткою забігу' }),
    screen('achievements',
      { en: 'Achieve your goals', uk: 'Досягай своїх цілей' },
      { en: 'Personal milestones celebrate every finish line.', uk: 'Особисті досягнення відзначають кожен фініш.' },
      { en: 'Achievements: opened rewards and badges for races', uk: 'Досягнення: відкриті нагороди й значки за забіги' }),
    {
      kind: 'end',
      name: { en: 'The full case', uk: 'Повний кейс' },
      points: [
        { en: 'The problem and the user', uk: 'Проблема і користувач' },
        { en: 'Competitor analysis', uk: 'Аналіз конкурентів' },
        { en: 'The user flow', uk: 'Шлях користувача' },
        { en: 'The solution and its pillars', uk: 'Рішення та його опори' },
        { en: 'Onboarding', uk: 'Онбординг' },
        { en: 'Sign-in, registration and recovery', uk: 'Вхід, реєстрація та відновлення' },
      ],
    },
  ],
};
