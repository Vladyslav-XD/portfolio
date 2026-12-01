#!/usr/bin/env node
// Builds the site into dist/. Standard library only. See docs/architecture.md.

import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DEFAULT_LANG, LANGS, missingLanguages, pagePath, pick } from './lib/i18n.mjs';
import { bundleCss, hashedName, moduleGraph, publishModules, squeezeJs } from './lib/assets.mjs';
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

/** Copies the legacy pages and folders. A file that public/ already provided stops the build. */
function copyLegacy(legacy) {
  for (const relative of legacy.paths) {
    const from = path.join(ROOT, relative);
    const files = statSync(from).isDirectory() ? filesUnder(from) : [from];
    const clash = files.map((file) => path.relative(ROOT, file)).find((file) => existsSync(path.join(DIST, file)));
    if (clash) throw new Error(`"${clash}" exists both in public/ and as a legacy file. Keep one.`);
    cpSync(from, path.join(DIST, relative), { recursive: true, filter: notJunk });
  }
  for (const page of legacy.pages) {
    if (existsSync(path.join(DIST, page.file))) throw new Error(`Legacy page "${page.file}" is already in dist/.`);
    copyFileSync(path.join(ROOT, page.file), path.join(DIST, page.file));
  }
}

/** Every text in src/data must exist in every language. */
async function checkData() {
  const problems = [];
  for (const name of readdirSync(path.join(SRC, 'data')).filter((file) => file.endsWith('.mjs'))) {
    const module = await import(pathToFileURL(path.join(SRC, 'data', name)).href);
    problems.push(...missingLanguages({ ...module }, name.replace(/\.mjs$/, '')));
  }
  if (problems.length) throw new Error(`Texts without a language:\n  ${problems.join('\n  ')}`);
}

/** One style sheet per page: its files joined in order, written under a hashed name. */
function publishStyles(page) {
  const css = bundleCss(page.styles.map((file) => path.join(SRC, 'styles', file)));
  const name = hashedName(`${page.id}.css`, css);
  write(`${SITE}/${name}`, css);
  return `/${SITE}/${name}`;
}

/** boot.js and the modules of a page, each under a hashed name with its imports rewritten. */
function publishScripts(page, known) {
  const bootCode = squeezeJs(readFileSync(path.join(SRC, 'scripts/boot.js'), 'utf8'));
  const bootName = hashedName('boot.js', bootCode);
  write(`${SITE}/${bootName}`, bootCode);
  const modules = publishModules(moduleGraph(path.join(SRC, 'scripts', page.script)), known);
  for (const module of modules) write(`${SITE}/js/${module.name}`, module.code);
  const hrefs = modules.map((module) => `/${SITE}/js/${module.name}`);
  return { boot: `/${SITE}/${bootName}`, entry: hrefs[hrefs.length - 1], preload: hrefs.slice(0, -1) };
}

function imageReader() {
  const cache = new Map();
  return (src) => {
    if (!cache.has(src)) cache.set(src, { src, ...imageSize(readFileSync(path.join(PUBLIC, src))) });
    return cache.get(src);
  };
}

/** What a page template gets: language, texts, addresses, hashed assets, image sizes. */
function context({ page, lang, pages, site, legacyRoutes, assets, image }) {
  const href = (id, hash = '') => {
    const target = pages.find((entry) => entry.id === id);
    if (target) return pagePath(target.file, lang) + hash;
    if (id in legacyRoutes) return legacyRoutes[id] + hash;
    throw new Error(`href(): unknown page "${id}"`);
  };
  const other = LANGS.find((entry) => entry.code !== lang).code;
  const softPages = pages.filter((entry) => entry.soft !== false).flatMap((entry) => LANGS.map((language) => pagePath(entry.file, language.code)));
  return {
    lang,
    page,
    assets,
    image,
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

function sitemapEntries({ pages, legacy, site }) {
  const old = legacy.pages.filter((page) => page.lastmod).map((page) => ({ loc: site.origin + pagePath(page.file, DEFAULT_LANG), lastmod: page.lastmod }));
  const rebuilt = pages.filter((page) => page.sitemap).flatMap((page) => LANGS.map((entry) => ({
    loc: site.origin + pagePath(page.file, entry.code),
    alternates: [
      ...LANGS.map((alt) => ({ lang: alt.code, href: site.origin + pagePath(page.file, alt.code) })),
      { lang: 'x-default', href: site.origin + pagePath(page.file, DEFAULT_LANG) },
    ],
  })));
  return [...old, ...rebuilt].sort((a, b) => a.loc.localeCompare(b.loc));
}

export async function build({ log = console.log } = {}) {
  const started = Date.now();
  const legacy = JSON.parse(readFileSync(path.join(ROOT, 'build/legacy.json'), 'utf8'));
  const { pages } = await import(pathToFileURL(path.join(SRC, 'pages/index.mjs')).href);
  const { site, legacyRoutes } = await import(pathToFileURL(path.join(SRC, 'data/site.mjs')).href);

  rmSync(DIST, { recursive: true, force: true });
  mkdirSync(DIST, { recursive: true });
  cpSync(PUBLIC, DIST, { recursive: true, filter: notJunk });
  copyLegacy(legacy);
  await checkData();

  const image = imageReader();
  const known = new Map();
  for (const page of pages) {
    const assets = { css: publishStyles(page), ...publishScripts(page, known) };
    for (const { code } of LANGS) {
      const ctx = context({ page, lang: code, pages, site, legacyRoutes, assets, image });
      write(pagePath(page.file, code).slice(1), String(page.render(ctx)));
    }
  }

  write('sitemap.xml', sitemapXml(sitemapEntries({ pages, legacy, site })));
  write('robots.txt', robotsTxt({ origin: site.origin, disallow: legacy.robotsDisallow }));
  log(`Built ${pages.length * LANGS.length} pages, copied ${legacy.pages.length} legacy pages, in ${Date.now() - started} ms → dist/`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  build().catch((error) => {
    console.error(`Build failed: ${error.message}`);
    process.exit(1);
  });
}
