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

test('imageSize() reads a JPEG, and its size is the size of the WebP made from it', () => {
  assert.deepEqual(imageSize(readFileSync(path.join(ROOT, 'originals/paintings/art-scream.jpg'))), imageSize(file('assets/images/art/art-scream.webp')));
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
