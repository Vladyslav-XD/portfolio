// The Bookworm Community case page works as the legacy page did, within the site's rules. Every text passes K5 from
// top to bottom in both themes (the legacy page had greys, greens and a blue "04" below the line, and its journey map
// lost its ink rows once); the blue "04" is cream on a blue mark. A persona card fills its bar and pulses its avatar
// once when it comes into view (the legacy avatars pulsed without end); with reduced motion nothing moves, the bars
// are full and the bands show (the legacy page left them hidden). The journey map is a named Tab stop that the arrow
// keys scroll, and outlines the stage under the mouse; its hint shows only while it scrolls. The homepage in the hero
// leans towards the mouse, not with reduced motion; the address in its browser bar stays inside the bar on a 360 px
// phone. A flow under the mouse comes forward and the others fade.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { centreOf, contrast, noSmallText, problems, startBrowser } from '../lib/browser.mjs';
import { until } from '../lib/wait.mjs';

let chrome;
before(async () => { chrome = await startBrowser(); });
after(async () => { await chrome?.close(); });

const slow = { timeout: 120000 };
const PATH = '/bookworm-community.html';

/** Opens the page (1280 px unless the settings say otherwise), runs the checks and makes sure nothing went wrong. */
async function inPage(run, settings = {}, path = PATH) {
  const page = await chrome.open(path, { width: 1280, ...settings });
  try {
    await run(page);
  } finally {
    page.disconnect();
  }
  assert.deepEqual(page.errors, []);
}

/** The page's contrast and small-text problems, a screen at a time from the top to the bottom. */
async function textProblems(page) {
  const found = new Set();
  const { height, screen } = JSON.parse(await page.evaluate('JSON.stringify({ height: document.documentElement.scrollHeight, screen: innerHeight })'));
  for (let y = 0; y < height; y += screen - 40) {
    await page.evaluate(`new Promise((done) => { scrollTo(0, ${y}); requestAnimationFrame(() => requestAnimationFrame(done)); })`);
    for (const check of [contrast, noSmallText]) for (const line of await problems(page, check)) found.add(line);
  }
  return [...found];
}

for (const theme of ['light', 'dark']) {
  for (const width of [1280, 390]) {
    test(`every text passes K5 from top to bottom: ${theme}, ${width} px`, slow, () => inPage(async (page) => {
      assert.deepEqual(await textProblems(page), []);
    }, { theme, width, reducedMotion: true }));
  }
}

const MARKS = `(() => {
  const look = (selector) => { const style = getComputedStyle(document.querySelector(selector)); return [style.color, style.backgroundColor]; };
  return { four: look('.bw-pillar__number--blue'), one: look('.bw-pillar__number--yellow'), first: look('.bw-hypothesis__number--red'), map: look('.bw-map__stage') };
})()`;

test('the blue "04" is cream on a blue mark in both themes; the yellow "01" is a mark in the dark theme', slow, async () => {
  const cream = 'rgb(244, 241, 232)';
  const black = 'rgb(20, 17, 11)';
  const expected = {
    light: { four: [cream, 'rgb(30, 63, 207)'], one: ['rgb(242, 194, 0)', 'rgba(0, 0, 0, 0)'], first: [cream, 'rgb(214, 35, 26)'], map: [cream, black] },
    dark: { four: [cream, 'rgb(30, 63, 207)'], one: [black, 'rgb(242, 194, 0)'], first: [cream, 'rgb(214, 35, 26)'], map: ['rgb(12, 11, 7)', cream] },
  };
  for (const theme of ['light', 'dark']) {
    await inPage(async (page) => assert.deepEqual(await page.evaluate(MARKS), expected[theme], theme), { theme });
  }
});

/** The persona cards: how full each bar is (of its track) and the avatars' animations. */
const PERSONAS = `(() => [...document.querySelectorAll('[data-js="bw-persona"]')].map((card) => {
  const fill = card.querySelector('.bw-meter__fill').getBoundingClientRect().width / card.querySelector('.bw-meter__track').getBoundingClientRect().width;
  const motions = card.querySelector('.bw-persona__avatar').getAnimations().map((motion) => ({ name: motion.animationName, iterations: motion.effect.getComputedTiming().iterations, end: motion.effect.getComputedTiming().endTime }));
  return { fill: Math.round(fill * 100), motions };
}))()`;

test('a persona card fills its bar and pulses its avatar once, in under 5 s, when it comes into view', slow, () => inPage(async (page) => {
  assert.deepEqual((await page.evaluate(PERSONAS)).map((card) => card.fill), [0, 0]);
  await page.evaluate(`document.querySelector('.bw-personas__grid').scrollIntoView({ block: 'center', behavior: 'instant' })`);
  await until(page, `${PERSONAS}.every((card) => card.motions.length === 1)`);
  for (const card of await page.evaluate(PERSONAS)) {
    const [pulse] = card.motions;
    assert.equal(pulse.name, 'bw-pulse');
    assert.equal(pulse.iterations, 1);
    assert.ok(pulse.end <= 5000, `the pulse ends at ${pulse.end} ms`);
  }
  await until(page, `${PERSONAS}.every((card) => card.motions.length === 0) && ${PERSONAS}.map((card) => card.fill).join() === '80,88'`, 8000);
}));

test('with reduced motion the bars are full, the avatars stand still and the bands show whole', slow, () => inPage(async (page) => {
  await page.evaluate(`new Promise((done) => { document.querySelector('.bw-personas__grid').scrollIntoView({ block: 'center', behavior: 'instant' }); setTimeout(done, 300); })`);
  assert.deepEqual(await page.evaluate(PERSONAS), [{ fill: 80, motions: [] }, { fill: 88, motions: [] }]);
  for (const selector of ['.bw-jobs', '.bw-safety', '.case-cta']) {
    const clip = await page.evaluate(`getComputedStyle(document.querySelector('${selector}')).clipPath`);
    assert.match(clip, /^(none|inset\((0(px|%)? ?)+\))$/, `${selector} shows whole`);
  }
}, { reducedMotion: true }));

const MAP = `(() => { const box = document.querySelector('.bw-journey__scroll'); const name = document.getElementById(box.getAttribute('aria-labelledby')); return { role: box.getAttribute('role'), name: name && name.textContent, tab: box.tabIndex, left: Math.round(box.scrollLeft), hint: !document.querySelector('[data-js="bw-map-hint"]').hidden }; })()`;

for (const [path, name] of [[PATH, 'The full journey — goal, emotion and fix at every stage.'], [`/uk${PATH}`, 'Повний шлях — ціль, емоція та рішення на кожному етапі.']]) {
  test(`${path}: on a phone the journey map is a named Tab stop that the arrow keys scroll, with its hint`, slow, () => inPage(async (page) => {
    assert.deepEqual(await page.evaluate(MAP), { role: 'region', name, tab: 0, left: 0, hint: true });
    await page.evaluate(`(() => { const box = document.querySelector('.bw-journey__scroll'); box.scrollIntoView({ block: 'center', behavior: 'instant' }); box.focus(); })()`);
    for (let step = 0; step < 4; step += 1) await page.press('ArrowRight');
    await until(page, `${MAP}.left > 0`);
  }, { width: 390 }, path));
}

test('on a wide screen the journey map fits, its hint is gone, and the stage under the mouse is outlined down the map', slow, () => inPage(async (page) => {
  assert.equal((await page.evaluate(MAP)).hint, false);
  const [x, y] = await centreOf(page, '.bw-map td[data-stage="3"]');
  await page.mouseMove(x, y);
  const outlined = `[...document.querySelectorAll('.bw-map [data-stage]')].filter((cell) => getComputedStyle(cell).boxShadow !== 'none').map((cell) => cell.getAttribute('data-stage'))`;
  await until(page, `${outlined}.length > 0`);
  assert.deepEqual(await page.evaluate(outlined), ['3', '3', '3', '3', '3', '3', '3', '3']);
  const [left, top] = await centreOf(page, '.bw-map th[data-stage="0"]');
  await page.mouseMove(left, top);
  await until(page, `${outlined}.length === 0`);
}, { width: 1440 }));

const ADDRESS = `(() => { const bar = document.querySelector('.bw-hero__bar').getBoundingClientRect(); const url = document.querySelector('.bw-hero__url').getBoundingClientRect(); return Math.round(bar.right - parseFloat(getComputedStyle(document.querySelector('.bw-hero__bar')).paddingRight) - url.right); })()`;

for (const width of [360, 1280]) {
  test(`the address in the hero's browser bar stays inside the bar at ${width} px`, slow, () => inPage(async (page) => {
    assert.ok(await page.evaluate(ADDRESS) >= 0);
  }, { width }));
}

const TILT = `getComputedStyle(document.querySelector('[data-js="bw-tilt"]')).transform`;

test('the homepage in the hero leans towards the mouse, and not with reduced motion', slow, async () => {
  for (const reducedMotion of [false, true]) {
    await inPage(async (page) => {
      const [x, y] = await centreOf(page, '[data-js="bw-tilt-zone"]');
      await page.mouseMove(x + 150, y + 150);
      await page.mouseMove(x + 160, y + 170);
      if (!reducedMotion) await until(page, `${TILT} !== 'none'`);
      else {
        await page.evaluate('new Promise((done) => setTimeout(done, 400))');
        assert.equal(await page.evaluate(TILT), 'none');
      }
    }, { reducedMotion });
  }
});

test('the flow under the mouse comes forward in its colour and the others fade', slow, () => inPage(async (page) => {
  const [x, y] = await centreOf(page, '.bw-lane--blue .bw-lane__head');
  await page.mouseMove(x, y);
  const looks = `[...document.querySelectorAll('.bw-lane')].map((lane) => [getComputedStyle(lane).opacity, getComputedStyle(lane).borderTopColor])`;
  await until(page, `${looks}.map(([opacity]) => opacity).join() === '0.4,1,0.4'`);
  assert.equal((await page.evaluate(looks))[1][1], 'rgb(30, 63, 207)');
}));
