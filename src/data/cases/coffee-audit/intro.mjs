// E-commerce UX Audit case page: the title, the hero, the filter of findings and sections 01 to 03. Texts are the
// legacy page's (coffee-audit.html), word for word, in both languages; tests/static/case-texts.test.mjs keeps them.

const same = (text) => ({ en: text, uk: text });

// The English title and description are the legacy page's; the Ukrainian title is new (rebuild step 4).
export const meta = {
  title: { en: 'E-commerce UX Audit — Vlad Filon', uk: 'E-commerce UX Audit · Кейс · Влад Філон' },
  description: 'UX audit of a specialty coffee roaster’s online shop — from an Instagram tap to the order confirmation — and a three-iteration plan. Case study by Vlad Filon.',
};

// The four tags of a finding (the filter, the key in 01, every finding card).
export const levels = {
  crit: { en: 'CRITICAL', uk: 'КРИТИЧНО' },
  imp: { en: 'IMPORTANT', uk: 'ВАЖЛИВО' },
  minor: { en: 'MINOR', uk: 'ДРІБНЕ' },
  good: { en: 'GOOD', uk: 'ДОБРЕ' },
};

export const hero = {
  kicker: { en: 'UX AUDIT · E-COMMERCE · 2025 · SPECIALTY COFFEE', uk: 'UX-АУДИТ · E-COMMERCE · 2025 · SPECIALTY-КАВА' },
  title: { en: ['E-commerce', 'UX Audit'], uk: ['UX-аудит', 'e-commerce'] },
  lead: { en: 'One of Ukraine’s leading specialty roasters — roastery, café and barista school in Dnipro, a business that has kept roasting and shipping through Russia’s full-scale war. The owner asked for an audit of the online shop: find what to improve, so that buying the coffee feels as good as the coffee itself.', uk: 'Одна з провідних specialty-обсмажувалень України — обсмажувальня, кав’ярня та школа бариста у Дніпрі; бізнес, що не зупинив обсмаження й відправки під час повномасштабної війни росії проти України. Власник звернувся за аудитом сайту: знайти, що покращити, щоб якість взаємодії з продуктом відповідала якості кави.' },
  facts: [
    {
      label: { en: 'CLIENT', uk: 'КЛІЄНТ' },
      value: { en: 'Specialty roaster, Dnipro', uk: 'Specialty-обсмажувальня, Дніпро' },
    },
    { label: { en: 'ROLE', uk: 'РОЛЬ' }, value: same('Experience Designer') },
    { label: { en: 'FORMAT', uk: 'ФОРМАТ' }, value: { en: 'Audit report + plan · UA', uk: 'Звіт з аудиту + план' } },
    { label: { en: 'TOOLS', uk: 'ІНСТРУМЕНТИ' }, value: same('Lighthouse, GA4 / GTM, Figma') },
  ],
  stats: [
    {
      tone: 'paper',
      value: '22.9 s',
      text: { en: 'until the product image appears on mobile · norm ≤ 2.5 s', uk: 'до появи фото товару на мобільному · норма ≤ 2,5 с' },
    },
    {
      tone: 'yellow',
      value: '0',
      text: { en: 'address or parcel-branch fields in the order form', uk: 'полів адреси чи відділення у формі замовлення' },
    },
    {
      tone: 'blue',
      value: '3 / 6',
      text: { en: 'buyer scenarios with no path on the site at all', uk: 'сценаріїв покупця без власного шляху на сайті' },
    },
    {
      tone: 'ink',
      value: '2 / 10',
      text: { en: 'repeat-purchase score — the most expensive line of the report', uk: 'оцінка повторних покупок — найдорожчий рядок звіту' },
    },
  ],
};

// The count is printed for the full list; the script writes "N of M" when one tag is chosen.
export const filter = {
  label: { en: 'FILTER FINDINGS', uk: 'ФІЛЬТР ЗНАХІДОК' },
  all: { en: 'ALL', uk: 'УСІ' },
  count: { en: '73 tagged findings', uk: '73 позначених знахідок' },
  words: { en: 'tagged findings', uk: 'позначених знахідок' },
  of: { en: 'of', uk: 'із' },
};

export const context = {
  label: { en: '01 / CONTEXT', uk: '01 / КОНТЕКСТ' },
  title: { en: 'A site that shows coffee — and barely helps to choose it.', uk: 'Сайт показує каву — і майже не допомагає її обрати.' },
  brand: {
    label: { en: 'THE BRAND', uk: 'БРЕНД' },
    text: { en: 'One of Ukraine’s leading specialty roasters. A roastery, a café and a barista school in Dnipro whose graduates have opened cafés of their own; wholesale to coffee shops across the country; beans, drip bags and merch online. Through Russia’s full-scale war — in a city under regular missile attacks — the business has kept roasting, teaching and shipping. That resilience is the brand’s strongest story; the site is where it is least visible.', uk: 'Одна з провідних specialty-обсмажувалень України. Обсмажувальня, кав’ярня та школа бариста у Дніпрі, випускники якої відкрили власні кав’ярні; опт для кав’ярень по всій країні; кава, дрипи й мерч онлайн. Під час повномасштабної війни росії проти України — у місті, яке регулярно обстрілюють, — бізнес не зупинив обсмаження, навчання й відправки. Ця стійкість — найсильніша історія бренду; на сайті її видно найменше.' },
  },
  brief: {
    label: { en: 'THE BRIEF', uk: 'ЗАПИТ' },
    text: { en: 'The owner came with one request: audit the site and find what to improve — where buyers get lost, what stops them from ordering — so that the quality of interaction with the product matches the quality of the coffee. Traffic comes from Instagram; the site is custom-built on React.', uk: 'Власник прийшов з одним запитом: провести аудит сайту і знайти, що покращити — де губляться покупці, що заважає їм замовити, — щоб якість взаємодії з продуктом відповідала якості кави. Трафік — з Instagram; сайт власної розробки на React.' },
  },
  missing: {
    label: { en: 'WHAT’S NOT HERE', uk: 'ЧОГО ТУТ НЕМАЄ' },
    text: { en: 'No analytics data and no tests with real buyers were available. Impact estimates are reasoned hypotheses — the report names no expected conversion figure. The first step of the engagement is to wire up measurement so changes can be measured, not felt.', uk: 'Даних аналітики й тестів із покупцями не було. Оцінки впливу — обґрунтовані гіпотези; звіт ніде не називає очікуваний відсоток конверсії. Перший крок співпраці — підключити вимірювання, щоб зміни можна було виміряти, а не відчувати.' },
  },
  tags: {
    label: { en: 'HOW FINDINGS ARE TAGGED', uk: 'ЯК ПОЗНАЧЕНО ЗНАХІДКИ' },
    items: [
      { en: 'affects orders today', uk: 'впливає на замовлення сьогодні' },
      { en: 'affects confidence in the choice', uk: 'впливає на впевненість вибору' },
      { en: 'the feel of quality, the details', uk: 'відчуття якості й деталі' },
      { en: 'works — keep it', uk: 'працює — варто зберегти' },
    ],
  },
  checked: {
    label: { en: 'WHAT WAS CHECKED', uk: 'ЩО ПЕРЕВІРЕНО' },
    items: [
      { en: '<strong>Heuristic evaluation</strong> of every desktop page: home, catalogue, product, cart, checkout, school, accessories, contacts', uk: '<strong>Евристична оцінка</strong> усіх сторінок на десктопі: головна, каталог, товар, кошик, оформлення, школа, аксесуари, контакти' },
      { en: '<strong>Six buyer scenarios</strong> and how complete each path is', uk: '<strong>Шість типів покупця</strong> й повнота шляху кожного' },
      { en: '<strong>Purchase funnel</strong>: catalogue → card → cart → checkout → payment', uk: '<strong>Воронка покупки</strong>: каталог → картка → кошик → оформлення → оплата' },
      { en: '<strong>End-to-end mobile walkthrough</strong> of the same path on a phone', uk: '<strong>Наскрізний мобільний прохід</strong> того самого шляху на телефоні' },
      { en: '<strong>Order-form usability</strong>: fields, labels, states, validation, microcopy', uk: '<strong>Юзабіліті форми</strong>: поля, підписи, стани, валідація, мікротексти' },
      { en: '<strong>Performance</strong>: Lighthouse in mobile mode, LCP and CLS', uk: '<strong>Продуктивність</strong>: Lighthouse у мобільному режимі, LCP і CLS' },
      { en: '<strong>Accessibility heuristics</strong>: contrast, field labels, selection states, tap targets', uk: '<strong>Евристики доступності</strong>: контраст, підписи полів, стани вибору, зони натискання' },
      { en: '<strong>Measurability</strong>: GTM and GA4, e-commerce events, Meta pixel', uk: '<strong>Вимірюваність</strong>: GTM і GA4, події e-commerce, піксель Meta' },
      { en: '<strong>Technical SEO</strong>: structured data, URLs, risks of restructuring', uk: '<strong>Технічне SEO</strong>: структуровані дані, адреси сторінок, ризики зміни структури' },
      { en: '<strong>Information architecture</strong> and navigation', uk: '<strong>Інформаційна архітектура</strong> й навігація' },
      { en: '<strong>Data consistency</strong> across sections: countries, prices, terms, company details', uk: '<strong>Консистентність даних</strong> між розділами: країни, ціни, умови, реквізити' },
      { en: '<strong>Benchmark</strong> against standard specialty-coffee retail patterns', uk: '<strong>Бенчмаркінг</strong> зі стандартними рішеннями specialty-рітейлу' },
    ],
  },
  note: { en: 'The client is not named in the copy. Screenshots are from the site as it was during the audit (August 2025); every number is from the report.', uk: 'У тексті клієнт не називається. Скриншоти — з сайту на момент аудиту (серпень 2025); усі цифри — зі звіту.' },
};

// Each area's score out of 10 and the section its bar leads to.
export const assessment = {
  label: { en: '02 / OVERALL ASSESSMENT', uk: '02 / ЗАГАЛЬНА ОЦІНКА' },
  title: { en: 'The problem isn’t the visual design.', uk: 'Проблема не у візуальному дизайні.' },
  verdict: { en: 'The site is not template-built: strong identity, quality product photography, clean typography. It looks more expensive than most Ukrainian coffee shops.', uk: 'Сайт зроблений не за шаблоном: сильна айдентика, якісна предметна фотографія, чиста типографіка. Він виглядає дорожче за більшість українських магазинів кави.' },
  text: [
    { en: 'The problem is that the site shows the product while barely helping to choose it. Tasting notes exist on the product page — but not in the catalogue, where the choice actually happens.', uk: 'Проблема в тому, що сайт показує продукцію, майже не допомагаючи обрати. Смакові ноти є на сторінці товару — але не в каталозі, де вибір і відбувається.' },
    { en: 'The second half of the path is weaker than the first: the order form has no address or parcel-branch field at all, and the delivery cost is shown nowhere before the end.', uk: 'Друга половина шляху слабша за першу: у формі замовлення немає жодного поля адреси чи відділення, а вартість доставки не показана ніде до кінця.' },
    { en: 'The stack itself is modern and fit to build on — but on mobile the product page’s main content appears after 22.9 seconds, losing buyers before they ever see the coffee.', uk: 'Сама технологічна основа сучасна й придатна до розвитку — але на мобільному головний вміст сторінки товару з’являється через 22,9 секунди, і це втрачає покупців ще до того, як вони побачать каву.' },
  ],
  conclusion: { en: 'So a full redesign isn’t needed. The choosing and buying scenarios need to be built onto an already strong foundation.', uk: 'Тому повний редизайн не потрібен. Потрібно добудувати сценарії вибору й покупки на вже сильному фундаменті.' },
  scale: {
    label: { en: 'STATE BY AREA', uk: 'СТАН ПО НАПРЯМКАХ' },
    hint: { en: 'tap a bar → jump to the finding', uk: 'натисніть → перейти до знахідки' },
    note: { en: 'Not a benchmark — the report’s findings on one scale: <strong>9–10</strong> nothing to fix, <strong>6–8</strong> the buyer lacks what they need to decide, <strong>4–5</strong> loses some buyers, <strong>3 and below</strong> breaks orders or data.', uk: 'Не бенчмарк, а знахідки звіту за однією шкалою: <strong>9–10</strong> — виправляти нічого, <strong>6–8</strong> — покупець не отримує потрібного для рішення, <strong>4–5</strong> — втрачає частину покупців, <strong>3 і нижче</strong> — ламає замовлення або дані.' },
  },
  areas: [
    { area: { en: 'Identity & photography', uk: 'Айдентика та фотографія' }, score: 9, target: 's03' },
    { area: { en: 'Product page', uk: 'Сторінка товару' }, score: 6, target: 's08' },
    { area: { en: 'Site structure', uk: 'Структура сайту' }, score: 5, target: 's11' },
    { area: { en: 'Catalogue cards', uk: 'Картки в каталозі' }, score: 4, target: 's06' },
    { area: { en: 'Data & copy accuracy', uk: 'Точність даних і текстів' }, score: 3, target: 's07' },
    { area: { en: 'Checkout', uk: 'Оформлення замовлення' }, score: 3, target: 's09' },
    { area: { en: 'Mobile speed', uk: 'Швидкість на мобільному' }, score: 3, target: 's14' },
    { area: { en: 'Repeat purchases', uk: 'Повторні покупки' }, score: 2, target: 's10' },
  ],
};

export const works = {
  label: { en: '03 / WHAT ALREADY WORKS', uk: '03 / ЩО ВЖЕ ЗРОБЛЕНО ДОБРЕ' },
  title: { en: 'The foundation to keep.', uk: 'Фундамент, який варто зберегти.' },
  lead: { en: 'This is what holds the brand’s positioning — none of it should be touched during the changes.', uk: 'Саме це тримає позиціювання бренду — його не варто чіпати під час змін.' },
  items: [
    { en: 'Strong identity and product photography', uk: 'Сильна айдентика й предметна фотографія' },
    { en: '4 photos per product', uk: '4 фото на товар' },
    { en: 'Tasting notes on the product page', uk: 'Смакові ноти на сторінці товару' },
    { en: 'Grind options for every brew method', uk: 'Вибір помелу під усі способи приготування' },
    { en: '250 g / 1 kg weight options', uk: 'Вибір ваги 250 г / 1 кг' },
    { en: 'Detailed origin and fermentation story', uk: 'Детальний опис походження й ферментації' },
    { en: 'Specs: roast, process, variety', uk: 'Характеристики: обсмаження, обробка, сорт' },
    { en: 'Four delivery methods, including marketplace delivery', uk: 'Чотири способи доставки, включно з маркетплейсом' },
    { en: 'Card payment with Apple / Google Pay', uk: 'Оплата картою з Apple / Google Pay' },
    { en: 'Promo codes and “often bought together”', uk: 'Промокоди й «часто беруть разом»' },
    { en: 'Wholesale price list from 3 kg', uk: 'Оптовий прайс від 3 кг' },
    { en: 'Map with a route to the roastery', uk: 'Мапа з маршрутом до обсмажувальні' },
    { en: 'School: 5 courses, duration, trainer, application form', uk: 'Школа: 5 курсів, тривалість, тренер, форма заявки' },
    { en: '“You don’t have to call me” option at checkout', uk: '«Можете мені не дзвонити» в оформленні' },
  ],
};
