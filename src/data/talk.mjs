// The call to action, the footer of the home page and the Let’s Talk dialog.
// English and Ukrainian side by side; the texts are those of the legacy home page.

export const cta = {
  kicker: { en: 'NEXT STEP', uk: 'НАСТУПНИЙ КРОК' },
  heading: { en: ['Let’s make', 'something balanced.'], uk: ['Зробімо щось', 'збалансоване.'] },
  button: { en: 'Start a project', uk: 'Почати проєкт' },
};

export const footer = {
  elsewhere: { en: 'ELSEWHERE', uk: 'ДЕ ЩЕ' },
  cv: { en: 'Download CV', uk: 'Завантажити CV' },
  email: 'Email',
  linkedin: 'LinkedIn',
  github: 'GitHub',
  whatsapp: 'WhatsApp',
  qrAlt: { en: 'WhatsApp QR code', uk: 'QR-код WhatsApp' },
  scan: { en: 'Scan the code or just tap below.', uk: 'Скануй код або просто тисни нижче.' },
  message: { en: 'Message me on WhatsApp', uk: 'Написати у WhatsApp' },
  year: '© 2026',
  place: { en: 'Dublin, Ireland', uk: 'Дублін, Ірландія' },
};

export const talk = {
  name: { en: 'Start a project', uk: 'Почати проєкт' },
  close: { en: 'Close', uk: 'Закрити' },
  steps: { '1': { en: 'STEP 1 OF 2', uk: 'КРОК 1 З 2' }, '2': { en: 'STEP 2 OF 2', uk: 'КРОК 2 З 2' }, done: { en: 'LAST STEP', uk: 'ОСТАННІЙ КРОК' } },
  heading: { en: ['Let’s create', 'something.'], uk: ['Створімо', 'щось разом.'] },
  place: { en: 'Dublin, Ireland', uk: 'Дублін, Ірландія' },
  details: { en: 'Your contact details', uk: 'Твої контакти' },
  fields: {
    name: { label: { en: 'YOUR NAME *', uk: 'ТВОЄ ІМ’Я *' }, error: { en: 'Enter your name', uk: 'Вкажи ім’я' } },
    email: { label: { en: 'EMAIL *', uk: 'EMAIL *' }, error: { en: 'Enter a valid email', uk: 'Вкажи правильний email' } },
    company: { label: { en: 'COMPANY', uk: 'КОМПАНІЯ' } },
    idea: { label: { en: 'PROJECT IDEA *', uk: 'ІДЕЯ ПРОЄКТУ *' }, error: { en: 'Add a few words about the project', uk: 'Додай кілька слів про проєкт' } },
  },
  next: { en: 'Continue', uk: 'Далі' },
  idea: { en: 'Share your idea', uk: 'Розкажи про ідею' },
  budget: { en: 'BUDGET RANGE', uk: 'БЮДЖЕТ' },
  budgets: [
    { value: '< €1k' },
    { value: '€1–2k' },
    { value: '€2–5k' },
    { value: 'Let’s discuss', label: { en: 'Let’s discuss', uk: 'Обговоримо' } },
  ],
  back: { en: 'Back', uk: 'Назад' },
  send: { en: 'Send message', uk: 'Надіслати' },
  done: {
    title: { en: 'Your mail app is opening…', uk: 'Поштовий застосунок відкривається…' },
    text: { en: 'A pre-filled email to filon.design.ux@gmail.com just opened. Hit send and I’ll get back to you soon.', uk: 'Відкрився лист до filon.design.ux@gmail.com з усіма деталями. Натисни «надіслати», і я скоро відповім.' },
    again: { en: 'Open the email again', uk: 'Відкрити лист ще раз' },
    copy: { en: 'Copy the message', uk: 'Скопіювати текст' },
    copied: { en: 'Copied ✓', uk: 'Скопійовано ✓' },
    whatsapp: { en: 'Or write on WhatsApp', uk: 'Або напиши у WhatsApp' },
  },
};
