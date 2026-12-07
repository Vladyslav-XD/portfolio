// The ravens of the CHARON story (scripts/story/ravens.js, design fixes E8 and J14): with reduced motion they sit on
// their perches at once and cover no text and no picture on any slide, in both languages, and none are on the last
// slide; with motion the flock flies to the new slide from the edge it comes in from, crosses the last slide and
// leaves; what a raven does by itself (it bobs, it hops) ends within 5 s after it lands (WCAG 2.2.2); a tap turns a
// raven to ash for good and does not turn the slide; a soft navigation leaves nothing behind.
// A raven standing on letters (data-char, the cover's title) stands on its own word: that word is not counted.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startBrowser, tapOn } from '../lib/browser.mjs';
import { QUIET_MS, until, untilEqual } from '../lib/wait.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 120000 };
const STORY = '/stories/charon.html';
const COUNT = 9;
// A flight takes up to 3.6 s after a wait of up to 0.75 s; more on a slow machine.
const FLIGHT_MS = 20000;

// The ravens on screen (their states) and what their bodies, the box (4, 6) to (54, 50) of each, cover on the slide.
const FLOCK = `(() => {
  const slide = document.querySelector('[data-js="story-slide"][data-current]');
  const area = document.querySelector('[data-js="story-area"]').getBoundingClientRect();
  const shown = [...document.querySelectorAll('.ch-ravens [data-js="raven"]')].filter((raven) => !raven.hidden);
  const bodies = shown.map((raven) => { const r = raven.getBoundingClientRect(); return { l: r.left + 4, t: r.top + 6, r: r.left + 54, b: r.top + 50 }; });
  const things = [...slide.querySelectorAll('img')].map((picture) => ({ what: 'a picture', box: picture.getBoundingClientRect() }));
  const walker = document.createTreeWalker(slide, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent.trim() || node.parentElement.closest('[data-char]')) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    for (const box of range.getClientRects()) if (box.width > 0) things.push({ what: node.textContent.trim().slice(0, 40), box });
  }
  const covered = (body) => things.filter(({ box }) => box.left < body.r && box.right > body.l && box.top < body.b && box.bottom > body.t);
  return {
    states: shown.map((raven) => raven.getAttribute('data-state')),
    covers: bodies.flatMap((body, i) => covered(body).map(({ what }) => 'raven ' + (i + 1) + ' covers "' + what + '"')),
    outside: bodies.filter((body) => body.l < area.left - 6 || body.r > area.right + 14 || body.t < area.top || body.b > area.bottom).length,
  };
})()`;
const BOTH_PERCHED = `${FLOCK}.states.join() === 'perched,perched'`;
// From now on, every change of a raven's state: [which raven, state, its left at that moment].
const RECORD = `(() => {
  window.__states = [];
  const ravens = [...document.querySelectorAll('.ch-ravens [data-js="raven"]')];
  new MutationObserver((changes) => {
    for (const { target } of changes) window.__states.push([ravens.indexOf(target), target.getAttribute('data-state'), target.style.left]);
  }).observe(document.querySelector('.ch-ravens'), { subtree: true, attributeFilter: ['data-state'] });
})()`;
// Where each raven started its first flight after it went away to the edge, or null.
const FIRST_FLIGHTS = `[0, 1].map((i) => {
  const mine = window.__states.filter(([raven]) => raven === i);
  const away = mine.findIndex(([, state]) => state === 'away');
  const flight = away < 0 ? undefined : mine.slice(away).find(([, state]) => state === 'flying');
  return flight ? flight[2] : null;
})`;
const where = `location.hash || '#1'`;
// From now on, every change of a raven's state with its time: [which raven, state, ms].
const TIMED = `(() => {
  window.__timed = [];
  const ravens = [...document.querySelectorAll('.ch-ravens [data-js="raven"]')];
  new MutationObserver((changes) => {
    for (const { target } of changes) window.__timed.push([ravens.indexOf(target), target.getAttribute('data-state'), performance.now()]);
  }).observe(document.querySelector('.ch-ravens'), { subtree: true, attributeFilter: ['data-state'] });
})()`;
// Where the ravens stand, and what of them still moves.
const STILL = `({
  spots: [...document.querySelectorAll('.ch-ravens [data-js="raven"]')].map((raven) => raven.style.left + ' ' + raven.style.top),
  moving: document.querySelector('.ch-ravens').getAnimations({ subtree: true }).filter((motion) => motion.playState === 'running').map((motion) => motion.animationName),
})`;
// The hops are tried about every 4.2 s (story/ravens.js): a wait this long would see one.
const HOP_MS = 4500;

async function withPage(pathname, pageOptions, run) {
  const page = await browser.open(pathname, { width: 390, consent: 'denied', inject: 'window.__mark = Math.random()', ...pageOptions });
  try {
    await run(page);
    assert.deepEqual(page.errors, [], 'no errors in the console');
  } finally { page.disconnect(); }
}

async function assertFree(page, label) {
  const flock = await page.evaluate(FLOCK);
  assert.deepEqual(flock.covers, [], `${label}: the ravens cover no text and no picture`);
  assert.equal(flock.outside, 0, `${label}: the ravens stand inside the slide area`);
}

// With reduced motion the ravens land together, in one frame. A slide may have a free perch for one raven only
// (slide 5, as on its board).
const SAT = `(() => { const { states } = ${FLOCK}; return states.length > 0 && states.every((state) => state === 'perched'); })()`;

for (const [pathname, theme] of [[STORY, 'light'], [`/uk${STORY}`, 'dark']]) {
  test(`${pathname}, reduced motion, ${theme}: on slides 1-8 the ravens sit at once and cover no text; none on slide 9; nothing moves`, options, () => withPage(pathname, { reducedMotion: true, theme }, async (page) => {
    for (let n = 1; n <= COUNT; n++) {
      if (n > 1) await tapOn(page, '[data-js="story-next"]');
      await untilEqual(page, where, `#${n}`);
      if (n < COUNT) await until(page, SAT);
      else assert.deepEqual((await page.evaluate(FLOCK)).states, [], 'no raven on the last slide');
      await assertFree(page, `slide ${n}`);
      assert.equal(await page.evaluate(`document.querySelector('.ch-ravens').getAnimations({ subtree: true }).length`), 0, `slide ${n}: nothing of the ravens moves`);
    }
  }));
}

test('a tap turns a raven to ash: it stays gone, the ash scatters, and the slide does not turn', options, () => withPage(`${STORY}#2`, {}, async (page) => {
  await until(page, BOTH_PERCHED, FLIGHT_MS);
  await page.evaluate(RECORD);
  await tapOn(page, '.ch-ravens [data-js="raven"]:not([hidden])');
  await until(page, `window.__states.some(([raven, state]) => raven === 0 && state === 'ash')`);
  assert.ok(await page.evaluate(`[...document.querySelectorAll('.ch-ravens__bit')].every((bit) => bit.getAnimations().length === 1)`), 'the bits of ash fly');
  await until(page, `document.querySelectorAll('.ch-ravens [data-js="raven"]')[0].hidden`);
  await page.sleep(QUIET_MS);
  assert.equal(await page.evaluate(where), '#2', 'the tap did not turn the slide');
  await tapOn(page, '[data-js="story-next"]');
  await untilEqual(page, where, '#3');
  await until(page, `${FLOCK}.states.join() === 'perched'`, FLIGHT_MS);
  assert.ok(await page.evaluate(`document.querySelectorAll('.ch-ravens [data-js="raven"]')[0].hidden`), 'the raven in ash does not come back');
  await assertFree(page, 'slide 3, one raven');
}));

test('with motion the flock flies to the new slide: from the left edge going on, from the right going back', options, () => withPage(`${STORY}#2`, {}, async (page) => {
  await until(page, BOTH_PERCHED, FLIGHT_MS);
  await page.evaluate(RECORD);
  await tapOn(page, '[data-js="story-next"]');
  await untilEqual(page, where, '#3');
  await until(page, `${BOTH_PERCHED} && ${FIRST_FLIGHTS}.every(Boolean)`, FLIGHT_MS);
  assert.deepEqual(await page.evaluate(FIRST_FLIGHTS), ['-90px', '-90px'], 'going on, both fly in from the left edge');
  await assertFree(page, 'slide 3');
  const right = await page.evaluate(`document.querySelector('[data-js="story-area"]').clientWidth + 30`);
  await page.evaluate(RECORD);
  await tapOn(page, '[data-js="story-previous"]');
  await untilEqual(page, where, '#2');
  await until(page, `${BOTH_PERCHED} && ${FIRST_FLIGHTS}.every(Boolean)`, FLIGHT_MS);
  assert.deepEqual(await page.evaluate(FIRST_FLIGHTS), [`${right}px`, `${right}px`], 'going back, both fly in from the right edge');
  await assertFree(page, 'slide 2');
}));

test('with motion, what the ravens do by themselves ends within 5 s after they land: no bob, no hop later', options, () => withPage(`${STORY}#2`, {}, async (page) => {
  await until(page, BOTH_PERCHED, FLIGHT_MS);
  await page.evaluate(TIMED);
  await tapOn(page, '[data-js="story-next"]');
  await untilEqual(page, where, '#3');
  const LANDED = `[0, 1].map((i) => window.__timed.find(([raven, state]) => raven === i && state === 'perched')?.[2])`;
  await until(page, `${LANDED}.every(Boolean)`, FLIGHT_MS);
  const landed = await page.evaluate(LANDED);
  await until(page, `performance.now() > ${Math.max(...landed) + 5000}`, FLIGHT_MS);
  const still = await page.evaluate(STILL);
  assert.deepEqual(still.moving, [], '5 s after landing nothing of the ravens moves');
  await page.sleep(HOP_MS);
  assert.deepEqual(await page.evaluate(STILL), still, 'and no raven hops later');
  const late = await page.evaluate(`window.__timed.filter(([raven, , at]) => at > ${JSON.stringify(landed)}[raven] + 5000)`);
  assert.deepEqual(late, [], 'no raven changes its state more than 5 s after it landed');
}));

test('with motion the flock crosses the last slide and leaves it', options, () => withPage(`${STORY}#8`, {}, async (page) => {
  await until(page, BOTH_PERCHED, FLIGHT_MS);
  await page.evaluate(RECORD);
  await tapOn(page, '[data-js="story-next"]');
  await untilEqual(page, where, `#${COUNT}`);
  await until(page, `${FIRST_FLIGHTS}.every(Boolean) && ${FLOCK}.states.length === 0`, FLIGHT_MS);
  await page.sleep(QUIET_MS);
  assert.deepEqual((await page.evaluate(FLOCK)).states, [], 'no raven on the last slide');
}));

test('"← All work" swaps the story for Selected Work in place, and nothing of the ravens is left', options, () => withPage(STORY, {}, async (page) => {
  await until(page, BOTH_PERCHED, FLIGHT_MS);
  const mark = await page.evaluate('window.__mark');
  await tapOn(page, '.site-header__back');
  await until(page, `location.pathname === '/' && document.querySelector('[data-js="work"]') !== null`);
  assert.equal(await page.evaluate('window.__mark'), mark, 'swapped in place');
  await page.sleep(QUIET_MS);
  assert.equal(await page.evaluate(`document.querySelectorAll('.ch-ravens, [data-js="raven"]').length`), 0, 'the layer of ravens is gone');
}));
