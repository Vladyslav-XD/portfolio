// The arithmetic of the home page that needs no browser: the grid of the laptop hero (src/scripts/hero/layout.js),
// the distance from Dublin (src/scripts/about/kilometres.js) and the email of the Let's Talk dialog
// (src/scripts/talk/compose.js).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { COLS, ROWS, clamp, coveredMost, moved, resized, sameLayout, savedLayout, sharedCells, swapped } from '../../src/scripts/hero/layout.js';
import { DUBLIN, distanceFrom, kmBetween } from '../../src/scripts/about/kilometres.js';
import { compose, isEmail } from '../../src/scripts/talk/compose.js';
import { email } from '../../src/data/enquiry.mjs';

const block = (col, row, w, h) => ({ col, row, w, h });
const DEFAULTS = { name: block(0, 0, 6, 4), portrait: block(6, 0, 6, 8), red: block(0, 4, 3, 4), blue: block(3, 4, 3, 4) };

test('the hero grid is 12 columns by 8 rows; clamp() keeps a value in its range', () => {
  assert.deepEqual([COLS, ROWS], [12, 8]);
  assert.deepEqual([clamp(-1, 0, 5), clamp(3, 0, 5), clamp(9, 0, 5)], [0, 3, 5]);
});

test('sharedCells() counts the cells two blocks cover together', () => {
  assert.equal(sharedCells(block(0, 0, 4, 4), block(2, 2, 4, 4)), 4);
  assert.equal(sharedCells(block(0, 0, 3, 3), block(3, 0, 3, 3)), 0, 'side by side');
});

test('savedLayout() lays a saved arrangement over the defaults and refuses a broken one', () => {
  const saved = { name: block(0, 4, 6, 4), red: block(0, 0, 3, 4), blue: block(3, 0, 3, 4) };
  assert.deepEqual(savedLayout(saved, DEFAULTS), { ...DEFAULTS, ...saved }, 'a block the saved one does not know keeps its default place');
  assert.equal(savedLayout({ name: block(8, 0, 6, 4) }, DEFAULTS), null, 'a block outside the grid');
  assert.equal(savedLayout({ red: block(0, 0, 3, 4) }, DEFAULTS), null, 'two blocks on the same cell');
  assert.equal(savedLayout({ red: { col: 'x', row: 0, w: 3, h: 4 } }, DEFAULTS), null, 'not numbers');
});

test('sameLayout() compares place and size of every block', () => {
  assert.ok(sameLayout(DEFAULTS, structuredClone(DEFAULTS)));
  assert.ok(!sameLayout(DEFAULTS, { ...DEFAULTS, red: block(0, 4, 3, 3) }));
});

test('moved() and resized() keep a block inside the grid and within its limits', () => {
  assert.deepEqual(moved(block(0, 4, 3, 4), 2, -1), block(2, 3, 3, 4));
  assert.deepEqual(moved(block(0, 4, 3, 4), 20, 20), block(9, 4, 3, 4), 'stops at the right and bottom edges');
  assert.deepEqual(moved(block(0, 4, 3, 4), -5, -9), block(0, 0, 3, 4), 'stops at the left and top edges');
  const limits = { minW: 2, maxW: 6, minH: 2, maxH: 8 };
  assert.deepEqual(resized(block(0, 0, 3, 4), 2, 1, limits), block(0, 0, 5, 5));
  assert.deepEqual(resized(block(0, 0, 3, 4), 9, 9, limits), block(0, 0, 6, 8), 'no larger than its limits');
  assert.deepEqual(resized(block(0, 0, 3, 4), -9, -9, limits), block(0, 0, 2, 2), 'no smaller than its limits');
  assert.deepEqual(resized(block(9, 6, 3, 2), 3, 3, limits), block(9, 6, 3, 2), 'no further than the grid');
});

test('coveredMost() names the block a dropped one covers most; swapped() changes their places', () => {
  assert.equal(coveredMost(DEFAULTS, 'red', block(2, 4, 3, 4)), 'blue');
  assert.equal(coveredMost(DEFAULTS, 'red', block(0, 4, 3, 4)), null, 'back on its own place it covers no other block');
  const next = swapped(DEFAULTS, 'red', 'blue', DEFAULTS.red);
  assert.deepEqual([next.red, next.blue], [block(3, 4, 3, 4), block(0, 4, 3, 4)]);
  assert.deepEqual([next.name, next.portrait], [DEFAULTS.name, DEFAULTS.portrait], 'the others stay');
});

test('kmBetween() and distanceFrom(): rounded to 5 km, "near" within 8 km of Dublin, null without a place', () => {
  const KYIV = [50.4501, 30.5234];
  assert.ok(Math.abs(kmBetween(DUBLIN, KYIV) - 2515) < 15, `Dublin to Kyiv is about 2,515 km (got ${Math.round(kmBetween(DUBLIN, KYIV))})`);
  assert.equal(distanceFrom(KYIV) % 5, 0);
  assert.ok(Math.abs(distanceFrom(KYIV) - 2515) <= 15);
  assert.equal(distanceFrom(DUBLIN), 'near');
  assert.equal(distanceFrom([53.33, -6.23]), 'near', 'Ballsbridge, 3 km away');
  assert.equal(distanceFrom([53.29, -6.13]), 10, 'Dún Laoghaire, 11 km away');
  assert.equal(distanceFrom([53.27, -9.05]), 185, 'Galway');
  for (const place of [null, undefined, [NaN, 3], [1, undefined]]) assert.equal(distanceFrom(place), null);
});

test('isEmail(): a name, an @ and a domain with a dot', () => {
  for (const good of ['a@b.co', 'first.last+tag@example.com']) assert.ok(isEmail(good), good);
  for (const bad of ['', 'plain', 'a@b', '@b.co', 'a b@c.de', 'a@b .co']) assert.ok(!isEmail(bad), bad);
});

test('compose() writes the letter of the Let\'s Talk dialog: subject, body, mailto: address and the text to copy', () => {
  const letter = compose({ name: 'Olena & Co', email: 'olena@example.com', company: '', budget: '€2–5k', idea: 'A shop.\nTwo languages?' });
  const subject = 'New project enquiry: Olena & Co';
  const body = 'Name: Olena & Co\nEmail: olena@example.com\nCompany: \nBudget: €2–5k\n\nProject idea:\nA shop.\nTwo languages?\n\nSent from vladfilon.com';
  assert.equal(letter.mailto, `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  assert.equal(letter.text, `To: ${email}\nSubject: ${subject}\n\n${body}`);
  assert.ok(!letter.text.includes('—'), 'no long dash in the letter');
  assert.match(compose({ name: '', email: 'a@b.co', company: '', budget: '', idea: 'x' }).text, /^To: .+\nSubject: New project enquiry: Website\n/, 'without a name the subject says Website');
});
