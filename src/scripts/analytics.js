// Analytics of the rebuilt pages: the two services and the custom events of the legacy pages
// (assets/js/vf-analytics.js), so the reports continue across the rebuild.
//
// - Vercel Web Analytics. Its script is served by Vercel from the site's own origin. It counts a page view on
//   load, on every history.pushState with a new address and on Back / Forward: what soft navigation does.
// - Microsoft Clarity. Its tag is loaded from Clarity's own host at run time. Clarity watches the address as
//   well and starts a new page when it changes; calls made while it restarts wait in its queue.
//
// Both script addresses come from the page's <meta> tags. Nothing of either service is in this repository.
// Nothing is loaded and nothing is sent on a local host, from a file, or inside a frame.

// Service → the <meta> that holds the address of its script.
const SERVICES = { vercel: 'vf-analytics', clarity: 'vf-clarity' };
const DEPTH_MARKS = [25, 50, 75, 90];
const ENGAGED_SECONDS = 45;
const TICK_SECONDS = 5;

let live = false;
let page = '';
let reached = new Set();

/**
 * The one place that decides whether a service may start. Today both may, as on the live site.
 * When the site gets a consent choice, it is read here and nowhere else.
 */
function mayStart(service) {
  return service === 'vercel' || service === 'clarity';
}

function isPublicSite() {
  const host = location.hostname;
  if (location.protocol === 'file:' || !host.includes('.')) return false;
  if (/^(localhost|127\.|0\.0\.0\.0|\[?::1)/.test(host) || /^\d+\.\d+\.\d+\.\d+$/.test(host) || host.endsWith('.local')) return false;
  try { return window.top === window.self; } catch (error) { return false; }
}

// The queues each service documents: calls made before its script arrives are kept for it.
const QUEUES = {
  vercel() {
    window.va = window.va || function va() { (window.vaq = window.vaq || []).push(arguments); };
  },
  clarity() {
    window.clarity = window.clarity || function clarity() { (window.clarity.q = window.clarity.q || []).push(arguments); };
  },
};

function startService(service) {
  const address = document.querySelector(`meta[name="${SERVICES[service]}"]`);
  if (!address || !mayStart(service)) return;
  QUEUES[service]();
  const script = document.createElement('script');
  script.async = true;
  script.src = address.content;
  // Without Vercel's script (another host, a blocker) its queue would only grow.
  if (service === 'vercel') script.addEventListener('error', () => { window.va = null; });
  document.head.append(script);
}

function send(service, ...call) {
  try {
    if (live && window[service]) window[service](...call);
  } catch (error) { /* a failing analytics script must never break the page */ }
}

/** One custom event, to both services. Clarity takes the name only. */
function track(name, data) {
  send('va', 'event', { name, data });
  send('clarity', 'event', name);
}

/** A Clarity tag: recordings can be filtered by it. */
const tag = (key, value) => send('clarity', 'set', key, String(value));

const theme = () => (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
// Ukrainian pages declare lang="uk"; the reports keep the "ua" label they always had.
const reported = (lang) => (lang === 'uk' ? 'ua' : lang || 'en');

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

/** Called once, by app.js, before the first page starts. */
export function start() {
  live = isPublicSite();
  if (!live) return;
  for (const service of Object.keys(SERVICES)) startService(service);
  // In the capture phase, so an event is counted even when a handler stops it.
  document.addEventListener('click', onClick, true);
  addEventListener('scroll', measureDepth, { passive: true });
  // After the first page view is set up: a reload may bring the page back already scrolled.
  setTimeout(measureDepth);
  watchEngagement();
}

/**
 * Called for the page the browser loaded and again after every soft navigation. The page view itself is
 * counted by the services (see the top of this file); this names the page for the events and tags it in Clarity.
 */
export function pageView() {
  if (!live) return;
  page = pageName();
  reached = new Set();
  tag('page', page);
  tag('theme', theme());
  tag('lang', reported(document.documentElement.lang));
}
