// The hero of the home page. Laptops: a composition the visitor can rearrange with the pointer and the keyboard; it
// is kept in localStorage (vf-hero-v7), "Restore balance" brings the default back, and a hint under it shows until
// the first change (vf-hint-seen). Phones: four service tiles and "Principles I work by" open a sheet from the
// bottom. The photo and the tilt have their own file: hero-portrait.test.mjs.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { MENU_OPEN, clickOn, startBrowser, tapOn } from '../lib/browser.mjs';
import { until, untilEqual } from '../lib/wait.mjs';
import { principles } from '../../src/data/principles.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 120000 };
const READY = `document.querySelector('[data-js="hero-block"] [data-resize]') !== null && document.querySelector('[data-js="faq-question"]').getAttribute('aria-expanded') === 'false'`;
const STILL = `document.getAnimations().every((motion) => motion.playState !== 'running')`;
// The arrangement on screen: every block's column, row, width and height, as the style sheet reads them.
const LAYOUT = `Object.fromEntries([...document.querySelectorAll('[data-js="hero-block"]')].map((block) => { const style = getComputedStyle(block); return [block.dataset.block, ['col', 'row', 'w', 'h'].map((field) => parseFloat(style.getPropertyValue('--' + field)))]; }))`;
const SAVED = `(() => { const saved = JSON.parse(localStorage.getItem('vf-hero-v7') || 'null'); return saved && Object.fromEntries(Object.entries(saved).map(([id, block]) => [id, [block.col, block.row, block.w, block.h]])); })()`;
const HINT = `[document.querySelector('[data-js="hero-hint"]').hidden, localStorage.getItem('vf-hint-seen')]`;
const RESTORE = `document.querySelector('[data-js="hero-restore"]').hidden`;
const block = (id) => `document.querySelector('[data-js="hero-block"][data-block="${id}"]')`;

async function withPage(pathname, pageOptions, run) {
  const page = await browser.open(pathname, pageOptions);
  // The window has the keyboard focus, as a visitor's has: focus events reach the page.
  await page.send('Emulation.setFocusEmulationEnabled', { enabled: true });
  try { await until(page, READY); await run(page); assert.deepEqual(page.errors, [], 'console errors'); } finally { page.disconnect(); }
}
/** Opens the page again, as a visitor who comes back: the storage of the first visit is still there. */
async function comeBack(page) {
  await page.goto(await page.evaluate('location.href'));
  await until(page, READY);
}

for (const [width, pathname] of [[1280, '/'], [900, '/uk/'], [1440, '/uk/']]) {
  test(`${width} px ${pathname}: the hero is at least 760 px high and grows until the text of APPROACH fits; no service number is faded`, options, () => withPage(pathname, { width }, async (page) => {
    await page.evaluate('document.fonts.ready');
    const got = await page.evaluate(`(() => {
      const hero = document.querySelector('[data-js="hero"]');
      const text = ${block('about')};
      const last = text.querySelector('.hero-approach__text').getBoundingClientRect();
      return {
        height: Math.round(hero.getBoundingClientRect().height), set: hero.style.height,
        fits: last.bottom <= text.getBoundingClientRect().bottom - parseFloat(getComputedStyle(text).paddingBottom) + 1,
        numbers: [...document.querySelectorAll('[data-js="hero-service-number"]')].map((number) => getComputedStyle(number).opacity).join(),
        focusable: [...document.querySelectorAll('[data-js="hero-block"]')].every((el) => el.tabIndex === 0),
      };
    })()`);
    assert.ok(got.height >= 760 && got.set === `${got.height}px`, `the hero is ${got.height} px (${got.set})`);
    assert.deepEqual([got.fits, got.numbers, got.focusable], [true, '1,1,1,1', true]);
  }));
}

test('the keyboard: arrows move a block and Shift + arrows resize it within its limits; the arrangement is kept; "Restore balance" brings the default back', options, () => withPage('/', { width: 1280 }, async (page) => {
  const start = await page.evaluate(LAYOUT);
  assert.deepEqual(await page.evaluate(`[${SAVED}, ${RESTORE}, ...${HINT}]`), [null, true, false, null], 'a first visit: nothing kept, no Restore, the hint shows');
  await page.evaluate(`${block('portrait')}.focus()`);
  assert.equal(await page.evaluate(`document.querySelector('[data-js="hero"]').hasAttribute('data-editing')`), true, 'the grid shows while a block has the focus');
  await page.press('ArrowLeft');
  const [col, row, w, h] = start.portrait;
  await untilEqual(page, `${LAYOUT}.portrait`, [col - 1, row, w, h]);
  await untilEqual(page, `[${SAVED}.portrait, ${RESTORE}, ...${HINT}]`, [[col - 1, row, w, h], false, true, '1'], 'kept; Restore shows; the hint is gone for good');
  // The portrait is 2 to 3 columns wide: it gets narrower once and no further.
  for (let i = 0; i < 3; i++) await page.press('ArrowLeft', { shift: true });
  await untilEqual(page, `${LAYOUT}.portrait`, [col - 1, row, 2, h]);
  for (let i = 0; i < 3; i++) await page.press('ArrowRight', { shift: true });
  await untilEqual(page, `${LAYOUT}.portrait`, [col - 1, row, 3, h]);
  // At the edge of the grid a block stays inside.
  for (let i = 0; i < 14; i++) await page.press('ArrowLeft');
  assert.equal(await page.evaluate(`${LAYOUT}.portrait[0]`), 0);
  await clickOn(page, '[data-js="hero-restore"]');
  await untilEqual(page, `[${LAYOUT}, ${SAVED}, ${RESTORE}]`, [start, start, true]);
}));

test('the pointer: a block dropped on another changes places with it, also on the next visit; a pulled corner resizes it', options, () => withPage('/', { width: 1280, reducedMotion: true }, async (page) => {
  const start = await page.evaluate(LAYOUT);
  const centre = (id) => page.evaluate(`(() => { const box = ${block(id)}.getBoundingClientRect(); return [box.left + box.width / 2, box.top + box.height / 2]; })()`);
  const drag = async (from, to) => {
    const mouse = (type, [x, y], buttons) => page.send('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons, clickCount: 1 });
    await mouse('mouseMoved', from, 0);
    await mouse('mousePressed', from, 1);
    for (let step = 1; step <= 6; step++) await mouse('mouseMoved', [from[0] + ((to[0] - from[0]) * step) / 6, from[1] + ((to[1] - from[1]) * step) / 6], 1);
    await mouse('mouseReleased', to, 0);
  };
  await drag(await centre('red'), await centre('blue'));
  await until(page, `${SAVED} !== null`);
  const swapped = await page.evaluate(LAYOUT);
  assert.deepEqual([swapped.red.slice(0, 2), swapped.blue.slice(0, 2)], [start.blue.slice(0, 2), start.red.slice(0, 2)], 'red and blue changed places');
  assert.deepEqual([swapped.red.slice(2), swapped.blue.slice(2)], [start.red.slice(2), start.blue.slice(2)], 'each kept its size');
  assert.deepEqual(await page.evaluate(`[${RESTORE}, ...${HINT}]`), [false, true, '1']);
  await comeBack(page);
  assert.deepEqual(await page.evaluate(`[${LAYOUT}, ${RESTORE}, ${HINT}[0]]`), [swapped, false, true], 'the next visit starts from the kept arrangement');

  await clickOn(page, '[data-js="hero-restore"]');
  await untilEqual(page, LAYOUT, start);
  // The corner of the portrait, pulled one column to the right.
  const corner = await page.evaluate(`(() => { const box = ${block('portrait')}.querySelector('[data-resize]').getBoundingClientRect(); return [box.left + box.width / 2, box.top + box.height / 2]; })()`);
  const cell = await page.evaluate(`(document.querySelector('[data-js="hero"]').getBoundingClientRect().width - 12) / 12`);
  await drag(corner, [corner[0] + cell, corner[1]]);
  const [col, row, w, h] = start.portrait;
  await untilEqual(page, `${LAYOUT}.portrait`, [col, row, Math.min(3, w + 1), h]);
}));

test('the hint under the hero: its Close hides it for good and hands the focus to "Selected Work"; a kept arrangement that no longer fits is dropped', options, () => withPage('/', { width: 1280 }, async (page) => {
  assert.deepEqual(await page.evaluate(HINT), [false, null]);
  assert.ok(await page.evaluate(`document.querySelector('[data-js="hero-hint"]').getBoundingClientRect().top >= document.querySelector('[data-js="hero"]').getBoundingClientRect().bottom - 1`), 'the hint is under the hero');
  await page.evaluate(`document.querySelector('[data-js="hero-hint-close"]').focus()`);
  await page.press('Enter');
  await untilEqual(page, `[...${HINT}, document.activeElement.getAttribute('data-js')]`, [true, '1', 'work-title']);
  await page.evaluate(`localStorage.setItem('vf-hero-v7', JSON.stringify({ red: { col: 0, row: 0, w: 12, h: 8 } }))`);
  await comeBack(page);
  assert.deepEqual(await page.evaluate(`[${HINT}[0], ${SAVED}, ${RESTORE}]`), [true, null, true], 'the hint stays away; the broken arrangement is gone');
}));

test('phones: the hero is laid out by the style sheet: 03 black at the bottom left, 04 yellow at the bottom right; nothing is kept or restored', options, () => withPage('/', { width: 390, height: 664 }, async (page) => {
  const got = await page.evaluate(`(() => {
    const box = (id) => ${block('ID')}.getBoundingClientRect();
    const tile = (id) => { const el = ${block('ID')}; return [el.querySelector('[data-js="hero-service-number"]').textContent, getComputedStyle(el).backgroundColor]; };
    const [red, blue, black, yellow] = ['red', 'blue', 'black', 'yellow'].map((id) => document.querySelector('[data-js="hero-block"][data-block="' + id + '"]').getBoundingClientRect());
    return {
      order: [...document.querySelectorAll('[data-js="hero-service-number"]')].map((number) => number.textContent).join(),
      black: [black.left < yellow.left, Math.abs(black.top - yellow.top) <= 1, black.top > red.top && black.top > blue.top],
      colours: ['black', 'yellow'].map((id) => getComputedStyle(document.querySelector('[data-js="hero-block"][data-block="' + id + '"]')).backgroundColor),
      style: [...document.querySelectorAll('[data-js="hero-block"]')].map((el) => el.getAttribute('style') || '').join(''),
      height: document.querySelector('[data-js="hero"]').style.height,
      tabbable: [...document.querySelectorAll('[data-js="hero-block"]')].filter((el) => el.hasAttribute('tabindex')).length,
      controls: [document.querySelector('[data-js="hero-restore"]').getClientRects().length, document.querySelector('[data-js="hero-hint"]').getClientRects().length],
    };
  })()`.replaceAll(`${block('ID')}`, `document.querySelector('[data-js="hero-block"][data-block="' + id + '"]')`));
  assert.deepEqual(got, { order: '01,02,03,04', black: [true, true, true], colours: ['rgb(20, 17, 11)', 'rgb(242, 194, 0)'], style: '', height: '', tabbable: 0, controls: [0, 0] });
}));

test('phones: on a tall screen the tiles fill the screen under the header, and keep their size when the menu opens over them', options, () => withPage('/', { width: 390, height: 844 }, async (page) => {
  const stage = `Math.round(document.querySelector('[data-js="hero-stage"]').getBoundingClientRect().height)`;
  const bar = await page.evaluate(`Math.round(document.querySelector('.site-header__bar').getBoundingClientRect().height)`);
  await untilEqual(page, stage, 844 - bar - 58, 'the window, less the header and the strip under the tiles');
  await tapOn(page, '[data-js="menu-button"]');
  await until(page, MENU_OPEN);
  await page.evaluate('dispatchEvent(new Event("resize"))'); // whatever makes the hero measure again
  await page.sleep(300);
  assert.equal(await page.evaluate(stage), 844 - bar - 58, 'the same height with the menu open');
}));

test('phones: a service tile opens a sheet with its number, name and description; Close and Escape give the focus back; the page behind still scrolls', options, () => withPage('/uk/', { width: 390, height: 664, reducedMotion: true }, async (page) => {
  const sheet = `(() => {
    const el = document.querySelector('[data-js="hero-sheet"]');
    const text = (name) => el.querySelector('[data-js="hero-sheet-' + name + '"]').textContent;
    return { open: el.hasAttribute('data-open'), inert: el.inert, colour: el.getAttribute('data-colour'), name: el.getAttribute('aria-label'), number: text('number'), title: text('title'), text: text('text'), next: el.querySelector('[data-js="hero-sheet-next"]').hidden, focus: document.activeElement.getAttribute('data-js') };
  })()`;
  assert.deepEqual(await page.evaluate(`[${sheet}.open, ${sheet}.inert]`), [false, true]);
  const tile = await page.evaluate(`(() => { const el = ${block('black')}; return [el.querySelector('[data-js="hero-service-number"]').textContent, el.querySelector('[data-js="hero-service-title"]').dataset.name, el.querySelector('[data-js="hero-service-description"]').textContent]; })()`);
  await tapOn(page, `[data-block="black"] [data-js="hero-service"]`);
  await untilEqual(page, sheet, { open: true, inert: false, colour: 'black', name: 'Послуга', number: tile[0], title: tile[1], text: tile[2], next: true, focus: 'hero-sheet-close' });
  await until(page, STILL);
  assert.ok(await page.evaluate(`(() => { const box = document.querySelector('[data-js="hero-sheet"]').getBoundingClientRect(); return Math.abs(box.bottom - innerHeight) <= 1 && box.left === 0 && box.width === innerWidth && box.top > 100; })()`), 'the sheet stands at the bottom of the screen');
  assert.equal(await page.evaluate(`(() => { scrollTo({ top: 120, behavior: 'instant' }); const moved = scrollY; scrollTo({ top: 0, behavior: 'instant' }); return moved; })()`), 120, 'not modal: the page scrolls');
  await tapOn(page, '[data-js="hero-sheet-close"]');
  await untilEqual(page, `[${sheet}.open, ${sheet}.inert, document.activeElement === document.querySelector('[data-block="black"] [data-js="hero-service"]')]`, [false, true, true]);
  await tapOn(page, `[data-block="red"] [data-js="hero-service"]`);
  await untilEqual(page, `[${sheet}.open, ${sheet}.colour]`, [true, 'red']);
  await page.press('Escape');
  await untilEqual(page, `[${sheet}.open, document.activeElement === document.querySelector('[data-block="red"] [data-js="hero-service"]')]`, [false, true]);
}));

test('phones: "Principles I work by" opens the sheet with a principle; "Next principle" shows the next one', options, () => withPage('/', { width: 390, height: 664, reducedMotion: true }, async (page) => {
  const shown = `(() => { const el = document.querySelector('[data-js="hero-sheet"]'); return [el.hasAttribute('data-open'), el.getAttribute('aria-label'), el.querySelector('[data-js="hero-sheet-title"]').textContent, el.querySelector('[data-js="hero-sheet-next"]').hidden, document.activeElement.getAttribute('data-js')]; })()`;
  await tapOn(page, '[data-js="hero-principles"]');
  await untilEqual(page, shown, [true, 'Principles I work by', `“${principles[0].text}”`, false, 'hero-sheet-next']);
  await tapOn(page, '[data-js="hero-sheet-next"]');
  await untilEqual(page, shown, [true, 'Principles I work by', `“${principles[1].text}”`, false, 'hero-sheet-next']);
  await page.press('Escape');
  await untilEqual(page, `[${shown}[0], document.activeElement.getAttribute('data-js')]`, [false, 'hero-principles']);
}));
