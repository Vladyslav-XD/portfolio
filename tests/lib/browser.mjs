// Shared set-up of the browser tests: dist/ served as on Vercel (headers from vercel.json), one headless Chrome,
// and a page opener that records console errors and every request.

import { serve } from '../../build/lib/server.mjs';
import { launchChrome } from './chrome.mjs';
import { DIST, hosting, requireDist } from './site.mjs';

export const WIDTHS = [360, 390, 1280, 1440];
export const heightFor = (width) => (width < 900 ? 844 : 900);

/**
 * options: overrides (a Map of path → content served instead of the file), publicHost (a host name that Chrome
 * resolves to the test server, so the site sees itself on a public address).
 */
export async function startBrowser({ overrides, publicHost } = {}) {
  requireDist();
  const server = await serve({ root: DIST, config: hosting, overrides });
  const chrome = await launchChrome({ args: publicHost ? [`--host-resolver-rules=MAP ${publicHost} 127.0.0.1`] : [] });
  return {
    url: server.url,
    publicUrl: publicHost ? `http://${publicHost}:${server.port}` : null,
    /**
     * Opens a page. options: width, theme ('light' | 'dark'), reducedMotion, language (browser language tag),
     * scripts (false switches JavaScript off), inject (a script that runs before the page's own, on every load),
     * origin (another address of the server, see publicHost). The result has `errors` and `requests` filled in
     * as the page runs.
     */
    async open(pathname, options = {}) {
      const page = await chrome.openPage();
      const { width = 1280, theme = 'light', reducedMotion = false, language = 'en-IE,en', scripts = true, inject, origin = server.url } = options;
      page.errors = [];
      page.requests = [];
      page.on((message) => record(message, page));
      await page.send('Network.setBlockedURLs', { urls: ['https://*'] });
      await page.viewport(width, heightFor(width));
      await page.language(language);
      await page.media({ 'prefers-reduced-motion': reducedMotion ? 'reduce' : 'no-preference' });
      // The theme and the music choice live in localStorage: set them on a blank page of the site first.
      await page.goto(`${origin}/robots.txt`, 0);
      await page.evaluate(`localStorage.setItem('vf-theme', ${JSON.stringify(theme)}); localStorage.setItem('vf-music', 'off'); sessionStorage.clear()`);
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

function record(message, page) {
  const { method, params } = message;
  if (method === 'Network.requestWillBeSent') page.requests.push(params.request.url);
  if (method === 'Runtime.exceptionThrown') page.errors.push(`exception: ${params.exceptionDetails.exception?.description || params.exceptionDetails.text}`);
  if (method === 'Runtime.consoleAPICalled' && params.type === 'error') page.errors.push(`console.error: ${params.args.map((arg) => arg.value ?? arg.description).join(' ')}`);
  if (method === 'Log.entryAdded' && params.entry.level === 'error') page.errors.push(`${params.entry.source}: ${params.entry.text} ${params.entry.url || ''}`.trim());
}

/** Hosts a page asked for, other than the test server itself. */
export function otherHosts(page, serverUrl) {
  const own = new URL(serverUrl).host;
  return [...new Set(page.requests.map((url) => { try { return new URL(url).host; } catch { return url; } }))].filter((host) => host && host !== own);
}

/** Scrolls through the page so lazy images load, then returns to the top and waits for fonts. */
export async function settle(page) {
  await page.evaluate(`(async () => {
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight) { scrollTo(0, y); await wait(40); }
    scrollTo(0, 0);
    await document.fonts.ready;
    const pending = [...document.images].filter((img) => !img.complete && img.getClientRects().length > 0);
    await Promise.race([Promise.all(pending.map((img) => img.decode().catch(() => {}))), wait(5000)]);
    await wait(900);
  })()`);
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

export const noSidewaysScroll = `() => { ${HELPERS}
  const out = [];
  if (document.documentElement.scrollWidth > innerWidth + 1) out.push('the page is ' + document.documentElement.scrollWidth + ' px wide in a ' + innerWidth + ' px window');
  for (const el of textElements()) {
    if (srOnly(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.right > innerWidth + 1 || r.left < -1) out.push(label(el) + ' runs outside the window');
  }
  return out;
}`;

export const noSmallText = `() => { ${HELPERS}
  return textElements().filter((el) => !srOnly(el) && parseFloat(getComputedStyle(el).fontSize) < 12).map((el) => label(el) + ' is ' + getComputedStyle(el).fontSize);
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

/** Text contrast against the solid colours behind it: 4.5:1, or 3:1 for large text. */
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
    if (srOnly(el) || under(el) !== 'colour') continue;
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

/**
 * Focus ring against its surroundings. For every control that can take keyboard focus (inside the open dialog
 * when there is one): the ring it shows, and the surface it lies on, which is the nearest background painted
 * behind the control. Returns [{ name, ring, surface, ratio }]; a control without a visible ring has ratio 0.
 * Call it after one Tab press, so that focus set by the check shows the ring as it does for a keyboard user.
 */
export const focusRingContrast = `() => { ${HELPERS}
  const rgba = (value) => { const m = value.match(/[\\d.]+/g); return m ? [+m[0], +m[1], +m[2], m[3] === undefined ? 1 : +m[3]] : null; };
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const ratio = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
  const over = (top, bottom) => [0, 1, 2].map((i) => top[i] * top[3] + bottom[i] * (1 - top[3]));
  const surfaceBehind = (el) => {
    const layers = [];
    for (let e = el.parentElement; e; e = e.parentElement) {
      const colour = rgba(getComputedStyle(e).backgroundColor);
      if (colour && colour[3] > 0) { layers.push(colour); if (colour[3] >= 1) break; }
    }
    return layers.reduceRight((below, layer) => over(layer, below), [255, 255, 255]);
  };
  const hex = (c) => '#' + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  const scope = document.querySelector('dialog[open]') || document;
  const out = [];
  for (const el of scope.querySelectorAll('a[href], button')) {
    if (el.tabIndex < 0 || !el.getClientRects().length || (scope === document && el.closest('dialog'))) continue;
    el.focus({ preventScroll: true });
    const cs = getComputedStyle(el);
    const ring = rgba(cs.outlineColor);
    const drawn = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) >= 2 && ring && ring[3] > 0;
    const surface = surfaceBehind(el);
    out.push({ name: label(el), control: String(el.className).split(' ').pop(), ring: drawn ? hex(ring) : 'none', surface: hex(surface), ratio: drawn ? Math.round(ratio(ring, surface) * 100) / 100 : 0 });
  }
  if (document.activeElement) document.activeElement.blur();
  return out;
}`;

/** Nothing that can take focus sits inside something that is closed or hidden. */
export const nothingFocusableWhenClosed = `() => { ${HELPERS}
  const out = [];
  for (const el of document.querySelectorAll('a[href], button, input, select, textarea, [tabindex]')) {
    if (el.tabIndex < 0 || el.disabled) continue;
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
        ring: (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || cs.boxShadow !== 'none',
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
