// E-commerce UX Audit case page, sections 04 to 06: the six buyer scenarios, the buyer journey and the catalogue card.
// The legacy page's texts, word for word, in both languages.

const same = (text) => ({ en: text, uk: text });
// An image description the legacy page had in English only: its Ukrainian is new copy (rebuild step 4),
// approved by Vlad on 8 Dec 2026.
const added = (en, uk) => ({ en, uk });

// Every scenario: where it breaks and the fix.
export const scenarios = {
  label: { en: '04 / SIX BUYER SCENARIOS', uk: '04 / ШІСТЬ СЦЕНАРІЇВ ПОКУПЦЯ' },
  title: { en: 'Four menu items. Six real reasons to come.', uk: 'Чотири пункти меню. Шість реальних сценаріїв.' },
  lead: { en: 'The menu has Coffee, Accessories, Barista School and Contacts. Every second real scenario has no path of its own.', uk: 'У меню чотири пункти: Кава, Аксесуари, Школа бариста, Контакти. Реальних сценаріїв — шість, і кожен другий не має свого шляху.' },
  labels: { where: { en: 'WHERE IT BREAKS', uk: 'ДЕ ЛАМАЄТЬСЯ' }, fix: { en: 'FIX', uk: 'РІШЕННЯ' } },
  items: [
    {
      sev: 'crit',
      title: { en: '“I buy coffee for home but don’t know much about it”', uk: '«Купую каву для дому, але не розбираюсь»' },
      where: { en: 'Under each coffee in the catalogue: only “100% arabica, Honduras”. Tasting notes exist — but only inside the product. Comparing six lots is impossible, so the choice goes by price.', uk: 'У каталозі під кожною кавою лише «100% арабіка, Гондурас». Ноти є, але тільки всередині товару. Порівняти шість позицій неможливо — вибір іде за ціною.' },
      fix: { en: 'A three-question picker: how you brew, what taste, whether you want acidity. Notes and acidity straight on the card.', uk: 'Підбір із трьох питань: у чому готуєте, який смак, чи потрібна кислотність. Ноти й кислотність — одразу на картці.' },
    },
    {
      sev: 'crit',
      title: { en: '“I know what I want: Ethiopia, natural, for filter”', uk: '«Знаю, що хочу: Ефіопія, натуральна, під фільтр»' },
      where: { en: 'No filters, no sorting, no search in the top bar. Process and roast level sit at the bottom of the product page — to compare, you open every coffee.', uk: 'Ні фільтрів, ні сортування, ні пошуку у верхній панелі. Обробка й обсмаження — лише в кінці сторінки товару: щоб порівняти, треба відкрити кожну каву.' },
      fix: { en: 'Filters: brew method, country, process, notes, acidity, roast, decaf. Search in the top bar. Roast date on the card.', uk: 'Фільтри: спосіб приготування, країна, обробка, ноти, кислотність, обсмаження, без кофеїну. Пошук у верхній панелі. Дата обсмаження на картці.' },
    },
    {
      sev: 'imp',
      title: { en: '“I’m looking for a gift”', uk: '«Шукаю подарунок»' },
      where: { en: 'The scenario doesn’t exist: no sets, no gift wrap, no voucher. “Mix your flavours” is the closest thing — but it’s framed as a bulk discount.', uk: 'Сценарію немає: ні наборів, ні подарункової упаковки, ні сертифіката. «Комбінуй смаки» найближче до нього, але подано як оптову знижку.' },
      fix: { en: 'A set of three lots or drip bags, gift wrap as a cart option, a signed card, a voucher for an amount.', uk: 'Набір із трьох сортів або дрипів, подарункова упаковка як опція в кошику, листівка з підписом, сертифікат на суму.' },
    },
    {
      sev: 'crit',
      title: { en: '“I run a café and need wholesale”', uk: '«Я власник кав’ярні, потрібен опт»' },
      where: { en: 'A wholesale price sits in every card, yet there is no business section: no terms, no samples, no request form, no café cases. Meanwhile the retail buyer keeps seeing “Wholesale: 308 ₴”.', uk: 'Оптова ціна є в кожній картці, а окремого розділу для бізнесу немає: ні умов, ні зразків, ні заявки, ні кейсів кав’ярень. При цьому роздрібний покупець постійно бачить «Оптова ціна: 308 ₴».' },
      fix: { en: 'A “For cafés” page: volume discounts, free samples, equipment and training support, a request form with a “monthly volume” field.', uk: 'Сторінка «Для кав’ярень»: знижки за обсягом, безкоштовні зразки, підтримка з обладнанням і навчанням, заявка з полем «обсяг на місяць».' },
    },
    {
      sev: 'imp',
      title: { en: '“I want to join a barista course”', uk: '«Хочу на курс бариста»' },
      where: { en: 'The page is strong: five courses with duration (8–30 h) and group size, a trainer, stats, a call to action and a labelled form. Missing the two things that decide: the price of any course and the dates of the next groups.', uk: 'Сторінка зроблена сильно: п’ять курсів із тривалістю (8–30 годин) і розміром групи, тренер, статистика, кнопка дії й форма з підписами полів. Немає головного для рішення — ціни жодного курсу й дат найближчих груп.' },
      fix: { en: 'Price next to duration, a calendar of groups with seats left, what’s included, booking with a deposit.', uk: 'Ціна поруч із тривалістю, календар груп із кількістю місць, що входить у курс, запис із передоплатою.' },
    },
    {
      sev: 'crit',
      title: { en: '“I bought a month ago and want more”', uk: '«Купував місяць тому, хочу ще»' },
      where: { en: 'No account, no order history, no subscription. The cheapest kind of sale walks the whole path again — including typing in all the details.', uk: 'Кабінету немає, історії замовлень немає, підписки немає. Найдешевший тип продажу щоразу проходить весь шлях заново — включно з ручним введенням даних.' },
      fix: { en: 'A “running low?” email on day 21, one-tap reorder, a subscription with a skip-a-month option.', uk: 'Лист «кава закінчується?» через 21 день, «купити знову» в один клік, підписка з можливістю пропустити місяць.' },
    },
  ],
  box: {
    title: { en: 'Three of six scenarios have no path at all: gift, wholesale, repeat purchase.', uk: 'Три сценарії з шести не мають власного шляху взагалі: подарунок, опт і повторна покупка.' },
    text: { en: 'Each has its own upside: wholesale grows the size of one order, gift sets lift the average basket, a repeat purchase needs no re-acquisition. Today the site serves only the buyer who already knows which coffee they want — and doesn’t let even them compare.', uk: 'У кожного свій потенціал: опт збільшує обсяг одного замовлення, набори підіймають середній чек, повторна покупка не потребує повторного залучення. Зараз сайт обслуговує лише того, хто вже знає, яку каву хоче, — і навіть йому не дає порівняти.' },
  },
};

// The mood of each stage of the journey and what stands in the way; red: a stage where the buyer is lost.
export const journey = {
  label: { en: '05 / BUYER JOURNEY · INTERACTIVE', uk: '05 / ШЛЯХ ПОКУПЦЯ · ІНТЕРАКТИВ' },
  title: { en: 'Where the buyer loses heart.', uk: 'Де покупець втрачає настрій.' },
  lead: { en: 'The retail buyer’s path from an Instagram post to payment. The curve is reconstructed from the report’s findings, not from interviews — every drop matches a concrete obstacle. Tap a stage.', uk: 'Шлях роздрібного покупця від поста в Instagram до оплати. Крива зібрана зі знахідок звіту, а не з опитувань — кожне падіння відповідає конкретній перешкоді. Натисніть на етап.' },
  calm: { en: 'CALM', uk: 'СПОКІЙНО' },
  leave: { en: 'READY TO LEAVE', uk: 'ГОТОВИЙ ПІТИ' },
  stages: [
    same('Instagram'),
    { en: 'Home', uk: 'Головна' },
    { en: 'Catalogue', uk: 'Каталог' },
    { en: 'Product page', uk: 'Сторінка товару' },
    { en: 'Cart', uk: 'Кошик' },
    { en: 'Order form', uk: 'Форма' },
    { en: 'After the order', uk: 'Після замовлення' },
  ],
  panels: [
    {
      mood: { en: 'STAGE 1 OF 7 · MOOD', uk: 'ЕТАП 1 З 7 · НАСТРІЙ' },
      title: { en: 'Curious', uk: 'Цікаво' },
      red: false,
      text: { en: 'Sees a post, taps the link; the site opens in the in-app browser.', uk: 'Бачить пост, натискає посилання; сайт відкривається у вбудованому браузері.' },
      label: { en: 'THE OBSTACLE', uk: 'ПЕРЕШКОДА' },
      obstacle: { en: 'The brand looks premium in the feed. The wait starts here: on mobile the page’s main image arrives after 13.5 s on the catalogue and 22.9 s on the product page — the norm is 2.5.', uk: 'У стрічці бренд виглядає дорого. Очікування починається тут: на мобільному головне зображення з’являється через 13,5 с у каталозі й 22,9 с на товарі — норма 2,5.' },
    },
    {
      mood: { en: 'STAGE 2 OF 7 · MOOD', uk: 'ЕТАП 2 З 7 · НАСТРІЙ' },
      title: { en: 'Likes the brand — but where next?', uk: 'Бренд подобається — але куди далі?' },
      red: false,
      text: { en: 'Scrolls the home page: hero photo, brand name, a carousel.', uk: 'Гортає головну: фото, назва бренду, карусель.' },
      label: { en: 'THE OBSTACLE', uk: 'ПЕРЕШКОДА' },
      obstacle: { en: 'No primary action on the first screen. The catalogue, drip bags, wholesale pitch, merch, subscription, map and contacts all sit on one page — a coffee buyer scrolls past wholesale and merch, a café owner scrolls past retail cards.', uk: 'На першому екрані немає головної дії. Каталог, дріп, оптова знижка, мерч, підписка, мапа й контакти — усе на одній сторінці: покупець кави гортає рекламу опту й мерчу, власник кав’ярні — роздрібні картки.' },
    },
    {
      mood: { en: 'STAGE 3 OF 7 · MOOD', uk: 'ЕТАП 3 З 7 · НАСТРІЙ' },
      title: { en: 'Choosing blind', uk: 'Обирає наосліп' },
      red: true,
      text: { en: 'Tries to compare six coffees.', uk: 'Намагається порівняти шість позицій.' },
      label: { en: 'THE OBSTACLE · DROP 1', uk: 'ПЕРЕШКОДА · ПАДІННЯ 1' },
      obstacle: { en: 'Cards show a name, a photo, a price and the same line “100% arabica” — no tasting notes, acidity or roast; no filter by brew method, no search. Tasting notes exist, but only after the choice, on the product page. The choice falls back to price.', uk: 'На картці лише назва, фото, ціна й однаковий рядок «100% арабіка» — ні нот, ні кислотності, ні обсмаження; ні фільтра за способом приготування, ні пошуку. Ноти є, але вже після вибору — на сторінці товару. Вибір іде за ціною.' },
    },
    {
      mood: { en: 'STAGE 4 OF 7 · MOOD', uk: 'ЕТАП 4 З 7 · НАСТРІЙ' },
      title: { en: 'Waiting, then a wall of text', uk: 'Очікування, потім стіна тексту' },
      red: true,
      text: { en: 'Reads about the lot, picks grind and weight.', uk: 'Читає про сорт, обирає помел і вагу.' },
      label: { en: 'THE OBSTACLE · DROP 2', uk: 'ПЕРЕШКОДА · ПАДІННЯ 2' },
      obstacle: { en: '22.9 s to the main image; the layout shifts while loading (CLS 0.72) — people aim at a button and miss. Two prices at the same size, an unlabelled grind select, a small buy button glued to the quantity field, a 15-line paragraph.', uk: '22,9 с до головного зображення; вміст стрибає під час завантаження (CLS 0,72) — людина цілиться в кнопку й промахується. Дві ціни поруч однаковим кеглем, помел без підпису, дрібна кнопка, злита з полем кількості, абзац на 15 рядків.' },
    },
    {
      mood: { en: 'STAGE 5 OF 7 · MOOD', uk: 'ЕТАП 5 З 7 · НАСТРІЙ' },
      title: { en: 'Counting a sum that isn’t final', uk: 'Рахує суму, яка не остаточна' },
      red: true,
      text: { en: 'Checks the total before committing.', uk: 'Перевіряє суму перед оформленням.' },
      label: { en: 'THE OBSTACLE', uk: 'ПЕРЕШКОДА' },
      obstacle: { en: '“Total” and “To pay” are identical lines — the delivery cost appears nowhere, although the product page promises 100 ₴ under 2 kg. Two black buttons compete; “often bought together” shows no prices and no buttons.', uk: '«Загалом» і «до оплати» — однакові рядки: вартості доставки немає ніде, хоча на товарі обіцяно 100 ₴ до 2 кг. Дві чорні кнопки конкурують; «часто беруть разом» — без цін і кнопок.' },
    },
    {
      mood: { en: 'STAGE 6 OF 7 · MOOD', uk: 'ЕТАП 6 З 7 · НАСТРІЙ' },
      title: { en: 'Nowhere to type the address', uk: 'Немає куди вписати адресу' },
      red: true,
      text: { en: 'Enters name, phone, email; picks delivery and payment.', uk: 'Вводить ім’я, телефон, email; обирає доставку й оплату.' },
      label: { en: 'THE OBSTACLE · DEEPEST DROP', uk: 'ПЕРЕШКОДА · НАЙГЛИБШЕ ПАДІННЯ' },
      obstacle: { en: 'The parcel network is selected, yet there is no city or branch field. Pickup in Dnipro is preselected. Selection markers read backwards. “Don’t call me” sits under the button — where nobody sees it before pressing.', uk: 'Обрано Нову Пошту, а полів міста й відділення немає. Самовивіз у Дніпрі — за замовчуванням. Позначки вибору читаються навпаки. «Можете мені не дзвонити» стоїть під кнопкою — де його не бачать до натискання.' },
    },
    {
      mood: { en: 'STAGE 7 OF 7 · MOOD', uk: 'ЕТАП 7 З 7 · НАСТРІЙ' },
      title: { en: 'Waiting for a call', uk: 'Чекає дзвінка' },
      red: true,
      text: { en: 'Waits for a call or an email.', uk: 'Чекає дзвінка або листа.' },
      label: { en: 'THE OBSTACLE', uk: 'ПЕРЕШКОДА' },
      obstacle: { en: 'No order number, no dispatch date, no tracking number — the order is completed by a manager’s phone call. And nothing brings the person back in three weeks, when the bag runs out.', uk: 'Ні номера замовлення, ні терміну відправки, ні ТТН — замовлення добирається дзвінком менеджера. І ніщо не повертає людину через три тижні, коли пачка закінчиться.' },
    },
  ],
};

// The card as it was (a screenshot) and as it should be (a mock in the shop's look).
export const card = {
  label: { en: '06 / CATALOGUE CARD · INTERACTIVE', uk: '06 / КАРТКА В КАТАЛОЗІ · ІНТЕРАКТИВ' },
  title: { en: 'The choice happens on the card, not on the product page.', uk: 'Вибір відбувається на картці, а не на сторінці товару.' },
  modes: [
    { en: 'NOW — AS ON THE SITE', uk: 'ЗАРАЗ — ЯК НА САЙТІ' },
    { en: 'SHOULD BE — DECIDE WITHOUT OPENING', uk: 'ЯК ТРЕБА — РІШЕННЯ БЕЗ ПЕРЕХОДУ' },
  ],
  shot: {
    file: 'card.png',
    alt: added('Catalogue card as it was on the site: price above the name, a wholesale line, the generic caption 100% arabica, Honduras', 'Картка в каталозі, якою вона була на сайті: ціна над назвою, рядок оптової ціни й однаковий підпис 100% арабіка, Гондурас'),
  },
  marks: {
    label: { en: 'WHAT THE MARKS POINT TO', uk: 'НА ЩО ВКАЗУЮТЬ ПОЗНАЧКИ' },
    items: [
      { en: '“565 ₴” — the retail price, set above the name', uk: '«565 ₴» — роздрібна ціна, над назвою' },
      { en: '“Wholesale order: 452 ₴” — a line the retail buyer doesn’t need', uk: '«Оптове замовлення: 452 ₴» — рядок, не потрібний роздрібному покупцю' },
      { en: '“100% arabica, Honduras” — the same line on every card; the button reads “Add to cart”', uk: '«100% арабіка, Гондурас» — однаковий рядок на всіх картках; кнопка — «Додати у кошик»' },
    ],
  },
  mock: {
    photo: { en: 'PRODUCT PHOTO', uk: 'ФОТО ТОВАРУ' },
    roasted: { en: 'ROASTED 05.08', uk: 'ОБСМАЖЕНО 05.08' },
    name: { en: 'Honduras La Paz', uk: 'Гондурас Ла-Пас' },
    line: { en: 'Sweet, with pear and jasmine — for those who don’t like acidity', uk: 'Солодка кава з грушею та жасмином — для тих, хто не любить кислотність' },
    chips: [{ en: 'pear', uk: 'груша' }, { en: 'jasmine', uk: 'жасмин' }, { en: 'sea buckthorn', uk: 'обліпиха' }],
    scales: [
      { label: { en: 'Acidity', uk: 'Кислотність' }, value: { en: 'low', uk: 'низька' }, width: 35 },
      { label: { en: 'Roast', uk: 'Обсмаження' }, value: { en: 'for filter', uk: 'під фільтр' }, width: 45 },
    ],
    brew: { en: 'Best in V60 · Chemex · Aeropress', uk: 'Найкраще у V60 · Chemex · Aeropress' },
    price: '565 ₴',
    per: { en: '250 g · ≈ 35–40 ₴ per cup', uk: '250 г · ≈ 35–40 ₴ за чашку' },
    button: { en: 'Add to cart', uk: 'Додати у кошик' },
  },
  now: {
    sev: 'crit',
    title: { en: 'One of the main points of loss', uk: 'Одна з головних точок втрати' },
    items: [
      { en: 'The price sits above the name — the eye reads the number first, not the coffee.', uk: 'Ціна стоїть вище назви — око спершу читає цифру, а не каву.' },
      { en: 'The second line is a wholesale price the retail buyer doesn’t need.', uk: 'Другий рядок — оптова ціна, яка роздрібному покупцю не потрібна.' },
      { en: '“100% arabica, Honduras” is identical on every card. No notes, acidity, roast, brew method or roast date.', uk: '«100% арабіка, Гондурас» однаковий у всіх позицій. Немає нот, кислотності, обсмаження, способу приготування, дати обсмаження.' },
    ],
  },
  fix: {
    title: { en: 'A decision without opening the product', uk: 'Рішення без переходу на товар' },
    items: [
      { en: 'One line of “who it’s for” — instead of guessing from the name.', uk: 'Один рядок «кому підійде» — замість здогадок за назвою.' },
      { en: 'Notes, acidity and roast compare at a glance between cards.', uk: 'Ноти, кислотність, обсмаження порівнюються поглядом між картками.' },
      { en: 'Roast date and price per cup justify the price.', uk: 'Дата обсмаження й ціна за чашку виправдовують ціну.' },
    ],
  },
  note: { en: 'Left: the card exactly as it was on the site (August 2025); the numbers point to the findings. “Should be” is a schematic of the proposed card.', uk: 'Зліва — картка точно як на сайті (серпень 2025); цифри вказують на знахідки. «Як треба» — схема запропонованої картки.' },
};
