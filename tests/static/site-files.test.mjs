// Files every page shares: the link preview image, the icon in the site root and robots.txt; and that nothing of the
// legacy runtime is deployed any more.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { APPS } from '../../build/lib/hosting.mjs';
import { filesUnder } from '../lib/references.mjs';
import { DIST, readDist, requireDist } from '../lib/site.mjs';
import { site } from '../../src/data/site.mjs';

requireDist();

const bytes = (file) => readFileSync(path.join(DIST, file));

// The link preview picture and the page icon are published under a name with a hash of their content
// (build/build.mjs), so a new picture gets a new address: messengers keep a preview picture by its address (Vlad,
// 7 Dec 2026), browsers an icon (17 Dec 2026). The first address keeps serving the same file.
const hashed = (first) => path.posix.join(path.posix.dirname(first), `${path.posix.basename(first, '.png')}.${createHash('sha256').update(bytes(first)).digest('hex').slice(0, 10)}.png`);
const shareImage = hashed(site.ogImage);
const icon = hashed(site.icon);
const pageFiles = () => ['', 'uk', 'stories', 'uk/stories'].flatMap((folder) => readdirSync(path.join(DIST, folder)).filter((name) => name.endsWith('.html')).map((name) => path.posix.join(folder, name)));

test('the link preview image is a 1200 × 630 PNG under its fingerprinted name, and every page names that one', () => {
  const png = bytes(shareImage);
  assert.deepEqual([png.subarray(1, 4).toString('latin1'), png.subarray(12, 16).toString('latin1')], ['PNG', 'IHDR']);
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
  assert.ok(png.equals(bytes(site.ogImage)), 'the first address serves the same picture');
  const pages = pageFiles();
  assert.ok(pages.length > 40);
  for (const file of pages) {
    const html = readDist(file);
    assert.ok(!html.includes('og-cover.png') && !html.includes(site.ogImage), `${file} points to an old address of the preview picture`);
    for (const [, image] of html.matchAll(/<meta (?:property="og:image"|name="twitter:image") content="([^"]*)">/g)) assert.equal(image, site.origin + shareImage, file);
  }
});

test('the page icon is a 256 × 256 PNG under its fingerprinted name, every page names that one, and its first address serves the same file', () => {
  const png = bytes(icon);
  assert.deepEqual([png.subarray(1, 4).toString('latin1'), png.readUInt32BE(16), png.readUInt32BE(20)], ['PNG', 256, 256]);
  assert.ok(png.equals(bytes(site.icon)), 'the first address serves the same picture');
  for (const file of pageFiles()) {
    const links = [...readDist(file).matchAll(/<link rel="icon"[^>]*>/g)].map((match) => match[0]);
    assert.deepEqual(links, [`<link rel="icon" type="image/png" href="${icon}">`], file);
  }
});

test('favicon.ico in the site root holds 16, 32 and 48 px images, so a page without an icon link gets no 404', () => {
  const ico = bytes('favicon.ico');
  assert.deepEqual([ico.readUInt16LE(0), ico.readUInt16LE(2)], [0, 1], 'an icon file');
  const sizes = Array.from({ length: ico.readUInt16LE(4) }, (unused, index) => ico[6 + 16 * index] || 256);
  assert.deepEqual(sizes.sort((a, b) => a - b), [16, 32, 48]);
});

// Search engines and AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended and the others) may read the site.
test('robots.txt has one group, for every crawler; it keeps nothing out and blocks no search engine or AI crawler', () => {
  const lines = readDist('robots.txt').split('\n').map((line) => line.trim()).filter((line) => line && !line.startsWith('#'));
  assert.deepEqual(lines.filter((line) => /^user-agent:/i.test(line)), ['User-agent: *']);
  assert.deepEqual(lines.filter((line) => /^allow:/i.test(line)), ['Allow: /']);
  assert.deepEqual(lines.filter((line) => /^disallow:/i.test(line)), []);
});

// The legacy site (React, the Claude Design runtime, its drafts) left with the clean-up of rebuild step 4.
test('nothing of the legacy runtime is deployed: no React, no support.js, no .dc.html draft, no legacy script', () => {
  const left = filesUnder(DIST).filter((file) => /(^|\/)(react[\w.-]*\.js|support\.js|vf-(nav|shared|analytics)\.js|image-slot\.js)$|\.dc\.html$/.test(file) && !APPS.some((app) => file.startsWith(`${app}/`)));
  assert.deepEqual(left, []);
});
