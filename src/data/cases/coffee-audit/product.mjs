// E-commerce UX Audit case page, section 08: the product page. The legacy page's texts, word for word, in both languages; a mock's
// texts are listed in reading order.

const same = (text) => ({ en: text, uk: text });
// An image description the legacy page had in English only: its Ukrainian is new copy (rebuild step 4),
// approved by Vlad on 8 Dec 2026.
const added = (en, uk) => ({ en, uk });

// The buy box, its mock, the findings and the description as it is and as it should be.
export const product = {
  label: { en: '08 / PRODUCT PAGE', uk: '08 / СТОРІНКА ТОВАРУ' },
  title: { en: 'Strong base, weak accents.', uk: 'Сильна база, слабкі акценти.' },
  shot: {
    file: 'buybox.png',
    alt: added('Desktop buy box: two equal prices, an unlabelled grind select, Add to cart merged with the quantity control', 'Блок покупки на комп’ютері: дві однакові ціни, вибір помелу без підпису, кнопка «Додати у кошик» злита з полем кількості'),
    source: { en: 'FROM THE SITE · 08.2025', uk: 'З САЙТУ · 08.2025' },
    caption: { en: 'Buy box: two prices of equal weight, a grind select with no label, “Add to cart” merged with the quantity field.', uk: 'Блок покупки: дві однаково великі ціни, вибір помелу без підпису, «Додати у кошик» злита з полем кількості.' },
    label: { en: 'WHAT THE MARKS POINT TO', uk: 'НА ЩО ВКАЗУЮТЬ ПОЗНАЧКИ' },
    items: [
      { en: 'Tasting notes “Pear, jasmine, sea buckthorn”; below — “100% arabica, Honduras”', uk: '«Груша, жасмин, обліпиха»; нижче — «100% арабіка, Гондурас»' },
      { en: '“Regular price 565 ₴” next to “Wholesale price (from 3 kg) 452 ₴” — equal size', uk: '«Звичайна ціна 565 ₴» поруч із «Оптова ціна (від 3 кг) 452 ₴» — однакового розміру' },
      { en: '“Whole bean” — the grind select, no field label', uk: '«У зерні» — вибір помелу без підпису поля' },
      { en: '“250 g” / “1 kg” — weight; the filled chip is the chosen one', uk: '«250 гр» / «1 кг» — вага; залита плашка — обрана' },
      { en: '“Add to cart” and “− 1 +” in one capsule', uk: '«Додати у кошик» і «− 1 +» в одній капсулі' },
    ],
  },
  fix: {
    tag: { en: 'SHOULD BE', uk: 'ЯК МАЄ БУТИ' },
    title: { en: 'One price, a labelled grind, a button that stands alone', uk: 'Одна ціна, підписаний помел, окрема кнопка' },
    mock: [
      { en: 'Honduras La Paz', uk: 'Гондурас Ла-Пас' },
      { en: 'Sweet, with pear and jasmine — for those who don’t like acidity', uk: 'Солодка, з грушею та жасмином — для тих, хто не любить кислотність' },
      { en: 'Honduras · La Paz', uk: 'Гондурас · Ла-Пас' },
      { en: 'for filter', uk: 'під фільтр' },
      { en: 'roasted 05.08', uk: 'обсмажено 05.08' },
      same('565 ₴'),
      { en: '250 g ≈ 15 cups · ≈ 38 ₴ a cup', uk: '250 г ≈ 15 чашок · ≈ 38 ₴ за чашку' },
      { en: 'For cafés: from 3 kg — 452 ₴ per 250 g →', uk: 'Для кав’ярень: від 3 кг — 452 ₴ за 250 г →' },
      { en: 'Grind', uk: 'Помел' },
      { en: 'Whole bean ▾', uk: 'У зерні ▾' },
      { en: 'Not sure? Pick the device you brew with.', uk: 'Не знаєте? Оберіть пристрій, у якому готуєте.' },
      { en: 'Weight', uk: 'Вага' },
      { en: '250 g', uk: '250 г' },
      { en: '1 kg ≈ 58 cups', uk: '1 кг ≈ 58 чашок' },
      same('−'),
      same('1'),
      same('+'),
      { en: 'Add to cart · 565 ₴', uk: 'Додати у кошик · 565 ₴' },
    ],
    notes: [
      { en: 'The retail price is the only big number; wholesale becomes a link to the B2B page.', uk: 'Роздрібна ціна — єдина велика цифра; опт стає посиланням на сторінку для бізнесу.' },
      { en: 'Every control has a name; the grind gets a one-line hint.', uk: 'Кожен контрол підписаний; помел має підказку в один рядок.' },
      { en: 'Quantity and the button are two elements with a gap; the button carries the total.', uk: 'Кількість і кнопка — два елементи з відступом; кнопка показує суму.' },
    ],
  },
  findings: [
    {
      sev: 'crit',
      title: { en: 'The buy button is weaker than the toggles', uk: 'Кнопка покупки слабша за перемикачі' },
      text: { en: '“Add to cart” is set small, with a lock icon, and visually merges with the quantity field. The page’s main action should be its most visible element — right now that’s the price.', uk: '«Додати у кошик» набрана дрібним шрифтом із замком і візуально злита з полем кількості. Головна дія на сторінці має бути найпомітнішим елементом — зараз нею виглядає ціна.' },
    },
    {
      sev: 'imp',
      title: { en: 'Two prices compete', uk: 'Дві ціни конкурують' },
      text: { en: '“Regular price” and “Wholesale price (from 3 kg)” are set equally large. The retail buyer reads the smaller number first — then learns it isn’t for them.', uk: '«Звичайна ціна» і «Оптова ціна (від 3 кг)» подані однаково великим шрифтом. Роздрібний покупець спершу читає меншу цифру, а потім розуміє, що вона не для нього.' },
    },
    {
      sev: 'imp',
      title: { en: 'Grind without a label or a hint', uk: 'Помел без підпису й підказки' },
      text: { en: 'The select shows “Whole bean” with no field name. Ten options — a newcomer can’t tell “Filter” from “V60”, and “Home coffee maker” is ambiguous. Needs a “Grind” label and one line: “Not sure? Pick the device you brew with.”', uk: 'Список вибору показує «У зерні» без назви поля. 10 варіантів: новачок не відрізнить «Фільтр» від «V-60», а «Домашня кавоварка» неоднозначна. Потрібен підпис «Помел» і рядок: «Не знаєте, який обрати? Виберіть пристрій, у якому готуєте каву».' },
    },
    {
      sev: 'imp',
      title: { en: 'Weight without cups', uk: 'Вага без переведення в чашки' },
      text: { en: '“250 g / 1 kg” works, but doesn’t answer “how much should I take”. Add: 250 g ≈ 14–16 cups, 1 kg ≈ 55–60 cups.', uk: '«250 гр / 1 кг» працює, але не знімає питання «скільки мені брати». Додати: 250 г ≈ 14–16 чашок, 1 кг ≈ 55–60 чашок.' },
    },
    {
      sev: 'imp',
      title: { en: 'Specs below the wall of text', uk: 'Характеристики нижче стіни тексту' },
      text: { en: 'Roast level, process and variety sit under the description — where nobody gets to. These are the key facts for choosing; their place is next to price and grind.', uk: 'Тип обсмаження, обробка й сорт лежать під описом — там, куди не доходять. Це найважливіші дані для вибору: їх місце поруч із ціною й помелом.' },
    },
    {
      sev: 'imp',
      title: { en: 'What’s missing entirely', uk: 'Чого немає зовсім' },
      text: { en: 'Roast date, a brew recommendation, similar coffees, reviews, return terms. “For filter” needs one line: “espresso works too, but it opens up best in V60, Chemex, Aeropress”.', uk: 'Дати обсмаження, рекомендації способу приготування, схожої кави, відгуків і умов повернення. «Під фільтр» варто пояснити: «в еспресо теж можна, але найкраще розкривається у V60, Chemex, Aeropress».' },
    },
  ],
  text: {
    sev: 'crit',
    title: { en: 'The most valuable material in the worst shape', uk: 'Найцінніший матеріал у найгіршій формі' },
    text: { en: '“More about the coffee”: one paragraph fifteen lines long — on a phone, the same paragraph has no end. The material is genuinely valuable — the farm, the region, 120 hours of dry fermentation, drying to 10–12% moisture. It’s what justifies a price above the supermarket. In this shape nobody reads it.', uk: '«Більше про каву»: один абзац на 15 рядків — на телефоні той самий абзац не має кінця. Матеріал справді цінний — ферма, регіон, суха ферментація 120 годин, сушіння до 10–12% вологості. Саме це виправдовує ціну вищу за супермаркет. Але в такому вигляді його не читають.' },
    shot: {
      file: 'descr.png',
      alt: added('More about the coffee: a single fifteen-line paragraph', 'Більше про каву: один абзац на п’ятнадцять рядків'),
      source: { en: 'FROM THE SITE · 08.2025', uk: 'З САЙТУ · 08.2025' },
      items: [
        { en: '“More about the coffee” — the farm Las Delicias in Montecillos, La Paz; cherry flotation; 120 hours of dry fermentation; drying to 10–12% moisture — one heading, one paragraph', uk: '«Більше про каву» — ферма Las Delicias у Montecillos, Ла-Пас; флотація вишень; 120 годин сухої ферментації; сушіння до 10–12% — один заголовок, один абзац' },
      ],
    },
    end: { en: 'The same amount of text — but the person reads what they need and doesn’t have to fight through the rest.', uk: 'Той самий обсяг тексту, але людина читає те, що їй потрібно, і не мусить долати все інше.' },
  },
  blocks: {
    label: { en: 'HOW THE SAME TEXT SHOULD LOOK', uk: 'ЯК ЦЕЙ САМИЙ ТЕКСТ МАЄ ВИГЛЯДАТИ' },
    items: [
      {
        title: { en: 'Who will like it', uk: 'Кому сподобається' },
        text: { en: 'One line: “sweet, with pear and jasmine — for those who don’t like acidity”.', uk: 'Один рядок: «солодка, з грушею та жасмином — для тих, хто не любить кислотність».' },
      },
      {
        title: { en: 'About the region', uk: 'Про регіон' },
        text: { en: 'Farm, altitude, soils — what justifies a price above the supermarket.', uk: 'Ферма, висота, ґрунти. Те, що виправдовує ціну вищу за супермаркет.' },
      },
      {
        title: { en: 'About fermentation', uk: 'Про ферментацію' },
        text: { en: '120 hours of dry fermentation, dried to 10–12% moisture.', uk: '120 годин сухої ферментації, сушіння до 10–12% вологості.' },
      },
      {
        title: { en: 'How to brew', uk: 'Як готувати' },
        text: { en: 'Grind, temperature, ratio — and where this coffee opens up best.', uk: 'Помел, температура, пропорція — і в чому ця кава розкривається найкраще.' },
      },
    ],
    note: { en: 'Farm and region name, fermentation method and duration, moisture after drying, the history of the region’s cooperatives — it’s all already there. Ready material for four blocks; nothing to invent or negotiate.', uk: 'Назва ферми й регіону, спосіб і тривалість ферментації, вологість після сушіння, історія кооперативів регіону — усе вже є. Готовий матеріал для чотирьох блоків: нічого не треба вигадувати чи домовляти.' },
  },
};
