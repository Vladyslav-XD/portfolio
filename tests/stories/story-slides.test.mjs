// Every slide of every story on real phones: 360 × 560, 390 × 664 and 402 × 660 (a slide is designed at 390 × 844),
// light and dark, in both languages. Nothing is cut: the slide's own area scrolls when its content is taller, and
// pictures keep their shape. No text under 12 px, targets of at least 44 px, contrast, the hidden names in the page's
// language, what moves by itself ending within 5 s, nothing moving with reduced motion, and the keyboard order on
// each slide.
// The longest browser check, so it has a folder of its own: GitHub runs it in groups of stories side by side
// (ci.yml), each group named in STORIES (ids, separated by commas); without STORIES every story is checked.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { contrast, keyboardWalk, noSmallText, phoneTargets, problems, startBrowser } from '../lib/browser.mjs';
import { until, untilEqual } from '../lib/wait.mjs';
import { stories, storyTexts } from '../../src/data/stories.mjs';
import { pagePath } from '../../build/lib/i18n.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const SIZES = [[360, 560], [390, 664], [402, 660]];
const only = process.env.STORIES ? process.env.STORIES.split(',').map((id) => id.trim()) : null;
for (const id of only || []) assert.ok(stories.some((story) => story.id === id), `STORIES names a story that does not exist: "${id}"`);
const chosen = only ? stories.filter((story) => only.includes(story.id)) : stories;
// The slide is past its own fade. Motion inside it may go on (the audit's dot runs in a loop).
const ARRIVED = `document.querySelector('[data-js="story-slide"][data-current]').getAnimations().every((motion) => motion.playState !== 'running')`;

// Each text, picture and drawing of the slide shown lies inside the slide's scroll box and inside every box of the
// slide that clips; a taller slide scrolls; a picture is not stretched.
const nothingCut = `() => {
  const out = [];
  const slide = document.querySelector('[data-js="story-slide"][data-current]');
  const name = (el) => '<' + el.tagName.toLowerCase() + '> "' + (el.textContent || el.getAttribute('alt') || '').replace(/\\s+/g, ' ').trim().slice(0, 30) + '"';
  const box = slide.getBoundingClientRect();
  const top = box.top - slide.scrollTop;
  if (slide.scrollWidth > slide.clientWidth + 1) out.push('the slide is ' + slide.scrollWidth + ' px wide in ' + slide.clientWidth + ' px');
  if (slide.scrollHeight > slide.clientHeight + 1 && !['auto', 'scroll'].includes(getComputedStyle(slide).overflowY)) out.push('the slide is taller than its area and does not scroll');
  const items = [...slide.querySelectorAll('*')].filter((el) => el.getClientRects().length > 0
    && (['IMG', 'svg'].includes(el.tagName) || [...el.childNodes].some((node) => node.nodeType === 3 && node.textContent.trim())));
  for (const el of items) {
    const r = el.getBoundingClientRect();
    if (r.left < box.left - 1 || r.right > box.right + 1) out.push(name(el) + ' runs out sideways');
    if (r.top < top - 1 || r.bottom > top + slide.scrollHeight + 1) out.push(name(el) + ' runs out of the slide');
    for (let up = el.parentElement; up && up !== slide; up = up.parentElement) {
      const cs = getComputedStyle(up);
      if (cs.overflowX === 'visible' && cs.overflowY === 'visible') continue;
      const c = up.getBoundingClientRect();
      if (r.left < c.left - 1 || r.right > c.right + 1 || r.top < c.top - 1 || r.bottom > c.bottom + 1) out.push(name(el) + ' is cut by ' + up.className);
    }
    if (el.tagName === 'IMG' && !['contain', 'cover', 'scale-down'].includes(getComputedStyle(el).objectFit)) {
      const drawn = r.width / r.height;
      const own = el.naturalWidth / el.naturalHeight;
      if (Math.abs(drawn - own) > 0.02 * own) out.push(name(el) + ' is stretched');
    }
  }
  return out;
}`;

/** The checks of one slide, from its top and, when it scrolls, from its end. */
async function checkSlide(page, where) {
  assert.deepEqual(await problems(page, nothingCut), [], `${where}: cut`);
  assert.deepEqual(await problems(page, noSmallText), [], `${where}: text under 12 px`);
  for (const end of [false, true]) {
    if (end) await page.evaluate(`(() => { const slide = document.querySelector('[data-js="story-slide"][data-current]'); slide.scrollTop = slide.scrollHeight; })()`);
    assert.deepEqual(await problems(page, phoneTargets), [], `${where}: targets under 44 px`);
    assert.deepEqual(await problems(page, contrast), [], `${where}${end ? ', scrolled to its end' : ''}: contrast`);
  }
}

/** Every value under the key `key` in a slide's data, at any depth. */
const valuesOf = (value, key) => (value && typeof value === 'object' ? Object.entries(value).flatMap(([name, item]) => (name === key ? [item] : valuesOf(item, key))) : []);
/** Every text of a slide's data in one language ({ en, uk } at any depth). */
const textsOf = (value, lang) => (value && typeof value === 'object' ? (typeof value[lang] === 'string' ? [value[lang]] : Object.values(value).flatMap((item) => textsOf(item, lang))) : []);

/**
 * The hidden names of a slide in the page's language: the slide's, its pictures' (every `alt` of its data) and its
 * drawings' (each one of the slide's own texts in that language). A drawing is anything named as a picture
 * (`role="img"`): an SVG, or a picture a style sheet draws.
 */
async function checkNames(page, { story, slide, lang, where }) {
  const names = await page.evaluate(`(() => {
    const slide = document.querySelector('[data-js="story-slide"][data-current]');
    return { slide: slide.getAttribute('aria-label'), pictures: [...slide.querySelectorAll('img')].map((img) => img.alt).sort(), drawings: [...slide.querySelectorAll('[role="img"]')].map((drawing) => drawing.getAttribute('aria-label')) };
  })()`);
  const texts = new Set(textsOf(slide, lang));
  const expected = { slide: slide.name[lang], pictures: valuesOf(slide, 'alt').map((alt) => alt[lang]).sort(), drawings: names.drawings.filter((name) => name && texts.has(name)) };
  assert.deepEqual(names, expected, `${where}: hidden names (${story.id})`);
}

// The motions that move by themselves for longer than 5 s from their start, or without end (WCAG 2.2.2). The ravens'
// layer is story-ravens' own check: a raven flies while the visitor turns the slide, and bobs after it lands.
const ENDLESS = `document.getAnimations().filter((motion) => motion.playState === 'running' && !motion.effect.target.closest('.ch-ravens') && !(motion.effect.getComputedTiming().endTime <= 5000)).map((motion) => motion.animationName || 'a motion of ' + motion.effect.target.className)`;

// The motions on the page that still run: longer than 1 ms or without end; and a raven still on its way.
const STILL = `[
  ...document.getAnimations().filter((motion) => motion.playState === 'running' && (motion.effect.getComputedTiming().duration > 1 || motion.effect.getComputedTiming().iterations === Infinity)).map((motion) => motion.animationName || 'a motion of ' + motion.effect.target.className),
  ...[...document.querySelectorAll('[data-js="raven"][data-state="flying"]')].map(() => 'a raven flying'),
]`;

const frameNames = `(() => ({
  area: document.querySelector('[data-js="story-area"]').getAttribute('aria-label'),
  steps: [...document.querySelectorAll('.story__step')].map((step) => step.getAttribute('aria-label')),
}))()`;

for (const story of chosen) {
  for (const lang of ['en', 'uk']) {
    const url = pagePath(`stories/${story.id}.html`, lang);
    for (const [width, height] of SIZES) {
      for (const theme of ['light', 'dark']) {
        test(`${url}, every slide at ${width} × ${height}, ${theme}`, { timeout: 180000 }, async () => {
          const page = await browser.open(url, { width, height, theme });
          try {
            assert.deepEqual(await page.evaluate(frameNames), { area: storyTexts.area[lang], steps: [storyTexts.previous[lang], storyTexts.next[lang]] });
            for (const [index, slide] of story.slides.entries()) {
              const where = `slide ${index + 1}`;
              if (index > 0) await page.evaluate(`location.hash = '#${index + 1}'`);
              await untilEqual(page, `document.querySelector('[data-js="story-counter"]').textContent`, `${index + 1} / ${story.slides.length}`);
              await until(page, ARRIVED);
              await checkNames(page, { story, slide, lang, where });
              await checkSlide(page, where);
            }
            assert.deepEqual(page.errors, [], 'console errors');
          } finally { page.disconnect(); }
        });
      }
    }
    // With motion, what moves by itself on a slide ends within 5 s: the audit's dot runs down once, the bubbles rest.
    test(`${url}: with motion, what moves by itself ends within 5 s on every slide`, { timeout: 180000 }, async () => {
      const page = await browser.open(url, { width: 390, height: 664 });
      try {
        for (let n = 1; n <= story.slides.length; n++) {
          if (n > 1) await page.evaluate(`location.hash = '#${n}'`);
          await untilEqual(page, `document.querySelector('[data-js="story-counter"]').textContent`, `${n} / ${story.slides.length}`);
          assert.deepEqual(await page.evaluate(ENDLESS), [], `slide ${n}: moves for longer than 5 s`);
        }
        assert.deepEqual(page.errors, [], 'console errors');
      } finally { page.disconnect(); }
    });
    // With reduced motion nothing moves on any slide: no motion longer than the 1 ms the site leaves, none in a loop
    // (the audit's dot, the ravens), and a script's motion (the ravens' flight) lands at once.
    test(`${url}: with reduced motion nothing moves on any slide`, { timeout: 180000 }, async () => {
      const page = await browser.open(url, { width: 390, height: 664, reducedMotion: true });
      try {
        for (let n = 1; n <= story.slides.length; n++) {
          if (n > 1) await page.evaluate(`location.hash = '#${n}'`);
          await untilEqual(page, `document.querySelector('[data-js="story-counter"]').textContent`, `${n} / ${story.slides.length}`);
          await until(page, ARRIVED);
          assert.deepEqual(await page.evaluate(STILL), [], `slide ${n}: moving`);
        }
        assert.deepEqual(page.errors, [], 'console errors');
      } finally { page.disconnect(); }
    });
    // A new page for each slide, opened at #N: a walk starts from the top of the page, not where the last one ended.
    test(`${url}: the keyboard order on every slide, each opened at #N`, { timeout: 180000 }, async () => {
      for (let n = 1; n <= story.slides.length; n++) {
        const page = await browser.open(`${url}#${n}`, { width: 390, height: 664 });
        try {
          await untilEqual(page, `document.querySelector('[data-js="story-counter"]').textContent`, `${n} / ${story.slides.length}`);
          const walk = await keyboardWalk(page);
          assert.deepEqual(walk.problems, [], `slide ${n}: keyboard`);
        } finally { page.disconnect(); }
      }
    });
  }
}
