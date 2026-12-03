// The Privacy panel, the footer control that opens it, and the consent banner. All copy is { en, uk }.
// The panel's texts are those of the legacy home page's panel (index.html, #vf-privacy), word for word:
// tests/static/privacy.test.mjs keeps the two equal until rebuild step 2 rebuilds the home page.
// The banner's texts and the "Your choice" row are Vlad's, approved on 2 December 2026.

export const privacy = {
  open: { en: 'Privacy', uk: 'Приватність' },
  title: { en: 'PRIVACY', uk: 'ПРИВАТНІСТЬ' },
  close: { en: 'Close', uk: 'Закрити' },
  heading: { en: ['How your data', 'is handled'], uk: ['Як я поводжуся', 'з даними'] },
  intro: {
    en: 'This is a personal portfolio. I keep data handling minimal, manual and transparent. Here is exactly what happens.',
    uk: 'Це особисте портфоліо. Я обробляю дані мінімально, вручну й прозоро. Ось що саме відбувається.',
  },
  rows: [
    {
      id: 'collect',
      label: { en: 'WHAT I COLLECT', uk: 'ЯКІ ДАНІ' },
      text: {
        en: 'Only what you choose to send when you contact me: your name, email, optional company and your message. Nothing else.',
        uk: 'Лише те, що ти сам надсилаєш, коли пишеш мені: ім’я, email, за бажанням компанію та твоє повідомлення. Більше нічого.',
      },
    },
    {
      id: 'goes',
      label: { en: 'WHERE IT GOES', uk: 'КУДИ ВОНИ ЙДУТЬ' },
      text: {
        en: 'The contact form stores nothing on this site. It simply opens your own email app with a pre-filled message to filon.design.ux@gmail.com. Your enquiry lives only in our email exchange.',
        uk: 'Форма нічого не зберігає на сайті. Вона просто відкриває твій поштовий застосунок із готовим листом на filon.design.ux@gmail.com. Твоє звернення існує лише в нашому листуванні.',
      },
    },
    {
      id: 'device',
      label: { en: 'ON THIS DEVICE', uk: 'НА ЦЬОМУ ПРИСТРОЇ' },
      text: {
        en: 'The site remembers your theme, language and hero layout in your browser (localStorage). These never leave your device and are never sent anywhere.',
        uk: 'Сайт пам’ятає твою тему, мову й розкладку героя у браузері (localStorage). Ці дані не залишають пристрій і нікуди не надсилаються.',
      },
    },
    {
      id: 'analytics',
      label: { en: 'ANALYTICS', uk: 'АНАЛІТИКА' },
      text: {
        en: 'Vercel Web Analytics (aggregate page views, no cookies) runs for everyone. Microsoft Clarity (anonymous session replay and heatmaps, used to improve the site) and Google Analytics (how many people visit and where they come from) run only if you allow them. Clarity masks any text you type. If you choose “Allow”, Microsoft may also set its own cookies outside this site. This site can\'t delete them, but you can delete them in your browser settings. Your browser keeps your choice for 6 months. No ads on this site, no ad networks, no data selling. The Pace Tape component catalog (/pace-tape/widgetbook/) loads entirely from this site, with no requests to other servers. The music toggle keeps your choice (on or off) in your browser’s localStorage and the playback position in sessionStorage. The track is a file on this site; nothing is sent anywhere.',
        uk: 'Vercel Web Analytics (загальна статистика переглядів, без кукі) працює для всіх. Microsoft Clarity (анонімні записи сесій і теплокарти, щоб покращувати сайт) та Google Analytics (скільки людей заходить і звідки) працюють, лише якщо ти дозволиш. Clarity маскує будь-який текст, який ти вводиш. Якщо ти обереш «Дозволити», Microsoft може поставити ще й власні кукі поза цим сайтом. Сайт не може їх видалити, але ти можеш видалити в налаштуваннях свого браузера. Браузер пам’ятає твій вибір 6 місяців. Жодної реклами на сайті, рекламних мереж і продажу даних. Каталог компонентів Pace Tape (/pace-tape/widgetbook/) повністю завантажується з цього сайту, без запитів до інших серверів. Перемикач музики зберігає твій вибір (увімкнено чи вимкнено) у localStorage браузера, а позицію відтворення у sessionStorage. Трек лежить на цьому сайті, нікуди нічого не надсилається.',
      },
    },
    {
      id: 'location',
      label: { en: 'LOCATION', uk: 'МІСЦЕ' },
      text: {
        en: 'To show how far you are from Dublin in More about me, your browser asks ipwho.is (or get.geojs.io as a backup) for an approximate location based on your IP address. The site only uses it to work out the distance and does not store it.',
        uk: 'Щоб показати в розділі «Більше про мене», як далеко ти від Дубліна, браузер запитує в ipwho.is (або, як запасний варіант, у get.geojs.io) приблизне місце за твоєю IP-адресою. Сайт використовує це лише для відстані й нічого не зберігає.',
      },
    },
    {
      id: 'rights',
      label: { en: 'YOUR RIGHTS', uk: 'ТВОЇ ПРАВА' },
      text: {
        en: 'Email filon.design.ux@gmail.com any time to see or delete anything you have sent me.',
        uk: 'Напиши на filon.design.ux@gmail.com будь-коли, щоб переглянути або видалити все, що ти надсилав.',
      },
    },
  ],
  // The row that follows ANALYTICS: the visitor's answer, applied at once.
  choice: {
    label: { en: 'Your choice', uk: 'Твій вибір' },
    denied: { en: 'Don’t allow', uk: 'Не дозволяти' },
    granted: { en: 'Allow', uk: 'Дозволити' },
  },
  updated: { en: 'Based in Dublin, Ireland · Last updated December 2026', uk: 'Дублін, Ірландія · Оновлено: грудень 2026' },
};

export const banner = {
  label: { en: 'COOKIES', uk: 'КУКІ' },
  heading: { en: 'May I see how this site is used?', uk: 'Можна подивитись, як користуються сайтом?' },
  text: {
    en: 'I’m a designer: I look at where people get stuck, then fix it. That takes analytics cookies and anonymous recordings. No ads, nothing sold.',
    uk: 'Я дизайнер: дивлюсь, де людям незручно, і виправляю. Для цього потрібні аналітичні кукі й анонімні записи сесій. Без реклами й продажу даних.',
  },
  privacy: { en: 'Change your mind any time in Privacy', uk: 'Змінити можна будь-коли в «Приватності»' },
  denied: { en: 'Don’t allow', uk: 'Не дозволяти' },
  granted: { en: 'Allow', uk: 'Дозволити' },
};
