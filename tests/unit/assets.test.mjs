import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { bundleCss, fingerprint, hashedName, importsOf, lazyImportsOf, moduleGraph, publishModules, rewriteImports, squeezeCss, squeezeJs, staticClosure } from '../../build/lib/assets.mjs';

test('fingerprint() is 10 hex characters and follows the content', () => {
  assert.match(fingerprint('a'), /^[0-9a-f]{10}$/);
  assert.equal(fingerprint('a'), fingerprint('a'));
  assert.notEqual(fingerprint('a'), fingerprint('b'));
});

test('hashedName() puts the hash before the extension', () => {
  assert.match(hashedName('src/scripts/features/viewer.js', 'x'), /^viewer\.[0-9a-f]{10}\.js$/);
});

test('squeezeCss() drops comments, indentation and empty lines, and nothing else', () => {
  const css = '/* header */\n.a {\n  color: red; /* why */\n\n  margin: 0 auto;\n}\n';
  assert.equal(squeezeCss(css), '.a {\ncolor: red;\nmargin: 0 auto;\n}\n');
});

test('squeezeJs() drops whole-line comments, indentation and empty lines, and keeps every line of code', () => {
  const code = "// Header\n/**\n * Doc block\n */\nexport function a() {\n  // why\n  const url = 'https://x/y'; // stays\n\n  return url; /* stays */\n}\n/* one line */\n";
  assert.equal(squeezeJs(code), "export function a() {\nconst url = 'https://x/y'; // stays\nreturn url; /* stays */\n}\n");
});

test('squeezeJs() leaves a file alone when a template literal spans lines', () => {
  const code = 'const text = `first\n  // not a comment\nlast`;\n';
  assert.equal(squeezeJs(code), code);
  assert.equal(squeezeJs('const a = `one ${b} line`;\n  // gone\n'), 'const a = `one ${b} line`;\n');
});

test('bundleCss() joins files in the given order', () => {
  const files = { 'a.css': '.a{}', 'b.css': '.b{}' };
  assert.equal(bundleCss(['b.css', 'a.css'], (file) => files[file]), '.b{}\n.a{}\n');
});

test('importsOf() finds relative imports and re-exports, not other strings', () => {
  const code = "import { init } from '../features/theme.js';\nimport './side.js';\nexport { x } from \"./x.js\";\nconst s = 'import y from \"./no.js\"';\nimport fs from 'node:fs';\n";
  assert.deepEqual(importsOf(code), ['../features/theme.js', './side.js', './x.js']);
});

test('rewriteImports() changes only the path', () => {
  const code = "import { init as theme } from '../features/theme.js';\n";
  assert.equal(rewriteImports(code, () => './theme.abc.js'), "import { init as theme } from './theme.abc.js';\n");
});

const files = {
  '/src/pages/art.js': "import { a } from '../features/a.js';\nimport { b } from '../features/b.js';\na(); b();\n",
  '/src/features/a.js': "import { shared } from './shared.js';\nexport const a = () => shared;\n",
  '/src/features/b.js': "import { shared } from './shared.js';\nexport const b = () => shared;\n",
  '/src/features/shared.js': 'export const shared = 1;\n',
};
const read = (file) => files[file.split(path.sep).join('/')];

test('moduleGraph() lists every module once, after the modules it imports', () => {
  const order = moduleGraph('/src/pages/art.js', read).map((mod) => path.basename(mod.file));
  assert.deepEqual(order, ['shared.js', 'a.js', 'b.js', 'art.js']);
});

test('moduleGraph() reports an import cycle', () => {
  const loop = { '/x.js': "import './y.js';", '/y.js': "import './x.js';" };
  assert.throws(() => moduleGraph('/x.js', (file) => loop[file.split(path.sep).join('/')]), /Import cycle/);
});

test('publishModules() hashes every module and points imports at the hashed names', () => {
  const published = publishModules(moduleGraph('/src/pages/art.js', read));
  const byName = Object.fromEntries(published.map((mod) => [path.basename(mod.file), mod]));
  assert.match(byName['art.js'].code, new RegExp(`from './${byName['a.js'].name.replace('.', '\\.')}'`));
  assert.match(byName['a.js'].code, new RegExp(`from './${byName['shared.js'].name.replace('.', '\\.')}'`));
  assert.ok(published.every((mod) => /\.[0-9a-f]{10}\.js$/.test(mod.name)));
});

test('a change in a shared module changes the names of everything that imports it', () => {
  const before = publishModules(moduleGraph('/src/pages/art.js', read)).map((mod) => mod.name);
  const changed = { ...files, '/src/features/shared.js': 'export const shared = 2;\n' };
  const after = publishModules(moduleGraph('/src/pages/art.js', (file) => changed[file.split(path.sep).join('/')])).map((mod) => mod.name);
  assert.ok(before.every((name, i) => name !== after[i]));
});

test('publishModules() refuses two modules with the same file name', () => {
  const twins = { '/p.js': "import './a/x.js';\nimport './b/x.js';", '/a/x.js': '1', '/b/x.js': '2' };
  assert.throws(() => publishModules(moduleGraph('/p.js', (file) => twins[file.split(path.sep).join('/')])), /both called x\.js/);
});

const lazily = {
  '/s/entry.js': "import { a } from './a.js';\nimport('./later.js').then((later) => later.run(a));\n",
  '/s/a.js': 'export const a = 1;\n',
  '/s/later.js': "import { a } from './a.js';\nexport const run = () => a;\n",
};
const readLazily = (file) => lazily[file.split(path.sep).join('/')];

test('lazyImportsOf() finds import() calls, which importsOf() leaves out', () => {
  const code = "import { a } from './a.js';\nimport('./b.js').then(run);\nconst c = () => import(\"../c.js\");\n";
  assert.deepEqual(importsOf(code), ['./a.js']);
  assert.deepEqual(lazyImportsOf(code), ['./b.js', '../c.js']);
  assert.equal(rewriteImports(code, (spec) => spec.replace('.js', '.0123456789.js')), "import { a } from './a.0123456789.js';\nimport('./b.0123456789.js').then(run);\nconst c = () => import(\"../c.0123456789.js\");\n");
});

test('moduleGraph() follows lazy imports; staticClosure() is what must load before the entry runs', () => {
  const graph = moduleGraph('/s/entry.js', readLazily);
  assert.deepEqual(graph.map((mod) => path.basename(mod.file)), ['a.js', 'later.js', 'entry.js']);
  assert.deepEqual([...staticClosure(graph, '/s/entry.js')].map((file) => path.basename(file)).sort(), ['a.js', 'entry.js']);
  const published = Object.fromEntries(publishModules(graph).map((mod) => [path.basename(mod.file), mod]));
  assert.ok(published['entry.js'].code.includes(`import('./${published['later.js'].name}')`));
});

test('moduleGraph() reports an import cycle through a lazy import', () => {
  const loop = { '/x.js': "import('./y.js');", '/y.js': "import './x.js';" };
  assert.throws(() => moduleGraph('/x.js', (file) => loop[file.split(path.sep).join('/')]), /Import cycle/);
});

test('publishModules() publishes a shared .mjs module (a component, data) as .js', () => {
  const shared = { '/s/page.js': "import { panel } from '../components/panel.mjs';\n", '/components/panel.mjs': 'export const panel = 1;\n' };
  const published = publishModules(moduleGraph('/s/page.js', (file) => shared[file.split(path.sep).join('/')]));
  assert.match(published[0].name, /^panel\.[0-9a-f]{10}\.js$/);
  assert.ok(published[1].code.includes(`from './${published[0].name}'`));
});
