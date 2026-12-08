// Every address a rebuilt page points to exists in dist/, and every #anchor exists in its target page.
// Only the contact and fundraising links of src/data, the product links of the stories (the App Store) and the links
// of the case pages' texts (src/data/cases: the app, the competitors it was compared with) lead outside the site.
// One page shows another site in a frame: the CHARON case page, its live concept site (Vlad's decision 7 of step 4).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { elements, find } from '../../build/lib/html-reader.mjs';
import { builtPages, DIST, hosting, readTree, requireDist } from '../lib/site.mjs';
import { site } from '../../src/data/site.mjs';
import { contact } from '../../src/data/contact.mjs';
import { fund } from '../../src/data/about.mjs';
import { stories } from '../../src/data/stories.mjs';
import { LIVE_SITE } from '../../src/data/cases/charon/intro.mjs';

requireDist();

// The only addresses a link may lead to outside the site: Vlad's contacts, the two fundraising pages (src/data) and
// the links of the stories' slides to the products themselves.
const hrefsIn = (value) => (value && typeof value === 'object' ? Object.entries(value).flatMap(([key, item]) => (key === 'href' && typeof item === 'string' ? [item] : hrefsIn(item))) : []);
const productLinks = stories.flatMap((story) => hrefsIn(story.slides).filter((href) => /^https:\/\//.test(href)));
const CASES = path.join(import.meta.dirname, '../../src/data/cases');
const caseModules = readdirSync(CASES, { recursive: true }).filter((file) => file.endsWith('.mjs'));
const caseExports = (await Promise.all(caseModules.map((file) => import(path.join(CASES, file))))).flatMap((module) => Object.values(module));
const caseLinks = caseExports.flatMap((value) => (typeof value === 'string' ? [value] : hrefsIn(value))).filter((href) => /^https:\/\//.test(href));
const OUTSIDE = new Set([`mailto:${contact.email}`, contact.whatsapp, contact.linkedin, contact.github, ...fund.links.flatMap((link) => (typeof link.href === 'string' ? [link.href] : Object.values(link.href))), ...productLinks, ...caseLinks]);

const URL_ATTRIBUTES = ['href', 'src', 'poster', 'data-full', 'data-track'];

function references(root) {
  const out = [];
  for (const node of elements(root)) {
    for (const attr of URL_ATTRIBUTES) if (attr in node.attrs) out.push({ node, attr, value: node.attrs[attr] });
    if (node.tag === 'meta' && /^(og:url|og:image|twitter:image)$/.test(node.attrs.property || node.attrs.name || '')) out.push({ node, attr: 'content', value: node.attrs.content });
  }
  return out;
}

/** The file in dist/ an address leads to, or null. Addresses on the site's own origin count as local. */
function targetFile(value, fromUrl) {
  const local = value.startsWith(site.origin) ? value.slice(site.origin.length) || '/' : value;
  const url = new URL(local, `http://site${fromUrl}`);
  if (url.host !== 'site') return { external: true };
  let file = path.join(DIST, decodeURIComponent(url.pathname));
  if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, 'index.html');
  return { file, hash: decodeURIComponent(url.hash.slice(1)) };
}

for (const built of builtPages) {
  test(`${built.url}: every link, script, style sheet and image resolves`, () => {
    for (const { node, attr, value } of references(readTree(built.file))) {
      if (node.tag === 'a' && attr === 'href' && OUTSIDE.has(value)) continue;
      if (node.tag === 'iframe' && attr === 'src' && built.id === 'charon' && value === LIVE_SITE) continue;
      const target = targetFile(value, built.url);
      assert.ok(!target.external, `<${node.tag}> ${attr}="${value}" leaves the site and is not a contact or fundraising link of src/data`);
      assert.ok(existsSync(target.file), `<${node.tag}> ${attr}="${value}" points to a missing file`);
      if (!target.hash || !target.file.endsWith('.html')) continue;
      const page = readTree(path.relative(DIST, target.file));
      assert.ok(find(page, (el) => el.attrs.id === target.hash), `<${node.tag}> ${attr}="${value}": no element with id="${target.hash}" in the target page`);
    }
  });
}

// The frame runs the live site's scripts and lets its links open a new tab; it cannot keep a cookie or storage (no
// allow-same-origin), send a form or move this page. It loads when it nears the screen and has a name in the page's
// language. The policy of vercel.json lets exactly this host into a frame (tests/unit/hosting.test.mjs).
test('only the CHARON case page has a frame: its live site, sandboxed, lazy and named', () => {
  for (const built of builtPages) {
    const frames = elements(readTree(built.file)).filter((node) => node.tag === 'iframe');
    if (built.id !== 'charon') { assert.equal(frames.length, 0, `${built.url} has a frame`); continue; }
    assert.equal(frames.length, 1, built.url);
    const [{ attrs }] = frames;
    assert.equal(attrs.src, LIVE_SITE);
    assert.ok(hosting.headers.some((rule) => rule.headers.some((header) => header.key === 'Content-Security-Policy' && header.value.includes(`frame-src ${new URL(LIVE_SITE).origin};`))), 'the policy names the frame\'s host');
    assert.deepEqual(attrs.sandbox.split(' ').sort(), ['allow-popups', 'allow-popups-to-escape-sandbox', 'allow-scripts']);
    assert.equal(attrs.loading, 'lazy');
    assert.ok(attrs.title.trim(), 'the frame has a name');
    assert.equal(/[А-Яа-яІіЇїЄєҐґ]/.test(attrs.title), built.lang === 'uk', `the frame's name is in the page's language: ${attrs.title}`);
  }
});
