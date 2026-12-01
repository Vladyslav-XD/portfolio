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
  art: { html: 22 * KB, css: 30 * KB, js: 24 * KB },
  'not-found': { html: 4 * KB, css: 16 * KB, js: 14 * KB },
};

const size = (href) => statSync(path.join(DIST, href)).size;

function weigh(built) {
  const root = readTree(built.file);
  const css = findAll(root, (node) => node.tag === 'link' && node.attrs.rel === 'stylesheet').map((node) => node.attrs.href);
  const js = [
    ...findAll(root, (node) => node.tag === 'script').map((node) => node.attrs.src),
    ...findAll(root, (node) => node.tag === 'link' && node.attrs.rel === 'modulepreload').map((node) => node.attrs.href),
  ];
  return { html: size(built.file), css: css.reduce((sum, href) => sum + size(href), 0), js: js.reduce((sum, href) => sum + size(href), 0) };
}

for (const built of builtPages) {
  test(`${built.url}: HTML, CSS and JS are within budget`, () => {
    const budget = BUDGETS[built.id];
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
      ...findAll(root, (node) => node.tag === 'script').map((node) => node.attrs.src),
    ];
    for (const href of hrefs) assert.match(href, /^\/assets\/site\/(js\/)?[\w-]+\.[0-9a-f]{10}\.(css|js)$/, href);
  }
});
