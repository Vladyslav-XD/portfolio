// Every code quality rule on small samples: it finds what it is meant to find, and nothing in the near misses
// (strings, comments, regular expressions, property names), since a false alarm is worse than a missing rule.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readScript, RULES as JS_RULES, repeatedLines } from '../lib/js-rules.mjs';
import { readStyles, RULES as CSS_RULES, repeatedRules } from '../lib/css-rules.mjs';

const FILE = 'src/scripts/sample.js';
const SHEET = 'src/styles/components/sample.css';
const js = (id, source, file = FILE) => JS_RULES.find((rule) => rule.id === id).check(readScript(file, source));
const css = (id, source, file = SHEET) => CSS_RULES.find((rule) => rule.id === id).check(readStyles(file, source));
const lines = (count, text) => Array.from({ length: count }, () => text).join('\n');
const functionOf = (length) => `function f() {\n${lines(length - 2, '  g();')}\n}`;

test('JavaScript rule "every file can be read": what the tokenizer cannot read is reported', () => {
  assert.deepEqual(js('readable', 'const a = "never closed;'), [`${FILE}: could not be read (line 1: a string that never ends)`]);
});

test('JavaScript rule "file length": 301 lines are too many, 300 are not', () => {
  assert.deepEqual(js('file-lines', lines(301, 'g();')), [`${FILE} has 301 lines, at most 300`]);
  assert.deepEqual(js('file-lines', `${lines(300, 'g();')}\n`), []);
});

test('JavaScript rule "function length": from its first line to its last, 51 are too many, 50 are not', () => {
  assert.deepEqual(js('function-lines', functionOf(51)), [`${FILE}:1 \`f\` is 51 lines long, at most 50`]);
  assert.deepEqual(js('function-lines', functionOf(50)), []);
});

test('JavaScript rule "parameters": five are too many; a destructured one and a rest parameter count once', () => {
  assert.deepEqual(js('parameters', 'function f(a, b, c, d, e) {}'), [`${FILE}:1 \`f\` takes 5 parameters, at most 4`]);
  assert.deepEqual(js('parameters', 'function f({ a, b, c, d, e }, [g, h] = [], i = j(1, 2), ...rest) {}\nconst k = (a, b, c, d,) => a;'), []);
});

test('JavaScript rule "nesting": five control statements deep is too deep; else if adds no level', () => {
  const five = 'function f() { if (a) { for (;;) { while (b) { switch (c) { case 1: try { g(); } catch { h(); } } } } } }';
  assert.deepEqual(js('nesting', five), [`${FILE}:1 a control statement nested 5 deep, at most 4`]);
  const chain = 'function f() { if (a) { for (;;) { while (b) { if (c) {} else if (d) {} else if (e) {} else {} } } } }';
  assert.deepEqual(js('nesting', chain), []);
});

test('JavaScript rule "branch points": thirteen are too many; an inner function has its own', () => {
  assert.equal(js('branches', `function f(a) {\n${lines(13, '  if (a) g();')}\n}`).length, 1);
  assert.deepEqual(js('branches', `function f(a) {\n${lines(7, '  if (a) g();')}\n  const h = () => {\n${lines(7, '    if (a) g();')}\n  };\n}`), []);
});

test('JavaScript rule "var": found in code, not in strings, comments or property names', () => {
  assert.deepEqual(js('var', 'var a = 1;\nconst b = "var c"; // var d\nconst e = f.var;'), [`${FILE}:1 uses \`var\`; use const or let`]);
});

test('JavaScript rule "== and !=": found in code, not in ===, strings, regular expressions or template text', () => {
  const source = 'if (a == b) {}\nif (a !== b) {}\nconst s = "a != b", r = /a==b/, t = `x == ${a === b}`;';
  assert.deepEqual(js('loose-equality', source), [`${FILE}:1 uses \`==\`; use \`===\``]);
});

test('JavaScript rule "console.log": found in site scripts only, and only as a call of console.log', () => {
  assert.deepEqual(js('console-log', 'console.log(1);'), [`${FILE}:1 calls console.log`]);
  assert.deepEqual(js('console-log', 'console.log(1);', 'build/sample.mjs'), []);
  assert.deepEqual(js('console-log', 'console.error(1);\nconst s = "console.log(1)";'), []);
});

test('JavaScript rule "eval and new Function": found as code, not as properties or words in strings', () => {
  assert.equal(js('eval', 'eval(code);\nconst f = new Function("a", "return a");').length, 2);
  assert.deepEqual(js('eval', 'obj.eval();\nx instanceof Function;\nconst s = "eval(x)";'), []);
});

test('JavaScript rule "to-do notes": found in comments, not in code or strings', () => {
  assert.deepEqual(js('notes', '// TODO: later\nconst s = "TODO";\n/* FIXME */'), [`${FILE}:1 has a TODO note`, `${FILE}:3 has a FIXME note`]);
});

test('JavaScript rule "unused imports": found when the name is not used as code; renamed, default and namespace imports count', () => {
  const source = "import a, { b as c, d } from './x.js';\nimport * as e from './y.js';\nimport './z.js';\nc(e.f, a);\nconst s = 'd';\ng.d();";
  assert.deepEqual(js('unused-imports', source), [`${FILE}:1 imports \`d\` and never uses it`]);
});

test('JavaScript rule "repeated lines": eight identical lines in two places are found, indentation and blank lines aside', () => {
  const eight = Array.from({ length: 8 }, (_, i) => `step${i}(value);`);
  const a = readScript('a.js', `function a() {\n${eight.map((line) => `  ${line}`).join('\n')}\n}`);
  const b = readScript('b.js', `function b() {\n\n${eight.map((line) => `    ${line}`).join('\n\n')}\n}`);
  assert.deepEqual(repeatedLines([a, b]), ['a.js:2-10 and b.js:3-18 are the same lines']);
});

test('JavaScript rule "repeated lines": seven lines, closing brackets and overlapping runs in one file are not', () => {
  const seven = lines(7, '  step(value);');
  assert.deepEqual(repeatedLines([readScript('a.js', `function a() {\n${seven}\n  return 1;\n}`), readScript('b.js', `function b() {\n${seven}\n  return 2;\n}`)]), []);
  assert.deepEqual(repeatedLines([readScript('a.js', `g();\n${lines(8, '}')}`), readScript('b.js', `h();\n${lines(8, '}')}`)]), []);
  assert.deepEqual(repeatedLines([readScript('a.js', lines(9, 'step(value);'))]), []);
});

test('CSS rule "colours": a raw colour outside tokens.css and tokens/<id>.css is found; tokens, strings, comments and names are not colours', () => {
  const source = [
    '.a { color: #fff; }',
    '.b { background: rgb(0 0 0 / 50%); }',
    '.c { border-color: red; }',
    '.d { color: var(--red); content: "#fff"; /* #000 */ }',
    '.e { font-family: Gold, serif; animation: tan 1s; }',
    '.f { width: calc(100% - var(--gold-size)); color: transparent; border-color: currentcolor; }',
  ].join('\n');
  assert.deepEqual(css('colours', source), [
    `${SHEET}:1 \`color\` has the colour #fff; use a token from tokens.css or the project's tokens/<id>.css`,
    `${SHEET}:2 \`background\` has the colour rgb(…); use a token from tokens.css or the project's tokens/<id>.css`,
    `${SHEET}:3 \`border-color\` has the colour red; use a token from tokens.css or the project's tokens/<id>.css`,
  ]);
  assert.deepEqual(css('colours', ':root { --red: #D6231A; }', 'src/styles/tokens.css'), []);
  assert.deepEqual(css('colours', ':root { --mf-teal: #0E5C57; }', 'src/styles/tokens/mocktail-finder.css'), []);
  assert.equal(css('colours', '.x { color: #fff; }', 'src/styles/stories/tokens.css.bak').length, 1, 'only a sheet named tokens.css or in tokens/');
});

test('CSS rule "!important": allowed where it is listed, found anywhere else', () => {
  assert.deepEqual(css('important', '[hidden] { display: none !important; }', 'src/styles/base.css'), []);
  assert.deepEqual(css('important', '[hidden] { display: none !important; }\n.x { color: var(--ink) ! important; }'), [
    `${SHEET}:1 \`display\` in "[hidden]" uses !important; it is not on the list in tests/lib/css-rules.mjs`,
    `${SHEET}:2 \`color\` in ".x" uses !important; it is not on the list in tests/lib/css-rules.mjs`,
  ]);
});

test('CSS rule "id selectors": found in selectors, not in attribute values, strings or colours', () => {
  const source = '#main { margin: 0; }\na[href="#top"] { margin: 0; }\n.x::before { content: "#"; }';
  assert.deepEqual(css('ids', source), [`${SHEET}:1 "#main" selects by id; use a class`]);
});

test('CSS rule "repeated rules": the same rule twice is found; the same selector in another at-rule is not', () => {
  const a = readStyles('a.css', '.x { margin: 0; }\n@media (min-width: 900px) { .x { margin: 0; } }');
  const b = readStyles('b.css', '/* the same */\n.x {\n  margin:   0;\n}');
  assert.deepEqual(repeatedRules([a, b]), ['a.css:1 and b.css:2 are the same rule (".x")']);
});

test('CSS rule "every style sheet can be read": nested rules and open blocks are reported, not half read', () => {
  assert.match(css('readable', '.a { .b { color: var(--ink); } }')[0], /line 1: a rule inside a rule/);
  assert.match(css('readable', '.a { color: var(--ink);')[0], /a block that is never closed/);
  assert.deepEqual(css('readable', '@font-face { font-family: "A"; src: url("a.woff2") format("woff2"); }\n@keyframes k { from { opacity: 0; } }'), []);
});
