// The Drug Dozy organiser's state machine, as the legacy page's live demo ran it: a reminder, a compartment opened,
// the rules and the AI's verdict (normal, risky, uncertain) with its confidence, a confirmation, a missed dose, safe
// mode without the AI, a manual override, and the log. Its time (the clock, the delays) comes from outside, so the
// unit test can run it without waiting (tests/unit/drug-dozy.test.mjs). describe() turns a state into what the page
// shows.

import { SLOTS } from '../../data/cases/drug-dozy/demo.mjs';

const MINUTE = Object.fromEntries(SLOTS.map(({ slot, minute }) => [slot, minute]));
const BUSY = ['RISK_EVALUATION', 'OPEN_CORRECT', 'SYNC_LOG', 'MANUAL_OVERRIDE'];
const NONE = '—';
const CLEAR = { confidence: null, aiResult: NONE, reason: NONE };

/** The event the device sends: the legacy page's schema v1, its keys in the same order. */
function event(name, fields) {
  return {
    schema_version: 'v1', event: name, expected_slot: fields.expected, opened_slot: fields.opened ?? null,
    time_delta_min: fields.delta ?? 0, open_count_last_10_min: fields.opens ?? 0, ai_result: fields.result ?? NONE,
    confidence: fields.confidence ?? null, reason: fields.reason ?? NONE, action: fields.action, fallback: fields.fallback ?? false,
    ...(fields.manual ? { manual_confirmed: true } : {}),
  };
}

export function initialState(expected = 'EVENING') {
  return {
    st: 'IDLE', expected, offline: false, lastOpened: null, openCount: 0, previousMissed: false, ...CLEAR,
    caregiverAlerted: false, lastTakenSlot: null, lastTakenAt: 0, log: [], event: event('IDLE', { expected, action: 'WAIT' }),
  };
}

/**
 * The verdict on opening a compartment: a wrong one is risky (surer the further its time is from now); the right one
 * again within a minute, a second opening or the dose after a missed one is uncertain; otherwise normal.
 */
export function assess(state, opened, opens, now) {
  const delta = MINUTE[opened] - MINUTE[state.expected];
  const correct = opened === state.expected;
  const recentlyTaken = state.lastTakenSlot === opened && now - state.lastTakenAt < 60000;
  let verdict;
  if (!correct) {
    const reason = opens >= 2 ? 'wrong_slot_and_unusual_sequence' : 'wrong_slot';
    verdict = { result: 'risky', conf: Math.min(0.97, 0.78 + Math.min(1, Math.abs(delta) / 720) * 0.16), reason };
  } else if (recentlyTaken || opens >= 2 || state.previousMissed) {
    const reason = recentlyTaken || opens >= 2 ? 'repeat_open_short_interval' : 'after_recent_missed_dose';
    verdict = { result: 'uncertain', conf: Math.min(0.75, 0.55), reason };
  } else {
    verdict = { result: 'normal', conf: 0.9, reason: 'expected_slot_in_window' };
  }
  return { ...verdict, conf: Math.round(verdict.conf * 100) / 100, delta, opens, correct };
}

export class Machine {
  /** now(): milliseconds; clock(): the time of day for the log; later(run, ms) and cancel(id): the delays. */
  constructor({ now = () => Date.now(), clock, later = (run, ms) => setTimeout(run, ms), cancel = (id) => clearTimeout(id), onChange = () => {} }) {
    Object.assign(this, { now, clock, later, cancel, onChange, timers: [], state: initialState() });
  }

  set(patch) {
    this.state = { ...this.state, ...patch };
    this.onChange(this.state);
  }

  after(ms, run) { this.timers.push(this.later(run, ms)); }

  clearAll() {
    this.timers.forEach((id) => this.cancel(id));
    this.timers = [];
  }

  /** A line for the log (the newest four stay), with its tone: amber, red, green, purple, blue or muted. */
  entry(text, tone) {
    return { log: [{ time: this.clock(), text, tone }, ...this.state.log].slice(0, 4) };
  }

  opening(opened, verdict, action, fallback) {
    return event('COMPARTMENT_OPENED', {
      expected: this.state.expected, opened, delta: verdict.delta, opens: verdict.opens, action, fallback,
      result: fallback ? 'skipped_offline' : verdict.result, confidence: fallback ? null : verdict.conf,
      reason: fallback ? 'ai_unavailable_rule_flow' : verdict.reason,
    });
  }

  choose(slot) {
    if (this.state.st === 'IDLE' || this.state.st === 'REMINDER_PENDING') this.set({ expected: slot });
  }

  remind() {
    this.clearAll();
    this.set({ st: 'REMINDER_PENDING', ...this.entry(`Reminder: ${this.state.expected}`, 'amber') });
  }

  ignore() {
    if (this.state.st !== 'REMINDER_PENDING') {
      this.remind();
      this.after(260, () => this.ignore());
      return;
    }
    this.clearAll();
    const { expected, openCount: opens } = this.state;
    const missed = event('REMINDER_IGNORED', { expected, opens, result: 'missed', reason: 'no_interaction_after_grace', action: 'MISSED_DOSE' });
    this.set({ st: 'MISSED_DOSE', previousMissed: true, caregiverAlerted: true, event: missed, ...this.entry('Dose missed → daughter notified', 'red') });
    this.after(3400, () => this.state.st === 'MISSED_DOSE' && this.set({ st: 'IDLE' }));
  }

  open(opened) {
    if (BUSY.includes(this.state.st)) return;
    const opens = this.state.openCount + 1;
    if (this.state.offline) {
      this.openOffline(opened, opens);
      return;
    }
    const { expected } = this.state;
    const checking = event('COMPARTMENT_OPENED', { expected, opened, delta: MINUTE[opened] - MINUTE[expected], opens, result: 'analyzing', reason: 'evaluating', action: 'RISK_EVALUATION' });
    this.set({ st: 'RISK_EVALUATION', lastOpened: opened, openCount: opens, event: checking });
    this.after(1500, () => this.resolve(opened, opens));
  }

  /** Without the AI: the right compartment counts, a wrong one asks the person. */
  openOffline(opened, opens) {
    const verdict = assess(this.state, opened, opens, this.now());
    const base = { lastOpened: opened, openCount: opens, confidence: null, aiResult: 'offline', reason: 'ai_unavailable_rule_flow' };
    if (verdict.correct) {
      this.set({ ...base, st: 'OPEN_CORRECT', event: this.opening(opened, verdict, 'OPEN_CORRECT', true), ...this.entry('Offline: correct compartment counted', 'green') });
      this.after(1300, () => this.sync(opened));
    } else {
      this.set({ ...base, st: 'CONFIRMATION_REQUIRED', event: this.opening(opened, verdict, 'CONFIRMATION_REQUIRED', true), ...this.entry('Offline: wrong compartment — asking the person', 'amber') });
    }
  }

  resolve(opened, opens) {
    const verdict = assess(this.state, opened, opens, this.now());
    const base = { confidence: verdict.conf, aiResult: verdict.result, reason: verdict.reason };
    if (verdict.result === 'normal') {
      this.set({ ...base, st: 'OPEN_CORRECT', event: this.opening(opened, verdict, 'OPEN_CORRECT', false), ...this.entry(`OPEN_CORRECT · ${opened}`, 'green') });
      this.after(1300, () => this.sync(opened));
    } else if (verdict.result === 'risky') {
      this.set({ ...base, st: 'RISK_WARNING', event: this.opening(opened, verdict, 'RISK_WARNING', false), ...this.entry('RISK_WARNING · wrong compartment', 'red') });
      this.after(1600, () => this.set({ st: 'CONFIRMATION_REQUIRED' }));
    } else {
      this.set({ ...base, st: 'CONFIRMATION_REQUIRED', event: this.opening(opened, verdict, 'CONFIRMATION_REQUIRED', false), ...this.entry('CONFIRMATION_REQUIRED · clarification', 'amber') });
    }
  }

  yes() {
    const opened = this.state.lastOpened || this.state.expected;
    this.set({ st: 'MANUAL_OVERRIDE', ...this.entry('Confirmed manually', 'purple') });
    this.after(900, () => {
      const verdict = assess(this.state, opened, this.state.openCount, this.now());
      this.set({ st: 'OPEN_CORRECT', event: { ...this.opening(opened, verdict, 'MANUAL_OVERRIDE', false), manual_confirmed: true } });
      this.after(1200, () => this.sync(opened));
    });
  }

  no() {
    this.clearAll();
    const { expected, lastOpened: opened, openCount: opens } = this.state;
    const cancelled = event('CONFIRM_CANCELLED', { expected, opened, opens, result: 'cancelled', reason: 'user_cancelled', action: 'REMINDER_PENDING' });
    this.set({ ...this.entry('Cancelled — dose not counted', 'muted'), st: 'REMINDER_PENDING', ...CLEAR, event: cancelled });
  }

  manual() {
    this.clearAll();
    const { expected: slot, openCount: opens, offline } = this.state;
    const marked = event('MANUAL_OVERRIDE', { expected: slot, opened: slot, opens, result: 'human_control', reason: 'manual_override', action: 'MANUAL_OVERRIDE', fallback: offline, manual: true });
    this.set({ st: 'MANUAL_OVERRIDE', lastOpened: slot, event: marked, ...this.entry('Manual override · dose marked', 'purple') });
    this.after(1100, () => this.sync(slot));
  }

  sync(slot) {
    this.set({ st: 'SYNC_LOG', lastTakenSlot: slot, lastTakenAt: this.now(), ...this.entry('SYNC_LOG · event recorded', 'blue') });
    this.after(1200, () => this.set({ st: 'IDLE', openCount: 0, ...CLEAR }));
  }

  toggle() {
    this.clearAll();
    const off = !this.state.offline;
    const line = off ? this.entry('AI offline → SAFE_MODE', 'amber') : this.entry('AI online → ready', 'green');
    this.set({ offline: off, st: off ? 'SAFE_MODE' : 'IDLE', ...CLEAR, ...line });
    if (off) this.after(2600, () => this.state.st === 'SAFE_MODE' && this.set({ st: 'IDLE' }));
  }

  reset() {
    this.clearAll();
    this.set(initialState(this.state.expected));
  }
}

const REMINDING = ['REMINDER_PENDING', 'GUIDED_OPEN', 'SAFE_MODE'];
const SHOWS_CONFIDENCE = ['OPEN_CORRECT', 'RISK_WARNING', 'CONFIRMATION_REQUIRED', 'OPEN_WRONG_COMPARTMENT'];
const OPENED_LOOK = { OPEN_CORRECT: 'ok', RISK_WARNING: 'bad', OPEN_WRONG_COMPARTMENT: 'bad', CONFIRMATION_REQUIRED: 'ask' };

/** A compartment's look: rest, due, call (due while reminding), or ok, bad, ask once opened. */
export function lookOf(state, slot) {
  const opened = slot === state.lastOpened && OPENED_LOOK[state.st];
  if (opened) return opened;
  if (slot !== state.expected) return 'rest';
  return REMINDING.includes(state.st) ? 'call' : 'due';
}

/** What the page shows for a state, beside the window's texts (SCREENS). */
export function describe(state) {
  const { expected, lastOpened, aiResult, confidence } = state;
  const time = SLOTS.find(({ slot }) => slot === expected).time;
  return {
    time,
    showConfidence: confidence !== null && SHOWS_CONFIDENCE.includes(state.st),
    percent: confidence === null ? 0 : Math.round(confidence * 100),
    result: aiResult === NONE ? 'analyzing' : aiResult,
    inputs: [expected, lastOpened || NONE, lastOpened ? String(MINUTE[lastOpened] - MINUTE[expected]) : '0', String(state.openCount), String(state.previousMissed)],
    json: JSON.stringify(state.event, null, 2),
  };
}
