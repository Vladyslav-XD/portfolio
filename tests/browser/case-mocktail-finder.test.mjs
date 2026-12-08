// The Mocktail Finder case page works as the legacy page did, within the site's rules. The drawn launch screen plays
// once, in under 5 s, and rests whole (the legacy page played it again and again); with reduced motion it stands still
// with its bubbles shown, as on the legacy page, and the blue band of 02 and the call to action show (the legacy page
// left them hidden). The App Store panorama is a named Tab stop that the arrow keys scroll on a phone. The app's privacy
// and support pages open in the page's language. Labels the legacy page coloured below 4.5:1 take the passing colours.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startBrowser } from '../lib/browser.mjs';
import { until } from '../lib/wait.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 90000 };

async function withPage(path, settings, run) {
  const page = await browser.open(path, { width: 1280, ...settings });
  try {
    await run(page);
    assert.deepEqual(page.errors, []);
  } finally {
    page.disconnect();
  }
}

/** The launch screen's animations: how many, whether any repeats, when the last one ends (ms) and whether all ended. */
const MOTIONS = `(() => {
  const motions = document.querySelector('.mf-launch').getAnimations({ subtree: true });
  const timings = motions.map((motion) => motion.effect.getComputedTiming());
  return {
    count: motions.length,
    repeats: timings.some((timing) => timing.iterations !== 1),
    end: Math.max(0, ...timings.map((timing) => timing.endTime)),
    ended: motions.every((motion) => motion.playState === 'finished'),
  };
})()`;

/** What the launch screen shows: the glass, the name, how full the bar is, and the bubbles' opacity. */
const LAUNCH = `(() => {
  const style = (selector) => getComputedStyle(document.querySelector(selector));
  const bar = document.querySelector('.mf-launch__bar').getBoundingClientRect().width;
  return {
    glass: style('.mf-launch__glyph').opacity,
    word: style('.mf-launch__word').opacity,
    bar: Math.round(document.querySelector('.mf-launch__fill').getBoundingClientRect().width / bar * 100),
    bubbles: [...document.querySelectorAll('.mf-launch__bubble')].map((bubble) => getComputedStyle(bubble).opacity),
  };
})()`;

test('the launch screen plays once, ends within 5 s and rests with the glass, the name and a full bar', options, () => withPage('/mocktail-finder.html', {}, async (page) => {
  const motions = await page.evaluate(MOTIONS);
  assert.equal(motions.count, 8);
  assert.equal(motions.repeats, false);
  assert.ok(motions.end <= 5000, `the last part ends at ${motions.end} ms`);
  await until(page, `${MOTIONS}.ended`, 10000);
  assert.deepEqual(await page.evaluate(LAUNCH), { glass: '1', word: '1', bar: 100, bubbles: ['0', '0', '0', '0', '0'] });
}));

test('with reduced motion the launch screen stands still with its bubbles, and the blue band and the call to action show', options, () => withPage('/mocktail-finder.html', { reducedMotion: true }, async (page) => {
  assert.equal((await page.evaluate(MOTIONS)).count, 0);
  assert.deepEqual(await page.evaluate(LAUNCH), { glass: '1', word: '1', bar: 100, bubbles: ['1', '1', '1', '1', '1'] });
  await page.evaluate(`new Promise((done) => { document.querySelector('.case-cta').scrollIntoView({ block: 'center', behavior: 'instant' }); requestAnimationFrame(() => requestAnimationFrame(done)); })`);
  for (const selector of ['.mf-goal', '.case-cta']) {
    const clip = await page.evaluate(`getComputedStyle(document.querySelector('${selector}')).clipPath`);
    assert.match(clip, /^(none|inset\((0(px|%)? ?)+\))$/, `${selector} shows whole`);
  }
}));

const PANO = `(() => { const pano = document.querySelector('.mf-pano'); return { name: pano.getAttribute('aria-label'), role: pano.getAttribute('role'), tab: pano.tabIndex, left: Math.round(pano.scrollLeft), wide: pano.scrollWidth > pano.clientWidth }; })()`;

for (const [path, name] of [['/mocktail-finder.html', 'App Store screenshots'], ['/uk/mocktail-finder.html', 'Скриншоти з App Store']]) {
  test(`${path}: on a phone the App Store panorama is a named Tab stop that the arrow keys scroll`, options, () => withPage(path, { width: 390 }, async (page) => {
    assert.deepEqual(await page.evaluate(PANO), { name, role: 'region', tab: 0, left: 0, wide: true });
    await page.evaluate(`(() => { const pano = document.querySelector('.mf-pano'); pano.scrollIntoView({ block: 'center', behavior: 'instant' }); pano.focus(); })()`);
    for (let step = 0; step < 4; step += 1) await page.press('ArrowRight');
    await until(page, `${PANO}.left > 0`);
  }));
}

test('the app pages open in the page\'s language', options, async () => {
  for (const [path, prefix] of [['/mocktail-finder.html', ''], ['/uk/mocktail-finder.html', '/uk']]) {
    await withPage(path, {}, async (page) => {
      const links = await page.evaluate(`[...document.querySelectorAll('.mf-hero__links a')].map((link) => new URL(link.href).pathname).filter((path) => path.startsWith('/') && path.includes('mocktail-finder-'))`);
      assert.deepEqual(links, [`${prefix}/mocktail-finder-privacy.html`, `${prefix}/mocktail-finder-support.html`]);
    });
  }
});

const COLOURS = `(() => {
  const colour = (selector, what = 'color') => getComputedStyle(document.querySelector(selector))[what];
  return { kicker: colour('.mf-context .case-kicker'), done: colour('.mf-stage__date--done'), box: colour('.mf-box--teal'), boxGround: colour('.mf-box--teal', 'backgroundColor'), three: colour('.mf-call__number--yellow'), threeGround: colour('.mf-call__number--yellow', 'backgroundColor') };
})()`;

test('in both themes the teal and yellow labels take colours that pass 4.5:1', options, async () => {
  const expected = {
    light: { kicker: 'rgb(14, 92, 87)', done: 'rgb(14, 92, 87)', box: 'rgb(20, 17, 11)', boxGround: 'rgb(14, 140, 130)', three: 'rgb(20, 17, 11)', threeGround: 'rgb(242, 194, 0)' },
    dark: { kicker: 'rgb(63, 183, 171)', done: 'rgb(63, 183, 171)', box: 'rgb(20, 17, 11)', boxGround: 'rgb(14, 140, 130)', three: 'rgb(20, 17, 11)', threeGround: 'rgb(242, 194, 0)' },
  };
  for (const theme of ['light', 'dark']) {
    await withPage('/mocktail-finder.html', { theme }, async (page) => {
      assert.deepEqual(await page.evaluate(COLOURS), expected[theme], theme);
    });
  }
});
