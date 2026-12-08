// E-commerce UX Audit case page, section 07: errors in data and copy. The legacy page's texts, word for word, in both languages; a mock's
// texts are listed in reading order.

const same = (text) => ({ en: text, uk: text });
// An image description the legacy page had in English only: its Ukrainian is new copy (rebuild step 4),
// approved by Vlad on 8 Dec 2026.
const added = (en, uk) => ({ en, uk });

// The origin line, the mock of three cards and the findings.
export const data = {
  label: { en: '07 / ERRORS IN DATA & COPY', uk: '07 / ПОМИЛКИ В ДАНИХ І ТЕКСТАХ' },
  title: { en: 'The cheapest work — and the fastest effect on perceived quality.', uk: 'Найдешевша частина роботи — і найшвидший ефект на відчуття якості.' },
  shot: {
    file: 'wrong-country.webp',
    alt: added('Three catalogue cards, all captioned 100% arabica, Colombia', 'Три картки в каталозі, на всіх підпис 100% арабіка, Колумбія'),
    source: { en: 'FROM THE SITE · 08.2025', uk: 'З САЙТУ · 08.2025' },
    caption: { en: '“Mix your flavours”: two Honduras lots and one Colombian — all three captioned “100% arabica, Colombia”.', uk: '«Комбінуй смаки»: два гондураські лоти й один колумбійський — усі три підписані «100% арабіка, Колумбія».' },
    label: { en: 'WHAT THE MARKS POINT TO', uk: 'НА ЩО ВКАЗУЮТЬ ПОЗНАЧКИ' },
    items: [
      { en: 'Honduras San Marcos — the caption reads “100% arabica, Colombia”', uk: 'Гондурас Сан Маркос — підпис «100% арабіка, Колумбія»' },
      { en: 'Honduras La Paz — the same “Colombia” caption', uk: 'Гондурас Ла-Пас — той самий підпис «Колумбія»' },
      { en: 'Colombia El Diviso — the only card where the caption is right', uk: 'Колумбія Ель Дівісо — єдина картка з правильним підписом' },
    ],
  },
  fix: {
    tag: { en: 'SHOULD BE', uk: 'ЯК МАЄ БУТИ' },
    title: { en: 'Origin comes from one place', uk: 'Походження — з одного джерела' },
    mock: [
      { en: 'Honduras San Marcos', uk: 'Гондурас Сан Маркос' },
      { en: '100% arabica, Honduras', uk: '100% арабіка, Гондурас' },
      same('1 530 ₴'),
      same('/ 1 kg'),
      { en: 'Honduras La Paz', uk: 'Гондурас Ла-Пас' },
      { en: '100% arabica, Honduras', uk: '100% арабіка, Гондурас' },
      same('2 160 ₴'),
      same('/ 1 kg'),
      { en: 'Colombia El Diviso', uk: 'Колумбія Ель Дівісо' },
      { en: '100% arabica, Colombia', uk: '100% арабіка, Колумбія' },
      same('4 200 ₴'),
      same('/ 1 kg'),
    ],
    notes: [
      { en: 'The origin line is generated from the product record — typed once, shown everywhere.', uk: 'Рядок походження береться з картки товару — вводиться раз, показується всюди.' },
      { en: 'Where two lots share a country, the card shows what differs: region, process, notes.', uk: 'Де два лоти з однієї країни, картка показує відмінність: регіон, обробку, ноти.' },
    ],
  },
  findings: [
    {
      sev: 'crit',
      title: { en: 'Wrong country of origin', uk: 'Країна вказана невірно' },
      text: { en: 'Two Honduras lots in the “Mix your flavours” block are captioned “100% arabica, Colombia”. Same on the drip bags: a Kenyan and a Rwandan coffee — also “Colombia”.', uk: 'Два гондураські лоти в секції «Комбінуй смаки» підписані «100% арабіка, Колумбія». Те саме на дрипах: кенійська й руандійська кава — теж Колумбія.' },
    },
    {
      sev: 'crit',
      title: { en: 'Why this one is expensive', uk: 'Чому це дорого коштує' },
      text: { en: 'For specialty coffee, origin is the main argument for the price. A buyer who knows coffee reads “Honduras — Colombia” as carelessness in everything else: roasting, freshness, logistics.', uk: 'Для specialty походження — головний аргумент ціни. Покупець, який розбирається, читає «Гондурас — Колумбія» як недбалість у всьому іншому: в обсмаженні, у свіжості, у логістиці.' },
    },
    {
      sev: 'crit',
      title: { en: 'Delivery terms contradict each other', uk: 'Умови доставки суперечать одна одній' },
      text: { en: 'Home page: “free delivery from 6 kg”. Product page: “free from 2 kg for retail buyers, otherwise 100 ₴”. The buyer doesn’t know which to believe.', uk: 'На головній: «безкоштовна доставка від 6 кілограм». На товарі: «для роздрібного покупця від 2 кг, інакше 100 ₴». Покупець не знає, у що вірити.' },
    },
    {
      sev: 'imp',
      title: { en: 'Russian calques in one sentence', uk: 'Русизми в одному реченні' },
      text: { en: 'Three non-Ukrainian word forms in a single delivery note — on a brand built on Ukrainian craft. And the terms themselves are two list items instead of a block with icons.', uk: '«розничного» → роздрібного, «заказ» → замовлення, «меньше» → менше. Плюс сама інформація подана двома пунктами списку, а не блоком з іконками.' },
    },
    {
      sev: 'crit',
      title: { en: 'Wholesale price duplicates retail', uk: 'Оптова ціна дублює роздрібну' },
      text: { en: 'On accessories: “400 ₴” and “Wholesale order: 400 ₴”. The line adds nothing, eats space in every card and undermines the very idea of a wholesale price.', uk: 'На аксесуарах «400 ₴» і «Оптове замовлення: 400 ₴» — рядок нічого не додає, з’їдає місце в кожній картці й підриває довіру до самої ідеї оптової ціни.' },
    },
    {
      sev: 'imp',
      title: { en: 'Accessories and merch in one list', uk: 'Аксесуари й мерч в одному списку' },
      text: { en: 'Pour-overs, filters, jars and a T-shirt sit side by side without categories; the T-shirt is set in lowercase among uppercase names — with a typo in its own name.', uk: 'Пуровери, фільтри, банки й футболка лежать поруч без категорій; футболка набрана малими літерами серед назв великими — та ще й з помилкою у власній назві.' },
    },
    {
      sev: 'imp',
      title: { en: 'Terms of sale can’t be reached', uk: 'Умови продажу недоступні' },
      text: { en: 'The footer’s “Terms and condotions” link (sic) opens nothing. The copyright line reads “© 2022 – Form | All right”: an old year, the starter template’s name and an unfinished phrase.', uk: 'Посилання «Terms and condotions» не відкривається. У футері «© 2022 – Form | All right»: застарілий рік, назва стартового шаблону сайту й незавершена фраза.' },
    },
    {
      sev: 'minor',
      title: { en: 'Terminology isn’t unified', uk: 'Термінологія не уніфікована' },
      text: { en: '“Clear basket” under the heading “Cart”; “roast type” next to “roasting”; a space before a colon; “E-MAIL” misspelt on the contacts page; an unexplained “UA|18+” element in the top bar.', uk: '«Очистити корзину» при заголовку «Кошик»; «Тип обсмажки» замість «обсмаження» і пробіл перед двокрапкою; «ЕЛЕКТРОНА ПОШТА» на контактах; незрозумілий елемент «UA|18+» у верхній панелі.' },
    },
    {
      sev: 'crit',
      title: { en: 'Three different postal codes', uk: 'Три різні поштові індекси' },
      text: { en: 'Company details, footer and contacts page each show a different postal code. A small thing — but exactly the kind a buyer reads as “nobody checks details here” and carries over to roasting and freshness.', uk: 'У реквізитах, футері й на сторінці контактів — три різні індекси. Дрібниця, але саме такі дрібниці людина читає як «тут за деталями не дивляться» — і переносить це відчуття на обсмаження й свіжість.' },
    },
  ],
};
