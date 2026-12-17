#!/usr/bin/env node
// The copy of the design values for the tools outside the code. src/styles/tokens.css is the original of every
// design value. This program reads it as text and writes design/tokens.json, which the Figma file and the Claude
// design system are filled from and compared with (docs/architecture.md, "Design values"). No value is typed here.
// A value it cannot read as one of the kinds below stops it and names the token: never a silent default.
//   node build/design-copy.mjs                writes design/tokens.json
//   node build/design-copy.mjs --record-sync  notes in design/synced.json that the outside copies were compared with
//                                             the file as it is now. Run it only after Cowork says they were.
// Standard library only. design/ is not deployed.

import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SOURCE = 'src/styles/tokens.css';
export const COPY = 'design/tokens.json';
export const RECORD = 'design/synced.json';
const LIGHT = ':root';
const DARK = ':root[data-theme="dark"]';
/** The window widths a clamp() is resolved at: a laptop and a phone. */
const WIDTHS = [1440, 390];
const GENERIC_FAMILIES = ['serif', 'sans-serif', 'monospace'];
const ABOUT = `A copy of the design values in ${SOURCE}, written by build/design-copy.mjs. Do not edit it: change ${SOURCE} and run the program.`;

const NUMBER = String.raw`-?(?:\d+\.?\d*|\.\d+)`;
const DECLARATION = /(--[\w-]+)\s*:\s*([^;]+?)\s*;/g;
const whole = (pattern) => new RegExp(`^${pattern}$`);
const tidy = (value) => Number(value.toFixed(4));
const sha256 = (text) => createHash('sha256').update(text).digest('hex');
const fail = (name, why) => { throw new Error(`design-copy: cannot read ${name}: ${why}`); };

/** The custom properties of one rule of tokens.css, in the order they are written: [[name, value], …]. */
function declarations(css, selector) {
  const plain = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const start = plain.indexOf(`${selector} {`);
  if (start < 0) throw new Error(`design-copy: ${SOURCE} has no rule "${selector}".`);
  const body = plain.slice(start + selector.length + 2, plain.indexOf('}', start));
  const found = [...body.matchAll(DECLARATION)].map((match) => [match[1], match[2]]);
  const names = found.map(([name]) => name);
  const twice = names.find((name, index) => names.indexOf(name) !== index);
  if (twice) fail(twice, `"${selector}" declares it twice.`);
  // What is not a custom property would be left out without a word, so it stops the program.
  const rest = body.replace(DECLARATION, '').trim();
  if (rest) throw new Error(`design-copy: "${selector}" holds something that is not a custom property: "${rest.slice(0, 60)}".`);
  return found;
}

/** A colour: { hex, alpha } for #RRGGBB and rgba(), { ref } for var(--other). Anything else: null. */
function colour(value) {
  const hex = value.match(/^#([0-9a-fA-F]{6})$/);
  if (hex) return { hex: `#${hex[1].toUpperCase()}`, alpha: 1 };
  const ref = value.match(/^var\((--[\w-]+)\)$/);
  if (ref) return { ref: ref[1] };
  const rgba = value.match(whole(String.raw`rgba\((\d+), (\d+), (\d+), (${NUMBER})\)`));
  if (!rgba) return null;
  const channels = rgba.slice(1, 4).map(Number);
  const alpha = Number(rgba[4]);
  if (channels.some((channel) => channel > 255) || alpha < 0 || alpha > 1) return null;
  return { hex: `#${channels.map((channel) => channel.toString(16).padStart(2, '0')).join('').toUpperCase()}`, alpha };
}

/** clamp(Apx, Bvw, Cpx): its three numbers, and what it resolves to at each of WIDTHS. */
function clamp(value) {
  const parts = value.match(whole(String.raw`clamp\((${NUMBER})px, (${NUMBER})vw, (${NUMBER})px\)`));
  if (!parts) return null;
  const [min, vw, max] = parts.slice(1).map(Number);
  const at = (width) => tidy(Math.min(Math.max(vw * width / 100, min), max));
  return { min, vw, max, ...Object.fromEntries(WIDTHS.map((width) => [`at${width}`, at(width)])) };
}

/** A font stack: family names, quoted or one word, ending in a generic family. */
function font(value) {
  const written = value.split(',').map((family) => family.trim());
  const named = written.every((family) => /^'[^']+'$/.test(family) || /^[A-Za-z][\w-]*$/.test(family));
  if (written.length < 2 || !named || !GENERIC_FAMILIES.includes(written.at(-1))) return null;
  const stack = written.map((family) => family.replace(/^'|'$/g, ''));
  return { stack, first: stack[0] };
}

const number = (unit, read) => (value) => {
  const found = value.match(whole(`(${NUMBER})${unit}`));
  return found ? read(Number(found[1])) : null;
};
const textOnly = (pattern) => (value) => (whole(pattern).test(value) ? {} : null);

/** The kinds of value, tried in this order. A reader gives what the copy adds to the CSS text, or null. */
const KINDS = [
  ['colour', colour],
  ['length', number('px', (px) => ({ px }))],
  ['clamp', clamp],
  ['em', number('em', (em) => ({ em, percent: tidy(em * 100) }))],
  ['font', font],
  ['easing', textOnly(String.raw`cubic-bezier\(${NUMBER}, ${NUMBER}, ${NUMBER}, ${NUMBER}\)`)],
  ['time', textOnly(`${NUMBER}s`)],
  ['layer', textOnly(String.raw`\d+`)],
  ['percentage', textOnly(`${NUMBER}%`)],
];

/** One token of the copy. Only a colour may have another value in the dark theme. */
function token(name, value, darkValue) {
  const [kind, read] = KINDS.find(([, reader]) => reader(value)) || [];
  if (!kind) fail(name, `"${value}" is not a colour, a px length, a clamp() of px and vw, an em length, a font stack, an easing, a time, a layer or a percentage.`);
  if (kind !== 'colour' && darkValue !== undefined) fail(name, `the dark theme changes it to "${darkValue}", and only a colour may change with the theme.`);
  if (kind !== 'colour') return { name, css: value, kind, ...read(value) };
  const dark = darkValue ?? value;
  return { name, css: value, kind, light: { css: value, ...colour(value) }, dark: { css: dark, ...(colour(dark) || fail(name, `its dark value "${dark}" is not a colour.`)) } };
}

/** Every token of tokens.css, in its order, as the copy describes it. */
export function readTokens(css) {
  const dark = new Map(declarations(css, DARK));
  const tokens = declarations(css, LIGHT).map(([name, value]) => token(name, value, dark.get(name)));
  const kinds = new Map(tokens.map((entry) => [entry.name, entry.kind]));
  for (const name of dark.keys()) if (!kinds.has(name)) fail(name, 'the dark theme sets it and the light theme does not.');
  for (const entry of tokens.filter((each) => each.kind === 'colour')) {
    for (const { ref } of [entry.light, entry.dark]) if (ref && kinds.get(ref) !== 'colour') fail(entry.name, `var(${ref}) does not name a colour token.`);
  }
  return tokens;
}

/** The text of design/tokens.json for this text of tokens.css: the same input gives the same text. */
export function designCopy(css) {
  const tokens = readTokens(css);
  return `${JSON.stringify({ about: ABOUT, source: SOURCE, count: tokens.length, tokens }, null, 2)}\n`;
}

const read = (file) => readFileSync(path.join(ROOT, file), 'utf8');
const today = () => {
  const now = new Date();
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((part) => String(part).padStart(2, '0')).join('-');
};

/** Notes that the outside copies were compared with design/tokens.json as it is now: its sha256 and today's date. */
function recordSync() {
  const copy = read(COPY);
  if (copy !== designCopy(read(SOURCE))) throw new Error(`design-copy: ${COPY} is not what this program writes from ${SOURCE}. Run it without --record-sync first; then the outside copies are compared with the new file.`);
  const record = JSON.parse(read(RECORD));
  record.sha256 = sha256(copy);
  for (const entry of record.copies) entry.compared = today();
  writeFileSync(path.join(ROOT, RECORD), `${JSON.stringify(record, null, 2)}\n`);
  console.log(`${RECORD}: ${record.sha256.slice(0, 12)}… recorded on ${today()} for ${record.copies.length} copies. Now make each "result" line say what was compared.`);
}

function main(flags) {
  if (flags.includes('--record-sync')) return recordSync();
  const copy = designCopy(read(SOURCE));
  mkdirSync(path.join(ROOT, path.dirname(COPY)), { recursive: true });
  writeFileSync(path.join(ROOT, COPY), copy);
  return console.log(`${COPY}: ${JSON.parse(copy).count} tokens from ${SOURCE}.`);
}

// Started as a program, not imported by a test. The path is compared as the file system resolves it: through a
// linked folder (macOS's /var, /tmp) the two spellings differ, and the program would do nothing without a word.
const started = process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
if (started) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}
