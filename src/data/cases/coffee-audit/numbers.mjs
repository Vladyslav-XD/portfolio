// E-commerce UX Audit case page, sections 14 to 16: the technical state, the benchmark, the summary and the math. The legacy page's texts, word for word, in both languages.

// 14 · Lighthouse in mobile mode (amber: a value between the norm and the worst), and what to do.
export const technical = {
  label: { en: '14 / TECHNICAL STATE', uk: '14 / ТЕХНІЧНИЙ СТАН' },
  title: { en: '22.9 seconds to the product image.', uk: '22,9 секунди до головного зображення товару.' },
  lead: { en: 'Lighthouse in mobile mode. A person from Instagram opens the link on a phone and looks at an empty screen longer than they’re willing to wait — worst of all on the very page where the purchase decision is made.', uk: 'Заміри Lighthouse у мобільному режимі. Людина з Instagram відкриває посилання на телефоні й бачить порожній екран довше, ніж готова чекати. Найгірше — саме на сторінці товару, де ухвалюють рішення про покупку.' },
  table: {
    heads: [
      { en: 'MOBILE METRIC', uk: 'ПОКАЗНИК НА МОБІЛЬНОМУ' },
      { en: 'CATALOGUE', uk: 'КАТАЛОГ' },
      { en: 'PRODUCT', uk: 'ТОВАР' },
    ],
    rows: [
      {
        metric: { en: 'Until the main image appears (LCP)', uk: 'Поки з’явиться головне зображення (LCP)' },
        norm: { en: 'norm — up to 2.5 s', uk: 'норма — до 2,5 с' },
        values: ['13.5 s', '22.9 s'],
        amber: [false, false],
      },
      {
        metric: { en: 'Layout shift while loading (CLS)', uk: 'Зсув верстки під час завантаження (CLS)' },
        norm: { en: 'norm — up to 0.1', uk: 'норма — до 0,1' },
        values: ['0.155', '0.72'],
        amber: [true, false],
      },
      {
        metric: { en: 'Overall performance score', uk: 'Загальна оцінка швидкості' },
        norm: { en: 'of 100', uk: 'зі 100' },
        values: ['54', '36'],
        amber: [true, false],
      },
    ],
    note: { en: 'A shift of 0.72 is a very high level of layout instability: elements visibly move while loading, and mis-taps rise. The product page makes <strong>107 requests</strong>, loads for <strong>10.5 seconds</strong> and weighs <strong>7.2 MB</strong>.', uk: 'Зсув 0,72 — дуже високий рівень нестабільності верстки: під час завантаження елементи помітно змінюють положення, і зростає ризик помилкового натискання. Сторінка робить <strong>107 запитів</strong>, вантажиться <strong>10,5 секунди</strong> й віддає <strong>7,2 МБ</strong>.' },
  },
  lists: [
    {
      label: { en: 'WHAT EATS THE SECONDS', uk: 'ЩО ЗАЙМАЄ ЦІ СЕКУНДИ' },
      items: [
        { en: 'Images: 814 kB of excess weight — heavy formats, no sizes per screen', uk: 'Зображення: 814 кБ зайвої ваги — важкі формати, без версій під розмір екрана' },
        { en: 'The embedded music player: <strong>1.25 MB</strong> — twice the site’s own code (611 kB), loaded for every visitor without a tap', uk: 'Вбудований плеєр: <strong>1,25 МБ</strong> — удвічі більше за основний код сайту (611 кБ), вантажиться в кожного без натискання' },
        { en: 'Unused JavaScript: 733 kB; caching not configured — 2.5 MB downloaded anew every visit', uk: 'Невикористаний JavaScript: 733 кБ; кешування не налаштоване — 2,5 МБ щоразу завантажуються заново' },
        { en: 'Render-blocking scripts: 2.7 seconds of pure waiting', uk: 'Скрипти, які блокують показ: 2,7 секунди чистого очікування' },
      ],
    },
    {
      label: { en: 'WHAT TO DO', uk: 'ЩО З ЦИМ РОБИТИ' },
      items: [
        { en: 'Convert photos to WebP, serve different sizes for different screens', uk: 'Перевести фото у WebP, віддавати різні розміри під різні екрани' },
        { en: 'Load the player only after the button is tapped', uk: 'Підключати плеєр тільки після натискання кнопки' },
        { en: 'Configure caching of static files', uk: 'Налаштувати кешування статичних файлів' },
        { en: 'Reserve dimensions for blocks that load late', uk: 'Задати розміри блокам, які підвантажуються' },
      ],
      end: { en: 'I write the technical requirements and check the result. These look like local changes that don’t need a rebuild; the exact scope is set after a technical estimate.', uk: 'Я складаю технічні вимоги й перевіряю результат. Попередньо це локальні зміни, які не потребують перебудови сайту; точний обсяг визначається після технічної оцінки.' },
    },
  ],
  known: {
    tag: { en: 'WHAT IS', uk: 'ЩО Є' },
    title: { en: 'What the site runs on', uk: 'На чому працює сайт' },
    text: { en: 'A custom build, not a site builder: a React front end, Node.js and Express on the server, MongoDB judging by the shape of the requests, Nginx in front. Good news for the first iteration — no platform change is needed to integrate parcel-branch selection.', uk: 'Це індивідуальна розробка, а не конструктор: інтерфейс на React, серверна частина на Node.js та Express, дані — судячи зі структури запитів, у MongoDB, попереду Nginx. Для першої ітерації це хороша новина: інтеграція вибору відділення не потребує зміни платформи.' },
  },
  findings: [
    {
      sev: 'crit',
      title: { en: 'Accessibility: spot-checked, already visible', uk: 'Доступність: перевірено вибірково, і вже видно' },
      text: { en: 'Light-grey service text on white fails minimum contrast — some people simply don’t read it. Field labels exist only as placeholders. Selection markers are inverted. Not a full accessibility audit, but these three are cheap — fix them first.', uk: 'Службові тексти світло-сірим по білому не проходять мінімальний контраст — частина людей просто не читає їх. Підписи полів існують лише як підказка. Позначки вибору залиті навпаки. Повного аудиту доступності не було, але ці три речі дешеві — виправити першими.' },
    },
    {
      sev: 'imp',
      title: { en: 'SEO 100/100 means less than it seems', uk: 'Оцінка SEO 100 зі 100 означає менше, ніж здається' },
      text: { en: 'The only green Lighthouse score — but it checks basic hygiene only: a meta description, crawlable links, readable type. It doesn’t check what sells: no Product structured data (price and stock right in search results), and the catalogue lives on the home page with no URLs to rank.', uk: 'Єдина зелена оцінка Lighthouse — але вона перевіряє лише базову гігієну: meta-опис, посилання, розмір тексту. Вона не перевіряє того, що приносить продажі: у товарів немає структурованих даних Product (ціна й наявність прямо в результатах пошуку), а каталог живе на головній і не має власних адрес, під які можна ранжуватись.' },
    },
    {
      sev: 'imp',
      title: { en: 'Analytics installed — order events unverified', uk: 'Аналітика підключена — події замовлення треба перевірити' },
      text: { en: 'Google Tag Manager and Analytics are on the site. Whether “added to cart”, “began checkout” and “paid” are sent is visible only from the owner’s account. Without them no change can be verified — there will only be a feeling of “seems better”.', uk: 'Google Tag Manager і Google Analytics на сайті є. Чи передаються події «додав у кошик», «почав оформлення», «оплатив» — видно лише з акаунта власника. Без них жодна зміна не піддається перевірці: буде тільки відчуття «начебто краще».' },
    },
    {
      sev: 'imp',
      title: { en: 'Instagram traffic that can’t be re-reached', uk: 'Instagram дає трафік, який нічим не наздогнати' },
      text: { en: 'Visitors come from Instagram, yet I saw no Meta pixel on the site — to be confirmed on the live site together with the events. Without it there is no retargeting: showing the very coffee a person looked at.', uk: 'Люди приходять із Instagram, а пікселя Meta на сайті я не побачив — перевірити на живому сайті разом із подіями. Без нього втрачається ретаргетинг у Meta — показ саме того товару, який людина дивилась.' },
    },
    {
      sev: 'imp',
      title: { en: 'Legal pages: one dead, one missing', uk: 'Юридичні сторінки: одна не відкривається, іншої немає' },
      text: { en: '“Terms” in the footer leads nowhere; I found no privacy policy. For a shop taking card payments both need to be in order, with the exact list of documents checked against the payment provider’s requirements. Company details in the footer are present — good, and rare. Moving the catalogue to its own page also needs redirects and an updated sitemap prepared in advance.', uk: '«Terms» у футері веде в нікуди, політики конфіденційності я не знайшов. Умови продажу й обробку персональних даних варто привести до ладу, а перелік документів звірити з вимогами платіжного сервісу. Реквізити у футері вказані — це добре й трапляється рідко. Винесення каталогу на окрему сторінку теж потребує заздалегідь підготованих редиректів і оновленої карти сайту.' },
    },
  ],
  box: [
    { en: '<strong>What gets done first.</strong> Analytics events — I set them up myself, because without data no change can be verified; if products, sums or the completed order aren’t passed from the site, individual events will need a developer. Then contrast, field labels and the player’s weight — local changes, no rebuild.', uk: '<strong>Що з цього робиться в першу чергу.</strong> Налаштування аналітики веду сам — без цих даних жодну зміну неможливо перевірити; якщо дані про товари, суми чи завершене замовлення не передаються із сайту, для окремих подій знадобиться програміст. Далі — контраст, підписи полів і оптимізація плеєра: локальні зміни без перебудови сайту.' },
    { en: 'Structured data for products, catalogue redirects and the legal pages go on a separate list for the second iteration — so that restructuring doesn’t cost positions in Google.', uk: 'Структуровані дані для товарів, редиректи каталогу й юридичні сторінки — окремим списком до другої ітерації, щоб зміна структури не коштувала позицій у Google.' },
  ],
};

// 15 · Patterns buyers expect, why they work and what this site has.
export const benchmark = {
  label: { en: '15 / HOW OTHER ROASTERS SOLVE IT', uk: '15 / ЯК ЦЕ ВИРІШУЮТЬ ІНШІ ОБСМАЖУВАЧІ' },
  title: { en: 'Patterns buyers already expect.', uk: 'Рішення, яких покупець уже очікує.' },
  lead: { en: 'Solutions that have become so common in coffee retail that the buyer takes them for granted.', uk: 'Рішення, які в торгівлі кавою стали звичними настільки, що покупець їх уже очікує.' },
  heads: [
    { en: 'COMMON SOLUTION', uk: 'ПОШИРЕНЕ РІШЕННЯ' },
    { en: 'WHY IT WORKS', uk: 'ЧОМУ ЦЕ ПРАЦЮЄ' },
    { en: 'ON THIS SITE', uk: 'НА ЦЬОМУ САЙТІ' },
  ],
  rows: [
    {
      solution: { en: 'Filter by brew method', uk: 'Фільтр за способом приготування' },
      why: { en: 'People know their brewer, not the region name — one of the clearest filters for a buyer.', uk: 'Людина знає свою кавоварку, а не назву регіону. Це один із найзрозуміліших фільтрів для покупця.' },
      here: { en: 'No filter, no search', uk: 'Немає ні фільтра, ні пошуку' },
    },
    {
      solution: { en: 'Tasting notes and acidity on the card', uk: 'Смакові ноти й кислотність на картці' },
      why: { en: 'Comparison happens at a glance between cards, without page changes.', uk: 'Порівняння відбувається поглядом між картками, без переходів.' },
      here: { en: 'On the product, not in the catalogue', uk: 'Є на товарі, немає в каталозі' },
    },
    {
      solution: { en: 'Roast date on the bag and on the site', uk: 'Дата обсмаження на пачці й на сайті' },
      why: { en: 'The main proof of freshness and the main justification of the price.', uk: 'Головний доказ свіжості й головне виправдання ціни.' },
      here: { en: 'Nowhere', uk: 'Немає ніде' },
    },
    {
      solution: { en: 'A 2–3-question picker for newcomers', uk: 'Підбір за 2–3 питаннями для новачків' },
      why: { en: 'Removes the typical fear of picking the wrong one.', uk: 'Знімає типовий страх обрати не те.' },
      here: { en: 'None', uk: 'Немає' },
    },
    {
      solution: { en: 'Subscription with pause and skip-a-month', uk: 'Підписка з паузою й пропуском місяця' },
      why: { en: 'Creates a regular repurchase rhythm and helps forecast roasting volumes.', uk: 'Створює регулярний сценарій повторної покупки й допомагає прогнозувати обсяги обсмаження.' },
      here: { en: 'None', uk: 'Немає' },
    },
    {
      solution: { en: 'A separate entrance for cafés', uk: 'Окремий вхід для кав’ярень' },
      why: { en: 'Wholesale and retail are different people with different questions and different baskets.', uk: 'Опт і роздріб — різні люди з різними питаннями й різним чеком.' },
      here: { en: 'Wholesale price shown to retail buyers', uk: 'Оптова ціна показана роздрібному покупцю' },
    },
    {
      solution: { en: 'Parcel-branch selection in the form', uk: 'Вибір відділення Нової Пошти у формі' },
      why: { en: 'The standard of Ukrainian e-commerce; without it the order is completed by phone.', uk: 'Стандарт українського e-commerce; без нього замовлення добирається дзвінком.' },
      here: { en: 'No address field at all', uk: 'Немає поля адреси взагалі' },
    },
  ],
};

// 16 · What the losses cost and what repeat purchases add.
export const math = {
  label: { en: '16 / AUDIT SUMMARY & THE MATH', uk: '16 / ПІДСУМОК АУДИТУ І МАТЕМАТИКА' },
  title: { en: 'Not a new design — a finished buying experience.', uk: 'Не новий дизайн — добудований досвід покупки.' },
  lead: { en: 'The brand and the product are already strong. The next step is helping to choose the coffee, letting people order without a phone call, and giving them a reason to return. The most expensive things right now are the simple ones: a missing address field, an unknown delivery cost, a wrong country in captions. Days to fix, not months.', uk: 'Бренд і продукт уже сильні. Наступний крок — не новий дизайн, а користувацький досвід: допомогти обрати каву, дати оформити замовлення без дзвінка й повернутися знову. Найдорожче зараз коштують не складні речі, а прості: відсутнє поле адреси, невідома вартість доставки й невірна країна в описах. Це виправляється за дні, а не за місяці.' },
  cost: {
    label: { en: 'WHAT IT COSTS EVERY MONTH', uk: 'СКІЛЬКИ ЦЕ КОШТУЄ ЩОМІСЯЦЯ' },
    value: { en: '≈ €240', uk: '≈ 11 500 ₴' },
    per: { en: '≈ 11 500 ₴ · per month', uk: '≈ 240 € · на місяць' },
    text: { en: 'If the address-less form, the unknown delivery cost and the 22.9-second wait cost <strong>one</strong> order a day — €8 × 30, counted at the cheapest bag (385 ₴). The sum repeats every month while the path stays as it is; the fix is made once.', uk: 'Якщо через форму без адреси, невідому доставку й 22,9 секунди до головного вмісту втрачається <strong>одне</strong> замовлення на день — 385 ₴ × 30, за найдешевшою пачкою. Ця сума повторюється кожного місяця, поки шлях покупки лишається таким; виправлення — один раз.' },
  },
  scenario: {
    label: { en: 'A SCENARIO FOR ONE HUNDRED BUYERS', uk: 'СЦЕНАРІЙ ДЛЯ СТА ПОКУПЦІВ' },
    bars: [
      { label: { en: 'Buy once', uk: 'Купують один раз' }, value: { en: '€800', uk: '38 500 ₴' }, width: 25 },
      {
        label: { en: 'Buy four times a year', uk: 'Купують чотири рази на рік' },
        value: { en: '€3 200', uk: '154 000 ₴' },
        width: 100,
      },
    ],
    diff: {
      label: { en: 'DIFFERENCE PER YEAR', uk: 'РІЗНИЦЯ ЗА РІК' },
      value: { en: '+ €2 400', uk: '+115 500 ₴' },
      per: { en: '≈ 115 500 ₴', uk: '≈ 2 400 €' },
    },
    text: { en: 'What the same hundred buyers add if they return four times a year instead of once. Not a sales forecast — an illustration of repeat-purchase economics at the current bag price. How many orders it really is, the analytics funnel will show; that’s why it is the first work item, not the last.', uk: 'Стільки додають ті самі сто покупців, якщо повертаються чотири рази на рік замість одного. Це не прогноз продажів, а ілюстрація економіки повторної покупки на поточній ціні пачки. Скільком саме замовленням це відповідає — покаже налаштований шлях до замовлення в аналітиці. Тому він і стоїть першим пунктом роботи, а не наприкінці.' },
  },
  note: { en: 'I don’t forecast conversion — there is no data, and any figure would be invented. But multiplication on the client’s own prices shows the scale. Euro figures at ≈ 48 ₴ / €, the rate at the time of the audit.', uk: 'Я не прогнозую конверсію — для цього немає даних, і будь-яка цифра була б вигаданою. Але множення робиться на власних цінах клієнта, і воно показує масштаб.' },
};
