import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { LANGS, missingLanguages, pagePath, pick } from '../../build/lib/i18n.mjs';
import { ROOT } from '../lib/site.mjs';

test('pick() returns the text of a language and throws when it is missing', () => {
  assert.equal(pick({ en: 'Back', uk: 'Назад' }, 'uk'), 'Назад');
  assert.throws(() => pick({ en: 'Back' }, 'uk'), /no "uk"/);
  assert.throws(() => pick('Back', 'en'));
});

test('missingLanguages() finds a text without a language, at any depth', () => {
  const data = { title: { en: 'A', uk: 'Б' }, list: [{ label: { en: 'Only English' } }], deep: { text: { en: 'A', uk: '  ' } } };
  assert.deepEqual(missingLanguages(data, 'page'), ['page.list[0].label: no "uk"', 'page.deep.text: no "uk"']);
});

test('missingLanguages() accepts lists of lines and rejects empty ones', () => {
  assert.deepEqual(missingLanguages({ h: { en: ['a', 'b'], uk: ['а', 'б'] } }), []);
  assert.deepEqual(missingLanguages({ h: { en: ['a'], uk: [] } }, 'x'), ['x.h: no "uk"']);
});

test('pagePath() keeps English addresses and puts Ukrainian under /uk/', () => {
  assert.equal(pagePath('art.html', 'en'), '/art.html');
  assert.equal(pagePath('art.html', 'uk'), '/uk/art.html');
  assert.equal(pagePath('index.html', 'en'), '/');
  assert.equal(pagePath('index.html', 'uk'), '/uk/');
});

test('every text in src/data has every language', async () => {
  const dir = path.join(ROOT, 'src/data');
  for (const name of readdirSync(dir).filter((file) => file.endsWith('.mjs'))) {
    const module = await import(pathToFileURL(path.join(dir, name)).href);
    assert.deepEqual(missingLanguages({ ...module }, name), []);
  }
  assert.deepEqual(LANGS.map((lang) => lang.code), ['en', 'uk']);
});
