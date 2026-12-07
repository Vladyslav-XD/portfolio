// Every rebuilt page at 360, 390, 1280 and 1440 px, and on a short phone screen (390 × 664: the browser bars showing),
// in both languages, light and dark, with and without motion (a phone story: 360 × 560, 390 × 664 and 1440 px): no sideways scroll, no text under 12 px, 44 px targets on phones, contrast, keyboard order and visible focus,
// nothing focusable inside closed panels, no console errors, no request to another host (the home page: only the two distance services).

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { builtPages, mayAsk } from '../lib/site.mjs';
import { WIDTHS, contrast, heightFor, keyboardWalk, noSidewaysScroll, noSmallText, nothingFocusableWhenClosed, onceMoreIfStalled, otherHosts, phoneTargets, problems, settle, startBrowser } from '../lib/browser.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

// The home page asks one of two services roughly where the visitor is, for the distance from Dublin
// (features/distance.js; mayAsk() in tests/lib/site.mjs). No page asks any other host.

async function checkPage(page, width, id) {
  await settle(page);
  assert.deepEqual(await problems(page, noSidewaysScroll), [], 'sideways scroll');
  assert.deepEqual(await problems(page, noSmallText), [], 'text under 12 px');
  assert.deepEqual(await problems(page, contrast), [], 'contrast');
  assert.deepEqual(await problems(page, nothingFocusableWhenClosed), [], 'focusable but hidden');
  if (width < 900) assert.deepEqual(await problems(page, phoneTargets), [], 'targets under 44 px');
  const walk = await keyboardWalk(page);
  assert.ok(walk.stops > 0, 'the page has no keyboard stops');
  assert.deepEqual(walk.problems, [], 'keyboard');
  assert.deepEqual(page.errors, [], 'console errors');
  assert.deepEqual(otherHosts(page, browser.url).filter((host) => !mayAsk(id).includes(host)), [], 'requests to other hosts');
}

const SIZES = [...WIDTHS.map((width) => [width, heightFor(width)]), [390, 664]];
// A phone story's slides are checked one by one at its phone sizes, in both themes (story-slides.test.mjs) and its
// motion in story.test.mjs: here the page as a whole, on the smallest and the short phone and on a laptop.
const STORY_SIZES = [[360, 560], [390, 664], [1440, 900]];
const isStory = (built) => built.id.startsWith('story-');

for (const built of builtPages) {
  for (const [width, height] of isStory(built) ? STORY_SIZES : SIZES) {
    for (const theme of ['light', 'dark']) {
      for (const reducedMotion of isStory(built) ? [false] : [false, true]) {
        const name = `${built.url} at ${width}×${height} px, ${theme}${reducedMotion ? ', reduced motion' : ''}`;
        // Twice the time: a page whose process stalls on the runner is opened once more (onceMoreIfStalled).
        test(name, { timeout: 180000 }, () => onceMoreIfStalled(name, async () => {
          const page = await browser.open(built.url, { width, height, theme, reducedMotion });
          try {
            assert.equal(await page.evaluate('document.documentElement.lang'), built.lang);
            assert.equal(await page.evaluate(`document.documentElement.getAttribute('data-theme') || 'light'`), theme);
            await checkPage(page, width, built.id);
          } finally {
            page.disconnect();
          }
        }));
      }
    }
  }
}
