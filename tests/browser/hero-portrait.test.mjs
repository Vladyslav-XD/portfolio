// The phone hero of the home page (docs/architecture.md, "The phone hero of the home page"): the photo tile is
// never wider than the photo can fill, so the tile colour never shows beside the shoulders, and no text of a service
// tile is cut by its tile. Checked at the visible sizes of real phones (the browser bars take the rest), in all nine
// tilt positions and on every frame of the way there, in both languages, with reduced motion, after a resize and a
// rotation, in both themes.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startBrowser } from '../lib/browser.mjs';
import { QUIET_MS, until } from '../lib/wait.mjs';

const SIZES = [[360, 560], [375, 553], [390, 664], [393, 659], [402, 660], [430, 740], [402, 874]];

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

// Runs in the page. look() gives the photo tile, how much of its width the drawn photo leaves empty, whether the
// whole head is inside the tile, how far any text of a service tile sticks out of its tile, and the hero height.
// The drawn photo follows the image's object-fit and object-position, so a change to them (to cover, say) is
// measured too.
const PROBE = `window.hero = (() => {
  const comp = document.querySelector('[data-js="hero-stage"]');
  // The portrait of the theme on screen (the other theme's files are not displayed).
  const img = [...comp.querySelectorAll('[data-js="hero-portrait"]')].find((image) => image.getClientRects().length > 0);
  // The head in the four portrait files, as fractions of the file, from their transparent pixels: hair at 0.17,
  // neck at 0.71, ears at 0.26 and 0.75. With a little room.
  const HEAD = { left: 0.25, right: 0.76, top: 0.16, bottom: 0.72 };
  // the most any text of a service tile sticks out of its tile, on any side, and which text that is
  const cut = () => [...comp.querySelectorAll('.hero-block--red, .hero-block--blue, .hero-block--black, .hero-block--yellow')].reduce((most, tile) => {
    const t = tile.getBoundingClientRect(), range = document.createRange();
    range.selectNodeContents(tile);
    for (const q of range.getClientRects()) {
      if (q.width <= 1) continue; // nothing drawn, or a name only screen readers get
      const out = Math.max(t.left - q.left, q.right - t.right, t.top - q.top, q.bottom - t.bottom);
      if (out > most.cut) most = { cut: out, cutText: tile.innerText.replace(/\\s+/g, ' ').trim() };
    }
    return most;
  }, { cut: 0, cutText: '' });
  const look = () => {
    const t = img.parentElement.getBoundingClientRect(), s = getComputedStyle(img);
    const fit = { contain: Math.min, cover: Math.max }[s.objectFit];
    if (!fit) return { problem: 'object-fit: ' + s.objectFit };
    const k = fit(t.width / img.naturalWidth, t.height / img.naturalHeight);
    const w = img.naturalWidth * k, h = img.naturalHeight * k;
    const [px, py] = s.objectPosition.split(' ').map((v) => parseFloat(v) / 100);
    const x = t.left + (t.width - w) * px, y = t.top + (t.height - h) * py;
    const head = [x + HEAD.left * w, y + HEAD.top * h, x + HEAD.right * w, y + HEAD.bottom * h];
    const header = document.querySelector('.site-header').getBoundingClientRect().height;
    return {
      tileW: t.width, tileH: t.height,
      gap: t.width - (Math.min(t.right, x + w) - Math.max(t.left, x)),
      headInside: head[0] >= t.left - 0.5 && head[1] >= t.top - 0.5 && head[2] <= t.right + 0.5 && head[3] <= t.bottom + 0.5,
      ...cut(),
      heroH: comp.getBoundingClientRect().height,
      // the design: the screen under the header, less the 58 px bar under the hero, at least 560 px
      heroWant: Math.max(560, innerHeight - header - 58),
      grid: comp.style.gridTemplateColumns + ' / ' + comp.style.gridTemplateRows,
    };
  };
  let worst = null, watching = false;
  const frame = () => {
    if (!watching) return;
    const now = look();
    worst.frames += 1;
    worst.gap = Math.max(worst.gap, now.gap);
    worst.headInside = worst.headInside && now.headInside;
    if (now.cut > worst.cut) Object.assign(worst, { cut: now.cut, cutText: now.cutText });
    requestAnimationFrame(frame);
  };
  return {
    look,
    // every frame from now until stop(): the worst of each check
    watch() { worst = { gap: 0, headInside: true, cut: 0, cutText: '', frames: 0 }; watching = true; requestAnimationFrame(frame); },
    stop() { watching = false; return worst; },
    // the grid has not changed for 10 frames in a row: the motion is over
    settled: () => new Promise((done) => {
      let last = '', same = 0;
      const step = () => { const now = comp.style.gridTemplateColumns + comp.style.gridTemplateRows; same = now === last ? same + 1 : 0; last = now; if (same >= 10) done(look()); else requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }),
  };
})()`;

// The portrait of the theme on screen has loaded.
const PORTRAIT_READY = `[...document.querySelectorAll('[data-js="hero-portrait"]')].some((image) => image.getClientRects().length > 0 && image.naturalWidth > 0)`;

/** cx: -1 left … 1 right, cy: -1 towards you … 1 away, as the phone's tilt handler reads gamma and beta. */
const tilt = (cx, cy) => `window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: 0, gamma: ${50 * cx}, beta: ${40 + 50 * cy} }))`;

async function openHero({ width, height, theme = 'light', language = 'en', reducedMotion = false }) {
  const page = await browser.open('/', { width, height, theme, reducedMotion });
  await until(page, PORTRAIT_READY);
  await page.evaluate(PROBE);
  await switchLanguage(page, language);
  return page;
}

/**
 * The page's own language switch (in the phone menu), as a visitor uses it: 'en' or 'uk'. The other language is
 * another page, swapped in place, so the probe is set up again on it.
 */
async function switchLanguage(page, language) {
  if (await page.evaluate('document.documentElement.lang') === language) return;
  await page.evaluate(`document.querySelector('.phone-menu [data-js="language-switch"]').click()`);
  await until(page, `document.documentElement.lang === '${language}' && ${PORTRAIT_READY}`);
  await page.evaluate(PROBE);
}

function assertHolds(at, where) {
  assert.equal(at.problem, undefined, `${where}: ${at.problem}`);
  assert.ok(at.gap <= 1, `${where}: the photo leaves ${at.gap.toFixed(1)} px of its ${at.tileW?.toFixed(1)} px tile empty`);
  assert.ok(at.headInside, `${where}: the head is not all inside the tile`);
  assert.ok(at.cut <= 0.5, `${where}: "${at.cutText}" sticks ${at.cut.toFixed(1)} px out of its tile`);
}

/** All nine tilt positions, each checked once the motion is over and on every frame of the way there. */
async function nineTilts(page, language, rest) {
  const at = {};
  for (const cy of [-1, 0, 1]) {
    for (const cx of [-1, 0, 1]) {
      const where = `${language}, tilt ${cx}, ${cy}`;
      await page.evaluate(`hero.watch(); ${tilt(cx, cy)}`);
      at[`${cx},${cy}`] = await page.evaluate('hero.settled()');
      const way = await page.evaluate('hero.stop()');
      assertHolds(at[`${cx},${cy}`], where);
      assert.ok(way.frames >= 10, `on the way to ${where}: only ${way.frames} frames seen`);
      assertHolds(way, `on the way to ${where} (${way.frames} frames)`);
      assert.ok(Math.abs(at[`${cx},${cy}`].heroH - rest.heroH) < 0.5, `${where} changes the hero height`);
    }
  }
  // The grid still moves with the tilt, inside what the photo and the texts allow.
  assert.ok(at['1,0'].tileW < at['0,0'].tileW - 5, `${language}: tilted right, the photo tile is not narrower`);
  assert.ok(at['0,-1'].tileH > at['0,1'].tileH + 5, `${language}: tilted towards you, the photo tile is not taller`);
}

SIZES.forEach(([width, height], index) => {
  const [languages, theme] = index % 2 ? [['uk', 'en'], 'dark'] : [['en', 'uk'], 'light'];
  test(`${width}×${height}, ${theme}: photo and texts fit their tiles in the nine tilt positions and on the way, in both languages`, { timeout: 120000 }, async () => {
    const page = await openHero({ width, height, theme, language: languages[0] });
    try {
      for (const language of languages) {
        await switchLanguage(page, language);
        await page.evaluate(tilt(0, 0));
        const rest = await page.evaluate('hero.settled()');
        assertHolds(rest, `${language}, at rest`);
        assert.ok(Math.abs(rest.heroH - rest.heroWant) < 1, `${language}: the hero is ${rest.heroH} px high, not ${rest.heroWant}`);
        await nineTilts(page, language, rest);
      }
      assert.deepEqual(page.errors, [], 'console errors');
    } finally {
      page.disconnect();
    }
  });
});

test('reduced motion: photo and texts fit at every size, in both languages, and a tilt moves nothing', { timeout: 90000 }, async () => {
  const [[width, height]] = SIZES;
  const page = await openHero({ width, height, theme: 'dark', reducedMotion: true });
  try {
    for (const language of ['en', 'uk']) {
      await switchLanguage(page, language);
      for (const [w, h] of SIZES) {
        await page.viewport(w, h);
        assertHolds(await page.evaluate('hero.settled()'), `${w}×${h}, ${language}`);
      }
    }
    const before = await page.evaluate('hero.look()');
    await page.evaluate(tilt(-1, -1));
    await page.sleep(QUIET_MS);
    assert.equal((await page.evaluate('hero.look()')).grid, before.grid, 'a tilt moved the grid');
    assert.deepEqual(page.errors, [], 'console errors');
  } finally {
    page.disconnect();
  }
});

test('after a resize and a rotation, also while tilted, photo and texts fit their tiles', { timeout: 90000 }, async () => {
  const page = await openHero({ width: 402, height: 874, language: 'uk' });
  try {
    // Tilted right and towards you: the photo tile is short and narrow, the long Ukrainian title of tile 04 is
    // squeezed, and row 4 is at its lowest. On the tall screen everything fits.
    await page.evaluate(tilt(1, -1));
    assertHolds(await page.evaluate('hero.settled()'), '402×874, tilted');
    for (const [w, h] of [[402, 660], [660, 402], [360, 560], [402, 660], [402, 874]]) {
      await page.viewport(w, h);
      assertHolds(await page.evaluate('hero.settled()'), `after the change to ${w}×${h}`);
    }
    assert.deepEqual(page.errors, [], 'console errors');
  } finally {
    page.disconnect();
  }
});

test('the laptop portrait stays as it was: object-fit cover, it fills its block, the phone bar is hidden', { timeout: 90000 }, async () => {
  const page = await browser.open('/', { width: 1280 });
  try {
    const laptop = await page.evaluate(`(() => {
      const img = [...document.querySelectorAll('[data-block="portrait"] [data-js="hero-portrait"]')].find((image) => image.getClientRects().length > 0), s = getComputedStyle(img);
      const a = img.getBoundingClientRect(), b = img.parentElement.getBoundingClientRect();
      return { fit: s.objectFit, position: s.objectPosition, fills: Math.abs(a.width - b.width) < 1 && Math.abs(a.height - b.height) < 1,
        phoneBar: getComputedStyle(document.querySelector('.hero-bar')).display };
    })()`);
    assert.deepEqual(laptop, { fit: 'cover', position: '50% 28%', fills: true, phoneBar: 'none' });
  } finally {
    page.disconnect();
  }
});
