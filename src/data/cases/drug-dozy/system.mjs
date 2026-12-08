// Drug Dozy case page: 05 AI role & architecture, 07 Testing & evaluation, what I learned, the call to action and the
// next project. Texts are the legacy page's, word for word; a plain string is English on both pages, as on the legacy
// page.

/** The event the AI reads, as the legacy page printed it: JSON with two spaces. */
const EVENT = {
  schema_version: 'v1', event: 'COMPARTMENT_OPENED', expected_slot: 'EVENING', opened_slot: 'MORNING',
  time_delta_min: -660, open_count_last_10_min: 2, ai_result: 'risky', confidence: 0.91,
  reason: 'wrong_slot_and_unusual_sequence', action: 'RISK_WARNING', fallback: false,
};

// New Ukrainian for a label the legacy page had in English on both pages (Vlad's answer of 8 Dec 2026): a draft until he
// has proofread it, then added().
const draft = (en, uk) => ({ en, uk });

export const ai = {
  kicker: draft('05 / AI ROLE & ARCHITECTURE', '05 / РОЛЬ AI ТА АРХІТЕКТУРА'),
  title: { en: 'The AI has a limited, justified role. It rates behaviour — it never reads medicine.', uk: 'AI має обмежену, обґрунтовану роль. Він оцінює поведінку — а не читає медицину.' },
  lead: {
    en: 'Its input is a short structured event (expected slot, opened slot, time delta, opens in 10 min, whether there was a miss); its output is one of three verdicts with a confidence and a reason. Rule gates run BEFORE the AI; it only runs when the case isn’t trivially right or wrong. On low confidence it asks the person — it never secretly decides.',
    uk: 'Вхід — короткий структурований івент (очікуваний слот, відкритий слот, різниця в часі, відкриттів за 10 хв, чи був пропуск); вихід — один із трьох вердиктів з упевненістю й причиною. Правила-гейти працюють ПЕРЕД AI; він запускається лише коли випадок не тривіально правильний чи хибний. За низької впевненості — питає людину, ніколи не вирішує потай.',
  },
  verdicts: [
    { tone: 'green', name: 'normal', text: { en: 'Confirms quietly, green.', uk: 'Тихо підтверджує, зелений.' } },
    { tone: 'red', name: 'risky', text: { en: 'Warns + requires confirmation.', uk: 'Попереджає + вимагає підтвердження.' } },
    { tone: 'yellow', name: 'uncertain', text: { en: 'Asks — doesn’t decide alone.', uk: 'Питає — не вирішує сам.' } },
  ],
  architecture: {
    label: { en: 'ARCHITECTURE — EDGE-FIRST', uk: 'АРХІТЕКТУРА — EDGE-FIRST' },
    note: { en: '“Edge” means the logic runs on the device itself — locally and offline — instead of in the cloud.', uk: '«Edge» означає, що логіка працює на самому пристрої — локально й офлайн — а не в хмарі.' },
    edge: { name: draft('EDGE LEVEL', 'РІВЕНЬ EDGE'), text: { en: 'RTC trigger · reed reading · LED/buzzer feedback · SAFE_MODE (rule-only) · local event log', uk: 'RTC-тригер · зчитування reed · фідбек LED/buzzer · SAFE_MODE (лише правила) · локальний лог' } },
    both: '⇅',
    level: { name: draft('AI LEVEL', 'РІВЕНЬ AI'), text: { en: 'lightweight classifier · local or Node-RED/Python · normal/risky/uncertain + confidence + reason · runs after the gates', uk: 'легкий класифікатор · локально або Node-RED/Python · normal/risky/uncertain + впевненість + причина · після гейтів' } },
    down: '↓',
    outputs: [
      { name: draft('EVENT LOG', 'ЛОГ ПОДІЙ'), text: { en: 'events + timestamps + risk ratings. NO medication names, NO diagnoses.', uk: 'події + час + оцінки ризику. БЕЗ назв ліків, БЕЗ діагнозів.' } },
      { name: draft('CAREGIVER', 'ДОГЛЯДАЛЬНИЦЯ'), text: { en: 'push only for MISSED_DOSE / repeated RISK — not every dose.', uk: 'push лише для MISSED_DOSE / повторного RISK — не кожна доза.' } },
    ],
  },
  contract: {
    label: { en: 'EVENT CONTRACT — schema v1', uk: 'КОНТРАКТ ПОДІЇ — schema v1' },
    name: 'message schema v1',
    json: JSON.stringify(EVENT, null, 2),
  },
  privacy: {
    title: { en: 'Privacy & security — a threat per risk, a mitigation per threat', uk: 'Приватність і безпека — загроза на ризик, мітигація на загрозу' },
    lead: { en: 'Medication-intake data is sensitive, so each threat gets a concrete mitigation — not just “encrypt everything”.', uk: 'Дані про прийом ліків чутливі, тож кожна загроза отримує конкретну мітигацію — а не просто «зашифрувати все».' },
    risks: [
      { code: 'R1 ·', name: { en: 'data sensitivity', uk: 'чутливість даних' }, text: { en: 'The log stores only slot-id + time + risk rating. No medication names, dosages or diagnoses — data minimisation.', uk: 'Лог зберігає лише slot-id + час + оцінку ризику. Без назв ліків, доз чи діагнозів — мінімізація даних.' } },
      { code: 'R2 ·', name: { en: 'cloud / transfer', uk: 'хмара / передача' }, text: { en: 'Edge-first — all base logic on the device. Sync is optional, anonymised, over TLS. Offline it’s fully functional.', uk: 'Edge-first — уся базова логіка на пристрої. Синхронізація опційна, анонімна, через TLS. Офлайн повністю робочий.' } },
      { code: 'R3 ·', name: { en: 'caregiver disclosure', uk: 'розкриття доглядальниці' }, text: { en: 'Explicit consent at setup; the push carries the minimum — “evening intake missed”, no medication details.', uk: 'Явна згода при налаштуванні; push несе мінімум — «вечірній прийом пропущено», без деталей ліків.' } },
      { code: 'R4 ·', name: { en: 'physical access', uk: 'фізичний доступ' }, text: { en: 'The log is anonymised and low-value alone; the key stays on-device, retention limited (~30 days) with auto-purge.', uk: 'Лог анонімний і сам по собі малоцінний; ключ лишається на пристрої, зберігання обмежене (~30 днів) з авто-очищенням.' } },
      { code: 'R5 ·', name: { en: 'AI false positives', uk: 'хибні спрацювання AI' }, text: { en: 'Thresholds + a confirmation step, no auto-escalation; escalation only on repeated risk or a miss.', uk: 'Пороги + крок підтвердження, без авто-ескалації; ескалація лише при повторному ризику чи пропуску.' } },
      { code: 'R6 ·', name: { en: 'user control', uk: 'контроль користувача' }, text: { en: 'The right to view and delete the log, and to turn off caregiver notifications and sync at any time.', uk: 'Право переглядати й видаляти лог, а також вимкнути сповіщення й синхронізацію будь-коли.' } },
    ],
  },
};

const partly = { en: 'partly', uk: 'частково' };

export const testing = {
  kicker: draft('07 / TESTING & EVALUATION', '07 / ТЕСТУВАННЯ ТА ОЦІНКА'),
  title: { en: 'Usability test with 3 people — no explanations given.', uk: 'Юзабіліті-тест з 3 людьми — без жодних пояснень.' },
  lead: { en: 'Each participant got 4 tasks (normal intake, wrong compartment, repeat, offline) and had to act with no instruction. I recorded success, time, errors, repeats and whether they understood the state.', uk: 'Кожен учасник отримав 4 задачі (звичайний прийом, не той відсік, повтор, офлайн) і мав діяти без інструкції. Я фіксував успіх, час, помилки, повтори й чи зрозумів стан.' },
  columns: [
    { en: 'Participant', uk: 'Учасник' },
    { en: 'Success', uk: 'Успіх' },
    { en: 'Time', uk: 'Час' },
    { en: 'Wrong opens', uk: 'Хибні відкр.' },
    { en: 'Repeats', uk: 'Повтори' },
    { en: 'Understood?', uk: 'Зрозумів?' },
    { en: 'Confidence', uk: 'Впевненість' },
  ],
  // `tone` colours the success: green for all four tasks, yellow for three.
  rows: [
    { name: 'Mari', success: '4/4', tone: 'green', time: '~7 s', wrong: '0', repeats: '0', understood: { en: 'yes', uk: 'так' }, confidence: '5' },
    { name: 'Pavlo', success: '4/4', tone: 'green', time: '~12 s', wrong: '1', repeats: '0', understood: partly, confidence: '4' },
    { name: 'Sashko', success: '3/4', tone: 'yellow', time: '~18 s', wrong: '2', repeats: '1', understood: partly, confidence: '3' },
  ],
  jitter: {
    label: draft('LATENCY · JITTER · CONSISTENCY', 'ЗАТРИМКА · JITTER · СТАБІЛЬНІСТЬ'),
    text: { en: 'A ~1.5 s average delay is fine on its own. The key thing: when RISK_EVALUATION occasionally took longer, people started pressing again. It’s not the average but the variability of response (jitter) that most destroys the sense of control — so the evaluation time must stay steady, even if that means showing progress.', uk: 'Середня затримка ~1.5 с сама по собі нормальна. Головне: коли RISK_EVALUATION часом тривала довше, люди починали тиснути знову. Руйнує відчуття контролю не середнє, а варіативність відгуку (jitter) — тож час оцінки має лишатися сталим, навіть ціною показу прогресу.' },
  },
  insights: {
    title: { en: '5 key insights', uk: '5 ключових інсайтів' },
    items: [
      { en: 'Purple RISK_EVALUATION with no caption reads as an error — it needs “Checking…”.', uk: 'Фіолетова RISK_EVALUATION без підпису читається як помилка — потрібне «Checking…».' },
      { en: 'People want a tactile response to touch, not light alone — vibro/click matter for older adults.', uk: 'Люди хочуть тактильний відгук на дотик, не лише світло — вібро/клік важливі для старших.' },
      { en: 'CONFIRMATION_REQUIRED is clear, but the Yes/Cancel buttons need to be larger and higher-contrast.', uk: 'CONFIRMATION_REQUIRED зрозуміла, але кнопки Yes/Cancel мають бути більшими й контрастнішими.' },
      { en: 'No one read offline mode as “broken” — the SAFE_MODE banner worked, trust held.', uk: 'Ніхто не сприйняв офлайн як «поломку» — банер SAFE_MODE спрацював, довіра втрималась.' },
      { en: 'Steady evaluation time matters more than speed: jitter → repeated presses.', uk: 'Сталий час оцінки важливіший за швидкість: jitter → повторні натискання.' },
    ],
  },
  // `tone`: the priority's tag, red P0, yellow P1, ink P2.
  changes: {
    title: { en: 'Prioritised changes for v2', uk: 'Пріоритезовані зміни для v2' },
    items: [
      { tag: 'P0', tone: 'red', text: { en: 'Caption RISK_EVALUATION + a steady evaluation time with progress (remove jitter).', uk: 'Підписати RISK_EVALUATION + сталий час оцінки з прогресом (прибрати jitter).' } },
      { tag: 'P1', tone: 'yellow', text: { en: 'Add a tactile click/vibro to every opening and confirmation.', uk: 'Додати тактильний клік/вібро на кожне відкриття й підтвердження.' } },
      { tag: 'P1', tone: 'yellow', text: { en: 'Enlarge the confirmation buttons, raise contrast for reduced vision.', uk: 'Збільшити кнопки підтвердження, підняти контраст для зниженого зору.' } },
      { tag: 'P2', tone: 'ink', text: { en: 'Add a “guest” mode for the caregiver: a short intake history on her phone.', uk: 'Додати «гостьовий» режим для доглядальниці: коротка історія прийомів у телефоні.' } },
    ],
  },
};

export const learned = {
  kicker: { en: 'WHAT I LEARNED', uk: 'ЧОГО Я НАВЧИВСЯ' },
  title: { en: 'For a home medical PUI, the value of AI isn’t intelligence — it’s removing doubt while leaving control with the person.', uk: 'Для домашнього медичного PUI цінність AI не в «розумі» — а в тому, що він знімає сумнів, лишаючи контроль людині.' },
  points: [
    { en: 'The AI should ask, not decide silently — that’s the main ethical line, and it’s what earns trust.', uk: 'AI має питати, а не вирішувати мовчки — це головна етична межа, і саме вона дає довіру.' },
    { en: 'Physical feedback (light + sound + touch) reads faster than any screen — the whole product rests on it.', uk: 'Фізичний фідбек (світло + звук + дотик) читається швидше за будь-який екран — на ньому тримається весь продукт.' },
    { en: 'Privacy by default: a log without medication names is both enough and safe. Predictability beats “magic”.', uk: 'Приватність за замовчуванням: лог без назв ліків і достатній, і безпечний. Передбачуваність краща за «магію».' },
  ],
};

export const cta = {
  kicker: { en: 'LIKE WHAT YOU SEE?', uk: 'СПОДОБАЛОСЬ?' },
  title: { en: 'Let’s design a device people trust.', uk: 'Спроєктуймо пристрій, якому довіряють.' },
  start: { en: 'Start a project →', uk: 'Почати проєкт →' },
};

export const next = { label: { en: 'NEXT PROJECT', uk: 'НАСТУПНИЙ ПРОЄКТ' }, page: 'mocktail-finder', name: 'Mocktail Finder' };
