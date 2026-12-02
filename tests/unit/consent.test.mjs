// The analytics answer as kept in localStorage (src/scripts/consent/choice.js), and what the build gives the
// legacy pages (build/lib/legacy-kit.mjs).

import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { legacyLoader, scopeTokens } from '../../build/lib/legacy-kit.mjs';
import { readChoice, saveChoice } from '../../src/scripts/consent/choice.js';
import { ROOT } from '../lib/site.mjs';

const DAY = 24 * 60 * 60 * 1000;
const NOW = Date.parse('2026-12-02T12:00:00.000Z');

/** A localStorage stand-in; `blocked` makes every access throw, as a browser with storage switched off does. */
function useStorage({ blocked = false } = {}) {
  const items = new Map();
  const guard = () => { if (blocked) throw new Error('SecurityError'); };
  const storage = {
    getItem: (key) => { guard(); return items.has(key) ? items.get(key) : null; },
    setItem: (key, value) => { guard(); items.set(key, String(value)); },
  };
  Object.defineProperty(globalThis, 'localStorage', { value: storage, configurable: true, writable: true });
  return items;
}
const keep = (items, value) => items.set('vf-consent', JSON.stringify(value));
const daysAgo = (days) => new Date(NOW - days * DAY).toISOString();

beforeEach(() => useStorage());

test('no answer yet reads as "none"', () => {
  assert.equal(readChoice(NOW), 'none');
});

test('an answer is kept with its time, as { choice, at }, and read back', () => {
  const items = useStorage();
  assert.equal(saveChoice('denied', new Date(NOW)), true);
  assert.deepEqual(JSON.parse(items.get('vf-consent')), { choice: 'denied', at: '2026-12-02T12:00:00.000Z' });
  assert.equal(readChoice(NOW), 'denied');
  saveChoice('granted', new Date(NOW));
  assert.equal(readChoice(NOW), 'granted');
});

test('an answer is valid for 183 days', () => {
  const items = useStorage();
  keep(items, { choice: 'granted', at: daysAgo(182) });
  assert.equal(readChoice(NOW), 'granted');
  keep(items, { choice: 'granted', at: new Date(NOW - 183 * DAY + 1000).toISOString() });
  assert.equal(readChoice(NOW), 'granted', 'a second before the end');
  keep(items, { choice: 'granted', at: daysAgo(183) });
  assert.equal(readChoice(NOW), 'none', 'on day 183 the banner asks again');
  keep(items, { choice: 'denied', at: daysAgo(400) });
  assert.equal(readChoice(NOW), 'none');
});

test('anything else reads as no answer: a bad choice, a bad time, a time far ahead, broken JSON', () => {
  const items = useStorage();
  for (const value of [{ choice: 'maybe', at: daysAgo(1) }, { choice: 'granted', at: 'yesterday' }, { choice: 'granted', at: daysAgo(-30) }, { choice: 'granted' }, null, 'granted']) {
    keep(items, value);
    assert.equal(readChoice(NOW), 'none', JSON.stringify(value));
  }
  items.set('vf-consent', '{not json');
  assert.equal(readChoice(NOW), 'none');
  assert.equal(saveChoice('maybe', new Date(NOW)), false, 'only "granted" or "denied" are kept');
});

test('blocked storage reads as "blocked" and keeps nothing', () => {
  useStorage({ blocked: true });
  assert.equal(readChoice(NOW), 'blocked');
  assert.equal(saveChoice('granted', new Date(NOW)), false);
});

test('scopeTokens() gives the tokens to the kit only, light and dark', () => {
  const css = scopeTokens(readFileSync(path.join(ROOT, 'src/styles/tokens.css'), 'utf8'));
  assert.ok(!css.includes(':root'), 'nothing on the legacy page\'s own root');
  assert.ok(css.includes('.vf-kit {'));
  assert.ok(css.includes('.vf-kit[data-theme="dark"], [data-theme="dark"] .vf-kit {'));
  assert.throws(() => scopeTokens('body { color: red; }'), /were not found/);
});

test('legacyLoader() adds the settings once, then imports the entry module', () => {
  const code = legacyLoader({ settings: { 'vf-clarity': 'https://www.clarity.ms/tag/x' }, entry: '/assets/site/js/legacy.0123456789.js' });
  assert.match(code, /if \(window\.__vfKit\) return;/);
  assert.ok(code.includes('{"vf-clarity":"https://www.clarity.ms/tag/x"}'));
  assert.ok(code.includes('import("/assets/site/js/legacy.0123456789.js");'));
});
