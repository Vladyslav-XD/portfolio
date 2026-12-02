// Analytics: Vercel Web Analytics from the site's own origin on public hosts only; Microsoft Clarity on the
// legacy pages, as on the live site.
// The second half opens the site through a host name that looks public (Chrome maps it to the test server),
// because neither the rebuilt nor the legacy pages load any analytics on a local address.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startBrowser } from '../lib/browser.mjs';
import { builtPages, legacy, readDist } from '../lib/site.mjs';

const PUBLIC_HOST = 'vladfilon.test';
const CLARITY_PROJECT = 'y1t5p0bp2z';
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

test('a rebuilt page asks clarity.ms for nothing yet; a legacy page asks it for the project tag only', options, async () => {
  for (const built of builtPages) {
    const page = await browser.open(built.url, { width: 1280, origin: browser.publicUrl });
    await page.sleep(1200);
    assert.deepEqual(mentionsClarity(page), [], built.url);
    page.disconnect();
  }
  for (const legacyPage of legacy.pages.filter((item) => readDist(item.file).includes('vf-analytics.js'))) {
    const pathname = `/${encodeURI(legacyPage.file)}`;
    const page = await browser.open(pathname, { width: 1280, origin: browser.publicUrl });
    await page.sleep(1200);
    // The legacy runtime re-inserts the scripts of <head>, so its pages ask for the tag twice; Clarity ignores the second.
    const asked = [...new Set(mentionsClarity(page))];
    assert.deepEqual(asked, [`https://www.clarity.ms/tag/${CLARITY_PROJECT}`], pathname);
    page.disconnect();
  }
});

test('the legacy analytics script carries the Clarity project of the live site', () => {
  if (!legacy.paths.includes('assets')) return;
  assert.ok(readDist('assets/js/vf-analytics.js').includes(`CLARITY_ID: '${CLARITY_PROJECT}',`));
});
