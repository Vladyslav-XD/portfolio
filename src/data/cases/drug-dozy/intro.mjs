// Drug Dozy case page: the title, the hero, 01 Context & problem and 02 The laws behind the buttons. Texts are the
// legacy page's (drug-dozy.html), word for word, in both languages; tests/static/case-texts.test.mjs keeps them. A
// plain string is the device's or the system's own word (a state, a part, a name): English on both pages, as on the
// legacy page, marked lang="en" on the Ukrainian one. The portfolio's own labels (kickers, ROLE / TOOLS, the laws'
// labels and proofs) got Ukrainian on 8 Dec 2026.

// New Ukrainian for a label the legacy page had in English on both pages (Vlad's answer of 8 Dec 2026): a draft until he
// has proofread it, then added().
const draft = (en, uk) => ({ en, uk });

export const meta = {
  // The Ukrainian title is new: the hero's own words («Розумний органайзер таблеток»), with no dash.
  title: { en: 'Drug Dozy — Smart Pill Organizer · Vlad Filon', uk: 'Drug Dozy · Розумний органайзер таблеток · Влад Філон' },
};

export const hero = {
  kicker: draft('PHYSICAL UI · AI · CONCEPT PROTOTYPE · 2026', 'ФІЗИЧНИЙ ІНТЕРФЕЙС · AI · КОНЦЕПТ-ПРОТОТИП · 2026'),
  title: ['Drug', 'Dozy'],
  lead: {
    en: 'A smart pill organiser that reads the physical act of taking medication — and an AI layer that rates it normal, risky or uncertain without ever deciding for the person.',
    uk: 'Розумний органайзер таблеток, що зчитує сам фізичний акт прийому ліків — і AI-шар, який оцінює його як normal, risky чи uncertain, ніколи не вирішуючи за людину.',
  },
  facts: [
    { label: draft('ROLE', 'РОЛЬ'), text: { en: 'Interaction Design · Prototyping', uk: 'Interaction Design · Прототипування' } },
    { label: draft('TYPE', 'ТИП'), text: { en: 'Physical device concept', uk: 'Концепт фізичного пристрою' } },
    { label: draft('CONTEXT', 'КОНТЕКСТ'), text: { en: 'CS coursework · Physical Interface', uk: 'Курсова, CS · Фізичний інтерфейс' } },
    { label: draft('TOOLS', 'ІНСТРУМЕНТИ'), text: { en: 'Figma, Wokwi, Raspberry Pi Pico + MicroPython, HTML/CSS/JS', uk: 'Figma, Wokwi, Raspberry Pi Pico + MicroPython, HTML/CSS/JS' } },
  ],
  // The organiser seen from above: one lid for each time of day, in its colour.
  organiser: {
    name: 'DRUG DOZY',
    view: { en: 'TOP VIEW', uk: 'ВИГЛЯД ЗВЕРХУ' },
    lids: [
      { lid: 'morning', label: 'MORNING', time: '08:00' },
      { lid: 'noon', label: 'NOON', time: '13:00' },
      { lid: 'evening', label: 'EVENING', time: '19:00' },
      { lid: 'night', label: 'NIGHT', time: '22:00' },
    ],
    encoder: '◉ ENCODER + “TAKEN”',
    buzzer: '♪ BUZZER',
    flow: { en: 'EVENING pulses → open → verdict → feedback', uk: 'EVENING пульсує → відкрити → вердикт → фідбек' },
  },
};

export const context = {
  kicker: draft('01 / CONTEXT & PROBLEM', '01 / КОНТЕКСТ І ПРОБЛЕМА'),
  title: { en: 'Older adults rarely get the dose wrong. They get the sequence and timing wrong.', uk: 'Люди старшого віку рідко помиляються в дозі. Вони помиляються в послідовності та часі.' },
  lead: {
    en: 'They open the wrong compartment, take a dose twice “just in case”, or skip it and can’t recall whether they took it. A normal pill box senses none of this; a medical app demands screen attention that isn’t there in the moment. What’s needed is a physical object that understands the interaction itself — and responds clearly, without becoming a box that decides for the person.',
    uk: 'Відкривають не той відсік, приймають дозу двічі «про всяк випадок» або пропускають і не пам’ятають, чи вже прийняли. Звичайна таблетниця цього не відчуває; медичний застосунок вимагає уваги до екрана, якої в цей момент немає. Потрібен фізичний об’єкт, що розуміє саму взаємодію — і реагує зрозуміло, не перетворюючись на коробку, яка вирішує за людину.',
  },
  // `tone`: the colour of the avatar; each point has a square mark in its colour.
  personas: [
    {
      letter: 'N', tone: 'yellow', name: 'Nina, 72', role: { en: 'Primary user', uk: 'Основна користувачка' },
      points: [
        { mark: 'red', text: { en: 'Takes 4 medications, 4 times a day.', uk: 'Приймає 4 ліки, 4 рази на день.' } },
        { mark: 'blue', text: { en: 'Reduced vision and motor control — can’t read small text.', uk: 'Знижений зір і моторика — не читає дрібний текст.' } },
        { mark: 'ink', text: { en: 'Barely uses a smartphone. Main pain: “did I already take it?”', uk: 'Майже не користується смартфоном. Головний біль: «чи я вже прийняла?»' } },
      ],
    },
    {
      letter: 'O', tone: 'blue', name: 'Olia', role: { en: 'Daughter · caregiver (secondary)', uk: 'Донька · доглядальниця (вторинна)' },
      points: [
        { mark: 'blue', text: { en: 'Notified only about a risk or a missed dose — not every dose.', uk: 'Отримує сповіщення лише про ризик чи пропуск — не про кожну дозу.' } },
        { mark: 'yellow', text: { en: 'Doesn’t want to check every intake by hand.', uk: 'Не хоче перевіряти кожен прийом вручну.' } },
        { mark: 'ink', text: { en: 'Wants peace of mind, and to step in only when needed.', uk: 'Хоче спокій і долучатися лише за потреби.' } },
      ],
    },
  ],
  // Three scenarios: the happy path as steps, then the risky and the uncertain one. `tone` colours the label.
  happy: {
    label: { en: 'HAPPY PATH · normal', uk: 'ОСНОВНИЙ СЦЕНАРІЙ · normal' },
    steps: [
      { en: '19:00 — evening intake time.', uk: '19:00 — час вечірнього прийому.' },
      { en: 'The “Evening” compartment pulses with light + a soft sound.', uk: 'Відсік «Evening» пульсує світлом + м’який звук.' },
      { en: 'Nina opens the highlighted compartment.', uk: 'Ніна відкриває підсвічений відсік.' },
      { en: 'Right compartment, right window → green confirmation, dose logged.', uk: 'Правильний відсік, правильне вікно → зелене підтвердження, доза в лозі.' },
    ],
  },
  cases: [
    {
      tone: 'red',
      label: { en: 'RISKY · wrong compartment', uk: 'RISKY · не той відсік' },
      text: { en: 'At 19:00 “Morning” is opened instead of “Evening”. The AI sees wrong_slot + a large time delta → RISK_WARNING, and asks for confirmation rather than hard-blocking.', uk: 'О 19:00 відкрито «Morning» замість «Evening». AI бачить wrong_slot + велику різницю в часі → RISK_WARNING і просить підтвердження, а не жорстко блокує.' },
    },
    {
      tone: 'yellow',
      label: { en: 'UNCERTAIN · repeat', uk: 'UNCERTAIN · повтор' },
      text: { en: '40 s later the same compartment is opened again. She may have forgotten she already took it → CONFIRMATION_REQUIRED: “You already took this. Take it again?”', uk: 'Через 40 с той самий відсік відкривають знову. Можливо, забула, що вже прийняла → CONFIRMATION_REQUIRED: «Ви вже це прийняли. Прийняти ще раз?»' },
    },
  ],
};

const applied = { en: 'HOW I APPLIED IT', uk: 'ЯК Я ЗАСТОСУВАВ' };

// Eight laws, each with the decision it shaped. A law's name stays English on the Ukrainian page where the legacy
// page had no Ukrainian for it (a plain string).
export const principles = {
  kicker: draft('02 / THE LAWS BEHIND THE BUTTONS', '02 / ЗАКОНИ, ЩО СТОЯТЬ ЗА КНОПКАМИ'),
  title: { en: 'The AI should ask — never decide silently. Every choice here follows a known interaction-design law.', uk: 'AI має питати — а не вирішувати мовчки. Кожне рішення тут спирається на відомий закон дизайну взаємодії.' },
  lead: { en: 'Naming a law is easy. Below, each one is small print — the weight is on the exact decision it shaped in Drug Dozy, with the state, number or test result that proves it.', uk: 'Назвати закон легко. Нижче кожен — це дрібний шрифт; вага — на конкретному рішенні, яке він сформував у Drug Dozy, з реальним станом, числом чи результатом тесту, що це доводить.' },
  applied,
  laws: [
    {
      number: draft('LAW 01', 'ЗАКОН 01'), name: { en: 'Visibility of system status', uk: 'Видимість стану системи' },
      rule: { en: 'Always show the current state.', uk: 'Завжди показуй поточний стан.' },
      text: { en: 'At 19:00 the EVENING lid physically pulses — light plus a soft buzzer tone — and the device ring carries one colour per state: amber “reminding”, purple “Checking…”, green “taken”. Nina reads status with no screen at all.', uk: 'О 19:00 кришка EVENING фізично пульсує — світло плюс м’який тон буззера — а кільце пристрою має свій колір на кожен стан: бурштин «нагадую», фіолетовий «Checking…», зелений «прийнято». Ніна читає стан узагалі без екрана.' },
      proof: draft('REMINDER_PENDING → LED pulse + tone', 'REMINDER_PENDING → пульс LED + сигнал'),
    },
    {
      number: draft('LAW 02', 'ЗАКОН 02'), name: draft('Doherty Threshold', 'Поріг Доерті'),
      rule: { en: 'Keep response fast and, above all, steady.', uk: 'Тримай відгук швидким і, головне, сталим.' },
      text: { en: 'I pinned RISK_EVALUATION to a fixed ~1.5 s and captioned it “Checking…”. My usability test proved why it matters: when that time drifted, people tapped again — so the top P0 change I logged was a steady timer with a progress cue.', uk: 'Я зафіксував RISK_EVALUATION на сталих ~1.5 с і підписав «Checking…». Мій юзабіліті-тест довів, чому це важливо: коли час «плавав», люди тиснули знову — тож головною зміною P0 я записав сталий таймер із індикатором прогресу.' },
      proof: draft('≈1.5 s fixed · P0 fix from testing', '≈1.5 с стабільно · виправлення P0 після тестування'),
    },
    {
      number: draft('LAW 03', 'ЗАКОН 03'), name: draft('Hick’s Law', 'Закон Хіка'),
      rule: { en: 'More options, slower decisions.', uk: 'Більше варіантів — повільніші рішення.' },
      text: { en: 'Of four compartments, only the one that’s due lights up; the other three stay dim. At intake time there is exactly one obvious action — nothing to read, nothing to choose between.', uk: 'З чотирьох відсіків світиться лише той, чий час настав; інші три лишаються тьмяними. У момент прийому є рівно одна очевидна дія — нічого читати, ні між чим обирати.' },
      proof: draft('1 of 4 lit at a time', 'світиться 1 з 4'),
    },
    {
      number: draft('LAW 04', 'ЗАКОН 04'), name: draft('Fitts’s Law', 'Закон Фіттса'),
      rule: { en: 'Bigger, closer targets are faster and safer to hit.', uk: 'Більші, ближчі цілі влучаються швидше й безпечніше.' },
      text: { en: 'The hit targets are the physical lids themselves, plus oversized “Yes / Cancel” buttons on the device. Testing with a reduced-vision participant pushed me to enlarge and boost their contrast further — logged as a P1 change.', uk: 'Цілі влучання — це самі фізичні кришки плюс збільшені кнопки «Yes / Cancel» на пристрої. Тест з учасником зі зниженим зором підштовхнув ще збільшити їх і підняти контраст — записано як зміну P1.' },
      proof: draft('Full lids + P1 · larger buttons', 'кришки цілком + P1 · більші кнопки'),
    },
    {
      number: draft('LAW 05', 'ЗАКОН 05'), name: { en: 'Recognition over recall', uk: 'Впізнавання, не пригадування' },
      rule: { en: 'Don’t make people remember; let them recognise.', uk: 'Не змушуй пам’ятати; дай упізнавати.' },
      text: { en: 'The box remembers “did I take it?” for her. Re-open the same compartment within 60 s and it asks “You already took this — take it again?” instead of leaning on Nina’s memory. Try it in the demo below.', uk: 'Коробка пам’ятає «чи я прийняла?» замість неї. Відкрий той самий відсік упродовж 60 с — і вона питає «Ви вже це прийняли — прийняти ще раз?», а не покладається на пам’ять Ніни. Спробуй у демо нижче.' },
      proof: draft('repeat_open < 60 s → CONFIRM', 'repeat_open < 60 с → CONFIRM'),
    },
    {
      number: draft('LAW 06', 'ЗАКОН 06'), name: { en: 'Error prevention & recovery', uk: 'Запобігання й відновлення' },
      rule: { en: 'Prevent slips; when they happen, offer a way back.', uk: 'Запобігай похибкам; коли стались — дай шлях назад.' },
      text: { en: 'A wrong compartment never hard-blocks. It flows RISK_WARNING → CONFIRMATION_REQUIRED, and “Cancel” returns to REMINDER_PENDING — the dose simply isn’t counted. An error is a fork, never a dead end.', uk: 'Не той відсік ніколи не блокує намертво. Це потік RISK_WARNING → CONFIRMATION_REQUIRED, а «Cancel» повертає до REMINDER_PENDING — доза просто не зараховується. Помилка — це розвилка, а не глухий кут.' },
      proof: draft('wrong slot → ask → back, never blocked', 'не той слот → питає → назад, без блокування'),
    },
    {
      number: draft('LAW 07', 'ЗАКОН 07'), name: { en: 'Natural mapping', uk: 'Природна відповідність' },
      rule: { en: 'Match controls to the real world.', uk: 'Узгодь елементи керування з реальним світом.' },
      text: { en: 'Four physical compartments map one-to-one to MORNING / NOON / EVENING / NIGHT, laid out top-left to bottom-right in reading order. The layout is the schedule — there is nothing to decode.', uk: 'Чотири фізичні відсіки відповідають один-до-одного MORNING / NOON / EVENING / NIGHT, розкладені зліва-згори направо-вниз у порядку читання. Розкладка і є розкладом — нічого декодувати.' },
      proof: draft('4 lids = 4 times of day', '4 кришки = 4 часи доби'),
    },
    {
      number: draft('LAW 08', 'ЗАКОН 08'), name: { en: 'Graceful degradation', uk: 'Кероване спрощення' },
      rule: { en: 'When the smart layer fails, the core must keep working.', uk: 'Коли розумний шар падає, ядро має працювати далі.' },
      text: { en: 'Flip “AI offline” in the live demo: the device drops to SAFE_MODE and the on-board RTC still reminds on schedule. The base safety of intake never depends on the cloud or the AI.', uk: 'Перемкни «AI offline» у живому демо: пристрій переходить у SAFE_MODE, а вбудований RTC все одно нагадує за розкладом. Базова безпека прийому ніколи не залежить від хмари чи AI.' },
      proof: draft('SAFE_MODE · try it in the demo ↓', 'SAFE_MODE · спробуй у демо ↓'),
    },
  ],
};
