// Each project's colours (src/styles/tokens/<id>.css) reach only its own pages, its phone story and its case page;
// every other page carries the site's tokens only, so a new project's colours never weigh on the rest of the site.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { findAll } from '../../build/lib/html-reader.mjs';
import { DIST, builtPages, readTree, requireDist } from '../lib/site.mjs';

requireDist();

const SHEETS = new URL('../../src/styles/tokens/', import.meta.url);
/** Each project's token names, from its own sheet. */
const projects = Object.fromEntries(readdirSync(SHEETS).filter((file) => file.endsWith('.css')).map((file) => [
  file.replace(/\.css$/, ''),
  [...new Set([...readFileSync(new URL(file, SHEETS), 'utf8').matchAll(/(--[\w-]+)\s*:/g)].map((match) => match[1]))],
]));

/** The token names a page's style sheets declare. */
function declared(built) {
  const hrefs = findAll(readTree(built.file), (node) => node.tag === 'link' && node.attrs.rel === 'stylesheet').map((node) => node.attrs.href);
  const css = hrefs.map((href) => readFileSync(path.join(DIST, href), 'utf8')).join('\n');
  return new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((match) => match[1]));
}

test('every project has a sheet of its own colours', () => {
  assert.deepEqual(Object.keys(projects).sort(), ['bookworm-community', 'charon', 'coffee-audit', 'drug-dozy', 'language-course', 'mocktail-finder', 'my-eco-pharmacy', 'pace-tape', 'race-planner', 'smart-school', 'tverdokhlib']);
});

for (const built of builtPages) {
  test(`${built.url}: carries its own project's colours and no other project's`, () => {
    const own = built.id.replace(/^story-/, '');
    const names = declared(built);
    const carried = Object.keys(projects).filter((id) => projects[id].some((name) => names.has(name)));
    assert.deepEqual(carried, projects[own] ? [own] : []);
    if (projects[own]) assert.deepEqual(projects[own].filter((name) => !names.has(name)), [], 'all of them');
  });
}
