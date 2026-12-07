// The IT Smart School story: 9 slides, from the canvas boards smart-school-01, -02, -research (slide 3), -03 … -08
// and their -ua twins. Texts, hidden names and image descriptions are the boards', in both languages.
// A slide's `kind` picks its template (src/components/story/); `name` is its hidden name. `mark` is one of the
// colours of the boards: blue, yellow or red.

const SCREENS = { en: 'Screens', uk: 'Екрани' };
const PICTURES = '/assets/images/stories/smart-school';

/** A screenshot slide: one picture and its caption. */
const screen = ({ file, heading, alt, caption, mark, ...extra }) => ({
  kind: 'smart-school-screen', name: heading, label: SCREENS, heading, image: `${PICTURES}/${file}.jpg`, alt, caption, mark, ...extra,
});

const same = (text) => ({ en: text, uk: text });

export const smartSchool = {
  id: 'smart-school',
  slides: [
    {
      kind: 'smart-school-cover',
      name: same('IT Smart School'),
      label: { en: 'Educational SaaS · UX/UI · 2024', uk: 'Освітній SaaS · UX/UI · 2024' },
      image: `${PICTURES}/cover.jpg`,
      alt: { en: 'IT Smart School dashboard: the sidebar, the student and teacher cards and today’s schedule', uk: 'Дашборд IT Smart School: бічне меню, картки студента й викладача та розклад на сьогодні' },
      title: same(['IT Smart', 'School']),
      lead: { en: 'A SaaS platform for AI and IT education: a modular dashboard and one calendar hub.', uk: 'SaaS-платформа для AI та IT-освіти: модульний дашборд і єдиний календар.' },
    },
    {
      kind: 'smart-school-did',
      name: { en: 'What I did', uk: 'Що я зробив' },
      label: { en: 'What I did · 2024', uk: 'Що я зробив · 2024' },
      heading: { en: 'Order out of academic overload.', uk: 'Лад серед навчального перевантаження.' },
      facts: [
        { label: { en: 'Role', uk: 'Роль' }, value: { en: 'UX/UI designer', uk: 'UX/UI-дизайнер' } },
        { label: { en: 'Platform', uk: 'Платформа' }, value: { en: 'Web · SaaS', uk: 'Веб · SaaS' } },
        { label: { en: 'Tools', uk: 'Інструменти' }, value: same('Figma · Photoshop') },
      ],
      points: [
        { mark: 'blue', text: { en: 'Research: empathy and discovery, desk research, competitor analysis, user interviews and surveys, jobs to be done, customer journey map', uk: 'Дослідження: empathy and discovery, desk research, аналіз конкурентів, інтерв’ю й опитування користувачів, jobs to be done, customer journey map' } },
        { mark: 'yellow', text: { en: 'Personas: a teacher and a student', uk: 'Персони: викладач і студент' } },
        { mark: 'blue', text: { en: 'Problem definition: overload, scattered data, weak hierarchy, scheduling', uk: 'Визначення проблем: перевантаження, розпорошені дані, слабка ієрархія, розклад' } },
        { mark: 'yellow', text: { en: 'User flows for every role, with edge cases and empty states', uk: 'User flows для кожної ролі, з граничними випадками й порожніми станами' } },
        { mark: 'blue', text: { en: 'Style guide: modular grid, typeface, colour palette', uk: 'Стайлгайд: модульна сітка, шрифт, палітра' } },
        { mark: 'yellow', text: { en: 'Screens: dashboard, calendar, journal, messenger', uk: 'Екрани: дашборд, календар, журнал, месенджер' } },
      ],
    },
    {
      kind: 'smart-school-research',
      name: { en: 'Research', uk: 'Дослідження' },
      label: { en: 'Research · 2024', uk: 'Дослідження · 2024' },
      heading: { en: 'Teachers and students need very different things.', uk: 'Викладачам і студентам потрібне дуже різне.' },
      lead: { en: 'Empathy and discovery: the daily routine of students and tutors, and where it hurts.', uk: 'Емпатія й дослідження: щоденна навчальна рутина студентів і викладачів і де в ній болить.' },
      // The two personas of the case page.
      people: [
        {
          mark: 'blue',
          name: { en: 'Alex May', uk: 'Алекс Мей' },
          about: { en: '42 · Teacher · Kyiv', uk: '42 · викладач · Київ' },
          pain: { en: 'Grading and attendance for large groups by hand: slow and error-prone.', uk: 'Оцінки й відвідуваність великих груп вручну: повільно й з помилками.' },
          goal: { en: 'A data-dense Teacher’s Journal for fast sorting and grades.', uk: 'Щільний журнал викладача для швидкого сортування й оцінок.' },
        },
        {
          mark: 'yellow',
          name: { en: 'Martin Finnan', uk: 'Мартін Фіннан' },
          about: { en: '32 · Student · Orlando', uk: '32 · студент · Орландо' },
          pain: { en: 'An intense AI schedule; progress across homework and live coding is hard to track.', uk: 'Інтенсивний розклад AI-програми; прогрес у домашніх і live coding важко відстежувати.' },
          goal: { en: 'One dashboard: milestones, the day at a glance, a mentor close by.', uk: 'Один дашборд: віхи, день одним поглядом, ментор поруч.' },
        },
      ],
      painLabel: { en: 'Pain point', uk: 'Біль' },
      goalLabel: { en: 'Goal', uk: 'Ціль' },
      band: {
        label: { en: 'What gets in the way', uk: 'Що заважає' },
        text: { en: 'Overload, scattered data, weak hierarchy, scheduling friction.', uk: 'Перевантаження, розкидані дані, слабка ієрархія, плутанина з розкладом.' },
      },
    },
    {
      kind: 'smart-school-what',
      name: { en: 'What it is', uk: 'Що це' },
      label: { en: 'What it is', uk: 'Що це' },
      heading: { en: 'Engineering order out of academic overload.', uk: 'Порядок замість навчального перевантаження.' },
      points: [
        { mark: 'red', title: { en: 'Student Hub', uk: 'Хаб студента' }, text: { en: 'Performance, attendance and scheduling in one view.', uk: 'Успішність, відвідуваність і розклад на одному екрані.' } },
        { mark: 'blue', title: { en: 'Teacher Suite', uk: 'Набір для викладача' }, text: { en: 'Sorting, search and grade management at scale.', uk: 'Сортування, пошук і оцінки для великих груп.' } },
        { mark: 'yellow', title: { en: 'Data Visualisation', uk: 'Візуалізація даних' }, text: { en: 'Progress milestones and structured, readable tables.', uk: 'Віхи прогресу й структуровані, читабельні таблиці.' } },
        { mark: 'red', title: { en: 'Every role, one platform', uk: 'Кожна роль, одна платформа' }, text: { en: 'Student, teacher and mentor, each with their own dashboard and flows.', uk: 'Студент, викладач і ментор, кожен зі своїм дашбордом і сценаріями.' } },
      ],
      band: { en: 'Web · SaaS · light and dark from the same components', uk: 'Веб · SaaS · світла й темна теми з тих самих компонентів' },
    },
    screen({
      file: 'dashboard',
      heading: { en: 'Dashboard', uk: 'Дашборд' },
      alt: { en: 'Dashboard: student and teacher cards with progress bars, then the schedule for today', uk: 'Дашборд: картки студента й викладача з прогрес-барами, далі розклад на сьогодні' },
      caption: { en: 'Student and teacher cards with progress bars, and the day’s schedule right under them.', uk: 'Картки студента й викладача з прогрес-барами, а під ними розклад на день.' },
      mark: 'blue',
    }),
    screen({
      file: 'calendar',
      heading: { en: 'Calendar', uk: 'Календар' },
      alt: { en: 'Week calendar with colour-coded lectures, live coding, reviews and breaks', uk: 'Календар на тиждень: лекції, live coding, рев’ю й перерви різними кольорами' },
      caption: { en: 'Lectures, live coding, reviews and breaks are colour-coded, so the week reads at a glance.', uk: 'Лекції, live coding, рев’ю й перерви позначені кольором, тож тиждень читається одним поглядом.' },
      mark: 'yellow',
    }),
    screen({
      file: 'journal',
      heading: { en: 'Teacher’s journal', uk: 'Журнал викладача' },
      alt: { en: 'Teacher’s journal: a sortable table of students, groups and homework', uk: 'Журнал викладача: таблиця студентів, груп і домашніх завдань із сортуванням' },
      caption: { en: 'A data-dense table for fast sorting, grades and attendance.', uk: 'Щільна таблиця для швидкого сортування, оцінок і відвідуваності.' },
      mark: 'blue',
      // The whole page, on its own grey, which continues under it.
      whole: true,
    }),
    {
      kind: 'smart-school-messenger',
      name: { en: 'Messenger', uk: 'Месенджер' },
      label: SCREENS,
      heading: { en: 'Messenger', uk: 'Месенджер' },
      // The same chat in both themes, one above the other, each with its tag.
      pictures: [
        { theme: 'light', image: `${PICTURES}/messenger-light.jpg`, alt: { en: 'Messenger chat in the light theme', uk: 'Чат у месенджері, світла тема' }, tag: { en: 'Light', uk: 'Світла' } },
        { theme: 'dark', image: `${PICTURES}/messenger-dark.jpg`, alt: { en: 'The same chat in the dark theme', uk: 'Той самий чат, темна тема' }, tag: { en: 'Dark', uk: 'Темна' } },
      ],
      caption: { en: 'One set of tokens for both themes. Dark is easier on the eyes in long study sessions.', uk: 'Один набір токенів для обох тем. Темна менше втомлює очі в довгих сесіях навчання.' },
      mark: 'yellow',
    },
    {
      kind: 'end',
      name: { en: 'The full case', uk: 'Повний кейс' },
      points: [
        { en: 'The design process, from empathy to execution', uk: 'Дизайн-процес від емпатії до реалізації' },
        { en: 'User personas', uk: 'Персони користувачів' },
        { en: 'Problem definition', uk: 'Визначення проблеми' },
        { en: 'Every path in the user flow', uk: 'Кожен шлях у user flow' },
        { en: 'The solution: one hub for every metric', uk: 'Рішення: один хаб для всіх показників' },
        { en: 'Colours and typeface', uk: 'Кольори і шрифт' },
      ],
    },
  ],
};
