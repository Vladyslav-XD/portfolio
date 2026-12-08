// Static checks on every rebuilt page in dist/, in every language.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { closest, elements, find, findAll, hasClass, textOf } from '../../build/lib/html-reader.mjs';
import { LANGS, pagePath } from '../../build/lib/i18n.mjs';
import { accessibleName, isShown, nameContainsLabel, visibleLabel } from '../lib/a11y.mjs';
import { builtPages, readDist, readTree, requireDist } from '../lib/site.mjs';
import { site } from '../../src/data/site.mjs';
import { home } from '../../src/data/home.mjs';

requireDist();

// Pages with shorter texts of their own for link previews: Open Graph, then the X card.
const PREVIEWS = { home: { og: home.shareDescription, card: home.cardDescription } };

const isControl = (node) => node.tag === 'button' || (node.tag === 'a' && 'href' in node.attrs);
const describe = (node) => `<${node.tag}${node.attrs.class ? ` class="${node.attrs.class}"` : ''}>`;

for (const built of builtPages) {
  const name = `${built.url}:`;
  const root = readTree(built.file);
  const all = elements(root);
  const html = find(root, (node) => node.tag === 'html');
  const head = find(root, (node) => node.tag === 'head');
  const body = find(root, (node) => node.tag === 'body');

  test(`${name} document basics`, () => {
    assert.match(readDist(built.file), /^<!doctype html>\n<html /);
    assert.equal(html.attrs.lang, built.lang);
    assert.equal(findAll(head, (node) => node.tag === 'meta' && node.attrs.charset === 'utf-8').length, 1);
    assert.equal(find(head, (node) => node.tag === 'meta' && node.attrs.name === 'viewport').attrs.content, 'width=device-width, initial-scale=1');
    assert.ok(textOf(find(head, (node) => node.tag === 'title')).length > 3, 'a <title>');
    assert.ok(find(head, (node) => node.tag === 'link' && node.attrs.rel === 'icon'), 'an icon link');
  });

  test(`${name} canonical link and hreflang alternates`, () => {
    const links = findAll(head, (node) => node.tag === 'link' && (node.attrs.rel === 'canonical' || node.attrs.rel === 'alternate'));
    const robots = find(head, (node) => node.tag === 'meta' && node.attrs.name === 'robots');
    if (robots && /noindex/.test(robots.attrs.content)) { assert.equal(links.length, 0, 'a noindex page has no canonical or alternates'); return; }
    assert.equal(find(head, (node) => node.attrs.rel === 'canonical').attrs.href, site.origin + built.url);
    const alternates = Object.fromEntries(links.filter((node) => node.attrs.rel === 'alternate').map((node) => [node.attrs.hreflang, node.attrs.href]));
    const expected = Object.fromEntries(LANGS.map(({ code }) => [code, site.origin + pagePath(built.page.file, code)]));
    assert.deepEqual(alternates, { ...expected, 'x-default': site.origin + pagePath(built.page.file, LANGS[0].code) });
  });

  test(`${name} description: required when the page may be indexed; link previews show it, or the page's shorter text`, () => {
    const meta = (key) => { const node = find(head, (el) => el.tag === 'meta' && (el.attrs.name === key || el.attrs.property === key)); return node ? node.attrs.content : undefined; };
    const robots = meta('robots') || '';
    if (/noindex/.test(robots)) { assert.equal(meta('description'), undefined, 'a noindex page needs no description'); return; }
    assert.ok((meta('description') || '').length > 20, 'a description');
    const preview = PREVIEWS[built.id];
    const title = textOf(find(head, (node) => node.tag === 'title'));
    assert.equal(meta('og:description'), preview ? preview.og[built.lang] : meta('description'));
    assert.equal(meta('twitter:description'), preview ? preview.card[built.lang] : meta('description'));
    assert.deepEqual([meta('og:title'), meta('twitter:title')], [title, title]);
    assert.equal(meta('twitter:image'), meta('og:image'));
    assert.deepEqual([meta('og:image:width'), meta('og:image:height')], ['1200', '630']);
  });

  test(`${name} no inline styles, scripts or event handlers`, () => {
    for (const node of all) {
      assert.ok(!('style' in node.attrs), `${describe(node)} has a style attribute`);
      assert.notEqual(node.tag, 'style', 'a <style> element');
      // Structured data (JSON-LD) is the one block written into a page: data, not a script that runs.
      if (node.tag === 'script' && node.attrs.type !== 'application/ld+json') assert.ok(node.attrs.src && node.children.length === 0, 'a <script> without src, or with content');
      if (node.tag === 'script' && node.attrs.type === 'application/ld+json') assert.ok(!node.attrs.src && closest(node, (parent) => parent.tag === 'head'), 'structured data is a block in <head>');
      for (const attr of Object.keys(node.attrs)) assert.ok(!/^on/i.test(attr), `${describe(node)} has ${attr}`);
      assert.ok(!/^\s*javascript:/i.test(node.attrs.href || ''), `${describe(node)} has a javascript: link`);
    }
  });

  test(`${name} ids are unique and aria references point at them`, () => {
    const ids = all.filter((node) => 'id' in node.attrs).map((node) => node.attrs.id);
    assert.deepEqual(ids, [...new Set(ids)], 'duplicate id');
    for (const node of all) {
      for (const attr of ['aria-labelledby', 'aria-controls', 'aria-describedby']) {
        for (const id of (node.attrs[attr] || '').split(/\s+/).filter(Boolean)) assert.ok(ids.includes(id), `${describe(node)} ${attr}="${id}" points nowhere`);
      }
    }
  });

  test(`${name} images have alt, width and height; images below the first screen load lazily`, () => {
    for (const img of findAll(body, (node) => node.tag === 'img')) {
      assert.ok('alt' in img.attrs, `${img.attrs.src} has no alt`);
      assert.match(img.attrs.width || '', /^\d+$/, `${img.attrs.src} has no width`);
      assert.match(img.attrs.height || '', /^\d+$/, `${img.attrs.src} has no height`);
      // The first screen: the painting of the Paintings hero, the portrait of the home hero in the light theme, and
      // the hero of a case page (.case-hero).
      const firstScreen = closest(img, (node) => hasClass(node, 'painting-card--hero') || hasClass(node, 'case-hero')) || img === find(body, (node) => hasClass(node, 'hero-portrait__image'));
      if (!firstScreen) assert.deepEqual([img.attrs.loading, img.attrs.decoding], ['lazy', 'async'], `${img.attrs.src} must load lazily`);
    }
  });

  test(`${name} buttons and links are complete`, () => {
    for (const node of all) {
      if (node.tag === 'button') assert.ok(['button', 'submit'].includes(node.attrs.type), `${describe(node)} has no type`);
      if (node.tag === 'a') assert.ok((node.attrs.href || '').trim(), `${describe(node)} has no href`);
      if (node.attrs.target === '_blank') assert.match(node.attrs.rel || '', /noopener/, `${describe(node)} opens a new tab without rel="noopener"`);
      if ('tabindex' in node.attrs) assert.ok(Number(node.attrs.tabindex) <= 0, `${describe(node)} has a positive tabindex`);
    }
  });

  test(`${name} every control has a spoken name that contains its visible text`, () => {
    for (const node of findAll(body, (candidate) => isControl(candidate) && isShown(candidate))) {
      assert.ok(accessibleName(node, root), `${describe(node)} has no name`);
      assert.ok(nameContainsLabel(node, root), `${describe(node)} shows "${visibleLabel(node)}" but is called "${accessibleName(node, root)}"`);
    }
  });

  test(`${name} landmarks, one h1, headings in order`, () => {
    assert.equal(findAll(body, (node) => node.tag === 'main').length, 1, 'exactly one <main>');
    assert.equal(findAll(body, (node) => node.tag === 'h1').length, 1, 'exactly one <h1>');
    const levels = findAll(body, (node) => /^h[1-6]$/.test(node.tag) && isShown(node)).map((node) => Number(node.tag[1]));
    assert.equal(levels[0], 1, 'the first heading is the h1');
    levels.forEach((level, i) => { if (i > 0) assert.ok(level - levels[i - 1] <= 1, `heading level jumps from h${levels[i - 1]} to h${level}`); });
    if (!find(body, (node) => node.tag === 'header')) return;
    assert.ok(find(body, (node) => node.tag === 'nav'), 'a <nav>');
    // A story has no site footer: its Privacy control is on the last slide (src/pages/story.mjs).
    if (built.page.footer !== false) assert.ok(find(body, (node) => node.tag === 'footer'), 'a <footer>');
    for (const nav of findAll(body, (node) => node.tag === 'nav')) assert.ok(nav.attrs['aria-label'], 'every <nav> has a name');
  });

  test(`${name} the skip link is the first control and leads to <main>`, () => {
    if (!find(body, (node) => node.tag === 'header')) return;
    const first = find(body, isControl);
    assert.ok(hasClass(first, 'skip-link'), 'the first control in <body> is the skip link');
    const target = find(body, (node) => node.attrs.id === first.attrs.href.slice(1));
    assert.equal(target && target.tag, 'main');
    assert.equal(target.attrs.tabindex, '-1', '<main> can take focus from the skip link');
  });

  test(`${name} the language switch is a link to the same page in the other language`, () => {
    if (!find(body, (node) => node.tag === 'header')) return;
    const other = LANGS.find(({ code }) => code !== built.lang).code;
    const switches = findAll(body, (node) => node.tag === 'a' && node.attrs.hreflang === other);
    assert.ok(switches.length >= 1, 'a language link');
    for (const link of switches) assert.equal(link.attrs.href, pagePath(built.page.file, other));
  });

  test(`${name} dialogs are named and can be closed`, () => {
    for (const dialog of findAll(body, (node) => node.tag === 'dialog')) {
      assert.ok(accessibleName(dialog, root), 'a dialog without a name');
      assert.ok(find(dialog, (node) => node.tag === 'button' && /close/.test(node.attrs['data-js'] || '')), 'a dialog without a close button');
    }
  });

  test(`${name} disclosure buttons name what they control`, () => {
    for (const button of findAll(body, (node) => 'aria-expanded' in node.attrs)) {
      assert.equal(button.tag, 'button');
      assert.ok(button.attrs['aria-controls'], 'aria-expanded without aria-controls');
    }
  });
}
