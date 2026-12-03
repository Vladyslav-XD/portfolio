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

// What the analytics row promises about advertising, and what the monthly check against the real scripts keeps true
// (tests/live/services.test.mjs): with the site's settings Clarity sets no cookie of Microsoft's own (MUID), so the
// text does not mention one.
test('the analytics row: no ads, no ad networks, no data selling; no MUID', () => {
  const { text } = privacy.rows.find((row) => row.id === 'analytics');
  assert.ok(text.en.includes(' No ads on this site, no ad networks, no data selling. '), 'English');
  assert.ok(text.uk.includes(' Жодної реклами на сайті, рекламних мереж і продажу даних. '), 'Ukrainian');
  assert.deepEqual(pair(text).filter((words) => words.includes('MUID')), []);
});
