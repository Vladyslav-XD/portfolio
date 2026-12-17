// The brand colours in the pictures equal the tokens. The page icon, /favicon.ico and the link preview card have the
// brand red, blue and yellow baked into their pixels, where a token of src/styles/tokens.css cannot reach. When a
// brand token changes, these pictures are redrawn in the same change; this test fails until then (the rule:
// tests/lib/brand-pictures.mjs). The earlier address of the preview card, og-cover.png, is a byte copy of the card.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { deflateSync } from 'node:zlib';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { BRAND, brandColours, brandProblems, icoFrames } from '../lib/brand-pictures.mjs';
import { ROOT } from '../lib/site.mjs';

const META = path.join(ROOT, 'public/assets/meta');
const COLOURS = brandColours(readFileSync(path.join(ROOT, 'src/styles/tokens.css'), 'utf8'));
const pngs = readdirSync(META).filter((name) => name.endsWith('.png')).sort();
// Every frame of the .ico; a frame that is not a PNG stops the file here, with a message that says so.
const frames = icoFrames(readFileSync(path.join(ROOT, 'public/favicon.ico')));
/** Each picture as [name, its PNG bytes]. */
const pictures = [
  ...pngs.map((name) => [`public/assets/meta/${name}`, readFileSync(path.join(META, name))]),
  ...frames.map((frame) => [`public/favicon.ico, ${frame.size} px`, frame.png]),
];

test('the brand colours are the light theme\'s --red, --blue and --yellow of tokens.css; the pictures include the icon, the card, its earlier address and three .ico frames', () => {
  assert.deepEqual(Object.keys(COLOURS), BRAND);
  for (const name of ['favicon.png', 'og-cover.png', 'og-image.png']) assert.ok(pngs.includes(name), `${name} is in public/assets/meta/`);
  assert.deepEqual(frames.map((frame) => frame.size).sort((a, b) => a - b), [16, 32, 48]);
});

for (const [name, png] of pictures) {
  test(`${name}: each brand colour of tokens.css fills at least 1 % of it, and no colour near a token is more common than the token`, () => {
    assert.deepEqual(brandProblems(png, COLOURS), []);
  });
}

test('og-cover.png, the earlier address of the link preview card, equals og-image.png byte for byte', () => {
  assert.ok(readFileSync(path.join(META, 'og-cover.png')).equals(readFileSync(path.join(META, 'og-image.png'))));
});

// The rule itself, on pictures made here: bands of plain colour, one row each, as an RGB or RGBA PNG.
function bands(colours, { alpha = false, depth = 8, interlaced = 0 } = {}) {
  const width = 10;
  const rows = colours.map((rgb) => Buffer.concat([Buffer.from([0]), ...Array.from({ length: width }, () => Buffer.from(alpha ? [...rgb, 255] : rgb))]));
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(colours.length, 4);
  header.set([depth, alpha ? 6 : 2, 0, 0, interlaced], 8);
  const chunk = (type, data) => Buffer.concat([Buffer.from([0, 0, data.length >> 8, data.length & 0xff]), Buffer.from(type, 'latin1'), data, Buffer.alloc(4)]);
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', header), chunk('IDAT', deflateSync(Buffer.concat(rows))), chunk('IEND', Buffer.alloc(0))]);
}
const RED = [0xd6, 0x23, 0x1a];
const OLD_RED = [0xe1, 0x25, 0x1b];
const PAPER = [0xf4, 0xf1, 0xe8];
const only = { '--red': RED };

test('the rule: a picture in the token colour passes; one drawn with the old red, or with too little of the token, is named', () => {
  assert.deepEqual(brandProblems(bands([RED, RED, PAPER, PAPER]), only), []);
  assert.deepEqual(brandProblems(bands([RED, RED, PAPER], { alpha: true }), only), [], 'an RGBA picture');
  assert.deepEqual(brandProblems(bands([RED, RED, [0xd8, 0x25, 0x1c], PAPER]), only), [], 'a near colour on fewer pixels (an edge) is fine');
  assert.deepEqual(brandProblems(bands([OLD_RED, OLD_RED, PAPER]), only), [
    '--red #D6231A fills 0.00 % of the picture; at least 1 % is needed.',
    '#E1251B, a colour near --red #D6231A, is more common than the token itself (66.67 % against 0.00 %): the picture was drawn with another value.',
  ]);
  assert.match(brandProblems(bands([RED, OLD_RED, OLD_RED, PAPER]), only).join(' '), /^#E1251B, a colour near --red #D6231A, is more common/);
  assert.match(brandProblems(bands([...Array.from({ length: 120 }, () => PAPER), RED]), only).join(' '), /^--red #D6231A fills 0\.83 % of the picture; at least 1 % is needed\.$/);
});

test('the rule: a PNG in another format is refused with a message that says what it is', () => {
  assert.throws(() => brandProblems(bands([RED], { interlaced: 1 }), only), /covers 8 bits per channel, RGB or RGBA, not interlaced\. This file has 8 bits per channel, RGB, interlaced\./);
  assert.throws(() => brandProblems(bands([RED], { depth: 16 }), only), /This file has 16 bits per channel, RGB\./);
  assert.throws(() => icoFrames(Buffer.concat([Buffer.from([0, 0, 1, 0, 1, 0, 16, 16, 0, 0, 1, 0, 32, 0, 40, 0, 0, 0, 22, 0, 0, 0]), Buffer.alloc(40)])), /The 16 px frame of the \.ico file is not a PNG/);
});
