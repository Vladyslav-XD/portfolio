// The pictures that carry the brand colours as pixels: every PNG in public/assets/meta/ (the page icon, the link
// preview card and its earlier address) and every frame of public/favicon.ico. A token in src/styles/tokens.css cannot
// reach a pixel, so tests/static/brand-pictures.test.mjs holds each picture to the tokens with the rule below. On
// 23 Nov 2026 the red changed from #E1251B to #D6231A, and three of these files kept the old red until 17 Dec 2026.

import { readPng } from './png.mjs';

/** The brand colours that every one of these pictures shows. */
export const BRAND = ['--red', '--blue', '--yellow'];
/** The share of a picture that the exact token colour must fill, at least. */
export const LEAST_SHARE = 0.01;
/** How far a colour may be from a token, per channel, and still be "the same colour, drawn from another value". */
export const NEAR = 24;

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const hex = (rgb) => `#${rgb.map((value) => value.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
const percent = (count, total) => `${(100 * count / total).toFixed(2)} %`;

/** The light theme's value of each brand token, from the text of tokens.css: { '--red': [214, 35, 26], … }. */
export function brandColours(css) {
  const light = css.slice(css.indexOf(':root {'), css.indexOf('}', css.indexOf(':root {')));
  return Object.fromEntries(BRAND.map((token) => {
    const value = light.match(new RegExp(`${token}:\\s*#([0-9a-fA-F]{6});`));
    if (!value) throw new Error(`tokens.css: ${token} is not a six-digit hex colour in the light theme.`);
    return [token, [0, 2, 4].map((at) => parseInt(value[1].slice(at, at + 2), 16))];
  }));
}

/** The frames of an .ico file as [{ size, png }]. A frame that is not a PNG (a bitmap) is refused. */
export function icoFrames(file) {
  if (file.readUInt16LE(0) !== 0 || file.readUInt16LE(2) !== 1) throw new Error('Not an .ico file.');
  return Array.from({ length: file.readUInt16LE(4) }, (unused, index) => {
    const entry = 6 + 16 * index;
    const size = file[entry] || 256;
    const start = file.readUInt32LE(entry + 12);
    const png = file.subarray(start, start + file.readUInt32LE(entry + 8));
    if (!png.subarray(0, 8).equals(PNG_SIGNATURE)) throw new Error(`The ${size} px frame of the .ico file is not a PNG: this reader covers PNG frames only.`);
    return { size, png };
  });
}

/** How many pixels of a picture have each colour: Map of 0xRRGGBB → count. A pixel that is not opaque has no colour here. */
function colourCounts({ data }) {
  const counts = new Map();
  for (let at = 0; at < data.length; at += 4) {
    if (data[at + 3] !== 255) continue;
    const colour = (data[at] << 16) | (data[at + 1] << 8) | data[at + 2];
    counts.set(colour, (counts.get(colour) || 0) + 1);
  }
  return counts;
}

/**
 * What is wrong in a picture (a PNG file as a Buffer) for the brand colours: [] or one sentence per finding.
 * For each token: its exact colour fills at least 1 % of the picture, and no other colour within 24 per channel
 * of it is more common than the token itself. A picture drawn with an earlier value of a token breaks both.
 */
export function brandProblems(png, colours) {
  const picture = readPng(png);
  const total = picture.width * picture.height;
  const counts = colourCounts(picture);
  return Object.entries(colours).flatMap(([token, rgb]) => {
    const own = counts.get((rgb[0] << 16) | (rgb[1] << 8) | rgb[2]) || 0;
    const problems = own >= LEAST_SHARE * total ? [] : [`${token} ${hex(rgb)} fills ${percent(own, total)} of the picture; at least ${100 * LEAST_SHARE} % is needed.`];
    for (const [colour, count] of counts) {
      const other = [colour >> 16, (colour >> 8) & 0xff, colour & 0xff];
      const near = other.every((value, channel) => Math.abs(value - rgb[channel]) <= NEAR);
      if (near && count > own) problems.push(`${hex(other)}, a colour near ${token} ${hex(rgb)}, is more common than the token itself (${percent(count, total)} against ${percent(own, total)}): the picture was drawn with another value.`);
    }
    return problems;
  });
}
