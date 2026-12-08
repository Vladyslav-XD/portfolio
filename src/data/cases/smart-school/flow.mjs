// IT Smart School case page: 05 User flow. Three roles; each has its way in, its steps (a step leads to a screen of
// the product and has a detail with its edge cases) and what any screen offers. Texts are the legacy page's, word for
// word, in both languages. The screens' names after the arrows are the product's own, English on both pages.

import { english } from './intro.mjs';

const LOG_IN = { en: 'Log in', uk: 'Вхід' };
const ANY_SCREEN = { en: 'ANY SCREEN:', uk: 'БУДЬ-ЯКИЙ ЕКРАН:' };
const THEME = { en: 'Toggle light / dark', uk: 'Світла / темна тема' };
const COURSE = { en: 'Switch course', uk: 'Змінити курс' };
const LOG_OUT = { en: 'Log out', uk: 'Вийти' };

/** The screen a step leads to. */
const screen = (name) => english(`→ ${name}`);

// A step: `key` (its name in the page's markup), `name`, the `screen` it leads to, then the `title`, the `text` and
// the `chips` of its detail.
const student = {
  key: 'student',
  name: { en: 'Student', uk: 'Студент' },
  logIn: LOG_IN,
  dashboard: { en: 'Student Dashboard', uk: 'Дашборд студента' },
  can: { en: 'the student can…', uk: 'студент може…' },
  steps: [
    {
      key: 'progress',
      name: { en: 'Track progress', uk: 'Дивитись прогрес' },
      screen: screen('OVERVIEW'),
      title: { en: 'Reads performance at a glance', uk: 'Оцінює успішність одним поглядом' },
      text: { en: 'Opens Overview to see attendance, homework and project bars plus a star rating — the gamified feedback that keeps motivation visible.', uk: 'Відкриває Overview: шкали відвідуваності, домашніх і проєктів та зіркова оцінка — гейміфікований фідбек, що тримає мотивацію на видноті.' },
      chips: [{ en: 'Edge · new student, low scores', uk: 'Кейс · новачок, низькі бали' }],
    },
    {
      key: 'week',
      name: { en: 'Plan the week', uk: 'Планувати тиждень' },
      screen: screen('CALENDAR'),
      title: { en: 'Scans the week in colour', uk: 'Оглядає тиждень у кольорі' },
      text: { en: 'Opens the Calendar in Week view — lectures, live coding, reviews and breaks are colour-coded so the day parses instantly.', uk: 'Відкриває Календар (тиждень) — лекції, live-coding, рев’ю та перерви позначені кольором, тож день читається миттєво.' },
      chips: [{ en: 'Switch Day / Month / Year', uk: 'Перемк. День / Місяць / Рік' }, { en: 'Search events', uk: 'Пошук подій' }],
    },
    {
      key: 'event',
      name: { en: 'Join next event', uk: 'Приєднатись до події' },
      screen: screen('SESSION'),
      title: { en: 'Jumps into the next session', uk: 'Переходить до наступної сесії' },
      text: { en: 'From Next Events, opens a session card and joins live coding or a webinar — the chronological markers keep the order clear.', uk: 'З Next Events відкриває картку сесії й приєднується до live-coding чи вебінару — хронологічні маркери тримають порядок зрозумілим.' },
      chips: [{ en: 'Edge · nothing upcoming → empty state', uk: 'Кейс · немає подій → порожній стан' }],
    },
    {
      key: 'ask',
      name: { en: 'Ask a mentor', uk: 'Спитати ментора' },
      screen: screen('MESSENGER'),
      title: { en: 'Reaches a mentor directly', uk: 'Звертається до ментора напряму' },
      text: { en: 'Opens Messenger, searches a conversation, sends a message or starts a call to close a knowledge gap — resolving Data Fragmentation.', uk: 'Відкриває Месенджер, шукає розмову, надсилає повідомлення або дзвонить, щоб закрити прогалину — усуваючи фрагментацію даних.' },
      chips: [{ en: 'Unread badges', uk: 'Бейджі непрочитаних' }, { en: 'Light / dark thread', uk: 'Світлий / темний чат' }],
    },
    {
      key: 'tasks',
      name: { en: 'Manage tasks', uk: 'Керувати задачами' },
      screen: screen('TASKS · 35'),
      title: { en: 'Works through assignments', uk: 'Опрацьовує завдання' },
      text: { en: 'Opens the Tasks queue (badge count 35), reviews what is due and marks items complete — the live counter keeps focus on what is left.', uk: 'Відкриває чергу Tasks (лічильник 35), переглядає дедлайни й позначає виконане — живий лічильник тримає фокус на залишку.' },
      chips: [{ en: 'Edge · zero tasks → inbox-zero state', uk: 'Кейс · 0 задач → чистий стан' }],
    },
  ],
  any: { label: ANY_SCREEN, items: [THEME, COURSE, LOG_OUT] },
};

const teacher = {
  key: 'teacher',
  name: { en: 'Teacher', uk: 'Викладач' },
  logIn: LOG_IN,
  dashboard: { en: 'Teacher Dashboard', uk: 'Дашборд викладача' },
  can: { en: 'the teacher can…', uk: 'викладач може…' },
  steps: [
    {
      key: 'journal',
      name: { en: 'Open the Journal', uk: 'Відкрити журнал' },
      screen: screen('JOURNAL'),
      title: { en: 'Opens the full cohort table', uk: 'Відкриває таблицю всієї групи' },
      text: { en: 'The Teacher’s Journal lists every student with group, HW, attendance, projects and mark — sortable and searchable for scanning large groups fast.', uk: 'Журнал викладача показує кожного студента з групою, ДЗ, відвідуваністю, проєктами й оцінкою — із сортуванням і пошуком для швидкого сканування великих груп.' },
      chips: [{ en: 'Sort by name / mark', uk: 'Сорт. за іменем / оцінкою' }, { en: 'Filter by group', uk: 'Фільтр за групою' }, { en: 'Paginate · 10/page', uk: 'Пагінація · 10/стор.' }],
    },
    {
      key: 'grade',
      name: { en: 'Grade & attendance', uk: 'Оцінки й відвідуваність' },
      screen: screen('EDIT ROWS'),
      title: { en: 'Edits grades and attendance', uk: 'Редагує оцінки й відвідуваність' },
      text: { en: 'Updates HW, attendance, project and mark inline — the data-dense layout keeps the edited row anchored, directly answering Alex’s goal.', uk: 'Оновлює ДЗ, відвідуваність, проєкт та оцінку inline — щільний макет утримує редагований рядок, прямо відповідаючи цілі Алекса.' },
      chips: [{ en: 'Bulk-select rows', uk: 'Масовий вибір рядків' }, { en: 'Edge · missing submission', uk: 'Кейс · немає роботи' }],
    },
    {
      key: 'plan',
      name: { en: 'Schedule sessions', uk: 'Планувати сесії' },
      screen: screen('CALENDAR'),
      title: { en: 'Lays out the teaching week', uk: 'Складає навчальний тиждень' },
      text: { en: 'Places lectures, reviews and live-coding blocks across the Calendar — colour keeps each session type legible at a glance.', uk: 'Розставляє лекції, рев’ю та блоки live-coding у Календарі — колір тримає кожен тип сесії розбірливим.' },
      chips: [{ en: 'Day / Week / Month / Year', uk: 'День / Тиждень / Місяць / Рік' }],
    },
    {
      key: 'message',
      name: { en: 'Message students', uk: 'Писати студентам' },
      screen: screen('MESSENGER'),
      title: { en: 'Replies to students & colleagues', uk: 'Відповідає студентам і колегам' },
      text: { en: 'Opens Messenger to answer a student, a colleague or the Course Bot — unread counts flag what needs attention first.', uk: 'Відкриває Месенджер, щоб відповісти студенту, колезі чи Course Bot — лічильники непрочитаних показують, що першочергове.' },
      chips: [{ en: 'Start audio / video call', uk: 'Аудіо / відео дзвінок' }],
    },
  ],
  any: { label: ANY_SCREEN, items: [THEME, COURSE, LOG_OUT] },
};

const mentor = {
  key: 'mentor',
  name: { en: 'Mentor', uk: 'Ментор' },
  logIn: LOG_IN,
  dashboard: { en: 'Mentor Dashboard', uk: 'Дашборд ментора' },
  can: { en: 'the mentor can…', uk: 'ментор може…' },
  steps: [
    {
      key: 'review',
      name: { en: 'Review mentees', uk: 'Оцінити менті' },
      screen: screen('OVERVIEW'),
      title: { en: 'Checks mentee performance', uk: 'Перевіряє прогрес менті' },
      text: { en: 'Reads the mentor card — industry expertise, encouraging growth and hands-on support — to decide where to step in next.', uk: 'Читає картку ментора — експертиза, зростання та практична підтримка — щоб вирішити, де долучитися далі.' },
      chips: [{ en: 'Progress bars & ratings', uk: 'Шкали й рейтинги' }],
    },
    {
      key: 'reply',
      name: { en: 'Reply in chat', uk: 'Відповісти в чаті' },
      screen: screen('MESSENGER'),
      title: { en: 'Answers a mentee thread', uk: 'Відповідає в гілці менті' },
      text: { en: 'Opens Messenger and replies on a project module — the same thread the student sees, in light or dark.', uk: 'Відкриває Месенджер і відповідає щодо модуля проєкту — та сама гілка, яку бачить студент, у світлій чи темній темі.' },
      chips: [{ en: 'Online status', uk: 'Статус онлайн' }],
    },
    {
      key: 'book',
      name: { en: 'Book a 1-on-1', uk: 'Призначити 1-on-1' },
      screen: screen('CALENDAR'),
      title: { en: 'Schedules a mentoring slot', uk: 'Бронює менторський слот' },
      text: { en: 'Books a one-on-one in the Calendar so the mentee sees it in their own Next Events feed.', uk: 'Бронює 1-on-1 у Календарі, щоб менті побачив його у власній стрічці Next Events.' },
      chips: [{ en: 'Reappears in student flow', uk: 'З’являється у флоу студента' }],
    },
  ],
  any: { label: ANY_SCREEN, items: [THEME, LOG_OUT] },
};

export const flow = {
  kicker: english('05 / USER FLOW'),
  title: { en: 'Every path a user can take.', uk: 'Кожен шлях, який може обрати користувач.' },
  lead: {
    en: 'Three roles, one platform. Switch role, then tap any step to see where it leads and the edge cases it handles.',
    uk: 'Три ролі, одна платформа. Переключи роль і торкнись будь-якого кроку, щоб побачити, куди він веде та які граничні випадки покриває.',
  },
  // In the order of the tabs; the first is shown when the page opens.
  roles: [student, teacher, mentor],
};
