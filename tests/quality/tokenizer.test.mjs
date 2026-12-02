// The tokenizer and the function measures behind the code quality checks, on small samples whose answer is known.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tokenize } from '../lib/js-tokens.mjs';
import { measureFunctions } from '../lib/js-functions.mjs';

const code = (source) => tokenize(source).tokens.filter((token) => token.type !== 'comment');
const measure = (source) => measureFunctions(code(source)).functions;
const slashes = (source) => tokenize(source).tokens.filter((token) => token.value.startsWith('/')).map((token) => token.type);

test('tokenizer: strings, comments and regular expressions are told apart from code', () => {
  const source = 'const a = "x == y // no comment"; // var b = 1;\nconst r = /[/]== /g; /* eval( */';
  assert.deepEqual(tokenize(source).tokens.map((token) => token.type), [
    'name', 'name', 'punct', 'string', 'punct', 'comment', 'name', 'name', 'punct', 'regex', 'punct', 'comment',
  ]);
});

test('tokenizer: a slash after a value divides; after an operator or a keyword it starts a regular expression', () => {
  assert.deepEqual(slashes('x = a / b / c'), ['punct', 'punct']);
  assert.deepEqual(slashes('x = (a) / 2 + list[0] / 3'), ['punct', 'punct']);
  assert.deepEqual(slashes('return /x/.test(s)'), ['regex']);
  assert.deepEqual(slashes('f(/x/g, a ? /y/ : /z/)'), ['regex', 'regex', 'regex']);
});

test('tokenizer: code inside ${…} of a template literal is code, its text is not', () => {
  const { tokens } = tokenize('const t = `a == b ${x === `in ${y}` ? 1 : 2} c`;');
  assert.deepEqual(tokens.filter((token) => token.type === 'punct').map((token) => token.value), ['=', '===', '?', ':', ';']);
  assert.deepEqual(tokens.filter((token) => token.type === 'name').map((token) => token.value), ['const', 't', 'x', 'y']);
  assert.deepEqual(tokens.filter((token) => token.type === 'template').map((token) => [token.opens, token.closes]), [
    [true, false], [true, false], [false, true], [false, true],
  ]);
});

test('tokenizer: lines are counted through strings, templates and comments', () => {
  const { tokens } = tokenize('a\n`x\ny`\n/* 1\n2 */ b');
  assert.deepEqual(tokens.map((token) => [token.value[0], token.line]), [['a', 1], ['`', 2], ['/', 4], ['b', 5]]);
});

test('tokenizer: "?." before a digit is a conditional and a number', () => {
  assert.deepEqual(code('a?.5:1').map((token) => token.value), ['a', '?', '.5', ':', '1']);
});

test('tokenizer: what it cannot read is reported, not guessed', () => {
  assert.equal(tokenize('const a = "open;\n').error, 'line 1: a string that never ends');
  assert.match(tokenize('const a = `open').error, /a template literal that never ends/);
  assert.match(tokenize('/* open').error, /a comment that never ends/);
  assert.match(tokenize('f(').error, /never closed/);
  assert.equal(tokenize('#!/usr/bin/env node\nx').error, null);
});

test('functions: found with their names, first line, length and parameters', () => {
  const functions = measure([
    'function one(a, { b, c } = {}, [d] = [], ...rest) {',
    '  return a;',
    '}',
    'const two = async (x = f(1, 2)) => x;',
    'const three = y => y * 2;',
    'const o = { four(a, b) { return a; }, get five() { return 5; } };',
    'class C { six() {} }',
  ].join('\n'));
  assert.deepEqual(functions.map((fn) => [fn.name, fn.line, fn.lines, fn.params]), [
    ['one', 1, 3, 4], ['two', 4, 1, 1], ['three', 5, 1, 1], ['four', 6, 1, 2], ['five', 6, 1, 0], ['six', 7, 1, 0],
  ]);
});

test('functions: an arrow function with an expression body ends where the expression ends', () => {
  const functions = measure('const a = items.map((x) => x + 1).filter((y) => y > 2);\nconst b = () =>\n  value\nconst c = 1;');
  assert.deepEqual(functions.map((fn) => [fn.name, fn.lines]), [[null, 1], [null, 1], ['b', 2]]);
});

test('functions: branch points and nesting belong to the function they are written in; else if adds no level', () => {
  const [outer, inner] = measure([
    'function outer(a) {',
    '  if (a && b) {',
    '    for (const x of a) {',
    '      while (x) {',
    '        if (y) { z(); } else if (w) { v(); } else { u(); }',
    '      }',
    '    }',
    '  }',
    '  return a ? () => { if (q) { if (r) { if (s) { if (t) { if (p) {} } } } } } : null;',
    '}',
  ].join('\n'));
  assert.deepEqual([outer.branches, outer.nesting.depth, outer.nesting.line], [7, 4, 5]);
  assert.deepEqual([inner.branches, inner.nesting.depth, inner.nesting.line], [5, 5, 9]);
});

test('functions: a body without braces nests like one with braces', () => {
  const [fn] = measure('function f(a) {\n  for (const x of a)\n    if (x)\n      while (x) x--;\n}');
  assert.deepEqual([fn.nesting.depth, fn.nesting.line], [3, 4]);
});

test('functions: control statements outside every function are measured too', () => {
  assert.equal(measureFunctions(code('if (a) { if (b) { if (c) { if (d) { if (e) {} } } } }')).topNesting.depth, 5);
});
