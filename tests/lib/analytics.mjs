// Shared by the analytics browser tests (analytics-loading, analytics-events). The tests reach the site through a
// host name that looks public (Chrome maps it to the test server), because nothing is loaded or sent on a local
// address. The services are stubbed: Chrome is told to refuse every https address, Vercel's script is replaced by
// a counter of page views, and window.va, window.clarity and window.gtag record what the site hands them.

import assert from 'node:assert/strict';
import { startBrowser } from './browser.mjs';
import { site } from '../../src/data/site.mjs';

export const CLARITY_TAG = site.clarityTag;
export const GOOGLE_TAG = site.googleTag;
export const GOOGLE_ID = new URL(GOOGLE_TAG).searchParams.get('id');
// The hosts of the Content-Security-Policy for Clarity (https://*.clarity.ms, https://c.bing.com) and Google
// Analytics (https://www.googletagmanager.com, https://*.google-analytics.com, https://*.google.com).
export const isClarityHost = (host) => host.endsWith('.clarity.ms') || host === 'c.bing.com';
export const isGoogleHost = (host) => host === 'www.googletagmanager.com' || host.endsWith('.google-analytics.com') || host.endsWith('.google.com');
const PUBLIC_HOST = 'vladfilon.test';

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
export const scrollToShare = (share) => `(() => { const root = document.documentElement; scrollTo(0, Math.ceil((root.scrollHeight - innerHeight) * ${share})); })()`;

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

/** Waits until `expression` is true in the page, across a soft navigation. */
export async function until(page, expression, timeout = 8000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    try { if (await page.evaluate(expression)) return; } catch { /* between two documents */ }
    await page.sleep(50);
  }
  throw new Error(`Timed out waiting for: ${expression}`);
}
