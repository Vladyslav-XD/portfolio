// A phone story (features/story-slides.js, story/gestures.js): Previous and Next, the arrow keys, taps and swipes;
// the slide in the address (#N, replaced, so a reload stays and Back leaves in one step); the language switch keeps
// the slide; home ⇄ story swap in place with the music playing on, and Back returns to the open work row; without
// JavaScript the slides stand one under another; on a laptop the story is a centred column. Each slide on small
// phones: story-slides.test.mjs. Consent and events: story-events.test.mjs.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { MENU_OPEN, centreOf, clickOn, startBrowser, tapOn } from '../lib/browser.mjs';
import { untilEqual, until } from '../lib/wait.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 120000 };
const STORY = '/stories/pace-tape.html';
const COUNT = 13;
// Runs before the page's own scripts: marks the document (a real load loses the mark) and records audio elements.
const PROBE = `(() => {
  window.__mark = Math.random();
  window.__audio = [];
  const RealAudio = window.Audio;
  window.Audio = function (...args) { const element = new RealAudio(...args); window.__audio.push(element); return element; };
})()`;
// Links that leave for another site are held back, so the story stays on screen.
const STAY = `document.addEventListener('click', (event) => {
  const link = event.target instanceof Element ? event.target.closest('a') : null;
  if (link && !link.href.startsWith(location.origin)) event.preventDefault();
});`;

// The slide on screen. A story opened without #N is on slide 1, as if the address said #1.
const where = `(() => ({ counter: document.querySelector('[data-js="story-counter"]').textContent, hash: location.hash || '#1', shown: [...document.querySelectorAll('[data-js="story-slide"]')].findIndex((slide) => slide.getClientRects().length > 0) + 1 }))()`;
const on = (n) => ({ counter: `${n} / ${COUNT}`, hash: `#${n}`, shown: n });
const area = (page) => page.evaluate(`(() => { const r = document.querySelector('[data-js="story-area"]').getBoundingClientRect(); return { left: r.left, top: r.top, width: r.width, height: r.height }; })()`);

async function withPage(pathname, pageOptions, run) {
  const page = await browser.open(pathname, { width: 390, inject: `${PROBE}; ${STAY}`, ...pageOptions });
  try { await run(page); } finally { page.disconnect(); }
}

/** A one-finger move across the page, in steps, as a swipe is. */
async function swipe(page, [x1, y1], [x2, y2]) {
  const touch = (type, x, y) => page.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  await touch('touchStart', x1, y1);
  for (let i = 1; i <= 6; i++) await touch('touchMove', x1 + ((x2 - x1) * i) / 6, y1 + ((y2 - y1) * i) / 6);
  await touch('touchEnd');
  await page.sleep(120);
}

test('Previous and Next turn the slide; the ends are marked; the address holds the slide and is replaced, not added', options, () => withPage(STORY, {}, async (page) => {
  await untilEqual(page, where, on(1));
  const states = `[...document.querySelectorAll('.story__step')].map((step) => step.getAttribute('aria-disabled'))`;
  assert.deepEqual(await page.evaluate(states), ['true', 'false'], 'Previous is marked as unavailable on the first slide');
  const entries = await page.evaluate('history.length');
  await tapOn(page, '[data-js="story-next"]');
  await untilEqual(page, where, on(2));
  await tapOn(page, '[data-js="story-next"]');
  await untilEqual(page, where, on(3));
  await tapOn(page, '[data-js="story-previous"]');
  await untilEqual(page, where, on(2));
  assert.equal(await page.evaluate('history.length'), entries, 'a slide change adds no history entry');
  assert.equal(await page.evaluate('document.querySelectorAll("[data-js=story-segment][data-done]").length'), 2, 'the progress shows two slides');
  await tapOn(page, '[data-js="story-previous"]');
  await tapOn(page, '[data-js="story-previous"]');
  await untilEqual(page, where, on(1), 'Previous on the first slide does nothing');
  await page.evaluate(`location.hash = '#${COUNT}'`);
  await untilEqual(page, where, on(COUNT), 'a slide named in the address is shown');
  assert.deepEqual(await page.evaluate(states), ['false', 'true'], 'Next is marked as unavailable on the last slide');
  await tapOn(page, '[data-js="story-next"]');
  await untilEqual(page, where, on(COUNT), 'Next on the last slide does nothing');
}));

test('a reload stays on the slide; Back leaves the story in one step', options, () => withPage('/art.html', {}, async (page) => {
  await page.goto(`${browser.url}${STORY}`);
  await until(page, `document.querySelector('[data-js="story"]') !== null`);
  for (let i = 0; i < 4; i++) await tapOn(page, '[data-js="story-next"]');
  await untilEqual(page, where, on(5));
  await page.evaluate('window.__mark = 0; location.reload()');
  await until(page, `window.__mark > 0 && document.querySelector('[data-js="story"]') !== null`);
  await untilEqual(page, where, on(5), 'after a reload');
  await page.evaluate('history.back()');
  await until(page, `location.pathname === '/art.html'`);
}));

test('the arrow keys turn the slide and take the focus to it; with Shift they are left to the browser', options, () => withPage(STORY, { width: 1280 }, async (page) => {
  await page.press('ArrowRight');
  await untilEqual(page, where, on(2));
  const focus = `(() => { const slide = document.activeElement.closest('[data-js="story-slide"]'); return slide === document.activeElement ? slide.getAttribute('aria-label') : null; })()`;
  assert.equal(await page.evaluate(focus), 'What I did', 'the focus is on the new slide, named');
  await page.press('ArrowRight');
  await page.press('ArrowLeft');
  await page.press('ArrowLeft');
  await untilEqual(page, where, on(1));
  await page.press('ArrowRight', { shift: true });
  await page.sleep(200);
  assert.deepEqual(await page.evaluate(where), on(1), 'Shift + arrow is left to the browser');
}));

test('on touch: a tap on the right two thirds goes on, on the left third goes back; swipes too; a tap on a control or a vertical move does not turn', options, () => withPage(STORY, {}, async (page) => {
  const box = await area(page);
  const y = box.top + box.height / 2;
  await page.tap(box.left + box.width * 0.8, y);
  await untilEqual(page, where, on(2));
  await page.tap(box.left + box.width * 0.4, y);
  await untilEqual(page, where, on(3), 'the middle belongs to the right two thirds');
  await page.tap(box.left + box.width * 0.2, y);
  await untilEqual(page, where, on(2));
  await swipe(page, [box.left + 300, y], [box.left + 100, y]);
  await untilEqual(page, where, on(3), 'a swipe to the left goes on');
  await swipe(page, [box.left + 100, y], [box.left + 300, y]);
  await untilEqual(page, where, on(2), 'a swipe to the right goes back');
  await swipe(page, [box.left + 200, y - 120], [box.left + 240, y + 120]);
  await page.sleep(300);
  assert.deepEqual(await page.evaluate(where), on(2), 'a move mostly up or down is no swipe');
  await page.evaluate(`location.hash = '#9'`);
  await untilEqual(page, where, on(9));
  await tapOn(page, '.story-screen__more a');
  await page.sleep(300);
  assert.deepEqual(await page.evaluate(where), on(9), 'the App Store link takes the tap');
}));

test('while the phone menu is open, the arrow keys and touches belong to it, not to the slides behind', options, () => withPage(STORY, {}, async (page) => {
  await tapOn(page, '[data-js="menu-button"]');
  await until(page, MENU_OPEN);
  await page.press('ArrowRight');
  await page.sleep(300);
  assert.deepEqual(await page.evaluate(where), on(1));
}));

test('a mouse click on a slide does not turn it (laptops use the buttons and the keys)', options, () => withPage(STORY, { width: 1280 }, async (page) => {
  const [x, y] = await centreOf(page, '[data-js="story-slide"][data-current]');
  await page.click(x, y);
  await page.sleep(300);
  assert.deepEqual(await page.evaluate(where), on(1));
  await clickOn(page, '[data-js="story-next"]');
  await untilEqual(page, where, on(2));
}));

test('the language switch keeps the slide; the story is swapped in place', options, () => withPage(`${STORY}#4`, { width: 1280 }, async (page) => {
  await untilEqual(page, where, on(4));
  const mark = await page.evaluate('window.__mark');
  await clickOn(page, '.site-nav [data-js="language-switch"]');
  await until(page, `location.pathname === '/uk/stories/pace-tape.html'`);
  await untilEqual(page, where, on(4));
  assert.equal(await page.evaluate('window.__mark'), mark, 'no page load');
  assert.equal(await page.evaluate('document.querySelector("[data-js=story-slide][data-current]").getAttribute("aria-label")'), 'Усередині застосунку', 'the slide is named in Ukrainian');
}));

const ROW = `[...document.querySelectorAll('[data-js="work-row"]')].find((row) => row.dataset.project === 'Pace Tape')`;
const rowOpen = `(() => { const row = ${ROW}; const r = row.getBoundingClientRect(); return row.hasAttribute('data-open') && r.bottom > 0 && r.top < innerHeight; })()`;

test('on a phone, "Read the story" in an open work row swaps to the story; Back returns to Selected Work with the row open; Forward to the slide', options, () => withPage('/', {}, async (page) => {
  await page.evaluate(`${ROW}.scrollIntoView({ block: 'center', behavior: 'instant' })`);
  await tapOn(page, '[data-project="Pace Tape"] [data-js="work-toggle"]');
  await until(page, `${ROW}.hasAttribute('data-open')`);
  const mark = await page.evaluate('window.__mark');
  await tapOn(page, '[data-project="Pace Tape"] [data-js="work-story"]');
  await until(page, `location.pathname === '${STORY}' && document.querySelector('[data-js="story"]') !== null`);
  assert.equal(await page.evaluate('window.__mark'), mark, 'swapped in place');
  await tapOn(page, '[data-js="story-next"]');
  await tapOn(page, '[data-js="story-next"]');
  await untilEqual(page, where, on(3));
  await page.evaluate('history.back()');
  await until(page, `location.pathname === '/' && document.querySelector('[data-js="work"]') !== null`);
  await until(page, rowOpen);
  assert.equal(await page.evaluate('window.__mark'), mark, 'Back swaps in place too');
  await page.evaluate('history.forward()');
  await until(page, `location.pathname === '${STORY}'`);
  await untilEqual(page, where, on(3), 'Forward comes back to the slide that was left');
}));

test('on a laptop the work row still opens the case page; "← All work" leads from the story to Selected Work, with the music playing on', options, () => withPage(STORY, { width: 1280 }, async (page) => {
  await clickOn(page, '.site-nav [data-js="music-toggle"]');
  await until(page, 'window.__audio.length === 1 && !window.__audio[0].paused && window.__audio[0].currentTime > 0.3', 15000);
  const mark = await page.evaluate('window.__mark');
  await clickOn(page, '.site-header__back');
  await until(page, `location.pathname === '/' && location.hash === '#works'`);
  const after = await page.evaluate(`({ mark: window.__mark, count: window.__audio.length, paused: window.__audio[0].paused, read: document.querySelector('[data-project="Pace Tape"] [data-js="work-read"]').getAttribute('href') })`);
  assert.deepEqual(after, { mark, count: 1, paused: false, read: '/pace-tape.html' });
}));

test('without JavaScript: every slide one under another, readable, with the links of the last slide', options, () => withPage(STORY, { scripts: false, width: 360, height: 640 }, async (page) => {
  const view = await page.evaluate(`(() => {
    const slides = [...document.querySelectorAll('[data-js="story-slide"]')];
    const tops = slides.map((slide) => slide.getBoundingClientRect().top + scrollY);
    return {
      shown: slides.filter((slide) => slide.getClientRects().length > 0).length,
      inOrder: tops.every((top, i) => i === 0 || top > tops[i - 1]),
      frame: [...document.querySelectorAll('.story__progress, .story__bar')].filter((el) => el.getClientRects().length > 0).length,
      links: [...document.querySelectorAll('.story-slide--end a[href]')].filter((link) => link.getClientRects().length > 0).map((link) => new URL(link.href).pathname + new URL(link.href).hash),
    };
  })()`);
  assert.deepEqual(view, { shown: COUNT, inOrder: true, frame: 0, links: ['/pace-tape.html#case-study', '/#cta', '/stories/mocktail-finder.html'] });
}));

test('on a laptop the story is a centred column of at most 430 px on the paper colour', options, () => withPage(STORY, { width: 1440 }, async (page) => {
  const box = await page.evaluate(`(() => { const r = document.querySelector('[data-js="story"]').getBoundingClientRect(); return { width: r.width, left: Math.round(r.left), right: Math.round(innerWidth - r.right), page: document.documentElement.scrollHeight <= innerHeight }; })()`);
  assert.deepEqual(box, { width: 430, left: 505, right: 505, page: true });
}));

test('with reduced motion a slide change and the progress do not move', options, () => withPage(STORY, { reducedMotion: true }, async (page) => {
  await tapOn(page, '[data-js="story-next"]');
  await untilEqual(page, where, on(2));
  const motion = await page.evaluate(`document.getAnimations().map((motion) => motion.effect.getComputedTiming().duration).filter((ms) => ms > 1)`);
  assert.deepEqual(motion, []);
}));
