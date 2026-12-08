// CHARON case page, sections 07 (the send-off cart), 08 (the rest of the page) and 09 (what I learned), the call
// to action and the next project. The legacy page's texts, word for word, in both languages; its image descriptions
// get new Ukrainian (draft()).

import { draft, same } from './intro.mjs';

export const cart = {
  kicker: { en: '07 / THE SEND-OFF CART', uk: '07 / КОШИК ПРОВОДІВ' },
  title: { en: 'Fifteen ways to go, sold like a product you can actually compare.', uk: 'П’ятнадцять способів піти, продані як продукт, який справді можна порівняти.' },
  paragraphs: [
    { en: 'Nobody in the category shows prices. CHARON does the opposite: every ceremony is a card with a number, a one-line description and a tag — Fire, Water, Eco, Beyond. Filter, tap, and a candle lights on the card while the item flies into the drawer.', uk: 'Ніхто в категорії не показує ціни. CHARON робить навпаки: кожна церемонія — картка з числом, одним рядком опису й тегом: Fire, Water, Eco, Beyond. Фільтруєш, тапаєш — на картці загорається свічка, а позиція летить у кошик.' },
    { en: 'Tiers are add-ons, not packages: a “+ price” that stacks direction, music and detail on top of whatever ceremony you chose — so “Total Darkness” makes sense on a €2 500 cremation and on a €62 000 cryonics alike. The drawer keeps a running estimate and hands the list to the contact form.', uk: 'Тарифи — доповнення, а не пакети: ціна «+», що додає режисуру, музику й деталі до будь-якої обраної церемонії, тож «Total Darkness» має сенс і на кремації за €2 500, і на кріоніці за €62 000. Кошик веде орієнтовний підсумок і передає список у форму контакту.' },
  ],
  stats: [
    { value: '15', label: { en: 'CEREMONIES · 4 FILTERS', uk: 'ЦЕРЕМОНІЙ · 4 ФІЛЬТРИ' } },
    { value: '3', label: { en: 'ADD-ON TIERS', uk: 'ТАРИФИ-ДОПОВНЕННЯ' } },
    { value: '100%', label: { en: 'PRICES VISIBLE', uk: 'ЦІН ВІДКРИТО' } },
  ],
  // The three steps, each a screenshot of the site; the third stands beside the text, the first two below it.
  review: {
    n: '3', title: { en: 'Review', uk: 'Переглянь' }, image: 'charon-cart.png',
    alt: draft(
      'Send-off cart drawer: Cremation €2 500, Human Composting €4 800, Cryonics €62 000; 3 items; estimated total €69 300; button Arrange the send-off',
      'Кошик проводів: Cremation €2 500, Human Composting €4 800, Cryonics €62 000; 3 позиції; орієнтовний підсумок €69 300; кнопка Arrange the send-off',
    ),
    caption: { en: 'RUNNING ESTIMATE · ITEMS FLY IN, A CHIME PLAYS · THE LIST PRE-FILLS THE CONTACT FORM', uk: 'ОРІЄНТОВНИЙ ПІДСУМОК · ПОЗИЦІЇ ЗАЛІТАЮТЬ, ГРАЄ ДЗВІНОЧОК · СПИСОК ПІДСТАВЛЯЄТЬСЯ У ФОРМУ' },
  },
  steps: [
    {
      n: '1', title: { en: 'Pick a ceremony', uk: 'Обери церемонію' }, image: 'charon-services-lit.webp',
      alt: draft(
        'Services grid: fifteen ceremony cards with tag, price and Add; Cremation, Human Composting and Cryonics selected with lit candles',
        'Сітка послуг: п’ятнадцять карток церемоній із тегом, ціною й кнопкою Add; Cremation, Human Composting і Cryonics обрані, на них горять свічки',
      ),
      caption: { en: '15 CARDS · 4 FILTERS · A CHOSEN CARD LIGHTS ITS CANDLE', uk: '15 КАРТОК · 4 ФІЛЬТРИ · ОБРАНА КАРТКА ЗАПАЛЮЄ СВІЧКУ' },
    },
    {
      n: '2', title: { en: 'Stack a tier', uk: 'Додай тариф' }, image: 'charon-pricing.png',
      alt: draft('Three add-on tiers: Quiet Exit +€800, Final Chord +€4 500 (popular), Total Darkness +€13 000', 'Три тарифи-доповнення: Quiet Exit +€800, Final Chord +€4 500 (популярний), Total Darkness +€13 000'),
      caption: { en: '“+ €4 500” ON TOP OF THE CEREMONY PRICE — THE PLUS SIGN IS THE PRICING MODEL', uk: '«+ €4 500» ДО ЦІНИ ЦЕРЕМОНІЇ — ЗНАК «ПЛЮС» І Є ЦІНОВА МОДЕЛЬ' },
    },
  ],
};

export const screens = {
  kicker: { en: '08 / THE REST OF THE PAGE', uk: '08 / РЕШТА СТОРІНКИ' },
  title: { en: 'Manifesto, questions from the other side, and a form that writes into the dark.', uk: 'Маніфест, запитання з того боку і форма, яка пише в темряву.' },
  // `crop`: the picture is cut to 16:10 from its top, as on the legacy page.
  items: [
    {
      title: { en: 'Philosophy', uk: 'Філософія' }, image: 'charon-about.png',
      alt: draft(
        'Philosophy section: “We don’t bury. We see off.” with the manifesto and three stats — 340+ souls ferried, 0 client complaints, 100% without the pomp',
        'Секція філософії: «We don’t bury. We see off.», маніфест і три цифри: 340+ souls ferried, 0 client complaints, 100% without the pomp',
      ),
      caption: { en: '“0 CLIENT COMPLAINTS” IS THE ONE SMILE FOR THIS SCREEN', uk: '«0 СКАРГ КЛІЄНТІВ» — ОДНА УСМІШКА ЦЬОГО ЕКРАНА' },
    },
    {
      title: { en: 'Contact', uk: 'Контакт' }, image: 'charon-contacts.png',
      alt: draft(
        'Contact section “Write into the dark”: phone, email, address, 24/7 hours and a three-field form with the button “Send across the Styx →”',
        'Секція контактів «Write into the dark»: телефон, email, адреса, години 24/7 і форма з трьох полів із кнопкою «Send across the Styx →»',
      ),
      caption: { en: 'THREE FIELDS ONLY · THE CART LIST IS PRE-FILLED INTO THE MESSAGE ON CHECKOUT', uk: 'ЛИШЕ ТРИ ПОЛЯ · СПИСОК ІЗ КОШИКА ПІДСТАВЛЯЄТЬСЯ В ПОВІДОМЛЕННЯ ПРИ ОФОРМЛЕННІ' },
    },
    {
      title: same('FAQ'), image: 'charon-faq.png', crop: true,
      alt: draft(
        'FAQ “Frequently asked”: Isn’t this a bit too dark? Are you a serious company? Can I plan everything in advance? Do you offer instalments? Do you really do eco-burials? Do you work at night? Is CHARON a real agency?',
        'FAQ «Frequently asked» із запитаннями: Isn’t this a bit too dark? Are you a serious company? Can I plan everything in advance? Do you offer instalments? Do you really do eco-burials? Do you work at night? Is CHARON a real agency?',
      ),
      caption: { en: 'THE FIRST QUESTION IS “ISN’T THIS A BIT TOO DARK?” — THE OBJECTION HANDLED BEFORE IT IS RAISED', uk: 'ПЕРШЕ ПИТАННЯ — «ЧИ НЕ НАДТО ЦЕ ПОХМУРО?» — ЗАПЕРЕЧЕННЯ ЗНЯТЕ ДО ТОГО, ЯК ЙОГО ВИСЛОВИЛИ' },
    },
    {
      title: { en: 'Footer', uk: 'Футер' }, image: 'charon-footer.png',
      alt: draft(
        'Footer: an oversized outlined CHARON wordmark, © 2026 CHARON · design protected, All souls ferried on time, Memento mori, memento vivere, crafted by Filon Experience Design',
        'Футер: великий контурний логотип CHARON, © 2026 CHARON · design protected, All souls ferried on time, Memento mori, memento vivere, crafted by Filon Experience Design',
      ),
      caption: { en: 'OUTLINED WORDMARK, NO IMAGE · “MEMENTO MORI, MEMENTO VIVERE”', uk: 'КОНТУРНИЙ ЛОГОТИП, БЕЗ КАРТИНКИ · «MEMENTO MORI, MEMENTO VIVERE»' },
    },
  ],
};

const TEST = { en: 'TEST', uk: 'ТЕСТ' };
const SIGNAL = { en: 'SIGNAL', uk: 'СИГНАЛ' };

export const outcomes = {
  kicker: { en: '09 / WHAT I LEARNED — AND WHAT I WOULD TEST FIRST', uk: '09 / ЧОГО НАВЧИВСЯ — І ЩО ТЕСТУВАВ БИ ПЕРШИМ' },
  title: { en: 'Tone turned out to be a design system. The open question is whether it holds at the worst moment.', uk: 'Тон виявився дизайн-системою. Відкрите питання — чи тримається він у найгірший момент.' },
  paragraphs: [
    { en: 'Once the four writing rules existed, half the visual decisions made themselves: the violet had to glow, the serif had to be heavy, the icons had to be thin. Copy came first, layout second, atmosphere last — and each layer was checked against the layer below it.', uk: 'Щойно з’явились чотири правила письма, половина візуальних рішень ухвалилась сама: фіолет мав світитися, антиква — бути важкою, іконки — тонкими. Спершу текст, потім макет, наостанок атмосфера — і кожен шар звірявся з попереднім.' },
    { en: 'Designing and building in one pair of hands removed the usual hand-off gap — the candle flickers exactly as intended. The honest cost: without user testing yet, everything below is a hypothesis, not a result.', uk: 'Дизайн і збірка в одних руках прибрали звичний розрив передачі в розробку — свічка мерехтить саме так, як задумано. Чесна ціна цього: без тестів із користувачами все нижче — гіпотези, а не результати.' },
  ],
  limitsLabel: { en: 'LIMITATIONS · SAID OUT LOUD', uk: 'ОБМЕЖЕННЯ · ВГОЛОС' },
  limits: [
    { en: 'The audience is defined from desk research, not interviews.', uk: 'Аудиторію описано з кабінетного дослідження, без інтерв’ю.' },
    { en: 'No path yet for someone arriving in acute grief; the humour is always on.', uk: 'Ще немає шляху для того, хто прийшов у гострому горі; гумор завжди увімкнений.' },
    { en: 'Checkout ends in a message, not a transaction — no deposits, instalments or paperwork.', uk: 'Оформлення завершується повідомленням, а не транзакцією — без депозитів, розтермінування чи документів.' },
  ],
  test: TEST,
  signal: SIGNAL,
  hypotheses: [
    {
      label: { en: 'HYPOTHESIS 01', uk: 'ГІПОТЕЗА 01' },
      text: { en: 'If every price is visible up front, planners will compare and shortlist instead of leaving to phone around.', uk: 'Якщо всі ціни видно одразу, ті, хто планує наперед, порівнюватимуть і складатимуть список замість того, щоб піти телефонувати.' },
      test: { en: '5 moderated sessions, people 55+, task: “plan your own send-off under €10 000”.', uk: '5 модерованих сесій, люди 55+, задача: «сплануй власні проводи до €10 000».' },
      signal: { en: '≥ 3 items in cart without asking for help; time-to-first-add under 90 s.', uk: '≥ 3 позиції в кошику без допомоги; час до першого додавання < 90 с.' },
    },
    {
      label: { en: 'HYPOTHESIS 02', uk: 'ГІПОТЕЗА 02' },
      text: { en: 'Dark humour raises trust for the planner but drops it for the mourner — so a quiet mode is needed, not a softer joke.', uk: 'Темний гумор підвищує довіру того, хто планує, але знижує її для того, хто в горі — тож потрібен тихий режим, а не м’якший жарт.' },
      test: { en: 'Two-cell test on the hero: as is vs. no ticker / no ravens / neutral headline; recruit both groups.', uk: 'Тест двох варіантів hero: як є vs. без тікера / воронів / нейтральний заголовок; залучити обидві групи.' },
      signal: { en: 'Trust rating (1–7) split by group; bounce on hero.', uk: 'Оцінка довіри (1–7) за групою; відтік на hero.' },
    },
    {
      label: { en: 'HYPOTHESIS 03', uk: 'ГІПОТЕЗА 03' },
      text: { en: '“+ price” tiers read as add-ons, not packages, and stop people from downgrading a ceremony to afford a tier.', uk: 'Тарифи «+ ціна» читаються як доповнення, а не пакети, і не спонукають обирати дешевшу церемонію заради тарифу.' },
      test: { en: 'Show a tier card cold; ask what the total would be with a €4 200 burial.', uk: 'Показати картку тарифу без контексту; запитати, яким буде підсумок із похованням за €4 200.' },
      signal: { en: '≥ 4 of 5 answer €8 700 unprompted.', uk: '≥ 4 з 5 відповідають €8 700 без підказки.' },
    },
  ],
};

export const cta = {
  kicker: { en: 'LIKE WHAT YOU SEE?', uk: 'СПОДОБАЛОСЬ?' },
  title: { en: 'Let’s give your brand a voice people remember.', uk: 'Дамо вашому бренду голос, який запам’ятають.' },
  start: { en: 'Start a project →', uk: 'Почати проєкт →' },
};

// The next case study.
export const next = { label: { en: 'NEXT PROJECT', uk: 'НАСТУПНИЙ ПРОЄКТ' }, page: 'drug-dozy', name: 'Drug Dozy' };
