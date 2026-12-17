// The name VLAD FILON in its own face (docs/architecture.md, "The name"). VF Name is the variable Archivo with one
// change, the dotted i; it holds only the nine characters of the name, in one small file. Here, on dist/: the style
// sheet of every page declares that one face, with the weight and width lines of the Archivo faces, and nothing else
// under that family; the file is the one Vlad approved; its licence is Archivo's; and the three elements that show
// the name, and no other element, carry the class t-name around the unchanged text. How Chrome draws the name:
// tests/browser/name.test.mjs.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { findAll, hasClass } from '../../build/lib/html-reader.mjs';
import { DIST, readDist, readTree, requireDist } from '../lib/site.mjs';

requireDist();

const FOLDER = 'assets/fonts/vf-name';
const FILE = 'vf-name.woff2';
const SHA256 = 'abf89ed88a277c862c89b8b19e81c5571cd3bb1e7f3c990378688425a9b6b527';
/** The nine characters of the name: the space, A, D, F, I, L, N, O, V. */
const RANGE = 'U+0020, U+0041, U+0044, U+0046, U+0049, U+004C, U+004E, U+004F, U+0056';
const NAME_ELEMENTS = ['hero-name__title', 'home-footer__name', 'site-footer__home'];

const pages = ['', 'uk', 'stories', 'uk/stories'].flatMap((folder) => readdirSync(path.join(DIST, folder)).filter((name) => name.endsWith('.html')).map((name) => path.posix.join(folder, name)));
const bytes = (file) => readFileSync(path.join(DIST, file));

/** The @font-face rules of a style sheet, each as { property: value }. */
function faces(css) {
  return [...css.matchAll(/@font-face\s*\{([^}]*)\}/g)].map(([, body]) => Object.fromEntries(
    body.split(';').map((line) => line.trim()).filter(Boolean).map((line) => [line.slice(0, line.indexOf(':')).trim(), line.slice(line.indexOf(':') + 1).trim()]),
  ));
}

test('the style sheet of every page declares VF Name exactly once: weights 700 to 900, at width 125 %, for the nine characters of the name only', () => {
  assert.ok(pages.length > 50, `${pages.length} pages`);
  const sheets = new Set();
  for (const page of pages) {
    const links = [...readDist(page).matchAll(/<link rel="stylesheet" href="([^"]+)">/g)].map(([, href]) => href);
    assert.equal(links.length, 1, `${page} has one style sheet`);
    sheets.add(links[0]);
  }
  for (const sheet of sheets) {
    const all = faces(readDist(sheet.slice(1)));
    const expected = {
      'font-family': "'VF Name'",
      'font-style': 'normal',
      'font-weight': '700 900',
      'font-stretch': '125%',
      'font-display': 'swap',
      src: `url('/${FOLDER}/${FILE}') format('woff2')`,
      'unicode-range': RANGE,
    };
    assert.deepEqual(all.filter((face) => face['font-family'].includes('VF Name')), [expected], sheet);
    const display = all.filter((face) => face['font-family'] === "'Archivo'" && face['font-stretch'] === expected['font-stretch']);
    assert.deepEqual(display.map((face) => face['font-weight']), [expected['font-weight'], expected['font-weight']], `${sheet}: VF Name covers the weights of the two display faces of Archivo`);
  }
});

test('the file of VF Name is the one Vlad approved, and the licence next to it is Archivo\'s, byte for byte', () => {
  assert.deepEqual(readdirSync(path.join(DIST, FOLDER)).sort(), ['OFL.txt', FILE]);
  assert.equal(createHash('sha256').update(bytes(`${FOLDER}/${FILE}`)).digest('hex'), SHA256, FILE);
  assert.ok(bytes(`${FOLDER}/OFL.txt`).equals(bytes('assets/fonts/archivo/OFL.txt')), 'VF Name is a changed copy of Archivo: the same licence');
  assert.match(readDist(`${FOLDER}/OFL.txt`), /SIL OPEN FONT LICENSE Version 1\.1/);
});

/** The children of the element as the page writes them: a text as it is, an element as <tag>. */
const written = (element) => element.children.map((child) => (child.type === 'text' ? child.text : `<${child.tag}>`));

test('the three elements that show the name carry t-name around the unchanged text "VLAD FILON"; no other element does', () => {
  const count = { 'hero-name__title': 0, 'home-footer__name': 0, 'site-footer__home': 0 };
  for (const page of pages) {
    const tree = readTree(page);
    const named = findAll(tree, (element) => NAME_ELEMENTS.some((name) => hasClass(element, name)));
    for (const element of named) {
      const kind = NAME_ELEMENTS.find((name) => hasClass(element, name));
      count[kind] += 1;
      assert.equal(element.attrs.class, `${kind} t-display t-name`, `${page}: the name's face comes on top of the display face`);
      const text = kind === 'hero-name__title' ? ['VLAD', '<br>', 'FILON'] : ['VLAD FILON'];
      assert.deepEqual(written(element), text, `${page} .${kind}: real text in capital letters, as before`);
    }
    assert.deepEqual(findAll(tree, (element) => hasClass(element, 't-name')), named, `${page}: t-name is on the name and nowhere else`);
    const home = page === 'index.html' || page === 'uk/index.html';
    const kinds = named.map((element) => NAME_ELEMENTS.find((name) => hasClass(element, name)));
    if (home) assert.deepEqual(kinds, ['hero-name__title', 'home-footer__name'], `${page}: the first screen and the footer`);
    const footers = findAll(tree, (element) => element.tag === 'footer' && hasClass(element, 'site-footer')).length;
    if (!home) assert.deepEqual(kinds, Array(footers).fill('site-footer__home'), `${page}: one name in each site footer`);
  }
  assert.deepEqual([count['hero-name__title'], count['home-footer__name']], [2, 2], 'both home pages');
  assert.ok(count['site-footer__home'] >= 30, `${count['site-footer__home']} site footers show the name`);
});
