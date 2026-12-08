// Pace Tape case page, section 06: seven design decisions, each with a small demo to try. The legacy page's texts,
// word for word, in both languages. The demos' app texts (the ticker, the mock calculator) are in English on both
// pages, as on the legacy page: they show the app's English screens.

const same = (text) => ({ en: text, uk: text });
// An image description or hidden name the legacy page had in English only: its Ukrainian is new copy (rebuild step 4),
// listed for Vlad's OK.
const draft = (en, uk) => ({ en, uk, draft: true });

export const decisions = {
  kicker: { en: '06 / DESIGN DECISIONS — MY CALLS', uk: '06 / ДИЗАЙН-РІШЕННЯ — МОЇ' },
  title: { en: 'Seven calls, and what I said no to.', uk: 'Сім рішень — і від чого я відмовився.' },
  hint: { en: 'Try the toggles and sliders. “Illustration” = a recreation, not a real earlier build.', uk: 'Спробуй перемикачі й повзунки. «Ілюстрація» — відтворення, а не справжня рання збірка.' },
  call: { en: 'MY CALL', uk: 'МОЄ РІШЕННЯ' },
  why: { en: 'WHY', uk: 'ЧОМУ' },
  rejected: { en: 'REJECTED', uk: 'ВІДХИЛЕНО' },
  // The before / after sliders: the hidden name of the slider, the two labels on the picture.
  slider: draft('Before / after', 'До / після'),
  // `demo` names the demo beside the call (src/components/case/pace-tape/demos.mjs).
  calls: [
    {
      demo: 'platform',
      title: { en: 'Platform — Flutter', uk: 'Платформа — Flutter' },
      why: { en: 'One codebase for iOS and Android — Android comes next from the same code. The custom animations and the keypad are the product: hard shadows, tilts, drag-to-scrub, the ticker, the stopwatch keypad. Flutter draws every pixel, so none of this fights native controls.', uk: 'Одна кодова база для iOS і Android — Android буде наступним з того самого коду. Кастомні анімації й клавіатура — це і є продукт: жорсткі тіні, нахили, перетягування, стрічка, клавіатура-секундомір. Flutter малює кожен піксель, тож ніщо з цього не бореться з нативними контролами.' },
      rejected: { en: 'Native SwiftUI — iOS only, a second app for Android.', uk: 'Нативний SwiftUI — лише iOS, окремий застосунок для Android.' },
    },
    {
      demo: 'look',
      title: { en: 'Look — paper, ink, tape', uk: 'Вигляд — папір, чорнило, стрічка' },
      why: { en: 'Stand out among grey, look-alike calculators; 2 of 6 interviewees disliked competitors’ design. Chosen after the interviews and reference research.', uk: 'Вирізнитися серед сірих однакових калькуляторів; 2 з 6 опитаних не подобався дизайн конкурентів. Обрано після інтерв’ю та дослідження референсів.' },
      rejected: { en: 'A standard grey form calculator.', uk: 'Стандартний сірий калькулятор-форма.' },
    },
    {
      demo: 'colour',
      title: { en: 'Colour — one accent per sport', uk: 'Колір — один акцент на вид спорту' },
      why: { en: 'Each sport has its own colour, so you know the screen at a glance. Bright like sports gear, maximum contrast on paper and ink — a variation of the colours used to mark triathlon legs. The accent appears only on the result.', uk: 'Кожен вид спорту має свій колір — екран упізнаєш з першого погляду. Яскраві, як спортивне спорядження, максимальний контраст на папері й чорнилі — варіація кольорів, якими позначають етапи тріатлону. Акцент — лише на результаті.' },
      rejected: { en: 'One brand colour everywhere, and accent on every state.', uk: 'Один брендовий колір усюди й акцент на кожному стані.' },
    },
    {
      demo: 'shadow',
      title: { en: 'Shadows — hard, no blur', uk: 'Тіні — жорсткі, без розмиття' },
      why: { en: 'A printed-paper feel; clear edges readable at a glance.', uk: 'Відчуття друкованого паперу; чіткі краї читаються з першого погляду.' },
      rejected: { en: 'Soft blurred shadows.', uk: 'М’які розмиті тіні.' },
    },
    {
      demo: 'type',
      title: { en: 'Type — Sofia Sans Extra Condensed + Fixel', uk: 'Шрифти — Sofia Sans Extra Condensed + Fixel' },
      why: { en: 'Tabular figures, so numbers don’t jump while you drag them. Fixel is a Ukrainian typeface by MacPaw with proper Cyrillic for the UK version. Both are open-licensed (OFL).', uk: 'Табличні цифри — числа не стрибають, поки їх тягнеш. Fixel — український шрифт від MacPaw з якісною кирилицею для української версії. Обидва під відкритою ліцензією (OFL).' },
      rejected: { en: 'Proportional digits that jitter while scrubbing.', uk: 'Пропорційні цифри, що тремтять під час перетягування.' },
    },
    {
      demo: 'voice',
      title: { en: 'Voice — sports humour in the ticker', uk: 'Голос — спортивний гумор у стрічці' },
      why: { en: 'A joke about the sport eases pre-race nerves; jokes are about the sport, never the person. Can be switched off; hidden with Reduce Motion.', uk: 'Жарт про спорт знімає передстартове хвилювання; жарти — про спорт, ніколи не про людину. Можна вимкнути; ховається з Reduce Motion.' },
      rejected: { en: 'An endless loop: TEMPO / SWIM / BIKE / RUN. Literal translation into Ukrainian.', uk: 'Нескінченний цикл: TEMPO / SWIM / BIKE / RUN. Дослівний переклад українською.' },
    },
    {
      demo: 'keypad',
      title: { en: 'Keypad — edited card always visible', uk: 'Клавіатура — картку, що редагується, завжди видно' },
      why: { en: 'The keypad covered the bottom card and every card looked the same. Now the edited card stays above the keypad with a heavier ink outline, the other input dims, and the keypad bar shows the value and the live result.', uk: 'Клавіатура закривала нижню картку, а всі картки виглядали однаково. Тепер картка лишається над клавіатурою з товщою рамкою, інше поле приглушується, а панель показує значення й живий результат.' },
      rejected: { en: 'The first build: keypad over the cards, no edit state.', uk: 'Перша збірка: клавіатура поверх карток, без стану редагування.' },
    },
  ],
};

// The demos. Each toggle has two buttons: the rejected option first, the chosen one second (pressed at first).
export const demos = {
  platform: {
    options: [{ en: '2 codebases (rejected)', uk: '2 кодові бази (відхилено)' }, { en: '1 codebase (chosen)', uk: '1 кодова база (обрано)' }],
    // Two codebases, each to its store; one Flutter codebase to both. Names of tools and stores, the same in both languages.
    native: [[{ name: 'SwiftUI', note: 'Swift' }, { name: 'iOS', note: 'App Store' }], [{ name: 'Kotlin', note: 'Jetpack Compose' }, { name: 'Android', note: 'Google Play' }]],
    flutter: { name: 'Flutter', note: 'Dart · one codebase', ios: { name: 'iOS', note: 'App Store · now' }, android: { name: 'Android', note: 'next · same code' } },
  },
  look: {
    image: 'store-1',
    alt: draft('Chosen version', 'Обрана версія'),
    // The rejected look, drawn on the page: a grey form calculator with an ad banner.
    form: { title: 'Pace Calculator', fields: [['PACE', 'min/km'], ['DISTANCE', 'km'], ['TIME', 'hh:mm:ss']], button: 'Calculate', ad: 'AD BANNER' },
    before: { en: 'REJECTED · ILLUSTRATION', uk: 'ВІДХИЛЕНО · ІЛЮСТРАЦІЯ' },
    after: { en: 'CHOSEN · REAL APP', uk: 'ОБРАНО · ЗАСТОСУНОК' },
  },
  colour: {
    options: [{ en: 'Accent everywhere', uk: 'Акцент усюди' }, { en: 'Accent = result only', uk: 'Акцент = лише результат' }],
    cards: [{ label: 'PACE', value: '4:30', unit: '/km' }, { label: 'DISTANCE', value: '42.195', unit: 'km' }, { label: 'TIME', value: '3:09:53', unit: '' }],
  },
  shadow: {
    options: [{ en: 'Soft · blur 16', uk: 'М’яка · blur 16' }, { en: 'Hard · 5/5, blur 0', uk: 'Жорстка · 5/5, blur 0' }],
    card: { label: 'PACE', value: '4:30', unit: '/km' },
  },
  type: {
    proportional: { en: 'PROPORTIONAL DIGITS — JITTERS (REJECTED)', uk: 'ПРОПОРЦІЙНІ ЦИФРИ — СТРИБАЮТЬ (ВІДХИЛЕНО)' },
    tabular: { en: 'TABULAR DIGITS — STEADY (CHOSEN)', uk: 'ТАБЛИЧНІ ЦИФРИ — СТАБІЛЬНІ (ОБРАНО)' },
    unit: '/km',
    // The app's two languages, as the demo's buttons name them, and what each shows.
    languages: [
      { code: 'EN', head: 'THIS IS YOUR RESULT', ui: 'Settings · Haptics · Ticker jokes' },
      { code: 'UK', head: 'ЦЕ ТВІЙ РЕЗУЛЬТАТ', ui: 'Налаштування · Гаптика · Жарти в стрічці' },
    ],
    fonts: 'Sofia Sans Extra Condensed 800 · Fixel (MacPaw) · OFL',
  },
  voice: {
    options: [{ en: 'Endless loop (rejected)', uk: 'Нескінченний цикл (відхилено)' }, { en: 'One joke per screen (chosen)', uk: 'Один жарт на екран (обрано)' }],
    loop: 'TEMPO · SWIM · BIKE · RUN · ',
    // The joke follows the pace: under 3:00 /km it asks, from 3:00 on it is the slogan.
    fast: 'WHO ARE YOU RUNNING FROM?',
    slogan: 'FROM GUN TO TAPE',
    pace: { en: 'RUN PACE', uk: 'ТЕМП БІГУ' },
    paceName: draft('Run pace', 'Темп бігу'),
    replay: { en: '↻ Replay', uk: '↻ Повторити' },
    written: { en: 'UKRAINIAN — WRITTEN, NOT TRANSLATED', uk: 'УКРАЇНСЬКА — НАПИСАНА, НЕ ПЕРЕКЛАДЕНА' },
    english: 'EN · TRANSITIONS ARE FREE SPEED',
    literal: '✕ ТРАНЗИТКА — БЕЗКОШТОВНА ШВИДКІСТЬ',
    written2: '✓ T1 І T2 — ТЕЖ ДИСЦИПЛІНИ',
  },
  keypad: {
    after: { image: 'keypad-after', alt: draft('Chosen version', 'Обрана версія') },
    before: { image: 'keypad-before', alt: draft('Before', 'До') },
    beforeLabel: { en: 'BEFORE', uk: 'ДО' },
    afterLabel: { en: 'AFTER', uk: 'ПІСЛЯ' },
  },
};

