// Once a month (.github/workflows/monthly.yml), not in `npm test`, because it needs the internet: the built site with
// the REAL scripts of Microsoft Clarity and Google Analytics, fetched from their servers. Their data requests
// (Clarity's /collect, Google's /g/collect and anything else) are answered here with an empty 204: nothing reaches
// Microsoft or Google. The other tests stub both services; only this one sees a change in their code. It fails when
// - anything goes to Clarity or Google before "Allow";
// - more than one Clarity request follows "Don't allow" (the stop sends what was recorded before the answer), also
//   after a soft navigation and Back;
// - a cookie of theirs, or Clarity's tab id, stays after "Don't allow";
// - a cookie of another domain or MUID appears, or the page asks a host that sets MUID (c.clarity.ms, c.bing.com).
//   One cookie of another domain is accepted, and only after "Allow": CLID on www.clarity.ms, set by Clarity's tag
//   request on GitHub's runner in the USA (never in Ireland). The Privacy text says that Microsoft may set its own
//   cookies outside this site after "Allow"; a new one means a person checks that the text is still true. A line in
//   the log says whether CLID appeared, so the runs show where it is set;
// - the console shows a warning or an error.
// So that a run where their scripts never started cannot pass, it also waits for a recording and a page view after
// "Allow", and for a recording again after "Allow" in Privacy.
// When a check about their requests fails, its message says what happened on the page: each request to Clarity or
// Google (host and path) and each answer, in ms since the page was opened, then the console's warnings and errors.
// The runs on GitHub's runner differ from the ones here, and this is how they can be read.

import { test, before, beforeEach, after } from 'node:test';
import assert from 'node:assert/strict';
import { analyticsStarted, isClarityHost, isGoogleHost, startAnalyticsBrowser } from '../lib/analytics.mjs';
import { BANNER_OPEN, wheel } from '../lib/consent.mjs';
import { until } from '../lib/wait.mjs';

// Their scripts, fetched for real. Everything else on https is answered by the stand-in.
const SCRIPTS = /^https:\/\/(www\.clarity\.ms\/tag\/|scripts\.clarity\.ms\/|www\.googletagmanager\.com\/gtag\/js)/;
const MUID_HOSTS = ['c.clarity.ms', 'c.bing.com'];
// How long the page is watched for what must not happen, with a visitor moving the mouse and scrolling.
const WATCH_S = { beforeAnswer: 3, afterWithdrawal: 10, afterNavigation: 5 };

// Microsoft's own cookie from Clarity's tag request, accepted after "Allow" only (see above).
const isClid = (cookie) => cookie.domain.replace(/^\./, '') === 'www.clarity.ms' && cookie.name === 'CLID';
// Per test: whether CLID appeared after "Allow".
const clid = {};

let browser;
before(async () => { browser = await startAnalyticsBrowser(); });
// Every test starts with no cookie at all, so one test's cookies never show up in the next one's "before Allow".
beforeEach(async () => {
  const page = await browser.open('/robots.txt', { origin: browser.publicUrl });
  await page.send('Network.clearBrowserCookies');
  page.disconnect();
});
after(async () => {
  const seen = Object.entries(clid).map(([where, yes]) => `${where} ${yes ? 'yes' : 'no'}`);
  if (seen.length) console.log(`CLID on www.clarity.ms after "Allow": ${seen.join(', ')}.`);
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

/** Console warnings and errors, uncaught exceptions and the browser's own warnings, as they come. */
function watchConsole(page) {
  const notes = [];
  page.on(({ method, params }) => {
    if (method === 'Runtime.consoleAPICalled' && ['warning', 'error'].includes(params.type)) notes.push(`console.${params.type}: ${params.args.map((arg) => arg.value ?? arg.description).join(' ')}`);
    if (method === 'Runtime.exceptionThrown') notes.push(`exception: ${params.exceptionDetails.exception?.description || params.exceptionDetails.text}`);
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
const isTheirs = (url) => isClarityHost(hostOf(url)) || isGoogleHost(hostOf(url));
const isRecording = (url) => isClarityHost(hostOf(url)) && new URL(url).pathname.endsWith('/collect');
const isPageView = (url) => /google-analytics\.com$/.test(hostOf(url)) && new URL(url).pathname.endsWith('/collect');

/**
 * What the page keeps now. theirs: every cookie of the site's host (the site sets none of its own, so each one is
 * Clarity's or Google's, whatever its name) and Clarity's tab id; foreign: any cookie of another host, or MUID,
 * except CLID on www.clarity.ms once the visitor has said "Allow" (`allowed`).
 */
async function kept(page, host, allowed = false) {
  const { cookies } = await page.send('Network.getAllCookies');
  const own = (cookie) => cookie.domain.replace(/^\./, '') === host;
  return {
    theirs: [...cookies.filter(own).map((cookie) => cookie.name), ...(await page.evaluate("sessionStorage.getItem('_cltk') ? ['_cltk'] : []"))].sort(),
    foreign: cookies.filter((cookie) => (!own(cookie) || cookie.name === 'MUID') && !(allowed && isClid(cookie))).map((cookie) => `${cookie.domain} ${cookie.name}`),
  };
}

const hasClid = async (page) => (await page.send('Network.getAllCookies')).cookies.some(isClid);

/**
 * Keeps what happens on the page for a failure message (see above): `page.mark(what)` adds an answer or a step,
 * `page.story()` gives it all. The latest 60 requests and steps are kept.
 */
function track(page, notes) {
  const start = Date.now();
  const lines = [];
  const at = (text) => lines.push(`${String(Date.now() - start).padStart(6)} ms  ${text}`);
  page.on(({ method, params }) => {
    if (method !== 'Network.requestWillBeSent' || !isTheirs(params.request.url)) return;
    const { host, pathname } = new URL(params.request.url);
    at(`${host}${pathname}`);
  });
  page.mark = (what) => at(`-- ${what}`);
  page.story = () => ['What happened on the page:', ...lines.slice(-60), ...(notes.length ? notes : ['(no console warning or error)'])].join('\n    ');
}

/** The visible control, then a click on it. */
const click = (page, selector) => page.evaluate(`[...document.querySelectorAll(${JSON.stringify(selector)})].find((el) => el.getClientRects().length > 0).click()`);

/** "Allow" or "Don't allow" in the Privacy panel (the legacy home page has its own), which then closes. */
async function answerInPrivacy(page, choice) {
  await click(page, 'footer [data-js="privacy-open"], #vf-privacy-open');
  const button = `[data-js="consent-choice"][data-choice="${choice}"]`;
  await until(page, `[...document.querySelectorAll('${button}')].some((el) => el.getClientRects().length > 0)`);
  page.mark(`${choice === 'granted' ? '"Allow"' : '"Don\'t allow"'} in Privacy`);
  await click(page, button);
  await until(page, `JSON.parse(localStorage.getItem('vf-consent')).choice === '${choice}'`);
  await page.evaluate("document.querySelector('dialog.privacy[open]')?.close(); document.querySelector('#vf-privacy-close')?.click()");
  await until(page, "![...document.querySelectorAll('dialog.privacy, #vf-privacy')].some((el) => el.getClientRects().length > 0)");
}

/** Opens a page on the public address with no answer, watches it before "Allow", then answers "Allow" in the banner. */
async function allowed(pathname) {
  const host = new URL(browser.publicUrl).hostname;
  const page = await browser.open(pathname, { origin: browser.publicUrl, network: answerServices(browser.publicUrl) });
  const notes = watchConsole(page);
  track(page, notes);
  const name = pathname === '/' ? 'home' : 'Paintings';
  await analyticsStarted(page, false, pathname);
  await visitor(page, WATCH_S.beforeAnswer);
  await wheel(page);
  await until(page, BANNER_OPEN);
  await visitor(page, WATCH_S.beforeAnswer);
  assert.deepEqual(page.requests.filter(isTheirs), [], `${pathname}: nothing goes to Clarity or Google before "Allow"\n    ${page.story()}`);
  assert.deepEqual(await kept(page, host), { theirs: [], foreign: [] }, `${pathname}: no cookie of theirs before "Allow"`);
  page.mark('"Allow" in the banner');
  await click(page, 'dialog.consent [data-js="consent-answer"][data-choice="granted"]');
  const recorded = await visitor(page, 30, () => page.requests.some(isRecording) && page.requests.some(isPageView));
  clid[name] = await hasClid(page);
  const seen = `Clarity recorded: ${page.requests.some(isRecording) ? 'yes' : 'no'}; Google counted the page view: ${page.requests.some(isPageView) ? 'yes' : 'no'}`;
  assert.ok(recorded, `${pathname}: after "Allow", Clarity records and Google counts the page view (their scripts ran). ${seen}.\n    ${page.story()}`);
  return { page, notes, host, name };
}

/** "Don't allow" in Privacy, then a visitor (and `more`, a navigation): at most Clarity's last request, nothing kept. */
async function withdrawn({ page, host }, where, more = async () => {}) {
  const from = page.requests.length;
  await answerInPrivacy(page, 'denied');
  await visitor(page, WATCH_S.afterWithdrawal);
  await more();
  const after = page.requests.slice(from);
  assert.ok(after.filter(isRecording).length <= 1, `${where}: at most one Clarity request after "Don't allow", not ${after.filter(isRecording).length}\n    ${page.story()}`);
  assert.deepEqual(await kept(page, host, true), { theirs: [], foreign: [] }, `${where}: nothing of theirs kept after "Don't allow"`);
}

/** "Allow" again in Privacy: Clarity records again. Then "Don't allow" once more: nothing kept. */
async function allowedAgain(visit, where) {
  const from = visit.page.requests.length;
  await answerInPrivacy(visit.page, 'granted');
  const again = await visitor(visit.page, 30, () => visit.page.requests.slice(from).some(isRecording));
  assert.ok(again, `${where}: Clarity records again after "Allow" in Privacy\n    ${visit.page.story()}`);
  await withdrawn(visit, `${where}, "Don't allow" once more`);
}

/** Nothing asks a host that sets MUID, the console stayed clean; notes whether CLID appeared (it stays: see above). */
async function nothingForeign(visit, where) {
  clid[visit.name] ||= await hasClid(visit.page);
  const muid = visit.page.requests.filter((url) => MUID_HOSTS.includes(hostOf(url)));
  assert.deepEqual(muid, [], `${where}: nothing asks the hosts that set MUID`);
  assert.deepEqual(visit.notes, [], `${where}: no console warning or error`);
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

test('the legacy home page: the same with its own Privacy panel', { timeout: 240000 }, async () => {
  const visit = await allowed('/');
  await withdrawn(visit, 'home');
  await allowedAgain(visit, 'home');
  await nothingForeign(visit, 'home');
});
