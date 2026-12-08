// The Drug Dozy demo's state machine (src/scripts/case/drug-dozy-machine.js) runs as the legacy page's demo did: the
// five scenarios of its hints, the verdicts and their confidence, the event it records, the log, safe mode, the manual
// override and reset. Its delays run on a fake clock, so nothing waits.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Machine, assess, describe, initialState, lookOf } from '../../src/scripts/case/drug-dozy-machine.js';

/** A machine on a fake clock: wait(ms) moves the clock on and runs every delay that falls due, in order. */
function machine() {
  let now = 1_000_000;
  let next = 0;
  const due = new Map();
  const states = [];
  const m = new Machine({
    now: () => now,
    clock: () => '19:00',
    later: (run, ms) => { next += 1; due.set(next, { at: now + ms, run }); return next; },
    cancel: (id) => due.delete(id),
    onChange: (state) => states.push(state.st),
  });
  const wait = (ms) => {
    const end = now + ms;
    for (;;) {
      const [id, timer] = [...due].filter(([, entry]) => entry.at <= end).sort((a, b) => a[1].at - b[1].at)[0] ?? [];
      if (!timer) break;
      due.delete(id);
      now = timer.at;
      timer.run();
    }
    now = end;
  };
  return { m, wait, states };
}

test('the first state: idle, evening due, the empty event the legacy page showed', () => {
  const state = initialState();
  assert.equal(state.st, 'IDLE');
  assert.equal(JSON.stringify(state.event), '{"schema_version":"v1","event":"IDLE","expected_slot":"EVENING","opened_slot":null,"time_delta_min":0,"open_count_last_10_min":0,"ai_result":"—","confidence":null,"reason":"—","action":"WAIT","fallback":false}');
  assert.deepEqual(describe(state).inputs, ['EVENING', '—', '0', '0', 'false']);
  assert.equal(describe(state).result, 'analyzing');
  assert.equal(lookOf(state, 'EVENING'), 'due');
  assert.equal(lookOf(state, 'MORNING'), 'rest');
});

test('① normal: the reminder, the right compartment, checking, taken, recorded, ready again', () => {
  const { m, wait, states } = machine();
  m.remind();
  assert.equal(lookOf(m.state, 'EVENING'), 'call');
  m.open('EVENING');
  assert.equal(m.state.st, 'RISK_EVALUATION');
  assert.equal(m.state.event.ai_result, 'analyzing');
  wait(1500);
  assert.deepEqual([m.state.st, m.state.aiResult, m.state.confidence, m.state.reason], ['OPEN_CORRECT', 'normal', 0.9, 'expected_slot_in_window']);
  assert.equal(describe(m.state).showConfidence, true);
  assert.equal(describe(m.state).percent, 90);
  assert.equal(lookOf(m.state, 'EVENING'), 'ok');
  wait(1300 + 1200);
  assert.deepEqual(states, ['REMINDER_PENDING', 'RISK_EVALUATION', 'OPEN_CORRECT', 'SYNC_LOG', 'IDLE']);
  assert.deepEqual(m.state.log.map((line) => line.text), ['SYNC_LOG · event recorded', 'OPEN_CORRECT · EVENING', 'Reminder: EVENING']);
  assert.deepEqual([m.state.openCount, m.state.confidence], [0, null]);
});

test('② risky: a morning compartment at 19:00 warns, then asks; cancel goes back to the reminder', () => {
  const { m, wait } = machine();
  m.open('MORNING');
  wait(1500);
  assert.deepEqual([m.state.st, m.state.aiResult, m.state.confidence, m.state.reason], ['RISK_WARNING', 'risky', 0.93, 'wrong_slot']);
  assert.equal(m.state.event.time_delta_min, -660);
  assert.equal(lookOf(m.state, 'MORNING'), 'bad');
  wait(1600);
  assert.equal(m.state.st, 'CONFIRMATION_REQUIRED');
  m.no();
  assert.deepEqual([m.state.st, m.state.event.event, m.state.event.opened_slot, m.state.log[0].text], ['REMINDER_PENDING', 'CONFIRM_CANCELLED', 'MORNING', 'Cancelled — dose not counted']);
});

test('③ uncertain: the right compartment twice asks; yes counts it as a manual confirmation', () => {
  const { m, wait } = machine();
  m.open('EVENING');
  wait(1500 + 1300 + 1200);
  m.open('EVENING');
  wait(1500);
  assert.deepEqual([m.state.st, m.state.aiResult, m.state.confidence, m.state.reason], ['CONFIRMATION_REQUIRED', 'uncertain', 0.55, 'repeat_open_short_interval']);
  assert.equal(lookOf(m.state, 'EVENING'), 'ask');
  m.yes();
  assert.equal(m.state.st, 'MANUAL_OVERRIDE');
  wait(900);
  assert.deepEqual([m.state.st, m.state.event.action, m.state.event.manual_confirmed], ['OPEN_CORRECT', 'MANUAL_OVERRIDE', true]);
  wait(1200 + 1200);
  assert.equal(m.state.st, 'IDLE');
});

test('④ missed: ignoring the reminder misses the dose, tells the daughter, then rests', () => {
  const { m, wait } = machine();
  m.ignore();
  assert.equal(m.state.st, 'REMINDER_PENDING');
  wait(260);
  assert.deepEqual([m.state.st, m.state.caregiverAlerted, m.state.previousMissed, m.state.event.event], ['MISSED_DOSE', true, true, 'REMINDER_IGNORED']);
  assert.equal(m.state.log[0].text, 'Dose missed → daughter notified');
  wait(3400);
  assert.equal(m.state.st, 'IDLE');
  m.open('EVENING');
  wait(1500);
  assert.deepEqual([m.state.aiResult, m.state.reason], ['uncertain', 'after_recent_missed_dose']);
});

test('⑤ offline: safe mode, then the rules alone; a wrong compartment asks the person', () => {
  const { m, wait } = machine();
  m.toggle();
  assert.deepEqual([m.state.st, m.state.offline, m.state.log[0].text], ['SAFE_MODE', true, 'AI offline → SAFE_MODE']);
  assert.equal(lookOf(m.state, 'EVENING'), 'call');
  wait(2600);
  assert.equal(m.state.st, 'IDLE');
  m.open('NOON');
  assert.deepEqual([m.state.st, m.state.event.ai_result, m.state.event.fallback, m.state.aiResult], ['CONFIRMATION_REQUIRED', 'skipped_offline', true, 'offline']);
  assert.equal(describe(m.state).showConfidence, false);
  m.reset();
  m.toggle();
  wait(2600);
  m.open('EVENING');
  assert.deepEqual([m.state.st, m.state.log[0].text], ['OPEN_CORRECT', 'Offline: correct compartment counted']);
});

test('the manual override works in any state; reset forgets everything but the time of day', () => {
  const { m, wait } = machine();
  m.choose('NIGHT');
  m.open('MORNING');
  m.manual();
  assert.deepEqual([m.state.st, m.state.lastOpened, m.state.event.reason, m.state.event.manual_confirmed], ['MANUAL_OVERRIDE', 'NIGHT', 'manual_override', true]);
  wait(1100);
  assert.equal(m.state.st, 'SYNC_LOG');
  m.reset();
  assert.deepEqual(m.state, initialState('NIGHT'));
  wait(5000);
  assert.equal(m.state.st, 'IDLE');
});

test('a time of day is chosen only while idle or reminding; a busy device ignores a compartment', () => {
  const { m } = machine();
  m.open('EVENING');
  m.choose('MORNING');
  m.open('NOON');
  assert.deepEqual([m.state.expected, m.state.openCount, m.state.st], ['EVENING', 1, 'RISK_EVALUATION']);
});

test('the further a wrong compartment\'s time, the surer the warning; a second opening says so', () => {
  const state = initialState('EVENING');
  assert.equal(assess(state, 'NIGHT', 1, 0).conf, 0.82);
  const far = assess(state, 'MORNING', 2, 0);
  assert.deepEqual([far.conf, far.reason, far.delta], [0.93, 'wrong_slot_and_unusual_sequence', -660]);
});
