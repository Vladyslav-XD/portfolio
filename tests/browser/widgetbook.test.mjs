// The Pace Tape Widgetbook (public/pace-tape/widgetbook/): a finished Flutter web app that the build copies unchanged.
// It compiles WebAssembly, which the site's Content-Security-Policy refuses, so its folder has a narrow policy of its
// own: 'self' and 'wasm-unsafe-eval', nothing more (build/lib/hosting.mjs; Vlad, 8 Dec 2026). It must start from the
// Pace Tape case page's link, under that policy, and ask no other host, while every page keeps the site's policy.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { APP_POLICY } from '../../build/lib/hosting.mjs';
import { startBrowser } from '../lib/browser.mjs';
import { until } from '../lib/wait.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 120000 };
const CATALOG = '/pace-tape/widgetbook/';
// Flutter draws into its own view and mirrors the controls as <flt-semantics> elements once the app runs.
const STARTED = `document.querySelector('flutter-view, flt-glass-pane') !== null && document.querySelectorAll('flt-semantics').length > 0`;
const policyOf = `fetch(location.href).then((answer) => answer.headers.get('content-security-policy'))`;
// Flutter's engine adds one <style> element (eight rules for its hidden native controls), which the policy refuses,
// and Chrome says so in the console. The catalog draws the same without it; any other error fails the test.
const REFUSED_STYLE = /^security: Applying inline style violates the following Content Security Policy directive 'default-src 'self''/;

async function withPage(path, run) {
  const page = await browser.open(path, { width: 1280 });
  try { await run(page); } finally { page.disconnect(); }
}

test('the Pace Tape case page links to the catalog, in both languages', options, async () => {
  for (const path of ['/pace-tape.html', '/uk/pace-tape.html']) {
    await withPage(path, async (page) => {
      assert.equal(await page.evaluate(`document.querySelectorAll('a[href="${CATALOG}"]').length`), 1, path);
      assert.match(await page.evaluate(policyOf), /^default-src 'self'; script-src 'self' https:/, `${path} has the site's policy`);
      assert.deepEqual(page.errors, []);
    });
  }
});

// The folder answers with the app with its slash and without it (vercel.json has no "trailingSlash" rule).
for (const address of [CATALOG, CATALOG.replace(/\/$/, '')]) {
  test(`${address}: the catalog starts under its own narrow policy, with no error of its own and no other host asked`, options, () => withPage(address, async (page) => {
    await until(page, STARTED);
    assert.equal(await page.evaluate(policyOf), APP_POLICY);
    assert.deepEqual(page.errors.filter((error) => !REFUSED_STYLE.test(error)), []);
    const origin = await page.evaluate('location.origin');
    assert.deepEqual([...new Set(page.requests.filter((url) => /^https?:/.test(url) && !url.startsWith(origin)).map((url) => new URL(url).host))], []);
  }));
}

test('a use case of the catalog opens by its address and draws its own controls', options, () => withPage(`${CATALOG}#/?path=calculator/valuecard/input`, async (page) => {
  await until(page, STARTED);
  await until(page, `[...document.querySelectorAll('flt-semantics')].some((node) => /Metric units/.test(node.getAttribute('aria-label') || node.textContent))`);
  assert.deepEqual(page.errors.filter((error) => !REFUSED_STYLE.test(error)), []);
}));
