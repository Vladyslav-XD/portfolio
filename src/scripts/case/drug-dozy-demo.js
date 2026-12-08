// Drug Dozy case page: the live demo (06), loaded when it nears the screen (drug-dozy.js). The demo's markup is its
// first state; this script enables the compartments, runs the state machine (drug-dozy-machine.js) on every press and
// keeps the page in step with it.

import { Machine, describe, lookOf } from './drug-dozy-machine.js';
import { SCREENS, TEXTS } from '../../data/cases/drug-dozy/demo.mjs';

const pad = (value) => String(value).padStart(2, '0');
const clock = () => {
  const date = new Date();
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
};
const TONES = { amber: 'yellow', red: 'red', green: 'green', purple: 'purple', blue: 'blue', muted: 'muted' };
const RESULTS = { normal: 'green', risky: 'red', uncertain: 'yellow' };

/** A word in a tone: an outer span with the tone's class, the text in an inner one (a yellow mark hugs it). */
function toned(name, tone, text) {
  const outer = document.createElement('span');
  outer.className = `${name} dd-say--${tone}`;
  const inner = document.createElement('span');
  inner.textContent = text;
  outer.append(inner);
  return outer;
}

function logEntry({ time, text, tone }) {
  const item = document.createElement('li');
  item.className = 'dd-log__entry';
  const when = document.createElement('span');
  when.className = 'dd-log__time t-label';
  when.textContent = time;
  item.append(when, toned('dd-log__text', TONES[tone], text));
  return item;
}

/** The parts of the demo the script writes to, by their data-js names. */
function partsOf(root, section) {
  const one = (name) => root.querySelector(`[data-js="${name}"]`);
  return {
    root, section, safe: section.querySelector('[data-js="dd-safe"]'),
    clock: one('dd-clock'), expected: one('dd-expected'), ring: one('dd-ring'), icon: one('dd-icon'), main: one('dd-main'), sub: one('dd-sub'),
    conf: one('dd-conf'), confResult: one('dd-conf-result'), confPct: one('dd-conf-pct'), confBar: one('dd-conf-bar'), confReason: one('dd-conf-reason'),
    confirm: one('dd-confirm'), offline: one('dd-offline'), json: one('dd-json'), care: one('dd-care'), careText: one('dd-care-text'), log: one('dd-log'),
    result: one('dd-result'), inputs: [...root.querySelectorAll('[data-js="dd-in"]')],
    lids: [...root.querySelectorAll('.dd-lid')], slots: [...root.querySelectorAll('.dd-slot')],
  };
}

/** The window: the ring's state, the line and the line under it, the confidence while a verdict stands. */
function drawWindow(parts, state, view) {
  const screen = SCREENS[state.st] ?? SCREENS.IDLE;
  if (parts.root.dataset.state !== state.st) {
    parts.root.dataset.state = state.st;
    parts.ring.getAnimations?.().forEach((animation) => { animation.currentTime = 0; });
  }
  parts.root.dataset.result = state.aiResult;
  parts.icon.textContent = screen.icon;
  parts.main.textContent = screen.main;
  parts.sub.textContent = screen.sub;
  parts.conf.hidden = !view.showConfidence;
  parts.confResult.textContent = view.result;
  parts.confPct.textContent = `${view.percent}%`;
  parts.confBar.style.setProperty('--dd-confidence', String(view.percent / 100));
  parts.confReason.textContent = state.reason;
}

/** The compartments, the confirmation and the controls; focus stays on the device when the confirmation goes. */
function drawDevice(parts, state, view) {
  parts.clock.textContent = view.time;
  parts.expected.textContent = state.expected;
  parts.lids.forEach((lid) => {
    const look = lookOf(state, lid.dataset.slot);
    lid.dataset.look = look;
    lid.querySelector('.dd-lid__hint').textContent = lid.dataset.slot === state.expected ? TEXTS.due : TEXTS.other;
  });
  const asking = state.st === 'CONFIRMATION_REQUIRED';
  if (!asking && parts.confirm.contains(document.activeElement)) {
    (parts.lids.find((lid) => lid.dataset.slot === (state.lastOpened || state.expected)) ?? parts.lids[0]).focus();
  }
  parts.confirm.hidden = !asking;
  parts.safe.hidden = !state.offline;
  parts.offline.textContent = state.offline ? TEXTS.offline : TEXTS.online;
  parts.offline.toggleAttribute('data-off', state.offline);
  parts.slots.forEach((slot) => slot.setAttribute('aria-pressed', String(slot.dataset.slot === state.expected)));
}

/** What the AI sees, the last event, the caregiver and the log. */
function drawRecord(parts, state, view) {
  view.inputs.forEach((value, index) => { parts.inputs[index].textContent = value; });
  parts.result.className = `dd-say--${RESULTS[state.aiResult] ?? 'muted'}`;
  parts.result.firstElementChild.textContent = view.result;
  parts.json.textContent = view.json;
  parts.care.dataset.alerted = String(state.caregiverAlerted);
  parts.careText.textContent = state.caregiverAlerted ? TEXTS.sent : TEXTS.quiet;
  const entries = state.log.length ? state.log : [{ time: TEXTS.noTime, text: TEXTS.noEvents, tone: 'muted' }];
  parts.log.replaceChildren(...entries.map(logEntry));
}

function draw(parts, state) {
  const view = describe(state);
  drawWindow(parts, state, view);
  drawDevice(parts, state, view);
  drawRecord(parts, state, view);
}

/** Each button names its action (data-act); a compartment opens itself, a time of day is chosen. */
function press(machine, button) {
  if (button.classList.contains('dd-lid')) machine.open(button.dataset.slot);
  else if (button.dataset.act === 'slot') machine.choose(button.dataset.slot);
  else if (button.dataset.act === 'offline') machine.toggle();
  else machine[button.dataset.act]?.();
}

/** Starts the demo in its markup: enables the compartments, answers every press until the page goes. */
export function start(root, signal) {
  const section = root.closest('section');
  const parts = partsOf(root, section);
  const machine = new Machine({ clock, onChange: (state) => draw(parts, state) });
  parts.lids.forEach((lid) => { lid.disabled = false; });
  root.addEventListener('click', (click) => {
    const button = click.target.closest('button');
    if (button && root.contains(button)) press(machine, button);
  }, { signal });
  signal.addEventListener('abort', () => machine.clearAll());
}
