// Analytics of every page: the rebuilt ones (app.js) and the legacy ones (pages/legacy.js). Three services, and the
// custom events the legacy pages always sent, so the reports continue across the rebuild.
//
// - Vercel Web Analytics runs for everyone: it sets no cookies. Its script is served by Vercel from the site's own
//   origin.
// - Microsoft Clarity and Google Analytics 4 run only after "Allow" (consent/). Clarity is told that analytics
//   storage is granted and ad storage denied (its Consent API v2); Google Analytics runs without Google signals and
//   ad personalisation.
// - All three count a page view on load and on every change of address in the history (pushState, Back, Forward):
//   what soft navigation does. Nothing here sends a page view of its own, so each page change is counted once.
//   (Google Analytics does this through enhanced measurement, "page changes based on browser history events".)
// - "Don't allow" after "Allow" stops both at once and deletes their first-party cookies on this site. No reload.
//   Google Analytics: the ga-disable flag of the measurement ID, as its documentation says. Clarity: its stop()
//   command. Not consent(false): that only erases Clarity's cookies and restarts its recording without them (its
//   "no-consent mode", documented in Clarity's Consent API v2). stop() and start() are commands of Clarity's own
//   script (microsoft/clarity, clarity-js), not of its documentation pages; "Allow" again starts it with start().
//
// mayStart() is the one place that decides whether a service may start. The script addresses come from the page's
// <meta> tags; nothing of any service is in this repository. Nothing runs on a local host, from a file, in a frame.

import { readChoice, saveChoice } from './consent/choice.js';

// Service → the <meta> that holds the address of its script.
const SERVICES = { vercel: 'vf-analytics', clarity: 'vf-clarity', google: 'vf-google' };
const ASK_FIRST = ['clarity', 'google'];
const CLARITY_GRANTED = { ad_Storage: 'denied', analytics_Storage: 'granted' };
const GOOGLE_SETTINGS = { allow_google_signals: false, allow_ad_personalization_signals: false };
const THEIR_COOKIES = /^_(clck|clsk|ga|ga_\w+)$/;
// Clarity's id of the browser tab, in sessionStorage.
const CLARITY_TAB = '_cltk';
const DEPTH_MARKS = [25, 50, 75, 90];
const ENGAGED_SECONDS = 45;
const TICK_SECONDS = 5;

let live = false;
let allowed = false;
let page = '';
let reached = new Set();
const started = new Set();

/** The one place that decides whether a service may start: Vercel always, the others only after "Allow". */
export function mayStart(service) {
  if (service === 'vercel') return true;
  return ASK_FIRST.includes(service) && readChoice() === 'granted';
}

/** Whether the analytics run here: a public address, not a file, not inside a frame. Known after start(). */
export const isLive = () => live;

function isPublicSite() {
  const host = location.hostname;
  if (location.protocol === 'file:' || !host.includes('.')) return false;
  if (/^(localhost|127\.|0\.0\.0\.0|\[?::1)/.test(host) || /^\d+\.\d+\.\d+\.\d+$/.test(host) || host.endsWith('.local')) return false;
  try { return window.top === window.self; } catch (error) { return false; }
}

const addressOf = (service) => (document.querySelector(`meta[name="${SERVICES[service]}"]`) || {}).content || '';
const googleSwitch = () => `ga-disable-${(addressOf('google').match(/[?&]id=([\w-]+)/) || [])[1]}`;

// What each service needs before its script arrives: the queue it documents, and our settings in that queue.
const PREPARE = {
  vercel() {
    window.va = window.va || function va() { (window.vaq = window.vaq || []).push(arguments); };
  },
  clarity() {
    window.clarity = window.clarity || function clarity() { (window.clarity.q = window.clarity.q || []).push(arguments); };
    window.clarity('consentv2', CLARITY_GRANTED);
  },
  google() {
    window[googleSwitch()] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', googleSwitch().slice('ga-disable-'.length), GOOGLE_SETTINGS);
  },
};

function startService(service) {
  const src = addressOf(service);
  if (started.has(service) || !src || !mayStart(service)) return;
  started.add(service);
  PREPARE[service]();
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  // Without Vercel's script (another host, a blocker) its queue would only grow.
  if (service === 'vercel') script.addEventListener('error', () => { window.va = null; });
  document.head.append(script);
}

function send(service, ...call) {
  try {
    if (live && window[service]) window[service](...call);
  } catch (error) { /* a failing analytics script must never break the page */ }
}

/** Deletes what Clarity and Google Analytics keep here: their cookies, wherever on this site's domains they were set, and Clarity's tab id. */
function forget() {
  const names = document.cookie.split(';').map((pair) => pair.split('=')[0].trim()).filter((name) => THEIR_COOKIES.test(name));
  const labels = location.hostname.split('.');
  const domains = ['', ...labels.slice(0, -1).map((label, i) => `; domain=.${labels.slice(i).join('.')}`)];
  for (const name of names) {
    for (const domain of domains) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
  }
  try { sessionStorage.removeItem(CLARITY_TAB); } catch (error) { /* storage blocked: nothing was kept */ }
}

/**
 * A script of theirs that was still on its way when the answer became "Don't allow" runs after it: Clarity then
 * starts, sets its cookies and stops at once (the stop waited in its queue). What it kept goes when it has run.
 */
function afterLateScript(event) {
  const script = event.target;
  if (allowed || !(script instanceof HTMLScriptElement) || !script.src || new URL(script.src).origin === location.origin) return;
  if (ASK_FIRST.some((service) => started.has(service))) forget();
}

/** A Clarity tag: recordings can be filtered by it. */
export function tag(key, value) {
  if (allowed) send('clarity', 'set', key, String(value));
}

/** The page as the events name it (see pageName()). */
export const currentPage = () => page;

/** A legacy page keeps its theme on its own root (#vf-root, #pt-root …), not on the runtime's #dc-root, which has none. */
export const themeRoot = () => document.querySelector('[id$="-root"][data-theme]');
/** The theme on screen: a legacy page's root, or <html> on a rebuilt page. */
export const theme = () => ((themeRoot() || document.documentElement).getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
// Ukrainian pages declare lang="uk"; the reports keep the "ua" label they always had.
export const reported = (lang) => (lang === 'uk' ? 'ua' : lang || 'en');

function tagPage() {
  tag('page', page);
  tag('theme', theme());
  tag('lang', reported(document.documentElement.lang));
}

/**
 * Starts Clarity again after stop(), with the settings its tag gave it: an empty object changes none of them. (Without
 * one, Clarity's start() also re-reads its queue and warns in the console about a second Clarity tag.)
 */
function resumeClarity() {
  send('clarity', 'start', {});
  send('clarity', 'consentv2', CLARITY_GRANTED);
}

/** The answer from the banner or the Privacy panel: kept, then applied at once. */
export function choose(choice) {
  saveChoice(choice);
  allowed = mayStart('clarity');
  if (!live) return;
  if (!allowed) {
    // Clarity sends what it recorded before the answer, then stops. Before its script has arrived, the command
    // waits in its queue and runs right after the start.
    if (started.has('clarity')) send('clarity', 'stop');
    if (started.has('google')) window[googleSwitch()] = true;
    forget();
    return;
  }
  for (const service of ASK_FIRST) {
    if (!started.has(service)) startService(service);
    else if (service === 'clarity') resumeClarity();
    else window[googleSwitch()] = false;
  }
  tagPage();
}

/** One custom event, to every service that runs. Clarity takes the name only. */
export function track(name, data) {
  send('va', 'event', { name, data });
  if (!allowed) return;
  send('clarity', 'event', name);
  send('gtag', 'event', name, data);
}

/** The page as the reports name it: the address without its language folder and ".html". */
function pageName() {
  const folder = `/${document.documentElement.lang}/`;
  const path = location.pathname.startsWith(folder) ? location.pathname.slice(folder.length) : location.pathname.slice(1);
  return path.replace(/\.html$/, '') || 'home';
}

function onClick(event) {
  const hit = event.target instanceof Element ? event.target.closest('[data-js="painting"], [data-js="theme-toggle"], [data-js="language-switch"]') : null;
  if (!hit) return;
  const kind = hit.getAttribute('data-js');
  if (kind === 'painting') track('art_open', { painting: hit.getAttribute('data-title-en') });
  if (kind === 'language-switch') track('lang_toggle', { to: reported(hit.hreflang) });
  // The theme changes in the button's own click handler, which runs after this one.
  if (kind === 'theme-toggle') setTimeout(() => { tag('theme', theme()); track('theme_toggle', { to: theme() }); });
}

/** scroll_depth at 25, 50 and 75 % and read_complete at 90 %, each once per page view. */
function measureDepth() {
  const root = document.documentElement;
  const room = Math.max(root.scrollHeight, document.body.scrollHeight) - innerHeight;
  if (room < 200) return;
  const percent = Math.min(100, Math.round((root.scrollTop / room) * 100));
  for (const mark of DEPTH_MARKS) {
    if (percent < mark || reached.has(mark)) continue;
    reached.add(mark);
    if (mark === 90) track('read_complete', { page });
    else track('scroll_depth', { percent: mark, page });
  }
}

/** engaged_45s: 45 seconds with the tab visible, once per visit. */
function watchEngagement() {
  let seconds = 0;
  const timer = setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    seconds += TICK_SECONDS;
    if (seconds < ENGAGED_SECONDS) return;
    clearInterval(timer);
    track('engaged_45s', { page });
  }, TICK_SECONDS * 1000);
}

/** Called once, before the first page starts. */
export function start() {
  live = isPublicSite();
  if (!live) return;
  allowed = mayStart('clarity');
  for (const service of Object.keys(SERVICES)) startService(service);
  // In the capture phase, so an event is counted even when a handler stops it.
  document.addEventListener('click', onClick, true);
  // A script's load event does not bubble: it reaches the document only in the capture phase.
  document.addEventListener('load', afterLateScript, true);
  addEventListener('scroll', measureDepth, { passive: true });
  // After the first page view is set up: a reload may bring the page back already scrolled.
  setTimeout(measureDepth);
  watchEngagement();
}

/**
 * Called for the page the browser loaded and again after every soft navigation. The page view itself is counted
 * by the services (see the top of this file); this names the page for the events and tags it in Clarity.
 */
export function pageView() {
  if (!live) return;
  page = pageName();
  reached = new Set();
  tagPage();
}
