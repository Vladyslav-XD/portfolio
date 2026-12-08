// The four app pages (privacy and support of Pace Tape and Mocktail Finder), rebuilt in step 4. The App Store links
// to them, so each keeps answering at its legacy address, and no word of their texts changes: the words of <main>
// are the legacy page's, in English and in Ukrainian (tests/static/fixtures/app-texts.json, taken from the legacy
// pages). Their header leads to Work and Paintings only.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { find, findAll } from '../../build/lib/html-reader.mjs';
import { builtPages, DIST, readTree, requireDist } from '../lib/site.mjs';
import { email } from '../../src/data/enquiry.mjs';

requireDist();

const fixture = JSON.parse(readFileSync(new URL('./fixtures/app-texts.json', import.meta.url), 'utf8')).pages;
const IDS = ['pace-tape-privacy', 'pace-tape-support', 'mocktail-finder-privacy', 'mocktail-finder-support'];

/** The words of an element, with a space at every element's edge, as the fixture was taken. */
function wordsOf(node) {
  const parts = [];
  const walk = (current) => {
    for (const child of current.children) {
      if (child.type === 'text') parts.push(child.text);
      else if (child.tag !== 'script' && child.tag !== 'style') { parts.push(' '); walk(child); parts.push(' '); }
    }
  };
  walk(node);
  return parts.join('').replace(/\s+/g, ' ').trim().split(email).join('{email}');
}

test('the app pages are exactly the four of the legacy site', () => {
  assert.deepEqual(builtPages.filter((built) => built.page.kind === 'app' && built.lang === 'en').map((built) => built.id).sort(), [...IDS].sort());
});

for (const id of IDS) {
  test(`/${id}.html answers at its legacy address, in English, and its Ukrainian twin at /uk/${id}.html`, () => {
    const urls = builtPages.filter((built) => built.id === id).map((built) => built.url);
    assert.deepEqual(urls.sort(), [`/${id}.html`, `/uk/${id}.html`]);
    for (const file of [`${id}.html`, `uk/${id}.html`]) assert.ok(existsSync(path.join(DIST, file)), file);
  });

  for (const built of builtPages.filter((entry) => entry.id === id)) {
    test(`${built.url}: the words of the page are the legacy page's, word for word`, () => {
      const main = find(readTree(built.file), (node) => node.tag === 'main');
      assert.equal(wordsOf(main), fixture[id][built.lang]);
    });

    test(`${built.url}: the header leads to Work and Paintings only`, () => {
      const nav = find(readTree(built.file), (node) => node.tag === 'nav' && (node.attrs.class || '').split(' ').includes('site-nav'));
      const links = findAll(nav, (node) => node.tag === 'a' && (node.attrs.class || '').split(' ').includes('site-nav__link'));
      const home = built.lang === 'uk' ? '/uk/' : '/';
      assert.deepEqual(links.map((link) => link.attrs.href), [`${home}#works`, `${home}art.html`]);
    });
  }
}
