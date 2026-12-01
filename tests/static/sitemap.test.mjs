// sitemap.xml and robots.txt in dist/.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { LANGS, pagePath } from '../../build/lib/i18n.mjs';
import { builtPages, DIST, legacy, readDist, requireDist } from '../lib/site.mjs';
import { site } from '../../src/data/site.mjs';

requireDist();

const sitemap = readDist('sitemap.xml');
const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => ({
  loc: /<loc>([^<]+)<\/loc>/.exec(match[1])[1],
  alternates: Object.fromEntries([...match[1].matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map((alt) => [alt[1], alt[2]])),
}));

test('the sitemap lists every indexable rebuilt page in every language, with alternates', () => {
  for (const built of builtPages.filter((page) => page.page.sitemap)) {
    const entry = entries.find((candidate) => candidate.loc === site.origin + built.url);
    assert.ok(entry, `${built.url} is not in sitemap.xml`);
    for (const { code } of LANGS) assert.equal(entry.alternates[code], site.origin + pagePath(built.page.file, code));
    assert.equal(entry.alternates['x-default'], site.origin + pagePath(built.page.file, LANGS[0].code));
  }
});

test('the sitemap keeps the legacy pages that were in it and leaves the 404 page out', () => {
  for (const page of legacy.pages.filter((entry) => entry.lastmod)) {
    assert.ok(entries.some((entry) => entry.loc === site.origin + pagePath(page.file, LANGS[0].code)), `${page.file} left the sitemap`);
  }
  assert.ok(!entries.some((entry) => entry.loc.includes('404')));
});

test('every address in the sitemap is a file in dist/', () => {
  for (const { loc } of entries) {
    let file = path.join(DIST, decodeURIComponent(new URL(loc).pathname));
    if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, 'index.html');
    assert.ok(existsSync(file), `${loc} has no file`);
  }
});

test('robots.txt allows the site and names the sitemap', () => {
  const robots = readDist('robots.txt');
  assert.match(robots, /User-agent: \*\nAllow: \//);
  assert.ok(robots.includes(`Sitemap: ${site.origin}/sitemap.xml`));
});
