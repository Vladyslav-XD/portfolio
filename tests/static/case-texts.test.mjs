// Case pages rebuilt in step 4 keep the legacy page's texts: every text of the legacy page's sections is on the
// rebuilt page in its language, word for word, and every image description of the legacy page is on the English
// page (tests/static/fixtures/case-texts/<id>.json, taken from the legacy pages). The rebuilt page may hold more:
// the other option of a demo, a description the legacy page lacked. The new descriptions, hidden names, titles and
// rewritten texts Vlad approved (the fixture's `approved`) are on the page in each language exactly as approved (a
// slider's name and unit are in its data-name and data-per until its script names it; a frame's name is its title; a
// title is the page's <title>; a rewritten text is among the page's words).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { elements, textOf } from '../../build/lib/html-reader.mjs';
import { builtPages, readTree, requireDist } from '../lib/site.mjs';

requireDist();

const FIXTURES = new URL('./fixtures/case-texts/', import.meta.url);
const norm = (text) => text.replace(/ /g, ' ').replace(/\s+/g, ' ').trim();

/** All words of a page's body, with a space at every element's edge, and its image descriptions. */
function copyOf(root) {
  const parts = [];
  const walk = (node) => {
    for (const child of node.children) {
      if (child.type === 'text') parts.push(child.text);
      else if (child.tag !== 'script' && child.tag !== 'style') { parts.push(' '); walk(child); parts.push(' '); }
    }
  };
  walk(root);
  const alts = elements(root).filter((node) => node.tag === 'img').map((node) => norm(node.attrs.alt || ''));
  const title = elements(root).find((node) => node.tag === 'title');
  const names = [title ? norm(textOf(title)) : '', ...elements(root).flatMap((node) => ['alt', 'aria-label', 'title', 'data-name', 'data-per'].map((name) => norm(node.attrs[name] || '')))].filter(Boolean);
  return { text: ` ${norm(parts.join(''))} `, alts, names };
}

for (const file of readdirSync(FIXTURES).filter((name) => name.endsWith('.json'))) {
  const id = file.replace(/\.json$/, '');
  const fixture = JSON.parse(readFileSync(new URL(file, FIXTURES), 'utf8'));
  for (const built of builtPages.filter((entry) => entry.id === id)) {
    const page = copyOf(readTree(built.file));
    test(`${built.url}: every text of the legacy page is there, word for word`, () => {
      const missing = fixture.texts.map((entry) => entry.both ?? entry[built.lang]).filter((text) => !page.text.includes(text));
      assert.deepEqual(missing, []);
    });
    if (built.lang === 'en') {
      test(`${built.url}: every image description of the legacy page is there`, () => {
        assert.deepEqual(fixture.alts.filter((alt) => !page.alts.includes(alt)), []);
      });
    }
    if (fixture.approved) {
      test(`${built.url}: every new description, hidden name, title and text Vlad approved is there, as approved`, () => {
        assert.deepEqual(fixture.approved.map((entry) => entry[built.lang]).filter((text) => !page.names.includes(text) && !page.text.includes(` ${text} `)), []);
      });
    }
  }
}
