// Files every page shares: the link preview image, the icon in the site root, robots.txt, and (while legacy pages
// remain) React from the site itself. These checks lived in tests/legacy/check-home.mjs until the home page was rebuilt.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { DIST, legacy, readDist, requireDist } from '../lib/site.mjs';
import { site } from '../../src/data/site.mjs';

requireDist();

const bytes = (file) => readFileSync(path.join(DIST, file));

// The link preview picture is published under a name with a hash of its content (build/build.mjs), so a new picture
// gets a new address: messengers keep pictures by address (Vlad, 7 Dec 2026). Its first address keeps serving it.
const shareImage = path.posix.join(path.posix.dirname(site.ogImage), `og-image.${createHash('sha256').update(bytes(site.ogImage)).digest('hex').slice(0, 10)}.png`);

test('the link preview image is a 1200 × 630 PNG under its fingerprinted name, and every page names that one', () => {
  const png = bytes(shareImage);
  assert.deepEqual([png.subarray(1, 4).toString('latin1'), png.subarray(12, 16).toString('latin1')], ['PNG', 'IHDR']);
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
  assert.ok(png.equals(bytes(site.ogImage)), 'the first address serves the same picture');
  const pages = ['', 'uk', 'stories', 'uk/stories'].flatMap((folder) => readdirSync(path.join(DIST, folder)).filter((name) => name.endsWith('.html')).map((name) => path.posix.join(folder, name)));
  assert.ok(pages.length > 40);
  for (const file of pages) {
    const html = readDist(file);
    assert.ok(!html.includes('og-cover.png') && !html.includes(site.ogImage), `${file} points to an old address of the preview picture`);
    for (const [, image] of html.matchAll(/<meta (?:property="og:image"|name="twitter:image") content="([^"]*)">/g)) assert.equal(image, site.origin + shareImage, file);
  }
});

test('favicon.ico in the site root holds 16, 32 and 48 px images, so a page without an icon link gets no 404', () => {
  const ico = bytes('favicon.ico');
  assert.deepEqual([ico.readUInt16LE(0), ico.readUInt16LE(2)], [0, 1], 'an icon file');
  const sizes = Array.from({ length: ico.readUInt16LE(4) }, (unused, index) => ico[6 + 16 * index] || 256);
  assert.deepEqual(sizes.sort((a, b) => a - b), [16, 32, 48]);
});

// Search engines and AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended and the others) may read the site.
test('robots.txt has one group, for every crawler; it keeps out only the listed legacy drafts and blocks no search engine or AI crawler', () => {
  const lines = readDist('robots.txt').split('\n').map((line) => line.trim()).filter((line) => line && !line.startsWith('#'));
  assert.deepEqual(lines.filter((line) => /^user-agent:/i.test(line)), ['User-agent: *']);
  assert.deepEqual(lines.filter((line) => /^allow:/i.test(line)), ['Allow: /']);
  assert.deepEqual(lines.filter((line) => /^disallow:/i.test(line)), legacy.robotsDisallow.map((rule) => `Disallow: ${rule}`));
  for (const rule of legacy.robotsDisallow) assert.match(rule, /^\/\*\.dc\.html\$$/, 'only drafts of legacy pages are kept out');
});

// React comes from the site itself, for the legacy case pages. Delete with the last legacy page (rebuild step 4).
test('legacy pages: React is served by the site and matches the hashes support.js carries', { skip: !existsSync(path.join(DIST, 'assets/js/support.js')) }, () => {
  const js = readDist('assets/js/support.js');
  for (const [address, hash] of [['REACT_URL', 'REACT_SRI'], ['REACT_DOM_URL', 'REACT_DOM_SRI']]) {
    const url = (js.match(new RegExp(`var ${address} = "([^"]*)";`)) || [])[1] || '';
    const sri = (js.match(new RegExp(`var ${hash} = "([^"]*)";`)) || [])[1] || '';
    assert.ok(url.startsWith('./assets/js/vendor/'), `${address} is "${url}"`);
    assert.equal(`sha384-${createHash('sha384').update(bytes(url)).digest('base64')}`, sri, url);
  }
  assert.ok(!/unpkg\.com\/react/.test(js), 'React must not come from unpkg.com');
  assert.ok(existsSync(path.join(DIST, 'assets/js/vendor/LICENSE-react.txt')), "React's MIT licence sits next to the files");
});
