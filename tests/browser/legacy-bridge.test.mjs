// Between legacy pages and rebuilt pages. Delete this file with the last legacy page (rebuild step 4).

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { clickOn, startBrowser } from '../lib/browser.mjs';
import { legacy } from '../lib/site.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const where = `location.pathname + (document.getElementById('vf-root') ? ' legacy home' : document.querySelector('.site-header') ? ' rebuilt' : ' loading')`;

async function settledAt(page, wanted, timeout = 8000) {
  const deadline = Date.now() + timeout;
  let current = '';
  while (Date.now() < deadline) {
    try { current = await page.evaluate(where); } catch { /* between two documents */ }
    if (current === wanted) break;
    await page.sleep(200);
  }
  return current;
}

test('from the legacy home page to Paintings and Back again', { timeout: 90000, skip: !legacy.pages.some((page) => page.file === 'index.html') }, async () => {
  const page = await browser.open('/', { width: 1280 });
  try {
    assert.equal(await settledAt(page, '/ legacy home'), '/ legacy home');
    await clickOn(page, 'a[href="art.html"]');
    assert.equal(await settledAt(page, '/art.html rebuilt'), '/art.html rebuilt', 'the link opens the rebuilt page with a full load');
    await page.evaluate('history.back()');
    assert.equal(await settledAt(page, '/ legacy home'), '/ legacy home', 'Back shows the home page, not just its address');
  } finally {
    page.disconnect();
  }
});

test('from Paintings to a section of the legacy home page', { timeout: 90000, skip: !legacy.pages.some((page) => page.file === 'index.html') }, async () => {
  const page = await browser.open('/uk/art.html', { width: 1280 });
  try {
    await clickOn(page, '.site-nav__link');
    assert.equal(await settledAt(page, '/ legacy home'), '/ legacy home');
    assert.equal(await page.evaluate('location.hash'), '#works');
  } finally {
    page.disconnect();
  }
});
