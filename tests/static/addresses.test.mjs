// Every address the site itself gives for a page answers 200 at that very address: the server follows the rules of
// vercel.json (build/lib/server.mjs), and a redirect counts as a failure. The addresses: sitemap.xml with its language
// alternates, the canonical and hreflang links, and every link to the site in every page of dist/, legacy ones too.
// On 5 Dec 2026 "trailingSlash": false sent /uk/, the canonical address of the Ukrainian home page, to /uk.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import path from 'node:path';
import { serve } from '../../build/lib/server.mjs';
import { DIST, hosting, readDist, requireDist } from '../lib/site.mjs';
import { site } from '../../src/data/site.mjs';

requireDist();

let server;
before(async () => { server = await serve({ root: DIST, config: hosting }); });
after(() => server?.close());

const pages = ['', 'uk'].flatMap((folder) => readdirSync(path.join(DIST, folder)).filter((name) => name.endsWith('.html')).map((name) => path.join(folder, name)));
const local = (address) => (address.startsWith(site.origin) ? address.slice(site.origin.length) || '/' : address);
/** The path of a link to this site, without its #anchor and ?query; null for another site and for a relative address. */
function pathOf(address) {
  const value = local(address);
  return value.startsWith('/') && !value.startsWith('//') ? value.replace(/[?#].*$/, '') : null;
}

const named = new Map(); // path -> where it was first found
const note = (address, where) => { const found = pathOf(address); if (found && !named.has(found)) named.set(found, where); };
for (const match of readDist('sitemap.xml').matchAll(/(?:<loc>|href=")([^<"]+)/g)) note(match[1], 'sitemap.xml');
for (const page of pages) for (const match of readDist(page).matchAll(/<(?:a|link)\b[^>]*?\shref="([^"]+)"/g)) note(match[1].replace(/&amp;/g, '&'), page);

test('the site names its pages: the sitemap, both home pages and the legacy folder page are among the addresses', () => {
  for (const address of ['/', '/uk/', '/art.html', '/uk/art.html', '/pace-tape/widgetbook/']) assert.ok(named.has(address), `${address} is not named anywhere`);
});

test('every address the site names answers 200 itself, with no redirect, under the rules of vercel.json', async () => {
  const wrong = [];
  for (const [address, where] of named) {
    const answer = await fetch(server.url + encodeURI(decodeURI(address)), { redirect: 'manual' });
    await answer.arrayBuffer();
    if (answer.status !== 200) wrong.push(`${address} (in ${where}) answers ${answer.status}${answer.headers.get('location') ? ` and sends to ${answer.headers.get('location')}` : ''}`);
  }
  assert.deepEqual(wrong, []);
});

// Every page's link preview picture (og:image and twitter:image) answers 200 at its own address with a 1200 × 630
// PNG; so does the picture's first address, for the posts that already link there.
test('the og:image address of every page answers 200 with an image of 1200 × 630', async () => {
  const images = new Map(); // address -> the first page that names it
  for (const page of [...pages, ...['stories', 'uk/stories'].flatMap((folder) => readdirSync(path.join(DIST, folder)).map((name) => path.join(folder, name)))]) {
    const found = [...readDist(page).matchAll(/<meta (?:property="og:image"|name="twitter:image") content="([^"]*)">/g)].map((match) => local(match[1]));
    // The design canvases kept from the old site (*.dc.html) and the 404 page are not shared, and name none.
    if (!/\.dc\.html$|404\.html$/.test(page)) assert.ok(found.length > 0, `${page} names no preview picture`);
    for (const address of found) if (!images.has(address)) images.set(address, page);
  }
  images.set(site.ogImage, 'its first address');
  for (const [address, where] of images) {
    const answer = await fetch(server.url + address, { redirect: 'manual' });
    const png = Buffer.from(await answer.arrayBuffer());
    assert.equal(answer.status, 200, `${address} (${where})`);
    assert.equal(answer.headers.get('content-type'), 'image/png', `${address} (${where})`);
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], `${address} (${where})`);
  }
  assert.equal(images.size, 2, 'one fingerprinted address on every page, and the first one');
});
