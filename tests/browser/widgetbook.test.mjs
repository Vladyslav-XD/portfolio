// The Pace Tape Widgetbook (public/pace-tape/widgetbook/): a finished Flutter web app that the build copies unchanged.
// It compiles WebAssembly, which the site's Content-Security-Policy refuses, so it is the one folder outside that
// rule (build/lib/hosting.mjs). It must start from the Pace Tape case page's link, ask no other host, and stay
// outside the policy while every page keeps it.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { casePages } from '../lib/case-page.mjs';
import { until } from '../lib/wait.mjs';

const withPage = casePages();

const options = { timeout: 120000 };
const CATALOG = '/pace-tape/widgetbook/';
// Flutter draws into its own view and mirrors the controls as <flt-semantics> elements once the app runs.
const STARTED = `document.querySelector('flutter-view, flt-glass-pane') !== null && document.querySelectorAll('flt-semantics').length > 0`;
const policyOf = `fetch(location.href).then((answer) => answer.headers.get('content-security-policy'))`;

test('the Pace Tape case page links to the catalog, in both languages', options, async () => {
  for (const path of ['/pace-tape.html', '/uk/pace-tape.html']) {
    await withPage(path, {}, async (page) => {
      assert.equal(await page.evaluate(`document.querySelectorAll('a[href="${CATALOG}"]').length`), 1, path);
      assert.match(await page.evaluate(policyOf), /^default-src 'self'/, `${path} has the policy`);
    });
  }
});

// The folder answers with the app with its slash and without it (vercel.json has no "trailingSlash" rule).
for (const address of [CATALOG, CATALOG.replace(/\/$/, '')]) {
  test(`${address}: the catalog starts, with no error, no policy of the site and no other host asked`, options, () => withPage(address, {}, async (page) => {
    await until(page, STARTED);
    assert.equal(await page.evaluate(policyOf), null, 'the folder is outside the Content-Security-Policy rule');
    const origin = await page.evaluate('location.origin');
    assert.deepEqual([...new Set(page.requests.filter((url) => /^https?:/.test(url) && !url.startsWith(origin)).map((url) => new URL(url).host))], []);
  }));
}
