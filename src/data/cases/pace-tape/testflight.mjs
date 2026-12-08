// Pace Tape case page, section 07: the TestFlight round. The legacy page's texts, word for word, in both languages.
// `draft()`: an image description or hidden name the legacy page had in English only; its Ukrainian is new copy
// (rebuild step 4), listed for Vlad's OK.

const same = (text) => ({ en: text, uk: text });
const draft = (en, uk) => ({ en, uk, draft: true });
const CALL = { en: 'MY CALL', uk: 'МОЄ РІШЕННЯ' };
const IDEA = { en: 'MY IDEA', uk: 'МОЯ ІДЕЯ' };
const WHY = { en: 'WHY', uk: 'ЧОМУ' };
const A_REJECTED = { en: 'A · REJECTED', uk: 'A · ВІДХИЛЕНО' };
const B_REJECTED = { en: 'B · REJECTED', uk: 'B · ВІДХИЛЕНО' };
const B_CHOSEN = { en: 'B · CHOSEN', uk: 'B · ОБРАНО' };
const C_REJECTED = { en: 'C · REJECTED', uk: 'C · ВІДХИЛЕНО' };
const C_CHOSEN = { en: 'C · CHOSEN', uk: 'C · ОБРАНО' };

export const testflight = {
  kicker: { en: '07 / TESTFLIGHT ROUND · 25–26 SEPT 2026', uk: '07 / РАУНД TESTFLIGHT · 25–26 ВЕР 2026' },
  title: { en: 'Test → fix → ship: one day, three builds.', uk: 'Тест → виправлення → реліз: один день, три збірки.' },
  lead: { en: 'Build 1 was already waiting for App Review when I tested it on my iPhone (a 2:38 screen recording) and collected feedback from other testers. I pulled it from review.', uk: 'Збірка 1 вже чекала на App Review, коли я протестував її на своєму iPhone (запис екрана 2:38) і зібрав відгуки інших тестувальників. Я відкликав її з рев’ю.' },
  bugs: {
    label: { en: 'BUGS FOUND · 7', uk: 'ЗНАЙДЕНІ БАГИ · 7' },
    items: [
      { en: 'The card being edited could become the result.', uk: 'Картка, яку редагуєш, могла стати результатом.' },
      { en: 'Values changed in other sports.', uk: 'Значення змінювались в інших видах спорту.' },
      { en: '⌫ did nothing before typing.', uk: '⌫ нічого не робив до початку введення.' },
      { en: 'The first digit silently replaced the whole value.', uk: 'Перша цифра непомітно замінювала все значення.' },
      { en: 'The result overlapped its unit.', uk: 'Результат налазив на свою одиницю виміру.' },
      { en: 'Auto-switch picked distance as the result.', uk: 'Автоперемикання обирало результатом дистанцію.' },
      { en: 'Numbers weren’t saved between launches.', uk: 'Числа не зберігались між запусками.' },
    ],
  },
  ux: {
    label: { en: 'UX · TESTERS, PARAPHRASED', uk: 'UX · ТЕСТУВАЛЬНИКИ, ПЕРЕКАЗ' },
    items: [
      { en: 'Onboarding felt slow and jumpy.', uk: 'Онбординг здавався повільним і смиканим.' },
      { en: 'Nobody discovered that numbers can be dragged.', uk: 'Ніхто не здогадався, що числа можна тягнути.' },
      { en: 'The keypad felt unfamiliar.', uk: 'Клавіатура здавалась незвичною.' },
    ],
  },
  process: [
    { en: 'Findings', uk: 'Знахідки' }, { en: 'Options in Figma', uk: 'Варіанти у Figma' }, { en: 'My pick', uk: 'Мій вибір' },
    { en: 'Code (Claude Code)', uk: 'Код (Claude Code)' }, { en: 'Screenshots reviewed against Figma', uk: 'Скриншоти звірено з Figma' }, same('TestFlight'),
  ],
  pairsTitle: { en: 'Build 1 → after', uk: 'Збірка 1 → після' },
  build: { en: 'BUILD 1', uk: 'ЗБІРКА 1' },
  after: { en: 'AFTER', uk: 'ПІСЛЯ' },
  pairs: [
    { before: 'tf-before-1', after: 'tf-after-3', beforeAlt: draft('Build 1: the swim result overlaps its unit', 'Збірка 1: результат плавання налазить на одиницю виміру'), afterAlt: draft('After: the result fits, chevrons on the input numbers', 'Після: результат уміщається, шеврони на числах, що вводяться'), caption: { en: 'The result fits; chevrons show a number can be dragged.', uk: 'Результат уміщається; шеврони показують, що число можна тягнути.' } },
    { before: 'tf-before-2', after: 'tf-after-2', beforeAlt: draft('Build 1: the ticker pushes the cards down', 'Збірка 1: стрічка зсуває картки вниз'), afterAlt: draft('After: the band arrives together with the screen', 'Після: стрічка з’являється разом з екраном'), caption: { en: 'The band arrives with the screen instead of pushing the cards.', uk: 'Стрічка з’являється разом з екраном, а не зсуває картки.' } },
    { before: 'tf-before-3', after: 'tf-after-4', beforeAlt: draft('Build 1: the onboarding demo circle covers the digits', 'Збірка 1: демо-коло онбордингу закриває цифри'), afterAlt: draft('After: the demo finger sits beside the digits on a dashed track', 'Після: демо-палець поруч із цифрами на пунктирній доріжці'), caption: { en: 'The demo finger sits beside the digits, not on them.', uk: 'Демо-палець поруч із цифрами, а не на них.' } },
    { before: 'tf-before-4', after: 'tf-after-5', beforeAlt: draft('Build 1: a scrim over the card being edited', 'Збірка 1: затемнення над карткою, яку редагуєш'), afterAlt: draft('After: keypad with the replace state and a typing hint', 'Після: клавіатура зі станом заміни й підказкою введення'), caption: { en: 'Keypad: a replace state and a typing hint.', uk: 'Клавіатура: стан заміни й підказка введення.' } },
  ],
  pairsNote: { en: 'Build 1 = frames from my screen recording. After = screenshots of builds 2–4.', uk: 'Збірка 1 — кадри з мого запису екрана. Після — скриншоти збірок 2–4.' },
  callsTitle: { en: 'The calls I made in this round', uk: 'Рішення, які я ухвалив у цьому раунді' },
  callsHint: { en: 'Rejected options stay visible. Chosen = pink.', uk: 'Відхилені варіанти лишаються на виду. Обране — рожеве.' },
  why: WHY,
};

// The six calls of the round, a–f. `options`: [label, text, chosen]. The figure beside each is in testflight-figures.
export const roundCalls = [
  {
    letter: 'a', badge: CALL, title: { en: 'Drag hint — chevrons', uk: 'Підказка перетягування — шеврони' },
    options: [[A_REJECTED, { en: 'Tiny chevrons at 30%.', uk: 'Крихітні шеврони, 30%.' }], [B_CHOSEN, { en: '2× chevrons, 45% ink, centred on the digits.', uk: 'Шеврони 2×, 45% чорнила, по центру цифр.' }, true], [C_REJECTED, { en: 'A track behind the number.', uk: 'Доріжка за числом.' }]],
    why: { en: 'A was invisible; C adds noise to every card.', uk: 'A не було видно; C додає шуму кожній картці.' },
  },
  {
    letter: 'b', badge: CALL, title: { en: 'Onboarding demo finger', uk: 'Демо-палець в онбордингу' },
    options: [[A_REJECTED, { en: 'Small circle on the digits — covered them, and the arrow rendered as an emoji.', uk: 'Маленьке коло на цифрах — закривало їх, а стрілка рендерилась як емодзі.' }], [B_REJECTED, { en: 'See-through circle over the number.', uk: 'Напівпрозоре коло над числом.' }], [C_CHOSEN, { en: 'Finger beside the number on a dashed track.', uk: 'Палець поруч із числом на пунктирній доріжці.' }, true]],
    why: { en: 'Digits stay readable, and that space is part of the drag area.', uk: 'Цифри лишаються читабельними, а цей простір — частина зони перетягування.' },
  },
  {
    letter: 'c', badge: IDEA, idea: true, title: { en: 'Idle nudge', uk: 'Підказка в простої' },
    text: { en: 'If someone has never dragged and doesn’t touch the screen for 8 s, the finger slides once. No dim, no text.', uk: 'Якщо людина ще жодного разу не тягнула число й 8 с не торкається екрана, палець один раз ковзає. Без затемнення, без тексту.' },
    limitsLabel: { en: 'LIMITS', uk: 'ОБМЕЖЕННЯ' },
    limits: [{ en: 'once per session', uk: 'раз за сесію' }, { en: 'max 3 sessions', uk: 'максимум 3 сесії' }, { en: 'never after the first drag', uk: 'ніколи після першого перетягування' }],
  },
  {
    letter: 'd', badge: CALL, title: { en: 'Copy — the band speaks like a coach', uk: 'Тексти — стрічка говорить, як тренер' },
    why: { en: '“Tip / Порада” took space and set the wrong tone.', uk: '«Tip / Порада» займало місце й задавало не той тон.' },
  },
  {
    letter: 'e', badge: CALL, title: { en: 'Ticker band — moving, with rules', uk: 'Стрічка — рухається, але за правилами' },
    options: [[A_REJECTED, { en: 'Build 2: a permanent slot, so cards never move.', uk: 'Збірка 2: постійне місце, тож картки ніколи не рухаються.' }], [B_CHOSEN, { en: 'Cards drop while the band runs and glide back — it feels alive.', uk: 'Картки опускаються, поки йде стрічка, і плавно повертаються — це відчувається живим.' }, true]],
    rulesLabel: { en: 'RULES', uk: 'ПРАВИЛА' },
    rules: [
      { en: 'The band arrives with the screen — no drop.', uk: 'Стрічка з’являється разом з екраном — без падіння.' },
      { en: 'One 300 ms glide.', uk: 'Одне ковзання, 300 мс.' },
      { en: 'Never under a finger.', uk: 'Ніколи під пальцем.' },
      { en: 'No band during onboarding.', uk: 'Жодної стрічки під час онбордингу.' },
    ],
    exceptionLabel: { en: 'EXCEPTION · SMALL SCREENS', uk: 'ВИНЯТОК · МАЛІ ЕКРАНИ' },
    exception: { en: 'On iPhone SE the slot stays permanent: there the moving band pushed the result under the tab bar.', uk: 'На iPhone SE місце лишається постійним: там рухома стрічка штовхала результат під таб-бар.' },
  },
  {
    letter: 'f', badge: CALL, title: { en: 'Horizontal scrub, not a picker wheel', uk: 'Горизонтальне перетягування, а не барабан' },
    options: [[{ en: 'REJECTED', uk: 'ВІДХИЛЕНО' }, { en: 'Picker wheel.', uk: 'Барабан (picker wheel).' }], [{ en: 'CHOSEN', uk: 'ОБРАНО' }, { en: 'Drag the number itself left or right.', uk: 'Тягнути саме число вліво чи вправо.' }, true]],
    reasons: [
      { en: 'The number is edited in place — no extra ~200 pt control.', uk: 'Число редагується на місці — без додаткового контрола на ~200 pt.' },
      { en: 'Vertical drags on a stack of cards read as scrolling, and the screen edges belong to the system.', uk: 'Вертикальні рухи на стосі карток читаються як прокрутка, а краї екрана належать системі.' },
      { en: 'Left = less, right = more — like sliders and scrubby number fields in Figma.', uk: 'Вліво — менше, вправо — більше, як у слайдерах і числових полях Figma.' },
      { en: 'Comfortable one-handed.', uk: 'Зручно однією рукою.' },
    ],
    testLabel: { en: 'WHAT THE TEST SHOWED', uk: 'ЩО ПОКАЗАВ ТЕСТ' },
    test: { en: 'The problem was discoverability, not direction — hence a–c. Next test: ask people to change the pace and watch which way they drag.', uk: 'Проблема була в тому, що жест не помічали, а не в напрямку — звідси a–c. Наступний тест: попросити змінити темп і подивитися, куди люди тягнуть.' },
  },
];

// What stands beside each call of the round.
export const roundFigures = {
  options: { image: 'tf-figma-options', alt: draft('Figma board: build 2 fixes — three chevron options and three onboarding finger options, B and C marked chosen', 'Дошка у Figma з виправленнями збірки 2: три варіанти шевронів і три варіанти пальця в онбордингу, B і C позначено як обрані'), caption: { en: 'OPTIONS I COMPARED · FIGMA', uk: 'ВАРІАНТИ, ЯКІ Я ПОРІВНЮВАВ · FIGMA' } },
  nudge: { image: 'tf-after-6', alt: draft('Run screen with the pink demo finger beside the pace, on a dashed track', 'Екран бігу з рожевим демо-пальцем поруч із темпом, на пунктирній доріжці'), caption: { en: 'IDLE NUDGE · BUILD 4', uk: 'ПІДКАЗКА В ПРОСТОЇ · ЗБІРКА 4' } },
  copy: {
    rejected: { en: 'REJECTED', uk: 'ВІДХИЛЕНО' },
    tip: 'TIP: DRAG A NUMBER ← → TO NUDGE IT',
    chosen: { en: 'CHOSEN · EN / UK', uk: 'ОБРАНО · EN / UK' },
    // The band in the app's two languages: English, then Ukrainian.
    bands: [{ lang: 'en', text: 'DRAG THE NUMBER ← →' }, { lang: 'uk', text: 'ТЯГНИ ЧИСЛО ← →' }],
  },
  band: [
    { image: 'tf-after-2', alt: draft('Run screen with the ticker band passing above the cards', 'Екран бігу зі стрічкою, що проходить над картками'), caption: { en: 'REGULAR · BAND PASSES', uk: 'ЗВИЧАЙНИЙ · СТРІЧКА ПРОХОДИТЬ' } },
    { image: 'tf-after-7', alt: draft('iPhone SE run screen with a permanent ticker slot', 'Екран бігу на iPhone SE з постійним місцем для стрічки'), caption: { en: 'IPHONE SE · PERMANENT SLOT', uk: 'IPHONE SE · ПОСТІЙНЕ МІСЦЕ' } },
  ],
  scrub: {
    hint: { en: 'TRY IT · DRAG THE NUMBER ← →', uk: 'СПРОБУЙ · ТЯГНИ ЧИСЛО ← →' },
    name: draft('Pace, drag left or right', 'Темп, тягни вліво чи вправо'),
    // The spoken value: minutes:seconds and this unit.
    per: draft('per km', 'на км'),
    label: 'PACE',
    unit: '/km',
    less: { en: '← less', uk: '← менше' },
    more: { en: 'more →', uk: 'більше →' },
  },
};

export const launch = {
  screensTitle: { en: 'Final screens in Figma, before code', uk: 'Фінальні екрани у Figma, до коду' },
  screens: { image: 'tf-figma-screens', alt: draft('Seven final run screens in Figma: ticker, onboarding 1/2 and 2/2, keypad, ticker again, idle nudge, rest state', 'Сім фінальних екранів бігу у Figma: стрічка, онбординг 1/2 і 2/2, клавіатура, знову стрічка, підказка в простої, стан спокою') },
  title: { en: 'Launch', uk: 'Запуск' },
  steps: [
    { date: same('24.09'), text: { en: '1.0 with build 1 submitted.', uk: '1.0 зі збіркою 1 подано.' } },
    { date: { en: 'AFTER THE TEST', uk: 'ПІСЛЯ ТЕСТУ' }, text: { en: 'Build 1 pulled from review.', uk: 'Збірку 1 відкликано з рев’ю.' } },
    { date: same('26.09'), text: { en: 'Builds 2, 3 and 4.', uk: 'Збірки 2, 3 і 4.' } },
    { date: same('26.09'), text: { en: '1.0 with build 4 resubmitted.', uk: '1.0 зі збіркою 4 подано повторно.' } },
    { date: same('01.10'), text: { en: 'Version 1.0 released (manual release).', uk: 'Версію 1.0 випущено (реліз вручну).' } },
  ],
};
