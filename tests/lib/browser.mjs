// Shared set-up of the browser tests: dist/ served as on Vercel (headers from vercel.json), one headless Chrome,
// and a page opener that records console errors and every request.

import { serve } from '../../build/lib/server.mjs';
import { launchChrome } from './chrome.mjs';
import { DIST, hosting, requireDist } from './site.mjs';
import { still } from './wait.mjs';

export const WIDTHS = [360, 390, 1280, 1440];
export const heightFor = (width) => (width < 900 ? 844 : 900);
// SLOW_CPU=4 runs every page on a CPU four times slower (Chrome's throttling), to find tests that only pass on a
// fast machine. A test waits for what it checks (tests/lib/wait.mjs), never for a fixed time.
const CPU_RATE = Number(process.env.SLOW_CPU) || 1;

// The phone menu is open and has finished its motion: its controls can be tapped where they will stay.
export const MENU_OPEN = `document.querySelector('[data-js="menu-button"]').getAttribute('aria-expanded') === 'true' && ${still('[data-js="phone-menu"]')}`;
/** An expression: the painting viewer is open (or closed) and has finished its motion. */
export const viewerOpen = (open = true) => `document.querySelector('[data-js="viewer"]').open === ${open} && ${still('[data-js="viewer"]')}`;

/**
 * options: overrides (a Map of path → content served instead of the file), publicHost (a host name that Chrome
 * resolves to the test server, so the site sees itself on a public address), start (options for launchChrome, for
 * tests/unit/chrome-start.test.mjs).
 */
export async function startBrowser({ overrides, publicHost, start = {} } = {}) {
  requireDist();
  const server = await serve({ root: DIST, config: hosting, overrides });
  // Without Chrome the server goes too: an open server would keep the test file running until the job's time limit.
  const chrome = await launchChrome({ ...start, args: publicHost ? [`--host-resolver-rules=MAP ${publicHost} 127.0.0.1`] : [] })
    .catch(async (error) => { await server.close(); throw error; });
  return {
    url: server.url,
    publicUrl: publicHost ? `http://${publicHost}:${server.port}` : null,
    /** Chrome's process id, and the ids of its open tabs (page.id; tests/browser/test-library.test.mjs). */
    pid: chrome.pid,
    tabs: chrome.tabs,
    /** Serves another build from now on (tests/lib/deployment.mjs), or dist/ again when `root` is left out. */
    deploy: (root = DIST) => server.deploy(root),
    /**
     * Opens a page. options: width, height (by default heightFor(width)), theme ('light' | 'dark'), reducedMotion, language (browser language tag),
     * scripts (false switches JavaScript off), inject (a script that runs before the page's own, on every load),
     * origin (another address of the server, see publicHost), consent (the analytics answer: none by default,
     * 'granted' or 'denied' given now, or a stored { choice, at } as it is), network (how the page reaches other
     * hosts: by default every https address is refused; tests/live passes its own). The result has `errors` and
     * `requests` filled in as the page runs.
     */
    async open(pathname, options = {}) {
      const page = await chrome.openPage();
      const { width = 1280, height = heightFor(width), theme = 'light', reducedMotion = false, language = 'en-IE,en', scripts = true, inject, origin = server.url, consent, network = refuseOtherHosts } = options;
      page.errors = [];
      page.requests = [];
      page.on((message) => record(message, page));
      if (CPU_RATE > 1) await page.send('Emulation.setCPUThrottlingRate', { rate: CPU_RATE });
      await network(page);
      await page.viewport(width, height);
      await page.language(language);
      await page.media({ 'prefers-reduced-motion': reducedMotion ? 'reduce' : 'no-preference' });
      // The theme, the music choice and the analytics answer live in localStorage: set them on a blank page of the site
      // first. Nothing else is left from a page opened before (the hero arrangement, the hint that was closed).
      await page.goto(`${origin}/robots.txt`, 0);
      await page.evaluate(`localStorage.clear(); localStorage.setItem('vf-theme', ${JSON.stringify(theme)}); localStorage.setItem('vf-music', 'off'); sessionStorage.clear(); ${storedConsent(consent)}`);
      page.errors.length = 0;
      page.requests.length = 0;
      if (!scripts) await page.send('Emulation.setScriptExecutionDisabled', { value: true });
      if (inject) await page.send('Page.addScriptToEvaluateOnNewDocument', { source: inject });
      await page.goto(origin + pathname);
      return page;
    },
    async close() {
      await chrome.close();
      await server.close();
    },
  };
}

const refuseOtherHosts = (page) => page.send('Network.setBlockedURLs', { urls: ['https://*'] });

/** The script that leaves the analytics answer of src/scripts/consent/choice.js in localStorage, or none. */
function storedConsent(consent) {
  if (!consent) return "localStorage.removeItem('vf-consent')";
  const value = typeof consent === 'string' ? { choice: consent, at: new Date().toISOString() } : consent;
  return `localStorage.setItem('vf-consent', ${JSON.stringify(JSON.stringify(value))})`;
}

function record(message, page) {
  const { method, params } = message;
  if (method === 'Network.requestWillBeSent') page.requests.push(params.request.url);
  if (method === 'Runtime.exceptionThrown') page.errors.push(`exception: ${params.exceptionDetails.exception?.description || params.exceptionDetails.text}`);
  if (method === 'Runtime.consoleAPICalled' && params.type === 'error') page.errors.push(`console.error: ${params.args.map((arg) => arg.value ?? arg.description).join(' ')}`);
  if (method === 'Log.entryAdded' && params.entry.level === 'error') page.errors.push(`${params.entry.source}: ${params.entry.text} ${params.entry.url || ''}`.trim());
}

export { NOTE_MOMENT, settle, watchMoments } from './settle.mjs';
export { onceMoreIfStalled } from './no-answer.mjs';

/** Hosts a page asked for, other than the test server itself. */
export function otherHosts(page, serverUrl) {
  const own = new URL(serverUrl).host;
  return [...new Set(page.requests.map((url) => { try { return new URL(url).host; } catch { return url; } }))].filter((host) => host && host !== own);
}

/** The middle of the first element that matches a selector and is displayed, scrolled into view. */
export async function centreOf(page, selector) {
  const point = await page.evaluate(`(() => {
    const el = [...document.querySelectorAll(${JSON.stringify(selector)})].find((candidate) => candidate.getClientRects().length > 0);
    if (!el) return null;
    el.scrollIntoView({ block: 'center', behavior: 'instant' });
    const r = el.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  })()`);
  if (!point) throw new Error(`Nothing displayed matches ${selector}`);
  return point;
}

/** A real mouse click on an element. */
export async function clickOn(page, selector) {
  const [x, y] = await centreOf(page, selector);
  await page.mouseMove(x, y);
  await page.click(x, y);
}

/** A real touch tap on an element. */
export async function tapOn(page, selector) {
  const [x, y] = await centreOf(page, selector);
  await page.tap(x, y);
}

/** Runs one of the checks below in the page and returns its list of problems. */
export function problems(page, check) {
  return page.evaluate(`(${check})()`);
}

// ---- Checks that run inside the page. Each returns a list of problems (empty = fine). ----

const HELPERS = `
  const shown = (el) => {
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.display === 'none' || cs.visibility === 'hidden' || e.inert || parseFloat(cs.opacity) === 0) return false;
    }
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const label = (el) => '<' + el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.split(' ')[0] : '') + '> "' + el.textContent.replace(/\\s+/g, ' ').trim().slice(0, 40) + '"';
  const textElements = () => {
    const out = new Set();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let node; (node = walker.nextNode());) {
      const el = node.parentElement;
      if (node.textContent.trim() && el && !['SCRIPT', 'STYLE'].includes(el.tagName) && shown(el)) out.add(el);
    }
    return [...out];
  };
  const srOnly = (el) => !!el.closest('.u-sr-only');
`;

/**
 * The page is no wider than the window and no text runs past its edges. Text inside a box that scrolls or clips
 * sideways on its own (a wide table, a timeline on a phone, a moving ticker band) may: then the box must fit in it.
 */
export const noSidewaysScroll = `() => { ${HELPERS}
  // Not innerWidth: with touch emulation Chrome widens it to a page that is too wide (900 px in a 390 px window).
  const out = [];
  const view = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth > view + 1) out.push('the page is ' + document.documentElement.scrollWidth + ' px wide in a ' + view + ' px window');
  const scroller = (el) => {
    for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) if (getComputedStyle(e).overflowX !== 'visible') return e;
    return null;
  };
  const outside = (box) => { const r = box.getBoundingClientRect(); return r.right > view + 1 || r.left < -1; };
  for (const el of textElements()) {
    if (srOnly(el)) continue;
    const box = scroller(el);
    if (box && outside(box)) out.push(label(box) + ', which scrolls or clips sideways, runs outside the window');
    else if (!box && outside(el)) out.push(label(el) + ' runs outside the window');
  }
  return out;
}`;

/** No text under 12 px, except in a mock scaled down like a screenshot on phones (Language Course: data-scaled-mock). */
export const noSmallText = `() => { ${HELPERS}
  return textElements().filter((el) => !srOnly(el) && !el.closest('[data-scaled-mock]') && parseFloat(getComputedStyle(el).fontSize) < 12).map((el) => label(el) + ' is ' + getComputedStyle(el).fontSize);
}`;

/** Stand-alone controls on phones are at least 44 × 44 px. Links inside a sentence are exempt. */
export const phoneTargets = `() => { ${HELPERS}
  const out = [];
  for (const el of document.querySelectorAll('a[href], button, input, select, textarea, [role="button"]')) {
    if (!shown(el) || el.classList.contains('skip-link')) continue;
    const inSentence = getComputedStyle(el).display === 'inline' && el.parentElement.textContent.trim().length > el.textContent.trim().length + 10;
    if (inSentence) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 43.5 || r.height < 43.5) out.push(label(el) + ' is ' + Math.round(r.width) + ' × ' + Math.round(r.height) + ' px');
  }
  return out;
}`;

/** Text contrast against the solid colours behind it: 4.5:1, or 3:1 for large text; none for an inactive control. */
export const contrast = `() => { ${HELPERS}
  const rgba = (value) => { const m = value.match(/[\\d.]+/g); return m ? [+m[0], +m[1], +m[2], m[3] === undefined ? 1 : +m[3]] : null; };
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const ratio = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
  const over = (top, bottom) => [0, 1, 2].map((i) => top[i] * top[3] + bottom[i] * (1 - top[3]));
  const background = (el) => {
    const layers = [];
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.backgroundImage !== 'none') return null;
      const colour = rgba(cs.backgroundColor);
      if (colour && colour[3] > 0) { layers.push(colour); if (colour[3] >= 1) break; }
    }
    return layers.reduceRight((below, layer) => over(layer, below), [255, 255, 255]);
  };
  // What is painted under the middle of an element: 'picture' when an image shows through (not measurable),
  // 'covered' when something else lies on top of the element.
  const under = (el) => {
    const r = el.getBoundingClientRect();
    const stack = document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    const at = stack.findIndex((item) => item === el || el.contains(item));
    if (at === -1) return 'covered';
    for (const item of stack.slice(at)) {
      if (['IMG', 'VIDEO', 'CANVAS'].includes(item.tagName)) return 'picture';
      const colour = rgba(getComputedStyle(item).backgroundColor);
      if (colour && colour[3] >= 1) return 'colour';
    }
    return 'colour';
  };
  const out = [];
  for (const el of textElements()) {
    // WCAG 1.4.3 asks nothing of an inactive control (Previous on a story's first slide).
    if (srOnly(el) || el.closest(':disabled, [aria-disabled="true"]') || under(el) !== 'colour') continue;
    const cs = getComputedStyle(el);
    const behind = background(el);
    const colour = rgba(cs.color);
    if (!behind || !colour) continue;
    let opacity = 1;
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) opacity *= parseFloat(getComputedStyle(e).opacity);
    const size = parseFloat(cs.fontSize);
    const large = size >= 24 || (size >= 18.66 && parseInt(cs.fontWeight, 10) >= 700);
    const value = ratio(over([colour[0], colour[1], colour[2], colour[3] * opacity], behind), behind);
    if (value < (large ? 3 : 4.5)) out.push(label(el) + ' has contrast ' + value.toFixed(2) + ':1');
  }
  return out;
}`;

/** Nothing that can take focus sits inside something that is closed or hidden. */
export const nothingFocusableWhenClosed = `() => { ${HELPERS}
  const out = [];
  for (const el of document.querySelectorAll('a[href], button, input, select, textarea, [tabindex]')) {
    // Nothing inert or with visibility: hidden can take focus (the closed More about me panel, a closed sheet).
    if (el.tabIndex < 0 || el.disabled || el.closest('[inert]') || getComputedStyle(el).visibility !== 'visible') continue;
    const r = el.getBoundingClientRect();
    const rendered = el.getClientRects().length > 0;
    const closedDialog = el.closest('dialog:not([open])');
    if (closedDialog && rendered) out.push(label(el) + ' is reachable inside a closed dialog');
    if (rendered && !shown(el) && !el.classList.contains('skip-link')) out.push(label(el) + ' can take focus but is not visible');
    if (rendered && (r.width === 0 || r.height === 0)) out.push(label(el) + ' can take focus but has no size');
  }
  return out;
}`;

/**
 * Presses Tab through the whole page. Every stop must be visible and show a focus indicator,
 * and the stops must be exactly the page's controls in document order.
 * Returns { stops, problems }.
 */
export async function keyboardWalk(page, limit = 80) {
  const expected = await page.evaluate(`(() => {
    if (document.activeElement) document.activeElement.blur();
    scrollTo(0, 0);
    const rendered = (el) => { for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || e.inert) return false; } return !el.closest('dialog:not([open])'); };
    window.__controls = [...document.querySelectorAll('a[href], button, input, select, textarea, [tabindex]')];
    return window.__controls.map((el, index) => (el.tabIndex >= 0 && !el.disabled && rendered(el) ? index : -1)).filter((index) => index >= 0);
  })()`);
  const found = [];
  const walked = [];
  for (let i = 0; i < limit; i++) {
    await page.press('Tab');
    const stop = await page.evaluate(`(() => {
      const el = document.activeElement;
      if (!el || el === document.body || el === document.documentElement) return null;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return {
        name: '<' + el.tagName.toLowerCase() + '> "' + (el.getAttribute('aria-label') || el.textContent).replace(/\\s+/g, ' ').trim().slice(0, 40) + '"',
        index: window.__controls.indexOf(el),
        // The ring may be drawn by ::before or ::after: a link that stands for its whole row draws it around the row.
        ring: [cs, getComputedStyle(el, '::before'), getComputedStyle(el, '::after')].some((style) => (style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0) || style.boxShadow !== 'none'),
        onScreen: r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth && r.width > 0 && r.height > 0,
      };
    })()`);
    if (!stop) { if (walked.length) break; continue; }
    if (walked.includes(stop.index)) break; // back at the start
    walked.push(stop.index);
    if (!stop.ring) found.push(`${stop.name} shows no focus indicator`);
    if (!stop.onScreen) found.push(`${stop.name} takes focus off screen`);
  }
  if (walked.join(',') !== expected.join(',')) found.push(`Tab order ${walked.join(',')} is not the document order of the visible controls ${expected.join(',')}`);
  return { stops: walked.length, problems: found };
}
