// Shared by the analytics browser tests (analytics-loading, analytics-events). The tests reach the site through a
// host name that looks public (Chrome maps it to the test server), because nothing is loaded or sent on a local
// address. The services are stubbed: Chrome is told to refuse every https address, Vercel's script is replaced by
// a counter of page views, and window.va, window.clarity and window.gtag record what the site hands them.

import assert from 'node:assert/strict';
import { startBrowser } from './browser.mjs';
import { QUIET_MS, until, waitFor } from './wait.mjs';
import { site } from '../../src/data/site.mjs';

export const CLARITY_TAG = site.clarityTag;
export const GOOGLE_TAG = site.googleTag;
export const GOOGLE_ID = new URL(GOOGLE_TAG).searchParams.get('id');
// The hosts of the Content-Security-Policy for Clarity (https://*.clarity.ms, https://c.bing.com) and Google
// Analytics (https://www.googletagmanager.com, https://*.google-analytics.com, https://*.google.com).
export const isClarityHost = (host) => host.endsWith('.clarity.ms') || host === 'c.bing.com';
export const isGoogleHost = (host) => host === 'www.googletagmanager.com' || host.endsWith('.google-analytics.com') || host.endsWith('.google.com');
const PUBLIC_HOST = 'vladfilon.test';
export const FRAMING_PAGE = '/pace-tape/widgetbook/framing.html';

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
  // A page that frames Paintings. It stands in the Widgetbook's folder, whose own policy lets a page frame a page of
  // the site (default-src 'self'): the site's policy names only CHARON's host in frame-src (8 Dec 2026).
  [FRAMING_PAGE, '<!doctype html><title>Frame</title><iframe src="/art.html" width="900" height="700"></iframe>'],
]);

// Runs before the page's own scripts. window.va, window.clarity and window.gtag record every call with the address
// it was made on; the 5-second clock of the engaged visit is turned by hand with __tick().
export const STUBS = `(() => {
  window.__sent = [];
  for (const service of ['va', 'clarity', 'gtag']) window[service] = (...call) => { window.__sent.push({ service, call, at: location.pathname }); };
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

/** Chrome and the test server with Vercel's stand-in, the framing page and the public host name. */
export const startAnalyticsBrowser = () => startBrowser({ overrides, publicHost: PUBLIC_HOST });

export const hostsOf = (page) => [...new Set(page.requests.map((url) => new URL(url).host))];
export const count = (page, wanted) => page.requests.filter((url) => url === wanted || new URL(url).pathname === wanted).length;
/** The Clarity and Google addresses the page asked for, once each, sorted. */
export const asked = (page) => [...new Set(page.requests.filter((url) => isClarityHost(new URL(url).host) || isGoogleHost(new URL(url).host)))].sort();

/**
 * Waits until the analytics of a page have started: Vercel's script asked for and, after "Allow", Clarity's and
 * Google's tags too. Then a quiet while, in which anything more they would ask for is asked for too.
 */
export async function analyticsStarted(page, allowed, where) {
  const ready = () => count(page, site.analyticsScript) > 0 && (!allowed || asked(page).length >= 2);
  await waitFor(ready, `${where}: the analytics started${allowed ? ' with Clarity and Google' : ''}`);
  await page.sleep(QUIET_MS);
}

/** Waits until the page asked for Clarity's and Google's tags, then a quiet while, as analyticsStarted(). */
export async function tagsAsked(page, where) {
  await waitFor(() => asked(page).length >= 2, `${where}: Clarity's and Google's tags asked for`);
  await page.sleep(QUIET_MS);
}

/**
 * Scrolls to a share of the page (0 the top, 1 the end) and waits until the page has handled the scroll there: the
 * site's own scroll listener was added before this one, so it has run too.
 */
export async function scrolledTo(page, share) {
  await page.evaluate(`(() => {
    const root = document.documentElement;
    const target = Math.min(Math.ceil((root.scrollHeight - innerHeight) * ${share}), root.scrollHeight - innerHeight);
    window.__scrolled = Math.abs(scrollY - target) < 2; // already there: no scroll, nothing to handle
    const done = () => { if (Math.abs(scrollY - target) < 2) { window.__scrolled = true; removeEventListener('scroll', done); } };
    addEventListener('scroll', done, { passive: true });
    scrollTo(0, target);
  })()`);
  await until(page, 'window.__scrolled');
}

/** An expression: the site has sent this event (to Vercel's stand-in of STUBS). */
export const sentEvent = (name) => `window.__sent.some(({ service, call }) => service === 'va' && call[0] === 'event' && call[1].name === ${JSON.stringify(name)})`;

/**
 * What the site sent since the last call: { events: { name: [data, …] } (Vercel), google: { name: [data, …] },
 * clarity: { name: times }, tags: { key: value }, calls }.
 */
export async function sent(page) {
  const calls = await page.evaluate('window.__sent.splice(0)');
  const out = { events: {}, google: {}, clarity: {}, tags: {}, calls };
  for (const { service, call } of calls) {
    if (service === 'va' && call[0] === 'event') (out.events[call[1].name] ||= []).push(call[1].data);
    if (service === 'gtag' && call[0] === 'event') (out.google[call[1]] ||= []).push(call[2]);
    if (service === 'clarity' && call[0] === 'event') out.clarity[call[1]] = (out.clarity[call[1]] || 0) + 1;
    if (service === 'clarity' && call[0] === 'set') out.tags[call[1]] = call[2];
  }
  return out;
}

/** Exactly these events went out, each once to Vercel and Google Analytics (with its data) and once to Clarity (by name). */
export function assertEvents(actual, expected, message) {
  const once = Object.fromEntries(Object.entries(expected).map(([name, data]) => [name, [data]]));
  assert.deepEqual(actual.events, once, message);
  assert.deepEqual(actual.google, once, message);
  assert.deepEqual(actual.clarity, Object.fromEntries(Object.keys(expected).map((name) => [name, 1])), message);
}
