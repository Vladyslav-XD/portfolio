// Copy rules: no long dash outside the allowed list, and no stray English on Ukrainian pages.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { elements } from '../../build/lib/html-reader.mjs';
import { builtPages, readTree, requireDist } from '../lib/site.mjs';

requireDist();

const allowed = JSON.parse(readFileSync(new URL('./allowed.json', import.meta.url), 'utf8'));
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
    if (node.tag === 'meta' && /^(viewport|robots|og:url|og:image|og:type|twitter:card)$/.test(node.attrs.property || node.attrs.name || '')) continue;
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
  test(`${built.url}: no English text left`, () => {
    for (const text of copyOf(readTree(built.file))) {
      const latinOnly = /[A-Za-z]{2,}/.test(text) && !/[А-Яа-яІіЇїЄєҐґ]/.test(text);
      if (latinOnly) assert.ok(allowed.latinOnUkrainianPages.allowed.includes(text), `"${text}" is in Latin letters on a Ukrainian page and is not on the list in tests/static/allowed.json`);
    }
  });
}
