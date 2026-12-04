// Analytics of the home page, the custom events: each event the legacy home page sent, with its name, data and
// trigger, once to Vercel, Google Analytics and Clarity, and the page tags Clarity gets. The visitor has said
// "Allow". Scroll depth and engaged_45s are the same code on every page: analytics-events.test.mjs.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { clickOn, tapOn } from '../lib/browser.mjs';
import { STUBS, assertEvents, scrolledTo, sent, sentEvent, startAnalyticsBrowser } from '../lib/analytics.mjs';
import { QUIET_MS, until } from '../lib/wait.mjs';
import { contact } from '../../src/data/contact.mjs';
import { fund } from '../../src/data/about.mjs';

let browser;
before(async () => { browser = await startAnalyticsBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 120000 };
const TAGGED = `window.__sent.some(({ service, call }) => service === 'clarity' && call[0] === 'set' && call[1] === 'lang')`;
// Links that leave the page (a case page, another site, the mail app, a file) are counted and then held back, so
// the page under test stays. The site listens in the capture phase, before this.
const STAY = `document.addEventListener('click', (event) => {
  const link = event.target instanceof Element ? event.target.closest('a') : null;
  if (link && (link.target === '_blank' || link.hasAttribute('download') || !link.href.startsWith(location.origin) || /\\.html$/.test(link.pathname))) event.preventDefault();
});`;

async function watched(pathname, pageOptions, run) {
  const page = await browser.open(pathname, { width: 1280, inject: `${STUBS}; ${STAY}`, origin: browser.publicUrl, consent: 'granted', ...pageOptions });
  try {
    await until(page, TAGGED);
    // The scroll marks of this page view are used up, so a later click reports only itself.
    await scrolledTo(page, 1);
    await page.sleep(QUIET_MS);
    await run(page);
  } finally { page.disconnect(); }
}
/** The events since the last look, after a quiet while in which a late one would have come too. */
async function quietly(page) {
  await page.sleep(QUIET_MS);
  return sent(page);
}

test('the home page is tagged "home"; Selected Work on laptops: work_hover once per project, work_open for a click in a row, work_show_all', options, async () => {
  const page = await browser.open('/uk/', { width: 1280, inject: `${STUBS}; ${STAY}`, origin: browser.publicUrl, consent: 'granted', theme: 'dark' });
  try {
    await until(page, TAGGED);
    const first = await sent(page);
    assert.deepEqual(first.tags, { page: 'home', theme: 'dark', lang: 'ua' });
    assertEvents(first, {}, 'no event on load');
  } finally { page.disconnect(); }

  await watched('/', {}, async (page) => {
    await sent(page);
    const title = (index) => page.evaluate(`(() => { const row = document.querySelectorAll('[data-js="work-row"]')[${index}]; row.scrollIntoView({ block: 'center', behavior: 'instant' }); const box = row.querySelector('.work-row__title').getBoundingClientRect(); return [box.left + 10, box.top + box.height / 2, row.dataset.project, row.hasAttribute('data-clickable')]; })()`);
    const [x, y, project] = await title(0);
    await page.mouseMove(x, y);
    await until(page, sentEvent('work_hover'));
    assertEvents(await quietly(page), { work_hover: { project } });
    await page.click(x, y);
    assertEvents(await quietly(page), { work_open: { project, clickable: 1 } }, 'a click in the row; the pointer rested there before');

    await clickOn(page, '[data-js="work-show-all"]');
    assertEvents(await quietly(page), { work_show_all: {} });
    // A row without a case page: the click is counted as one that led nowhere, and the pointer rests on a new project.
    const index = await page.evaluate(`[...document.querySelectorAll('[data-js="work-row"]')].findIndex((row) => !row.hasAttribute('data-clickable'))`);
    const [x2, y2, other, clickable] = await title(index);
    assert.equal(clickable, false);
    await page.mouseMove(x2, y2);
    await page.click(x2, y2);
    await until(page, sentEvent('work_hover'));
    assertEvents(await quietly(page), { work_open: { project: other, clickable: 0 }, work_hover: { project: other } });
  });
});

test('the hero: hero_arrange once per page view, hero_restore for "Restore balance"; theme_toggle and lang_toggle', options, () => watched('/', {}, async (page) => {
  await sent(page);
  await page.evaluate(`scrollTo({ top: 0, behavior: 'instant' })`);
  const block = `(() => { const box = document.querySelector('[data-block="name"]').getBoundingClientRect(); return [box.left + 30, box.top + 20]; })()`;
  const [x, y] = await page.evaluate(block);
  await page.mouseMove(x, y);
  await page.click(x, y);
  await page.click(x, y);
  assertEvents(await quietly(page), { hero_arrange: { page: 'home' } });
  await clickOn(page, '[data-js="hero-restore"]');
  assertEvents(await quietly(page), { hero_restore: {} });

  await clickOn(page, '.site-header .theme-toggle');
  await until(page, sentEvent('theme_toggle'));
  const got = await quietly(page);
  assertEvents(got, { theme_toggle: { to: 'dark' } });
  assert.deepEqual(got.tags, { theme: 'dark' });
  await clickOn(page, '.lang-switch');
  await until(page, `location.pathname === '/uk/' && ${TAGGED}`);
  const swapped = await quietly(page);
  assertEvents(swapped, { lang_toggle: { to: 'ua' } });
  assert.deepEqual(swapped.tags, { page: 'home', theme: 'dark', lang: 'ua' });
}));

test('Let’s Talk: talk_open for the header link and for a button, talk_step2 for Continue, talk_send for Send; privacy_open for Privacy', options, () => watched('/', {}, async (page) => {
  await sent(page);
  const closed = `!document.querySelector('[data-js="talk"]').open`;
  await clickOn(page, '.site-header a[href="/#cta"]');
  await until(page, `document.querySelector('[data-js="talk"]').open`);
  assertEvents(await quietly(page), { talk_open: { page: 'home' } }, 'the header link');
  await page.press('Escape');
  await until(page, closed);
  await clickOn(page, '.cta [data-js="talk-open"]');
  await until(page, `document.activeElement === document.querySelector('[data-js="talk-name"]')`);
  assertEvents(await quietly(page), { talk_open: { page: 'home' } }, '"Start a project"');

  await page.send('Input.insertText', { text: 'Olena' });
  await page.evaluate(`document.querySelector('[data-js="talk-email"]').focus()`);
  await page.send('Input.insertText', { text: 'olena@example.com' });
  await clickOn(page, '[data-js="talk-next"]');
  await until(page, `document.activeElement === document.querySelector('[data-js="talk-idea"]')`);
  assertEvents(await quietly(page), { talk_step2: {} });
  await page.send('Input.insertText', { text: 'An app' });
  await clickOn(page, '[data-js="talk-send"]');
  await until(page, sentEvent('talk_send'));
  assertEvents(await quietly(page), { talk_send: {} });
  await page.press('Escape');
  await until(page, closed);

  await clickOn(page, '.home-footer [data-js="privacy-open"]');
  await until(page, sentEvent('privacy_open'));
  assertEvents(await quietly(page), { privacy_open: {} });
}));

test('links: cv_download with the file, contact_click with the channel, outbound_click with the address', options, () => watched('/', {}, async (page) => {
  await sent(page);
  const cases = [
    ['.home-footer__pill[download]', { cv_download: { file: contact.cv.file.slice(1) } }],
    ['.home-footer__pill[href^="mailto:"]', { contact_click: { channel: 'email' } }],
    [`.home-footer__pill[href="${contact.linkedin}"]`, { contact_click: { channel: 'linkedin' } }],
    [`.home-footer__pill[href="${contact.github}"]`, { contact_click: { channel: 'github' } }],
    ['.whatsapp__link', { contact_click: { channel: 'whatsapp' } }],
  ];
  for (const [selector, expected] of cases) {
    await clickOn(page, selector);
    assertEvents(await quietly(page), expected, selector);
  }
  // The fundraising links are in More about me.
  await clickOn(page, '[data-js="about-toggle"]');
  await until(page, `!document.querySelector('[data-js="about-panel"]').inert && document.getAnimations().every((motion) => motion.playState !== 'running')`);
  assertEvents(await quietly(page), {}, 'opening More about me is no event');
  const href = await page.evaluate(`document.querySelector('.fund__link').getAttribute('href')`);
  assert.equal(href, fund.links[0].href);
  await clickOn(page, '.fund__link');
  assertEvents(await quietly(page), { outbound_click: { url: href.slice(0, 120) } });
}));

test('phones: opening a row is no event; "Read the story" is work_open with the address of the case page; the row’s "Let’s Talk" is talk_open', options, () => watched('/', { width: 390, height: 664 }, async (page) => {
  await sent(page);
  await tapOn(page, '[aria-controls="work-01-more"]');
  await until(page, `document.querySelector('[data-js="work-row"]').hasAttribute('data-open') && document.getAnimations().every((motion) => motion.playState !== 'running')`);
  await page.sleep(700);
  assertEvents(await quietly(page), {}, 'a tap on the head of a row: no work_open, and no work_hover after 600 ms');
  await tapOn(page, '[data-js="work-row"][data-open] [data-js="work-story"]');
  assertEvents(await quietly(page), { work_open: { project: 'pace-tape.html', clickable: 1 } });
  await tapOn(page, '[data-js="work-row"][data-open] [data-js="talk-open"]');
  await until(page, `document.querySelector('[data-js="talk"]').open`);
  assertEvents(await quietly(page), { talk_open: { page: 'home' } });
}));
