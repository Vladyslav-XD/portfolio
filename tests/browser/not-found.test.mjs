// Behaviour of the 404 page: served for unknown addresses, language by address or browser, "Restore balance".

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { clickOn, startBrowser, tapOn } from '../lib/browser.mjs';
import { untilEqual } from '../lib/wait.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 90000 };
const copy = `(() => {
  const shown = [...document.querySelectorAll('.balance__copy')].filter((block) => getComputedStyle(block).display !== 'none');
  const lines = shown.flatMap((block) => [...block.children]).filter((el) => el.getClientRects().length).map((el) => el.innerText.replace(/\\s+/g, ' ').trim());
  return { lang: document.documentElement.lang, title: document.title, code: document.querySelector('h1').textContent, blocks: shown.map((block) => block.lang), lines, state: document.body.getAttribute('data-state') };
})()`;

const TITLE = { en: '404 · Vlad Filon', uk: '404 · Влад Філон' };
const ENGLISH = ['THE COMPOSITION IS DISTURBED', 'This page fell off the grid. The balance can still be restored.', '← Restore balance'];
const UKRAINIAN = ['КОМПОЗИЦІЮ ПОРУШЕНО', 'Ця сторінка випала з сітки. Рівновагу ще можна відновити.', '← Відновити рівновагу'];

async function withPage(pathname, pageOptions, run) {
  const page = await browser.open(pathname, pageOptions);
  try { await run(page); } finally { page.disconnect(); }
}

/** Waits until the page has moved to an address; returns the path it is on in the end. */
async function pathAfter(page, wanted, timeout) {
  const deadline = Date.now() + timeout;
  let current = '';
  while (Date.now() < deadline) {
    try { current = await page.evaluate('location.pathname'); } catch { /* the page is between two documents */ }
    if (current === wanted) break;
    await page.sleep(100);
  }
  return current;
}

test('an unknown address answers 404 with the 404 page, in English', options, async () => {
  const response = await fetch(`${browser.url}/no/such/page`);
  assert.equal(response.status, 404);
  assert.match(await response.text(), /<h1 class="balance__code">404<\/h1>/);
  await withPage('/no/such/page', { width: 1280 }, async (page) => {
    assert.deepEqual(await page.evaluate(copy), { lang: 'en', title: TITLE.en, code: '404', blocks: ['en'], lines: ENGLISH, state: null });
    assert.deepEqual(page.errors.filter((error) => !/404 \(Not Found\)/.test(error)), []);
  });
});

test('an unknown address under /uk/ shows the Ukrainian copy', options, () => withPage('/uk/nema/takoi', { width: 390 }, async (page) => {
  assert.deepEqual(await page.evaluate(copy), { lang: 'uk', title: TITLE.uk, code: '404', blocks: ['uk'], lines: UKRAINIAN, state: null });
}));

test('a browser set to Ukrainian gets the Ukrainian copy at any unknown address', options, () => withPage('/whatever', { width: 1280, language: 'uk-UA,uk,en' }, async (page) => {
  assert.deepEqual(await page.evaluate(copy), { lang: 'uk', title: TITLE.uk, code: '404', blocks: ['uk'], lines: UKRAINIAN, state: null });
}));

test('/uk/404.html is Ukrainian whatever the browser language', options, () => withPage('/uk/404.html', { width: 1280, language: 'en-IE,en' }, async (page) => {
  assert.deepEqual(await page.evaluate(copy), { lang: 'uk', title: TITLE.uk, code: '404', blocks: ['uk'], lines: UKRAINIAN, state: null });
}));

test('Restore balance, mouse: the blocks settle into the corner, the message changes, then the home page opens', options, () => withPage('/404.html', { width: 1280 }, async (page) => {
  await clickOn(page, '.balance__copy[lang="en"] [data-js="balance-restore"]');
  const after = await page.evaluate(copy);
  assert.deepEqual([after.state, after.lines], ['restored', ['BALANCE RESTORED', 'Taking you back to the composition…', '← Restore balance']]);
  // The blocks move into the corner (about a second), before the home page opens.
  const blocks = `[...document.querySelectorAll('.balance__block')].map((block) => { const r = block.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map(Math.round).join(' '); })`;
  await untilEqual(page, blocks, ['0 0 160 160', '155 0 100 160', '0 155 160 100', '155 155 100 100'], 'left, top, width and height of the four blocks with their frames');
  assert.equal(await pathAfter(page, '/', 3000), '/');
}));

test('Restore balance, keyboard and Ukrainian: Enter on the link does the same', options, () => withPage('/uk/404.html', { width: 1440 }, async (page) => {
  await page.press('Tab');
  assert.equal(await page.evaluate(`document.activeElement.getAttribute('data-js')`), 'balance-restore');
  await page.press('Enter');
  const after = await page.evaluate(copy);
  assert.deepEqual([after.state, after.lines], ['restored', ['РІВНОВАГУ ВІДНОВЛЕНО', 'Повертаю тебе до композиції…', '← Відновити рівновагу']]);
  assert.equal(await pathAfter(page, '/uk/', 4000), '/uk/', 'the Ukrainian home page');
}));

test('Restore balance, touch on a phone', options, () => withPage('/404.html', { width: 390 }, async (page) => {
  await tapOn(page, '.balance__copy[lang="en"] [data-js="balance-restore"]');
  assert.equal((await page.evaluate(copy)).state, 'restored');
  assert.equal(await pathAfter(page, '/', 4000), '/');
}));

test('Restore balance with reduced motion: no animation, the home page opens at once', options, () => withPage('/404.html', { width: 1280, reducedMotion: true }, async (page) => {
  const moving = await page.evaluate(`getComputedStyle(document.querySelector('.balance__block')).animationName`);
  assert.equal(moving, 'none');
  await clickOn(page, '.balance__copy[lang="en"] [data-js="balance-restore"]');
  assert.equal(await pathAfter(page, '/', 900), '/', 'no 1.4 s wait');
}));

test('without JavaScript: English copy, and Restore balance is a plain link home', options, () => withPage('/uk/anything', { width: 390, scripts: false }, async (page) => {
  const state = await page.evaluate(copy);
  assert.deepEqual([state.lang, state.title, state.lines], ['en', TITLE.en, ENGLISH]);
  const home = (lang) => page.evaluate(`document.querySelector('.balance__copy[lang="${lang}"] [data-js="balance-restore"]').getAttribute('href')`);
  assert.deepEqual([await home('en'), await home('uk')], ['/', '/uk/'], 'each copy leads to the home page of its language');
}));

test('the blocks drift until the balance is restored', options, () => withPage('/404.html', { width: 1280 }, async (page) => {
  const names = await page.evaluate(`[...document.querySelectorAll('.balance__block')].map((block) => getComputedStyle(block).animationName)`);
  assert.deepEqual(names, ['balance-drift', 'balance-drift', 'balance-drift', 'balance-drift']);
}));
