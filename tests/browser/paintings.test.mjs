// Behaviour of the Paintings page: viewer, menu, theme, language, music button, skip link, with mouse, touch and keyboard.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { WIDTHS, clickOn, contrast, focusRingContrast, noSidewaysScroll, noSmallText, phoneTargets, problems, settle, startBrowser, tapOn } from '../lib/browser.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser.close(); });

const options = { timeout: 90000 };
const viewerState = `(() => {
  const dialog = document.querySelector('[data-js="viewer"]');
  const image = dialog.querySelector('[data-js="viewer-image"]');
  return {
    open: dialog.open,
    title: dialog.querySelector('[data-js="viewer-title"]').textContent,
    medium: dialog.querySelector('[data-js="viewer-medium"]').textContent,
    counter: dialog.querySelector('[data-js="viewer-counter"]').textContent,
    alt: image.alt,
    src: new URL(image.src).pathname,
    size: image.getAttribute('width') + 'x' + image.getAttribute('height'),
    focus: document.activeElement.getAttribute('data-js'),
    focusInside: dialog.contains(document.activeElement),
  };
})()`;

async function withPage(pathname, pageOptions, run) {
  const page = await browser.open(pathname, pageOptions);
  try { await run(page); } finally { page.disconnect(); }
}

test('viewer, keyboard: Enter opens it on the chosen painting, arrows step, Escape closes and focus returns', options, () => withPage('/art.html', { width: 1280 }, async (page) => {
  await page.evaluate(`document.querySelectorAll('[data-js="painting"]')[1].focus()`);
  await page.press('Enter');
  await page.sleep(150);
  let state = await page.evaluate(viewerState);
  assert.deepEqual([state.open, state.title, state.medium, state.counter, state.focus], [true, 'After Janiaczyk — Blue Shutters', 'Oil on canvas', '02 / 10', 'viewer-close']);
  assert.deepEqual([state.alt, state.src, state.size], ['After Janiaczyk — Blue Shutters', '/assets/images/art/art-shutters.webp', '1328x1600']);
  await page.press('ArrowRight');
  assert.equal((await page.evaluate(viewerState)).counter, '03 / 10');
  await page.press('ArrowLeft'); await page.press('ArrowLeft'); await page.press('ArrowLeft');
  state = await page.evaluate(viewerState);
  assert.deepEqual([state.counter, state.title], ['10 / 10', 'Chicago, Looking Up'], 'the wall wraps around');
  for (let i = 0; i < 5; i++) { await page.press('Tab'); assert.ok((await page.evaluate(viewerState)).focusInside, 'Tab stays inside the viewer'); }
  await page.press('Escape');
  await page.sleep(100);
  assert.equal((await page.evaluate(viewerState)).open, false);
  assert.equal(await page.evaluate(`[...document.querySelectorAll('[data-js="painting"]')].indexOf(document.activeElement)`), 1, 'focus is back on the painting');
  assert.deepEqual(page.errors, []);
}));

test('viewer, mouse: a click opens it, the arrow buttons step, a click outside the painting closes it', options, () => withPage('/uk/art.html', { width: 1440 }, async (page) => {
  await clickOn(page, '.art-wall__card:nth-of-type(5)');
  await page.sleep(200);
  let state = await page.evaluate(viewerState);
  assert.deepEqual([state.open, state.title, state.counter], [true, 'Плавці на відкритій воді — автопортрет', '06 / 10']);
  await clickOn(page, '[data-js="viewer-next"]');
  assert.equal((await page.evaluate(viewerState)).counter, '07 / 10');
  await clickOn(page, '[data-js="viewer-previous"]');
  assert.equal((await page.evaluate(viewerState)).counter, '06 / 10');
  await clickOn(page, '[data-js="viewer-image"]');
  assert.equal((await page.evaluate(viewerState)).open, true, 'a click on the painting keeps it open');
  await page.click(8, 450);
  assert.equal((await page.evaluate(viewerState)).open, false, 'a click on the dark area closes it');
  await clickOn(page, '.painting-card--hero');
  await page.sleep(200);
  assert.equal((await page.evaluate(viewerState)).title, 'За Мунком — Крик');
  await clickOn(page, '[data-js="viewer-close"]');
  assert.equal((await page.evaluate(viewerState)).open, false);
  assert.deepEqual(page.errors, []);
}));

test('viewer, touch on a phone: a tap opens it; the controls sit under the painting, are large enough and readable', options, () => withPage('/art.html', { width: 360 }, async (page) => {
  await settle(page);
  await tapOn(page, '.art-wall__card:nth-of-type(2)');
  await page.sleep(400);
  const state = await page.evaluate(viewerState);
  assert.deepEqual([state.open, state.title, state.counter], [true, 'Mountain River', '03 / 10']);
  const layout = await page.evaluate(`(() => { const box = (name) => document.querySelector('[data-js="viewer-' + name + '"]').getBoundingClientRect(); return { image: box('image').bottom, previous: box('previous').top, next: box('next').top, title: box('title').bottom, height: innerHeight, page: getComputedStyle(document.documentElement).overflow }; })()`);
  assert.ok(layout.previous >= layout.image && layout.next >= layout.image, 'the arrows are under the painting');
  assert.ok(layout.title <= layout.height, 'the caption fits the screen');
  assert.equal(layout.page, 'hidden', 'the page behind does not scroll');
  await tapOn(page, '[data-js="viewer-next"]');
  assert.equal((await page.evaluate(viewerState)).counter, '04 / 10');
  assert.deepEqual(await problems(page, phoneTargets), []);
  assert.deepEqual(await problems(page, contrast), []);
  assert.deepEqual(await problems(page, noSmallText), []);
  assert.deepEqual(await problems(page, noSidewaysScroll), []);
  await tapOn(page, '[data-js="viewer-close"]');
  assert.equal((await page.evaluate(viewerState)).open, false);
  assert.deepEqual(page.errors, []);
}));

const menuState = `(() => {
  const button = document.querySelector('[data-js="menu-button"]');
  const menu = document.querySelector('[data-js="phone-menu"]');
  return { expanded: button.getAttribute('aria-expanded'), name: button.getAttribute('aria-label'), label: button.innerText.replace(/\\s+/g, ' ').trim(), shown: getComputedStyle(menu).display !== 'none', links: [...menu.querySelectorAll('a, button')].filter((el) => el.getClientRects().length).length };
})()`;

test('phone menu: the button opens and closes it; label, name and aria-expanded follow', options, () => withPage('/uk/art.html', { width: 390 }, async (page) => {
  assert.deepEqual(await page.evaluate(menuState), { expanded: 'false', name: 'Відкрити меню', label: 'МЕНЮ', shown: false, links: 0 });
  await tapOn(page, '[data-js="menu-button"]');
  assert.deepEqual(await page.evaluate(menuState), { expanded: 'true', name: 'Закрити меню', label: 'ЗАКРИТИ ✕', shown: true, links: 6 });
  assert.deepEqual(await problems(page, phoneTargets), []);
  assert.deepEqual(await problems(page, contrast), []);
  await page.evaluate(`document.querySelector('[data-js="menu-button"]').focus()`);
  await page.press('Enter');
  assert.equal((await page.evaluate(menuState)).expanded, 'false', 'Enter on the button closes it');
  await page.press(' ');
  assert.equal((await page.evaluate(menuState)).expanded, 'true', 'Space opens it');
  await page.viewport(1280, 900);
  await page.sleep(150);
  assert.equal((await page.evaluate(menuState)).expanded, 'false', 'the menu closes when the window becomes a laptop');
  assert.deepEqual(page.errors, []);
}));

const themeState = `({ theme: document.documentElement.getAttribute('data-theme') || 'light', stored: localStorage.getItem('vf-theme'), paper: getComputedStyle(document.querySelector('.page')).backgroundColor, icons: [...document.querySelectorAll('.theme-toggle [aria-hidden]')].filter((el) => el.getClientRects().length).map((el) => el.textContent).join('') })`;

test('theme: the switch changes it, the choice is kept and applied before the first paint', options, () => withPage('/art.html', { width: 1280 }, async (page) => {
  assert.deepEqual(await page.evaluate(themeState), { theme: 'light', stored: 'light', paper: 'rgb(244, 241, 232)', icons: '☾' });
  await clickOn(page, '.theme-toggle');
  await page.sleep(600);
  assert.deepEqual(await page.evaluate(themeState), { theme: 'dark', stored: 'dark', paper: 'rgb(12, 11, 7)', icons: '☀' });
  await page.goto(`${browser.url}/uk/art.html`);
  assert.equal((await page.evaluate(themeState)).theme, 'dark', 'the next page starts dark');
  await page.evaluate(`document.querySelector('.theme-toggle').focus()`);
  await page.press('Enter');
  assert.equal((await page.evaluate(themeState)).theme, 'light', 'Enter on the switch works');
  await page.viewport(390, 844);
  await tapOn(page, '[data-js="menu-button"]');
  await tapOn(page, '.phone-menu [data-js="theme-toggle"]');
  assert.deepEqual([(await page.evaluate(themeState)).theme, (await page.evaluate(themeState)).stored], ['dark', 'dark'], 'the switch in the phone menu works');
  assert.deepEqual(page.errors, []);
}));

test('language: the switch is a link to the same page in the other language', options, () => withPage('/art.html', { width: 1280 }, async (page) => {
  await clickOn(page, '.lang-switch');
  await page.sleep(500);
  assert.deepEqual(await page.evaluate(`[location.pathname, document.documentElement.lang, document.querySelector('h1').innerText.replace(/\\n/g, ' ')]`), ['/uk/art.html', 'uk', 'Картини, яких ніхто не просив']);
  assert.equal(await page.evaluate(`document.querySelector('.lang-switch__option--current').textContent`), 'УКР');
  await page.evaluate(`document.querySelector('.lang-switch').focus()`);
  await page.press('Enter');
  await page.sleep(500);
  assert.deepEqual(await page.evaluate(`[location.pathname, document.documentElement.lang]`), ['/art.html', 'en']);
  assert.deepEqual(page.errors, []);
}));

const musicState = `(() => { const b = [...document.querySelectorAll('[data-js="music-toggle"]')].find((el) => el.getClientRects().length); return { pressed: b.getAttribute('aria-pressed'), text: b.querySelector('[data-js="music-text"]').textContent, name: b.getAttribute('aria-label'), stored: localStorage.getItem('vf-music'), bar: getComputedStyle(b.querySelector('[data-js="music-bar"]')).backgroundColor, height: Math.round(b.getBoundingClientRect().height) }; })()`;

test('music button on a laptop: a click starts it, another click stops it; the label and the bars follow', options, () => withPage('/art.html', { width: 1280 }, async (page) => {
  assert.deepEqual(await page.evaluate(musicState), { pressed: 'false', text: 'Music', name: null, stored: 'off', bar: 'rgb(20, 17, 11)', height: 34 });
  await clickOn(page, '.site-nav [data-js="music-toggle"]');
  await page.sleep(900);
  const on = await page.evaluate(musicState);
  assert.equal(on.pressed, 'true');
  assert.ok(['Music on', 'Tap to play'].includes(on.text), on.text);
  assert.deepEqual([on.stored, on.bar], ['on', 'rgb(214, 35, 26)']);
  await page.evaluate(`document.querySelector('.site-nav [data-js="music-toggle"]').focus()`);
  if (on.text === 'Music on') {
    await page.press('Enter');
    await page.sleep(500);
    assert.deepEqual([(await page.evaluate(musicState)).pressed, (await page.evaluate(musicState)).text, (await page.evaluate(musicState)).stored], ['false', 'Music', 'off']);
  }
  assert.deepEqual(page.errors, []);
}));

test('music button on a narrow phone: bars only, 44 px, named by its state', options, () => withPage('/uk/art.html', { width: 360 }, async (page) => {
  const state = await page.evaluate(musicState);
  assert.deepEqual([state.pressed, state.text, state.name, state.height], ['false', '', 'Музика', 44]);
  assert.deepEqual(page.errors, []);
}));

test('skip link: the first Tab shows it, Enter moves to the content', options, () => withPage('/art.html', { width: 1280 }, async (page) => {
  await page.press('Tab');
  const link = await page.evaluate(`(() => { const el = document.activeElement; const r = el.getBoundingClientRect(); return { text: el.textContent, top: r.top, left: r.left }; })()`);
  assert.equal(link.text, 'Skip to content');
  assert.ok(link.top >= 0 && link.left >= 0, 'the skip link is on screen while it has focus');
  await page.press('Enter');
  await page.sleep(150);
  assert.equal(await page.evaluate('document.activeElement.id'), 'main');
}));

test('cursor ring: hidden until the mouse moves, then it follows the mouse; images are protected', options, () => withPage('/art.html', { width: 1280 }, async (page) => {
  const ring = `(() => { const el = document.querySelector('[data-js="cursor-ring"]'); const cs = getComputedStyle(el); return { state: el.getAttribute('data-state'), shown: cs.display !== 'none' && cs.opacity !== '0', moved: el.style.transform !== '' }; })()`;
  assert.deepEqual(await page.evaluate(ring), { state: null, shown: false, moved: false }, 'hidden before the first mouse move');
  await page.evaluate(`dispatchEvent(new PointerEvent('pointermove', { pointerType: 'touch', clientX: 300, clientY: 300, bubbles: true }))`);
  await page.sleep(200);
  assert.equal((await page.evaluate(ring)).state, null, 'a touch move on a mouse device does not show it');
  await page.mouseMove(400, 300);
  await page.sleep(500);
  assert.deepEqual(await page.evaluate(ring), { state: 'on', shown: true, moved: true });
  const blocked = await page.evaluate(`['contextmenu', 'dragstart'].map((type) => !document.querySelector('.painting-card__image').dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true })))`);
  assert.deepEqual(blocked, [true, true], 'no context menu and no drag on a painting');
  assert.deepEqual(page.errors, []);
}));

test('cursor ring: never after a tap on a phone', options, () => withPage('/art.html', { width: 390 }, async (page) => {
  const ring = `(() => { const el = document.querySelector('[data-js="cursor-ring"]'); return { state: el.getAttribute('data-state'), display: getComputedStyle(el).display, moved: el.style.transform !== '' }; })()`;
  await tapOn(page, '.art-wall__title');
  await tapOn(page, '.art-hero__lead');
  await page.sleep(300);
  assert.deepEqual(await page.evaluate(ring), { state: null, display: 'none', moved: false });
  await tapOn(page, '.art-wall__card');
  await page.sleep(300);
  assert.equal(await page.evaluate(`document.querySelector('[data-js="viewer"]').open`), true, 'the tap itself works');
  assert.deepEqual(await page.evaluate(ring), { state: null, display: 'none', moved: false }, 'also with the viewer open');
}));

for (const [pathname, text] of [['/art.html', 'Skip to content'], ['/uk/art.html', 'Перейти до вмісту']]) {
  for (const width of WIDTHS) {
    test(`skip link on ${pathname} at ${width} px is at least 44 px high`, options, () => withPage(pathname, { width }, async (page) => {
      await page.press('Tab');
      const link = await page.evaluate(`(() => { const el = document.activeElement; const r = el.getBoundingClientRect(); return { text: el.textContent, height: r.height, top: r.top, right: r.right, window: innerWidth }; })()`);
      assert.equal(link.text, text);
      assert.ok(link.height >= 44, `the skip link is ${link.height} px high`);
      assert.ok(link.top >= 0 && link.right <= link.window, 'it is inside the window');
    }));
  }
}

// The hero painting lies on the rule colour. In the dark theme that is #6b6052, where the approved ring
// #8FA2FF reaches 2.6:1, not 3:1. Open question for Vlad (step 1 follow-up report); delete this entry when it is settled.
const RING_BELOW_3 = [{ control: 'painting-card--hero', theme: 'dark' }];

for (const theme of ['light', 'dark']) {
  for (const [name, width, prepare] of [
    ['page', 1280, async () => {}],
    ['phone menu open', 390, async (page) => { await tapOn(page, '[data-js="menu-button"]'); }],
    ['viewer open', 1280, async (page) => { await clickOn(page, '.art-wall__card'); await page.sleep(300); }],
    ['viewer open on a phone', 390, async (page) => { await tapOn(page, '.art-wall__card'); await page.sleep(300); }],
  ]) {
    test(`focus ring, ${theme} theme, ${name}: at least 3:1 against the surface around every control`, options, () => withPage('/art.html', { width, theme }, async (page) => {
      await prepare(page);
      await page.press('Tab');
      const rings = await problems(page, focusRingContrast);
      assert.ok(rings.length >= 3, 'controls were measured');
      const known = (ring) => RING_BELOW_3.some((entry) => entry.control === ring.control && entry.theme === theme);
      const low = rings.filter((ring) => ring.ratio < 3 && !known(ring));
      assert.deepEqual(low, [], 'focus rings under 3:1');
      for (const ring of rings.filter(known)) assert.ok(ring.ratio < 3, `${ring.control} now reaches ${ring.ratio}:1: delete it from RING_BELOW_3`);
    }));
  }
}

test('without JavaScript: content is readable, the menu is open, the language link works', options, () => withPage('/art.html', { width: 390, scripts: false }, async (page) => {
  await page.sleep(900);
  const state = await page.evaluate(`(() => {
    const shown = (selector) => [...document.querySelectorAll(selector)].filter((el) => el.getClientRects().length).length;
    return { heading: document.querySelector('h1').innerText.replace(/\\n/g, ' '), lead: getComputedStyle(document.querySelector('.art-hero__lead')).opacity, menuLinks: shown('.phone-menu a'), paintings: shown('.painting-card__image'), scriptOnly: shown('.u-js-only'), language: document.querySelector('.phone-menu [hreflang]').getAttribute('href') };
  })()`);
  assert.deepEqual(state, { heading: 'Paintings nobody asked for', lead: '1', menuLinks: 5, paintings: 10, scriptOnly: 0, language: '/uk/art.html' });
  assert.deepEqual(await problems(page, noSidewaysScroll), []);
}));
