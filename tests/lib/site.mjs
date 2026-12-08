// What the tests need to know about the built site: where dist/ is, which pages were rebuilt, how to read them.

import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGS, pageFile, pagePath } from '../../build/lib/i18n.mjs';
import { parseHtml } from '../../build/lib/html-reader.mjs';
import { pages } from '../../src/pages/index.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const DIST = path.join(ROOT, 'dist');

export function requireDist() {
  if (!existsSync(path.join(DIST, 'art.html'))) throw new Error('dist/ is missing or incomplete. Run `npm run build` first (npm test does it).');
}

/** Every rebuilt page in every language: { id, lang, url, file (inside dist), page }. */
export const builtPages = pages.flatMap((page) => LANGS.map(({ code }) => {
  return { id: page.id, lang: code, url: pagePath(page.file, code), file: pageFile(page.file, code), page };
}));

export function readDist(relative) {
  return readFileSync(path.join(DIST, relative), 'utf8');
}

const parsed = new Map();
/** The parsed tree of a file in dist/ (cached). */
export function readTree(relative) {
  if (!parsed.has(relative)) parsed.set(relative, parseHtml(readDist(relative)));
  return parsed.get(relative);
}

export const legacy = JSON.parse(readFileSync(path.join(ROOT, 'build/legacy.json'), 'utf8'));
export const hosting = JSON.parse(readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));

// Hosts a page may ask besides the site and the analytics (docs/architecture.md, "Other hosts in the policy"): the two
// IP location services of the home page's distance line, which the Privacy text names, and the live concept site the
// CHARON case page shows in a frame (Vlad's decision 7 of rebuild step 4).
const LOCATION_HOSTS = ['ipwho.is', 'get.geojs.io'];
const FRAME_HOSTS = { charon: ['charon-beta.vercel.app'] };
export const mayAsk = (pageId) => (pageId === 'home' ? LOCATION_HOSTS : FRAME_HOSTS[pageId] || []);
