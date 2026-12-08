// Analytics of the rebuilt pages, what loads where: nothing on a local address or inside a frame; on a public
// address Vercel always, Clarity and Google Analytics only after "Allow", each from the hosts the
// Content-Security-Policy lets through and nothing else; one page view per soft navigation; legacy pages report to
// the same Clarity and Google Analytics projects. The stand-ins and helpers: tests/lib/analytics.mjs.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { clickOn } from '../lib/browser.mjs';
import { builtPages, legacy, mayAsk, readDist } from '../lib/site.mjs';
import { CLARITY_TAG, GOOGLE_ID, GOOGLE_TAG, STUBS, analyticsStarted, asked, count, hostsOf, isClarityHost, isGoogleHost, scrolledTo, startAnalyticsBrowser, tagsAsked } from '../lib/analytics.mjs';
import { LEGACY_CONTROL } from '../lib/consent.mjs';
import { QUIET_MS, until } from '../lib/wait.mjs';
import { site } from '../../src/data/site.mjs';

// What the site queues for Clarity and Google Analytics before their scripts arrive (src/scripts/analytics.js).
const QUEUES = `({
  clarity: [...((window.clarity && window.clarity.q) || [])].map((call) => [...call]),
  google: [...(window.dataLayer || [])].map((call) => [...call].map((part) => (part instanceof Date ? 'date' : part))),
})`;
const CLARITY_GRANTED = ['consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' }];
const GOOGLE_START = [['js', 'date'], ['config', GOOGLE_ID, { allow_google_signals: false, allow_ad_personalization_signals: false }]];

let browser;
before(async () => { browser = await startAnalyticsBrowser(); });
after(async () => { await browser?.close(); });

// One test per page for the checks that visit every page: a page that fails is named, and the time limit is a page's.
const options = { timeout: 120000 };

for (const built of builtPages) {
  test(`${built.url}: on a local address a rebuilt page loads no analytics and sends nothing, even after "Allow"`, options, async () => {
    const page = await browser.open(built.url, { width: 1280, inject: STUBS, consent: 'granted' });
    if (built.id === 'art') {
      await clickOn(page, '[data-js="painting"]');
      await page.press('Escape');
      await clickOn(page, '.theme-toggle');
    }
    await scrolledTo(page, 1);
    await page.evaluate('window.__tick(12)');
    await page.sleep(QUIET_MS); // the clicks, the scroll and the clock have been handled: watch for anything sent late
    assert.deepEqual(await page.evaluate('window.__sent'), [], built.url);
    assert.deepEqual(hostsOf(page).filter((host) => !mayAsk(built.id).includes(host)), [new URL(browser.url).host], `${built.url}: only the test server`);
    assert.equal(count(page, site.analyticsScript), 0, built.url);
    assert.deepEqual(page.errors, [], built.url);
    page.disconnect();
  });
}

for (const built of builtPages) {
  test(`${built.url}: on a public address, after "Allow", a rebuilt page contacts its own origin and the documented Clarity and Google hosts only`, options, async () => {
    const page = await browser.open(built.url, { width: 1280, origin: browser.publicUrl, consent: 'granted' });
    await analyticsStarted(page, true, built.url);
    const own = new URL(browser.publicUrl).host;
    assert.deepEqual(hostsOf(page).filter((host) => host !== own && !isClarityHost(host) && !isGoogleHost(host) && !mayAsk(built.id).includes(host)), [], built.url);
    assert.equal(count(page, site.analyticsScript), 1, `${built.url}: Vercel's script, once`);
    assert.equal(count(page, CLARITY_TAG), 1, `${built.url}: the Clarity tag, once`);
    assert.equal(count(page, GOOGLE_TAG), 1, `${built.url}: Google's tag, once`);
    // The queues were set up by the module: Clarity's starts with the consent (analytics granted, ads denied), then
    // the tags of the page; Google's with the configuration, Google signals and ad personalisation off.
    assert.equal(await page.evaluate('typeof window.va + " " + typeof window.clarity + " " + typeof window.gtag'), 'function function function', built.url);
    const queues = await page.evaluate(QUEUES);
    assert.deepEqual(queues.clarity[0], CLARITY_GRANTED, built.url);
    // A story also reports that it was opened (story_open); its feature starts before the page's tags are set.
    const story = built.id.startsWith('story-') ? built.id.slice('story-'.length) : null;
    assert.deepEqual(queues.clarity.slice(1).map((call) => call.slice(0, 2).join(' ')), [...(story ? ['event story_open'] : []), 'set page', 'set theme', 'set lang'], built.url);
    assert.deepEqual(queues.google, [...GOOGLE_START, ...(story ? [['event', 'story_open', { story }]] : [])], built.url);
    assert.equal(await page.evaluate(`window['ga-disable-${GOOGLE_ID}']`), false, built.url);
    assert.deepEqual(page.errors.filter((error) => !error.includes('clarity.ms') && !error.includes('googletagmanager.com') && !mayAsk(built.id).some((host) => error.includes(host))), [], built.url);
    page.disconnect();
  });
}

for (const built of builtPages) {
  test(`${built.url}: on a public address, before an answer and after "Don’t allow", a rebuilt page loads only Vercel`, options, async () => {
    for (const consent of [undefined, 'denied']) {
      const page = await browser.open(built.url, { width: 1280, origin: browser.publicUrl, consent });
      const where = `${built.url}, ${consent || 'no answer'}`;
      await analyticsStarted(page, false, where);
      assert.deepEqual(hostsOf(page).filter((host) => !mayAsk(built.id).includes(host)), [new URL(browser.publicUrl).host], `${where}: only the site's own origin`);
      assert.equal(count(page, site.analyticsScript), 1, where);
      assert.equal(await page.evaluate('typeof window.clarity + " " + typeof window.gtag + " " + typeof window.dataLayer'), 'undefined undefined undefined', where);
      assert.equal(await page.evaluate('document.cookie'), '', `${where}: no cookies`);
      page.disconnect();
    }
  });
}

test('inside a frame a rebuilt page loads no analytics', options, async () => {
  const page = await browser.open('/framed.html', { width: 1280, origin: browser.publicUrl, consent: 'granted' });
  // Loaded: its module scripts have run, so had they started anything, it would be asked for in the quiet while.
  await until(page, 'document.querySelector("iframe").contentDocument?.readyState === "complete"');
  await page.sleep(QUIET_MS);
  assert.ok(page.requests.some((url) => new URL(url).pathname === '/art.html'), 'the framed page loaded');
  assert.equal(count(page, site.analyticsScript), 0);
  assert.equal(count(page, CLARITY_TAG), 0);
  assert.equal(count(page, GOOGLE_TAG), 0);
  page.disconnect();
});

test('soft navigation: each swap is one page view for Vercel and one set of page tags for Clarity; the scripts load once', options, async () => {
  const page = await browser.open('/art.html', { width: 1280, origin: browser.publicUrl, consent: 'granted' });
  await until(page, 'Array.isArray(window.__views)'); // Vercel's stand-in has run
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
  assert.equal(count(page, GOOGLE_TAG), 1, "Google's tag is not loaded again");
  // Google Analytics counts the history changes itself (enhanced measurement): the site adds no page_view of its own,
  // so each change is one page view there too.
  const google = (await page.evaluate(QUEUES)).google;
  assert.deepEqual(google.slice(0, 2), GOOGLE_START);
  assert.deepEqual(google.slice(2).map((call) => call.slice(0, 2).join(' ')), ['event lang_toggle'], 'no page_view and no second config');
  page.disconnect();
});

// Host → what the policy lets it serve: c = connections (fetch, beacons), i = images, s = scripts. Google's guide
// for Google Analytics without Ads features: the tag from www.googletagmanager.com, hits to *.google-analytics.com,
// and connections to *.google.com.
const ALLOWED = {
  'https://www.clarity.ms': 'cis', 'https://k.clarity.ms': 'cis', 'https://c.bing.com': 'cis',
  'https://www.googletagmanager.com': 'cis', 'https://region1.google-analytics.com': 'ci', 'https://www.google.com': 'c',
};
const OTHERS = [
  'https://example.com', 'https://clarity.ms.example.com', 'https://www.bing.com', 'https://clarity.ms',
  'https://googletagmanager.com', 'https://google-analytics.com', 'https://google.com', 'https://www.google.com.example.com',
];
const PROBES = { c: ['connect-src', '/probe'], i: ['img-src', '/probe.gif'], s: ['script-src-elem', '/probe.js'] };

test('the Content-Security-Policy lets the Clarity and Google hosts through where documented and blocks every other host', options, async () => {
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
  const hosts = { ...ALLOWED, ...Object.fromEntries(OTHERS.map((host) => [host, ''])) };
  const result = await page.evaluate(`(async () => {
    const refused = [];
    document.addEventListener('securitypolicyviolation', (event) => refused.push(event.effectiveDirective + ' ' + event.blockedURI));
    for (const host of ${JSON.stringify(Object.keys(hosts))}) {
      const script = document.createElement('script');
      script.src = host + '/probe.js';
      document.head.append(script);
      new Image().src = host + '/probe.gif';
      fetch(host + '/probe').catch(() => {});
    }
    // The hosts are allowed for scripts, images and connections only: not for style sheets, and never inline.
    const sheet = document.createElement('link');
    sheet.rel = 'stylesheet';
    sheet.href = 'https://www.googletagmanager.com/probe.css';
    const inline = document.createElement('script');
    inline.textContent = 'window.__inline = true';
    document.head.append(sheet, inline);
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { refused: refused.sort(), inline: window.__inline === true };
  })()`);
  const probes = Object.entries(hosts).flatMap(([host, kinds]) => Object.entries(PROBES).map(([kind, [directive, file]]) => ({ ok: kinds.includes(kind), url: host + file, directive })));
  assert.deepEqual(passed.sort(), probes.filter((probe) => probe.ok).map((probe) => probe.url).sort(), 'what the policy let through');
  const expected = [
    ...probes.filter((probe) => !probe.ok).map((probe) => `${probe.directive} ${probe.url}`),
    'style-src-elem https://www.googletagmanager.com/probe.css',
    'script-src-elem inline',
  ].sort();
  assert.deepEqual(result.refused, expected, 'what the policy refused');
  assert.equal(result.inline, false, 'an inline script does not run');
  page.disconnect();
});

const legacyWithAnalytics = legacy.pages.filter((item) => readDist(item.file).includes('vf-analytics.js'));
/**
 * The Clarity and Google addresses a legacy page asked for, once each, sorted. After "Allow" it waits for both tags;
 * before, for the kit's Privacy control in the footer. Then a quiet while, in which anything more would be asked for.
 */
async function askedByLegacyPage(legacyPage, consent) {
  const pathname = `/${encodeURI(legacyPage.file)}`;
  const page = await browser.open(pathname, { width: 1280, origin: browser.publicUrl, consent });
  if (consent === 'granted') {
    await tagsAsked(page, legacyPage.file);
  } else {
    await until(page, `${LEGACY_CONTROL} === 1`);
    await page.sleep(QUIET_MS);
  }
  // The legacy runtime re-inserts the scripts of <head>; the loader runs once (assets/js/vf-analytics.js).
  const result = asked(page);
  page.disconnect();
  return result;
}

const noLegacy = { ...options, skip: !legacyWithAnalytics.length && 'no legacy page left' };
test('a legacy page asks Clarity and Google for nothing before "Allow"', noLegacy, async () => {
  for (const legacyPage of legacyWithAnalytics) assert.deepEqual(await askedByLegacyPage(legacyPage), [], legacyPage.file);
});

test('after "Allow" a legacy page asks Clarity and Google for the project tags and nothing else', noLegacy, async () => {
  for (const legacyPage of legacyWithAnalytics) assert.deepEqual(await askedByLegacyPage(legacyPage, 'granted'), [CLARITY_TAG, GOOGLE_TAG].sort(), legacyPage.file);
});

test('legacy and rebuilt pages report to the same Clarity and Google Analytics projects', { skip: noLegacy.skip }, () => {
  const loader = readDist('assets/js/vf-analytics.js');
  for (const address of [site.analyticsScript, CLARITY_TAG, GOOGLE_TAG]) assert.ok(loader.includes(JSON.stringify(address)), address);
});
