// The E-commerce UX Audit case page works as the legacy page did. The filter fades every finding without the chosen
// tag and counts the rest; a bar of section 02 leads to its section below the header and the filter and lights its
// label up for a moment (at once with reduced motion). The journey of 05, the card of 06 and the screens of 13 switch
// views by their buttons, which say which is pressed. Without a script the buttons hide and each block shows its first
// view; the page reads top to bottom.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { clickOn, startBrowser } from '../lib/browser.mjs';
import { still, until } from '../lib/wait.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 90000 };

/** Opens a page at 1280 px (or the width given) and runs the checks on it. */
async function withPage(path, settings, run) {
  const page = await browser.open(path, { width: 1280, ...settings });
  try {
    await run(page);
    assert.deepEqual(page.errors, []);
  } finally {
    page.disconnect();
  }
}

const FILTER = `(() => {
  const main = document.querySelector('main');
  const faded = [...main.querySelectorAll('[data-sev]')].filter((el) => getComputedStyle(el).filter !== 'none');
  return {
    show: main.getAttribute('data-show'),
    pressed: [...document.querySelectorAll('[data-js="ca-filter"] [aria-pressed="true"]')].map((button) => button.getAttribute('data-level')),
    count: document.querySelector('[data-js="ca-count"]').textContent,
    tagged: main.querySelectorAll('[data-sev]').length,
    faded: faded.length,
    fadedLevels: [...new Set(faded.map((el) => el.getAttribute('data-sev')))].sort(),
  };
})()`;

const COUNTS = { crit: 0, imp: 0, minor: 0, good: 0 };

for (const [path, words, of] of [['/coffee-audit.html', 'tagged findings', 'of'], ['/uk/coffee-audit.html', 'позначених знахідок', 'із']]) {
  test(`${path}: the filter fades the other findings and counts the chosen ones`, options, () => withPage(path, {}, async (page) => {
    assert.deepEqual(await page.evaluate(FILTER), { show: null, pressed: ['all'], count: `73 ${words}`, tagged: 73, faded: 0, fadedLevels: [] });
    const counts = { ...COUNTS };
    for (const level of Object.keys(counts)) {
      counts[level] = await page.evaluate(`document.querySelectorAll('main [data-sev="${level}"]').length`);
      await clickOn(page, `[data-js="ca-filter"] [data-level="${level}"]`);
      await until(page, still('main [data-sev]'));
      const now = await page.evaluate(FILTER);
      assert.deepEqual([now.show, now.pressed, now.count, now.faded], [level, [level], `${counts[level]} ${of} 73`, 73 - counts[level]], level);
      assert.ok(!now.fadedLevels.includes(level), level);
    }
    assert.equal(Object.values(counts).reduce((sum, n) => sum + n, 0), 73);
    await clickOn(page, '[data-js="ca-filter"] [data-level="all"]');
    await until(page, still('main [data-sev]'));
    assert.deepEqual(await page.evaluate(FILTER), { show: null, pressed: ['all'], count: `73 ${words}`, tagged: 73, faded: 0, fadedLevels: [] });
  }));
}

const LANDED = `(() => {
  const section = document.getElementById('ca-s09');
  const below = document.querySelector('.site-header').offsetHeight + document.querySelector('[data-js="ca-filter"]').offsetHeight;
  return { top: Math.round(section.getBoundingClientRect().top - below), focused: document.activeElement === section, lit: section.querySelector('.case-kicker').hasAttribute('data-lit') };
})()`;

test('a bar of 02 leads to its section below the header and the filter, and lights its label up for a moment', options, () => withPage('/coffee-audit.html', {}, async (page) => {
  await clickOn(page, '[data-js="ca-goto"][href="#ca-s09"]');
  await until(page, `Math.abs(document.getElementById('ca-s09').getBoundingClientRect().top - document.querySelector('.site-header').offsetHeight - document.querySelector('[data-js="ca-filter"]').offsetHeight - 8) < 2`);
  const landed = await page.evaluate(LANDED);
  assert.deepEqual([landed.focused, Math.abs(landed.top - 8) < 2], [true, true]);
  await until(page, `!document.querySelector('#ca-s09 .case-kicker').hasAttribute('data-lit')`, 5000);
}));

test('with reduced motion a bar of 02 jumps to its section at once', options, () => withPage('/coffee-audit.html', { reducedMotion: true }, async (page) => {
  await clickOn(page, '[data-js="ca-goto"][href="#ca-s09"]');
  const landed = await page.evaluate(LANDED);
  assert.deepEqual([landed.focused, landed.lit, Math.abs(landed.top - 8) < 2], [true, true, true]);
}));

/** One block of views: its view, the pressed buttons and the parts that show (the journey's dots all show; the
    chosen one is marked). */
const VIEWS = (selector) => `(() => {
  const block = document.querySelector(${JSON.stringify(selector)});
  return {
    view: block.getAttribute('data-view'),
    pressed: [...block.querySelectorAll('[data-view-of][aria-pressed="true"]')].map((button) => button.getAttribute('data-view-of')),
    shown: [...new Set([...block.querySelectorAll('[data-in]:not(.ca-chart i)')].filter((el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden' && getComputedStyle(el).opacity !== '0').map((el) => el.getAttribute('data-in')))],
  };
})()`;

const JOURNEY = '#ca-s05 [data-js="ca-views"]';

test('the journey of 05: each stage button shows its stage and its dot', options, () => withPage('/coffee-audit.html', {}, async (page) => {
  assert.deepEqual(await page.evaluate(VIEWS(JOURNEY)), { view: '3', pressed: ['3'], shown: ['3'] });
  const stages = await page.evaluate(`document.querySelectorAll('${JOURNEY} [data-view-of]').length`);
  assert.equal(stages, 7);
  for (let stage = 0; stage < stages; stage += 1) {
    await clickOn(page, `${JOURNEY} [data-view-of="${stage}"]`);
    const now = await page.evaluate(VIEWS(JOURNEY));
    assert.deepEqual(now, { view: String(stage), pressed: [String(stage)], shown: [String(stage)] }, `stage ${stage}`);
    assert.deepEqual(await page.evaluate(`[...document.querySelectorAll('${JOURNEY} .ca-chart i[data-on]')].map((dot) => dot.getAttribute('data-in'))`), [String(stage)]);
  }
}));

const CARD = '#ca-s06 [data-js="ca-views"]';

test('the card of 06 switches between the card now and the fixed card', options, () => withPage('/coffee-audit.html', {}, async (page) => {
  assert.deepEqual(await page.evaluate(VIEWS(CARD)), { view: 'now', pressed: ['now'], shown: ['now'] });
  await clickOn(page, `${CARD} [data-view-of="fix"]`);
  assert.deepEqual(await page.evaluate(VIEWS(CARD)), { view: 'fix', pressed: ['fix'], shown: ['fix'] });
  await clickOn(page, `${CARD} [data-view-of="now"]`);
  assert.deepEqual(await page.evaluate(VIEWS(CARD)), { view: 'now', pressed: ['now'], shown: ['now'] });
}));

const SCREENS = `(() => {
  const box = document.querySelector('#ca-s13 [data-js="ca-views"]');
  const shown = (selector) => [...box.querySelectorAll(selector)].filter((el) => el.getClientRects().length > 0);
  return {
    view: box.getAttribute('data-view'),
    pressed: [...box.querySelectorAll('[aria-pressed="true"]')].map((button) => button.getAttribute('data-view-of')),
    shots: shown('.ca-screens img').length,
    schemes: [...new Set(shown('.ca-screens i').map((el) => getComputedStyle(el).backgroundPositionY))].length,
    first: shown('.ca-screens i').map((el) => getComputedStyle(el).backgroundPositionY)[0] || null,
  };
})()`;

test('the screens of 13 switch between the screenshots, the schematics and the fixes', options, () => withPage('/coffee-audit.html', {}, async (page) => {
  assert.deepEqual(await page.evaluate(SCREENS), { view: 'real', pressed: ['real'], shots: 10, schemes: 0, first: null });
  await clickOn(page, '#ca-s13 [data-view-of="schema"]');
  const schema = await page.evaluate(SCREENS);
  assert.deepEqual([schema.view, schema.pressed, schema.shots, schema.schemes], ['schema', ['schema'], 0, 10]);
  await clickOn(page, '#ca-s13 [data-view-of="fix"]');
  const fix = await page.evaluate(SCREENS);
  assert.deepEqual([fix.view, fix.pressed, fix.shots, fix.schemes], ['fix', ['fix'], 0, 10]);
  assert.notEqual(fix.first, schema.first);
}));

test('without a script the buttons hide, each block shows its first view, and the page reads top to bottom', options, () => withPage('/coffee-audit.html', { scripts: false }, async (page) => {
  const buttons = await page.evaluate(`[...document.querySelectorAll('[data-js="ca-filter"], [data-view-of]')].filter((el) => el.getClientRects().length > 0).length`);
  assert.equal(buttons, 0);
  assert.deepEqual((await page.evaluate(VIEWS(JOURNEY))).shown, ['3']);
  assert.deepEqual((await page.evaluate(VIEWS(CARD))).shown, ['now']);
  assert.equal((await page.evaluate(SCREENS)).shots, 10);
  const tops = await page.evaluate(`[...document.querySelectorAll('main .case-section')].map((section) => section.getBoundingClientRect().top)`);
  assert.equal(tops.length, 18);
  assert.deepEqual(tops, [...tops].sort((a, b) => a - b));
}));

test('the Ukrainian page names the filter and its count in Ukrainian', options, () => withPage('/uk/coffee-audit.html', {}, async (page) => {
  const names = await page.evaluate(`(() => { const bar = document.querySelector('[data-js="ca-filter"]'); return [document.getElementById(bar.getAttribute('aria-labelledby')).textContent, bar.querySelector('[data-js="ca-count"]').textContent]; })()`);
  assert.deepEqual(names, ['ФІЛЬТР ЗНАХІДОК', '73 позначених знахідок']);
}));
