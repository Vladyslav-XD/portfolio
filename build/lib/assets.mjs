// Fingerprinted CSS and JavaScript: content hash in the file name, so files can be cached for a year.

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';

/** First 10 hex characters of the SHA-256 of the content. */
export function fingerprint(content) {
  return createHash('sha256').update(content).digest('hex').slice(0, 10);
}

/** 'viewer.js' + content → 'viewer.3f2a9c1b7d.js'. */
export function hashedName(file, content) {
  const ext = path.extname(file);
  return `${path.basename(file, ext)}.${fingerprint(content)}${ext}`;
}

/** Drops comments, indentation and empty lines. Nothing else is touched. */
export function squeezeCss(css) {
  const lines = css.replace(/\/\*[\s\S]*?\*\//g, '').split('\n');
  return lines.map((line) => line.trim()).filter(Boolean).join('\n') + '\n';
}

/**
 * Drops whole-line comments, indentation and empty lines from a script. Code is never touched:
 * a comment after code on the same line stays, and a file with a template literal that spans lines
 * is returned as it is, because a line inside it could look like a comment.
 */
export function squeezeJs(code) {
  const lines = code.split('\n');
  const backticks = (line) => (line.replace(/\\`/g, '').match(/`/g) || []).length;
  if (lines.some((line) => backticks(line) % 2 === 1)) return code;
  const out = [];
  let inBlock = false;
  for (const raw of lines) {
    const line = raw.trim();
    if (inBlock) { if (line.includes('*/')) inBlock = false; continue; }
    if (line === '' || line.startsWith('//')) continue;
    if (line.startsWith('/*')) { inBlock = !line.includes('*/'); continue; }
    out.push(line);
  }
  return out.join('\n') + '\n';
}

/** Joins style sheets in the given order. */
export function bundleCss(files, read = (file) => readFileSync(file, 'utf8')) {
  return squeezeCss(files.map(read).join('\n'));
}

// import … from './x.js'   |   import './x.js'   |   export … from './x.js'   (one per line)
const IMPORT = /^(\s*(?:import(?!\s*\()|export)\b[^'"\n]*?)(['"])(\.\.?\/[^'"\n]+)\2/gm;
// import('./x.js'): a module loaded only when it is needed.
const LAZY_IMPORT = /(\bimport\(\s*)(['"])(\.\.?\/[^'"\n]+)\2/g;

/** Relative module paths imported by a piece of code (static imports only). */
export function importsOf(code) {
  return [...code.matchAll(IMPORT)].map((match) => match[3]);
}

/** Relative module paths a piece of code loads with import(). */
export function lazyImportsOf(code) {
  return [...code.matchAll(LAZY_IMPORT)].map((match) => match[3]);
}

/** Replaces each relative import path, static or lazy, through the given function. */
export function rewriteImports(code, rename) {
  const swap = (_, head, quote, spec) => `${head}${quote}${rename(spec)}${quote}`;
  return code.replace(IMPORT, swap).replace(LAZY_IMPORT, swap);
}

/**
 * Follows the imports of an entry module, lazy ones (import()) included.
 * Returns the modules in dependency order (a module comes after everything it imports, lazily or not: its file
 * name is a hash of its code, which holds their names). `deps` are its static imports, `lazy` its import()s.
 */
export function moduleGraph(entry, read = (file) => squeezeJs(readFileSync(file, 'utf8'))) {
  const order = [];
  const seen = new Set();
  const visit = (file, trail) => {
    if (trail.includes(file)) throw new Error(`Import cycle: ${[...trail, file].join(' → ')}`);
    if (seen.has(file)) return;
    seen.add(file);
    const code = read(file);
    const resolve = (spec) => path.resolve(path.dirname(file), spec);
    const deps = importsOf(code).map(resolve);
    const lazy = lazyImportsOf(code).map(resolve);
    [...deps, ...lazy].forEach((dep) => visit(dep, [...trail, file]));
    order.push({ file, code, deps, lazy });
  };
  visit(path.resolve(entry), []);
  return order;
}

/** The modules an entry needs before it runs: its static imports, and theirs. Lazy ones are left out. */
export function staticClosure(graph, entry) {
  const byFile = new Map(graph.map((mod) => [mod.file, mod]));
  const needed = new Set();
  const visit = (file) => {
    if (needed.has(file)) return;
    needed.add(file);
    byFile.get(file).deps.forEach(visit);
  };
  visit(path.resolve(entry));
  return needed;
}

/**
 * Gives every module of a graph its hashed name and rewrites its imports to the hashed names.
 * All modules are written to one folder, so base names must be unique. A shared .mjs module (a component or
 * data that the browser renders too) is published as .js.
 * Returns [{ file, name, code }] in dependency order.
 */
export function publishModules(graph, known = new Map()) {
  const baseOf = (file) => path.basename(file).replace(/\.mjs$/, '.js');
  return graph.map((mod) => {
    if (known.has(mod.file)) return known.get(mod.file);
    const twin = [...known.keys()].find((file) => baseOf(file) === baseOf(mod.file));
    if (twin) throw new Error(`Two modules are both called ${baseOf(mod.file)}: ${twin} and ${mod.file}`);
    const code = rewriteImports(mod.code, (spec) => `./${known.get(path.resolve(path.dirname(mod.file), spec)).name}`);
    const published = { file: mod.file, name: hashedName(baseOf(mod.file), code), code };
    known.set(mod.file, published);
    return published;
  });
}
