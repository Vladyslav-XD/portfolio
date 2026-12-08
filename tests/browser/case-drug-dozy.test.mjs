// The Drug Dozy case page works as the legacy page did. Section 06: the live demo's state machine runs from the mouse
// and the keyboard (the five scenarios of its hints: normal, risky, uncertain, missed, offline), its script loads when
// the demo nears the screen, and focus stays on the device when the confirmation goes. Each light moves for 5 s at
// most, and not at all with reduced motion. The device and the event stay dark in the dark theme (K5). Without a
// script the demo's first state reads, its compartments are disabled and its controls are gone.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clickOn } from '../lib/browser.mjs';
import { casePages } from '../lib/case-page.mjs';
import { until, untilEqual } from '../lib/wait.mjs';

const withPage = casePages();

const options = { timeout: 90000 };

const text = (name) => `document.querySelector('[data-js="${name}"]').textContent`;
const state = `document.querySelector('[data-js="dd-demo"]').dataset.state`;
const lid = (slot) => `.dd-lid[data-slot="${slot}"]`;
const act = (name) => `.dd-demo__grid [data-act="${name}"]`;
const latestLog = `document.querySelector('.dd-log__entry .dd-log__text').textContent`;

/** Brings the demo to the screen and waits for its script, which enables the compartments. */
async function ready(page) {
  await page.evaluate(`document.getElementById('demo').scrollIntoView({ block: 'start', behavior: 'instant' })`);
  await until(page, `!document.querySelector('.dd-lid').disabled`);
}

for (const path of ['/drug-dozy.html', '/uk/drug-dozy.html']) {
  test(`${path}: ① normal: the reminder, the lit compartment, checking, taken with 90 %, recorded`, options, () => withPage(path, {}, async (page) => {
    await ready(page);
    assert.equal(await page.evaluate(`document.querySelector('${lid('EVENING')}').dataset.look`), 'due');
    await clickOn(page, act('remind'));
    await untilEqual(page, text('dd-main'), 'Intake time');
    assert.equal(await page.evaluate(`document.querySelector('${lid('EVENING')}').dataset.look`), 'call');
    await clickOn(page, lid('EVENING'));
    await untilEqual(page, text('dd-main'), 'Checking…');
    await untilEqual(page, text('dd-main'), 'Taken');
    assert.equal(await page.evaluate(text('dd-conf-pct')), '90%');
    assert.equal(await page.evaluate(`document.querySelector('[data-js="dd-conf"]').hidden`), false);
    assert.equal(await page.evaluate(`document.querySelector('${lid('EVENING')}').dataset.look`), 'ok');
    await untilEqual(page, state, 'IDLE');
    assert.equal(await page.evaluate(latestLog), 'SYNC_LOG · event recorded');
    assert.match(await page.evaluate(text('dd-json')), /"ai_result": "normal"/);
  }));
}

test('② risky: a morning compartment warns, then asks; Cancel goes back to the reminder', options, () => withPage('/drug-dozy.html', {}, async (page) => {
  await ready(page);
  await clickOn(page, lid('MORNING'));
  await untilEqual(page, text('dd-main'), 'Attention');
  assert.equal(await page.evaluate(`document.querySelector('[data-js="dd-result"]').className`), 'dd-say--red');
  await untilEqual(page, text('dd-main'), 'Please confirm');
  assert.equal(await page.evaluate(`document.querySelector('[data-js="dd-confirm"]').hidden`), false);
  await clickOn(page, act('no'));
  await untilEqual(page, text('dd-main'), 'Intake time');
  assert.equal(await page.evaluate(latestLog), 'Cancelled — dose not counted');
}));

test('③ uncertain from the keyboard: the same compartment twice asks; Yes counts it, and focus stays on the device', options, () => withPage('/drug-dozy.html', {}, async (page) => {
  await ready(page);
  await page.evaluate(`document.querySelector('${lid('EVENING')}').focus()`);
  await page.press('Enter');
  await untilEqual(page, state, 'IDLE', 'the first dose is recorded');
  await page.press('Enter');
  await untilEqual(page, text('dd-main'), 'Please confirm');
  assert.equal(await page.evaluate(`document.querySelector('[data-js="dd-result"]').className`), 'dd-say--yellow');
  await page.evaluate(`document.querySelector('${act('yes')}').focus()`);
  await page.press('Enter');
  await untilEqual(page, text('dd-main'), 'Manual');
  assert.equal(await page.evaluate(`document.activeElement.dataset.slot`), 'EVENING');
  await untilEqual(page, state, 'IDLE');
}));

test('④ missed: ignoring the reminder tells the caregiver', options, () => withPage('/drug-dozy.html', {}, async (page) => {
  await ready(page);
  await clickOn(page, act('ignore'));
  await untilEqual(page, text('dd-main'), 'Missed');
  assert.equal(await page.evaluate(text('dd-care-text')), 'Notification sent');
  assert.equal(await page.evaluate(`document.querySelector('[data-js="dd-care"]').dataset.alerted`), 'true');
}));

test('⑤ offline: safe mode shows its banner, and the rules alone count the right compartment', options, () => withPage('/drug-dozy.html', {}, async (page) => {
  await ready(page);
  await clickOn(page, act('offline'));
  await untilEqual(page, text('dd-main'), 'Safe mode');
  assert.equal(await page.evaluate(`document.querySelector('[data-js="dd-safe"]').hidden`), false);
  assert.equal(await page.evaluate(text('dd-offline')), 'AI: offline ✕');
  await untilEqual(page, state, 'IDLE');
  await clickOn(page, lid('EVENING'));
  await untilEqual(page, latestLog, 'Offline: correct compartment counted');
  await clickOn(page, act('reset'));
  await untilEqual(page, latestLog, 'no events yet');
  assert.equal(await page.evaluate(`document.querySelector('[data-js="dd-safe"]').hidden`), true);
}));

test('a time of day is chosen and says it is pressed; the device shows its time', options, () => withPage('/drug-dozy.html', {}, async (page) => {
  await ready(page);
  await clickOn(page, '.dd-slot[data-slot="MORNING"]');
  await untilEqual(page, text('dd-clock'), '08:00');
  const pressed = await page.evaluate(`[...document.querySelectorAll('.dd-slot')].filter((slot) => slot.getAttribute('aria-pressed') === 'true').map((slot) => slot.dataset.slot)`);
  assert.deepEqual(pressed, ['MORNING']);
  assert.equal(await page.evaluate(`document.querySelector('${lid('MORNING')} .dd-lid__hint').textContent`), 'active intake');
}));

/** Every running animation inside an element, with how long it runs in all (Infinity when it never stops). */
const motions = (selector) => `[...document.querySelectorAll('${selector}')].flatMap((el) => el.getAnimations()).map((animation) => {
  const timing = animation.effect.getComputedTiming();
  return timing.activeDuration;
})`;

test('each light moves for 5 s at most: the device\'s ring, the lit compartment, the frames', options, () => withPage('/drug-dozy.html', {}, async (page) => {
  await page.evaluate(`document.querySelector('[data-js="dd-frames"]').scrollIntoView({ block: 'center', behavior: 'instant' })`);
  await until(page, `document.querySelector('[data-js="dd-frames"]').hasAttribute('data-play')`);
  const frames = await page.evaluate(motions('.dd-frame__ring'));
  assert.equal(frames.length, 3);
  for (const total of frames) assert.ok(total <= 5000, `a frame moves for ${total} ms`);
  await ready(page);
  await clickOn(page, act('remind'));
  await untilEqual(page, state, 'REMINDER_PENDING');
  const lights = await page.evaluate(motions('.dd-led__ring, .dd-lid__dot'));
  assert.equal(lights.length, 2);
  for (const total of lights) assert.ok(total <= 5000, `a light moves for ${total} ms`);
}));

test('with reduced motion no light moves', options, () => withPage('/drug-dozy.html', { reducedMotion: true }, async (page) => {
  await page.evaluate(`document.querySelector('[data-js="dd-frames"]').scrollIntoView({ block: 'center', behavior: 'instant' })`);
  await until(page, `document.querySelector('[data-js="dd-frames"]').hasAttribute('data-play')`);
  assert.deepEqual(await page.evaluate(motions('.dd-frame__ring')), []);
  await ready(page);
  await clickOn(page, act('offline'));
  await untilEqual(page, state, 'SAFE_MODE');
  assert.deepEqual(await page.evaluate(motions('.dd-led__ring, .dd-lid__dot, .dd-safe__dot')), []);
}));

test('in the dark theme the device and the event stay dark, their text light (K5)', options, () => withPage('/uk/drug-dozy.html', { theme: 'dark' }, async (page) => {
  const looks = await page.evaluate(`['.dd-device', '.dd-event', '.dd-code'].map((selector) => getComputedStyle(document.querySelector(selector)).backgroundColor)`);
  assert.deepEqual(looks, ['rgb(20, 17, 11)', 'rgb(20, 17, 11)', 'rgb(20, 17, 11)']);
  assert.equal(await page.evaluate(`getComputedStyle(document.querySelector('.dd-event__json')).color`), 'rgb(222, 220, 214)');
  assert.equal(await page.evaluate(`getComputedStyle(document.querySelector('.dd-board__lid--morning .dd-board__slot')).color`), 'rgb(20, 17, 11)');
}));

test('without a script the demo\'s first state reads, its compartments are disabled and its controls are gone', options, () => withPage('/drug-dozy.html', { scripts: false }, async (page) => {
  assert.equal(await page.evaluate(text('dd-main')), 'Ready');
  assert.equal(await page.evaluate(`[...document.querySelectorAll('.dd-lid')].every((button) => button.disabled)`), true);
  const shown = await page.evaluate(`['.dd-panel.u-js-only', '.dd-manual', '[data-js="dd-confirm"]', '[data-js="dd-safe"]'].map((selector) => document.querySelector(selector).getClientRects().length > 0)`);
  assert.deepEqual(shown, [false, false, false, false]);
  assert.equal(await page.evaluate(`document.querySelector('.dd-sees').getClientRects().length > 0`), true);
}));
