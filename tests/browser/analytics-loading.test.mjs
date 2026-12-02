// Analytics of the rebuilt pages, what loads where: nothing on a local address or inside a frame; on a public
// address only the site's own origin and Clarity's documented hosts, which the Content-Security-Policy lets through
// and nothing else; one page view per soft navigation; legacy pages report to the same Clarity project.
// The stand-ins and helpers: tests/lib/analytics.mjs.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { clickOn } from '../lib/browser.mjs';
import { builtPages, legacy, readDist } from '../lib/site.mjs';
import { CLARITY_TAG, STUBS, count, hostsOf, scrollToShare, startAnalyticsBrowser, until } from '../lib/analytics.mjs';
import { site } from '../../src/data/site.mjs';

const CLARITY_PROJECT = CLARITY_TAG.split('/').pop();
// The hosts of the Content-Security-Policy: https://*.clarity.ms and https://c.bing.com.
const isClarityHost = (host) => host.endsWith('.clarity.ms') || host === 'c.bing.com';

let browser;
before(async () => { browser = await startAnalyticsBrowser(); });
after(async () => { await browser.close(); });

const options = { timeout: 120000 };

test('on a local address a rebuilt page loads no analytics and sends nothing', options, async () => {
  for (const built of builtPages) {
    const page = await browser.open(built.url, { width: 1280, inject: STUBS });
    if (built.id === 'art') {
      await clickOn(page, '[data-js="painting"]');
      await page.press('Escape');
      await clickOn(page, '.theme-toggle');
    }
    await page.evaluate(scrollToShare(1));
    await page.evaluate('window.__tick(12)');
    await page.sleep(300);
    assert.deepEqual(await page.evaluate('window.__sent'), [], built.url);
    assert.deepEqual(hostsOf(page), [new URL(browser.url).host], `${built.url}: only the test server`);
    assert.equal(count(page, site.analyticsScript), 0, built.url);
    assert.deepEqual(page.errors, [], built.url);
    page.disconnect();
  }
});

test('on a public address a rebuilt page contacts its own origin and the documented Clarity hosts only', options, async () => {
  for (const built of builtPages) {
    const page = await browser.open(built.url, { width: 1280, origin: browser.publicUrl });
    await page.sleep(600);
    const own = new URL(browser.publicUrl).host;
    assert.deepEqual(hostsOf(page).filter((host) => host !== own && !isClarityHost(host)), [], built.url);
    assert.equal(count(page, site.analyticsScript), 1, `${built.url}: Vercel's script, once`);
    assert.equal(count(page, CLARITY_TAG), 1, `${built.url}: the Clarity tag, once`);
    // Both queues were set up by the module, and Clarity's holds the tags of the page.
    assert.equal(await page.evaluate('typeof window.va + " " + typeof window.clarity'), 'function function', built.url);
    assert.deepEqual(await page.evaluate('[...window.clarity.q].map((call) => [...call].slice(0, 2).join(" "))'), ['set page', 'set theme', 'set lang'], built.url);
    assert.deepEqual(page.errors.filter((error) => !error.includes('clarity.ms')), [], built.url);
    page.disconnect();
  }
});

test('inside a frame a rebuilt page loads no analytics', options, async () => {
  const page = await browser.open('/framed.html', { width: 1280, origin: browser.publicUrl });
  await page.sleep(600);
  assert.ok(page.requests.some((url) => new URL(url).pathname === '/art.html'), 'the framed page loaded');
  assert.equal(count(page, site.analyticsScript), 0);
  assert.equal(count(page, CLARITY_TAG), 0);
  page.disconnect();
});

test('soft navigation: each swap is one page view for Vercel and one set of page tags for Clarity; the scripts load once', options, async () => {
  const page = await browser.open('/art.html', { width: 1280, origin: browser.publicUrl });
  await page.sleep(300);
  const views = () => page.evaluate('window.__views');
  const tagged = () => page.evaluate('[...window.clarity.q].filter((call) => call[0] === "set" && call[1] === "lang").map((call) => call[2])');
  assert.deepEqual(await views(), ['/art.html']);
  await clickOn(page, '.lang-switch');
  await until(page, 'location.pathname === "/uk/art.html" && document.documentElement.lang === "uk"');
  assert.deepEqual(await views(), ['/art.html', '/uk/art.html']);
  await page.evaluate('history.back()');
  await until(page, 'location.pathname === "/art.html" && document.documentElement.lang === "en"');
  assert.deepEqual(await views(), ['/art.html', '/uk/art.html', '/art.html']);
  assert.deepEqual(await tagged(), ['en', 'ua', 'en']);
  assert.equal(count(page, site.analyticsScript), 1, "Vercel's script is not loaded again");
  assert.equal(count(page, CLARITY_TAG), 1, 'the Clarity tag is not loaded again');
  page.disconnect();
});

test('the Content-Security-Policy lets the Clarity hosts through and blocks every other host', options, async () => {
  const page = await browser.open('/art.html', { width: 1280, origin: browser.publicUrl });
  // From here Chrome hands every https request to this test instead of refusing it outright, so the policy
  // decides first. A request that arrives here has passed the policy; it is failed and never leaves the machine.
  const passed = [];
  page.on((message) => {
    if (message.method !== 'Fetch.requestPaused') return;
    passed.push(message.params.request.url);
    page.send('Fetch.failRequest', { requestId: message.params.requestId, errorReason: 'Aborted' }).catch(() => {});
  });
  await page.send('Fetch.enable', { patterns: [{ urlPattern: 'https://*' }] });
  await page.send('Network.setBlockedURLs', { urls: [] });
  const allowed = ['https://www.clarity.ms', 'https://k.clarity.ms', 'https://c.bing.com'];
  const others = ['https://example.com', 'https://clarity.ms.example.com', 'https://www.bing.com', 'https://clarity.ms'];
  const result = await page.evaluate(`(async () => {
    const refused = [];
    document.addEventListener('securitypolicyviolation', (event) => refused.push(event.effectiveDirective + ' ' + event.blockedURI));
    for (const host of ${JSON.stringify([...allowed, ...others])}) {
      const script = document.createElement('script');
      script.src = host + '/probe.js';
      document.head.append(script);
      new Image().src = host + '/probe.gif';
      fetch(host + '/probe').catch(() => {});
    }
    // Clarity's hosts are allowed for scripts, images and connections only: not for style sheets, and never inline.
    const sheet = document.createElement('link');
    sheet.rel = 'stylesheet';
    sheet.href = 'https://www.clarity.ms/probe.css';
    const inline = document.createElement('script');
    inline.textContent = 'window.__inline = true';
    document.head.append(sheet, inline);
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { refused: refused.sort(), inline: window.__inline === true };
  })()`);
  const probes = (host) => [`${host}/probe`, `${host}/probe.gif`, `${host}/probe.js`];
  assert.deepEqual(passed.sort(), allowed.flatMap(probes).sort(), 'what the policy let through');
  const expected = [
    ...others.flatMap((host) => [`connect-src ${host}/probe`, `img-src ${host}/probe.gif`, `script-src-elem ${host}/probe.js`]),
    'style-src-elem https://www.clarity.ms/probe.css',
    'script-src-elem inline',
  ].sort();
  assert.deepEqual(result.refused, expected, 'what the policy refused');
  assert.equal(result.inline, false, 'an inline script does not run');
  page.disconnect();
});

test('a legacy page asks Clarity for the project tag and nothing else', options, async () => {
  for (const legacyPage of legacy.pages.filter((item) => readDist(item.file).includes('vf-analytics.js'))) {
    const pathname = `/${encodeURI(legacyPage.file)}`;
    const page = await browser.open(pathname, { width: 1280, origin: browser.publicUrl });
    await page.sleep(1200);
    // The legacy runtime re-inserts the scripts of <head>, so its pages ask for the tag twice; Clarity ignores the second.
    const asked = [...new Set(page.requests.filter((url) => /clarity/i.test(url)))];
    assert.deepEqual(asked, [CLARITY_TAG], pathname);
    page.disconnect();
  }
});

test('legacy and rebuilt pages report to the same Clarity project', () => {
  if (!legacy.paths.includes('assets')) return;
  assert.ok(readDist('assets/js/vf-analytics.js').includes(`CLARITY_ID: '${CLARITY_PROJECT}',`));
});
