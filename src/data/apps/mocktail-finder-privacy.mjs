// mocktail-finder-privacy.html and /uk/mocktail-finder-privacy.html: every text of the legacy page, word for word, in both languages.
// Generated once from the legacy page (rebuild step 4) and kept by tests/static/app-pages.test.mjs.

import { email } from '../enquiry.mjs';

const same = (text) => ({ en: text, uk: text });
/** A text the legacy page shows in English in both languages: marked lang="en" on the Ukrainian page. */
const english = (text) => ({ ...same(text), english: true });

export const BODY = [
  { text: { en: 'Mocktail Finder is an iOS app by Vladyslav Filon: your alcohol-free home bar, with recipes, your own bar, a shopping list and recipe cards. This policy explains what the app does with your information. The short version: the app does not collect any personal data, and it does not talk to any server of ours.', uk: 'Mocktail Finder — застосунок для iOS від Владислава Філона: ваш домашній бар без алкоголю з рецептами, вашим баром, списком покупок і картками рецептів. Ця політика пояснює, що застосунок робить з вашою інформацією. Коротко: застосунок не збирає жодних персональних даних і не звертається до жодного нашого сервера.' } },
  { h2: { en: 'What the app stores on your device', uk: 'Що застосунок зберігає на вашому пристрої' } },
  { text: { en: 'Your favourite recipes, the recipes you create yourself, the ingredients you tick in My Bar, your shopping list, your language and theme choices and the state of your purchases are saved only on your device, in the app\'s private storage. If you attach a photo to your own recipe, a copy of that photo is stored in the same place. None of this is uploaded anywhere and none of it is ever seen by us. If you delete the app, this data is deleted with it. It may be included in your device backups (iCloud or computer backups) according to your own iOS settings.', uk: 'Улюблені рецепти, рецепти, які ви створюєте самі, інгредієнти, відмічені в «Моєму барі», список покупок, вибір мови й теми та стан ваших покупок зберігаються лише на вашому пристрої, у приватному сховищі застосунку. Якщо ви додаєте фото до власного рецепта, його копія зберігається там само. Нічого з цього нікуди не завантажується, і ми цього ніколи не бачимо. Якщо ви видалите застосунок, ці дані буде видалено разом із ним. Вони можуть потрапити до резервних копій вашого пристрою (iCloud або комп\'ютер) відповідно до ваших налаштувань iOS.' } },
  { h2: { en: 'Works offline', uk: 'Працює офлайн' } },
  { text: { en: 'All recipes, photos and collections are built into the app. The app makes no internet requests of its own: it does not contact any server of ours and it does not use any third-party recipe or image service. The only network activity is the App Store\'s own, when you buy or restore a purchase. This applies to version 1.2 and later; versions 1.0 and 1.1 loaded the free catalogue from TheCocktailDB over the internet, so if you still use one of them, please update.', uk: 'Усі рецепти, фото й колекції вбудовані в застосунок. Застосунок не робить власних інтернет-запитів: не звертається до жодного нашого сервера і не використовує сторонніх сервісів рецептів чи зображень. Єдина мережева активність — у самого App Store, коли ви купуєте або відновлюєте покупку. Це стосується версії 1.2 і новіших; версії 1.0 і 1.1 завантажували безкоштовний каталог із TheCocktailDB через інтернет, тож якщо ви досі користуєтесь однією з них, будь ласка, оновіться.' } },
  { h2: { en: 'Purchases', uk: 'Покупки' } },
  { text: { en: 'Mocktail Finder Pro, the recipe collections and the tips are one-time in-app purchases handled entirely by Apple\'s App Store. Apple processes the payment; we never see your payment details, your Apple ID or your name. The app stores on your device only whether a purchase is active, so it can unlock what you bought. Purchases are tied to your Apple ID and can be restored on another device with "Restore Purchases". Tips unlock nothing — they are a thank-you.', uk: 'Mocktail Finder Pro, колекції рецептів і чайові — одноразові покупки в застосунку, які повністю обробляє App Store від Apple. Оплату проводить Apple; ми ніколи не бачимо ваших платіжних даних, Apple ID чи імені. Застосунок зберігає на пристрої лише те, чи активна покупка, щоб відкрити куплене. Покупки прив\'язані до вашого Apple ID, і їх можна відновити на іншому пристрої кнопкою «Відновити покупки». Чайові нічого не відкривають — це подяка.' } },
  { h2: { en: 'Photos', uk: 'Фото' } },
  { text: { en: 'When you add a photo to your own recipe, you can take one with the camera or pick one from your library. The camera is used only at that moment, to take that one picture; the app never records video or audio and does not use the camera for anything else. iOS asks for your permission the first time, and you can withdraw it at any time in Settings — the library option keeps working without it. Picking from the library uses the standard iOS photo picker, so the app receives only the photo you pick, not access to your whole library. Either way the photo is stored on your device only and is never uploaded. If you add no photo, the app shows a built-in placeholder image.', uk: 'Коли ви додаєте фото до власного рецепта, ви можете зняти його камерою або вибрати з галереї. Камера використовується лише в цей момент, щоб зробити один знімок; застосунок ніколи не записує відео чи звук і не використовує камеру ні для чого іншого. iOS запитує ваш дозвіл при першому використанні, і ви можете будь-коли відкликати його в Налаштуваннях — вибір із галереї працюватиме й без нього. Вибір із галереї відбувається через стандартний системний вибір фото iOS, тож застосунок отримує лише вибране вами фото, а не доступ до всієї галереї. В обох випадках фото зберігається лише на вашому пристрої і нікуди не завантажується. Якщо ви не додаєте фото, застосунок показує вбудовану картинку-заглушку.' } },
  { h2: { en: 'What the app does not do', uk: 'Чого застосунок не робить' } },
  { list: [
    { en: 'No account or sign-up.', uk: 'Немає акаунта чи реєстрації.' },
    { en: 'No analytics, tracking or advertising SDKs.', uk: 'Немає аналітики, трекінгу чи рекламних SDK.' },
    { en: 'No servers and no internet requests of our own.', uk: 'Немає наших серверів і власних інтернет-запитів.' },
    { en: 'No collection of names, email addresses, contacts, location, photos or any other personal data.', uk: 'Не збираються імена, електронні адреси, контакти, геолокація, фото чи будь-які інші персональні дані.' },
    { en: 'No data sold or shared with anyone.', uk: 'Жодні дані не продаються і нікому не передаються.' },
  ] },
  { h2: { en: 'Sharing recipes', uk: 'Поширення рецептів' } },
  { text: { en: 'When you use "Share" or "Share as card", the app hands the recipe text or the recipe card image to the iOS share sheet. What happens next is controlled by the app you choose to share with (Messages, Mail and so on) and by your own choices.', uk: 'Коли ви натискаєте «Поділитися» або «Поділитися карткою», застосунок передає текст рецепта або картинку картки в системне меню «Поділитися» iOS. Що буде далі, визначає застосунок, який ви оберете (Messages, Mail тощо), і ваші власні дії.' } },
  { h2: { en: 'Children', uk: 'Діти' } },
  { text: { en: 'The app is suitable for all ages and does not knowingly collect any information from anyone, including children.', uk: 'Застосунок підходить для будь-якого віку і свідомо не збирає жодної інформації ні від кого, зокрема від дітей.' } },
  { h2: { en: 'Changes to this policy', uk: 'Зміни до цієї політики' } },
  { text: { en: 'If the app ever starts handling data differently, this page will be updated and the effective date changed. Continued use of the app after an update means you accept the revised policy.', uk: 'Якщо застосунок колись почне працювати з даними інакше, ця сторінка буде оновлена, а дата набуття чинності змінена. Подальше користування застосунком після оновлення означає, що ви приймаєте нову редакцію політики.' } },
  { h2: { en: 'Contact', uk: 'Контакт' } },
  { text: [
    { en: 'Questions about privacy:', uk: 'Питання щодо конфіденційності:' },
    { href: `mailto:${email}`, text: same(email) },
  ] },
];

export const PAGE = {
  title: { en: 'Privacy Policy · Mocktail Finder · Vlad Filon', uk: 'Політика конфіденційності · Mocktail Finder · Влад Філон' },
  description: { en: 'Privacy policy for the Mocktail Finder iOS app: no accounts, no analytics, no personal data collected.', uk: 'Політика конфіденційності застосунку Mocktail Finder для iOS: немає акаунта, немає аналітики, персональні дані не збираються.' },
  back: { label: same('Mocktail Finder'), page: 'mocktail-finder' },
  kicker: english('MOCKTAIL FINDER · PRIVACY'),
  heading: { en: 'Privacy Policy', uk: 'Політика конфіденційності' },
  note: { en: 'Effective date: 22 October 2026', uk: 'Набуває чинності: 22 жовтня 2026' },
};
