// Drug Dozy case page: 06 Interactive prototype. The section's head and the five scenario hints are in both
// languages; the demo itself (the device, the controls, what the AI sees, the event, the caregiver and the log) is in
// English on both pages, as on the legacy page. The page's script (src/scripts/case/drug-dozy-demo.js) reads the same
// texts, so the page shows the demo's first state before the script runs, and without it.

// New Ukrainian for a label the legacy page had in English on both pages (Vlad's answer of 8 Dec 2026): a draft until he
// has proofread it, then added().
const draft = (en, uk) => ({ en, uk });

export const demo = {
  kicker: draft('06 / INTERACTIVE PROTOTYPE', '06 / ІНТЕРАКТИВНИЙ ПРОТОТИП'),
  title: { en: 'Click — the state machine really runs.', uk: 'Клікай — стейт-машина справді працює.' },
  lead: { en: 'Pick the active time of day, fire the reminder and open a compartment. The verdict and confidence are computed deterministically by the rules above. Try the five scenarios in the hints.', uk: 'Обери активний час доби, запусти нагадування й відкрий відсік. Вердикт і впевненість рахуються детерміновано за правилами вище. Спробуй п’ять сценаріїв із підказок.' },
  // `tone`: the colour of the hint's top edge and label.
  hints: [
    { tone: 'green', label: '① normal', text: { en: 'Time “Evening” → “It’s intake time” → open Evening.', uk: 'Час «Evening» → «It’s intake time» → відкрий Evening.' } },
    { tone: 'red', label: '② risky', text: { en: 'Time “Evening” → open Morning → RISK_WARNING.', uk: 'Час «Evening» → відкрий Morning → RISK_WARNING.' } },
    { tone: 'yellow', label: '③ uncertain', text: { en: 'Open the correct compartment twice in a row.', uk: 'Відкрий правильний відсік двічі поспіль.' } },
    { tone: 'blue', label: '④ missed', text: { en: '“It’s intake time” → “Ignore” → MISSED_DOSE.', uk: '«It’s intake time» → «Ignore» → MISSED_DOSE.' } },
    { tone: 'purple', label: '⑤ offline', text: { en: 'Turn on “Offline” → open a compartment → rule flow.', uk: 'Увімкни «Offline» → відкрий відсік → потік правил.' } },
  ],
};

/** The four times of day: the compartments, in reading order, and the minute of the day each is due. */
export const SLOTS = [
  { slot: 'MORNING', time: '08:00', minute: 480 },
  { slot: 'NOON', time: '13:00', minute: 780 },
  { slot: 'EVENING', time: '19:00', minute: 1140 },
  { slot: 'NIGHT', time: '22:00', minute: 1320 },
];

/** What the device's window says in each state: the line, the line under it, the word in its ring. */
export const SCREENS = {
  IDLE: { main: 'Ready', sub: 'Waiting for the next intake time', icon: 'IDLE' },
  REMINDER_PENDING: { main: 'Intake time', sub: 'Open the highlighted compartment', icon: 'BELL' },
  GUIDED_OPEN: { main: 'Go ahead, open', sub: 'Reach for the lit lid', icon: 'OPEN' },
  RISK_EVALUATION: { main: 'Checking…', sub: 'Evaluating the interaction sequence', icon: 'AI' },
  OPEN_CORRECT: { main: 'Taken', sub: 'Correct compartment — dose counted', icon: 'OK' },
  OPEN_WRONG_COMPARTMENT: { main: 'Wrong compartment', sub: 'A different intake was opened', icon: 'NO' },
  RISK_WARNING: { main: 'Attention', sub: 'This is not the current intake — please check', icon: '!' },
  CONFIRMATION_REQUIRED: { main: 'Please confirm', sub: 'Are you sure you are taking this dose now?', icon: '?' },
  MISSED_DOSE: { main: 'Missed', sub: 'Dose missed — daughter notified', icon: 'MISS' },
  SAFE_MODE: { main: 'Safe mode', sub: 'Running without AI — reminding on schedule', icon: 'SAFE' },
  MANUAL_OVERRIDE: { main: 'Manual', sub: 'Control is with the person', icon: 'HAND' },
  SYNC_LOG: { main: 'Recorded', sub: 'Event saved to the log', icon: 'LOG' },
};

/** The demo's other texts, in English on both pages. */
export const TEXTS = {
  device: 'DRUG DOZY',
  expected: '· expected',
  safe: { name: 'SAFE_MODE · offline.', text: 'The AI layer is unavailable — only the base rule reminder runs. Risk rating is off, control stays with the person.' },
  confidence: 'confidence ·',
  reason: 'reason:',
  due: 'active intake',
  other: 'other time',
  yes: 'Yes, taking it',
  cancel: 'Cancel',
  manual: 'Taken manually (manual override)',
  controls: 'CONTROLS',
  remind: 'It’s intake time',
  ignore: 'Ignore reminder',
  online: 'AI: online ✓',
  offline: 'AI: offline ✕',
  reset: 'Reset',
  active: 'Active time:',
  sees: 'WHAT THE AI SEES (INPUT)',
  inputs: ['expected', 'opened', 'Δ min', 'opens/10m', 'missed', 'result'],
  event: 'last event → log',
  live: 'live',
  caregiver: 'CAREGIVER (OLIA)',
  quiet: 'Quiet — all on schedule',
  sent: 'Notification sent',
  recent: 'RECENT EVENTS',
  noTime: '--:--',
  noEvents: 'no events yet',
};
