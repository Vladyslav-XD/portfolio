// The rule of the monthly check for what Clarity sends after "Don't allow" (tests/lib/clarity.mjs), held to examples
// in the two forms Chrome reports: a gzipped regular upload and a plain last one.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gzipSync } from 'node:zlib';
import { brokenAfterAnswer, isStoppedUpload, isUpload, readUpload } from '../lib/clarity.mjs';

const envelope = (end) => ['0.8.77', 3, 1764892800000, 1300, 'project', 'user', 'session', 1, 0, end, 0, 'https://example.test/'];
const body = (end, events) => JSON.stringify({ e: envelope(end), a: events.slice(0, 1), p: events.slice(1) });
const entries = (bytes) => ({ postDataEntries: [{ bytes: bytes.subarray(0, 7).toString('base64') }, { bytes: bytes.subarray(7).toString('base64') }] });
const regular = (events, at = 2) => ({ at, ...readUpload(entries(gzipSync(body(0, events)))) });
const last = (events, at = 4) => ({ at, ...readUpload({ postData: body(1, events) }) });
// On Clarity's clock: a scroll and a move before the click at 1200, then what its stop writes.
const BEFORE = [[900, 10, 0, 250], [1100, 12, 300, 300]];
const CLICK = [1200, 9, 41, 10, 10];
const CLOSING = [[1201, 34, 'C_IS', ['0']], [1201, 0, 2, 37088], [1202, 1, 4, ['f.clarity.ms']], [1203, 4, 1, 1280], [1206, 36, 6, [162, 0]]];

test('readUpload() reads a gzipped upload in pieces and a plain last one; isUpload() knows their address', () => {
  assert.deepEqual(regular(BEFORE), { at: 2, last: false, events: [{ time: 900, type: 10, text: '[900,10,0,250]' }, { time: 1100, type: 12, text: '[1100,12,300,300]' }] });
  assert.deepEqual(last([CLICK]), { at: 4, last: true, events: [{ time: 1200, type: 9, text: '[1200,9,41,10,10]' }] });
  assert.equal(isUpload('https://i.clarity.ms/collect'), true);
  assert.equal(isUpload('https://www.clarity.ms/tag/abc'), false);
  assert.equal(isUpload('https://region1.google-analytics.com/g/collect'), false);
});

test('readUpload() says why it cannot read: no body, not JSON, another format', () => {
  assert.deepEqual(readUpload({}), { unread: 'Chrome reported no body' });
  assert.match(readUpload({ postData: 'not json' }).unread, /JSON/);
  assert.deepEqual(readUpload({ postData: JSON.stringify({ e: [1, 2], a: [] }) }), { unread: 'not the format this test knows' });
  assert.deepEqual(readUpload({ postData: JSON.stringify({ e: envelope(1), a: [['soon', 9]] }) }), { unread: 'not the format this test knows' });
});

test('after "Don\'t allow": nothing, the last upload alone, or a regular one from before the answer and the last one', () => {
  assert.deepEqual(brokenAfterAnswer([], 0), []);
  assert.deepEqual(brokenAfterAnswer([last([...BEFORE, CLICK, ...CLOSING])], 0), []);
  assert.deepEqual(brokenAfterAnswer([regular(BEFORE), last([CLICK, ...CLOSING])], 0), []);
  assert.deepEqual(brokenAfterAnswer([last([CLICK, [1200, 8, 1280, 900]], 1000)], 0), [], 'a record of the same millisecond as the click, in the first second');
});

test('after "Don\'t allow": what the visitor did after the click is named, in the last upload and in a regular one', () => {
  assert.deepEqual(brokenAfterAnswer([last([CLICK, [1201, 6, 'ARTICLE'], ...CLOSING, [1260, 12, 5, 5]])], 0), [
    'the last upload 4 ms after the answer holds what was recorded after the click: type 6 1 ms after the click [1201,6,"ARTICLE"], type 12 60 ms after the click [1260,12,5,5]',
  ]);
  assert.deepEqual(brokenAfterAnswer([regular([...BEFORE, [1201, 0, 2, 5]]), last([CLICK])], 0), [
    'a regular upload 2 ms after the answer holds what was recorded after the click: type 0 1 ms after the click [1201,0,2,5]',
  ]);
});

test('after "Don\'t allow": a third upload, a late one, an unread one and a missing click are named', () => {
  const three = brokenAfterAnswer([regular(BEFORE, 1), regular(BEFORE, 2), last([CLICK], 3)], 0);
  assert.deepEqual(three, ['more than one regular and one last upload: a regular upload 1 ms after the answer, a regular upload 2 ms after the answer, the last upload 3 ms after the answer']);
  assert.deepEqual(brokenAfterAnswer([last([CLICK], 5200)], 4000), ['the last upload 1200 ms after the answer, later than 1000 ms']);
  assert.deepEqual(brokenAfterAnswer([{ at: 9, ...readUpload({}) }], 0), ['an upload 9 ms after the answer could not be read: Chrome reported no body']);
  const noClick = 'no last upload with the click on "Don\'t allow" in it, so no event can be placed before or after the answer';
  assert.deepEqual(brokenAfterAnswer([regular(BEFORE)], 0), [noClick]);
  assert.deepEqual(brokenAfterAnswer([last(BEFORE)], 0), [noClick]);
});

test("isStoppedUpload() accepts Clarity's own exception of an upload its stop caught, and no other console note", () => {
  const text = "TypeError: Cannot read properties of null (reading 'sequence')";
  assert.equal(isStoppedUpload(`exception: Uncaught (in promise) ${text}`), true, 'as GitHub\'s runner reported it on 8 Dec 2026');
  assert.equal(isStoppedUpload(`exception: Uncaught (in promise) ${text} (https://scripts.clarity.ms/0.8.82-beta/clarity.js)`), true);
  assert.equal(isStoppedUpload(`exception: ${text}\n    at Nr (https://scripts.clarity.ms/0.8.82-beta/clarity.js:2:41077)\n    at https://scripts.clarity.ms/0.8.82-beta/clarity.js:2:40911`), true);
  assert.equal(isStoppedUpload(`exception: ${text}\n    at send (https://example.test/assets/js/site.3f2a.js:1:120)`), false, 'thrown by a script of the site');
  assert.equal(isStoppedUpload(`exception: Uncaught (in promise) ${text} (https://www.googletagmanager.com/gtag/js)`), false, 'thrown by another service');
  assert.equal(isStoppedUpload("exception: Uncaught (in promise) TypeError: Cannot read properties of null (reading 'start')"), false, 'another property');
  assert.equal(isStoppedUpload(`console.error: ${text}`), false, 'not an exception');
});
