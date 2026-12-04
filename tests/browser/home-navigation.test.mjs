// Moving to and from the home page: the language switch keeps the reader's place and what was open; a link from
// Paintings to a section swaps the page in place and shows that section, with the music playing on. Case pages
// (not rebuilt yet): tests/browser/legacy-bridge.test.mjs.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { MENU_OPEN, clickOn, startBrowser } from '../lib/browser.mjs';
import { QUIET_MS, until, untilEqual } from '../lib/wait.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 120000 };
// Runs before the page's own scripts: marks the document (a real load loses the mark) and records audio elements.
const PROBE = `(() => {
  window.__mark = Math.random();
  window.__audio = [];
  const RealAudio = window.Audio;
  window.Audio = function (...args) { const element = new RealAudio(...args); window.__audio.push(element); return element; };
})()`;
const started = (pathname) => `location.pathname === ${JSON.stringify(pathname)} && document.querySelector('[data-js="work"]') !== null && document.documentElement.lang !== ''`;

async function withPage(pathname, pageOptions, run) {
  const page = await browser.open(pathname, { inject: PROBE, ...pageOptions });
  try { await run(page); assert.deepEqual(page.errors, [], 'console errors'); } finally { page.disconnect(); }
}

// What is open, where the fourth question stands on screen, and where the focus is.
const PLACE = `(() => {
  const open = (name) => [...document.querySelectorAll('[data-js="' + name + '"]')].map((item) => Number(item.hasAttribute('data-open'))).join('');
  return {
    path: location.pathname, lang: document.documentElement.lang, mark: window.__mark,
    about: document.querySelector('[data-js="about"]').hasAttribute('data-open'),
    aboutExpanded: document.querySelector('[data-js="about-toggle"]').getAttribute('aria-expanded'),
    allProjects: document.querySelector('[data-js="work"]').hasAttribute('data-all'),
    showAllExpanded: document.querySelector('[data-js="work-show-all"]').getAttribute('aria-expanded'),
    rows: open('work-row'), answers: open('faq-item'),
    questionTop: Math.round(document.querySelectorAll('[data-js="faq-question"]')[3].getBoundingClientRect().top),
    focus: document.activeElement.getAttribute('data-js') || document.activeElement.tagName,
  };
})()`;
const STILL = `document.getAnimations().every((motion) => motion.playState !== 'running')`;

/** A real click or tap in the middle of a control that is on screen, without scrolling to it first. */
async function press(page, selector, touch) {
  const [x, y] = await page.evaluate(`(() => { const box = [...document.querySelectorAll(${JSON.stringify(selector)})].find((el) => el.getClientRects().length > 0).getBoundingClientRect(); return [box.left + box.width / 2, box.top + box.height / 2]; })()`);
  if (touch) await page.tap(x, y);
  else { await page.mouseMove(x, y); await page.click(x, y); }
}

/** Opens More about me, the whole list, a work row (phones) and the fourth answer, and brings that question to the reading line. */
async function openParts(page, phone) {
  await page.evaluate(`(() => {
    document.querySelector('[data-js="about-toggle"]').click();
    document.querySelector('[data-js="work-show-all"]').click();
    ${phone ? `document.querySelectorAll('[data-js="work-toggle"]')[2].click();` : ''}
    document.querySelectorAll('[data-js="faq-question"]')[3].click();
  })()`);
  await until(page, STILL);
  await page.evaluate(`(() => { const question = document.querySelectorAll('[data-js="faq-question"]')[3]; scrollTo({ top: question.getBoundingClientRect().top + scrollY - innerHeight * 0.3 + 10, behavior: 'instant' }); })()`);
  await until(page, STILL);
  return page.evaluate(PLACE);
}

for (const [width, height] of [[1280, 800], [390, 664]]) {
  const phone = width < 900;
  test(`${width} px: the language switch keeps the same section at the same place and what was open stays open; Back too`, options, () => withPage('/', { width, height }, async (page) => {
    await until(page, started('/'));
    const before = await openParts(page, phone);
    assert.deepEqual([before.about, before.allProjects, before.rows, before.answers], [true, true, phone ? '00100000000000' : '00000000000000', '0001000000']);
    if (phone) { await press(page, '[data-js="menu-button"]', true); await until(page, MENU_OPEN); }
    await press(page, phone ? '.phone-menu [data-js="language-switch"]' : '.lang-switch', phone);
    await until(page, `${started('/uk/')} && ${STILL}`);
    await page.sleep(QUIET_MS);
    const swapped = await page.evaluate(PLACE);
    assert.deepEqual({ ...swapped, questionTop: 0 }, { ...before, path: '/uk/', lang: 'uk', questionTop: 0, focus: phone ? 'menu-button' : 'language-switch' }, 'the same parts are open, with no page load; focus stays on the switch');
    assert.ok(Math.abs(swapped.questionTop - before.questionTop) <= 2, `the question moved from ${before.questionTop} to ${swapped.questionTop} px`);
    assert.equal(await page.evaluate(`document.querySelector('[aria-live][data-persist]').textContent`), await page.evaluate('document.title'), 'the new title is announced');

    await page.evaluate('history.back()');
    await until(page, `${started('/')} && ${STILL}`);
    await page.sleep(QUIET_MS);
    const back = await page.evaluate(PLACE);
    assert.deepEqual({ ...back, questionTop: 0, focus: '' }, { ...before, questionTop: 0, focus: '' }, 'Back: English again, the same parts open');
    assert.ok(Math.abs(back.questionTop - before.questionTop) <= 2, `after Back the question is at ${back.questionTop}, was at ${before.questionTop} px`);
  }));
}

test('at the top of the page the language switch stays at the top; a later swap to another page starts at its top', options, () => withPage('/uk/', { width: 1280 }, async (page) => {
  await until(page, started('/uk/'));
  await clickOn(page, '.lang-switch');
  await until(page, started('/'));
  assert.equal(await page.evaluate('scrollY'), 0);
  assert.equal(await page.evaluate(`document.documentElement.hasAttribute('data-kept')`), true);
  await clickOn(page, '.site-nav__link[href="/art.html"]');
  await until(page, `location.pathname === '/art.html' && document.querySelector('.art-hero') !== null`);
  assert.deepEqual(await page.evaluate(`[scrollY, document.activeElement.tagName, document.documentElement.hasAttribute('data-kept'), document.querySelectorAll('script[type="application/ld+json"]').length]`), [0, 'H1', false, 0], 'Paintings starts at its top, with its own head');
}));

test('without JavaScript the language link loads the other home page', options, async () => {
  const page = await browser.open('/', { width: 1280, scripts: false });
  try {
    await clickOn(page, '.lang-switch');
    await until(page, `location.pathname === '/uk/' && document.documentElement.lang === 'uk'`);
  } finally { page.disconnect(); }
});

test('from Paintings, "Work" swaps to the home page and shows Selected Work; the music plays on', options, () => withPage('/uk/art.html', { width: 1280 }, async (page) => {
  await clickOn(page, '.site-nav [data-js="music-toggle"]');
  await until(page, 'window.__audio.length === 1 && !window.__audio[0].paused && window.__audio[0].currentTime > 0.3', 15000);
  const mark = await page.evaluate('window.__mark');
  await clickOn(page, '.site-nav__link[href="/uk/#works"]');
  await until(page, started('/uk/'));
  await untilEqual(page, `[location.hash, window.__mark === ${mark}, Math.abs(Math.round(document.getElementById('works').getBoundingClientRect().top)) <= 1]`, ['#works', true, true], 'the section is at the top of the window, with no page load');
  await page.sleep(QUIET_MS);
  assert.deepEqual(await page.evaluate(`[window.__audio.length, window.__audio[0].paused, document.querySelector('.site-nav [data-js="music-toggle"]').getAttribute('aria-pressed')]`), [1, false, 'true'], 'the same track plays on');
  await clickOn(page, '.site-nav__link[href="/uk/art.html"]');
  await until(page, `location.pathname === '/uk/art.html' && document.querySelector('.art-hero') !== null`);
  assert.deepEqual(await page.evaluate(`[window.__mark === ${mark}, window.__audio[0].paused]`), [true, false], 'and back to Paintings, softly');
}));

test('from Paintings, "About" opens More about me under the header, and "Let’s Talk" opens the dialog', options, () => withPage('/art.html', { width: 1280 }, async (page) => {
  const mark = await page.evaluate('window.__mark');
  await clickOn(page, '.site-nav__link[href="/#about"]');
  await until(page, started('/'));
  await untilEqual(page, `[document.querySelector('[data-js="about"]').hasAttribute('data-open'), Math.round(document.getElementById('about').getBoundingClientRect().top), window.__mark === ${mark}]`, [true, 64, true], 'More about me is open, right under the header');
  await page.evaluate('history.back()');
  await until(page, `location.pathname === '/art.html' && document.querySelector('.art-hero') !== null`);
  await clickOn(page, '.site-header a[href="/#cta"]');
  await until(page, started('/'));
  await until(page, `document.querySelector('[data-js="talk"]').open && document.activeElement === document.querySelector('[data-js="talk-name"]')`);
}));
