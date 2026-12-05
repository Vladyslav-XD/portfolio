// The test library itself, against real Chrome: when Chrome gives no answer, the error says what was asked and what
// the page was doing, and a page that never settles is an error with a reason. So a red run names its cause.
// And a moment the page notes stands exactly among its requests.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { NOTE_MOMENT, settle, startBrowser, watchMoments } from '../lib/browser.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 60000 };

test('no answer, a promise that never settles: the error names the expression and says the page is not busy', options, async () => {
  const page = await browser.open('/404.html', { width: 390 });
  try {
    page.answerWithin(1000);
    await assert.rejects(page.evaluate('new Promise(() => { window.__never = true; })'), (error) => {
      assert.match(error.message, /^Chrome did not answer Runtime\.evaluate within 1 seconds/);
      assert.match(error.message, /Asked: new Promise\(\(\) => \{ window\.__never = true; \}\)\./);
      assert.match(error.message, /still answers a simple question/);
      return true;
    });
    assert.equal(await page.evaluate('window.__never'), true, 'the page goes on answering');
  } finally { page.disconnect(); }
});

test('no answer, busy scripts: the error says the page answers nothing at all', options, async () => {
  const page = await browser.open('/404.html', { width: 390 });
  try {
    page.answerWithin(1000);
    // Busy for longer than the wait for the answer and the question after it take together.
    await assert.rejects(page.evaluate('(() => { const end = Date.now() + 6000; while (Date.now() < end); return 1; })()'), /Asked: \(\(\) => \{ const end .* The page answers nothing at all/);
  } finally { page.disconnect(); }
});

test('settle: a page that grows faster than it is scrolled is an error with its heights, not a wait without end', options, async () => {
  const page = await browser.open('/404.html', { width: 390, height: 664 });
  try {
    // A block at the end of the page that gets 2000 px higher every 20 ms: faster than settle() scrolls.
    await page.evaluate(`(() => { const more = document.body.appendChild(document.createElement('div')); let high = 0; setInterval(() => { more.style.height = (high += 2000) + 'px'; }, 20); })()`);
    await assert.rejects(settle(page), /The page did not settle: its end was not reached in 200 screens \(height \d+ px at first, \d+ px now, window 664 px high\)/);
  } finally { page.disconnect(); }
});

test('a moment the page notes stands exactly between the requests made before and after it, of every kind', options, async () => {
  const page = await browser.open('/404.html', { width: 390 });
  try {
    await watchMoments(page);
    const made = page.requests.length;
    // As Clarity uploads: XMLHttpRequest for a regular upload, sendBeacon for the last one. All in one task.
    await page.evaluate(`(() => {
      const xhr = (url) => { const request = new XMLHttpRequest(); request.open('POST', url); request.send('x'); };
      xhr('/robots.txt?xhr-before'); navigator.sendBeacon('/robots.txt?beacon-before', 'x'); fetch('/robots.txt?fetch-before');
      ${NOTE_MOMENT};
      xhr('/robots.txt?xhr-after'); navigator.sendBeacon('/robots.txt?beacon-after', 'x'); fetch('/robots.txt?fetch-after');
    })()`);
    await page.sleep(300);
    const names = (urls) => urls.map((url) => new URL(url).search.slice(1));
    assert.equal(page.moments.length, 1);
    assert.deepEqual(names(page.requests.slice(made, page.moments[0].from)), ['xhr-before', 'beacon-before', 'fetch-before']);
    assert.deepEqual(names(page.requests.slice(page.moments[0].from)), ['xhr-after', 'beacon-after', 'fetch-after']);
  } finally { page.disconnect(); }
});
