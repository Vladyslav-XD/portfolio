// The texts of the Privacy panel (src/data/privacy.mjs), which every page shows: the rebuilt pages and, until they
// are rebuilt, the case pages. What the panel must say was decided with Vlad; these tests keep those sentences.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { privacy } from '../../src/data/privacy.mjs';

const pair = (text) => [text.en, text.uk];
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
// after the sentence about masking.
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

// The home page asks two services for a rough place (the distance line of More about me); the panel says so, in the
// words of the board. No row about fonts: the site serves its own. The date is the month of the last change.
test('the LOCATION row names both services and says the place is not stored; no FONTS row; last updated December 2026', () => {
  const row = privacy.rows.find((entry) => entry.id === 'location');
  assert.deepEqual(pair(row.label), ['LOCATION', 'МІСЦЕ']);
  assert.ok(row.text.en.includes('your browser asks ipwho.is (or get.geojs.io as a backup) for an approximate location based on your IP address. The site only uses it to work out the distance and does not store it.'));
  assert.ok(row.text.uk.includes('ipwho.is') && row.text.uk.includes('get.geojs.io'), 'Ukrainian names them too');
  assert.deepEqual(privacy.rows.filter((entry) => /font/i.test(entry.id) || /Google Fonts/.test(entry.text.en)), []);
  assert.deepEqual(pair(privacy.updated), ['Based in Dublin, Ireland · Last updated December 2026', 'Дублін, Ірландія · Оновлено: грудень 2026']);
});
