// The copy of the design values (docs/architecture.md, "Design values"). src/styles/tokens.css is the original;
// build/design-copy.mjs writes design/tokens.json from it, for the Figma file and the Claude design system, which CI
// cannot read. Here: the committed copy is what the program writes; a second reader of tokens.css, which shares no
// code with the program (tests/lib/token-reader.mjs), agrees with every value of the copy; the program stops at a
// value it cannot read; design/synced.json says the outside copies were compared with the copy as it is now; and the
// program's two commands do what they say, in a copy of these files outside the repository.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { COPY, RECORD, SOURCE, designCopy } from '../../build/design-copy.mjs';
import { ROOT } from '../lib/site.mjs';
import { tokensOf } from '../lib/token-reader.mjs';

const read = (file) => readFileSync(path.join(ROOT, file), 'utf8');
const css = read(SOURCE);
const committed = read(COPY);
const copy = JSON.parse(committed);
const TOKENS = 92;

test('design/tokens.json is what build/design-copy.mjs writes from tokens.css, to the last character', () => {
  assert.ok(designCopy(css) === committed, `${COPY} is not what the program writes from ${SOURCE}. Run: node build/design-copy.mjs (then Cowork compares the outside copies with the new file).`);
  assert.equal(designCopy(css), designCopy(css), 'the same input gives the same text');
  assert.ok(committed.endsWith('}\n') && committed.includes('\n  "tokens": ['), '2-space JSON with a final newline');
});

test(`the copy holds all ${TOKENS} tokens, in the order of tokens.css, each with its name and its CSS text`, () => {
  assert.equal(copy.tokens.length, TOKENS);
  assert.equal(copy.count, TOKENS);
  const written = [...css.slice(0, css.indexOf(':root[data-theme')).matchAll(/^\s*(--[\w-]+):\s*(.+);$/gm)].map((match) => [match[1], match[2]]);
  assert.deepEqual(copy.tokens.map((token) => [token.name, token.css]), written);
});

test('a second reader of tokens.css, which shares no code with the program, agrees with every value of the copy', () => {
  const second = tokensOf(css);
  assert.deepEqual(second.filter((token) => token.kind === 'unknown').map((token) => token.name), [], 'the second reader knows every value');
  for (const [index, token] of copy.tokens.entries()) assert.deepEqual(token, second[index], `${token.name}: design/tokens.json and the second reader of tokens.css differ`);
  assert.equal(second.length, copy.tokens.length);
});

test('the kinds: a colour has a light and a dark value or a reference; a clamp() its numbers at 1440 and 390 px; an em its percent; a font its first family', () => {
  const byName = Object.fromEntries(copy.tokens.map((token) => [token.name, token]));
  const count = (kind) => copy.tokens.filter((token) => token.kind === kind).length;
  assert.deepEqual(['colour', 'length', 'clamp', 'em', 'font', 'easing', 'time', 'layer', 'percentage'].map(count), [43, 22, 10, 4, 4, 3, 2, 3, 1]);
  assert.deepEqual(byName['--ink'].dark, { css: '#F4F1E8', hex: '#F4F1E8', alpha: 1 }, 'the dark theme redefines it');
  assert.deepEqual(byName['--red'].dark, byName['--red'].light, 'the light value when the dark theme does not redefine it');
  assert.deepEqual(byName['--veil'].light, { css: 'rgba(8, 6, 3, .92)', hex: '#080603', alpha: 0.92 });
  assert.deepEqual([byName['--focus-colour'].light, byName['--focus-colour'].dark], [{ css: 'var(--focus-on-light)', ref: '--focus-on-light' }, { css: 'var(--focus-on-dark)', ref: '--focus-on-dark' }]);
  assert.deepEqual(byName['--text-h1'], { name: '--text-h1', css: 'clamp(42px, 6.5vw, 108px)', kind: 'clamp', min: 42, vw: 6.5, max: 108, at1440: 93.6, at390: 42 });
  assert.deepEqual(byName['--track-kicker'], { name: '--track-kicker', css: '.14em', kind: 'em', em: 0.14, percent: 14 });
  assert.deepEqual([byName['--font-label'].first, byName['--font-label'].stack.at(-1)], ['Space Mono', 'monospace']);
  assert.deepEqual(byName['--ease-out'], { name: '--ease-out', css: 'cubic-bezier(.2, .7, .2, 1)', kind: 'easing' }, 'CSS text only');
});

// Never a silent default: a value of no known kind stops the program, which names the token.
const sheet = (light, dark = '') => `:root {\n${light}\n}\n\n:root[data-theme="dark"] {\n${dark}\n}\n`;
test('the program stops, and names the token, at a value it cannot read', () => {
  assert.throws(() => designCopy(sheet('  --paper: #F4F1E8;\n  --glow: 0 0 4px #000;')), /cannot read --glow: "0 0 4px #000" is not a colour, a px length/);
  assert.throws(() => designCopy(sheet('  --paper: #FFF;')), /cannot read --paper: "#FFF" is not a colour/);
  assert.throws(() => designCopy(sheet('  --text: clamp(1rem, 2vw, 20px);')), /cannot read --text/);
  assert.throws(() => designCopy(sheet('  --veil: rgba(8, 6, 300, .9);')), /cannot read --veil/);
  assert.throws(() => designCopy(sheet('  --space: 4px;', '  --space: 8px;')), /cannot read --space: the dark theme changes it to "8px", and only a colour may change with the theme/);
  assert.throws(() => designCopy(sheet('  --paper: #F4F1E8;', '  --ink: #F4F1E8;')), /cannot read --ink: the dark theme sets it and the light theme does not/);
  assert.throws(() => designCopy(sheet('  --ring: var(--space);\n  --space: 4px;')), /cannot read --ring: var\(--space\) does not name a colour token/);
  assert.throws(() => designCopy(sheet('  --paper: #F4F1E8;\n  --paper: #000000;')), /cannot read --paper: ":root" declares it twice/);
  assert.throws(() => designCopy(sheet('  --paper: #F4F1E8;\n  color: red;')), /holds something that is not a custom property: "color: red;"/);
  assert.throws(() => designCopy('body { margin: 0; }'), /has no rule ":root\[data-theme="dark"\]"/);
});

test('design/synced.json: the outside copies were compared with design/tokens.json as it is now', () => {
  const record = JSON.parse(read(RECORD));
  const now = createHash('sha256').update(committed).digest('hex');
  assert.ok(record.sha256 === now, 'design/tokens.json changed after Figma and the Claude design system were last compared with it. Ask Cowork to bring them up to date, then run: node build/design-copy.mjs --record-sync');
  assert.deepEqual(record.copies.map((entry) => entry.name), ['Figma file "vladfilon.com · Design System"', 'Claude design system "Vlad Filon"']);
  for (const entry of record.copies) {
    assert.match(entry.compared, /^20\d\d-\d\d-\d\d$/, `${entry.name}: the date of the comparison`);
    assert.ok(entry.result.length > 20, `${entry.name}: one line on the result`);
  }
});

// The program finds its files from its own place, so a copy of it in another folder works on that folder's files.
function copyOfTheFiles() {
  const folder = mkdtempSync(path.join(tmpdir(), 'design-copy-'));
  for (const file of ['build/design-copy.mjs', SOURCE, COPY, RECORD]) {
    mkdirSync(path.dirname(path.join(folder, file)), { recursive: true });
    cpSync(path.join(ROOT, file), path.join(folder, file));
  }
  const run = (...flags) => execFileSync(process.execPath, [path.join(folder, 'build/design-copy.mjs'), ...flags], { encoding: 'utf8', stdio: 'pipe' });
  return { run, at: (file) => path.join(folder, file), text: (file) => readFileSync(path.join(folder, file), 'utf8'), remove: () => rmSync(folder, { recursive: true, force: true }) };
}

test('the two commands: the program writes the copy; --record-sync notes its sha256 and today\'s date, and refuses a copy the program did not write', () => {
  const files = copyOfTheFiles();
  try {
    writeFileSync(files.at(SOURCE), css.replace('--space-5: 5px;', '--space-5: 6px;'));
    assert.throws(() => files.run('--record-sync'), /design\/tokens\.json is not what this program writes/, 'the copy is older than tokens.css: nothing to record yet');
    assert.equal(JSON.parse(files.text(RECORD)).sha256, JSON.parse(read(RECORD)).sha256, 'the record is untouched');

    assert.match(files.run(), /design\/tokens\.json: 92 tokens from src\/styles\/tokens\.css\./);
    const written = files.text(COPY);
    assert.equal(JSON.parse(written).tokens.find((token) => token.name === '--space-5').px, 6);
    assert.notEqual(written, committed);

    assert.match(files.run('--record-sync'), /recorded on 20\d\d-\d\d-\d\d for 2 copies/);
    const record = JSON.parse(files.text(RECORD));
    const now = new Date();
    const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((part) => String(part).padStart(2, '0')).join('-');
    assert.equal(record.sha256, createHash('sha256').update(written).digest('hex'));
    assert.deepEqual(record.copies.map((entry) => entry.compared), [today, today]);
    assert.deepEqual(record.copies.map((entry) => entry.result), JSON.parse(read(RECORD)).copies.map((entry) => entry.result), 'the result lines are left for the person to write');
  } finally { files.remove(); }
});
