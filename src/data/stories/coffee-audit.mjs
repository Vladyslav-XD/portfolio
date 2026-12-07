// The E-commerce UX Audit story: 8 slides, from the canvas boards coffee-audit-01 … -08 and their -ua twins.
// Texts, hidden names and image descriptions are the boards', in both languages (design-fixes E9, E10, J5, J21).
// A slide's `kind` picks its template (src/components/story/); `name` is its hidden name. Arrows and the select's ▾
// in the "Should be" mocks are drawn by the template, not stored here.

const same = (text) => ({ en: text, uk: text });

const SHOT = { en: 'From the site · 2025', uk: 'З сайту · 2025' };
const MOCK = { en: 'Should be', uk: 'Як має бути' };

/** A before-and-after slide: a screenshot of public/assets/images/stories/coffee-audit/ with its red frames, then the mock. */
const pair = ({ name, heading, shot, alt, marks, mock }) => ({
  kind: 'coffee-audit-pair', name, label: name, heading, tags: { shot: SHOT, mock: MOCK },
  shot, image: `/assets/images/stories/coffee-audit/${shot}.jpg`, alt, marks, mock,
});

export const coffeeAudit = {
  id: 'coffee-audit',
  slides: [
    {
      kind: 'coffee-audit-cover',
      name: { en: 'E-commerce UX audit', uk: 'UX-аудит e-commerce' },
      label: { en: 'UX audit · E-commerce · 2025', uk: 'UX-аудит · E-commerce · 2025' },
      title: { en: ['E-commerce', 'UX audit'], uk: ['E-commerce', 'UX-аудит'] },
      lead: { en: 'An audit of the online shop of one of Ukraine’s leading specialty roasters.', uk: 'Аудит інтернет-магазину однієї з провідних specialty-обсмажувалень України.' },
      // The buyer's path: where the business loses, a red square ("critical") or a yellow one ("important"); the ends are rings.
      path: { en: 'From an Instagram tap to the next order', uk: 'Від переходу з Instagram до наступного замовлення' },
      levels: { critical: { en: 'critical', uk: 'критично' }, important: { en: 'important', uk: 'важливо' } },
      stops: [
        { text: { en: 'Instagram tap', uk: 'Перехід з Instagram' } },
        { text: { en: 'First screen', uk: 'Перший екран' }, level: 'critical' },
        { text: { en: 'Product page', uk: 'Сторінка товару' }, level: 'critical' },
        { text: { en: 'Cart', uk: 'Кошик' }, level: 'critical' },
        { text: { en: 'Checkout', uk: 'Оформлення' }, level: 'critical' },
        { text: { en: 'Order form', uk: 'Форма замовлення' }, level: 'important' },
        { text: { en: 'After the order', uk: 'Після замовлення' } },
      ],
      client: { en: 'Client: specialty roaster, Dnipro', uk: 'Клієнт: specialty-обсмажувальня, Дніпро' },
    },
    {
      kind: 'coffee-audit-did',
      name: { en: 'What I checked', uk: 'Що я перевірив' },
      label: { en: 'What I checked · 2025', uk: 'Що я перевірив · 2025' },
      heading: { en: 'Every page, against known principles.', uk: 'Кожна сторінка за відомими принципами.' },
      facts: [
        { label: { en: 'Role', uk: 'Роль' }, value: { en: 'Experience designer', uk: 'Дизайнер досвіду' } },
        { label: { en: 'Tools', uk: 'Інструменти' }, value: same('Figma · FigJam · Claude Design · Lighthouse · Google Analytics 4 · Google Tag Manager') },
      ],
      points: [
        { en: 'Usability of every page, against proven UX principles', uk: 'Зручність кожної сторінки за перевіреними принципами UX' },
        { en: 'The buyer journey, from an Instagram tap to the order confirmation', uk: 'Шлях покупця від переходу з Instagram до підтвердження замовлення' },
        { en: 'Buyer scenarios and the mobile path', uk: 'Сценарії покупців і мобільний шлях' },
        { en: 'Page speed and accessibility', uk: 'Швидкість сторінок і доступність' },
        { en: 'Analytics: whether the shop sees where buyers drop off', uk: 'Аналітика: чи бачить магазин, де покупці йдуть' },
        { en: 'Competitor analysis', uk: 'Аналіз конкурентів' },
      ],
    },
    {
      kind: 'coffee-audit-losses',
      name: { en: 'Where the business loses', uk: 'Де бізнес втрачає' },
      label: { en: 'Where the business loses', uk: 'Де бізнес втрачає' },
      heading: { en: 'From the first screen to the next order.', uk: 'Від першого екрана до наступного замовлення.' },
      levels: { critical: { en: 'Critical', uk: 'Критично' }, important: { en: 'Important', uk: 'Важливо' } },
      rows: [
        { level: 'critical', page: { en: 'Speed', uk: 'Швидкість' }, law: same('LCP'), text: { en: '22.9 s to the product image on mobile; the norm is 2.5 s.', uk: '22,9 с до фото товару на телефоні; норма 2,5 с.' } },
        { level: 'critical', page: { en: 'First screen', uk: 'Перший екран' }, law: { en: 'Hierarchy', uk: 'Ієрархія' }, text: { en: 'A name, a tagline, a carousel: nothing to press.', uk: 'Назва, слоган, карусель і нічого, що можна натиснути.' } },
        { level: 'critical', page: { en: 'Product', uk: 'Товар' }, law: { en: 'Fitts', uk: 'Фіттс' }, text: { en: 'Price above the name; two equal prices; the button glued to the quantity.', uk: 'Ціна над назвою; дві однакові ціни; кнопка впритул до кількості.' } },
        { level: 'critical', page: { en: 'Cart', uk: 'Кошик' }, law: { en: 'Status', uk: 'Стан' }, text: { en: '“Total” equals “To pay”: no delivery line.', uk: '«Загалом» дорівнює «до оплати»: рядка доставки немає.' } },
        { level: 'critical', page: { en: 'Checkout', uk: 'Оформлення' }, law: { en: 'Errors', uk: 'Помилки' }, text: { en: 'Pickup preselected; filled means “not chosen”; no city or branch.', uk: 'Самовивіз обрано заздалегідь; заповнене означає «не обрано»; немає міста й відділення.' } },
        { level: 'important', page: { en: 'Form', uk: 'Форма' }, law: { en: 'Recall', uk: 'Пригадування' }, text: { en: 'Labels only as placeholders; the call choice under the button.', uk: 'Назви полів лише як підказки всередині; вибір дзвінка під кнопкою.' } },
        { page: { en: 'After the order', uk: 'Після замовлення' }, law: { en: 'Retention', uk: 'Утримання' }, text: { en: 'No order number or tracking; repeat purchases score 2 / 10.', uk: 'Немає номера замовлення й відстеження; повторні покупки на 2 / 10.' } },
      ],
    },
    pair({
      name: { en: 'Before and after · Product page', uk: 'До і після · Сторінка товару' },
      heading: { en: 'One price and a button that stands alone.', uk: 'Одна ціна й окрема кнопка.' },
      shot: 'product-page',
      alt: { en: 'On the site in 2025: two prices of the same size, retail and wholesale, a grind menu with no label, and the Add to cart button joined to the quantity.', uk: 'На сайті у 2025: дві ціни однакового розміру, роздрібна й оптова, меню помелу без підпису, а кнопка «Додати у кошик» зліплена з кількістю.' },
      marks: ['prices', 'buy'],
      mock: {
        kind: 'buy',
        price: same('385 ₴'),
        perCup: { en: '250 g ≈ 15 cups · ≈ 26 ₴ a cup', uk: '250 г ≈ 15 чашок · ≈ 26 ₴ за чашку' },
        wholesale: { en: 'For cafés from 3 kg: 308 ₴ per 250 g', uk: 'Для кав’ярень від 3 кг: 308 ₴ за 250 г' },
        grind: { label: { en: 'Grind', uk: 'Помел' }, value: { en: 'Whole bean', uk: 'У зерні' } },
        quantity: same('1'),
        button: { en: 'Add to cart · 385 ₴', uk: 'Додати у кошик · 385 ₴' },
      },
    }),
    pair({
      name: { en: 'Before and after · Cart', uk: 'До і після · Кошик' },
      heading: { en: 'The cart tells the real total.', uk: 'Кошик показує справжню суму.' },
      shot: 'cart',
      alt: { en: 'On the site in 2025: Total 770 ₴ and To pay 770 ₴, with no delivery line.', uk: 'На сайті у 2025: «Загалом» 770 ₴ і «до оплати» 770 ₴, рядка доставки немає.' },
      marks: ['total'],
      mock: {
        kind: 'cart',
        item: { name: { en: 'Whole bean, 250 g', uk: 'У зерні, 250 г' }, count: { en: '2 pcs × 385 ₴', uk: '2 шт × 385 ₴' }, sum: same('770 ₴') },
        lines: [
          { label: { en: 'Coffee', uk: 'Кава' }, value: same('770 ₴') },
          { label: { en: 'Delivery · Nova Poshta', uk: 'Доставка · Нова Пошта' }, value: same('100 ₴') },
        ],
        total: { label: { en: 'To pay', uk: 'До оплати' }, value: same('870 ₴') },
        note: { en: 'Free delivery from 2 kg: 1.5 kg to go', uk: 'Безкоштовна доставка від 2 кг: лишилось 1,5 кг' },
        button: { en: 'Place order', uk: 'Оформити замовлення' },
        promo: { en: 'Have a promo code?', uk: 'Є промокод?' },
      },
    }),
    pair({
      name: { en: 'Before and after · Checkout', uk: 'До і після · Оформлення' },
      heading: { en: 'Parcel delivery first. Filled means chosen.', uk: 'Спершу Нова Пошта. Залите коло означає вибір.' },
      shot: 'checkout',
      alt: { en: 'On the site in 2025: pickup is preselected with a hollow circle, and the filled circles are the options not chosen.', uk: 'На сайті у 2025: самовивіз обраний порожнім колом, а залиті кола позначають невибрані варіанти.' },
      marks: ['pickup'],
      mock: {
        kind: 'delivery',
        title: { en: 'DELIVERY', uk: 'ДОСТАВКА' },
        chosen: { en: 'Nova Poshta · 100 ₴, free from 2 kg', uk: 'Нова Пошта · 100 ₴, безкоштовно від 2 кг' },
        fields: [
          { label: { en: 'City', uk: 'Місто' }, value: { en: 'Kyiv', uk: 'Київ' } },
          // A placeholder: the muted colour of design-fixes J21.
          { label: { en: 'Branch or parcel locker', uk: 'Відділення або поштомат' }, placeholder: { en: 'Search by number or street…', uk: 'Пошук за номером чи вулицею…' } },
        ],
        others: [
          { en: 'Courier · Dnipro only', uk: 'Кур’єр · тільки Дніпро' },
          { en: 'Pickup · Dnipro, Hrushevskoho St 50, Mon–Fri 9–17', uk: 'Самовивіз · Дніпро, Грушевського 50, пн–пт 9–17' },
        ],
      },
    }),
    {
      kind: 'coffee-audit-plan',
      name: { en: 'The plan', uk: 'План' },
      label: { en: 'The plan', uk: 'План' },
      heading: { en: 'Step by step. Nothing has to launch at once.', uk: 'Крок за кроком. Не треба запускати все одразу.' },
      steps: [
        { colour: 'red', when: { en: 'Iteration 1 · up to 2 weeks', uk: 'Ітерація 1 · до 2 тижнів' }, title: { en: 'Stop losing orders', uk: 'Перестати втрачати замовлення' }, text: { en: 'Checkout, hierarchy, accessibility, measurement.', uk: 'Оформлення, ієрархія, доступність, вимірювання.' } },
        { colour: 'yellow', when: { en: 'Iteration 2 · 3–4 weeks', uk: 'Ітерація 2 · 3–4 тижні' }, title: { en: 'Optimise the coffee choice', uk: 'Полегшити вибір кави' }, text: { en: 'Information architecture, search, mobile-first product pages.', uk: 'Інформаційна архітектура, пошук, сторінки товару спершу для телефона.' } },
        { colour: 'blue', when: { en: 'Iteration 3 · 3–4 weeks', uk: 'Ітерація 3 · 3–4 тижні' }, title: { en: 'Repeat purchases', uk: 'Повторні покупки' }, text: { en: 'Reorder, recommendations, paths for cafés and gifts.', uk: 'Повторне замовлення, рекомендації, шляхи для кав’ярень і подарунків.' } },
      ],
      note: { en: 'Each step ends with a result ready to build; the owner can start with any one and stop after any one. No full redesign.', uk: 'Кожен крок закінчується результатом, готовим до розробки. Власник може почати з будь-якого й зупинитися після будь-якого. Без повного редизайну.' },
    },
    {
      kind: 'end',
      name: { en: 'The full case', uk: 'Повний кейс' },
      points: [
        { en: 'The buyer journey and buyer scenarios', uk: 'Шлях покупця і сценарії покупців' },
        { en: 'Findings page by page: catalogue, product, cart, order form', uk: 'Знахідки сторінка за сторінкою: каталог, товар, кошик, форма замовлення' },
        { en: 'The mobile walkthrough', uk: 'Мобільний прохід' },
        { en: 'Technical state: speed and accessibility', uk: 'Технічний стан: швидкість і доступність' },
        { en: 'How other roasters solve it', uk: 'Як це вирішують інші обсмажувальні' },
        { en: 'Repeat-purchase economics and a step-by-step plan', uk: 'Економіка повторних покупок і план по кроках' },
      ],
    },
  ],
};
