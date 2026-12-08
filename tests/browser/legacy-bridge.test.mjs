// Between the case pages not rebuilt yet (legacy) and the rebuilt pages: a normal page load each way, and Back
// works. Mocktail Finder and Race Planner stand for the legacy case pages; Pace Tape, rebuilt in step 4, for the
// rebuilt ones. Delete this file with the last legacy page (rebuild step 4).

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { clickOn, startBrowser } from '../lib/browser.mjs';
import { until } from '../lib/wait.mjs';
import { legacy } from '../lib/site.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 90000, skip: !['mocktail-finder.html', 'race-planner.html'].every((file) => legacy.pages.some((page) => page.file === file)) };
// Runs before the page's own scripts: marks the document, so a real page load shows as a new mark.
const PROBE = 'window.__mark = Math.random();';
const HOME = `document.querySelector('[data-js="work"]') !== null && document.querySelector('.site-header') !== null`;
const CASE = `location.pathname === '/mocktail-finder.html' && document.querySelector('[id$="-root"]') !== null`;
const PAINTINGS = `location.pathname === '/art.html' && document.querySelector('.art-hero') !== null`;
const first = (href) => `document.querySelector('a[href="${href}"]')`;
/**
 * A click on a link of a legacy page, once the page has drawn it: its runtime puts the root in first and the links a
 * moment later, so a click right after CASE found no link on a slow machine (CI, 5 Dec 2026).
 */
async function follow(page, link) {
  await until(page, `Boolean(${link})`);
  await page.evaluate(`${link}.click()`);
}

test('the home page and a case page: a normal page load each way, and Back works', options, async () => {
  const page = await browser.open('/', { width: 1280, inject: PROBE });
  try {
    await until(page, HOME);
    const mark = await page.evaluate('window.__mark');
    await clickOn(page, '[data-js="work-read"][href="/mocktail-finder.html"]');
    await until(page, CASE);
    const caseMark = await page.evaluate('window.__mark');
    assert.notEqual(caseMark, mark, 'the case page is a new document');
    await follow(page, first('index.html'));
    // The case pages link to "index.html": the rebuilt page shows its own address, "/".
    await until(page, `location.pathname === '/' && ${HOME}`);
    assert.notEqual(await page.evaluate('window.__mark'), caseMark, 'the rebuilt home page is a new document');
    assert.equal(await page.evaluate(`document.querySelectorAll('x-dc, #vf-root').length`), 0, 'no legacy runtime on the home page');
    await page.evaluate('history.back()');
    await until(page, CASE);
    await page.evaluate('history.back()');
    await until(page, `location.pathname === '/' && ${HOME}`);
  } finally { page.disconnect(); }
});

test('a case page links to the sections of the rebuilt home page: Work, About and Let’s Talk arrive where they should', options, async () => {
  const page = await browser.open('/mocktail-finder.html', { width: 1280, inject: PROBE });
  try {
    await until(page, CASE);
    await follow(page, first('index.html#about'));
    await until(page, `location.pathname === '/' && location.hash === '#about' && ${HOME} && document.querySelector('[data-js="about"]').hasAttribute('data-open')`);
    await until(page, `Math.abs(document.getElementById('about').getBoundingClientRect().top - 64) <= 1`);
    await page.evaluate('history.back()');
    await until(page, CASE);
    await follow(page, first('index.html#cta'));
    await until(page, `location.pathname === '/' && ${HOME} && document.querySelector('[data-js="talk"]').open`);
    await page.evaluate('history.back()');
    await until(page, CASE);
    await follow(page, first('index.html#works'));
    await until(page, `location.hash === '#works' && ${HOME} && Math.abs(document.getElementById('works').getBoundingClientRect().top) <= 64`);
  } finally { page.disconnect(); }
});

test('a case page and Paintings: a normal page load, and Back shows the case page again', options, async () => {
  const page = await browser.open('/mocktail-finder.html', { width: 1280, inject: PROBE });
  try {
    await until(page, CASE);
    const mark = await page.evaluate('window.__mark');
    await follow(page, first('art.html'));
    await until(page, PAINTINGS);
    assert.notEqual(await page.evaluate('window.__mark'), mark);
    await page.evaluate('history.back()');
    await until(page, CASE); // the case page itself, not just its address
  } finally { page.disconnect(); }
});

test('two case pages still swap in place (the legacy soft navigation), and Back returns to where the first was scrolled', options, async () => {
  const page = await browser.open('/mocktail-finder.html', { width: 1280, inject: PROBE });
  const shown = (file, title) => `location.pathname === '/${file}' && document.title.startsWith('${title}') && document.querySelector('[id$="-root"]') !== null`;
  try {
    await until(page, CASE);
    const mark = await page.evaluate('window.__mark');
    await page.evaluate('scrollTo(0, 600)');
    await follow(page, `[...document.querySelectorAll('a[href="race-planner.html"]')].find((link) => link.getClientRects().length)`);
    await until(page, shown('race-planner.html', 'Race Planner'));
    assert.deepEqual(await page.evaluate('[window.__mark, Math.round(scrollY)]'), [mark, 0], 'the same document, the new page at its top');
    await page.evaluate('history.back()');
    await until(page, `${shown('mocktail-finder.html', 'Mocktail Finder')} && Math.round(scrollY) === 600`);
    assert.equal(await page.evaluate('window.__mark'), mark);
  } finally { page.disconnect(); }
});

test('the rebuilt Pace Tape page and the legacy pages: its next card and the legacy page\'s privacy link are normal page loads, and Back works', options, async () => {
  const page = await browser.open('/pace-tape.html', { width: 1280, inject: PROBE });
  const PACE = `location.pathname === '/pace-tape.html' && document.querySelector('.pt-hero') !== null`;
  const PRIVACY = `location.pathname === '/mocktail-finder-privacy.html' && document.querySelector('meta[name="vf-pages"]') !== null`;
  try {
    await until(page, PACE);
    const mark = await page.evaluate('window.__mark');
    await follow(page, `document.querySelector('.case-next__card[href="/mocktail-finder.html"]')`);
    await until(page, CASE);
    const caseMark = await page.evaluate('window.__mark');
    assert.notEqual(caseMark, mark, 'the legacy page is a new document');
    await follow(page, first('mocktail-finder-privacy.html'));
    await until(page, PRIVACY);
    assert.notEqual(await page.evaluate('window.__mark'), caseMark, 'the rebuilt app page is a new document');
    await page.evaluate('history.back()');
    await until(page, CASE);
    await page.evaluate('history.back()');
    await until(page, PACE);
  } finally { page.disconnect(); }
});
