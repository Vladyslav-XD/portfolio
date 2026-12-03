// The next deployment, for the tests of a page that stays open across one (tests/browser/new-deployment.test.mjs):
// dist/ as a later build would be, with every hashed file (assets/site) under a new name and the old names gone.
// It is made in a temporary folder: the hashed files and every text file that names one are rewritten; everything
// else is a link to dist/, so no image or video is copied.

import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fingerprint } from '../../build/lib/assets.mjs';
import { DIST } from './site.mjs';

const HASHED = /^(.+)\.([0-9a-f]{10})\.(js|css)$/;
const TEXT = new Set(['.html', '.js', '.css']);
const BUILD_MARK = /(<meta name="vf-build" content=")([0-9a-f]{10})(")/g;
let builds = 0;

function filesUnder(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? filesUnder(full) : [full];
  });
}

/** Every hashed file of dist/ → its name in the next build: old base name → new base name. */
function newNames(salt) {
  const names = new Map();
  for (const file of filesUnder(path.join(DIST, 'assets/site'))) {
    const match = HASHED.exec(path.basename(file));
    if (match) names.set(match[0], `${match[1]}.${fingerprint(match[2] + salt)}.${match[3]}`);
  }
  return names;
}

/**
 * Writes the next build. Each call gives new names, so the browser never has one of them in its cache.
 * leaveOut: base names of modules (without the hash, e.g. 'privacy-dialog') the next build does not have.
 * Returns { root, names (old file name → new), remove() }.
 */
export function nextBuild({ leaveOut = [] } = {}) {
  const salt = `next-${++builds}`;
  const names = newNames(salt);
  const root = mkdtempSync(path.join(tmpdir(), 'vf-next-build-'));
  const oldName = new RegExp([...names.keys()].map((name) => name.replace(/\./g, '\\.')).join('|'), 'g');
  for (const file of filesUnder(DIST)) {
    const relative = path.relative(DIST, file);
    const match = HASHED.exec(path.basename(file));
    const target = path.join(root, path.dirname(relative), match ? names.get(match[0]) : path.basename(file));
    mkdirSync(path.dirname(target), { recursive: true });
    if (match && leaveOut.includes(match[1])) continue;
    const text = TEXT.has(path.extname(file)) ? readFileSync(file, 'utf8') : null;
    const next = text && text.replace(oldName, (name) => names.get(name)).replace(BUILD_MARK, (_, head, mark, tail) => head + fingerprint(mark + salt) + tail);
    if (next !== null && next !== text) writeFileSync(target, next);
    else symlinkSync(file, target);
  }
  return { root, names, remove: () => rmSync(root, { recursive: true, force: true }) };
}
