// Each English page has a Ukrainian twin with the same structure: same elements, classes and attributes.
// Only texts and addresses differ, which language the switch marks as current, and which passages carry a lang of
// their own (a passage in the other language: an English name on a Ukrainian page, the app's Ukrainian heading on an
// English one).
// The copy and the title in the other language on the 404 page are left out.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { LANGS } from '../../build/lib/i18n.mjs';
import { builtPages, DIST, readTree, requireDist } from '../lib/site.mjs';

requireDist();

function outline(node, depth = 0, out = []) {
  for (const child of node.children) {
    if (child.type !== 'element' || 'data-alternate' in child.attrs) continue;
    const names = Object.keys(child.attrs).filter((name) => name !== 'data-alternate-lang' && name !== 'lang' && !name.startsWith('data-title-')).sort().join(' ');
    const classes = (child.attrs.class || '').split(/\s+/).filter((name) => !name.endsWith('--current')).join(' ');
    out.push(`${'  '.repeat(depth)}<${child.tag} class="${classes}" [${names}]>`);
    outline(child, depth + 1, out);
  }
  return out;
}

const [english, ...others] = LANGS.map((lang) => lang.code);

for (const page of builtPages.filter((built) => built.lang === english)) {
  for (const lang of others) {
    const twin = builtPages.find((built) => built.id === page.id && built.lang === lang);
    test(`${page.url} has the twin ${twin.url} with the same structure`, () => {
      assert.ok(existsSync(path.join(DIST, twin.file)), `${twin.file} is missing`);
      assert.deepEqual(outline(readTree(twin.file)), outline(readTree(page.file)));
    });
  }
}
