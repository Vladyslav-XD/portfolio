// The emblem on the Tverdokhlib story's cover (story/emblem.js, design fixes E14, E24): taps on the stage go round
// chalk → teal → orange → ink → chalk, each with its emblem, its spoken name and its ringed square, in both
// languages, and the slide stays; Enter and Space do the same; the background fades and the emblems cross-fade,
// at once with reduced motion; without JavaScript the stage shows the first background and is no button; the
// language switch keeps the background.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { clickOn, startBrowser, tapOn } from '../lib/browser.mjs';
import { until, untilEqual } from '../lib/wait.mjs';
import { pagePath } from '../../build/lib/i18n.mjs';
import { tverdokhlib } from '../../src/data/stories/tverdokhlib.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 120000 };
const STORY = 'stories/tverdokhlib.html';
const [COVER] = tverdokhlib.slides;
const COUNTER = `1 / ${tverdokhlib.slides.length}`;
// The emblem each background shows, and the background itself (the --trt-* tokens and --black).
const EMBLEM = { chalk: 'teal', teal: 'badge', orange: 'full', ink: 'badge' };
const BACKGROUND = { chalk: 'rgb(254, 254, 254)', teal: 'rgb(24, 130, 148)', orange: 'rgb(226, 87, 55)', ink: 'rgb(20, 17, 11)' };

// What the stage shows now: its background, the emblems that are fully shown, the button's name, the ringed square,
// and the slide (counter and address).
const STAGE = `(() => {
  const stage = document.querySelector('[data-js="emblem-stage"]');
  const button = stage.querySelector('[data-js="emblem"]');
  const shown = [...stage.querySelectorAll('.trt-stage__emblem')].filter((emblem) => getComputedStyle(emblem).opacity === '1');
  return {
    state: stage.getAttribute('data-state'),
    background: getComputedStyle(stage).backgroundColor,
    shown: shown.map((emblem) => emblem.className.match(/trt-stage__emblem--(\\w+)/)[1]),
    name: button.getAttribute('aria-label'),
    current: [...document.querySelectorAll('[data-js="emblem-dot"][data-current]')].map((dot) => dot.getAttribute('data-state')),
    slide: [document.querySelector('[data-js="story-counter"]').textContent, location.hash || '#1'],
  };
})()`;

/** The stage after n moves from the first background (n = 4 is the first again). */
function moved(n, lang) {
  const { state, name } = COVER.stage[n % COVER.stage.length];
  return { state, background: BACKGROUND[state], shown: [EMBLEM[state]], name: name[lang], current: [state], slide: [COUNTER, '#1'] };
}

// How long the background fades and the emblems cross-fade.
const DURATIONS = `(() => [document.querySelector('[data-js="emblem-stage"]'), document.querySelector('.trt-stage__emblem')].map((el) => getComputedStyle(el).transitionDuration))()`;

async function withPage(lang, pageOptions, run) {
  const page = await browser.open(pagePath(STORY, lang), { width: 390, ...pageOptions });
  try {
    await untilEqual(page, `document.querySelector('[data-js="story-counter"]')?.textContent`, COUNTER);
    await run(page);
    assert.deepEqual(page.errors, [], 'console errors');
  } finally { page.disconnect(); }
}

for (const lang of ['en', 'uk']) {
  test(`${pagePath(STORY, lang)}: four taps on the emblem go round the backgrounds, each with its emblem and name; the slide stays`, options, () => withPage(lang, {}, async (page) => {
    assert.deepEqual(await page.evaluate(STAGE), moved(0, lang), 'the board\'s first background');
    const hint = await page.evaluate(`document.querySelector('.trt-stage__hint').textContent`);
    assert.equal(hint, `↻ ${COVER.hint[lang]}`, 'the hint under the stage');
    assert.deepEqual(await page.evaluate(DURATIONS), ['0.35s', '0.18s'], 'the background fades, the emblems cross-fade');
    for (let n = 1; n <= 4; n++) {
      await tapOn(page, '[data-js="emblem"]');
      await untilEqual(page, STAGE, moved(n, lang), `tap ${n}`);
    }
  }));
}

test('Enter and Space on the emblem move to the next background; the slide stays', options, () => withPage('en', {}, async (page) => {
  await page.evaluate(`document.querySelector('[data-js="emblem"]').focus()`);
  await page.press('Enter');
  await untilEqual(page, STAGE, moved(1, 'en'), 'Enter');
  await page.press(' ');
  await untilEqual(page, STAGE, moved(2, 'en'), 'Space');
}));

test('with reduced motion the background and the emblem change at once', options, () => withPage('en', { reducedMotion: true }, async (page) => {
  assert.deepEqual(await page.evaluate(DURATIONS), ['0.001s', '0.001s']);
  await tapOn(page, '[data-js="emblem"]');
  assert.deepEqual(await page.evaluate(STAGE), moved(1, 'en'), 'changed by the time the tap is over');
}));

test('without JavaScript the stage shows the first background and its emblem, with no button and no hint', options, async () => {
  const page = await browser.open(pagePath(STORY, 'en'), { width: 390, scripts: false });
  try {
    const stage = await page.evaluate(`(() => {
      const stage = document.querySelector('[data-js="emblem-stage"]');
      const shown = [...stage.querySelectorAll('.trt-stage__emblem')].filter((emblem) => getComputedStyle(emblem).opacity === '1');
      const displayed = (selector) => document.querySelector(selector).getClientRects().length > 0;
      return { background: getComputedStyle(stage).backgroundColor, shown: shown.map((emblem) => emblem.className.match(/trt-stage__emblem--(\\w+)/)[1]), button: displayed('[data-js="emblem"]'), hint: displayed('.trt-stage__hint') };
    })()`);
    assert.deepEqual(stage, { background: BACKGROUND.chalk, shown: [EMBLEM.chalk], button: false, hint: false });
  } finally { page.disconnect(); }
});

test('the language switch keeps the background; the names follow the language', options, () => withPage('en', { width: 1280 }, async (page) => {
  await clickOn(page, '[data-js="emblem"]');
  await clickOn(page, '[data-js="emblem"]');
  await untilEqual(page, STAGE, moved(2, 'en'));
  await clickOn(page, '.site-nav [data-js="language-switch"]');
  await until(page, `location.pathname === '${pagePath(STORY, 'uk')}'`);
  await untilEqual(page, STAGE, moved(2, 'uk'), 'kept, named in Ukrainian');
  await clickOn(page, '[data-js="emblem"]');
  await untilEqual(page, STAGE, moved(3, 'uk'), 'and goes on from there');
}));
