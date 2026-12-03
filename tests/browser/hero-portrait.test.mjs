// The phone hero of the legacy home page: the photo tile is never wider than the photo can fill, so the tile colour
// never shows beside the shoulders (docs/architecture.md, "The phone hero of the home page"). Checked at the visible
// sizes of real phones (the browser bars take the rest), in all nine tilt positions and on every frame of the way
// there, with reduced motion, after a resize and a rotation, in both languages and both themes.
// Delete this file with the legacy home page (rebuild step 4).

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startBrowser } from '../lib/browser.mjs';
import { legacy } from '../lib/site.mjs';
import { QUIET_MS, until } from '../lib/wait.mjs';

const SIZES = [[360, 560], [375, 553], [390, 664], [393, 659], [402, 660], [430, 740], [402, 874]];
const skip = !legacy.pages.some((page) => page.file === 'index.html');

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser.close(); });

// Runs in the page. look() gives the photo tile, how much of its width the drawn photo leaves empty, whether the
// whole head is inside the tile, and the hero height. The drawn photo follows the image's object-fit and
// object-position, so a change to them (to cover, say) is measured too.
const PROBE = `window.hero = (() => {
  const comp = document.querySelector('[data-mh-comp]');
  const img = comp.querySelector('.vf-portrait');
  // The head in the four portrait files, as fractions of the file, from their transparent pixels: hair at 0.17,
  // neck at 0.71, ears at 0.26 and 0.75. With a little room.
  const HEAD = { left: 0.25, right: 0.76, top: 0.16, bottom: 0.72 };
  const look = () => {
    const t = img.parentElement.getBoundingClientRect(), s = getComputedStyle(img);
    const fit = { contain: Math.min, cover: Math.max }[s.objectFit];
    if (!fit) return { problem: 'object-fit: ' + s.objectFit };
    const k = fit(t.width / img.naturalWidth, t.height / img.naturalHeight);
    const w = img.naturalWidth * k, h = img.naturalHeight * k;
    const [px, py] = s.objectPosition.split(' ').map((v) => parseFloat(v) / 100);
    const x = t.left + (t.width - w) * px, y = t.top + (t.height - h) * py;
    const head = [x + HEAD.left * w, y + HEAD.top * h, x + HEAD.right * w, y + HEAD.bottom * h];
    const header = document.querySelector('#vf-root header').getBoundingClientRect().height;
    return {
      tileW: t.width, tileH: t.height,
      gap: t.width - (Math.min(t.right, x + w) - Math.max(t.left, x)),
      headInside: head[0] >= t.left - 0.5 && head[1] >= t.top - 0.5 && head[2] <= t.right + 0.5 && head[3] <= t.bottom + 0.5,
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
    worst = { gap: Math.max(worst.gap, now.gap), headInside: worst.headInside && now.headInside, frames: worst.frames + 1 };
    requestAnimationFrame(frame);
  };
  return {
    look,
    // every frame from now until stop(): the widest empty strip seen, and whether the head was always inside
    watch() { worst = { gap: 0, headInside: true, frames: 0 }; watching = true; requestAnimationFrame(frame); },
    stop() { watching = false; return worst; },
    // the grid has not changed for 10 frames in a row: the motion is over
    settled: () => new Promise((done) => {
      let last = '', same = 0;
      const step = () => { const now = comp.style.gridTemplateColumns + comp.style.gridTemplateRows; same = now === last ? same + 1 : 0; last = now; if (same >= 10) done(look()); else requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }),
  };
})()`;

/** cx: -1 left … 1 right, cy: -1 towards you … 1 away, as the phone's tilt handler reads gamma and beta. */
const tilt = (cx, cy) => `window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: 0, gamma: ${50 * cx}, beta: ${40 + 50 * cy} }))`;

async function openHero({ width, height, theme = 'light', language = 'en', reducedMotion = false }) {
  const page = await browser.open('/', { width, height, theme, reducedMotion });
  await until(page, "document.querySelector('[data-mh-comp] .vf-portrait')?.naturalWidth > 0");
  if (language === 'uk') await switchToUkrainian(page);
  await page.evaluate(PROBE);
  return page;
}

async function switchToUkrainian(page) {
  await page.evaluate("document.getElementById('vf-mobile-lang').click()");
  await until(page, "document.documentElement.lang === 'uk' && document.querySelector('[data-mh-comp] .vf-portrait').complete");
}

function assertFilled(at, where) {
  assert.equal(at.problem, undefined, `${where}: ${at.problem}`);
  assert.ok(at.gap <= 1, `${where}: the photo leaves ${at.gap.toFixed(1)} px of its ${at.tileW?.toFixed(1)} px tile empty`);
  assert.ok(at.headInside, `${where}: the head is not all inside the tile`);
}

SIZES.forEach(([width, height], index) => {
  const [language, theme] = index % 2 ? ['uk', 'dark'] : ['en', 'light'];
  test(`${width}×${height}, ${language}, ${theme}: the photo fills its tile in the nine tilt positions and on the way`, { skip, timeout: 90000 }, async () => {
    const page = await openHero({ width, height, theme, language });
    try {
      const rest = await page.evaluate('hero.settled()');
      assertFilled(rest, 'at rest');
      assert.ok(Math.abs(rest.heroH - rest.heroWant) < 1, `the hero is ${rest.heroH} px high, not ${rest.heroWant}`);
      const at = {};
      for (const cy of [-1, 0, 1]) {
        for (const cx of [-1, 0, 1]) {
          await page.evaluate(`hero.watch(); ${tilt(cx, cy)}`);
          at[`${cx},${cy}`] = await page.evaluate('hero.settled()');
          const way = await page.evaluate('hero.stop()');
          assertFilled(at[`${cx},${cy}`], `tilt ${cx}, ${cy}`);
          assert.ok(way.frames >= 10, `on the way to tilt ${cx}, ${cy}: only ${way.frames} frames seen`);
          assertFilled(way, `on the way to tilt ${cx}, ${cy} (${way.frames} frames)`);
          assert.ok(Math.abs(at[`${cx},${cy}`].heroH - rest.heroH) < 0.5, `tilt ${cx}, ${cy} changes the hero height`);
        }
      }
      // The grid still moves with the tilt, inside what the photo allows.
      assert.ok(at['1,0'].tileW < at['0,0'].tileW - 10, 'tilted right, the photo tile is not narrower');
      assert.ok(at['0,-1'].tileH > at['0,1'].tileH + 10, 'tilted towards you, the photo tile is not taller');
      assert.deepEqual(page.errors, [], 'console errors');
    } finally {
      page.disconnect();
    }
  });
});

test('reduced motion: the photo fills its tile at every size, in both languages, and a tilt moves nothing', { skip, timeout: 90000 }, async () => {
  const [[width, height]] = SIZES;
  const page = await openHero({ width, height, theme: 'dark', reducedMotion: true });
  try {
    for (const language of ['en', 'uk']) {
      if (language === 'uk') await switchToUkrainian(page);
      for (const [w, h] of SIZES) {
        await page.viewport(w, h);
        assertFilled(await page.evaluate('hero.settled()'), `${w}×${h}, ${language}`);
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

test('after a resize and a rotation, also while tilted, the photo fills its tile', { skip, timeout: 90000 }, async () => {
  const page = await openHero({ width: 402, height: 874 });
  try {
    // Tilted left and towards you, the photo tile is at its widest; on the tall screen the photo still fills it.
    await page.evaluate(tilt(-1, -1));
    assertFilled(await page.evaluate('hero.settled()'), '402×874, tilted');
    for (const [w, h] of [[402, 660], [660, 402], [402, 660], [402, 874]]) {
      await page.viewport(w, h);
      assertFilled(await page.evaluate('hero.settled()'), `after the change to ${w}×${h}`);
    }
    assert.deepEqual(page.errors, [], 'console errors');
  } finally {
    page.disconnect();
  }
});

test('the laptop portrait stays as it was: object-fit cover, it fills its block, the phone hero is hidden', { skip, timeout: 90000 }, async () => {
  const page = await browser.open('/', { width: 1280 });
  try {
    const laptop = await page.evaluate(`(() => {
      const img = document.querySelector('[data-block="portrait"] .vf-portrait'), s = getComputedStyle(img);
      const a = img.getBoundingClientRect(), b = img.parentElement.getBoundingClientRect();
      return { fit: s.objectFit, position: s.objectPosition, fills: Math.abs(a.width - b.width) < 1 && Math.abs(a.height - b.height) < 1,
        phoneHero: getComputedStyle(document.getElementById('vf-hero-m')).display };
    })()`);
    assert.deepEqual(laptop, { fit: 'cover', position: '50% 28%', fills: true, phoneHero: 'none' });
  } finally {
    page.disconnect();
  }
});
