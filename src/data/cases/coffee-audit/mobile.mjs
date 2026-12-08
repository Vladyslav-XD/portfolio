// E-commerce UX Audit case page, section 13: the mobile walkthrough. The legacy page's texts, word for word, in both languages.

// An image description the legacy page had in English only: its Ukrainian is new copy (rebuild step 4),
// approved by Vlad on 8 Dec 2026.
const added = (en, uk) => ({ en, uk });

// Ten screens, as seen (screenshots), as a schematic and as they should be; the captions are shared by the three views.
export const mobile = {
  label: { en: '13 / MOBILE WALKTHROUGH · 10 SCREENS', uk: '13 / МОБІЛЬНИЙ ПРОХІД · 10 ЕКРАНІВ' },
  title: { en: 'Mobile is the main sales screen.', uk: 'Мобільна версія — головний екран продажів.' },
  lead: { en: 'Coffee is bought from a phone: someone sees an Instagram post and opens the site right there. I walked the whole path — from the home page to the “Place order” button. Below are the actual screenshots from that walkthrough. Switch to the schematic view to see each issue marked in red — and to “Should be” for the minimal fix of every screen.', uk: 'Каву купують з телефона: людина бачить пост в Instagram і одразу переходить на сайт. Я пройшов цей шлях повністю — від головної до кнопки «Оформити замовлення». Нижче — справжні скриншоти з цього проходу. Перемкніть на схему, щоб побачити кожну проблему червоним, — і на «Як має бути», щоб побачити мінімальне виправлення кожного екрана.' },
  modes: [
    { en: 'SCREENSHOTS — AS SEEN', uk: 'СКРИНШОТИ — ЯК Є' },
    { en: 'SCHEMATIC — ISSUES IN RED', uk: 'СХЕМА — ПРОБЛЕМИ ЧЕРВОНИМ' },
    { en: 'SHOULD BE — MINIMAL FIX', uk: 'ЯК МАЄ БУТИ — МІНІМАЛЬНЕ ВИПРАВЛЕННЯ' },
  ],
  screens: [
    {
      file: 'm-01-home.jpg',
      alt: added('01 Home — The floating player covers the start of the product name', '01 Головна: плеєр перекриває початок назви кави'),
      title: { en: '01 Home', uk: '01 Головна' },
      text: { en: 'The floating player covers the start of the product name', uk: 'Плеєр перекриває початок назви кави' },
      reads: { en: 'READS: The dark circle bottom-left is the music player; it sits on a coffee name', uk: 'НА ЕКРАНІ: Темне коло внизу зліва — плеєр; він стоїть на назві кави' },
      fix: { en: 'Player docked in the header; a “Choose coffee” button; the product name uncovered', uk: 'Плеєр у шапці; кнопка «Обрати каву»; назва кави відкрита' },
    },
    {
      file: 'm-02-product-top.jpg',
      alt: added('02 Product top — Half a screen of emptiness between the header and the name', '02 Верх товару: пів екрана порожнього місця між шапкою і назвою'),
      title: { en: '02 Product top', uk: '02 Верх товару' },
      text: { en: 'Half a screen of emptiness between the header and the name', uk: 'Пів екрана пустоти між шапкою і назвою' },
      reads: { en: 'READS: “HOME ‹ COFFEE ‹” breadcrumbs, then blank space, then the name', uk: 'НА ЕКРАНІ: «ГОЛОВНА ‹ КАВА ‹», далі порожнє місце, далі назва' },
      fix: { en: 'Gallery right under the header; the name right under the gallery', uk: 'Галерея одразу під шапкою; назва — під галереєю' },
    },
    {
      file: 'm-03-buybox.jpg',
      alt: added('03 Buy box — Two equal prices, an unlabelled grind select, the button glued to the quantity', '03 Блок покупки: дві однакові ціни, помел без підпису, кнопка злита з кількістю'),
      title: { en: '03 Buy box', uk: '03 Блок покупки' },
      text: { en: 'Two equal prices, an unlabelled grind select, the button glued to the quantity', uk: 'Дві однакові ціни, помел без підпису, кнопка злита з кількістю' },
      reads: { en: 'READS: “Rwanda Kayumbu · Honey, jasmine, bergamot · Regular price 385 ₴ / Wholesale price (from 3 kg) 308 ₴ · Whole bean · 250 g / 1 kg · Add to cart”', uk: 'НА ЕКРАНІ: «Руанда Каюмбу · Мед, жасмин, бергамот · Звичайна ціна 385 ₴ / Оптова ціна (від 3 кг) 308 ₴ · У зерні · 250 гр / 1 кг · Додати у кошик»' },
      fix: { en: 'One price; a labelled grind; quantity and button apart, the button carries the total', uk: 'Одна ціна; підписаний помел; кількість і кнопка окремо, кнопка показує суму' },
    },
    {
      file: 'm-04-description.jpg',
      alt: added('04 Description — One paragraph with no end', '04 Опис: один абзац без кінця'),
      title: { en: '04 Description', uk: '04 Опис' },
      text: { en: 'One paragraph with no end', uk: 'Один абзац без кінця' },
      reads: { en: 'READS: “More about the coffee” — one paragraph about the farm, fermentation and drying', uk: 'НА ЕКРАНІ: «Більше про каву» — один абзац про ферму, ферментацію і сушіння' },
      fix: { en: 'Four short blocks with headings — read what you need', uk: 'Чотири короткі блоки із заголовками — читаєш те, що потрібно' },
    },
    {
      file: 'm-05-specs.jpg',
      alt: added('05 Specs — Roast, process and variety only at the very bottom, before the footer', '05 Характеристики: обсмаження, обробка й сорт лише в самому кінці, перед футером'),
      title: { en: '05 Specs', uk: '05 Характеристики' },
      text: { en: 'Roast, process and variety only at the very bottom, before the footer', uk: 'Обсмаження, обробка й сорт — лише в самому кінці, перед футером' },
      reads: { en: 'READS: “Roast type · Process · Variety” — the specs table, right above the footer', uk: 'НА ЕКРАНІ: «Тип обсмажки · Обробка · Сорт» — таблиця характеристик над футером' },
      fix: { en: 'Roast, process, variety next to the price — not under the essay', uk: 'Обсмаження, обробка, сорт — поруч із ціною, а не під есе' },
    },
    {
      file: 'm-06-cart.jpg',
      alt: added('06 Cart — “Check promo” as heavy as “Place order” — and above it', '06 Кошик: «Перевірка Промо» така ж помітна, як «Оформити замовлення», і стоїть вище'),
      title: { en: '06 Cart', uk: '06 Кошик' },
      text: { en: '“Check promo” as heavy as “Place order” — and above it', uk: '«Перевірка Промо» така ж важка, як «Оформити замовлення», і стоїть вище' },
      reads: { en: 'READS: “Check promo” above “Place order” — both black', uk: 'НА ЕКРАНІ: «Перевірка Промо» над «Оформити замовлення» — обидві чорні' },
      fix: { en: 'Delivery inside the total; one primary button; promo and “clear” are text links', uk: 'Доставка в сумі; одна головна кнопка; промокод і «очистити» — посилання' },
    },
    {
      file: 'm-07-cart-total.jpg',
      alt: added('07 Cart total — “Total” equals “To pay” — the delivery line doesn’t exist', '07 Сума: «Загалом» дорівнює «до оплати», рядка доставки не існує'),
      title: { en: '07 Cart total', uk: '07 Сума' },
      text: { en: '“Total” equals “To pay” — the delivery line doesn’t exist', uk: '«Загалом» дорівнює «до оплати» — рядка доставки не існує' },
      reads: { en: 'READS: “Total” and “To pay” — identical amounts, no delivery line', uk: 'НА ЕКРАНІ: «Загалом» і «до оплати» — однакові суми, рядка доставки немає' },
      fix: { en: '“Coffee 565 · Delivery 100 · To pay 665” — the delivery line exists', uk: '«Кава 565 · Доставка 100 · До оплати 665» — рядок доставки існує' },
    },
    {
      file: 'm-08-delivery.jpg',
      alt: added('08 Delivery — Pickup preselected; solid circles read as chosen', '08 Доставка: самовивіз за замовчуванням; залиті кола читаються як обрані'),
      title: { en: '08 Delivery', uk: '08 Доставка' },
      text: { en: 'Pickup preselected; solid circles read as chosen', uk: 'Самовивіз за замовчуванням; залиті кола читаються як обрані' },
      reads: { en: 'READS: “Delivery: Pickup (Dnipro…) · Courier (Dnipro only) · Nova Poshta · Rozetka Delivery”', uk: 'НА ЕКРАНІ: «Доставка: Самовивіз (м. Дніпро…) · Кур’єр (тільки по Дніпру) · Нова Пошта · Rozetka Delivery»' },
      fix: { en: 'Nova Poshta selected by default with city and branch under it; hollow = not chosen', uk: 'Нова Пошта за замовчуванням, під нею місто й відділення; порожнє = не вибрано' },
    },
    {
      file: 'm-09-form.jpg',
      alt: added('09 Form — Labels only as placeholders; the player sits on the phone field', '09 Поля: підписи лише як підказки в полі; плеєр поверх поля телефону'),
      title: { en: '09 Form', uk: '09 Поля' },
      text: { en: 'Labels only as placeholders; the player sits on the phone field', uk: 'Підписи лише як підказки в полі; плеєр — поверх поля телефону' },
      reads: { en: 'READS: “First name* · Last name* · Phone* · Email*” — written inside the fields', uk: 'НА ЕКРАНІ: «Ім’я* · Прізвище* · Номер телефону* · Email*» — всередині полів' },
      fix: { en: 'Labels above the fields, always visible; nothing floats over them', uk: 'Підписи над полями, завжди видимі; ніщо не плаває поверх' },
    },
    {
      file: 'm-10-submit.jpg',
      alt: added('10 Submit — No address fields; “don’t call me” only under the button', '10 Кінець форми: немає полів адреси; «не дзвонити» лише під кнопкою'),
      title: { en: '10 Submit', uk: '10 Кінець форми' },
      text: { en: 'No address fields; “don’t call me” only under the button', uk: 'Немає полів адреси; «не дзвонити» — лише під кнопкою' },
      reads: { en: 'READS: “Place order”, then below it: “Call me after ordering / You don’t have to call me”', uk: 'НА ЕКРАНІ: «Оформити замовлення», а під нею: «Зателефонувати після замовлення / Можете мені не дзвонити»' },
      fix: { en: 'Call preference and consent above the button; the button shows the total', uk: 'Дзвінок і згода — над кнопкою; кнопка показує суму' },
    },
  ],
  findings: [
    {
      sev: 'crit',
      title: { en: 'The music player covers content — including a form field', uk: 'Плеєр перекриває вміст — включно з полем форми' },
      text: { en: 'A round vinyl icon hangs in the bottom-left corner and overlaps text on every screen: it eats the start of the coffee name on the home page, the delivery terms on the product page — and in the order form it sits right on top of the required “Phone” field. The person can’t tap the field they must fill in. Fixed with a single offset.', uk: 'Кругла іконка з платівкою висить у лівому нижньому куті й накладається на текст на кожному екрані: з’їдає початок назви кави на головній, умови доставки на товарі, а у формі замовлення стоїть просто поверх обов’язкового поля «Номер телефону». Людина не може натиснути поле, яке треба заповнити. Виправляється одним відступом.' },
    },
    {
      sev: 'crit',
      title: { en: 'Order controls sit UNDER the “Place order” button', uk: 'Керування замовленням стоїть ПІД кнопкою «Оформити»' },
      text: { en: 'The “Call me after ordering / You don’t have to call me” switch is placed below the main button. People press the button before they see the options — the choice exists, but nobody uses it. The form itself ends without an address: name, surname, phone, email — and the button.', uk: 'Перемикач «Зателефонувати після замовлення» / «Можете мені не дзвонити» розташований нижче головної кнопки. Людина натискає кнопку раніше, ніж бачить ці варіанти — вибір існує, але ним ніхто не користується. Сама форма справді закінчується без адреси: ім’я, прізвище, телефон, email — і кнопка.' },
    },
    {
      sev: 'crit',
      title: { en: 'Button and quantity glued into one element', uk: 'Кнопка й кількість зліплені в один елемент' },
      text: { en: 'The black button and “— 1 +” sit in one white capsule, flush, with no gap — so they read as one control, not an action and a field. “Add to cart” is smaller than “250 g” and wraps under the icon: the page’s main action looks like a caption inside the quantity field.', uk: 'Чорна кнопка й «— 1 +» лежать в одній білій капсулі, впритул, без відступу — тому читаються як один контрол, а не як дія і поле. Напис «Додати у кошик» дрібніший за «250 гр» і переноситься під іконку: головна дія сторінки виглядає підписом усередині поля кількості.' },
    },
    {
      sev: 'imp',
      title: { en: 'The first product screen is almost empty', uk: 'Перший екран товару майже порожній' },
      text: { en: 'About half a screen of emptiness between the header and the coffee name. Plus breadcrumbs “HOME ‹ COFFEE ‹” with arrows pointing backwards and a stray separator at the end. On the screen that decides whether the person stays, nothing is shown.', uk: 'Між шапкою і назвою кави — приблизно пів екрана пустоти. Плюс хлібні крихти «ГОЛОВНА ‹ КАВА ‹» зі стрілками, що вказують назад, і зайвим розділювачем у кінці. На екрані, який визначає, чи людина лишиться, не показано нічого.' },
    },
    {
      sev: 'imp',
      title: { en: 'Labels exist only as placeholders', uk: 'Підписи полів існують лише як підказка' },
      text: { en: '“First name*”, “Last name*”, “Phone*” are written inside the fields and vanish on input. On a phone, with the keyboard covering the screen, the person forgets what they’re filling in. A bank-transfer option is also offered to retail buyers — it lengthens the list and raises questions; explain it or move it to B2B.', uk: '«Ім’я*», «Прізвище*», «Номер телефону*» написані всередині полів і зникають при введенні. На телефоні, де екран перекритий клавіатурою, людина забуває, що саме заповнює. Роздрібному покупцю ще й пропонують оплату на розрахунковий рахунок — це подовжує список і викликає питання; пояснити або винести в B2B.' },
    },
    {
      sev: 'good',
      title: { en: '“You don’t have to call me” — a strong detail', uk: '«Можете мені не дзвонити» — сильна деталь' },
      text: { en: 'Almost nobody offers this option, and it says more about respect for the buyer than any service copy. The only problem is that it sits under the button. Move it up — and it becomes an advantage people notice.', uk: 'Такої опції немає майже ні в кого, і вона говорить про повагу до покупця більше, ніж будь-який текст про сервіс. Проблема тільки в тому, що вона стоїть під кнопкою. Підняти вище — і це стає перевагою, яку помічають.' },
    },
  ],
  rules: [
    {
      label: { en: 'HOW MOBILE SCREENS SHOULD WORK', uk: 'ЯК МОБІЛЬНІ ЕКРАНИ МАЮТЬ ПРАЦЮВАТИ' },
      items: [
        { en: 'Filters as a half-screen bottom sheet with a “show 12 items” counter', uk: 'Фільтри — нижньою панеллю на пів екрана, з лічильником «показати 12 позицій»' },
        { en: 'Description: first three lines and “read more”; specs as separate rows', uk: 'Опис — перші три рядки й «читати далі», характеристики окремими рядками' },
        { en: 'Parcel branch found by city name, not a long list', uk: 'Відділення — пошук за назвою міста, а не довгий список' },
        { en: 'Two-step checkout that keeps what was typed', uk: 'Оформлення у два кроки зі збереженням введеного' },
        { en: '“Add to cart” with the price stays pinned at the bottom while scrolling the product', uk: 'Кнопка «Додати у кошик» із ціною лишається внизу екрана, поки гортаєш сторінку товару' },
      ],
    },
    {
      label: { en: 'RULES THAT REMOVE HALF THE FINDINGS', uk: 'ПРАВИЛА, ЯКІ ЗНІМАЮТЬ ПОЛОВИНУ ЗНАХІДОК' },
      items: [
        { en: 'One primary element per screen: the price and the button don’t compete with a second price', uk: 'Один головний елемент на екран: ціна й кнопка не конкурують з другою ціною' },
        { en: 'Selection looks the same everywhere — filled means chosen', uk: 'Вибране позначається однаково на всьому сайті — залито означає вибрано' },
        { en: 'Nothing floats over text or fields: the player gets its own place', uk: 'Ніщо не плаває поверх тексту й полів: плеєр має власне місце' },
        { en: 'Everything that affects the order comes before the button, never after', uk: 'Усе, що впливає на замовлення, стоїть до кнопки, а не після неї' },
        { en: 'Tap targets large enough and far enough apart', uk: 'Зони натискання достатнього розміру й з достатньою відстанню між ними' },
      ],
    },
    {
      label: { en: 'WHY MOBILE IS DESIGNED FIRST', uk: 'ЧОМУ МОБІЛЬНА ВЕРСІЯ ПРОЄКТУЄТЬСЯ ПЕРШОЮ' },
      text: { en: 'Not “responsive at the end” but the order of work: first the screen people buy from, then the desktop derived from it. Every finding above hits harder on a phone — less space, more scrolling, no way to “look side by side”. Mobile is part of every iteration’s scope and is never priced separately.', uk: 'Це не «адаптив у кінці», а порядок роботи: спершу той екран, з якого купують, потім десктоп, виведений з нього. Кожна знахідка вище відчувається на телефоні сильніше: там менше місця, більше прокрутки й немає можливості «подивитись поруч». Мобільна версія входить у кожну ітерацію й не оцінюється окремо.' },
    },
  ],
};
