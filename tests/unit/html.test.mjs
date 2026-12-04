import { test } from 'node:test';
import assert from 'node:assert/strict';
import { html, esc, attrs, lines, SafeHtml } from '../../build/lib/html.mjs';
import { layout } from '../../src/components/layout.mjs';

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

test('layout() refuses an indexable page without a description, and accepts a noindex page without one', () => {
  const ctx = {
    lang: 'uk', page: { id: 'demo' }, path: '/uk/demo.html', t: (value) => value.uk, absolute: (pathname) => `https://example.com${pathname}`,
    alternates: [{ lang: 'uk', path: '/uk/demo.html' }], softPages: ['/demo.html'], assets: { css: '/a.css', boot: '/b.js', entry: '/e.js', preload: [] },
    image: () => ({ width: 1200, height: 630 }),
  };
  assert.throws(() => layout({ ctx, title: 'Демо', body: '' }), /Page "demo" \(uk\) has no description/);
  assert.match(String(layout({ ctx, title: 'Демо', description: 'Опис', body: '' })), /<meta name="description" content="Опис">/);
  assert.doesNotMatch(String(layout({ ctx, title: '404', indexable: false, robots: 'noindex', body: '' })), /name="description"/);
});

test('layout(): link previews take the page\'s shorter texts when it has them, and structured data is one escaped block', () => {
  const ctx = {
    lang: 'en', page: { id: 'demo' }, path: '/demo.html', t: (value) => value.en, absolute: (pathname) => `https://example.com${pathname}`,
    alternates: [{ lang: 'en', path: '/demo.html' }], softPages: ['/demo.html'], assets: { css: '/a.css', boot: '/b.js', entry: '/e.js', preload: [] },
    image: () => ({ width: 1200, height: 630 }),
  };
  const plain = String(layout({ ctx, title: 'Demo', description: 'Long text', body: '' }));
  assert.match(plain, /<meta property="og:description" content="Long text">/);
  assert.match(plain, /<meta name="twitter:description" content="Long text">/);
  assert.doesNotMatch(plain, /ld\+json/);
  const rich = String(layout({ ctx, title: 'Demo', description: 'Long text', share: { description: 'Shorter', card: 'Short' }, structured: { name: '</script><b>' }, body: '' }));
  assert.match(rich, /<meta name="description" content="Long text">/);
  assert.match(rich, /<meta property="og:description" content="Shorter">/);
  assert.match(rich, /<meta name="twitter:description" content="Short">/);
  assert.ok(rich.includes('<script type="application/ld+json">{"name":"\\u003c/script>\\u003cb>"}</script>'), 'no "<" inside the block');
});

test('lines() joins escaped lines with <br>', () => {
  assert.equal(String(lines(['Tom & Jerry', 'asked for'])), 'Tom &amp; Jerry<br>asked for');
});
