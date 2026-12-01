// sitemap.xml and robots.txt.

import { esc } from './html.mjs';

/**
 * entries: [{ loc, lastmod?, alternates?: [{ lang, href }] }] with absolute URLs.
 * Alternates become xhtml:link rel="alternate" hreflang lines.
 */
export function sitemapXml(entries) {
  const urls = entries.map((entry) => {
    const lines = [`    <loc>${esc(entry.loc)}</loc>`];
    if (entry.lastmod) lines.push(`    <lastmod>${esc(entry.lastmod)}</lastmod>`);
    for (const alt of entry.alternates || []) {
      lines.push(`    <xhtml:link rel="alternate" hreflang="${esc(alt.lang)}" href="${esc(alt.href)}"/>`);
    }
    return `  <url>\n${lines.join('\n')}\n  </url>`;
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}

/** robots.txt: everything allowed, except the listed patterns. */
export function robotsTxt({ origin, disallow = [] }) {
  const lines = ['# vladfilon.com', 'User-agent: *', 'Allow: /'];
  if (disallow.length) lines.push('', '# Not meant for search results', ...disallow.map((pattern) => `Disallow: ${pattern}`));
  lines.push('', `Sitemap: ${origin}/sitemap.xml`, '');
  return lines.join('\n');
}
