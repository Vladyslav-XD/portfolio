// The My Eco Pharmacy case page works as the legacy page did. The hero: each of the four buttons puts its background
// on the stage, says it is pressed, and the logo of that background shows (full colour on chalk, the logo on its
// white pill elsewhere); the hint over the stage keeps a colour that holds on each background (K5); a language switch
// keeps the background. In the light theme "Pharmacy" is black on an orange mark, in the dark one orange (K5).
// 03: a swatch says COPIED in its place for a moment. 09: the video of the landing page plays once it is in view and
// rests within 5 s (the legacy page looped it; WCAG 2.2.2), does not start again, and never starts with reduced
// motion; a card lifts under the pointer. The next card's label stays readable on its green hover. Without a script
// the logo on chalk and the video's still picture show, and the buttons and hints do not. The Cyrillic letters of the
// specimen (04) are in Nunito's own Cyrillic, as on the legacy page (Vlad, 8 Dec 2026).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { centreOf, clickOn } from '../lib/browser.mjs';
import { casePages } from '../lib/case-page.mjs';
import { QUIET_MS, until, untilEqual } from '../lib/wait.mjs';

const withPage = casePages();

const options = { timeout: 90000 };
const EN = '/my-eco-pharmacy.html';
const UK = '/uk/my-eco-pharmacy.html';

/** The stage: its background, which buttons say they are pressed, and the file of each logo that shows. */
const STAGE = `(() => {
  const stage = document.querySelector('[data-js="mep-stage"]');
  const shows = (img) => { const style = getComputedStyle(img); return style.visibility === 'visible' && style.opacity === '1'; };
  return {
    ground: stage.dataset.ground,
    pressed: [...document.querySelectorAll('[data-js="mep-grounds"] [aria-pressed="true"]')].map((button) => button.dataset.ground),
    logos: [...stage.querySelectorAll('.mep-hero__logo')].filter(shows).map((img) => img.getAttribute('src').split('/').pop()),
  };
})()`;
const BUTTON_NAMES = `[...document.querySelectorAll('[data-js="mep-grounds"] button')].map((button) => button.getAttribute('aria-label'))`;
const HINT_COLOUR = `getComputedStyle(document.querySelector('.mep-hero__hint')).color`;
const button = (ground) => `[data-js="mep-grounds"] [data-ground="${ground}"]`;
const onStage = (ground) => ({ ground, pressed: [ground], logos: [ground === 'chalk' ? 'logo.svg' : 'pharm-logo-badge.svg'] });
const NAMES = {
  [EN]: ['On chalk', 'On green', 'On orange', 'On ink'],
  [UK]: ['На крейді', 'На зеленому', 'На помаранчевому', 'На чорному'],
};
// K5: the hint's colour on each background (muted grey on chalk, pure black on the green, black on the orange, the
// muted grey for black grounds on ink).
const HINT_ON = { green: 'rgb(0, 0, 0)', orange: 'rgb(20, 17, 11)', ink: 'rgb(154, 146, 130)', chalk: 'rgb(111, 106, 89)' };

for (const path of [EN, UK]) {
  test(`${path}: each background button puts its background and its logo on the stage`, options, () => withPage(path, {}, async (page) => {
    assert.deepEqual(await page.evaluate(BUTTON_NAMES), NAMES[path]);
    assert.deepEqual(await page.evaluate(STAGE), onStage('chalk'));
    for (const [ground, colour] of Object.entries(HINT_ON)) {
      await clickOn(page, button(ground));
      await untilEqual(page, STAGE, onStage(ground));
      await untilEqual(page, HINT_COLOUR, colour, `the hint on ${ground}`);
    }
  }));
}

test('the background buttons work with the keyboard, with reduced motion too', options, () => withPage(EN, { reducedMotion: true }, async (page) => {
  await page.evaluate(`document.querySelector(${JSON.stringify(button('green'))}).focus()`);
  await page.press('Enter');
  await untilEqual(page, STAGE, onStage('green'));
  await page.press('Tab');
  await page.press(' ');
  await untilEqual(page, STAGE, onStage('orange'));
}));

test('a language switch keeps the background of the stage', options, () => withPage(EN, {}, async (page) => {
  await clickOn(page, button('ink'));
  await untilEqual(page, STAGE, onStage('ink'));
  await clickOn(page, '.lang-switch');
  await until(page, `location.pathname === ${JSON.stringify(UK)}`);
  await untilEqual(page, STAGE, onStage('ink'));
  assert.deepEqual(await page.evaluate(BUTTON_NAMES), NAMES[UK]);
}));

/** "Pharmacy" in the title: its colour and what lies behind it. */
const ACCENT = `(({ color, backgroundColor }) => [color, backgroundColor])(getComputedStyle(document.querySelector('.mep-hero__accent')))`;

test('"Pharmacy" is black on an orange mark in the light theme and orange in the dark one', options, async () => {
  await withPage(EN, { theme: 'light' }, async (page) => assert.deepEqual(await page.evaluate(ACCENT), ['rgb(20, 17, 11)', 'rgb(251, 84, 16)']));
  await withPage(EN, { theme: 'dark' }, async (page) => assert.deepEqual(await page.evaluate(ACCENT), ['rgb(251, 84, 16)', 'rgba(0, 0, 0, 0)']));
});

for (const [path, copied] of [[EN, 'COPIED ✓'], [UK, 'СКОПІЙОВАНО ✓']]) {
  test(`${path}: a swatch says it copied its hex, then shows the hex again`, options, () => withPage(path, {}, async (page) => {
    const hex = `document.querySelector('[data-hex="#FB5410"] [data-js="mep-hex"]').textContent`;
    assert.equal(await page.evaluate(hex), '#FB5410');
    await clickOn(page, '[data-hex="#FB5410"]');
    await untilEqual(page, hex, copied);
    await untilEqual(page, hex, '#FB5410');
  }));
}

const CLIP = `document.querySelector('[data-js="mep-video"]')`;
const SHOW_CLIP = `${CLIP}.scrollIntoView({ block: 'center', behavior: 'instant' })`;
const asked = (page) => page.requests.filter((url) => url.endsWith('.mp4')).length;

test('the video plays once it is in view, rests within 5 s and does not start again', options, () => withPage(EN, {}, async (page) => {
  assert.deepEqual(await page.evaluate(`[${CLIP}.paused, ${CLIP}.currentTime, ${CLIP}.loop]`), [true, 0, false]);
  assert.equal(asked(page), 0, 'the video is not asked for before it is in view');
  await page.evaluate(SHOW_CLIP);
  await until(page, `!${CLIP}.paused && ${CLIP}.currentTime > 0`, 30000);
  await until(page, `${CLIP}.paused`, 30000);
  const rested = await page.evaluate(`${CLIP}.currentTime`);
  assert.ok(rested >= 4.5 && rested < 5, `rested at ${rested} s`);
  // Out of view and in again: the script hears of it (two frames and a pause), and the video stays where it rested.
  await page.evaluate(`scrollTo(0, 0)`);
  await page.evaluate(`new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))`);
  await page.evaluate(SHOW_CLIP);
  await page.sleep(QUIET_MS);
  assert.deepEqual(await page.evaluate(`[${CLIP}.paused, ${CLIP}.currentTime]`), [true, rested]);
}));

test('with reduced motion the video never starts and is not asked for', options, () => withPage(EN, { reducedMotion: true }, async (page) => {
  // The page's scripts have run once the hint, which only they show, is there.
  await until(page, `document.querySelector('.mep-hero__hint').getClientRects().length > 0`);
  await page.evaluate(SHOW_CLIP);
  await page.sleep(QUIET_MS * 2);
  assert.deepEqual(await page.evaluate(`[${CLIP}.paused, ${CLIP}.currentTime]`), [true, 0]);
  assert.equal(asked(page), 0);
}));

test('a card of the applications lifts under the pointer', options, () => withPage(EN, {}, async (page) => {
  const lift = `new DOMMatrix(getComputedStyle(document.querySelector('.mep-apply__card--wide')).transform).m42`;
  assert.equal(await page.evaluate(lift), 0);
  const [x, y] = await centreOf(page, '.mep-apply__card--wide');
  await page.mouseMove(x, y);
  await untilEqual(page, lift, -6);
}));

test('under the pointer the next card turns green and its label pure black', options, () => withPage(EN, {}, async (page) => {
  const card = `[getComputedStyle(document.querySelector('.case-next__card')).backgroundColor, getComputedStyle(document.querySelector('.case-next__label')).color]`;
  const [x, y] = await centreOf(page, '.case-next__card');
  await page.mouseMove(x, y);
  await untilEqual(page, card, ['rgb(79, 138, 44)', 'rgb(0, 0, 0)']);
}));

test('without a script the logo on chalk and the still picture of the video show, and no button or hint', options, () => withPage(EN, { scripts: false }, async (page) => {
  const state = await page.evaluate(`(() => ({
    logos: ${STAGE}.logos,
    controls: [...document.querySelectorAll('[data-js="mep-grounds"], .mep-hero__hint, .mep-colour__hint')].filter((el) => el.getClientRects().length > 0).length,
    video: [${CLIP}.paused, ${CLIP}.getAttribute('poster').split('/').pop()],
    swatches: document.querySelectorAll('.mep-colour__swatch').length,
  }))()`);
  assert.deepEqual(state, { logos: ['logo.svg'], controls: 0, video: [true, 'mep-laptop.webp'], swatches: 3 });
}));

test('the Cyrillic letters of the specimen are in Nunito, not in the fallback face', options, () => withPage(UK, {}, async (page) => {
  const found = await page.evaluate(`(async () => {
    const letters = document.querySelector('.mep-font__letters');
    letters.scrollIntoView({ block: 'center', behavior: 'instant' });
    await document.fonts.ready;
    await document.fonts.load(getComputedStyle(letters).font, letters.textContent);
    const faces = [...document.fonts].filter((face) => face.family.includes('Nunito') && face.unicodeRange.includes('U+400-45F'));
    return { family: getComputedStyle(letters).fontFamily.split(',')[0], cyrillic: /[\\u0400-\\u04FF]/.test(letters.textContent), faces: faces.map((face) => face.status) };
  })()`);
  assert.deepEqual(found, { family: 'Nunito', cyrillic: true, faces: ['loaded'] });
}));
