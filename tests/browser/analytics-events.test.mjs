// Analytics of the rebuilt pages, the custom events: each event of the legacy pages, with its name, data and
// trigger, once to Vercel, Google Analytics and Clarity, and the page tags Clarity gets. The visitor has said
// "Allow" (without it only Vercel gets the events: tests/browser/consent.test.mjs). The stand-ins and helpers:
// tests/lib/analytics.mjs.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { MENU_OPEN, clickOn, tapOn } from '../lib/browser.mjs';
import { readDist } from '../lib/site.mjs';
import { STUBS, assertEvents, scrolledTo, sent, sentEvent, startAnalyticsBrowser } from '../lib/analytics.mjs';
import { QUIET_MS, until } from '../lib/wait.mjs';

let browser;
before(async () => { browser = await startAnalyticsBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 120000 };

// The page view is set up: its tags went to Clarity, the last thing the site does for a page view.
const TAGGED = `window.__sent.some(({ service, call }) => service === 'clarity' && call[0] === 'set' && call[1] === 'lang')`;

/** Opens a page on the public address with the stubs and hands it to `run` once the page view is set up. */
async function watched(pathname, pageOptions, run) {
  const page = await browser.open(pathname, { width: 1280, inject: STUBS, origin: browser.publicUrl, consent: 'granted', ...pageOptions });
  try { await until(page, TAGGED); await run(page); } finally { page.disconnect(); }
}

/** Scrolls to the end, so the scroll marks of this page view are used up and a later click reports only itself. */
async function useUpScrollMarks(page) {
  await scrolledTo(page, 1);
  await sent(page);
}

test('Paintings: page tags, art_open, theme_toggle and lang_toggle, each once and with the data of the legacy page', options, () => watched('/art.html', {}, async (page) => {
  let got = await sent(page);
  assert.deepEqual(got.tags, { page: 'art', theme: 'light', lang: 'en' });
  assertEvents(got, {}, 'no event on load');
  await useUpScrollMarks(page);

  await clickOn(page, '[data-js="painting"][data-title-en="Mountain River"]');
  await page.press('Escape');
  assertEvents(await sent(page), { art_open: { painting: 'Mountain River' } });

  await clickOn(page, '.theme-toggle');
  await until(page, sentEvent('theme_toggle'));
  got = await sent(page);
  assertEvents(got, { theme_toggle: { to: 'dark' } });
  assert.deepEqual(got.tags, { theme: 'dark' });

  await clickOn(page, '.lang-switch');
  await until(page, `location.pathname === "/uk/art.html" && document.documentElement.lang === "uk" && ${TAGGED}`);
  got = await sent(page);
  assertEvents(got, { lang_toggle: { to: 'ua' } });
  // The event belongs to the page that was left; the tags were sent on the new address, for Clarity's new page.
  assert.deepEqual(got.calls.filter(({ call }) => call[0] === 'event').map(({ at }) => at), ['/art.html', '/art.html', '/art.html']);
  assert.deepEqual(got.calls.filter(({ call }) => call[0] === 'set').map(({ call, at }) => `${at} ${call[1]}=${call[2]}`), ['/uk/art.html page=art', '/uk/art.html theme=dark', '/uk/art.html lang=ua']);

  // On the Ukrainian page a painting is still reported by its English name.
  await useUpScrollMarks(page);
  await clickOn(page, '[data-js="painting"][data-title-en="After Munch — The Scream"]');
  await page.press('Escape');
  assertEvents(await sent(page), { art_open: { painting: 'After Munch — The Scream' } });
}));

test('Paintings: every painting carries the name the legacy page reported', () => {
  const names = (file) => [...readDist(file).matchAll(/data-title-en="([^"]*)"/g)].map((match) => match[1].replace('&amp;', '&')).sort();
  const expected = ['After Janiaczyk — Blue Shutters', 'After Munch — The Scream', 'Autumn by the Water', 'Chicago, Looking Up', 'Flamingo in the City', 'Gloomy Day', 'Mountain River', 'Open Water Swimmers — self-portrait', 'Sea Stacks & Gorse', 'Winter Pines'];
  assert.deepEqual(names('art.html'), expected);
  assert.deepEqual(names('uk/art.html'), expected);
});

test('Paintings: scroll_depth at 25, 50, 75 and read_complete at 90, once per page view', options, () => watched('/art.html', {}, async (page) => {
  await sent(page);
  await scrolledTo(page, 0.3);
  assertEvents(await sent(page), { scroll_depth: { percent: 25, page: 'art' } });

  await scrolledTo(page, 1);
  let got = await sent(page);
  assert.deepEqual(got.events, { scroll_depth: [{ percent: 50, page: 'art' }, { percent: 75, page: 'art' }], read_complete: [{ page: 'art' }] });
  assert.deepEqual(got.google, got.events);
  assert.deepEqual(got.clarity, { scroll_depth: 2, read_complete: 1 });

  await scrolledTo(page, 0);
  await scrolledTo(page, 1);
  assertEvents(await sent(page), {}, 'nothing twice on the same page view');

  // A soft navigation is a new page view: the marks count again, from the top.
  await scrolledTo(page, 0);
  await clickOn(page, '.lang-switch');
  await until(page, `location.pathname === "/uk/art.html" && ${TAGGED}`);
  await page.sleep(QUIET_MS);
  got = await sent(page);
  assert.deepEqual(Object.keys(got.events), ['lang_toggle'], 'the swap itself reports no depth');
  await scrolledTo(page, 0.55);
  got = await sent(page);
  assert.deepEqual(got.events, { scroll_depth: [{ percent: 25, page: 'art' }, { percent: 50, page: 'art' }] });
}));

test('engaged_45s: after 45 seconds with the tab visible, once per visit', options, () => watched('/art.html', {}, async (page) => {
  await sent(page);
  await page.evaluate('window.__tick(8)');
  assertEvents(await sent(page), {}, '40 seconds are not enough');
  await page.evaluate(`Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' }); window.__tick(3)`);
  assertEvents(await sent(page), {}, 'a hidden tab does not count');
  await page.evaluate(`delete document.visibilityState; window.__tick(1)`);
  assertEvents(await sent(page), { engaged_45s: { page: 'art' } });
  await page.evaluate('window.__tick(12)');
  await clickOn(page, '.lang-switch');
  await until(page, 'location.pathname === "/uk/art.html"');
  await page.evaluate('window.__tick(12)');
  assert.deepEqual((await sent(page)).events.engaged_45s, undefined, 'not a second time, also after a soft navigation');
}));

test('the phone menu: its theme and language controls report the same events', options, () => watched('/art.html', { width: 390 }, async (page) => {
  await sent(page);
  await tapOn(page, '[data-js="menu-button"]');
  await until(page, MENU_OPEN);
  await tapOn(page, '.phone-menu [data-js="theme-toggle"]');
  await until(page, sentEvent('theme_toggle'));
  assertEvents(await sent(page), { theme_toggle: { to: 'dark' } });
  await tapOn(page, '.phone-menu [data-js="language-switch"]');
  await until(page, 'location.pathname === "/uk/art.html"');
  assertEvents(await sent(page), { lang_toggle: { to: 'ua' } });
}));

test('the 404 page: tagged with the missing address, engaged_45s after 45 seconds', options, async () => {
  await watched('/no-such-page', {}, async (page) => {
    assert.deepEqual((await sent(page)).tags, { page: 'no-such-page', theme: 'light', lang: 'en' });
    await page.evaluate('window.__tick(9)');
    assertEvents(await sent(page), { engaged_45s: { page: 'no-such-page' } });
  });
  await watched('/uk/nothing/here.html', { theme: 'dark' }, async (page) => {
    const got = await sent(page);
    assert.deepEqual(got.tags, { page: 'nothing/here', theme: 'dark', lang: 'ua' });
    assertEvents(got, {});
  });
});
