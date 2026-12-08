// pace-tape-support.html and /uk/pace-tape-support.html: every text of the legacy page, word for word, in both languages.
// Generated once from the legacy page (rebuild step 4) and kept by tests/static/app-pages.test.mjs.

import { email } from '../enquiry.mjs';

const same = (text) => ({ en: text, uk: text });
/** A text the legacy page shows in English in both languages: marked lang="en" on the Ukrainian page. */
const english = (text) => ({ ...same(text), english: true });

export const BODY = [
  { text: [
    { en: 'Thanks for using Pace Tape. If something isn’t working or you have an idea, write to', uk: 'Дякую, що користуєтеся Pace Tape. Якщо щось не працює або маєте ідею, напишіть на' },
    { href: `mailto:${email}`, text: same(email) },
    { en: 'and I’ll reply, usually within a few days. I read every message. Please mention your iPhone model and iOS version. A screenshot helps a lot.', uk: 'і я відповім, зазвичай за кілька днів. Я читаю кожен лист. Вкажіть, будь ласка, модель iPhone і версію iOS. Скриншот дуже допоможе.' },
  ] },
  { h2: { en: 'Frequently asked questions', uk: 'Часті питання' } },
  { h3: { en: 'How do I choose what to calculate?', uk: 'Як вибрати, що рахувати?' } },
  { text: { en: 'Each sport has three linked numbers: pace (speed on the bike), distance and time. One of them is the result. Tap “Calculate” on the card you want as the result: it fills with the sport’s colour and shows “= Result”. Change the other two and the result follows.', uk: 'У кожному виді спорту три пов’язані числа: темп (на велосипеді швидкість), дистанція і час. Одне з них є результатом. Натисніть «Обчислити» на картці, яку хочете бачити результатом: вона заповниться кольором виду спорту й покаже «= Результат». Змінюйте два інші числа, і результат перерахується.' } },
  { h3: { en: 'How do I type a number?', uk: 'Як ввести число?' } },
  { text: { en: 'Tap the number and use the keypad. Time and pace are typed like a stopwatch, digits only: 4 3 0 gives 4:30, and the “00” key adds two zeros. Where a number can have a decimal part, such as kilometres or bike speed, that key becomes a decimal key. To finish, tap “Done”, tap outside the keypad or swipe it down. What you typed is kept.', uk: 'Натисніть на число й наберіть його на клавіатурі. Час і темп набирають як на секундомірі, самими цифрами: 4 3 0 дає 4:30, а клавіша «00» додає два нулі. Якщо число може бути дробовим, як-от кілометри чи швидкість на велосипеді, замість неї буде кома. Щоб завершити, натисніть «Готово», торкніться екрана поза клавіатурою або змахніть її вниз. Введене збережеться.' } },
  { h3: { en: 'Can I change a number without the keypad?', uk: 'Чи можна змінити число без клавіатури?' } },
  { text: { en: 'Yes, three ways. Drag the number left or right to change it step by step (second by second for time and pace). Tap ‹ or › next to it for one step, or hold to keep going. Or tap one of the quick values under it.', uk: 'Так, є три способи. Тягніть число вліво чи вправо, і воно змінюватиметься крок за кроком (час і темп по секунді). Натисніть ‹ або › біля числа, щоб змінити його на один крок, або затисніть, щоб воно йшло далі. Або натисніть одне з готових значень під ним.' } },
  { h3: { en: 'How do I switch to miles or yards?', uk: 'Як перейти на милі чи ярди?' } },
  { text: { en: 'Use the switch at the top of the screen: kilometres or miles, metres or yards on Swim. The values convert.', uk: 'Перемикачем угорі екрана: кілометри або милі, на плаванні метри або ярди. Значення перерахуються.' } },
  { h3: { en: 'How does the triathlon tab work?', uk: 'Як працює вкладка тріатлону?' } },
  { text: { en: 'The Triathlon tab (Σ) adds up swim, bike, run and both transitions (T1 and T2) into one finish time. Start from a distance (Sprint, Olympic, Half or Full) and set the pace of each leg. You can also tap the finish time and type the one you want. The legs without a lock change their pace to fit it. A lock keeps a leg as it is.', uk: 'Вкладка «Тріатлон» (Σ) складає плавання, вело, біг і обидва транзити (T1 і T2) у фінішний час. Виберіть дистанцію (Спринт, Олімпійка, Половинка або Повна) і задайте темп кожного етапу. Можна й навпаки: натисніть фінішний час і введіть бажаний. Етапи без замка змінять темп, щоб у нього вкластися. Замок тримає етап як є.' } },
  { h3: { en: 'How do I turn off the ticker and the animations?', uk: 'Як вимкнути біжучий рядок і анімації?' } },
  { text: { en: 'Open More (…) → Settings and switch on “Reduce Motion”. If Reduce Motion is on in iPhone Settings, the app follows it too.', uk: 'Відкрийте «…» → Налаштування й увімкніть «Зменшення руху». Якщо зменшення руху ввімкнено в налаштуваннях iPhone, застосунок теж його дотримується.' } },
  { h3: { en: 'Can I see the tips again?', uk: 'Чи можна знову побачити підказки?' } },
  { text: { en: 'Yes. Open More (…) → How the app works. Each tip there has “Show on screen ›”.', uk: 'Так. Відкрийте «…» → Як працює застосунок. Біля кожної підказки там є «Показати на екрані ›».' } },
  { h3: { en: 'How do I change the language or theme?', uk: 'Як змінити мову чи тему?' } },
  { text: { en: 'In More (…) → Settings. Language: System language, English, Українська, Deutsch or Français. Theme: System, Light or Dark.', uk: 'У «…» → Налаштування. Мова: Мова системи, English, Українська, Deutsch або Français. Тема: Системна, Світла або Темна.' } },
  { h3: { en: 'Do I need an account or an internet connection?', uk: 'Чи потрібні акаунт або інтернет?' } },
  { text: { en: 'No. The app works offline and without sign-up, and it has no ads.', uk: 'Ні. Застосунок працює без інтернету й без реєстрації, реклами в ньому немає.' } },
  { h3: { en: 'Is the app free?', uk: 'Застосунок безкоштовний?' } },
  { text: { en: 'Yes. Everything in the app is free. If you want to thank me, open More (…) → Aid station: a gel, a bottle or a pasta party. It’s a one-off App Store payment, not a subscription, and it unlocks nothing.', uk: 'Так. Усе в застосунку безкоштовно. Якщо хочете подякувати, відкрийте «…» → Пункт харчування: гель, пляшка чи паста-паті. Це разовий платіж через App Store, без підписки, і він нічого не відкриває.' } },
  { h3: { en: 'What do I need to run it?', uk: 'Що потрібно, щоб він працював?' } },
  { text: { en: 'An iPhone with iOS 15 or later.', uk: 'iPhone з iOS 15 або новішою.' } },
  { h2: { en: 'Privacy', uk: 'Приватність' } },
  { text: [
    { en: 'Your numbers never leave your phone. Versions 1.0 and 1.1 send nothing. From version 1.2 the app sends usage stats only after you tap Yes on the card it shows after the launch screen. The stats say which screens and features are used, never your numbers or your name. To turn them off, open More (…) → Settings → Usage stats. Details:', uk: 'Ваші числа ніколи не залишають телефон. Версії 1.0 і 1.1 нічого не надсилають. З версії 1.2 застосунок надсилає статистику використання лише після того, як ви натиснете «Так» на картці, яку він показує після стартового екрана. Зі статистики видно, які екрани й функції використовуються, але не ваші числа чи ім’я. Щоб вимкнути її, відкрийте «…» → Налаштування → Статистика використання. Деталі:' },
    { page: 'pace-tape-privacy', text: { en: 'Privacy Policy', uk: 'Політика приватності' } },
  ] },
];

export const PAGE = {
  title: { en: 'Support · Pace Tape · Vlad Filon', uk: 'Підтримка · Pace Tape · Влад Філон' },
  description: { en: 'Help and frequently asked questions for the Pace Tape iOS app: pace, speed and time calculator for swim, bike, run and triathlon.', uk: 'Підтримка й часті питання застосунку Pace Tape для iOS: калькулятор темпу, швидкості й часу для плавання, велоспорту, бігу та тріатлону.' },
  back: { label: { en: 'Work', uk: 'Роботи' }, page: 'home', hash: '#works' },
  kicker: english('PACE TAPE · SUPPORT'),
  heading: { en: 'Support', uk: 'Підтримка' },
  note: { en: 'iOS app · version 1.2.1 · November 2026', uk: 'Застосунок для iOS · версія 1.2.1 · листопад 2026' },
};
