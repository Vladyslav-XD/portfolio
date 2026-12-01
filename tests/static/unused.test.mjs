// Nothing is deployed that nothing uses: every file in dist/ is pointed to by a page, a style sheet or a script,
// or is on the list of today's unreferenced legacy files (generated, see tests/lib/references.mjs).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ALLOW_LIST, findUnreferenced } from '../lib/references.mjs';
import { DIST, legacy, requireDist } from '../lib/site.mjs';

requireDist();

const allowed = new Set(JSON.parse(readFileSync(ALLOW_LIST, 'utf8')).files);
const unreferenced = findUnreferenced(DIST);

test('no file in dist/ is unused, apart from the listed legacy files', () => {
  const fresh = unreferenced.filter((file) => !allowed.has(file));
  assert.deepEqual(fresh, [], 'these files are deployed but nothing points to them: use them, move them out of public/, or delete them');
});

test('files of the rebuilt site are never on the list', () => {
  const ours = [...allowed].filter((file) => file.startsWith('assets/site/') || file.startsWith('uk/'));
  assert.deepEqual(ours, []);
});

test('the list empties together with build/legacy.json', () => {
  if (legacy.pages.length || legacy.paths.length) return;
  assert.equal(allowed.size, 0, 'no legacy pages are left, so tests/static/unreferenced-legacy.json must be empty');
});
