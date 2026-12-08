// The code quality checks on the repository: the JavaScript of the site, the build and the tests, and the style
// sheets (tests/legacy is left out: it goes away with the last legacy page, in step 4). One test per rule, so a red
// run names the rule; its message lists every place, "file:line what". The rules and their limits:
// tests/lib/js-rules.mjs and tests/lib/css-rules.mjs.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LIMITS, readScript, RULES as JS_RULES, repeatedLines } from '../lib/js-rules.mjs';
import { readStyles, RULES as CSS_RULES, repeatedRules } from '../lib/css-rules.mjs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const SCRIPT_FOLDERS = ['src/scripts', 'src/components', 'src/pages', 'src/data', 'build', 'tests/lib', 'tests/unit', 'tests/static', 'tests/browser', 'tests/pages', 'tests/stories', 'tests/quality'];
const STYLE_FOLDERS = ['src/styles'];

/** The files under `folders` whose names match `pattern`, as paths from the repository root. */
function filesIn(folders, pattern) {
  return folders.flatMap((folder) => readdirSync(path.join(ROOT, folder), { recursive: true })
    .filter((name) => pattern.test(name))
    .map((name) => `${folder}/${name.split(path.sep).join('/')}`))
    .sort();
}

const read = (file) => readFileSync(path.join(ROOT, file), 'utf8');
const scripts = filesIn(SCRIPT_FOLDERS, /\.m?js$/).map((file) => readScript(file, read(file)));
const sheets = filesIn(STYLE_FOLDERS, /\.css$/).map((file) => readStyles(file, read(file)));

test('the checks find code in every folder they check', () => {
  for (const folder of SCRIPT_FOLDERS) assert.ok(scripts.some((script) => script.file.startsWith(`${folder}/`)), `no JavaScript in ${folder}`);
  assert.ok(sheets.some((sheet) => sheet.file === 'src/styles/tokens.css'), 'no tokens.css in src/styles');
});

for (const rule of JS_RULES) {
  test(`JavaScript: ${rule.title}`, () => assert.deepEqual(scripts.flatMap((script) => rule.check(script)), []));
}

test(`JavaScript: no block of ${LIMITS.repeatedLines} or more identical lines in two places`, () => {
  assert.deepEqual(repeatedLines(scripts), []);
});

for (const rule of CSS_RULES) {
  test(`CSS: ${rule.title}`, () => assert.deepEqual(sheets.flatMap((sheet) => rule.check(sheet)), []));
}

test('CSS: no rule repeated word for word', () => {
  assert.deepEqual(repeatedRules(sheets), []);
});
