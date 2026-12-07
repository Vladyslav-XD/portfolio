// What moves by itself in a story ends within 5 s (WCAG 2.2.2, Vlad 7 Dec 2026). Every slide of every story is
// checked for it in tests/stories/story-slides.test.mjs, the ravens in story-ravens.test.mjs. Here: the dot of the
// E-commerce UX Audit's cover runs down the path once and stays at the last stop; with reduced motion it rests at
// the first.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startBrowser } from '../lib/browser.mjs';
import { until } from '../lib/wait.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 60000 };
const STORY = '/stories/coffee-audit.html';
// The dot's centre and the centres of the first and the last stop of the path, from the top of the path.
const DOT = `(() => {
  const path = document.querySelector('.ca-path').getBoundingClientRect();
  const dot = document.querySelector('.ca-path__dot').getBoundingClientRect();
  const stops = [...document.querySelectorAll('.ca-path__stop')].map((stop) => stop.getBoundingClientRect());
  const middle = (box) => Math.round(box.top + box.height / 2 - path.top);
  return { dot: Math.round(dot.top + 6 - path.top), first: middle(stops[0]), last: middle(stops[stops.length - 1]) };
})()`;
const DONE = `document.querySelector('.ca-path__dot').getAnimations().every((motion) => motion.playState === 'finished')`;

test("the audit's dot runs down the path once, in at most 5 s, and stays at the last stop", options, async () => {
  const page = await browser.open(STORY, { width: 390, height: 844 });
  try {
    const timing = await page.evaluate(`document.querySelector('.ca-path__dot').getAnimations().map((motion) => { const t = motion.effect.getComputedTiming(); return { end: t.endTime, iterations: t.iterations, fill: t.fill }; })`);
    assert.equal(timing.length, 1, 'one motion');
    assert.ok(timing[0].end <= 5000 && timing[0].iterations === 1, `once, within 5 s: ${JSON.stringify(timing[0])}`);
    await until(page, DONE, 10000);
    const at = await page.evaluate(DOT);
    assert.ok(Math.abs(at.dot - at.last) <= 12, `the dot stays at the last stop: ${JSON.stringify(at)}`);
    assert.deepEqual(page.errors, [], 'console errors');
  } finally { page.disconnect(); }
});

test('with reduced motion the dot rests at the first stop', options, async () => {
  const page = await browser.open(STORY, { width: 390, height: 844, reducedMotion: true });
  try {
    const at = await page.evaluate(DOT);
    assert.ok(Math.abs(at.dot - at.first) <= 12, `the dot is at the first stop: ${JSON.stringify(at)}`);
    assert.deepEqual(await page.evaluate(`document.querySelector('.ca-path__dot').getAnimations().length`), 0, 'no motion');
  } finally { page.disconnect(); }
});
