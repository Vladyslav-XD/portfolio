// E-commerce UX Audit case page, sections 10 and 11: trust and repeat purchases, the first screen and the structure. The legacy page's texts, word for word, in both languages; a mock's
// texts are listed in reading order.

// An image description the legacy page had in English only: its Ukrainian is new copy (rebuild step 4),
// approved by Vlad on 8 Dec 2026.
const added = (en, uk) => ({ en, uk });

// 10 · Findings before the first purchase and after it, and what a returning buyer is worth.
export const trust = {
  label: { en: '10 / TRUST & REPEAT PURCHASES', uk: '10 / ДОВІРА І ПОВТОРНІ ПОКУПКИ' },
  title: { en: 'Coffee runs out. The site doesn’t use that.', uk: 'Кава закінчується. Сайт цим не користується.' },
  lead: { en: 'A 250 g bag is roughly 14–16 cups — a natural repurchase cycle every 2–4 weeks. The site does nothing with it. And before the first purchase it offers no proof that an unfamiliar brand deserves 385 ₴ (≈ 8 €) for a bag.', uk: 'Пачка 250 г — це приблизно 14–16 чашок, тобто природний цикл повторної покупки раз на 2–4 тижні. Цей цикл сайт не використовує ніяк. А до першої покупки не дає доказів, що незнайомому бренду можна віддати 385 ₴ за пачку.' },
  columns: [
    { en: 'BEFORE THE FIRST PURCHASE', uk: 'ПЕРЕД ПЕРШОЮ ПОКУПКОЮ' },
    { en: 'SECOND PURCHASE AND ON', uk: 'ДРУГА ПОКУПКА І ДАЛІ' },
  ],
  findings: [
    {
      sev: 'crit',
      title: { en: 'Not a single review', uk: 'Немає жодного відгуку' },
      text: { en: 'No ratings, no reviews, no buyer mentions — at a price above the supermarket. Someone seeing the brand for the first time has no confirmation but your own words. 5–10 real quotes from Instagram messages would be enough.', uk: 'Ні оцінок, ні відгуків, ні згадок покупців — при ціні вищій за супермаркет. Людина, яка вперше бачить бренд, не має підтвердження, крім ваших слів. Достатньо 5–10 справжніх відгуків із Direct.' },
    },
    {
      sev: 'crit',
      title: { en: 'Nothing to come back to', uk: 'Повернутись нічим' },
      text: { en: 'No account, no order history, no subscription, no reminder email. Someone who has already paid walks the whole path again — including typing in all the details.', uk: 'Кабінету немає, історії замовлень немає, підписки немає, листа-нагадування немає. Людина, яка вже заплатила, проходить весь шлях заново — включно з ручним введенням даних.' },
    },
    {
      sev: 'imp',
      title: { en: 'No return or guarantee terms', uk: 'Немає умов повернення й гарантії' },
      text: { en: 'What happens if the coffee disappoints or arrives damaged is written nowhere. Clear terms for quality or damage problems lower the risk of a first purchase.', uk: 'Що робити, якщо кава не сподобалась або приїхала пошкодженою — не написано ніде. Чіткі умови дій у разі проблем із якістю або пошкодженням зменшують ризик першої покупки.' },
    },
    {
      sev: 'crit',
      title: { en: 'Email is collected only at checkout', uk: 'Email збирається тільки при замовленні' },
      text: { en: 'Whoever didn’t buy disappears for good. Instagram brings traffic but gives no list you can return to without an advertising budget.', uk: 'Хто не купив — зникає назавжди. Instagram дає трафік, але не дає списку, до якого можна повернутись без бюджету на рекламу.' },
    },
    {
      sev: 'imp',
      title: { en: 'Freshness is claimed, not proven', uk: 'Свіжість заявлена, але не доведена' },
      text: { en: 'Roasting in-house is the main edge over the supermarket. But there is no roast date, no dispatch time, no “roasted to order”.', uk: 'Ви обсмажуєте самі — головна перевага перед супермаркетом. Але немає ні дати обсмаження, ні терміну відправки, ні слів «обсмажуємо після замовлення».' },
    },
    {
      sev: 'imp',
      title: { en: 'Subscription — the biggest unused lever', uk: 'Підписка — найбільший невикористаний важіль' },
      text: { en: 'The cheapest sale: one decision by the buyer instead of twelve. The minimum: one-tap reorder, an email on day 21, a subscription with a skip-a-month option.', uk: 'Найдешевший продаж: одне рішення покупця замість дванадцяти. Мінімум — «купити знову» одним дотиком, лист на 21-й день і підписка з пропуском місяця.' },
    },
  ],
  box: {
    times: '×4',
    texts: [
      { en: 'The same buyer returning four times a year instead of once brings <strong>€32</strong> instead of <strong>€8</strong> (1 540 ₴ vs 385 ₴) — with no repeat acquisition cost. I count with the cheapest bag so the numbers don’t look inflated.', uk: 'Той самий покупець, який повертається чотири рази на рік замість одного, приносить <strong>1 540 ₴</strong> замість <strong>385 ₴</strong> — без повторних витрат на залучення. Рахую за найдешевшою пачкою, щоб цифри не виглядали накрученими.' },
      { en: 'That’s why “repeat purchases — 2/10” in the scorecard is the most expensive line of the whole report, if not the most visible.', uk: 'Тому оцінка «повторні покупки — 2/10» у таблиці на початку — найдорожчий рядок у всьому звіті, хоч і не найпомітніший.' },
    ],
  },
};

// 11 · The home page's first screen, its mock and the findings.
export const structure = {
  label: { en: '11 / FIRST SCREEN & STRUCTURE', uk: '11 / ПЕРШИЙ ЕКРАН І СТРУКТУРА' },
  title: { en: 'A hero without an action, a catalogue without a page.', uk: 'Перший екран без дії, каталог без сторінки.' },
  shot: {
    file: 'hero.jpg',
    alt: added('Home page first screen: brand name, tagline, a product carousel — no button', 'Перший екран головної: назва бренду, підзаголовок, карусель товарів і жодної кнопки'),
    source: { en: 'FROM THE SITE · CURRENT', uk: 'З САЙТУ · ЗАРАЗ' },
    caption: { en: 'The first screen: brand name, a tagline, a carousel — and nothing to press.', uk: 'Перший екран: назва бренду, підзаголовок, карусель — і нічого натиснути.' },
    label: { en: 'WHAT THE MARKS POINT TO', uk: 'НА ЩО ВКАЗУЮТЬ ПОЗНАЧКИ' },
    items: [
      { en: 'Menu: “Coffee ▾ · Accessories · Barista school · Contacts” — no search, no “For cafés”', uk: 'Меню: «Кава ▾ · Аксесуари · Школа бариста · Контакти» — без пошуку й «Для кав’ярень»' },
      { en: '“UA ▾” — a language switch with no second language, where the eye looks for search and account', uk: '«UA ▾» — перемикач мови без другої мови, там, де око шукає пошук і кабінет' },
      { en: '“Roasting and selling quality coffee in Ukraine” — a description, not a reason to buy; no button', uk: '«Виробництво і продаж якісної кави в Україні» — опис, а не причина купити; кнопки немає' },
      { en: '“Peru Cajamarca” — the carousel, the only thing that looks tappable', uk: '«Перу Кахамарка» — карусель, єдине, що схоже на дію' },
    ],
  },
  fix: {
    tag: { en: 'SHOULD BE', uk: 'ЯК МАЄ БУТИ' },
    title: { en: 'A value and one action above the fold', uk: 'Цінність і одна дія на першому екрані' },
    mock: [
      { en: 'Coffee · Drip · For cafés · School · Contacts', uk: 'Кава · Дрип · Для кав’ярень · Школа · Контакти' },
      { en: 'Search · Cart', uk: 'Пошук · Кошик' },
      { en: 'Freshly roasted specialty coffee, delivered across Ukraine', uk: 'Свіжообсмажена specialty-кава з доставкою по Україні' },
      { en: 'Roasted in Dnipro, shipped within 1–2 days · free delivery from 2 kg', uk: 'Обсмажуємо у Дніпрі, відправляємо за 1–2 дні · безкоштовна доставка від 2 кг' },
      { en: 'Choose coffee', uk: 'Обрати каву' },
      { en: 'Pick a coffee for me', uk: 'Підібрати каву' },
      { en: 'Own roastery in Dnipro', uk: 'Власна обсмажувальня у Дніпрі' },
      { en: 'Wholesale to cafés across Ukraine', uk: 'Опт для кав’ярень по Україні' },
      { en: 'Barista school', uk: 'Школа бариста' },
    ],
    notes: [
      { en: 'The headline says what and for whom; the button says what to do.', uk: 'Заголовок каже що і для кого; кнопка — що робити.' },
      { en: 'Search and cart where the eye expects them; “For cafés” and “Pick a coffee” in the first-level menu.', uk: 'Пошук і кошик там, де їх шукає око; «Для кав’ярень» і «Підібрати каву» — у першому рівні меню.' },
    ],
  },
  findings: [
    {
      sev: 'crit',
      title: { en: 'A first screen with no primary action', uk: 'Перший екран без головної дії' },
      text: { en: 'The photo is strong, but the brand name and “Roasting and selling quality coffee in Ukraine” don’t say what to do next. The carousel is the only element that resembles an action, and it doesn’t read as a button.', uk: 'Фото сильне, але назва бренду й «Виробництво і продаж якісної кави в Україні» не кажуть, що робити далі. Карусель — єдиний елемент, схожий на дію, і він не читається як кнопка.' },
      more: [
        { en: 'Needs a “Choose coffee” button and a concrete value: “Freshly roasted specialty coffee, delivered across Ukraine”.', uk: 'Потрібна кнопка «Обрати каву» і конкретна цінність: «Свіжообсмажена specialty-кава з доставкою по Україні».' },
      ],
    },
    {
      sev: 'imp',
      title: { en: 'The catalogue needs its own page', uk: 'Каталогу потрібна власна сторінка' },
      text: { en: 'Everything sits on the home page at once: catalogue, drip bags, bulk discount, B2B text, merch, subscription, map, contacts. While the catalogue is part of the home page it can’t grow into a real choosing tool — with filters, sorting, search and its own URL to run ads to, share on Instagram and rank in Google.', uk: 'Зараз на головній стоїть усе одразу: каталог кави, дріп, оптова знижка, текст про бізнес, мерч, підписка, мапа, контакти. Поки каталог є частиною головної, його складніше масштабувати як повноцінний інструмент вибору — з фільтрами, сортуванням, пошуком і власною адресою для реклами, Instagram і Google.' },
      more: [
        { en: 'Leave the home page a short road to purchase: hero with a button → 6 popular lots → coffee picker → drip → “For cafés” → about roasting → contacts.', uk: 'На головній лишити коротку дорогу до покупки: перший екран з кнопкою → 6 популярних позицій → підбір кави → дріп → «Для кав’ярень» → про обсмаження → контакти.' },
      ],
    },
    {
      sev: 'imp',
      title: { en: 'The top bar’s right side goes to the wrong thing', uk: 'Права частина верхньої панелі віддана не тому' },
      text: { en: 'Where the eye looks for search and account sits “UA|18+”. If there is no second language, the “UA” switch is dead — the space should go to search.', uk: 'Місце, де око шукає пошук і кабінет, займає «UA|18+». Якщо другої мови немає, перемикач «UA» мертвий — місце варто віддати пошуку.' },
    },
    {
      sev: 'imp',
      title: { en: 'The menu doesn’t cover the scenarios', uk: 'Меню не покриває сценарії' },
      text: { en: 'No search in the top bar; drip bags and wholesale have no pages of their own although they sell on the home page. Lift the “Coffee” submenu categories to the first level, together with “For cafés” and “Pick a coffee”.', uk: 'У верхній панелі немає пошуку, а дріп і опт не мають власних сторінок — хоча продаються на головній. Категорії з підменю «Кава» варто підняти в перший рівень разом із «Для кав’ярень» і «Підібрати каву».' },
    },
  ],
};
