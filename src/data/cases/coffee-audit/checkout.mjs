// E-commerce UX Audit case page, section 09: the cart and the order form. The legacy page's texts, word for word, in both languages; a mock's
// texts are listed in reading order.

const same = (text) => ({ en: text, uk: text });
// An image description the legacy page had in English only: its Ukrainian is new copy (rebuild step 4),
// approved by Vlad on 8 Dec 2026.
const added = (en, uk) => ({ en, uk });

// Three screenshots with their mocks, the reconstructed order form, the findings and the path.
export const checkout = {
  label: { en: '09 / CART & ORDER FORM', uk: '09 / КОШИК І ФОРМА ЗАМОВЛЕННЯ' },
  title: { en: 'The buyer has decided to buy — and this is where the losses cost most.', uk: 'Людина вже вирішила купити — і саме тут найдорожчі втрати.' },
  lead: { en: 'The weakest part of the site — weaker than the catalogue. Numbers on the reconstruction point to the four critical findings.', uk: 'Найслабша частина сайту — слабша за каталог. Цифри на реконструкції вказують на чотири критичні знахідки.' },
  pairs: [
    {
      shot: {
        file: 'cart.png',
        alt: added('Cart drawer: Total and To pay identical, Often bought together cards without prices, Place order and Clear basket buttons', 'Бічна панель кошика: «Загалом» і «До оплати» однакові, картки «Часто беруть разом» без цін, кнопки «Оформити замовлення» й «Очистити корзину»'),
        source: { en: 'FROM THE SITE · 08.2025', uk: 'З САЙТУ · 08.2025' },
        caption: { en: 'Cart: “Total” equals “To pay” — no delivery line; the second button says “basket”.', uk: 'Кошик: «Загалом» дорівнює «до оплати» — рядка доставки немає; друга кнопка каже «корзину».' },
        label: { en: 'WHAT THE MARKS POINT TO', uk: 'НА ЩО ВКАЗУЮТЬ ПОЗНАЧКИ' },
        items: [
          { en: '“Total: 565 ₴ / To pay: 565 ₴” — identical', uk: '«Загалом: 565 ₴ / до оплати: 565 ₴» — однакові' },
          { en: '“Often bought together” — cards with no price or button', uk: '«Часто беруть разом» — картки без ціни й кнопки' },
          { en: '“Place order” / “Clear basket” — under a heading that says “Cart”', uk: '«Оформити замовлення» / «Очистити корзину» — під заголовком «Кошик»' },
        ],
      },
      fix: {
        tag: { en: 'SHOULD BE', uk: 'ЯК МАЄ БУТИ' },
        title: { en: 'The cart tells the real total', uk: 'Кошик показує справжню суму' },
        mock: [
          { en: 'Honduras La Paz', uk: 'Гондурас Ла-Пас' },
          { en: 'Whole bean · 250 g · 1 pc', uk: 'У зерні · 250 г · 1 шт' },
          same('565 ₴'),
          { en: 'Coffee', uk: 'Кава' },
          same('565 ₴'),
          { en: 'Delivery · Nova Poshta', uk: 'Доставка · Нова Пошта' },
          same('100 ₴'),
          { en: 'To pay', uk: 'До оплати' },
          same('665 ₴'),
          { en: 'Free delivery from 2 kg — 1.75 kg to go', uk: 'Безкоштовна доставка від 2 кг — лишилось 1,75 кг' },
          { en: 'Often bought together', uk: 'Часто беруть разом' },
          { en: 'Rwanda Kayumbu · 250 g — 385 ₴', uk: 'Руанда Каюмбу · 250 г — 385 ₴' },
          { en: '+ Add', uk: '+ Додати' },
          { en: 'Place order', uk: 'Оформити замовлення' },
          { en: 'Have a promo code?', uk: 'Є промокод?' },
        ],
        notes: [
          { en: 'Delivery cost is shown before the form, and the total matches what gets paid.', uk: 'Вартість доставки видно до форми, і сума збігається з тим, що людина заплатить.' },
          { en: 'One primary button; promo and “clear cart” are text links.', uk: 'Одна головна кнопка; промокод і «очистити кошик» — текстові посилання.' },
        ],
      },
    },
    {
      shot: {
        file: 'checkout-options.png',
        alt: added('Delivery and payment radio lists: pickup in Dnipro and cash on delivery preselected; unselected options drawn as filled circles', 'Списки доставки й оплати: самовивіз у Дніпрі й готівку під час отримання обрано заздалегідь; невибрані варіанти позначено залитими колами'),
        source: { en: 'FROM THE SITE · 08.2025', uk: 'З САЙТУ · 08.2025' },
        caption: { en: 'Delivery and payment: pickup in Dnipro and cash preselected; the filled circles are the unselected ones.', uk: 'Доставка й оплата: самовивіз у Дніпрі й готівка обрані за замовчуванням; залиті кола — це невибрані варіанти.' },
        label: { en: 'WHAT THE MARKS POINT TO', uk: 'НА ЩО ВКАЗУЮТЬ ПОЗНАЧКИ' },
        items: [
          { en: '“Pickup (Dnipro, Hrushevskoho St 50, Mon–Fri 9:00–17:00)” — preselected', uk: '«Самовивіз (м. Дніпро, вул. Грушевського 50…)» — обрано за замовчуванням' },
          { en: 'Filled circles = NOT selected; the ring with a dot is the choice', uk: 'Залиті кола — НЕ вибрані; вибір — кільце з точкою' },
          { en: '“Nova Poshta” — the parcel network most of Ukraine orders through', uk: '«Нова Пошта» — служба, якою замовляє більшість країни' },
          { en: '“Cash on delivery” — first and preselected; card and Apple / Google Pay last', uk: '«Готівка при отриманні» — перша й обрана; картка та Apple / Google Pay — останні' },
        ],
      },
      fix: {
        tag: { en: 'SHOULD BE', uk: 'ЯК МАЄ БУТИ' },
        title: { en: 'Parcel network by default, filled means chosen', uk: 'Нова Пошта за замовчуванням, залите — вибране' },
        mock: [
          { en: 'DELIVERY', uk: 'ДОСТАВКА' },
          { en: 'Nova Poshta — 100 ₴, free from 2 kg', uk: 'Нова Пошта — 100 ₴, безкоштовно від 2 кг' },
          { en: 'City', uk: 'Місто' },
          { en: 'Kyiv', uk: 'Київ' },
          { en: 'Branch or parcel locker', uk: 'Відділення або поштомат' },
          { en: 'Search by number or street…', uk: 'Пошук за номером чи вулицею…' },
          { en: 'Courier — Dnipro only', uk: 'Кур’єр — тільки Дніпро' },
          { en: 'Pickup — Dnipro, Hrushevskoho St 50, Mon–Fri 9–17', uk: 'Самовивіз — Дніпро, Грушевського 50, пн–пт 9–17' },
          { en: 'PAYMENT', uk: 'ОПЛАТА' },
          { en: 'Card online — Apple Pay, Google Pay', uk: 'Картка онлайн — Apple Pay, Google Pay' },
          { en: 'Cash on delivery', uk: 'Готівка при отриманні' },
        ],
        notes: [
          { en: 'The default is what most buyers need; pickup is last and names the city.', uk: 'За замовчуванням — те, що потрібно більшості; самовивіз останній і називає місто.' },
          { en: 'Selected = filled, everywhere on the site. Bank transfer moves to the B2B section.', uk: 'Вибране = залите, скрізь на сайті. Оплата на рахунок — у розділ для бізнесу.' },
        ],
      },
    },
    {
      shot: {
        file: 'checkout-fields.png',
        alt: added('Order form: first name, last name, phone, email, additional information, Place order — no address fields', 'Форма замовлення: ім’я, прізвище, телефон, email, додаткова інформація, «Оформити замовлення» і жодного поля адреси'),
        source: { en: 'FROM THE SITE · 08.2025', uk: 'З САЙТУ · 08.2025' },
        caption: { en: 'The whole form: first name, last name, phone, email, a note — no city, no parcel branch.', uk: 'Уся форма: ім’я, прізвище, телефон, email, примітка — ні міста, ні відділення.' },
        label: { en: 'WHAT THE MARKS POINT TO', uk: 'НА ЩО ВКАЗУЮТЬ ПОЗНАЧКИ' },
        items: [
          { en: '“First name*”, “Last name*”, “Phone*”, “Email*” — labels only as placeholders', uk: '«Ім’я*», «Прізвище*», «Номер телефону*», «Email*» — підписи лише як плейсхолдери' },
          { en: '“Additional information” — the only place to type a city and a branch', uk: '«Додаткова інформація» — єдине місце, куди можна вписати місто й відділення' },
          { en: '“Place order” — and nothing else: no consent, no “we’ll call to confirm”', uk: '«Оформити замовлення» — і більше нічого: ні згоди, ні «передзвонимо»' },
        ],
      },
      fix: {
        tag: { en: 'SHOULD BE', uk: 'ЯК МАЄ БУТИ' },
        title: { en: 'Labels stay visible, choices come before the button', uk: 'Підписи видно завжди, вибір — до кнопки' },
        mock: [
          { en: 'Name', uk: 'Ім’я' },
          { en: 'Olena', uk: 'Олена' },
          { en: 'Phone', uk: 'Телефон' },
          same('+380 __ ___ __ __'),
          { en: 'Email — for the order confirmation', uk: 'Email — для підтвердження замовлення' },
          same('olena@…'),
          { en: 'Confirmation call', uk: 'Дзвінок для підтвердження' },
          { en: 'Call me', uk: 'Зателефонуйте' },
          { en: 'No need — I’ll get an email', uk: 'Не треба — чекаю лист' },
          same('✓'),
          { en: 'I agree to the terms of sale and the privacy policy', uk: 'Погоджуюсь з умовами продажу та політикою конфіденційності' },
          { en: 'Place order · 665 ₴', uk: 'Оформити замовлення · 665 ₴' },
          { en: 'Ships in 1–2 days · tracking number by email', uk: 'Відправка за 1–2 дні · ТТН листом' },
        ],
        notes: [
          { en: 'Labels sit above the fields and never disappear; one name field instead of two.', uk: 'Підписи над полями й не зникають; одне поле імені замість двох.' },
          { en: 'Everything that affects the order — call or not, consent — comes before the button.', uk: 'Усе, що впливає на замовлення — дзвінок, згода — стоїть до кнопки.' },
        ],
      },
    },
  ],
  form: [
    { en: 'ORDER FORM · RECONSTRUCTION', uk: 'ФОРМА ЗАМОВЛЕННЯ · РЕКОНСТРУКЦІЯ' },
    { en: 'delivery:', uk: 'доставка:' },
    same('4'),
    { en: 'Pickup, Dnipro', uk: 'Самовивіз, Дніпро' },
    same('3'),
    { en: 'Nova Poshta (parcel network)', uk: 'Нова Пошта' },
    { en: 'Courier', uk: 'Кур’єр' },
    { en: 'City — no field', uk: 'Місто — поля немає' },
    same('1'),
    { en: 'Parcel branch — no field', uk: 'Відділення — поля немає' },
    { en: 'payment:', uk: 'оплата:' },
    { en: 'Cash on delivery', uk: 'Готівка при отриманні' },
    { en: 'Card online', uk: 'Онлайн оплата(LiqPay)' },
    { en: 'First name*', uk: 'Ім’я*' },
    { en: 'Last name*', uk: 'Прізвище*' },
    { en: 'Phone*', uk: 'Номер телефону*' },
    same('Email*'),
    { en: 'Total:', uk: 'Загалом:' },
    same('770 ₴'),
    { en: 'To pay:', uk: 'До оплати:' },
    same('770 ₴'),
    { en: 'Delivery:', uk: 'Доставка:' },
    same('—'),
    same('2'),
    { en: 'Check promo', uk: 'Перевірка Промо' },
    { en: 'Place order', uk: 'Оформити замовлення' },
    { en: '○ Call me after ordering', uk: '○ Зателефонувати після замовлення' },
    { en: '● You don’t have to call me', uk: '● Можете мені не дзвонити' },
  ],
  findings: [
    {
      sev: 'crit',
      title: { en: 'No address or branch field', uk: 'Немає поля адреси й відділення' },
      text: { en: 'The form has first name, last name, phone, email and “additional information”. Having chosen the parcel network, the buyer has nowhere to type the city and branch. Either a lost order or a manager’s call for every one.', uk: 'У формі лише ім’я, прізвище, телефон, email і «додаткова інформація». Обравши Нову Пошту, покупець не має куди вписати місто й відділення. Це або втрачене замовлення, або дзвінок менеджера на кожне.' },
    },
    {
      sev: 'crit',
      title: { en: 'Delivery cost appears nowhere', uk: 'Вартості доставки немає ніде' },
      text: { en: '“Total” and “To pay” are two identical lines without delivery, although the product page says it costs 100 ₴ under 2 kg. The cart total doesn’t match what the person will actually pay.', uk: '«Загалом» і «до оплати» — два однакові рядки без доставки, хоча на товарі написано, що до 2 кг вона коштує 100 ₴. Сума в кошику не збігається з тим, що людина заплатить.' },
    },
    {
      sev: 'crit',
      title: { en: 'Pickup in Dnipro is the default', uk: 'Самовивіз у Дніпрі — за замовчуванням' },
      text: { en: 'The first option is preselected. A buyer from Kyiv who doesn’t change it orders pickup from a street in another city. The default should be the parcel network — or nothing.', uk: 'Перший варіант обраний автоматично. Покупець з Києва, який не змінить його, оформить замовлення на самовивіз з іншого міста. За замовчуванням має бути Нова Пошта або нічого.' },
    },
    {
      sev: 'crit',
      title: { en: 'Selection markers read backwards', uk: 'Позначки вибору читаються навпаки' },
      text: { en: 'Unselected options are filled dark; the selected one has a white dot inside. The eye reads filled as active — the person isn’t sure what they chose. On the product page, by contrast, the selected weight is the filled one: two opposite logics in one purchase.', uk: 'Невибрані варіанти залиті темним, а вибраний — з білою точкою всередині. Око читає залите як активне: людина не впевнена, що саме обрала. На сторінці товару навпаки — вибрана вага залита: дві протилежні логіки в одному шляху покупки.' },
    },
    {
      sev: 'imp',
      title: { en: 'Two black buttons compete', uk: 'Дві чорні кнопки конкурують' },
      text: { en: '“Check promo” looks as important as “Place order” and sits above it. There should be one primary button; the rest in a secondary style. Cash on delivery is also listed first and preselected — so money arrives later, and some parcels are never collected.', uk: '«Перевірка Промо» виглядає так само важливо, як «Оформити замовлення», і стоїть вище за неї. Головна кнопка має бути одна — решта другорядним стилем. Готівка при отриманні теж стоїть першою й обрана — гроші приходять пізніше, і частина посилок не забирається.' },
    },
    {
      sev: 'imp',
      title: { en: '“Often bought together” doesn’t work', uk: '«Часто беруть разом» не працює' },
      text: { en: 'Cards have only a name and a photo — no price, no button, the third one is cut by the screen edge. This is the simplest place to lift the basket: filters for the Aeropress, or a second coffee with a price and “+ add”. Field labels exist only as placeholders; no consent checkbox; no “we’ll call to confirm” promise.', uk: 'Картки мають лише назву й фото — без ціни, без кнопки, третя обрізана краєм екрана. Це місце для найпростішого підняття чека: фільтри до Aeropress або друга кава з ціною і кнопкою «+ додати». Підписи полів існують лише як підказка; немає чекбокса згоди з офертою й обіцянки «передзвонимо для підтвердження».' },
    },
  ],
  path: {
    label: { en: 'HOW THE PATH SHOULD LOOK', uk: 'ЯК МАЄ ВИГЛЯДАТИ ШЛЯХ' },
    steps: [
      [
        same('1'),
        { en: 'A cart that shows the delivery cost right away', uk: 'Кошик, у якому одразу видно вартість доставки' },
      ],
      [
        same('2'),
        { en: 'Step 1: contact and parcel branch — search by city, not a long list', uk: 'Крок 1: контакт і відділення — пошук за містом, а не довгий список' },
      ],
      [
        same('3'),
        { en: 'Step 2: payment — card first, with what was typed kept', uk: 'Крок 2: оплата — картка першою, введене збережено' },
      ],
      [
        same('4'),
        { en: 'Order number, dispatch date and tracking number by email', uk: 'Номер замовлення, термін відправки, ТТН у листі' },
      ],
    ],
  },
};
