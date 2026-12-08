// Copy rules: no long dash outside the allowed list, and no stray English on Ukrainian pages.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { elements } from '../../build/lib/html-reader.mjs';
import { builtPages, readDist, readTree, requireDist } from '../lib/site.mjs';

requireDist();

const allowed = JSON.parse(readFileSync(new URL('./allowed.json', import.meta.url), 'utf8'));
// Each project keeps its own list next to it, for its phone story and its case page, and so does each app page
// (tests/static/allowed/<id>.json: { dashes, latinOnUkrainianPages }). The case pages and the app pages keep the legacy
// pages' texts word for word, long dashes and English names included (rebuild step 4).
const storyLists = new URL('./allowed/', import.meta.url);
for (const file of readdirSync(storyLists).filter((name) => name.endsWith('.json'))) {
  const list = JSON.parse(readFileSync(new URL(file, storyLists), 'utf8'));
  for (const key of ['dashes', 'latinOnUkrainianPages']) allowed[key].allowed.push(...list[key]);
}
const TEXT_ATTRIBUTES = /^(alt|title|content|aria-label|data-title|data-medium|data-label-.+)$/;

/** Every piece of copy on a page: text nodes and the attributes that hold text. */
function copyOf(root) {
  const out = [];
  const visit = (node) => {
    for (const child of node.children) {
      if (child.type === 'text') { if (child.text.trim()) out.push(child.text.replace(/\s+/g, ' ').trim()); continue; }
      if (child.tag === 'script' || child.tag === 'style') continue;
      visit(child);
    }
  };
  visit(root);
  for (const node of elements(root)) {
    // Not copy: settings for the browser, search engines and the site's own scripts.
    if (node.tag === 'meta' && /^(viewport|robots|og:url|og:image|og:type|twitter:card|twitter:image|vf-.+)$/.test(node.attrs.property || node.attrs.name || '')) continue;
    for (const [attr, value] of Object.entries(node.attrs)) if (TEXT_ATTRIBUTES.test(attr) && value.trim()) out.push(value.trim());
  }
  return out;
}

for (const built of builtPages) {
  test(`${built.url}: no long dash outside the allowed list`, () => {
    for (const text of copyOf(readTree(built.file))) {
      const rest = allowed.dashes.allowed.reduce((left, phrase) => left.split(phrase).join(''), text);
      assert.ok(!rest.includes('—'), `"${text}" has a long dash that is not on the list in tests/static/allowed.json`);
    }
  });
}

for (const built of builtPages.filter((page) => page.lang === 'uk')) {
  test(`${built.url}: the title, the description and the Open Graph texts are Ukrainian`, () => {
    const root = readTree(built.file);
    const head = elements(root).filter((node) => node.tag === 'title' || (node.tag === 'meta' && /^(description|og:title|og:description)$/.test(node.attrs.name || node.attrs.property || '')));
    assert.ok(head.some((node) => node.tag === 'title'), 'a title');
    for (const node of head) {
      const text = node.tag === 'title' ? node.children.map((child) => child.text).join('') : node.attrs.content;
      const ukrainian = /[А-Яа-яІіЇїЄєҐґ]/.test(text);
      assert.ok(ukrainian || allowed.latinOnUkrainianPages.allowed.includes(text), `${node.tag === 'title' ? 'title' : node.attrs.name || node.attrs.property} is "${text}"`);
    }
  });

  test(`${built.url}: no English text left`, () => {
    for (const text of copyOf(readTree(built.file))) {
      const latinOnly = /[A-Za-z]{2,}/.test(text) && !/[А-Яа-яІіЇїЄєҐґ]/.test(text);
      if (latinOnly) assert.ok(allowed.latinOnUkrainianPages.allowed.includes(text), `"${text}" is in Latin letters on a Ukrainian page and is not on the list in tests/static/allowed.json`);
    }
  });
}

// Pharmacy slide 5 keeps the board's lines (E20: in Ukrainian the meaning begins the sentence, so the bold word runs
// on with no colon). A colon was added on 7 Dec 2026 by mistake and taken out the same day (Vlad).
test('Pharmacy slide 5 reads as on its board, in both languages', () => {
  const lines = (file) => [...readDist(file).matchAll(/<dd class="mep-word__text">(.*?)<\/dd>/g)].map((match) => match[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());
  assert.deepEqual(lines('uk/stories/my-eco-pharmacy.html'), ['Особиста причетність: кожен клієнт може сказати: це моя аптека.', 'Сталість на практиці.', 'Довіра і професіоналізм.']);
  assert.deepEqual(lines('stories/my-eco-pharmacy.html'), ['“My”: every client can say, this is my pharmacy.', '“Eco”: sustainability in practice.', '“Pharmacy”: trust and professionalism.']);
});
