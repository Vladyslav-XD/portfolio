// Reads a PNG file into pixels: a screenshot, or a picture of the site. Covers 8 bits per channel, RGB or RGBA, not
// interlaced (what Chrome writes); any other PNG is refused with a message that says what it is. Node's own zlib,
// nothing else.

import { inflateSync } from 'node:zlib';

const SIGNATURE_LENGTH = 8;
const RGB = 2;
const RGBA = 6;
const KINDS = { 0: 'greyscale', 2: 'RGB', 3: 'a palette', 4: 'greyscale with alpha', 6: 'RGBA' };

/** The chunks of a PNG file as [{ type, data }]. */
function chunks(file) {
  const out = [];
  for (let at = SIGNATURE_LENGTH; at < file.length;) {
    const length = file.readUInt32BE(at);
    out.push({ type: file.toString('latin1', at + 4, at + 8), data: file.subarray(at + 8, at + 8 + length) });
    at += length + 12;
  }
  return out;
}

function paeth(left, up, upLeft) {
  const guess = left + up - upLeft;
  const fromLeft = Math.abs(guess - left);
  const fromUp = Math.abs(guess - up);
  const fromUpLeft = Math.abs(guess - upLeft);
  if (fromLeft <= fromUp && fromLeft <= fromUpLeft) return left;
  return fromUp <= fromUpLeft ? up : upLeft;
}

/** Undoes the filter of one row in place. `step` is the number of bytes in a pixel. */
function unfilter(filter, row, above, step) {
  for (let i = 0; i < row.length; i++) {
    const left = i >= step ? row[i - step] : 0;
    const upLeft = i >= step ? above[i - step] : 0;
    const predicted = [0, left, above[i], (left + above[i]) >> 1, paeth(left, above[i], upLeft)][filter];
    row[i] = (row[i] + predicted) & 0xff;
  }
}

/** Resolves a PNG file (a Buffer) to { width, height, data }, where data holds 4 bytes (RGBA) per pixel. */
export function readPng(file) {
  const parts = chunks(file);
  const header = parts.find((part) => part.type === 'IHDR')?.data;
  if (!header) throw new Error('Not a PNG file: it has no IHDR chunk.');
  const [depth, kind, interlaced] = [header[8], header[9], header[12]];
  if (depth !== 8 || ![RGB, RGBA].includes(kind) || interlaced !== 0) {
    throw new Error(`This PNG reader covers 8 bits per channel, RGB or RGBA, not interlaced. This file has ${depth} bits per channel, ${KINDS[kind] || `colour type ${kind}`}${interlaced ? ', interlaced' : ''}.`);
  }
  const width = header.readUInt32BE(0);
  const height = header.readUInt32BE(4);
  const step = header[9] === RGBA ? 4 : 3;
  const packed = inflateSync(Buffer.concat(parts.filter((part) => part.type === 'IDAT').map((part) => part.data)));
  const data = Buffer.alloc(width * height * 4, 255);
  const stride = width * step;
  let above = Buffer.alloc(stride);
  for (let y = 0; y < height; y++) {
    const start = y * (stride + 1);
    const row = Buffer.from(packed.subarray(start + 1, start + 1 + stride));
    unfilter(packed[start], row, above, step);
    for (let x = 0; x < width; x++) row.copy(data, (y * width + x) * 4, x * step, x * step + step);
    above = row;
  }
  return { width, height, data };
}
