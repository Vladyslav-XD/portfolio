import { test } from 'node:test';
import assert from 'node:assert/strict';
import { html, esc, attrs, lines, SafeHtml } from '../../build/lib/html.mjs';

test('esc() escapes the five characters that matter in HTML', () => {
  assert.equal(esc(`<a href="x">Tom & 'Jerry'</a>`), '&lt;a href=&quot;x&quot;&gt;Tom &amp; &#39;Jerry&#39;&lt;/a&gt;');
});

test('html`` escapes every interpolated value', () => {
  const out = html`<p title="${'"quoted"'}">${'<script>alert(1)</script>'}</p>`;
  assert.ok(out instanceof SafeHtml);
  assert.equal(String(out), '<p title="&quot;quoted&quot;">&lt;script&gt;alert(1)&lt;/script&gt;</p>');
});

test('html`` inserts nested html`` as it is, joins arrays and skips empty values', () => {
  const item = (text) => html`<li>${text}</li>`;
  const out = html`<ul>${['a & b', 'c'].map(item)}${null}${undefined}${false}</ul>`;
  assert.equal(String(out), '<ul><li>a &amp; b</li><li>c</li></ul>');
});

test('html`` prints numbers and zero', () => {
  assert.equal(String(html`<img width="${0}" height="${12}">`), '<img width="0" height="12">');
});

test('attrs() prints values, bare names for true and nothing for false, null and undefined', () => {
  assert.equal(String(attrs({ id: 'a"b', hidden: true, disabled: false, title: null, lang: undefined })), ' id="a&quot;b" hidden');
});

test('attrs() refuses a name that could break out of the tag', () => {
  assert.throws(() => attrs({ 'x onload=alert(1)': 'y' }), /bad attribute name/);
});

test('lines() joins escaped lines with <br>', () => {
  assert.equal(String(lines(['Tom & Jerry', 'asked for'])), 'Tom &amp; Jerry<br>asked for');
});
