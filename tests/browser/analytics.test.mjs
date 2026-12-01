// Analytics: Vercel Web Analytics from the site's own origin on public hosts only, and Microsoft Clarity nowhere.
// The second half opens the site through a host name that looks public (Chrome maps it to the test server),
// because neither the rebuilt nor the legacy pages load any analytics on a local address.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startBrowser } from '../lib/browser.mjs';
import { builtPages, legacy, readDist } from '../lib/site.mjs';

const PUBLIC_HOST = 'vladfilon.test';
let browser;
before(async () => { browser = await startBrowser({ publicHost: PUBLIC_HOST }); });
after(async () => { await browser.close(); });

const options = { timeout: 120000 };
const pathsOf = (page) => page.requests.map((url) => { try { return new URL(url).pathname; } catch { return url; } });
const mentionsClarity = (page) => page.requests.filter((url) => /clarity/i.test(url));

test('on a local address a rebuilt page asks for no analytics at all', options, async () => {
  for (const built of builtPages) {
    const page = await browser.open(built.url, { width: 1280 });
    await page.sleep(400);
    assert.deepEqual(pathsOf(page).filter((pathname) => pathname.includes('_vercel')), [], built.url);
    assert.deepEqual(page.errors, [], built.url);
    page.disconnect();
  }
});

test('on a public address a rebuilt page loads Vercel Web Analytics from its own origin, once, and nothing else', options, async () => {
  for (const built of builtPages) {
    const page = await browser.open(built.url, { width: 1280, origin: browser.publicUrl });
    await page.sleep(600);
    const hosts = [...new Set(page.requests.map((url) => new URL(url).host))];
    assert.deepEqual(hosts, [new URL(browser.publicUrl).host], `${built.url}: only its own origin`);
    assert.equal(pathsOf(page).filter((pathname) => pathname === '/_vercel/insights/script.js').length, 1, `${built.url}: the analytics script, once`);
    assert.deepEqual(mentionsClarity(page), [], built.url);
    page.disconnect();
  }
});

test('no page, rebuilt or legacy, asks clarity.ms for anything', options, async () => {
  const pages = [...builtPages.map((built) => built.url), ...legacy.pages.map((page) => `/${encodeURI(page.file)}`)];
  for (const pathname of pages) {
    const page = await browser.open(pathname, { width: 1280, origin: browser.publicUrl });
    await page.sleep(1200);
    assert.deepEqual(mentionsClarity(page), [], pathname);
    page.disconnect();
  }
});

test('the legacy analytics script has no Clarity project', () => {
  if (!legacy.paths.includes('assets')) return;
  assert.match(readDist('assets/js/vf-analytics.js'), /CLARITY_ID: '',/);
});
