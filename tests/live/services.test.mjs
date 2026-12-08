// Once a month (.github/workflows/monthly.yml), not in `npm test`, because it needs the internet: the built site with
// the REAL scripts of Microsoft Clarity and Google Analytics, fetched from their servers. Their data requests
// (Clarity's /collect, Google's /g/collect and anything else) are answered here with an empty 204: nothing reaches
// Microsoft or Google. The other tests stub both services; only this one sees a change in their code. It fails when
// - anything goes to Clarity or Google before "Allow", or a cookie of theirs or of another domain is there;
// - after "Don't allow", Clarity gets more than two uploads in the first second (a regular one, collected before the
//   answer, and the last one, sent by the stop), anything later, or an event recorded after the click in either
//   (tests/lib/clarity.mjs reads both); or Google anything but one batch (one /g/collect, with what was recorded
//   before the answer: see docs/architecture.md, "Consent") within 10 s, also after a soft navigation and Back;
// - a cookie of theirs on the site's host, or Clarity's tab id, stays after "Don't allow";
// - after "Allow", a cookie of another domain appears that is not one of Microsoft's own (below), or MUID on the
//   site's host; or the page asks a host other than its own, Clarity's, Google's and the two the Privacy text names
//   for the home page's distance from Dublin (ipwho.is, get.geojs.io);
// - the console shows a warning or an error, but Clarity's own exception of an upload that its stop caught (never
//   sent; tests/lib/clarity.mjs, isStoppedUpload): it is counted and printed at the end.
// Microsoft's own cookies that its cookie page lists (CLID, MUID, ANONCHK, MR, SM), on Microsoft's domains, and the
// requests to c.clarity.ms and c.bing.com (the MUID sync pixel of Clarity's tag) are accepted after "Allow" (Vlad,
// 2026-12-03). On GitHub's runner in the USA Clarity's tag sets CLID and asks c.clarity.ms/c.gif; in Ireland neither
// happens. The Privacy text says that after "Allow" Microsoft may set its own cookies outside this site. The site
// cannot delete them, so they may stay after "Don't allow". Two lines at the end of the log say which ones appeared.
// So that a run where their scripts never started cannot pass, it also waits for a recording and a page view after
// "Allow", and for a recording again after "Allow" in Privacy. Microsoft's tag server sometimes answers 400: then the
// page is opened again from the start, with no cookies, at most 3 tries in all, and one log line each time. That is
// waiting for their server; a check of the site's own behaviour that fails is never tried again.
// When a check about their requests fails, its message says what happened on the page: each request to Clarity or
// Google (host and path), each of their answers with an error status, and each step, in ms since the page was opened,
// then the console's warnings and errors.

import { test, before, beforeEach, after } from 'node:test';
import assert from 'node:assert/strict';
import { CLARITY_TAG, analyticsStarted, isClarityHost, isGoogleHost, startAnalyticsBrowser } from '../lib/analytics.mjs';
import { BANNER_OPEN, wheel } from '../lib/consent.mjs';
import { NOTE_MOMENT, watchMoments } from '../lib/browser.mjs';
import { brokenAfterAnswer, isStoppedUpload, isUpload as isRecording, uploadsSince, watchUploads } from '../lib/clarity.mjs';
import { until } from '../lib/wait.mjs';

// Their scripts, fetched for real. Everything else on https is answered by the stand-in.
const SCRIPTS = /^https:\/\/(www\.clarity\.ms\/tag\/|scripts\.clarity\.ms\/|www\.googletagmanager\.com\/gtag\/js)/;
// The hosts of the MUID sync pixel (`c.clarity.ms/c.gif` in Clarity's tag).
const PIXEL_HOSTS = ['c.clarity.ms', 'c.bing.com'];
// How long the page is watched for what must not happen, with a visitor moving the mouse and scrolling. After
// "Don't allow" longer than Google's batch may take (GOOGLE_BATCH_MS), so the time after it is watched too.
const WATCH_S = { beforeAnswer: 3, afterWithdrawal: 15, afterNavigation: 5 };
// After "Don't allow", the time in which Google may still send its one batch (Vlad, 3 Dec 2026).
const GOOGLE_BATCH_MS = 10000;
// Tries of a page whose Clarity tag Microsoft's server answers with 400 (see above).
const TAG_TRIES = 3;
// The IP location services the Privacy text names (its location row), asked by the home page.
const LOCATION_HOSTS = ['ipwho.is', 'get.geojs.io'];

// Microsoft's own cookies that its cookie page lists, on Microsoft's domains: accepted after "Allow" only (see above).
const MICROSOFT_COOKIES = ['CLID', 'MUID', 'ANONCHK', 'MR', 'SM'];
const bare = (domain) => domain.replace(/^\./, '');
const isMicrosofts = (cookie) => MICROSOFT_COOKIES.includes(cookie.name) && /(^|\.)(clarity\.ms|bing\.com)$/.test(bare(cookie.domain));
// Per test: Microsoft's cookies and the pixel requests seen after "Allow", for the two lines at the end.
const microsoft = {};
// Per test: how often Clarity's script threw in an upload its own stop had caught (accepted, see above).
const stoppedUploads = [];

let browser;
before(async () => { browser = await startAnalyticsBrowser(); });
/** No cookie at all, so one page's cookies never show up in the next one's "before Allow". */
async function clearCookies() {
  const page = await browser.open('/robots.txt', { origin: browser.publicUrl });
  await page.send('Network.clearBrowserCookies');
  page.disconnect();
}
beforeEach(clearCookies);
after(async () => {
  const list = (kind) => Object.entries(microsoft).map(([where, seen]) => `${where} ${[...seen[kind]].sort().join(', ') || 'none'}`).join('; ');
  if (Object.keys(microsoft).length) {
    console.log(`Microsoft's own cookies after "Allow": ${list('cookies')}.`);
    console.log(`Requests to c.clarity.ms or c.bing.com after "Allow": ${list('pixel')}.`);
  }
  if (stoppedUploads.length) console.log(`Clarity's script threw in an upload its own stop had caught (that upload is never sent): ${stoppedUploads.join('; ')}.`);
  await browser?.close();
});

/** Instead of refusing every https address (the other tests): their scripts pass, their data requests get a 204. */
const answerServices = (origin) => async (page) => {
  const allow = [{ name: 'Access-Control-Allow-Origin', value: origin }, { name: 'Access-Control-Allow-Credentials', value: 'true' }];
  page.on(({ method, params }) => {
    if (method !== 'Fetch.requestPaused') return;
    const answer = SCRIPTS.test(params.request.url)
      ? page.send('Fetch.continueRequest', { requestId: params.requestId })
      : page.send('Fetch.fulfillRequest', { requestId: params.requestId, responseCode: 204, responseHeaders: allow });
    answer.catch(() => { /* the page has gone on */ });
  });
  await page.send('Fetch.enable', { patterns: [{ urlPattern: 'https://*' }] });
};

/** An exception as Chrome reports it, with its script's address when the report carries no stack of its own. */
function thrown(details) {
  const text = details.exception?.description || details.text;
  const script = details.url || details.stackTrace?.callFrames?.[0]?.url || '';
  return script && !text.includes('://') ? `${text} (${script})` : text;
}

/** Console warnings and errors, uncaught exceptions and the browser's own warnings, as they come. */
function watchConsole(page) {
  const notes = [];
  page.on(({ method, params }) => {
    if (method === 'Runtime.consoleAPICalled' && ['warning', 'error'].includes(params.type)) notes.push(`console.${params.type}: ${params.args.map((arg) => arg.value ?? arg.description).join(' ')}`);
    if (method === 'Runtime.exceptionThrown') notes.push(`exception: ${thrown(params.exceptionDetails)}`);
    if (method === 'Log.entryAdded' && ['warning', 'error'].includes(params.entry.level)) notes.push(`${params.entry.source} ${params.entry.level}: ${params.entry.text} ${params.entry.url || ''}`.trim());
  });
  return notes;
}

/** A visitor for `seconds`: the mouse moves and the wheel turns every second. Stops early once `done()` is true. */
async function visitor(page, seconds, done = () => false) {
  for (let i = 0; i < seconds && !done(); i++) {
    await page.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 200 + (i % 5) * 90, y: 300 + (i % 3) * 40 });
    await page.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 12, y: 450, deltaX: 0, deltaY: i % 2 ? -250 : 250 });
    await page.sleep(1000);
  }
  return done();
}

const hostOf = (url) => new URL(url).host;
const short = (url) => { const { host, pathname } = new URL(url); return host + pathname; };
const isTheirs = (url) => isClarityHost(hostOf(url)) || isGoogleHost(hostOf(url));
const isPageView = (url) => /google-analytics\.com$/.test(hostOf(url)) && new URL(url).pathname.endsWith('/collect');

/**
 * What the page keeps now. theirs: every cookie of the site's host (the site sets none of its own, so each one is
 * Clarity's or Google's, whatever its name) and Clarity's tab id; foreign: any cookie of another host, or MUID,
 * except Microsoft's own cookies once the visitor has said "Allow" (`allowed`).
 */
async function kept(page, host, allowed = false) {
  const { cookies } = await page.send('Network.getAllCookies');
  const own = (cookie) => bare(cookie.domain) === host;
  return {
    theirs: [...cookies.filter(own).map((cookie) => cookie.name), ...(await page.evaluate("sessionStorage.getItem('_cltk') ? ['_cltk'] : []"))].sort(),
    foreign: cookies.filter((cookie) => (!own(cookie) || cookie.name === 'MUID') && !(allowed && isMicrosofts(cookie))).map((cookie) => `${cookie.domain} ${cookie.name}`),
  };
}

/** Adds Microsoft's cookies and the pixel requests the page has now to the lines at the end. */
async function noteMicrosoft({ page, name }) {
  const seen = (microsoft[name] ||= { cookies: new Set(), pixel: new Set() });
  for (const cookie of (await page.send('Network.getAllCookies')).cookies.filter(isMicrosofts)) seen.cookies.add(`${bare(cookie.domain)} ${cookie.name}`);
  for (const url of page.requests.filter((address) => PIXEL_HOSTS.includes(hostOf(address)))) seen.pixel.add(short(url));
}

/**
 * Keeps what happens on the page for a failure message (see above): `page.mark(what)` adds an answer or a step,
 * `page.story()` gives it all. The latest 60 lines are kept.
 */
function track(page, notes) {
  const start = Date.now();
  const lines = [];
  const at = (text) => lines.push(`${String(Date.now() - start).padStart(6)} ms  ${text}`);
  page.timed = []; // their requests with the time they were made, for the check of Google after "Don't allow"
  page.on(({ method, params }) => {
    if (method === 'Network.requestWillBeSent' && isTheirs(params.request.url)) {
      page.timed.push({ at: Date.now(), url: params.request.url });
      at(short(params.request.url));
    }
    if (method === 'Network.responseReceived' && isTheirs(params.response.url) && params.response.status >= 400) at(`${short(params.response.url)} answered ${params.response.status}`);
  });
  page.mark = (what) => at(`-- ${what}`);
  page.story = () => ['What happened on the page:', ...lines.slice(-60), ...(notes.length ? notes : ['(no console warning or error)'])].join('\n    ');
}

/** The visible control, then a click on it. */
const click = (page, selector) => page.evaluate(`[...document.querySelectorAll(${JSON.stringify(selector)})].find((el) => el.getClientRects().length > 0).click()`);

/**
 * "Allow" or "Don't allow" in the Privacy panel, which then closes. Returns the moment the page handled the click, as
 * the page itself noted it (watchMoments): where its requests stood (`from`) and the time (`at`).
 */
async function answerInPrivacy(page, choice) {
  await click(page, 'footer [data-js="privacy-open"]');
  const button = `[data-js="consent-choice"][data-choice="${choice}"]`;
  await until(page, `[...document.querySelectorAll('${button}')].some((el) => el.getClientRects().length > 0)`);
  page.mark(`${choice === 'granted' ? '"Allow"' : '"Don\'t allow"'} in Privacy`);
  await page.evaluate(`(() => { const button = [...document.querySelectorAll(${JSON.stringify(button)})].find((el) => el.getClientRects().length > 0); ${NOTE_MOMENT}; button.click(); })()`);
  const clicked = page.moments.at(-1);
  await until(page, `JSON.parse(localStorage.getItem('vf-consent')).choice === '${choice}'`);
  await page.evaluate("document.querySelector('dialog.privacy[open]')?.close()");
  await until(page, "![...document.querySelectorAll('dialog.privacy')].some((el) => el.getClientRects().length > 0)");
  return clicked;
}

/**
 * One try: the page on the public address with no answer, watched before "Allow", then "Allow" in the banner and a
 * visitor until Clarity records and Google counts the page view, or Microsoft's tag server answers 400 (`refused`).
 */
async function openAndAllow(pathname) {
  const host = new URL(browser.publicUrl).hostname;
  const page = await browser.open(pathname, { origin: browser.publicUrl, network: answerServices(browser.publicUrl) });
  const notes = watchConsole(page);
  track(page, notes);
  await watchMoments(page);
  watchUploads(page);
  const visit = { page, notes, host, name: pathname === '/' ? 'home' : 'Paintings', refused: false };
  page.on(({ method, params }) => {
    if (method === 'Network.responseReceived' && params.response.url.startsWith(CLARITY_TAG) && params.response.status === 400) visit.refused = true;
  });
  await analyticsStarted(page, false, pathname);
  await visitor(page, WATCH_S.beforeAnswer);
  await wheel(page);
  await until(page, BANNER_OPEN);
  await visitor(page, WATCH_S.beforeAnswer);
  assert.deepEqual(page.requests.filter(isTheirs), [], `${pathname}: nothing goes to Clarity or Google before "Allow"\n    ${page.story()}`);
  assert.deepEqual(await kept(page, host), { theirs: [], foreign: [] }, `${pathname}: no cookie of theirs before "Allow"`);
  page.mark('"Allow" in the banner');
  await click(page, 'dialog.consent [data-js="consent-answer"][data-choice="granted"]');
  await visitor(page, 30, () => visit.refused || (page.requests.some(isRecording) && page.requests.some(isPageView)));
  return visit;
}

/**
 * The page up to "Allow" (openAndAllow). When Microsoft's tag server answers 400, the page is opened again from the
 * start with no cookies, at most TAG_TRIES tries in all, with one log line each time; after the last, the test fails.
 */
async function allowed(pathname) {
  for (let attempt = 1; ; attempt++) {
    const visit = await openAndAllow(pathname);
    const { page } = visit;
    if (!visit.refused) {
      await noteMicrosoft(visit);
      const seen = `Clarity recorded: ${page.requests.some(isRecording) ? 'yes' : 'no'}; Google counted the page view: ${page.requests.some(isPageView) ? 'yes' : 'no'}`;
      assert.ok(page.requests.some(isRecording) && page.requests.some(isPageView), `${pathname}: after "Allow", Clarity records and Google counts the page view (their scripts ran). ${seen}.\n    ${page.story()}`);
      return visit;
    }
    console.log(`Clarity's tag answered 400 on ${pathname} (try ${attempt} of ${TAG_TRIES})${attempt < TAG_TRIES ? ': opening the page again.' : '.'}`);
    assert.ok(attempt < TAG_TRIES, `${pathname}: Microsoft's tag server answered 400 in all ${TAG_TRIES} tries (${CLARITY_TAG}), so Clarity never started. That is their server, not the site: re-run the job later.\n    ${page.story()}`);
    await page.send('Page.navigate', { url: 'about:blank' });
    page.disconnect();
    await clearCookies();
  }
}

/**
 * "Don't allow" in Privacy, then a visitor (and `more`, a navigation): from the click on, Clarity gets nothing that
 * was recorded after it (brokenAfterAnswer), Google at most one batch within GOOGLE_BATCH_MS and then nothing, and
 * nothing of theirs is kept on the site's host (Microsoft's own cookies may stay: see above).
 */
async function withdrawn(visit, where, more = async () => {}) {
  const { page, host } = visit;
  const answered = await answerInPrivacy(page, 'denied');
  const { from, at } = answered;
  await visitor(page, WATCH_S.afterWithdrawal);
  await more();
  await noteMicrosoft(visit);
  const other = page.requests.slice(from).filter((url) => isClarityHost(hostOf(url)) && !isRecording(url)).map((url) => `a request to ${short(url)}`);
  const broken = [...other, ...brokenAfterAnswer(uploadsSince(page, answered), at)];
  assert.ok(broken.length === 0, `${where}: after "Don't allow" Clarity sends nothing recorded after the answer: at most a regular upload and its last one, in the first second; got ${broken.join('; ')}\n    ${page.story()}`);
  const google = page.timed.filter((request) => request.at >= at && isGoogleHost(hostOf(request.url))).map((request) => ({ url: short(request.url), ms: request.at - at }));
  const oneBatch = google.length === 0 || (google.length === 1 && google[0].url.endsWith('/g/collect') && google[0].ms <= GOOGLE_BATCH_MS);
  assert.ok(oneBatch, `${where}: after "Don't allow", Google sends at most one batch (one /g/collect) within ${GOOGLE_BATCH_MS / 1000} s, then nothing; got ${google.map((request) => `${request.url} after ${request.ms} ms`).join(', ')}\n    ${page.story()}`);
  assert.deepEqual(await kept(page, host, true), { theirs: [], foreign: [] }, `${where}: nothing of theirs kept after "Don't allow"`);
}

/** "Allow" again in Privacy: Clarity records again. Then "Don't allow" once more: nothing kept. */
async function allowedAgain(visit, where) {
  const { from } = await answerInPrivacy(visit.page, 'granted');
  const again = await visitor(visit.page, 30, () => visit.page.requests.slice(from).some(isRecording));
  assert.ok(again, `${where}: Clarity records again after "Allow" in Privacy\n    ${visit.page.story()}`);
  await withdrawn(visit, `${where}, "Don't allow" once more`);
}

/** The page asked its own host, Clarity's, Google's and the location services only; the console stayed clean. */
async function nothingForeign(visit, where) {
  await noteMicrosoft(visit);
  const hosts = new Set(visit.page.requests.filter((url) => /^https?:/.test(url)).map((url) => new URL(url).hostname));
  const others = [...hosts].filter((name) => name !== visit.host && !isClarityHost(name) && !isGoogleHost(name) && !LOCATION_HOSTS.includes(name));
  assert.deepEqual(others, [], `${where}: the page asks its own host, Clarity's, Google's and the location services the Privacy text names only`);
  const own = visit.notes.filter(isStoppedUpload).length;
  if (own) stoppedUploads.push(`${where} ${own}`);
  assert.deepEqual(visit.notes.filter((note) => !isStoppedUpload(note)), [], `${where}: no console warning or error`);
}

test('Paintings: Clarity and Google start after "Allow" only, and "Don\'t allow" stops them, also across a soft navigation and Back', { timeout: 240000 }, async () => {
  const visit = await allowed('/art.html');
  const navigate = async () => {
    visit.page.mark('to /uk/art.html (soft navigation)');
    await click(visit.page, '.lang-switch');
    await until(visit.page, "location.pathname === '/uk/art.html'");
    await visitor(visit.page, WATCH_S.afterNavigation);
    visit.page.mark('Back');
    await visit.page.evaluate('history.back()');
    await until(visit.page, "location.pathname === '/art.html' && document.documentElement.lang === 'en'");
    await visitor(visit.page, WATCH_S.afterNavigation);
  };
  await withdrawn(visit, 'Paintings', navigate);
  await allowedAgain(visit, 'Paintings');
  await nothingForeign(visit, 'Paintings');
});

test('the home page: the same, across a soft navigation to Paintings and Back', { timeout: 240000 }, async () => {
  const visit = await allowed('/');
  const navigate = async () => {
    visit.page.mark('to /art.html (soft navigation)');
    await click(visit.page, '.site-nav__link[href="/art.html"]');
    await until(visit.page, "location.pathname === '/art.html' && document.querySelector('.art-hero') !== null");
    await visitor(visit.page, WATCH_S.afterNavigation);
    visit.page.mark('Back');
    await visit.page.evaluate('history.back()');
    await until(visit.page, "location.pathname === '/' && document.querySelector('[data-js=\"work\"]') !== null");
    await visitor(visit.page, WATCH_S.afterNavigation);
  };
  await withdrawn(visit, 'home', navigate);
  await allowedAgain(visit, 'home');
  await nothingForeign(visit, 'home');
});
