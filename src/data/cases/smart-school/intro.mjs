// IT Smart School case page: the title, the hero, 01 About the project, 02 Design process, 03 User personas and the
// blue band of 04 Problem definition. Texts are the legacy page's (smart-school.html, its data-en / data-ua), word for
// word, in both languages; tests/static/case-texts.test.mjs keeps them. A label the legacy page had in English only
// got Ukrainian on 8 Dec 2026 (Vlad's answer: the portfolio's own words; draft() until he has proofread them). The
// product's own words (the screen names of the user flow, the weights of its typeface) and the method name "user flow"
// stay English on the Ukrainian page (english(): marked lang="en" there).

export const same = (text) => ({ en: text, uk: text });
/** A text the legacy page shows in English in both languages. */
export const english = (text) => ({ ...same(text), english: true });
/** New Ukrainian copy (rebuild step 4), approved by Vlad on 8 Dec 2026: an image description the legacy page had in
    English only, and the page's Ukrainian title. */
export const added = (en, uk) => ({ en, uk });
/** New Ukrainian copy that waits for Vlad's proofread; added() once he has approved it. */
export const draft = (en, uk) => ({ en, uk });

export const meta = {
  // The English title is the legacy page's; the Ukrainian one is new.
  title: added('IT Smart School — Case Study · Vlad Filon', 'IT Smart School · Кейс · Влад Філон'),
};

export const hero = {
  kicker: draft('EDUCATIONAL SAAS · 2024', 'ОСВІТНІЙ SAAS · 2024'),
  // The product's name, in two lines.
  title: ['IT Smart', 'School'],
  lead: {
    en: 'A high-density SaaS platform for AI & IT education — a modular dashboard and a centralised calendar hub that turn complex academic data into one clear, scalable interface.',
    uk: 'Високощільна SaaS-платформа для AI та IT-освіти — модульний дашборд і централізований календар, що перетворюють складні навчальні дані на єдиний зрозумілий, масштабований інтерфейс.',
  },
  facts: [
    { label: draft('ROLE', 'РОЛЬ'), text: draft('UX / UI Design', 'UX / UI-дизайн') },
    { label: draft('PLATFORM', 'ПЛАТФОРМА'), text: draft('Web · SaaS', 'Веб · SaaS') },
    { label: draft('TOOLS', 'ІНСТРУМЕНТИ'), text: same('Figma') },
  ],
  picture: {
    file: 'ss-dashboard.webp',
    alt: added('Smart School dashboard — student, teacher and mentor profiles with schedule', 'Дашборд Smart School: профілі студента, викладача й ментора та розклад'),
  },
};

export const about = {
  kicker: draft('01 / ABOUT THE PROJECT', '01 / ПРО ПРОЄКТ'),
  title: { en: 'Engineering order out of academic overload.', uk: 'Порядок замість навчального перевантаження.' },
  overview: {
    label: draft('PROJECT OVERVIEW', 'ОГЛЯД ПРОЄКТУ'),
    text: {
      en: 'Smart School is a technical UI/UX project focused on designing a high-density SaaS platform for AI and IT education. My task was to engineer a modular dashboard system that organises complex academic data, grading matrices and intensive schedules into a clear, scalable interface.',
      uk: 'Smart School — технічний UI/UX-проєкт зі створення високощільної SaaS-платформи для AI та IT-освіти. Моїм завданням було спроєктувати модульну дашборд-систему, що впорядковує складні навчальні дані, матриці оцінок та інтенсивні розклади в зрозумілий масштабований інтерфейс.',
    },
  },
  objectives: {
    label: draft('KEY OBJECTIVES', 'КЛЮЧОВІ ЦІЛІ'),
    // `tone`: the colour of the square before it.
    items: [
      { tone: 'red', title: { en: 'Student Hub', uk: 'Хаб студента' }, text: { en: 'Performance, attendance and scheduling in one view.', uk: 'Успішність, відвідуваність і розклад в одному екрані.' } },
      { tone: 'blue', title: { en: 'Teacher Suite', uk: 'Набір для викладача' }, text: { en: 'Sorting, search and grade management at scale.', uk: 'Сортування, пошук та керування оцінками у масштабі.' } },
      { tone: 'yellow', title: { en: 'Data Visualisation', uk: 'Візуалізація даних' }, text: { en: 'Progress milestones and structured, readable tables.', uk: 'Віхи прогресу та структуровані, читабельні таблиці.' } },
    ],
  },
};

export const process = {
  kicker: draft('02 / DESIGN PROCESS', '02 / ДИЗАЙН-ПРОЦЕС'),
  title: { en: 'A full cycle — from empathy to execution.', uk: 'Повний цикл — від емпатії до реалізації.' },
  // `tone`: the colour of the step's number.
  steps: [
    {
      tone: 'red',
      title: { en: 'Empathy & Discovery', uk: 'Емпатія та дослідження' },
      text: { en: 'Immersed in the user journey to understand the emotional and technical friction inside students’ and tutors’ daily academic routines.', uk: 'Занурення в користувацький шлях, щоб зрозуміти емоційне й технічне тертя в щоденних навчальних рутинах студентів і викладачів.' },
    },
    {
      tone: 'blue',
      title: { en: 'Problem Definition', uk: 'Визначення проблеми' },
      text: { en: 'Synthesised research into four core challenges: cognitive overload, data fragmentation, scheduling friction and a lack of visual hierarchy.', uk: 'Синтез досліджень у чотири ключові виклики: когнітивне перевантаження, фрагментація даних, тертя розкладу та брак візуальної ієрархії.' },
    },
    {
      tone: 'yellow',
      title: { en: 'System Development', uk: 'Розробка системи' },
      text: { en: 'Crafted a robust style guide — a strict modular grid, a screen-optimised typeface and a functional colour palette — to ensure interface scalability.', uk: 'Створення надійного стайл-гайду — суворої модульної сітки, оптимізованого для екрана шрифту та функціональної палітри — задля масштабованості інтерфейсу.' },
    },
    {
      tone: 'ink',
      title: { en: 'Interface Execution', uk: 'Реалізація інтерфейсу' },
      text: { en: 'Engineered a high-fidelity dashboard and a centralised calendar hub to deliver a seamless, unified experience for every platform user.', uk: 'Побудова високодеталізованого дашборда та централізованого календаря для безшовного, єдиного досвіду кожного користувача платформи.' },
    },
  ],
};

export const personas = {
  kicker: draft('03 / USER PERSONAS', '03 / ПЕРСОНИ КОРИСТУВАЧІВ'),
  title: { en: 'Two users. Two very different jobs.', uk: 'Двоє користувачів. Дві різні задачі.' },
  painLabel: draft('PAIN POINT', 'БІЛЬ'),
  goalLabel: draft('GOAL', 'ЦІЛЬ'),
  // `tone`: the colour of the square with the initials. `about`: age, role, city; only the role has a Ukrainian text.
  people: [
    {
      tone: 'red',
      initials: 'AM',
      name: 'Alex May',
      about: ['42', { en: 'Teacher', uk: 'Викладач' }, 'Kyiv'],
      pain: {
        en: 'Managing vast amounts of academic data for complex AI projects leads to administrative burnout. Manual grading and attendance for large groups is slow and error-prone.',
        uk: 'Керування величезними обсягами навчальних даних для складних AI-проєктів веде до адміністративного вигорання. Ручне оцінювання й облік відвідуваності великих груп — повільні та схильні до помилок.',
      },
      goal: {
        en: 'A data-dense “Teacher’s Journal” for rapid sorting, automated grade management and clear visualisation of student motivation.',
        uk: 'Щільний «Журнал викладача» для швидкого сортування, автоматизованого керування оцінками та наочної візуалізації мотивації студентів.',
      },
    },
    {
      tone: 'blue',
      initials: 'MF',
      name: 'Martin Finnan',
      about: ['32', { en: 'Student', uk: 'Студент' }, 'Orlando'],
      pain: {
        en: 'Overwhelmed by the high-intensity schedule and technical demands of the AI curriculum. Hard to track progress across homework, expertise and upcoming live-coding sessions.',
        uk: 'Перевантажений інтенсивним розкладом і технічними вимогами AI-програми. Важко відстежувати прогрес по домашніх завданнях, експертизі та майбутніх live-coding сесіях.',
      },
      goal: {
        en: 'A centralised dashboard to watch milestones in real time, see the day at a glance and reach mentor support to close knowledge gaps.',
        uk: 'Централізований дашборд, щоб бачити віхи в реальному часі, оглядати день одним поглядом і отримувати менторську підтримку для закриття прогалин.',
      },
    },
  ],
};

export const problem = {
  kicker: draft('04 / PROBLEM DEFINITION', '04 / ВИЗНАЧЕННЯ ПРОБЛЕМИ'),
  title: { en: 'Four frictions standing between users and their goals.', uk: 'Чотири тертя між користувачами та їхніми цілями.' },
  frictions: [
    {
      title: { en: 'Cognitive Overload', uk: 'Когнітивне перевантаження' },
      text: { en: 'Students and teachers struggle with the massive volume of complex AI curriculum data and fragmented educational metrics.', uk: 'Студенти й викладачі тонуть у великому обсязі складних даних AI-програми та розрізнених навчальних метриках.' },
    },
    {
      title: { en: 'Data Fragmentation', uk: 'Фрагментація даних' },
      text: { en: 'Grades, attendance and schedules are scattered across different tools, leading to poor academic management.', uk: 'Оцінки, відвідуваність і розклади розкидані по різних інструментах, що погіршує керування навчанням.' },
    },
    {
      title: { en: 'Lack of Hierarchy', uk: 'Брак ієрархії' },
      text: { en: 'Existing interfaces fail to prioritise critical alerts and milestones, making it hard to focus on what matters most.', uk: 'Наявні інтерфейси не пріоритезують важливі сповіщення й віхи, тож важко зосередитись на головному.' },
    },
    {
      title: { en: 'Scheduling Friction', uk: 'Тертя розкладу' },
      text: { en: 'Managing high-intensity IT course timelines is hard without a centralised, visual hub that updates in real time.', uk: 'Керувати інтенсивними таймлайнами IT-курсів важко без централізованого візуального хабу з оновленнями в реальному часі.' },
    },
  ],
};
