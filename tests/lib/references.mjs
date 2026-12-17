// Which files in dist/ does nothing point to?
// A file counts as referenced when its path (or, for a relative link, the end of its path) appears in a page,
// a style sheet, a script or another text file of the site. Pages, robots.txt, sitemap.xml and favicon.ico are
// entry points, and so are the earlier addresses of the link preview picture and of the page icon: the pages name
// their fingerprinted copies, posts shared before 7 Dec 2026 still link to og-image.png (posts of Paintings and the
// case pages shared before 1 Dec 2026 to og-cover.png, since 17 Dec 2026 a byte copy of og-image.png), and browsers
// and bookmarks from before 17 Dec 2026 hold favicon.png. A licence file counts when something next to it is referenced. A copied
// app (build/lib/hosting.mjs: the Pace Tape Widgetbook) loads its own files at run time, so all of them count once a
// page links to its folder.

import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { APPS } from '../../build/lib/hosting.mjs';

const TEXT = new Set(['.html', '.css', '.js', '.mjs', '.json', '.xml', '.txt', '.svg', '.webmanifest']);
const ENTRY_POINTS = new Set(['robots.txt', 'sitemap.xml', 'favicon.ico', 'assets/meta/og-image.png', 'assets/meta/og-cover.png', 'assets/meta/favicon.png']);
const LICENCE = /(^|[-/])(OFL|LICEN[CS]E)[^/]*$/i;

export function filesUnder(dir, base = dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? filesUnder(full, base) : [path.relative(base, full).split(path.sep).join('/')];
  });
}

/** 'a/b/c.png' → ['a/b/c.png', 'b/c.png'] (never the bare file name, unless the file sits in the root). */
function endings(file) {
  const parts = file.split('/');
  if (parts.length === 1) return [file];
  return parts.slice(0, -1).map((_, i) => parts.slice(i).join('/'));
}

/** Every path-like piece of text in the site's text files, cleaned up, with each of its endings. */
function mentionedPaths(dist, files) {
  const extensions = [...new Set(files.map((file) => path.extname(file).slice(1)).filter(Boolean))].map((ext) => ext.replace(/[^\w]/g, '\\$&'));
  const pathLike = new RegExp(`[\\w%@~+.-]+(?:/[\\w%@~+.-]+)*\\.(?:${extensions.join('|')})(?![\\w-])`, 'gi');
  const seen = new Set();
  for (const file of files.filter((name) => TEXT.has(path.extname(name).toLowerCase()))) {
    for (const [raw] of readFileSync(path.join(dist, file), 'utf8').matchAll(pathLike)) {
      // A link that starts with ./ or ../ also counts from where it is written (a script's import of a sibling).
      const found = [raw.replace(/^(\.\.?\/)+/, '')];
      if (/^\.\.?\//.test(raw)) found.push(path.posix.join(path.posix.dirname(file), raw));
      for (let clean of found) {
        try { clean = decodeURIComponent(clean); } catch { /* keep as written */ }
        for (const ending of endings(clean)) seen.add(ending);
      }
    }
  }
  return seen;
}

/** The copied apps that a page outside them links to, by their folder. */
function linkedApps(dist, files, apps) {
  const pages = files.filter((file) => file.endsWith('.html') && !apps.some((app) => file.startsWith(`${app}/`)));
  return apps.filter((app) => pages.some((page) => readFileSync(path.join(dist, page), 'utf8').includes(`"/${app}/"`)));
}

/** Files in dist/ that nothing points to, sorted. */
export function findUnreferenced(dist, apps = APPS) {
  const files = filesUnder(dist).sort();
  const mentioned = mentionedPaths(dist, files);
  const linked = linkedApps(dist, files, apps);
  const used = (file) => file.endsWith('.html') || ENTRY_POINTS.has(file) || linked.some((app) => file.startsWith(`${app}/`)) || endings(file).some((ending) => mentioned.has(ending));
  const referenced = new Set(files.filter(used));
  for (const file of files.filter((name) => LICENCE.test(name))) {
    const folder = path.posix.dirname(file);
    if ([...referenced].some((other) => other.startsWith(`${folder}/`))) referenced.add(file);
  }
  return files.filter((file) => !referenced.has(file));
}
