// The Tverdokhlib case page works as the legacy page did. The hero: each of the four buttons puts its background on
// the stage, says it is pressed, and the emblem of that background shows (design fixes E14, E24: the teal-filled
// badge on chalk); with reduced motion the emblems change at once. 01: the record counts up to 48.06 once in view, and
// not with reduced motion. 03: a pointer over a card or the focus on a dot links the part and its card. 05: a swatch
// says COPIED in its place for a moment. 07: a card lifts under the pointer. Without a script the emblem on chalk and
// the record show, and the stage's buttons do not.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { centreOf, clickOn, settle, startBrowser } from '../lib/browser.mjs';
import { QUIET_MS, until, untilEqual } from '../lib/wait.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 90000 };

/** Opens a page at 1280 px; unless `fresh`, first scrolls through it and waits for its fonts and pictures. */
async function withPage(path, { fresh = false, ...settings }, run) {
  const page = await browser.open(path, { width: 1280, ...settings });
  try {
    if (!fresh) await settle(page);
    await run(page);
    assert.deepEqual(page.errors, []);
  } finally {
    page.disconnect();
  }
}

/** The stage: its background, the pressed buttons, the emblems that show, and the buttons' spoken names. */
const STAGE = `(() => {
  const stage = document.querySelector('[data-js="trt-stage"]');
  const buttons = [...document.querySelectorAll('[data-js="trt-backgrounds"] [data-bg]')];
  return {
    bg: stage.getAttribute('data-bg'),
    pressed: buttons.filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => b.getAttribute('data-bg')),
    shown: [...stage.querySelectorAll('.trt-hero__emblem')].filter((img) => getComputedStyle(img).visibility === 'visible' && getComputedStyle(img).opacity === '1').map((img) => img.getAttribute('src').split('/').pop()),
    names: buttons.map((b) => b.getAttribute('aria-label')),
  };
})()`;
const EMBLEM_ON = { chalk: 'emblem-teal.svg', teal: 'emblem-badge.svg', orange: 'emblem-full.svg', ink: 'emblem-badge.svg' };
const NAMES = {
  '/tverdokhlib.html': ['On chalk', 'On teal', 'On orange', 'On ink'],
  '/uk/tverdokhlib.html': ['На крейді', 'На бірюзі', 'На помаранчі', 'На чорному'],
};

for (const path of Object.keys(NAMES)) {
  test(`${path}: each background button puts its background and its emblem on the stage`, options, () => withPage(path, {}, async (page) => {
    assert.deepEqual(await page.evaluate(STAGE), { bg: 'chalk', pressed: ['chalk'], shown: ['emblem-teal.svg'], names: NAMES[path] });
    for (const key of ['teal', 'orange', 'ink', 'chalk']) {
      await clickOn(page, `[data-js="trt-backgrounds"] [data-bg="${key}"]`);
      await until(page, `${STAGE}.shown.length === 1 && ${STAGE}.shown[0] === ${JSON.stringify(EMBLEM_ON[key])}`);
      const now = await page.evaluate(STAGE);
      assert.deepEqual([now.bg, now.pressed], [key, [key]], key);
    }
  }));
}

test('the background buttons work with the keyboard; with reduced motion the emblem changes at once', options, () => withPage('/tverdokhlib.html', { reducedMotion: true }, async (page) => {
  const delay = `getComputedStyle(document.querySelector('.trt-hero__stage[data-bg="orange"] .trt-hero__emblem--full')).transitionDelay`;
  await page.evaluate(`document.querySelector('[data-js="trt-backgrounds"] [data-bg="orange"]').focus()`);
  await page.press('Enter');
  await until(page, `${STAGE}.bg === 'orange'`);
  assert.equal(await page.evaluate(delay), '0s');
  await untilEqual(page, `${STAGE}.shown`, ['emblem-full.svg']);
  await page.press('Tab');
  await page.press(' ');
  await untilEqual(page, `(({ bg, shown }) => ({ bg, shown }))(${STAGE})`, { bg: 'ink', shown: ['emblem-badge.svg'] });
}));

const RECORD = `document.querySelector('[data-js="trt-count"]').textContent`;
const SHOW_RECORD = `document.querySelector('.trt-record').scrollIntoView({ block: 'center', behavior: 'instant' })`;

test('the record counts up to 48.06 once it is in view', options, () => withPage('/tverdokhlib.html', { fresh: true }, async (page) => {
  assert.equal(await page.evaluate(RECORD), '48.06');
  await page.evaluate(SHOW_RECORD);
  await until(page, `${RECORD} !== '48.06'`);
  await untilEqual(page, RECORD, '48.06');
}));

test('with reduced motion the record stays at 48.06', options, () => withPage('/tverdokhlib.html', { reducedMotion: true, fresh: true }, async (page) => {
  await page.evaluate(SHOW_RECORD);
  const seen = await page.evaluate(`new Promise((done) => { const seen = new Set(); const start = performance.now(); const look = () => { seen.add(${RECORD}); if (performance.now() - start < ${QUIET_MS * 2}) requestAnimationFrame(look); else done([...seen]); }; look(); })`);
  assert.deepEqual(seen, ['48.06']);
}));

/** The anatomy: the linked part, the opacity of each card, the shift of each card, the scale of each dot. */
const ANATOMY = `(() => {
  const grid = document.querySelector('[data-js="trt-anatomy"]');
  const cards = [...grid.querySelectorAll('.trt-anatomy__card')];
  return {
    on: grid.getAttribute('data-on'),
    opacity: cards.map((card) => getComputedStyle(card).opacity),
    shift: cards.map((card) => new DOMMatrix(getComputedStyle(card).transform).m41),
    dots: [...grid.querySelectorAll('.trt-anatomy__dot')].map((dot) => getComputedStyle(dot, '::before').transform),
  };
})()`;

test('a pointer over a card, or the focus on a dot, links the part with its card', options, () => withPage('/tverdokhlib.html', {}, async (page) => {
  assert.equal((await page.evaluate(ANATOMY)).on, null);
  const [x, y] = await centreOf(page, '.trt-anatomy__card[data-region="track"]');
  await page.mouseMove(x, y);
  await until(page, `${ANATOMY}.shift[1] === 6 && ${ANATOMY}.opacity[0] === '0.4'`);
  const linked = await page.evaluate(ANATOMY);
  assert.deepEqual([linked.on, linked.opacity, linked.shift], ['track', ['0.4', '1', '0.4', '0.4'], [0, 6, 0, 0]]);
  assert.notEqual(linked.dots[1], 'none');
  await page.mouseMove(10, 10);
  await until(page, `${ANATOMY}.on === null`);
  await page.evaluate(`document.querySelector('.trt-anatomy__dot--since').focus()`);
  await until(page, `${ANATOMY}.shift[3] === 6`);
  const focused = await page.evaluate(ANATOMY);
  assert.deepEqual([focused.on, focused.dots[0], focused.dots[2]], ['since', 'none', 'none']);
  assert.notEqual(focused.dots[3], 'none');
  await page.evaluate(`document.activeElement.blur()`);
  await until(page, `${ANATOMY}.on === null`);
}));

for (const [path, copied] of [['/tverdokhlib.html', 'COPIED ✓'], ['/uk/tverdokhlib.html', 'СКОПІЙОВАНО ✓']]) {
  test(`${path}: a swatch says it copied its hex, then shows the hex again`, options, () => withPage(path, {}, async (page) => {
    const hex = `document.querySelector('[data-hex="#E25737"] [data-js="trt-hex"]').textContent`;
    assert.equal(await page.evaluate(hex), '#E25737');
    await clickOn(page, '[data-hex="#E25737"]');
    await untilEqual(page, hex, copied);
    await untilEqual(page, hex, '#E25737');
  }));
}

test('a card of the mark system lifts under the pointer', options, () => withPage('/tverdokhlib.html', {}, async (page) => {
  const lift = `new DOMMatrix(getComputedStyle(document.querySelector('.trt-marks__item')).transform).m42`;
  assert.equal(await page.evaluate(lift), 0);
  const [x, y] = await centreOf(page, '.trt-marks__item');
  await page.mouseMove(x, y);
  await untilEqual(page, lift, -6);
}));

test('without a script the emblem on chalk and the record show, and the stage has no buttons', options, () => withPage('/tverdokhlib.html', { scripts: false, fresh: true }, async (page) => {
  const state = await page.evaluate(`(() => ({
    stage: ${STAGE}.shown,
    buttons: [...document.querySelectorAll('[data-js="trt-backgrounds"], .trt-hero__hint, .trt-colour .trt-hint')].filter((el) => el.getClientRects().length > 0).length,
    record: ${RECORD},
  }))()`);
  assert.deepEqual(state, { stage: ['emblem-teal.svg'], buttons: 0, record: '48.06' });
}));
