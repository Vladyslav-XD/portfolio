#!/usr/bin/env node
// Builds the site into dist/. Standard library only. See docs/architecture.md.

import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DEFAULT_LANG, LANGS, missingLanguages, pageFile, pagePath, pick } from './lib/i18n.mjs';
import { bundleCss, fingerprint, hashedName, moduleGraph, publishModules, squeezeJs, staticClosure } from './lib/assets.mjs';
import { imageSize } from './lib/images.mjs';
import { robotsTxt, sitemapXml } from './lib/sitemap.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src');
const PUBLIC = path.join(ROOT, 'public');
const DIST = path.join(ROOT, 'dist');
const SITE = 'assets/site';

const notJunk = (file) => path.basename(file) !== '.DS_Store';

function write(relative, content) {
  const file = path.join(DIST, relative);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, content);
}

function filesUnder(dir) {
  return readdirSync(dir, { withFileTypes: true }).filter((entry) => notJunk(entry.name)).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? filesUnder(full) : [full];
  });
}

/**
 * A picture that other programs keep by its address, under a name with a hash of its content, like the CSS and JS:
 * a new picture gets a new address, so it is fetched again. The link preview picture (messengers keep it) and the
 * page icon (browsers keep an icon for weeks). The first address (public/) keeps serving the same file, for the
 * posts and bookmarks that already name it. Returns the new address.
 */
function publishHashed(first) {
  const content = readFileSync(path.join(PUBLIC, first));
  const address = path.posix.join(path.posix.dirname(first), hashedName(first, content));
  write(address.slice(1), content);
  return address;
}

/** Every text in src/data and its folders (src/data/stories) must exist in every language. */
async function checkData() {
  const problems = [];
  const data = path.join(SRC, 'data');
  for (const file of filesUnder(data).filter((name) => name.endsWith('.mjs'))) {
    const module = await import(pathToFileURL(file).href);
    problems.push(...missingLanguages({ ...module }, path.relative(data, file).replace(/\.mjs$/, '')));
  }
  if (problems.length) throw new Error(`Texts without a language:\n  ${problems.join('\n  ')}`);
}

// The style sheet of the consent banner and the Privacy panel, loaded with them, only when one of them opens.
const CONSENT_STYLES = ['components/privacy-panel.css', 'components/consent-banner.css'];

/** Style sheet files joined in order (after `transform` of the first), written under a hashed name. */
function publishSheet(id, files, transform = (css) => css) {
  const [first, ...rest] = files.map((file) => readFileSync(path.join(SRC, 'styles', file), 'utf8'));
  const css = bundleCss([transform(first), ...rest], (text) => text);
  const name = hashedName(`${id}.css`, css);
  write(`${SITE}/${name}`, css);
  return `/${SITE}/${name}`;
}

/** One style sheet per page: its files joined in order, written under a hashed name. */
const publishStyles = (page) => publishSheet(page.id, page.styles);

/** The modules of an entry, each under a hashed name with its imports rewritten. Lazy ones are not preloaded. */
function publishEntry(script, known) {
  const entry = path.join(SRC, 'scripts', script);
  const graph = moduleGraph(entry);
  const needed = staticClosure(graph, entry);
  const modules = publishModules(graph, known);
  for (const module of modules) write(`${SITE}/js/${module.name}`, module.code);
  const href = (module) => `/${SITE}/js/${module.name}`;
  const own = modules.find((module) => module.file === path.resolve(entry));
  return { entry: href(own), preload: modules.filter((module) => module !== own && needed.has(module.file)).map(href) };
}

/** boot.js and the modules of a page. */
function publishScripts(page, known) {
  const bootCode = squeezeJs(readFileSync(path.join(SRC, 'scripts/boot.js'), 'utf8'));
  const bootName = hashedName('boot.js', bootCode);
  write(`${SITE}/${bootName}`, bootCode);
  return { boot: `/${SITE}/${bootName}`, ...publishEntry(page.script, known) };
}

function imageReader() {
  const cache = new Map();
  return (src) => {
    if (!cache.has(src)) cache.set(src, { src, ...imageSize(readFileSync(path.join(PUBLIC, src))) });
    return cache.get(src);
  };
}

/** What a page template gets: language, texts, addresses, hashed assets, image sizes. */
function context({ page, lang, pages, site, assets, image, shareImage }) {
  // The page's own language, unless a block in another language asks for its own (the 404 file carries both).
  const href = (id, hash = '', language = lang) => {
    const target = pages.find((entry) => entry.id === id);
    if (target) return pagePath(target.file, language) + hash;
    throw new Error(`href(): unknown page "${id}"`);
  };
  const other = LANGS.find((entry) => entry.code !== lang).code;
  const softPages = pages.filter((entry) => entry.soft !== false).flatMap((entry) => LANGS.map((language) => pagePath(entry.file, language.code)));
  return {
    lang,
    page,
    assets,
    image,
    shareImage,
    href,
    softPages,
    t: (value) => pick(value, lang),
    path: pagePath(page.file, lang),
    absolute: (pathname) => site.origin + pathname,
    alternates: [
      ...LANGS.map((entry) => ({ lang: entry.code, path: pagePath(page.file, entry.code) })),
      { lang: 'x-default', path: pagePath(page.file, DEFAULT_LANG) },
    ],
    otherLanguage: { lang: other, path: pagePath(page.file, other) },
  };
}

function sitemapEntries({ pages, site }) {
  const entries = pages.filter((page) => page.sitemap).flatMap((page) => LANGS.map((entry) => ({
    loc: site.origin + pagePath(page.file, entry.code),
    alternates: [
      ...LANGS.map((alt) => ({ lang: alt.code, href: site.origin + pagePath(page.file, alt.code) })),
      { lang: 'x-default', href: site.origin + pagePath(page.file, DEFAULT_LANG) },
    ],
  })));
  return entries.sort((a, b) => a.loc.localeCompare(b.loc));
}

export async function build({ log = console.log } = {}) {
  const started = Date.now();
  const { pages } = await import(pathToFileURL(path.join(SRC, 'pages/index.mjs')).href);
  const { site } = await import(pathToFileURL(path.join(SRC, 'data/site.mjs')).href);

  rmSync(DIST, { recursive: true, force: true });
  mkdirSync(DIST, { recursive: true });
  cpSync(PUBLIC, DIST, { recursive: true, filter: notJunk });
  const shareImage = publishHashed(site.ogImage);
  const icon = publishHashed(site.icon);
  await checkData();

  const image = imageReader();
  const known = new Map();
  const consentCss = publishSheet('consent', CONSENT_STYLES);
  const published = pages.map((page) => ({ page, assets: { css: publishStyles(page), consentCss, ...publishScripts(page, known) } }));
  // The build of the rebuilt pages: a fingerprint of the names of all their modules (names are content hashes).
  // Soft navigation swaps in only a page of the build that runs (src/scripts/navigation/page-loader.js).
  const build = fingerprint([...known.values()].map((module) => module.name).sort().join(' '));
  for (const { page, assets } of published) {
    for (const { code } of LANGS) {
      const ctx = context({ page, lang: code, pages, site, assets: { ...assets, build, icon }, image, shareImage });
      write(pageFile(page.file, code), String(page.render(ctx)));
    }
  }

  write('sitemap.xml', sitemapXml(sitemapEntries({ pages, site })));
  write('robots.txt', robotsTxt({ origin: site.origin }));
  log(`Built ${pages.length * LANGS.length} pages in ${Date.now() - started} ms → dist/`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  build().catch((error) => {
    console.error(`Build failed: ${error.message}`);
    process.exit(1);
  });
}
