// mocktail-finder-support.html and /uk/mocktail-finder-support.html: every text of the legacy page, word for word, in both languages.
// Generated once from the legacy page (rebuild step 4) and kept by tests/static/app-pages.test.mjs.

import { email } from '../enquiry.mjs';

const same = (text) => ({ en: text, uk: text });
/** A text the legacy page shows in English in both languages: marked lang="en" on the Ukrainian page. */
const english = (text) => ({ ...same(text), english: true });

export const BODY = [
  { text: [
    { en: 'Thanks for using Mocktail Finder. If something isn\'t working or you have an idea, write to', uk: 'Дякую, що користуєтесь Mocktail Finder. Якщо щось не працює або у вас є ідея, напишіть на' },
    { href: `mailto:${email}`, text: same(email) },
    { en: '— I read every message and usually reply within a few days.', uk: '— я читаю кожен лист і зазвичай відповідаю протягом кількох днів.' },
  ] },
  { h2: { en: 'Frequently asked questions', uk: 'Часті питання' } },
  { h3: { en: 'Do I need an account?', uk: 'Чи потрібен акаунт?' } },
  { text: { en: 'No. The app works without sign-up, and there are no ads.', uk: 'Ні. Застосунок працює без реєстрації, і в ньому немає реклами.' } },
  { h3: { en: 'Does the app need the internet?', uk: 'Чи потрібен застосунку інтернет?' } },
  { text: { en: 'No. All recipes, photos and collections are built in, so everything works offline. The only thing that needs a connection is buying or restoring a purchase, which goes through the App Store.', uk: 'Ні. Усі рецепти, фото й колекції вбудовані, тож усе працює офлайн. З\'єднання потрібне лише для покупки або відновлення покупки — це йде через App Store.' } },
  { h3: { en: 'Where are my favourites, my bar and my own recipes stored?', uk: 'Де зберігаються улюблене, мій бар і мої рецепти?' } },
  { text: { en: 'On your device only. They survive app updates, but they are removed if you delete the app. They are not synced between devices yet.', uk: 'Лише на вашому пристрої. Вони переживають оновлення застосунку, але зникають, якщо видалити його. Синхронізації між пристроями поки немає.' } },
  { h3: { en: 'What is Mocktail Finder Pro?', uk: 'Що таке Mocktail Finder Pro?' } },
  { text: { en: 'A one-time purchase — no subscription, no account — that adds My Bar (tick what\'s at home and see what you can mix right now), a shopping list, servings from 1 to 12 that scale every measure, and recipe cards to share as a photo. Everything that was free stays free.', uk: 'Одноразова покупка — без підписки й акаунта, — яка додає «Мій бар» (відмітьте, що є вдома, і побачите, що можна змішати просто зараз), список покупок, порції від 1 до 12, що перераховують усі міри, і картки рецептів для поширення як фото. Усе, що було безкоштовним, лишається безкоштовним.' } },
  { h3: { en: 'What are the collections and "Everything"?', uk: 'Що таке колекції та «Усе разом»?' } },
  { text: { en: 'A collection is a set of ten tested 0.0% drinks with their own photos, sold separately as a one-time purchase. "Everything" is Pro plus all collections, including the ones added later, in one purchase.', uk: 'Колекція — набір із десяти перевірених напоїв 0.0% з власними фото; кожна продається окремо як одноразова покупка. «Усе разом» — це Pro плюс усі колекції, разом із майбутніми, однією покупкою.' } },
  { h3: { en: 'I reinstalled the app or got a new iPhone. How do I get my purchases back?', uk: 'Я перевстановив застосунок або змінив iPhone. Як повернути покупки?' } },
  { text: { en: 'Open About (the "…" button in the header) and tap "Restore Purchases". Purchases are tied to your Apple ID, so sign in with the same one. Restore is also on the Pro screen and on a collection\'s sheet.', uk: 'Відкрийте «Про застосунок» (кнопка «…» у шапці) і натисніть «Відновити покупки». Покупки прив\'язані до вашого Apple ID, тож увійдіть тим самим. Кнопка відновлення є також на екрані Pro і на картці колекції.' } },
  { h3: { en: 'A purchase failed or says "waiting for approval"', uk: 'Покупка не пройшла або «очікує схвалення»' } },
  { text: { en: 'If a purchase fails, nothing is charged — just try again. "Waiting for approval" means Ask to Buy is on for your Apple ID: the purchase unlocks as soon as the family organiser approves it. Refunds are handled by Apple at reportaproblem.apple.com, because payments go through the App Store, not through us.', uk: 'Якщо покупка не пройшла, гроші не списуються — просто спробуйте ще раз. «Очікує схвалення» означає, що для вашого Apple ID увімкнено «Попросити купити»: покупка відкриється, щойно її схвалить організатор сім\'ї. Повернення коштів робить Apple на reportaproblem.apple.com, бо оплата йде через App Store, а не через нас.' } },
  { h3: { en: 'What do the tips do?', uk: 'Що дають чайові?' } },
  { text: { en: 'Nothing — they unlock no features. They are simply a way to say thanks, and the app says so right under the cards.', uk: 'Нічого — вони не відкривають функцій. Це просто спосіб подякувати, і застосунок так і каже прямо під картками.' } },
  { h3: { en: 'Can I add a photo to my own recipe?', uk: 'Чи можна додати фото до власного рецепта?' } },
  { text: { en: 'Yes. Tap "Add Photo" in the Add Recipe form, then choose "Take Photo" or "Choose from Library". The photo is stored on your device only. If you declined camera access, you can turn it on in Settings › Mocktail Finder.', uk: 'Так. Натисніть «Add Photo» у формі Add Recipe, а потім «Take Photo» або «Choose from Library». Фото зберігається лише на вашому пристрої. Якщо ви відхилили доступ до камери, його можна увімкнути в Налаштування › Mocktail Finder.' } },
  { h3: { en: 'How do I edit or delete my own recipe?', uk: 'Як редагувати або видалити власний рецепт?' } },
  { text: { en: 'Open the recipe and scroll to the bottom: "Edit" opens it in the form again, "Delete" removes it together with its photo after a confirmation. Both are available only for recipes you created yourself.', uk: 'Відкрийте рецепт і прокрутіть донизу: «Edit» знову відкриває його у формі, «Delete» видаляє його разом із фото після підтвердження. Обидві дії доступні лише для рецептів, які ви створили самі.' } },
  { h3: { en: 'How do I change the language or the theme?', uk: 'Як змінити мову або тему?' } },
  { text: { en: 'Open About (the "…" button in the header). Language: System, English or Ukrainian. Theme: System, Light or Dark. The app remembers your choice.', uk: 'Відкрийте «Про застосунок» (кнопка «…» у шапці). Мова: системна, англійська або українська. Тема: системна, світла або темна. Застосунок запам\'ятовує вибір.' } },
  { h3: { en: 'How do I see the tour again?', uk: 'Як ще раз пройти навчання?' } },
  { text: { en: 'Open About and tap "Bartender school".', uk: 'Відкрийте «Про застосунок» і натисніть «Школа бармена».' } },
  { h3: { en: 'What do the words under each drink mean?', uk: 'Що означають слова під кожним напоєм?' } },
  { text: { en: 'They describe the drink\'s character — for example "Iced · Citrus · Sparkling" or "Hot · Chocolate · Creamy". They are worked out from the recipe\'s ingredients and instructions, and the same words are used as filters on the home screen.', uk: 'Вони описують характер напою — наприклад «Iced · Citrus · Sparkling» або «Hot · Chocolate · Creamy». Вони визначаються за інгредієнтами та інструкцією рецепта, і ті самі слова працюють як фільтри на головному екрані.' } },
  { h3: { en: 'How do I share a recipe?', uk: 'Як поділитися рецептом?' } },
  { text: { en: 'Open any recipe and tap "Share" to send it as text with ingredients and steps, or "Share as card" (Pro) to send it as a photo card.', uk: 'Відкрийте будь-який рецепт і натисніть «Поділитися», щоб надіслати його текстом з інгредієнтами й кроками, або «Поділитися карткою» (Pro), щоб надіслати як фото-картку.' } },
  { h3: { en: 'Is the app free?', uk: 'Застосунок безкоштовний?' } },
  { text: { en: 'Yes. Everything from version 1.1 is free and stays free. Pro, the collections and the tips are optional one-time purchases.', uk: 'Так. Усе з версії 1.1 безкоштовне і таким лишається. Pro, колекції та чайові — необов\'язкові одноразові покупки.' } },
  { h2: { en: 'Privacy', uk: 'Конфіденційність' } },
  { text: [
    { en: 'The app collects no personal data. Details:', uk: 'Застосунок не збирає персональних даних. Деталі:' },
    { page: 'mocktail-finder-privacy', text: english('Privacy Policy') },
  ] },
];

export const PAGE = {
  title: { en: 'Support · Mocktail Finder · Vlad Filon', uk: 'Підтримка · Mocktail Finder · Влад Філон' },
  description: { en: 'Help and frequently asked questions for the Mocktail Finder iOS app.', uk: 'Підтримка й часті питання застосунку Mocktail Finder для iOS.' },
  back: { label: same('Mocktail Finder'), page: 'mocktail-finder' },
  kicker: english('MOCKTAIL FINDER · SUPPORT'),
  heading: { en: 'Support', uk: 'Підтримка' },
  note: { en: 'iOS app · version 1.2', uk: 'Застосунок для iOS · версія 1.2' },
};
