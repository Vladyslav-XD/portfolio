import { test } from 'node:test';
import assert from 'node:assert/strict';
import { closest, decodeEntities, elements, find, findAll, hasClass, parseHtml, textOf } from '../../build/lib/html-reader.mjs';

const page = `<!doctype html>
<html lang="en"><head><title>T &amp; T</title><style>a > b { color: red }</style></head>
<body><!-- note --><nav aria-label="Menu"><a class="x y" href="/a?b=1&amp;c=2">One <span aria-hidden="true">→</span></a></nav>
<main id="main"><h1>Paintings<br>nobody</h1><img src="a.webp" alt="" width=10 height='20'><p hidden>gone</p>
<button type="button" disabled>Go<span class="u-sr-only"> now</span></button><script>if (a < b) { x = "</p>"; }</script></main></body></html>`;

test('parseHtml() builds the tree and reads attributes in all three quoting styles', () => {
  const root = parseHtml(page);
  const img = find(root, (node) => node.tag === 'img');
  assert.deepEqual(img.attrs, { src: 'a.webp', alt: '', width: '10', height: '20' });
  assert.equal(find(root, (node) => node.tag === 'html').attrs.lang, 'en');
  assert.equal(find(root, (node) => node.tag === 'button').attrs.disabled, '');
});

test('parseHtml() decodes entities in text and attributes', () => {
  const root = parseHtml(page);
  assert.equal(textOf(find(root, (node) => node.tag === 'title')), 'T & T');
  assert.equal(find(root, (node) => node.tag === 'a').attrs.href, '/a?b=1&c=2');
  assert.equal(decodeEntities('&lt;&#8212;&#x2014;&nope;'), '<——&nope;');
});

test('parseHtml() keeps script and style content as raw text and skips comments', () => {
  const root = parseHtml(page);
  assert.equal(find(root, (node) => node.tag === 'script').children[0].text, 'if (a < b) { x = "</p>"; }');
  assert.equal(findAll(root, (node) => node.tag === 'p').length, 1);
  assert.ok(!textOf(root).includes('note'));
});

test('parseHtml() nests elements and does not nest void ones', () => {
  const root = parseHtml(page);
  const main = find(root, (node) => node.attrs.id === 'main');
  assert.deepEqual(main.children.filter((node) => node.type === 'element').map((node) => node.tag), ['h1', 'img', 'p', 'button', 'script']);
  assert.equal(closest(find(root, (node) => node.tag === 'span'), (node) => node.tag === 'nav').attrs['aria-label'], 'Menu');
});

test('textOf() collapses white space and can leave out hidden, aria-hidden and screen-reader-only text', () => {
  const root = parseHtml(page);
  const link = find(root, (node) => node.tag === 'a');
  const button = find(root, (node) => node.tag === 'button');
  assert.equal(textOf(link), 'One →');
  assert.equal(textOf(link, { skipHidden: true, forReaders: true }), 'One');
  assert.equal(textOf(button), 'Go now');
  assert.equal(textOf(button, { visibleOnly: true }), 'Go');
  assert.equal(textOf(find(root, (node) => node.tag === 'h1')), 'Paintings nobody');
  assert.ok(!textOf(find(root, (node) => node.tag === 'main'), { skipHidden: true }).includes('gone'));
});

test('hasClass() and elements() work on the parsed tree', () => {
  const root = parseHtml(page);
  assert.ok(hasClass(find(root, (node) => node.tag === 'a'), 'y'));
  assert.ok(!hasClass(find(root, (node) => node.tag === 'a'), 'xy'));
  assert.equal(elements(root)[0].tag, 'html');
});

test('parseHtml() survives a stray end tag and an unclosed element', () => {
  const root = parseHtml('<div><p>one</span><p>two</div><b>three');
  assert.equal(textOf(root), 'onetwothree');
});
