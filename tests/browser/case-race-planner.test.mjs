// The Race Planner case page works as the legacy page did, within the site's rules. The onboarding carousel of 06 turns
// with Previous, Next and its dots, from the keyboard too, and never by itself (the legacy page turned it every 4 s);
// on phones its dots are 44 px targets. In 07 a step shows its screen on the phone, and the tabs switch between
// registration and password recovery (the legacy page drew the steps only once a tab was pressed). A language switch
// keeps the slide and the step. The key screens of 08 are a named Tab stop that the arrow keys scroll on a phone. The
// hero phone floats once, in under 5 s (the legacy page floated it for ever); with reduced motion it stands still and
// the blue band of 02 and the call to action show. Labels the legacy page coloured below 4.5:1 take passing colours in
// both themes. On the Ukrainian page the labels that stay English are marked so. Without a script the first slide, the
// registration steps and the first screen show, and no control.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clickOn } from '../lib/browser.mjs';
import { casePages } from '../lib/case-page.mjs';
import { still, until, untilEqual } from '../lib/wait.mjs';

const withPage = casePages();

const options = { timeout: 90000 };

/** The carousel: its count, the caption and the screen it shows, the dot marked, and the screen that is in the phone. */
const CAROUSEL = `(() => {
  const carousel = document.querySelector('[data-js="rp-carousel"]');
  const which = (selector, pick) => [...carousel.querySelectorAll(selector)].flatMap((el, i) => (pick(el) ? [i] : []));
  const phone = carousel.querySelector('.rp-phone__screen').getBoundingClientRect();
  return {
    count: carousel.querySelector('[data-js="rp-count"]').textContent,
    caption: which('.rp-caption', (el) => el.hasAttribute('data-current')),
    named: which('.rp-carousel__image', (el) => !el.hasAttribute('aria-hidden')),
    dot: which('.rp-dots__dot', (el) => el.getAttribute('aria-current') === 'true'),
    inPhone: which('.rp-carousel__image', (el) => Math.abs(el.getBoundingClientRect().left - phone.left) < 2),
  };
})()`;
const slide = (n) => ({ count: `0${n + 1} / 06`, caption: [n], named: [n], dot: [n], inPhone: [n] });

const NAMES = `[...document.querySelectorAll('.rp-turn, .rp-dots__dot')].map((button) => button.getAttribute('aria-label'))`;

for (const [path, previous, next, dot] of [['/race-planner.html', 'Previous', 'Next', 'Slide'], ['/uk/race-planner.html', 'Попередній', 'Наступний', 'Слайд']]) {
  test(`${path}: Previous, Next and the dots turn the onboarding slides, named in the page's language`, options, () => withPage(path, {}, async (page) => {
    assert.deepEqual(await page.evaluate(NAMES), [previous, next, ...[1, 2, 3, 4, 5, 6].map((n) => `${dot} ${n}`)]);
    assert.deepEqual(await page.evaluate(CAROUSEL), slide(0));
    await clickOn(page, '.rp-turn--on');
    await untilEqual(page, CAROUSEL, slide(1));
    await clickOn(page, '.rp-turn--back');
    await clickOn(page, '.rp-turn--back');
    await untilEqual(page, CAROUSEL, slide(5), 'Previous from the first slide goes round to the last');
    await clickOn(page, '.rp-dots__dot[data-to="3"]');
    await untilEqual(page, CAROUSEL, slide(3));
  }));
}

test('the carousel never turns by itself, and turns from the keyboard', options, () => withPage('/race-planner.html', {}, async (page) => {
  await page.evaluate(`document.querySelector('[data-js="rp-carousel"]').scrollIntoView({ block: 'center', behavior: 'instant' })`);
  // The legacy page turned it every 4 s once it was in view: nothing turns in longer than that.
  await page.sleep(4500);
  assert.deepEqual(await page.evaluate(CAROUSEL), slide(0));
  await page.evaluate(`document.querySelector('.rp-turn--on').focus()`);
  await page.press('Enter');
  await untilEqual(page, CAROUSEL, slide(1));
  await page.evaluate(`document.querySelector('.rp-dots__dot[data-to="4"]').focus()`);
  await page.press(' ');
  await untilEqual(page, CAROUSEL, slide(4));
}));

/** The steps of 07: the tab pressed, how many steps show, the step pressed, the screen named and the one seen. */
const STEPPER = `(() => {
  const stepper = document.querySelector('[data-js="rp-stepper"]');
  const all = (selector) => [...stepper.querySelectorAll(selector)];
  const pressed = (el) => el.getAttribute('aria-pressed') === 'true';
  return {
    tab: all('.rp-tab').filter(pressed).map((tab) => tab.dataset.journey),
    steps: all('.rp-step').filter((step) => step.getClientRects().length > 0).length,
    step: all('.rp-step').filter((step) => step.getClientRects().length > 0 && pressed(step)).map((step) => step.dataset.screen),
    named: all('.rp-stepper__screen').filter((image) => image.hasAttribute('data-current') && !image.hasAttribute('aria-hidden')).map((image) => image.dataset.screen),
    seen: all('.rp-stepper__screen').filter((image) => getComputedStyle(image).opacity === '1').map((image) => image.dataset.screen),
  };
})()`;
const stepper = (tab, steps, screen) => ({ tab: [tab], steps, step: [screen], named: [screen], seen: [screen] });

test('a step shows its screen, and the tabs switch between registration and password recovery, from the keyboard too', options, () => withPage('/race-planner.html', {}, async (page) => {
  assert.deepEqual(await page.evaluate(STEPPER), stepper('reg', 6, 'signin'));
  await clickOn(page, '.rp-step[data-screen="codeerr"]');
  await untilEqual(page, STEPPER, stepper('reg', 6, 'codeerr'));
  await clickOn(page, '.rp-tab[data-journey="rec"]');
  await untilEqual(page, STEPPER, stepper('rec', 2, 'forgot'));
  await page.evaluate(`document.querySelector('.rp-step[data-screen="checkemail"]').focus()`);
  await page.press('Enter');
  await untilEqual(page, STEPPER, stepper('rec', 2, 'checkemail'));
  await page.evaluate(`document.querySelector('.rp-tab[data-journey="reg"]').focus()`);
  await page.press(' ');
  await untilEqual(page, STEPPER, stepper('reg', 6, 'signin'));
}));

test('the language switch keeps the slide and the step', options, () => withPage('/race-planner.html', {}, async (page) => {
  await clickOn(page, '.rp-dots__dot[data-to="2"]');
  await clickOn(page, '.rp-step[data-screen="code"]');
  await untilEqual(page, STEPPER, stepper('reg', 6, 'code'));
  await clickOn(page, '.site-header .lang-switch');
  await until(page, `location.pathname === '/uk/race-planner.html' && document.documentElement.lang === 'uk'`);
  await untilEqual(page, CAROUSEL, slide(2));
  await untilEqual(page, STEPPER, stepper('reg', 6, 'code'));
}));

/** Every control of the carousel and the tabs, with its size. */
const TARGETS = `[...document.querySelectorAll('.rp-turn, .rp-dots__dot, .rp-tab')].map((el) => { const r = el.getBoundingClientRect(); return [el.className, Math.round(r.width), Math.round(r.height)]; })`;

for (const width of [360, 390]) {
  test(`at ${width} px the carousel's buttons and dots and the tabs are at least 44 px each way`, options, () => withPage('/race-planner.html', { width }, async (page) => {
    const targets = await page.evaluate(TARGETS);
    assert.equal(targets.length, 10);
    for (const [name, w, h] of targets) assert.ok(w >= 44 && h >= 44, `${name}: ${w} × ${h}`);
  }));
}

const ROW = `(() => { const row = document.querySelector('.rp-keys__scroll'); return { name: row.getAttribute('aria-label'), role: row.getAttribute('role'), tab: row.tabIndex, left: Math.round(row.scrollLeft), wide: row.scrollWidth > row.clientWidth }; })()`;

for (const [path, name] of [['/race-planner.html', 'Key screens'], ['/uk/race-planner.html', 'Ключові екрани']]) {
  test(`${path}: on a phone the key screens are a named Tab stop that the arrow keys scroll`, options, () => withPage(path, { width: 390 }, async (page) => {
    assert.deepEqual(await page.evaluate(ROW), { name, role: 'region', tab: 0, left: 0, wide: true });
    await page.evaluate(`(() => { const row = document.querySelector('.rp-keys__scroll'); row.scrollIntoView({ block: 'center', behavior: 'instant' }); row.focus(); })()`);
    await page.press('ArrowRight');
    await page.press('ArrowRight');
    await until(page, `${ROW}.left > 0`);
  }));
}

/** The hero phone's motion: how many animations, whether one repeats, and when the last ends (ms). */
const FLOAT = `(() => {
  const motions = document.querySelector('.rp-phone--hero').getAnimations();
  const timings = motions.map((motion) => motion.effect.getComputedTiming());
  return { count: motions.length, repeats: timings.some((timing) => timing.iterations !== 1), end: Math.max(0, ...timings.map((timing) => timing.endTime)) };
})()`;
// At rest: no transform, or the one the float ends on (no move).
const AT_REST = /^(none|matrix\(1, 0, 0, 1, 0, 0\))$/;
const LIFT = `getComputedStyle(document.querySelector('.rp-phone--hero')).transform`;
const SHOWN = `['.rp-goal', '.case-cta'].map((selector) => getComputedStyle(document.querySelector(selector)).clipPath)`;

test('the hero phone floats once, in under 5 s, and comes to rest', options, () => withPage('/race-planner.html', {}, async (page) => {
  const motion = await page.evaluate(FLOAT);
  assert.equal(motion.count, 1);
  assert.equal(motion.repeats, false);
  assert.ok(motion.end <= 5000, `the float ends at ${motion.end} ms`);
  await until(page, still('.rp-phone--hero'), 10000);
  assert.match(await page.evaluate(LIFT), AT_REST);
}));

test('with reduced motion the hero phone stands still, and the blue band and the call to action show', options, () => withPage('/race-planner.html', { reducedMotion: true }, async (page) => {
  await page.evaluate(`document.querySelector('.case-cta').scrollIntoView({ block: 'center', behavior: 'instant' })`);
  await until(page, `${still('.rp-phone--hero')} && ${still('.rp-goal')} && ${still('.case-cta')}`);
  assert.match(await page.evaluate(LIFT), AT_REST);
  for (const clip of await page.evaluate(SHOWN)) assert.match(clip, /^(none|inset\((0(px|%)? ?)+\))$/);
}));

/** Colours [text, ground] of the labels the legacy page drew below 4.5:1 (K5), and the lead it left at 2.5:1 when dark. */
const COLOURS = `(() => {
  const colour = (selector) => { const style = getComputedStyle(document.querySelector(selector)); return [style.color, style.backgroundColor]; };
  return {
    mark: colour('.rp-about .case-kicker'), amber: colour('.rp-tone--amber'), user: colour('.rp-user'), strength: colour('.rp-app__label'),
    yes: colour('.rp-branch__word--yes'), question: colour('.rp-node--question'), done: colour('.rp-done'), lead: colour('.rp-lead--app'),
  };
})()`;
const CREAM = 'rgb(244, 241, 232)';
const INK = 'rgb(20, 17, 11)';
const MAGENTA = 'rgb(194, 0, 146)';
const NONE = 'rgba(0, 0, 0, 0)';
const marks = { mark: [CREAM, MAGENTA], amber: [INK, 'rgb(217, 144, 0)'], user: [CREAM, MAGENTA], question: [INK, 'rgb(242, 194, 0)'], done: [CREAM, MAGENTA] };

test('in both themes the labels the legacy page drew below 4.5:1 take passing colours', options, async () => {
  const expected = {
    light: { ...marks, strength: [INK, NONE], yes: [INK, NONE], lead: ['rgb(91, 85, 70)', NONE] },
    dark: { ...marks, strength: [CREAM, NONE], yes: [CREAM, NONE], lead: ['rgb(154, 146, 130)', NONE] },
  };
  for (const theme of ['light', 'dark']) {
    await withPage('/race-planner.html', { theme }, async (page) => {
      assert.deepEqual(await page.evaluate(COLOURS), expected[theme], theme);
    });
  }
});

test('on the Ukrainian page only the product name and the method name of 04 are marked English: the other section labels are Ukrainian', options, () => withPage('/uk/race-planner.html', {}, async (page) => {
  const marked = await page.evaluate(`[...document.querySelectorAll('main [lang]')].map((el) => [el.lang, el.textContent.trim()])`);
  assert.deepEqual(marked, [['en', 'RacePlanner'], ['en', '04 / USER FLOW']]);
  const labels = await page.evaluate(`[...document.querySelectorAll('main *')].filter((el) => el.children.length === 0 && /^0\\d \\/ /.test(el.textContent.trim())).map((el) => el.textContent.trim())`);
  // With the persona's label and the carousel's counter, which were Ukrainian or digits before.
  assert.deepEqual(labels, ['00 / ПРО ПРОЄКТ', '01 / ПРОБЛЕМА', '01 / КОРИСТУВАЧ', '02 / ЦІЛЬ ПРОДУКТУ', '03 / ДОСЛІДЖЕННЯ · АНАЛІЗ КОНКУРЕНТІВ', '04 / USER FLOW', '05 / РІШЕННЯ', '06 / ОНБОРДИНГ', '01 / 06', '07 / ВХІД, РЕЄСТРАЦІЯ ТА ВІДНОВЛЕННЯ', '08 / КЛЮЧОВІ ЕКРАНИ']);
}));

test('without a script the first slide, the registration steps and the first screen show, and no control', options, () => withPage('/race-planner.html', { scripts: false }, async (page) => {
  const found = await page.evaluate(`(() => {
    const shown = (selector) => [...document.querySelectorAll(selector)].filter((el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility === 'visible');
    return {
      captions: shown('.rp-caption').map((el) => el.querySelector('.rp-caption__title').textContent),
      controls: shown('.rp-carousel__controls, .rp-tabs').length,
      steps: shown('.rp-step').map((el) => el.dataset.screen),
      screens: [...document.querySelectorAll('.rp-stepper__screen')].filter((el) => getComputedStyle(el).opacity === '1').map((el) => el.dataset.screen),
    };
  })()`);
  assert.deepEqual(found, { captions: ['Welcome aboard'], controls: 0, steps: ['signin', 'create', 'phone', 'code', 'codeerr', 'success'], screens: ['signin'] });
  assert.deepEqual(await page.evaluate(CAROUSEL), slide(0));
}));

/** The four cards of 05: how many columns they stand in, and the title words that are broken or wider than their card. */
const PILLARS = `(() => {
  const cards = [...document.querySelectorAll('.rp-pillar')];
  const broken = [];
  for (const title of document.querySelectorAll('.rp-pillar__title')) {
    const node = title.firstChild;
    for (const match of node.textContent.matchAll(/\\S+/g)) {
      const range = document.createRange();
      range.setStart(node, match.index);
      range.setEnd(node, match.index + match[0].length);
      const fits = range.getBoundingClientRect().right <= title.getBoundingClientRect().right + 1;
      if (range.getClientRects().length !== 1 || !fits) broken.push(match[0]);
    }
  }
  return {
    cards: cards.length,
    columns: new Set(cards.map((card) => Math.round(card.getBoundingClientRect().left))).size,
    hyphens: [...new Set([...document.querySelectorAll('.rp-pillar__title')].map((title) => getComputedStyle(title).hyphens))],
    broken,
  };
})()`;

for (const path of ['/race-planner.html', '/uk/race-planner.html']) {
  test(`${path}: on phones the four cards of 05 stand in one column, and no title word is hyphenated or broken`, options, async () => {
    for (const [width, columns] of [[360, 1], [390, 1], [430, 1], [520, 1], [521, 2], [600, 2], [1280, 4]]) {
      await withPage(path, { width }, async (page) => {
        assert.deepEqual(await page.evaluate(PILLARS), { cards: 4, columns, hyphens: ['manual'], broken: [] }, `${width} px`);
      });
    }
  });
}
