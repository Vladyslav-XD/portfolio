// The CHARON case page works and looks as the legacy page did. The candle of section 06 flickers for 5 s at most, and
// not at all with reduced motion. Violet labels pass 4.5:1: the deep violet on the light theme, the pale violet on
// the dark one and on the night band; text on the violet is black. Labels wrap inside their boxes instead of running
// out of them (a number's label, the chips on a phone). The cursor ring grows over links. Without a script every
// part of the page shows.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { centreOf, settle, startBrowser } from '../lib/browser.mjs';
import { until } from '../lib/wait.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 90000 };

/** Runs `check` on a page opened at 1280 px unless the settings say otherwise. settled: first scroll through it and
    wait for its fonts and pictures. The page logs no error. */
async function onPage(path, check, { settled = false, ...settings } = {}) {
  const page = await browser.open(path, { width: 1280, ...settings });
  try {
    if (settled) await settle(page);
    await check(page);
    assert.deepEqual(page.errors, [], 'console errors');
  } finally {
    page.disconnect();
  }
}

/** The candle's flame: how long its flicker lasts and whether it is still moving. */
const FLAME = `(() => {
  const motions = document.querySelector('.ch-candle__flame').getAnimations();
  return { count: motions.length, ends: motions.map((motion) => motion.effect.getComputedTiming().endTime), running: motions.filter((motion) => motion.playState === 'running').length };
})()`;

test('the candle flickers when the page opens and stops within 5 s', options, () => onPage('/charon.html', async (page) => {
  const flame = await page.evaluate(FLAME);
  assert.equal(flame.count, 1);
  assert.ok(flame.ends[0] <= 5000, `flickers for ${flame.ends[0]} ms`);
  assert.equal(flame.running, 1);
  await until(page, `${FLAME}.running === 0`, 8000);
}));

test('with reduced motion the candle stands still', options, () => onPage('/charon.html', async (page) => {
  assert.equal((await page.evaluate(FLAME)).running, 0);
}, { reducedMotion: true }));

const COLOURS = `(() => {
  const colour = (selector) => getComputedStyle(document.querySelector(selector)).color;
  return {
    kicker: colour('.ch-brief .case-kicker'),
    signal: colour('.ch-signal__label'),
    night: colour('.ch-tone .case-kicker'),
    mood: colour('.ch-mood__tag'),
    violetText: colour('.ch-stage--violet .ch-stage__text'),
    lit: colour('.ch-flow__step--lit'),
    cta: colour('.case-cta__kicker'),
  };
})()`;

test('in both themes violet labels pass 4.5:1, and text on the violet is black', options, async () => {
  const deep = 'rgb(106, 47, 176)';
  const pale = 'rgb(199, 155, 240)';
  const black = 'rgb(0, 0, 0)';
  for (const [theme, accent] of [['light', deep], ['dark', pale]]) {
    await onPage('/charon.html', async (page) => {
      assert.deepEqual(await page.evaluate(COLOURS), { kicker: accent, signal: accent, night: pale, mood: pale, violetText: black, lit: black, cta: black }, theme);
    }, { theme });
  }
});

/** Boxes whose label runs out of them: [text, how far]. */
const OVERFLOWS = `(selector, box) => [...document.querySelectorAll(selector)]
  .map((el) => [el.textContent, Math.round(el.getBoundingClientRect().right - el.closest(box).getBoundingClientRect().right)])
  .filter(([, past]) => past > 0)`;

test('the numbers\' labels of section 07 stay inside their cells on a laptop', options, () => onPage('/charon.html', async (page) => {
  assert.deepEqual(await page.evaluate(`(${OVERFLOWS})('.ch-stat__label', '.ch-stat')`), []);
}, { settled: true }));

test('on a small phone every chip of section 02 stays inside its card', options, () => onPage('/uk/charon.html', async (page) => {
  assert.deepEqual(await page.evaluate(`(${OVERFLOWS})('.ch-chip', '.ch-stage')`), []);
  assert.equal(await page.evaluate(`document.querySelectorAll('.ch-stage')[6].querySelectorAll('.ch-chip').length`), 4, 'Build & QA has its four chips');
}, { width: 360, settled: true }));

test('the cursor ring grows over a link', options, () => onPage('/charon.html', async (page) => {
  const [x, y] = await centreOf(page, '.ch-live__open');
  await page.mouseMove(x - 200, y + 200);
  await page.mouseMove(x, y);
  await until(page, `document.querySelector('[data-js="cursor-ring"]').hasAttribute('data-over')`);
}, { settled: true }));

test('without a script every section, picture and detail of the page shows', options, () => onPage('/charon.html', async (page) => {
  await until(page, `[...document.querySelectorAll('[data-reveal]')].every((el) => getComputedStyle(el).opacity === '1')`);
  const hidden = await page.evaluate(`[...document.querySelectorAll('.case-section, .ch-hero, .case-cta, .case-next, main img')].filter((el) => el.getClientRects().length === 0).length`);
  assert.equal(hidden, 0);
}, { scripts: false }));
