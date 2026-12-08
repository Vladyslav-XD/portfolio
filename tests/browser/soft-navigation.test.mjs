// Soft navigation between rebuilt pages: the page is swapped in place, so the music keeps playing.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { clickOn, centreOf, settle, startBrowser, tapOn } from '../lib/browser.mjs';
import { readDist } from '../lib/site.mjs';
import { legacyRoutes } from '../../src/data/site.mjs';
import { QUIET_MS, untilEqual } from '../lib/wait.mjs';

// A second kind of page for the tests: the Ukrainian Paintings page with its own style sheet and entry module.
// Until another page is rebuilt, this is how the switch of style sheet and features is exercised.
const sheet = /href="(\/assets\/site\/art\.[0-9a-f]+\.css)"/.exec(readDist('art.html'))[1];
const entry = /<script type="module" src="(\/assets\/site\/js\/art\.[0-9a-f]+\.js)"/.exec(readDist('art.html'))[1];
const overrides = new Map([
  ['/staged/uk/art.html', readDist('uk/art.html').replace(sheet, '/staged/variant.css').replace(`<script type="module" src="${entry}"`, '<script type="module" src="/staged/variant.js"')],
  ['/staged/variant.css', `${readDist(sheet.slice(1))}\n.site-footer { border-top-color: rgb(1, 2, 3); }\n`],
  ['/staged/variant.js', "export const features = [({ signal }) => { document.documentElement.setAttribute('data-variant', 'on'); signal.addEventListener('abort', () => document.documentElement.removeAttribute('data-variant')); }];\n"],
]);

let browser;
before(async () => { browser = await startBrowser({ overrides }); });
after(async () => { await browser?.close(); });

const options = { timeout: 120000 };

// Runs before the page's own scripts: marks the document (a real load loses the mark), records audio elements,
// their events and every history.pushState call.
const PROBE = `(() => {
  window.__mark = Math.random();
  window.__audio = [];
  window.__pushed = [];
  const RealAudio = window.Audio;
  window.Audio = function (...args) {
    const element = new RealAudio(...args);
    element.__events = [];
    for (const type of ['play', 'pause', 'ended', 'emptied']) element.addEventListener(type, () => element.__events.push(type));
    window.__audio.push(element);
    return element;
  };
  const push = history.pushState;
  history.pushState = function (state, unused, url) { window.__pushed.push(String(url)); return push.apply(this, arguments); };
})()`;

const state = `(() => ({
  path: location.pathname,
  mark: window.__mark,
  lang: document.documentElement.lang,
  title: document.title,
  canonical: document.querySelector('link[rel="canonical"]').href,
  description: document.querySelector('meta[name="description"]').content,
  ogTitle: document.querySelector('meta[property="og:title"]').content,
  alternates: [...document.querySelectorAll('link[rel="alternate"]')].map((link) => link.hreflang + ' ' + new URL(link.href).pathname).join(', '),
  heading: document.querySelector('h1').innerText.replace(/\\n/g, ' '),
  focus: document.activeElement.tagName,
  announced: document.querySelector('[aria-live]').textContent,
  scroll: Math.round(scrollY),
  sheets: document.querySelectorAll('link[rel="stylesheet"]').length,
}))()`;

async function withPage(pathname, pageOptions, run) {
  const page = await browser.open(pathname, { inject: PROBE, ...pageOptions });
  try { await run(page); } finally { page.disconnect(); }
}

/** Waits until an expression is true in the page. */
async function until(page, expression, timeout = 8000) {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    try { if (await page.evaluate(expression)) return true; } catch { /* between two documents */ }
    await page.sleep(100);
  }
  return false;
}

// The link in the footer of every rebuilt page that leads to the home page.
const HOME_LINK = '.site-footer__home';
const onPath = (pathname) => `location.pathname === ${JSON.stringify(pathname)} && document.documentElement.lang !== ''`;

test('a click on EN / УКР swaps the page: address, language, head, title announced; the reader stays where they were, with the focus on the switch', options, () => withPage('/art.html', { width: 1280 }, async (page) => {
  const mark = await page.evaluate('window.__mark');
  await page.evaluate('scrollTo(0, 700)');
  const [x, y] = await centreOf(page, '.lang-switch');
  const left = await page.evaluate('Math.round(scrollY)'); // where the English page is when the link is clicked
  assert.ok(left > 100, 'the page is scrolled before the click');
  await page.click(x, y);
  assert.ok(await until(page, `${onPath('/uk/art.html')} && document.querySelector('[aria-live]').textContent !== ''`));
  assert.equal(await page.evaluate(`document.activeElement.matches('.lang-switch')`), true, 'focus stays on the language switch');
  assert.deepEqual(await page.evaluate(state), {
    path: '/uk/art.html',
    mark,
    lang: 'uk',
    title: 'Майже арт · Картини · Влад Філон',
    canonical: 'https://www.vladfilon.com/uk/art.html',
    description: 'Особисті картини Влада Філона олією та акрилом.',
    ogTitle: 'Майже арт · Картини · Влад Філон',
    alternates: 'en /art.html, uk /uk/art.html, x-default /art.html',
    heading: 'Картини, яких ніхто не просив',
    focus: 'A',
    announced: 'Майже арт · Картини · Влад Філон',
    scroll: left,
    sheets: 1,
  });
  assert.deepEqual(await page.evaluate('window.__pushed'), [`${browser.url}/uk/art.html`], 'one history.pushState with the new address: one page view for Vercel Web Analytics');
  assert.deepEqual(page.errors, []);
}));

test('a link to another page starts it at its top with the focus on the h1; Back and Forward swap too, and return to where each page was scrolled', options, () => withPage('/art.html', { width: 1280 }, async (page) => {
  const mark = await page.evaluate('window.__mark');
  await page.evaluate('scrollTo(0, 700)');
  const [x, y] = await centreOf(page, HOME_LINK);
  const left = await page.evaluate('Math.round(scrollY)'); // where Paintings is when the link is clicked
  assert.ok(left > 100, 'the page is scrolled before the click');
  await page.click(x, y);
  assert.ok(await until(page, `${onPath('/')} && document.querySelector('[data-js="work"]') !== null`));
  await untilEqual(page, `((now) => [now.mark, now.focus, now.scroll])(${state})`, [mark, 'H1', 0], 'a new page starts at the top, with the focus on its heading');
  await page.evaluate('scrollTo(0, 300)');
  await page.evaluate('history.back()');
  assert.ok(await until(page, `${onPath('/art.html')} && document.querySelector('.art-hero') !== null`));
  // The swap is done when focus and the scroll position are back as they were.
  await untilEqual(page, `((now) => [now.mark, now.lang, now.title, now.heading, now.focus, now.scroll])(${state})`, [mark, 'en', 'Almost Art · Paintings · Vlad Filon', 'Paintings nobody asked for', 'H1', left]);
  await page.evaluate('history.forward()');
  assert.ok(await until(page, `${onPath('/')} && document.querySelector('[data-js="work"]') !== null`));
  await untilEqual(page, `((now) => [now.mark, now.scroll])(${state})`, [mark, 300]);
  assert.equal((await page.evaluate('window.__pushed')).length, 1, 'Back and Forward push nothing');
  assert.deepEqual(page.errors, []);
}));

test('with music on, the same audio element plays on through the swap', options, () => withPage('/art.html', { width: 1280 }, async (page) => {
  await clickOn(page, '.site-nav [data-js="music-toggle"]');
  assert.ok(await until(page, 'window.__audio.length === 1 && !window.__audio[0].paused && window.__audio[0].currentTime > 0.3', 15000), 'the track plays');
  const before = await page.evaluate('({ time: window.__audio[0].currentTime, events: window.__audio[0].__events.join(","), mark: window.__mark })');
  await clickOn(page, '.lang-switch');
  assert.ok(await until(page, onPath('/uk/art.html')));
  await page.sleep(QUIET_MS); // it plays on for a while after the swap
  const afterSwap = await page.evaluate(`({ count: window.__audio.length, paused: window.__audio[0].paused, time: window.__audio[0].currentTime, events: window.__audio[0].__events.join(','), mark: window.__mark, pressed: document.querySelector('.site-nav [data-js="music-toggle"]').getAttribute('aria-pressed'), label: document.querySelector('.site-nav [data-js="music-text"]').textContent })`);
  assert.equal(afterSwap.mark, before.mark, 'no page load');
  assert.equal(afterSwap.count, 1, 'still one audio element');
  assert.equal(afterSwap.paused, false);
  assert.ok(!afterSwap.events.includes('pause') && !afterSwap.events.includes('emptied'), `no pause: ${afterSwap.events}`);
  assert.ok(afterSwap.time > before.time, 'the time keeps growing');
  assert.deepEqual([afterSwap.pressed, afterSwap.label], ['true', 'Музика грає'], 'the new page shows the music as on');
  await clickOn(page, '.site-nav [data-js="music-toggle"]');
  assert.ok(await until(page, 'window.__audio[0].paused'), 'the button on the new page stops the same track');
  assert.deepEqual(page.errors, []);
}));

test('the viewer, the theme switch and the phone menu work after a swap', options, () => withPage('/art.html', { width: 1280 }, async (page) => {
  await clickOn(page, '.lang-switch');
  assert.ok(await until(page, onPath('/uk/art.html')));
  await clickOn(page, '.art-wall__card');
  assert.deepEqual(await page.evaluate(`[document.querySelector('[data-js="viewer"]').open, document.querySelector('[data-js="viewer-title"]').textContent]`), [true, 'За Жаніачиком — Блакитні віконниці']);
  await page.press('ArrowRight');
  assert.equal(await page.evaluate(`document.querySelector('[data-js="viewer-counter"]').textContent`), '03 / 10');
  await page.evaluate('history.back()');
  assert.ok(await until(page, `${onPath('/art.html')} && !document.querySelector('dialog[open]')`), 'Back closes the open viewer and swaps');
  await clickOn(page, '.theme-toggle');
  assert.equal(await page.evaluate(`document.documentElement.getAttribute('data-theme')`), 'dark');
  await page.viewport(390, 844);
  await tapOn(page, '[data-js="menu-button"]');
  assert.equal(await page.evaluate(`document.querySelector('[data-js="menu-button"]').getAttribute('aria-expanded')`), 'true');
  await tapOn(page, '.phone-menu [hreflang]');
  assert.ok(await until(page, onPath('/uk/art.html')), 'the language link in the phone menu swaps too');
  assert.equal(await page.evaluate(`document.querySelector('[data-js="menu-button"]').getAttribute('aria-expanded')`), 'false', 'the new page starts with the menu closed');
  assert.equal(await page.evaluate(`document.documentElement.getAttribute('data-theme')`), 'dark', 'the theme stays');
  assert.deepEqual(page.errors, []);
}));

test('a swapped-in page is laid out exactly like the same page loaded directly', options, async () => {
  const boxes = `(async () => { await document.fonts.ready; await new Promise((resolve) => setTimeout(resolve, 600)); return [...document.querySelectorAll('.site-header__bar *, .art-hero *, .art-wall__head *')].filter((el) => el.getClientRects().length).map((el) => { const r = el.getBoundingClientRect(); return [el.className || el.tagName, Math.round(r.left * 10) / 10, Math.round(r.top * 10) / 10, Math.round(r.width * 10) / 10, Math.round(r.height * 10) / 10].join(' '); }); })()`;
  for (const [from, to, width] of [['/art.html', '/uk/art.html', 1280], ['/uk/art.html', '/art.html', 1440]]) {
    const direct = await browser.open(to, { width });
    const expected = await direct.evaluate(boxes);
    direct.disconnect();
    const page = await browser.open(from, { width, inject: PROBE });
    await clickOn(page, '.lang-switch');
    assert.ok(await until(page, onPath(to)));
    await page.mouseMove(5, 500);
    assert.deepEqual(await page.evaluate(boxes), expected, `${from} → ${to}`);
    await settle(page);
    const unloaded = await page.evaluate(`[...document.querySelectorAll('img')].filter((img) => img.getClientRects().length && !(img.complete && img.naturalWidth > 0)).map((img) => img.getAttribute('src'))`);
    assert.deepEqual(unloaded, [], 'every picture of the swapped-in page has loaded');
    page.disconnect();
  }
});

async function listenerCount(page, expression) {
  const { result } = await page.send('Runtime.evaluate', { expression });
  const { listeners } = await page.send('DOMDebugger.getEventListeners', { objectId: result.objectId });
  return listeners.length;
}

test('ten swaps in a row leave no duplicate listeners', options, () => withPage('/art.html', { width: 1280 }, async (page) => {
  const counts = async () => ({ window: await listenerCount(page, 'window'), document: await listenerCount(page, 'document') });
  await clickOn(page, '.lang-switch');
  assert.ok(await until(page, onPath('/uk/art.html')));
  const first = await counts();
  for (let i = 0; i < 10; i++) {
    const target = i % 2 === 0 ? '/art.html' : '/uk/art.html';
    await clickOn(page, '.lang-switch');
    assert.ok(await until(page, onPath(target)), `swap ${i + 1} to ${target}`);
  }
  assert.deepEqual(await counts(), first, 'listeners on window and document after one swap and after eleven');
  await clickOn(page, '.theme-toggle');
  assert.equal(await page.evaluate(`document.documentElement.getAttribute('data-theme')`), 'dark', 'one click on the theme switch changes the theme once');
  await clickOn(page, '.art-wall__card');
  await page.press('ArrowRight');
  assert.equal(await page.evaluate(`document.querySelector('[data-js="viewer-counter"]').textContent`), '03 / 10', 'one arrow key moves one painting');
  assert.equal((await page.evaluate('window.__pushed')).length, 11);
  assert.deepEqual(page.errors, []);
}));

test('a staged page of another kind: style sheet and features are switched, with no page load', options, async () => {
  const listed = new Map(overrides);
  listed.set('/art.html', readDist('art.html').replace(/(<meta name="vf-pages" content="[^"]*)"/, '$1 /staged/uk/art.html"').replace(/href="\/uk\/art\.html" hreflang="uk"/g, 'href="/staged/uk/art.html" hreflang="uk"'));
  const other = await startBrowser({ overrides: listed });
  try {
    const page = await other.open('/art.html', { width: 1280, inject: PROBE });
    const look = `({ sheets: [...document.querySelectorAll('link[rel="stylesheet"]')].map((link) => link.getAttribute('href') + ' ' + (link.media || 'all')).join(', '), border: getComputedStyle(document.querySelector('.site-footer')).borderTopColor, variant: document.documentElement.getAttribute('data-variant'), mark: window.__mark })`;
    const first = await page.evaluate(look);
    assert.deepEqual([first.sheets, first.border, first.variant], [`${sheet} all`, 'rgb(20, 17, 11)', null]);
    await clickOn(page, '.lang-switch');
    assert.ok(await until(page, onPath('/staged/uk/art.html')));
    const second = await page.evaluate(look);
    assert.deepEqual([second.sheets, second.border, second.variant, second.mark], ['/staged/variant.css all', 'rgb(1, 2, 3)', 'on', first.mark], 'one style sheet, the new one; the new features run; no page load');
    await clickOn(page, '.art-wall__card');
    assert.equal(await page.evaluate(`document.querySelector('[data-js="viewer"]').open`), false, 'the features of the first page are stopped');
    await page.evaluate('history.back()');
    assert.ok(await until(page, `${onPath('/art.html')} && document.documentElement.getAttribute('data-variant') === null`));
    const third = await page.evaluate(look);
    assert.deepEqual([third.sheets, third.border, third.variant, third.mark], [`${sheet} all`, 'rgb(20, 17, 11)', null, first.mark], 'Back brings the first style sheet and features, and stops the others');
    await clickOn(page, '.art-wall__card');
    assert.equal(await page.evaluate(`document.querySelector('[data-js="viewer"]').open`), true);
    assert.deepEqual(page.errors, []);
    page.disconnect();
  } finally {
    await other.close();
  }
});

test('a failed fetch falls back to a normal page load', options, () => withPage('/art.html', { width: 1280 }, async (page) => {
  const mark = await page.evaluate('window.__mark');
  page.on((message) => {
    if (message.method === 'Fetch.requestPaused') page.send('Fetch.failRequest', { requestId: message.params.requestId, errorReason: 'Failed' }).catch(() => {});
  });
  await page.send('Fetch.enable', { patterns: [{ urlPattern: '*/uk/art.html', resourceType: 'Fetch' }, { urlPattern: '*/uk/art.html', resourceType: 'XHR' }] });
  await clickOn(page, '.lang-switch');
  assert.ok(await until(page, `${onPath('/uk/art.html')} && window.__mark !== ${mark}`), 'the Ukrainian page is loaded by the browser itself');
  assert.equal(await page.evaluate('document.documentElement.lang'), 'uk');
}));

test('legacy pages, new tabs, modified clicks and anchors are left to the browser', options, () => withPage('/art.html', { width: 1280 }, async (page) => {
  const mark = await page.evaluate('window.__mark');
  const [x, y] = await centreOf(page, '.lang-switch');
  await page.click(x, y, 8); // Shift + click: the browser opens a new window, this page stays
  await page.sleep(QUIET_MS);
  assert.deepEqual(await page.evaluate('[location.pathname, window.__mark, window.__pushed.length]'), ['/art.html', mark, 0]);
  await page.evaluate(`document.querySelector('.lang-switch').setAttribute('target', '_blank')`);
  await clickOn(page, '.lang-switch');
  await page.sleep(QUIET_MS);
  assert.deepEqual(await page.evaluate('[location.pathname, window.__pushed.length]'), ['/art.html', 0], 'a link with target="_blank" is not swapped');
  await page.evaluate(`document.querySelector('.skip-link').focus()`);
  await page.press('Enter');
  await untilEqual(page, '[location.pathname, location.hash, window.__mark, window.__pushed.length]', ['/art.html', '#main', mark, 0], 'the skip link is an anchor on this page');
  // Paintings links to no legacy page itself, so a link is borrowed: to a legacy page while one is left, then to the
  // 404 page, which is not in the list of soft pages either.
  const outside = Object.values(legacyRoutes)[0] || '/404.html';
  await page.evaluate(`document.querySelector('.site-footer__home').setAttribute('href', '${outside}')`);
  await clickOn(page, '.site-footer__home');
  assert.ok(await until(page, `location.pathname === '${outside}' && window.__mark !== ${mark}`), 'a link to a page outside the list is a normal load');
}));

test('without JavaScript the language link loads the other page', options, () => withPage('/art.html', { width: 1280, scripts: false, inject: '' }, async (page) => {
  await clickOn(page, '.lang-switch');
  await untilEqual(page, `[location.pathname, document.documentElement.lang, document.querySelector('h1').innerText.replace(/\\n/g, ' ')]`, ['/uk/art.html', 'uk', 'Картини, яких ніхто не просив']);
}));
