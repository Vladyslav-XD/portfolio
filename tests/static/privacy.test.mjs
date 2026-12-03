// The Privacy panel says the same on every page: the shared panel of the rebuilt pages and the case pages
// (src/data/privacy.mjs) and the legacy home page's own panel (index.html, #vf-privacy), in both languages.
// The two tests of the legacy home page go with it (rebuild step 2), when the home page renders the shared panel too.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { find, findAll } from '../../build/lib/html-reader.mjs';
import { legacy, readTree, requireDist } from '../lib/site.mjs';
import { privacy } from '../../src/data/privacy.mjs';

requireDist();

const pair = (text) => [text.en, text.uk];
/** The panel's copy in reading order, as [English, Ukrainian] pairs. */
function shared() {
  const rows = privacy.rows.flatMap((row) => [pair(row.label), pair(row.text), ...(row.id === 'analytics' ? [pair(privacy.choice.label), pair(privacy.choice.denied), pair(privacy.choice.granted)] : [])]);
  return [pair(privacy.title), [privacy.heading.en.join('<br>'), privacy.heading.uk.join('<br>')], pair(privacy.intro), ...rows, pair(privacy.updated)];
}

test('the legacy home page\'s Privacy panel and src/data/privacy.mjs say the same', { skip: !legacy.pages.some((page) => page.file === 'index.html') }, () => {
  const panel = find(readTree('index.html'), (node) => node.attrs?.id === 'vf-privacy');
  assert.ok(panel, 'index.html has #vf-privacy');
  const home = findAll(panel, (node) => 'data-en' in (node.attrs || {})).map((node) => [node.attrs['data-en'], node.attrs['data-ua']]);
  assert.deepEqual(home, shared());
  const close = find(panel, (node) => node.attrs?.id === 'vf-privacy-close');
  assert.deepEqual([close.attrs['data-en-aria'], close.attrs['data-ua-aria']], pair(privacy.close));
});

test('the footer control is called Privacy, as the home page\'s link', { skip: !legacy.pages.some((page) => page.file === 'index.html') }, () => {
  const link = find(readTree('index.html'), (node) => node.attrs?.id === 'vf-privacy-open');
  assert.deepEqual([link.attrs['data-en'], link.attrs['data-ua']], pair(privacy.open));
});

// What the analytics row promises about advertising. It names no single cookie of Microsoft's: after "Allow" Microsoft
// may set its own (CLID, MUID and others, on its own domains), which the sentences tested below cover (Vlad, 3 Dec 2026;
// tests/live/services.test.mjs).
test('the analytics row: no ads, no ad networks, no data selling; no MUID', () => {
  const { text } = privacy.rows.find((row) => row.id === 'analytics');
  assert.ok(text.en.includes(' No ads on this site, no ad networks, no data selling. '), 'English');
  assert.ok(text.uk.includes(' Жодної реклами на сайті, рекламних мереж і продажу даних. '), 'Ukrainian');
  assert.deepEqual(pair(text).filter((words) => words.includes('MUID')), []);
});

// After "Allow", Clarity's tag request can set Microsoft's own cookie CLID on www.clarity.ms (seen by the monthly check
// on GitHub's runner in the USA), which the site cannot delete. The analytics row says so, in Vlad's words, right
// after the sentence about masking; the first test above keeps the legacy home page's panel the same.
const OUTSIDE = {
  en: 'Clarity masks any text you type. If you choose “Allow”, Microsoft may also set its own cookies outside this site. This site can’t delete them, but you can delete them in your browser settings. Your browser keeps your choice for 6 months.',
  uk: 'Clarity маскує будь-який текст, який ти вводиш. Якщо ти обереш «Дозволити», Microsoft може поставити ще й власні кукі поза цим сайтом. Сайт не може їх видалити, але ти можеш видалити в налаштуваннях свого браузера. Браузер пам’ятає твій вибір 6 місяців.',
};

test('the analytics row: after "Allow", Microsoft may set its own cookies outside this site, which the visitor can delete', () => {
  const { text } = privacy.rows.find((row) => row.id === 'analytics');
  assert.ok(text.en.includes(OUTSIDE.en), 'English');
  assert.ok(text.uk.includes(OUTSIDE.uk), 'Ukrainian');
});

// The site's copy uses the typographic apostrophe (’), so the panel does too (Vlad, 3 Dec 2026: "can’t").
test('the Privacy texts use ’, never a straight apostrophe', () => {
  const texts = [];
  const walk = (value) => (typeof value === 'string' ? texts.push(value) : Object.values(value || {}).forEach(walk));
  walk(privacy);
  assert.deepEqual(texts.filter((words) => words.includes("'")), []);
});
