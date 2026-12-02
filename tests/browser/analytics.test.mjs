// Analytics of the rebuilt pages: Vercel Web Analytics and Microsoft Clarity, with the custom events of the
// legacy pages. The tests reach the site through a host name that looks public (Chrome maps it to the test
// server), because nothing is loaded or sent on a local address. Both services are stubbed: Chrome is told
// to refuse every https address, Vercel's script is replaced by a counter of page views, and window.va and
// window.clarity record what the site hands them.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { clickOn, startBrowser, tapOn } from '../lib/browser.mjs';
import { builtPages, legacy, readDist } from '../lib/site.mjs';
import { site } from '../../src/data/site.mjs';

const PUBLIC_HOST = 'vladfilon.test';
const CLARITY_TAG = site.clarityTag;
const CLARITY_PROJECT = CLARITY_TAG.split('/').pop();
// The hosts of the Content-Security-Policy: https://*.clarity.ms and https://c.bing.com.
const isClarityHost = (host) => host.endsWith('.clarity.ms') || host === 'c.bing.com';

// Counts page views the way Vercel's script documents: on load, on history.pushState and on Back / Forward.
const VERCEL_STAND_IN = `(() => {
  const views = (window.__views = []);
  const count = () => views.push(location.pathname);
  const pushState = history.pushState;
  history.pushState = function (...args) { pushState.apply(this, args); count(); };
  addEventListener('popstate', count);
  count();
})();
`;
const overrides = new Map([
  [site.analyticsScript, VERCEL_STAND_IN],
  ['/framed.html', '<!doctype html><title>Frame</title><iframe src="/art.html" width="900" height="700"></iframe>'],
]);

// Runs before the page's own scripts. window.va and window.clarity record every call with the address it was
// made on; the 5-second clock of the engaged visit is turned by hand with __tick().
const STUBS = `(() => {
  window.__sent = [];
  for (const service of ['va', 'clarity']) window[service] = (...call) => { window.__sent.push({ service, call, at: location.pathname }); };
  const clocks = [];
  const setInterval = window.setInterval;
  const clearInterval = window.clearInterval;
  window.setInterval = (callback, delay, ...rest) => {
    if (delay !== 5000) return setInterval(callback, delay, ...rest);
    const clock = { callback, id: setInterval(() => {}, 1e9), running: true };
    clocks.push(clock);
    return clock.id;
  };
  window.clearInterval = (id) => { for (const clock of clocks) if (clock.id === id) clock.running = false; clearInterval(id); };
  window.__tick = (times) => { for (let i = 0; i < times; i++) for (const clock of clocks) if (clock.running) clock.callback(); };
})()`;

let browser;
before(async () => { browser = await startBrowser({ overrides, publicHost: PUBLIC_HOST }); });
after(async () => { await browser.close(); });

const options = { timeout: 120000 };
const hostsOf = (page) => [...new Set(page.requests.map((url) => new URL(url).host))];
const count = (page, wanted) => page.requests.filter((url) => url === wanted || new URL(url).pathname === wanted).length;

/** Opens a page on the public address with the stubs and hands it to `run`. */
async function watched(pathname, pageOptions, run) {
  const page = await browser.open(pathname, { width: 1280, inject: STUBS, origin: browser.publicUrl, ...pageOptions });
  try { await page.sleep(150); await run(page); } finally { page.disconnect(); }
}

/** What the site sent since the last call: { events: { name: [data, …] }, clarity: { name: times }, tags: { key: value } }. */
async function sent(page) {
  const calls = await page.evaluate('window.__sent.splice(0)');
  const out = { events: {}, clarity: {}, tags: {}, calls };
  for (const { service, call } of calls) {
    if (service === 'va' && call[0] === 'event') (out.events[call[1].name] ||= []).push(call[1].data);
    if (service === 'clarity' && call[0] === 'event') out.clarity[call[1]] = (out.clarity[call[1]] || 0) + 1;
    if (service === 'clarity' && call[0] === 'set') out.tags[call[1]] = call[2];
  }
  return out;
}

/** Exactly these events went out, each once to Vercel (with its data) and once to Clarity (by name). */
function assertEvents(actual, expected, message) {
  assert.deepEqual(actual.events, Object.fromEntries(Object.entries(expected).map(([name, data]) => [name, [data]])), message);
  assert.deepEqual(actual.clarity, Object.fromEntries(Object.keys(expected).map((name) => [name, 1])), message);
}

async function until(page, expression, timeout = 8000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    try { if (await page.evaluate(expression)) return; } catch { /* between two documents */ }
    await page.sleep(50);
  }
  throw new Error(`Timed out waiting for: ${expression}`);
}

const scrollToShare = (share) => `(() => { const root = document.documentElement; scrollTo(0, Math.ceil((root.scrollHeight - innerHeight) * ${share})); })()`;

/** Scrolls to the end, so the scroll marks of this page view are used up and a later click reports only itself. */
async function useUpScrollMarks(page) {
  await page.evaluate(scrollToShare(1));
  await page.sleep(150);
  await sent(page);
}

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

test('Paintings: page tags, art_open, theme_toggle and lang_toggle, each once and with the data of the legacy page', options, () => watched('/art.html', {}, async (page) => {
  let got = await sent(page);
  assert.deepEqual(got.tags, { page: 'art', theme: 'light', lang: 'en' });
  assertEvents(got, {}, 'no event on load');
  await useUpScrollMarks(page);

  await clickOn(page, '[data-js="painting"][data-title-en="Mountain River"]');
  await page.press('Escape');
  assertEvents(await sent(page), { art_open: { painting: 'Mountain River' } });

  await clickOn(page, '.theme-toggle');
  await page.sleep(80);
  got = await sent(page);
  assertEvents(got, { theme_toggle: { to: 'dark' } });
  assert.deepEqual(got.tags, { theme: 'dark' });

  await clickOn(page, '.lang-switch');
  await until(page, 'location.pathname === "/uk/art.html" && document.documentElement.lang === "uk"');
  got = await sent(page);
  assertEvents(got, { lang_toggle: { to: 'ua' } });
  // The event belongs to the page that was left; the tags were sent on the new address, for Clarity's new page.
  assert.deepEqual(got.calls.filter(({ call }) => call[0] === 'event').map(({ at }) => at), ['/art.html', '/art.html']);
  assert.deepEqual(got.calls.filter(({ call }) => call[0] === 'set').map(({ call, at }) => `${at} ${call[1]}=${call[2]}`), ['/uk/art.html page=art', '/uk/art.html theme=dark', '/uk/art.html lang=ua']);

  // On the Ukrainian page a painting is still reported by its English name.
  await useUpScrollMarks(page);
  await clickOn(page, '[data-js="painting"][data-title-en="After Munch — The Scream"]');
  await page.press('Escape');
  assertEvents(await sent(page), { art_open: { painting: 'After Munch — The Scream' } });
}));

test('Paintings: every painting carries the name the legacy page reported', () => {
  const names = (file) => [...readDist(file).matchAll(/data-title-en="([^"]*)"/g)].map((match) => match[1].replace('&amp;', '&')).sort();
  const expected = ['After Janiaczyk — Blue Shutters', 'After Munch — The Scream', 'Autumn by the Water', 'Chicago, Looking Up', 'Flamingo in the City', 'Gloomy Day', 'Mountain River', 'Open Water Swimmers — self-portrait', 'Sea Stacks & Gorse', 'Winter Pines'];
  assert.deepEqual(names('art.html'), expected);
  assert.deepEqual(names('uk/art.html'), expected);
});

test('Paintings: scroll_depth at 25, 50, 75 and read_complete at 90, once per page view', options, () => watched('/art.html', {}, async (page) => {
  await sent(page);
  await page.evaluate(scrollToShare(0.3));
  await page.sleep(150);
  assertEvents(await sent(page), { scroll_depth: { percent: 25, page: 'art' } });

  await page.evaluate(scrollToShare(1));
  await page.sleep(150);
  let got = await sent(page);
  assert.deepEqual(got.events, { scroll_depth: [{ percent: 50, page: 'art' }, { percent: 75, page: 'art' }], read_complete: [{ page: 'art' }] });
  assert.deepEqual(got.clarity, { scroll_depth: 2, read_complete: 1 });

  await page.evaluate(scrollToShare(0));
  await page.sleep(100);
  await page.evaluate(scrollToShare(1));
  await page.sleep(150);
  assertEvents(await sent(page), {}, 'nothing twice on the same page view');

  // A soft navigation is a new page view: the marks count again, from the top.
  await page.evaluate(scrollToShare(0));
  await clickOn(page, '.lang-switch');
  await until(page, 'location.pathname === "/uk/art.html"');
  await page.sleep(200);
  got = await sent(page);
  assert.deepEqual(Object.keys(got.events), ['lang_toggle'], 'the swap itself reports no depth');
  await page.evaluate(scrollToShare(0.55));
  await page.sleep(150);
  got = await sent(page);
  assert.deepEqual(got.events, { scroll_depth: [{ percent: 25, page: 'art' }, { percent: 50, page: 'art' }] });
}));

test('engaged_45s: after 45 seconds with the tab visible, once per visit', options, () => watched('/art.html', {}, async (page) => {
  await sent(page);
  await page.evaluate('window.__tick(8)');
  assertEvents(await sent(page), {}, '40 seconds are not enough');
  await page.evaluate(`Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' }); window.__tick(3)`);
  assertEvents(await sent(page), {}, 'a hidden tab does not count');
  await page.evaluate(`delete document.visibilityState; window.__tick(1)`);
  assertEvents(await sent(page), { engaged_45s: { page: 'art' } });
  await page.evaluate('window.__tick(12)');
  await clickOn(page, '.lang-switch');
  await until(page, 'location.pathname === "/uk/art.html"');
  await page.evaluate('window.__tick(12)');
  assert.deepEqual((await sent(page)).events.engaged_45s, undefined, 'not a second time, also after a soft navigation');
}));

test('the phone menu: its theme and language controls report the same events', options, () => watched('/art.html', { width: 390 }, async (page) => {
  await sent(page);
  await tapOn(page, '[data-js="menu-button"]');
  await page.sleep(250);
  await tapOn(page, '.phone-menu [data-js="theme-toggle"]');
  await page.sleep(80);
  assertEvents(await sent(page), { theme_toggle: { to: 'dark' } });
  await tapOn(page, '.phone-menu [data-js="language-switch"]');
  await until(page, 'location.pathname === "/uk/art.html"');
  assertEvents(await sent(page), { lang_toggle: { to: 'ua' } });
}));

test('the 404 page: tagged with the missing address, engaged_45s after 45 seconds', options, async () => {
  await watched('/no-such-page', {}, async (page) => {
    assert.deepEqual((await sent(page)).tags, { page: 'no-such-page', theme: 'light', lang: 'en' });
    await page.evaluate('window.__tick(9)');
    assertEvents(await sent(page), { engaged_45s: { page: 'no-such-page' } });
  });
  await watched('/uk/nothing/here.html', { theme: 'dark' }, async (page) => {
    const got = await sent(page);
    assert.deepEqual(got.tags, { page: 'nothing/here', theme: 'dark', lang: 'ua' });
    assertEvents(got, {});
  });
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
