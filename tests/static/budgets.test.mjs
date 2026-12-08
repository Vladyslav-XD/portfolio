// Size budgets per page, in uncompressed bytes. A budget is a ceiling with headroom, not a target.
// Raising one is a decision: write it down in the CHANGELOG. See docs/architecture.md.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import path from 'node:path';
import { findAll } from '../../build/lib/html-reader.mjs';
import { builtPages, DIST, readTree, requireDist } from '../lib/site.mjs';

requireDist();

const KB = 1024;
const BUDGETS = {
  // The whole page is in its HTML, in one language: 14 projects, the album, 10 answers, 5 recommendations, the dialog.
  home: { html: 160 * KB, css: 88 * KB, js: 100 * KB },
  // JS of every page grew by about 6 KB in rebuild step 2: the events of all pages in one module and the language
  // switch that keeps the reader's place (CHANGELOG).
  art: { html: 22 * KB, css: 30 * KB, js: 40 * KB },
  // 4 → 5 KB HTML in rebuild step 3: every page lists the addresses soft navigation may swap in (vf-pages), two
  // more for each story.
  'not-found': { html: 5 * KB, css: 16 * KB, js: 30 * KB },
  // Every phone story (story-<id>), rebuild step 3. Pace Tape, 13 slides: 27.0 KB HTML (30.6 KB in Ukrainian),
  // 30.3 KB CSS, 38.8 KB JS. Headroom for the longer stories and their special slides; pictures load lazily.
  // JS 48 → 56 KB in part 2: CHARON's ravens bring the story's JS to 47.8 KB.
  story: { html: 48 * KB, css: 40 * KB, js: 56 * KB },
  // The four app pages (privacy and support of Pace Tape and Mocktail Finder), rebuild step 4: 22.9 KB HTML at most
  // (the Ukrainian privacy text of Pace Tape), 21.0 KB CSS, 33.9 KB JS.
  app: { html: 32 * KB, css: 28 * KB, js: 40 * KB },
  // Every case page, rebuild step 4. Pace Tape, the longest case with seven demos: 76.4 KB HTML (94.2 KB in
  // Ukrainian), 59.7 KB CSS, 40.2 KB JS. Pictures load lazily.
  // HTML 120 → 136 KB after part 2 (Vlad's answer of 8 Dec 2026): the longest page, the Ukrainian E-commerce UX Audit,
  // is 120.0 KB (two thirds of it is the text itself, and a Cyrillic letter takes two bytes); the budget keeps headroom.
  // CSS 72 → 80 KB (Vlad's answer to part 3, 8 Dec 2026): the audit's style sheets are 70.2 KB (its mocks are drawn
  // in CSS), which left 1.8 KB; the next largest case, Pace Tape, has 58.6 KB.
  case: { html: 136 * KB, css: 80 * KB, js: 48 * KB },
};
/** A page's own budget, else the one of its kind (case, app) or of the stories. */
const budgetOf = ({ id, page }) => BUDGETS[id] || BUDGETS[page.kind] || (id.startsWith('story-') ? BUDGETS.story : undefined);

// A script the page loads; structured data (JSON-LD) is a block of the page itself and counts as HTML.
const isScriptFile = (node) => node.tag === 'script' && node.attrs.type !== 'application/ld+json';
const size = (href) => statSync(path.join(DIST, href)).size;

function weigh(built) {
  const root = readTree(built.file);
  const css = findAll(root, (node) => node.tag === 'link' && node.attrs.rel === 'stylesheet').map((node) => node.attrs.href);
  const js = [
    ...findAll(root, isScriptFile).map((node) => node.attrs.src),
    ...findAll(root, (node) => node.tag === 'link' && node.attrs.rel === 'modulepreload').map((node) => node.attrs.href),
  ];
  return { html: size(built.file), css: css.reduce((sum, href) => sum + size(href), 0), js: js.reduce((sum, href) => sum + size(href), 0) };
}

for (const built of builtPages) {
  test(`${built.url}: HTML, CSS and JS are within budget`, () => {
    const budget = budgetOf(built);
    assert.ok(budget, `no budget for page "${built.id}": add one to tests/static/budgets.test.mjs`);
    const actual = weigh(built);
    for (const kind of ['html', 'css', 'js']) {
      assert.ok(actual[kind] <= budget[kind], `${kind.toUpperCase()} is ${actual[kind]} bytes, the budget is ${budget[kind]}`);
    }
  });
}

test('style sheets and scripts have a content hash in their name', () => {
  for (const built of builtPages) {
    const root = readTree(built.file);
    const hrefs = [
      ...findAll(root, (node) => node.tag === 'link' && /^(stylesheet|modulepreload)$/.test(node.attrs.rel || '')).map((node) => node.attrs.href),
      ...findAll(root, isScriptFile).map((node) => node.attrs.src),
    ];
    for (const href of hrefs) assert.match(href, /^\/assets\/site\/(js\/)?[\w-]+\.[0-9a-f]{10}\.(css|js)$/, href);
  }
});

// A video is fetched whole once it plays, so each has a ceiling too. My Eco Pharmacy's landing video was 18 MB; it was
// re-encoded to 4.9 MB on 8 Dec 2026 (Vlad: about 5 MB or less, same size and length).
const VIDEO_BYTES = 5 * 1000 * 1000;

test('no video of a page is heavier than 5 MB', () => {
  const heavy = [];
  for (const built of builtPages) {
    for (const node of findAll(readTree(built.file), (found) => found.tag === 'video' || found.tag === 'source')) {
      const src = node.attrs.src || node.attrs['data-src'];
      if (src && size(src) > VIDEO_BYTES) heavy.push(`${built.url}: ${src} is ${size(src)} bytes`);
    }
  }
  assert.deepEqual([...new Set(heavy)], []);
});

