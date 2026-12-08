// The Pace Tape case page works as the legacy page did. Section 06: each demo's two buttons switch it and say which is
// pressed; the before / after sliders move the cut; the type demo's digits count for 5 s at most, and not at all with
// reduced motion; the ticker's joke follows the run pace. Section 07: the pace can be dragged, or stepped with the
// keys of a slider. Labels, bullets and the Figma caption look as on the legacy page. The cursor ring grows over
// links. Without a script the chosen options read top to bottom.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { centreOf, clickOn, settle, startBrowser } from '../lib/browser.mjs';
import { until, untilEqual } from '../lib/wait.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 90000 };

/** Opens a page at 1280 px. settled: first scroll through it and wait for its fonts and pictures (which shows the type
    demo, so its digits start counting). */
async function withPage(path, settings, run, { settled = true } = {}) {
  const page = await browser.open(path, { width: 1280, ...settings });
  try {
    if (settled) await settle(page);
    await run(page);
    assert.deepEqual(page.errors, []);
  } finally {
    page.disconnect();
  }
}

/** Each demo with two buttons: its chosen option, which button is pressed, and which of its two options shows (the
    colour and shadow demos restyle the same cards, so their option is the one chosen). */
const DEMOS = `[...document.querySelectorAll('.pt-decisions [data-demo]')].filter((demo) => demo.querySelector('[data-choice-of]')).map((demo) => ({
  name: demo.getAttribute('data-demo'),
  choice: demo.getAttribute('data-choice'),
  pressed: [...demo.querySelectorAll('[data-choice-of]')].filter((button) => button.getAttribute('aria-pressed') === 'true').map((button) => button.getAttribute('data-choice-of')),
  shown: demo.querySelector('.pt-show-a') ? ['a', 'b'].filter((option) => [...demo.querySelectorAll('.pt-show-' + option)].some((el) => el.getClientRects().length > 0)) : [demo.getAttribute('data-choice')],
}))`;

for (const path of ['/pace-tape.html', '/uk/pace-tape.html']) {
  test(`${path}: each demo's buttons switch it, and the pressed one says so`, options, () => withPage(path, {}, async (page) => {
    const demos = await page.evaluate(DEMOS);
    assert.equal(demos.length, 5);
    for (const demo of demos) assert.deepEqual([demo.pressed, demo.shown], [[demo.choice], [demo.choice]], demo.name);
    for (const { name, choice } of demos) {
      const other = choice === 'a' ? 'b' : 'a';
      await clickOn(page, `[data-demo="${name}"] [data-choice-of="${other}"]`);
      const now = (await page.evaluate(DEMOS)).find((demo) => demo.name === name);
      assert.deepEqual([now.choice, now.pressed, now.shown], [other, [other], [other]], name);
    }
  }));
}

test('a before / after slider moves the cut with the keys', options, () => withPage('/pace-tape.html', {}, async (page) => {
  await page.evaluate(`document.querySelector('.pt-compare__range').focus()`);
  for (let step = 0; step < 5; step += 1) await page.press('ArrowRight');
  await untilEqual(page, `getComputedStyle(document.querySelector('.pt-compare__frame')).getPropertyValue('--split').trim()`, '55%');
}));

const COUNT = `(() => { const demo = document.querySelector('[data-demo="pt-type"]'); return { counting: demo.hasAttribute('data-counting'), digits: [...demo.querySelectorAll('[data-js="pt-count"]')].map((el) => el.textContent) }; })()`;

test('the type demo counts once it is in view, then stops within 5 s', options, () => withPage('/pace-tape.html', {}, async (page) => {
  assert.deepEqual(await page.evaluate(COUNT), { counting: false, digits: ['4:41', '4:41'] });
  const started = await page.evaluate(`(() => { document.querySelector('[data-demo="pt-type"]').scrollIntoView({ block: 'center', behavior: 'instant' }); return performance.now(); })()`);
  await until(page, `document.querySelector('[data-demo="pt-type"]').hasAttribute('data-counting')`);
  await until(page, `!document.querySelector('[data-demo="pt-type"]').hasAttribute('data-counting')`, 15000);
  const elapsed = (await page.evaluate('performance.now()')) - started;
  assert.ok(elapsed < 6500, `counted for ${Math.round(elapsed)} ms`);
  const { digits } = await page.evaluate(COUNT);
  assert.notDeepEqual(digits, ['4:41', '4:41']);
  assert.equal(digits[0], digits[1]);
}, { settled: false }));

test('with reduced motion the digits stay at 4:41 and the bands stand still', options, () => withPage('/pace-tape.html', { reducedMotion: true }, async (page) => {
  await page.evaluate(`new Promise((done) => { document.querySelector('[data-demo="pt-type"]').scrollIntoView({ block: 'center', behavior: 'instant' }); requestAnimationFrame(() => requestAnimationFrame(done)); })`);
  assert.deepEqual(await page.evaluate(COUNT), { counting: false, digits: ['4:41', '4:41'] });
  assert.equal(await page.evaluate(`[...document.querySelectorAll('.pt-band')].flatMap((band) => band.getAnimations({ subtree: true })).filter((motion) => motion.playState === 'running').length`), 0);
  const cta = await page.evaluate(`getComputedStyle(document.querySelector('.case-cta')).clipPath`);
  assert.match(cta, /^(none|inset\((0(px|%)? ?)+\))$/, 'the call to action shows whole');
}));

const VOICE = `(() => { const band = document.querySelector('[data-js="pt-band"]'); const shown = (selector) => band.querySelector(selector).getClientRects().length > 0; return { pace: document.querySelector('[data-js="pt-pace"]').textContent, fast: shown('.pt-band__fast'), slogan: shown('.pt-band__slogan') }; })()`;

test('the ticker asks who you are running from below 3:00 /km', options, () => withPage('/pace-tape.html', {}, async (page) => {
  assert.deepEqual(await page.evaluate(VOICE), { pace: '4:45 /km', fast: false, slogan: true });
  await page.evaluate(`document.querySelector('.pt-voice__range').focus()`);
  for (let step = 0; step < 22; step += 1) await page.press('ArrowLeft');
  assert.deepEqual(await page.evaluate(VOICE), { pace: '2:55 /km', fast: true, slogan: false });
}));

const SCRUB = `(() => { const box = document.querySelector('[data-js="pt-scrub"]'); return [box.getAttribute('role'), box.getAttribute('aria-valuenow'), box.getAttribute('aria-valuetext'), box.querySelector('[data-js="pt-scrub-value"]').textContent]; })()`;

test('the pace of section 07 is a slider: keys step it, a drag moves it 1 s per 6 px', options, () => withPage('/pace-tape.html', {}, async (page) => {
  assert.deepEqual(await page.evaluate(SCRUB), ['slider', '270', '4:30 per km', '4:30']);
  await page.evaluate(`document.querySelector('[data-js="pt-scrub"]').focus()`);
  for (const key of ['ArrowRight', 'ArrowRight', 'ArrowUp']) await page.press(key);
  assert.deepEqual(await page.evaluate(SCRUB), ['slider', '273', '4:33 per km', '4:33']);
  await page.press('Home');
  assert.deepEqual((await page.evaluate(SCRUB)).slice(1), ['150', '2:30 per km', '2:30']);
  await page.press('End');
  assert.deepEqual((await page.evaluate(SCRUB)).slice(1), ['600', '10:00 per km', '10:00']);
  const [x, y] = await centreOf(page, '[data-js="pt-scrub"]');
  await page.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
  await page.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: x - 60, y, button: 'left', buttons: 1 });
  await page.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: x - 60, y, button: 'left', clickCount: 1 });
  assert.deepEqual((await page.evaluate(SCRUB)).slice(1), ['590', '9:50 per km', '9:50']);
}));

test('the Ukrainian page names the slider in Ukrainian', options, () => withPage('/uk/pace-tape.html', {}, async (page) => {
  assert.deepEqual(await page.evaluate(`(() => { const box = document.querySelector('[data-js="pt-scrub"]'); return [box.getAttribute('aria-label'), box.getAttribute('aria-valuetext')]; })()`), ['Темп, тягни вліво чи вправо', '4:30 на км']);
}));

const LOOK = `(() => {
  const style = (selector) => [...document.querySelectorAll(selector)].map((el) => getComputedStyle(el));
  return {
    labels: [...new Set(style('.pt-call .pt-small').map((s) => s.fontFamily.split(',')[0].replace(/['"]/g, '')))],
    bullets: [...new Set(style('.pt-round__list li').map((s) => s.listStyleType))],
    caption: style('.pt-states__caption').map((s) => s.color),
  };
})()`;

test('in both themes the labels, bullets and the Figma caption look as on the legacy page', options, async () => {
  for (const theme of ['light', 'dark']) {
    await withPage('/pace-tape.html', { theme }, async (page) => {
      assert.deepEqual(await page.evaluate(LOOK), { labels: ['Space Mono'], bullets: ['disc'], caption: ['rgb(20, 17, 11)'] }, theme);
    }, { settled: false });
  }
});

test('the cursor ring grows over a link', options, () => withPage('/pace-tape.html', {}, async (page) => {
  const [x, y] = await centreOf(page, '.pt-hero .case-button');
  await page.mouseMove(x - 200, y + 200);
  await page.mouseMove(x, y);
  await until(page, `document.querySelector('[data-js="cursor-ring"]').hasAttribute('data-over')`);
}));

test('without a script the chosen option of each demo shows, and its buttons and sliders do not', options, () => withPage('/pace-tape.html', { scripts: false }, async (page) => {
  const shown = await page.evaluate(`[...document.querySelectorAll('[data-choice-of], .pt-compare__range, .pt-voice__range, .pt-scrub__hint')].filter((el) => el.getClientRects().length > 0).length`);
  assert.equal(shown, 0);
  const demos = await page.evaluate(DEMOS);
  for (const demo of demos) assert.deepEqual(demo.shown, [demo.choice], demo.name);
  assert.equal(await page.evaluate(`document.querySelector('[data-js="pt-scrub"]').getAttribute('role')`), null);
}, { settled: false }));
