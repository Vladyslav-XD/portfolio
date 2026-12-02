import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { imageSize } from '../../build/lib/images.mjs';
import { ROOT } from '../lib/site.mjs';

const file = (relative) => readFileSync(path.join(ROOT, 'public', relative));

test('imageSize() reads a PNG', () => {
  assert.deepEqual(imageSize(file('assets/meta/og-image.png')), { width: 1200, height: 630 });
  assert.deepEqual(imageSize(file('assets/meta/favicon.png')), { width: 256, height: 256 });
});

test('imageSize() reads a WebP', () => {
  assert.deepEqual(imageSize(file('assets/images/art/art-scream.webp')), { width: 1174, height: 1600 });
  assert.deepEqual(imageSize(file('assets/images/art/art-river.webp')), { width: 1600, height: 1553 });
});

test('imageSize() reads a JPEG: it skips the segments before the frame header', () => {
  const segment = (marker, body) => { const head = Buffer.from([0xff, marker, 0, 0]); head.writeUInt16BE(body.length + 2, 2); return Buffer.concat([head, body]); };
  const frame = Buffer.alloc(15); frame[0] = 8; frame.writeUInt16BE(1600, 1); frame.writeUInt16BE(1174, 3);
  const jpeg = Buffer.concat([Buffer.from([0xff, 0xd8]), segment(0xe0, Buffer.alloc(14)), segment(0xdb, Buffer.alloc(65)), segment(0xc2, frame)]);
  assert.deepEqual(imageSize(jpeg), { width: 1174, height: 1600 });
  assert.throws(() => imageSize(Buffer.concat([Buffer.from([0xff, 0xd8]), segment(0xe0, Buffer.alloc(14))])), /no size in JPEG/);
});

test('imageSize() reads the three kinds of WebP header', () => {
  const riff = (chunk, body) => Buffer.concat([Buffer.from('RIFF\0\0\0\0WEBP' + chunk, 'latin1'), Buffer.alloc(4), body]);
  const lossy = Buffer.alloc(12); lossy.writeUInt16LE(640, 6); lossy.writeUInt16LE(480, 8);
  assert.deepEqual(imageSize(riff('VP8 ', lossy)), { width: 640, height: 480 });
  const lossless = Buffer.alloc(12); lossless[0] = 0x2f; lossless.writeUInt32LE((640 - 1) | ((480 - 1) << 14), 1);
  assert.deepEqual(imageSize(riff('VP8L', lossless)), { width: 640, height: 480 });
  const extended = Buffer.alloc(12); extended.writeUIntLE(640 - 1, 4, 3); extended.writeUIntLE(480 - 1, 7, 3);
  assert.deepEqual(imageSize(riff('VP8X', extended)), { width: 640, height: 480 });
});

test('imageSize() refuses a file that is not an image', () => {
  assert.throws(() => imageSize(Buffer.from('<svg></svg>')), /not a WebP, PNG or JPEG/);
});
