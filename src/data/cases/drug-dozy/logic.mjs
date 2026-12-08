// Drug Dozy case page: 03 State logic and 04 Physical prototype. Texts are the legacy page's, word for word; a plain
// string is English on both pages (a state, a part, a value), as on the legacy page.

// New Ukrainian for a label the legacy page had in English on both pages (Vlad's answer of 8 Dec 2026): a draft until he
// has proofread it, then added().
const draft = (en, uk) => ({ en, uk });

// The colour of each state: its square in the list, its ring in the demo and in the scenario frames.
// grey · yellow · blue · purple · green · red · sky.

export const logic = {
  kicker: draft('03 / STATE LOGIC', '03 / ЛОГІКА СТАНІВ'),
  title: { en: 'Twelve states. Rules first, AI only for the grey zone.', uk: 'Дванадцять станів. Спершу правила, AI — лише для сірої зони.' },
  // The main path, then its three branches.
  flow: ['IDLE', 'REMINDER_PENDING', 'GUIDED_OPEN'],
  evaluation: 'RISK_EVALUATION',
  branch: { en: '→ branch:', uk: '→ гілка:' },
  verdicts: [{ tone: 'green', text: 'normal' }, { tone: 'red', text: 'risky' }, { tone: 'yellow', text: 'uncertain' }],
  states: [
    { tone: 'grey', name: 'IDLE', text: { en: 'Calm. Waits for the time trigger, dim light.', uk: 'Спокій. Чекає тригер часу, тьмяне світло.' } },
    { tone: 'yellow', name: 'REMINDER_PENDING', text: { en: 'It’s time: the active compartment pulses + soft sound.', uk: 'Час: активний відсік пульсує + м’який звук.' } },
    { tone: 'blue', name: 'GUIDED_OPEN', text: { en: 'The highlight guides the hand to the correct lid.', uk: 'Підсвітка веде руку до правильної кришки.' } },
    { tone: 'purple', name: 'RISK_EVALUATION', text: { en: 'The AI rates the sequence: normal / risky / uncertain.', uk: 'AI оцінює послідовність: normal / risky / uncertain.' } },
    { tone: 'green', name: 'OPEN_CORRECT', text: { en: 'Right compartment in window — green confirmation.', uk: 'Правильний відсік у вікні — зелене підтвердження.' } },
    { tone: 'red', name: 'OPEN_WRONG_COMPARTMENT', text: { en: 'A different intake was opened — enters risk evaluation.', uk: 'Відкрито інший прийом — переходить в оцінку ризику.' } },
    { tone: 'red', name: 'RISK_WARNING', text: { en: 'Red signal: the action looks risky, attention needed.', uk: 'Червоний сигнал: дія виглядає ризикованою, потрібна увага.' } },
    { tone: 'yellow', name: 'CONFIRMATION_REQUIRED', text: { en: 'Unsure — asks the person to confirm intent.', uk: 'Невпевнена — просить підтвердити намір.' } },
    { tone: 'red', name: 'MISSED_DOSE', text: { en: 'Reminder ignored past grace — a miss is recorded.', uk: 'Нагадування проігнороване понад grace — фіксується пропуск.' } },
    { tone: 'yellow', name: 'SAFE_MODE', text: { en: 'AI/network unavailable — only the base rule reminder.', uk: 'AI/мережа недоступні — лише базове нагадування.' } },
    { tone: 'purple', name: 'MANUAL_OVERRIDE', text: { en: 'The person controls directly; dose marked manually.', uk: 'Людина керує напряму; доза позначена вручну.' } },
    { tone: 'sky', name: 'SYNC_LOG', text: { en: 'Event (without PII) written to the local log.', uk: 'Подія (без PII) записана в локальний лог.' } },
  ],
  // Three behaviours that keep control with the person; `tone` is the colour of the card's top edge.
  modes: [
    { tone: 'yellow', title: { en: 'Safe mode', uk: 'Безпечний режим' }, text: { en: 'Not “the system shut down”, but deliberate safe behaviour: a simple time-based reminder stays. The screen says “Running without AI — reminding on schedule.”', uk: 'Не «система вимкнулась», а свідома безпечна поведінка: просте нагадування за часом лишається. Екран каже «Працюю без AI — нагадую за розкладом».' } },
    { tone: 'blue', title: { en: 'Manual override', uk: 'Ручне керування' }, text: { en: 'The “Taken manually” button is available in any state. The person can always record a dose themselves; the log stores manual_confirmed: true.', uk: 'Кнопка «Прийнято вручну» доступна в будь-якому стані. Людина завжди може сама зафіксувати дозу; у лозі manual_confirmed: true.' } },
    { tone: 'red', title: { en: 'Error recovery', uk: 'Відновлення після помилки' }, text: { en: 'An error is never a dead end. After a warning or a failed confirmation, the system returns to a clear state and explains the next step instead of silently blocking.', uk: 'Помилка ніколи не глухий кут. Після попередження чи невдалого підтвердження система повертається в зрозумілий стан і пояснює наступний крок, а не блокує мовчки.' } },
  ],
  table: {
    title: { en: 'Logic table — input → check → decision → action', uk: 'Таблиця логіки — вхід → перевірка → рішення → дія' },
    columns: [
      { en: 'Input (event)', uk: 'Вхід (подія)' },
      { en: 'Check', uk: 'Перевірка' },
      { en: 'Decision', uk: 'Рішення' },
      { en: 'Action (state + feedback)', uk: 'Дія (стан + фідбек)' },
    ],
    // Each row: input, check, decision, action. `check` and `decision` may carry a tone: muted (a rule, in grey),
    // blue (the AI), green, red, yellow (a verdict).
    rows: [
      ['reminder_time(evening)', { tone: 'muted', text: { en: 'RTC timer, no AI', uk: 'RTC-таймер, без AI' } }, 'trigger', 'REMINDER_PENDING · pulse + sound'],
      ['lid_opened(evening)', { tone: 'muted', text: { en: 'rule: right slot + window', uk: 'правило: слот + вікно' } }, { tone: 'green', text: 'normal' }, 'OPEN_CORRECT · green, logged'],
      ['lid_opened(morning) @19:00', { tone: 'blue', text: 'AI: wrong_slot, Δ −660' }, { tone: 'red', text: 'risky ≈ 0.91' }, 'RISK_WARNING → CONFIRMATION'],
      ['multiple_slots <10s', { tone: 'blue', text: 'AI: unusual_sequence' }, { tone: 'yellow', text: 'uncertain ≈ 0.58' }, 'CONFIRMATION · amber'],
      ['lid_opened(evening) +40s', { tone: 'muted', text: { en: 'rule: cooldown/debounce', uk: 'правило: cooldown/debounce' } }, { tone: 'yellow', text: 'uncertain' }, '“Already took this. Again?”'],
      ['reminder_ignored > grace', { tone: 'muted', text: { en: 'rule: minutes elapsed', uk: 'правило: хвилини минули' } }, { tone: 'red', text: 'missed' }, 'MISSED_DOSE · notify daughter'],
      ['confirm_pressed', { tone: 'muted', text: { en: 'person confirmed intent', uk: 'людина підтвердила намір' } }, 'override', 'MANUAL_OVERRIDE → OPEN_CORRECT'],
      ['ai_unavailable / offline', { tone: 'muted', text: { en: 'gate: health-check failed', uk: 'gate: health-check провалено' } }, 'fallback', 'SAFE_MODE · base reminder'],
      ['manual_override (anytime)', { tone: 'muted', text: { en: 'person controls directly', uk: 'людина керує напряму' } }, 'override', 'MANUAL_OVERRIDE · dose marked'],
    ],
  },
};

export const prototype = {
  kicker: draft('04 / PHYSICAL PROTOTYPE', '04 / ФІЗИЧНИЙ ПРОТОТИП'),
  title: { en: 'The organiser as a physical object.', uk: 'Органайзер як фізичний об’єкт.' },
  // Parts in two cards; `tone` colours the part's name (blue, yellow, or muted for an optional part).
  sensors: {
    label: { en: 'SENSORS (INPUT)', uk: 'СЕНСОРИ (ВХІД)' },
    parts: [
      { tone: 'blue', name: 'reed × 4', text: { en: 'magnetic sensor for each lid opening', uk: 'магнітний сенсор на кожне відкриття кришки' } },
      { tone: 'blue', name: 'RTC DS3231', text: { en: 'accurate time → intake-time trigger', uk: 'точний час → тригер часу прийому' } },
      { tone: 'blue', name: 'encoder+btn', text: { en: 'manual confirmation / override', uk: 'ручне підтвердження / override' } },
      { tone: 'muted', name: 'ToF (opt.)', text: { en: 'presence near the organiser', uk: 'присутність біля органайзера' } },
    ],
  },
  actuators: {
    label: { en: 'ACTUATORS (FEEDBACK)', uk: 'АКТУАТОРИ (ФІДБЕК)' },
    parts: [
      { tone: 'yellow', name: 'WS2812 × 4', text: { en: 'RGB highlight (green / amber / red)', uk: 'RGB-підсвітка (зелений / бурштин / червоний)' } },
      { tone: 'yellow', name: 'buzzer', text: { en: 'sound patterns: reminder / error', uk: 'звукові патерни: нагадування / помилка' } },
      { tone: 'muted', name: 'vibro (opt.)', text: { en: 'haptic pattern for reduced hearing', uk: 'тактильний патерн для зниженого слуху' } },
    ],
    enclosure: { name: { en: 'enclosure', uk: 'корпус' }, text: { en: '~14×14×5 cm, 3D-printed (PLA); each compartment a hinged lid with a magnet.', uk: '~14×14×5 см, 3D-друк (PLA); кожен відсік — відкидна кришка з магнітом.' } },
  },
  materials: {
    title: { en: 'Bill of materials — estimated budget ≈ €28', uk: 'Специфікація — орієнтовний бюджет ≈ €28' },
    items: [
      { name: 'Raspberry Pi Pico W', price: '€7' },
      { name: 'RTC DS3231', price: '€2' },
      { name: { en: 'Reed sensors + magnets ×4', uk: 'Reed-сенсори + магніти ×4' }, price: '€2' },
      { name: 'WS2812 RGB LED ×4', price: '€1.5' },
      { name: { en: 'Piezo buzzer', uk: 'П’єзо-буззер' }, price: '€0.5' },
      { name: { en: 'Encoder + button', uk: 'Енкодер + кнопка' }, price: '€2' },
      { name: 'Li-ion 18650 + TP4056', price: '€5' },
      { name: { en: '3D-printed enclosure (PLA)', uk: 'Корпус 3D-друк (PLA)' }, price: '€6' },
      { name: { en: 'Wires, small parts', uk: 'Дроти, дрібні деталі' }, price: '€2' },
    ],
  },
  // Six frames of the scenario. `tone`: the state's colour; `motion`: how its ring moves (breathe, pulse, blink).
  frames: {
    title: { en: 'Six scenario frames: what the person sees', uk: 'Шість кадрів сценарію: що бачить людина' },
    items: [
      { tone: 'grey', name: '01 IDLE', text: { en: 'Dim, waiting for the time.', uk: 'Тьмяно, чекає час.' } },
      { tone: 'yellow', motion: 'breathe', name: '02 REMINDER', text: { en: 'Compartment pulses + sound.', uk: 'Відсік пульсує + звук.' } },
      { tone: 'blue', name: '03 GUIDED', text: { en: 'A hand reaches the lit lid.', uk: 'Рука тягнеться до кришки.' } },
      { tone: 'purple', motion: 'pulse', name: '04 CHECKING', text: { en: 'Purple: system evaluating.', uk: 'Фіолетовий: система оцінює.' } },
      { tone: 'green', name: '05 CORRECT', text: { en: 'Green: dose counted.', uk: 'Зелений: доза зарахована.' } },
      { tone: 'red', motion: 'blink', name: '06 WARNING', text: { en: 'Red + clarify: wrong slot.', uk: 'Червоний + уточнення: не той слот.' } },
    ],
  },
};
