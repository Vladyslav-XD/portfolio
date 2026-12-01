import { test } from 'node:test';
import assert from 'node:assert/strict';
import { robotsTxt, sitemapXml } from '../../build/lib/sitemap.mjs';

test('sitemapXml() writes locations, dates and language alternates', () => {
  const xml = sitemapXml([
    { loc: 'https://example.com/', lastmod: '2026-11-20' },
    { loc: 'https://example.com/art.html?a=1&b=2', alternates: [{ lang: 'en', href: 'https://example.com/art.html' }, { lang: 'uk', href: 'https://example.com/uk/art.html' }] },
  ]);
  assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<urlset '));
  assert.ok(xml.includes('<loc>https://example.com/</loc>\n    <lastmod>2026-11-20</lastmod>'));
  assert.ok(xml.includes('<loc>https://example.com/art.html?a=1&amp;b=2</loc>'));
  assert.ok(xml.includes('<xhtml:link rel="alternate" hreflang="uk" href="https://example.com/uk/art.html"/>'));
  assert.equal(xml.match(/<url>/g).length, 2);
});

test('robotsTxt() allows everything, lists what is kept out and names the sitemap', () => {
  const txt = robotsTxt({ origin: 'https://example.com', disallow: ['/*.dc.html$'] });
  assert.ok(txt.includes('User-agent: *\nAllow: /'));
  assert.ok(txt.includes('Disallow: /*.dc.html$'));
  assert.ok(txt.endsWith('Sitemap: https://example.com/sitemap.xml\n'));
  assert.ok(!robotsTxt({ origin: 'https://example.com' }).includes('Disallow'));
});
