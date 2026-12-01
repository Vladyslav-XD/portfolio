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
const IMPORT = /^(\s*(?:import|export)\b[^'"\n]*?)(['"])(\.\.?\/[^'"\n]+)\2/gm;

/** Relative module paths imported by a piece of code. */
export function importsOf(code) {
  return [...code.matchAll(IMPORT)].map((match) => match[3]);
}

/** Replaces each relative import path through the given function. */
export function rewriteImports(code, rename) {
  return code.replace(IMPORT, (_, head, quote, spec) => `${head}${quote}${rename(spec)}${quote}`);
}

/**
 * Follows the imports of an entry module.
 * Returns the modules in dependency order (a module comes after everything it imports).
 */
export function moduleGraph(entry, read = (file) => squeezeJs(readFileSync(file, 'utf8'))) {
  const order = [];
  const seen = new Set();
  const visit = (file, trail) => {
    if (trail.includes(file)) throw new Error(`Import cycle: ${[...trail, file].join(' → ')}`);
    if (seen.has(file)) return;
    seen.add(file);
    const code = read(file);
    const deps = importsOf(code).map((spec) => path.resolve(path.dirname(file), spec));
    deps.forEach((dep) => visit(dep, [...trail, file]));
    order.push({ file, code, deps });
  };
  visit(path.resolve(entry), []);
  return order;
}

/**
 * Gives every module of a graph its hashed name and rewrites its imports to the hashed names.
 * All modules are written to one folder, so base names must be unique.
 * Returns [{ file, name, code }] in dependency order.
 */
export function publishModules(graph, known = new Map()) {
  return graph.map((mod) => {
    if (known.has(mod.file)) return known.get(mod.file);
    const twin = [...known.keys()].find((file) => path.basename(file) === path.basename(mod.file));
    if (twin) throw new Error(`Two modules are both called ${path.basename(mod.file)}: ${twin} and ${mod.file}`);
    const code = rewriteImports(mod.code, (spec) => `./${known.get(path.resolve(path.dirname(mod.file), spec)).name}`);
    const published = { file: mod.file, name: hashedName(mod.file, code), code };
    known.set(mod.file, published);
    return published;
  });
}
