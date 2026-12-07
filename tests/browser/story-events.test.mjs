// A story's consent and events. The banner opens on the first slide change, as on the first scroll of another
// page. After "Allow": story_open on arrival, story_slide on each change, story_end once on the last slide,
// story_full_case and story_next for the links of the last slide, each once to Vercel, Google Analytics and Clarity.
// A language switch is the same visit: no second story_open.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { clickOn, tapOn } from '../lib/browser.mjs';
import { STUBS, assertEvents, sent, startAnalyticsBrowser } from '../lib/analytics.mjs';
import { BANNER_OPEN } from '../lib/consent.mjs';
import { QUIET_MS, until } from '../lib/wait.mjs';

let browser;
before(async () => { browser = await startAnalyticsBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 120000 };
const STORY = '/stories/pace-tape.html';
const story = 'pace-tape';
const TAGGED = `window.__sent.some(({ service, call }) => service === 'clarity' && call[0] === 'set' && call[1] === 'lang')`;
// The links of the last slide that leave the story are counted and then held back, so the story stays.
const STAY = `document.addEventListener('click', (event) => {
  if (event.target instanceof Element && event.target.closest('[data-js="story-full-case"], [data-js="story-next-story"]')) event.preventDefault();
});`;

const visit = (pageOptions) => browser.open(STORY, { width: 390, inject: `${STUBS}; ${STAY}`, origin: browser.publicUrl, ...pageOptions });
/** The events since the last look, after a quiet while in which a late one would have come too. */
async function quietly(page) {
  await page.sleep(QUIET_MS);
  return sent(page);
}

test('no banner on arrival; the first slide change opens it', options, async () => {
  const page = await visit({});
  try {
    await until(page, `document.querySelector('[data-js="story-counter"]') !== null`);
    await page.sleep(QUIET_MS);
    assert.equal(await page.evaluate(BANNER_OPEN), false, 'no banner on the first slide');
    await tapOn(page, '[data-js="story-next"]');
    await until(page, BANNER_OPEN);
  } finally { page.disconnect(); }
});

test('after "Allow": story_open, story_slide, story_end once, story_full_case and story_next; the page is tagged "stories/pace-tape"', options, async () => {
  const page = await visit({ consent: 'granted' });
  try {
    await until(page, TAGGED);
    const first = await quietly(page);
    assert.equal(first.tags.page, 'stories/pace-tape');
    assertEvents(first, { story_open: { story } }, 'on arrival');
    await tapOn(page, '[data-js="story-next"]');
    assertEvents(await quietly(page), { story_slide: { story, slide: 2 } });
    await page.evaluate(`location.hash = '#13'`);
    assertEvents(await quietly(page), { story_slide: { story, slide: 13 }, story_end: { story } }, 'the last slide');
    await tapOn(page, '[data-js="story-previous"]');
    await quietly(page);
    await tapOn(page, '[data-js="story-next"]');
    assertEvents(await quietly(page), { story_slide: { story, slide: 13 } }, 'story_end only once');
    await tapOn(page, '[data-js="story-full-case"]');
    assertEvents(await quietly(page), { story_full_case: { story } });
    await tapOn(page, '[data-js="story-next-story"]');
    assertEvents(await quietly(page), { story_next: { story, to: 'mocktail-finder' } });
  } finally { page.disconnect(); }
});

test('a language switch keeps the visit: no second story_open', options, async () => {
  const page = await visit({ consent: 'granted', width: 1280 });
  try {
    await until(page, TAGGED);
    await quietly(page);
    await clickOn(page, '.site-nav [data-js="language-switch"]');
    await until(page, `location.pathname === '/uk${STORY}'`);
    const events = (await quietly(page)).events;
    assert.equal(events.story_open, undefined, 'no story_open');
  } finally { page.disconnect(); }
});
