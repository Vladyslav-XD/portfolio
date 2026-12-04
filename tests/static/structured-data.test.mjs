// Structured data (JSON-LD) of the home pages, for search engines and AI agents: it parses, it describes the page
// (ProfilePage with its Person, WebSite, FAQPage) and it states no fact that is not on the page or in its
// description. No other page has structured data.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { find, findAll, hasClass, textOf } from '../../build/lib/html-reader.mjs';
import { builtPages, readTree, requireDist } from '../lib/site.mjs';
import { site } from '../../src/data/site.mjs';
import { faq } from '../../src/data/faq.mjs';

requireDist();

const blocksOf = (root) => findAll(root, (node) => node.tag === 'script' && node.attrs.type === 'application/ld+json');
const squeeze = (text) => text.replace(/\s+/g, ' ').trim();
// Not texts: where a thing is, what kind of thing it is, which language it is in.
const NOT_COPY = new Set(['@context', '@type', '@id', 'url', 'image', 'sameAs', 'inLanguage']);

/** The text of a part of the page with a space between its pieces, as a reader meets them: paragraph after paragraph. */
function spaced(node) {
  const parts = [];
  const visit = (current) => { for (const child of current.children) { if (child.type === 'text') parts.push(child.text); else if (child.tag !== 'script' && child.tag !== 'style') visit(child); } };
  visit(node);
  return squeeze(parts.join(' '));
}

/** Every text of the data, with the path that leads to it. */
function textsOf(value, trail = '') {
  if (typeof value === 'string') return [[trail, value]];
  if (Array.isArray(value)) return value.flatMap((item, index) => textsOf(item, `${trail}[${index}]`));
  return Object.entries(value).filter(([key]) => !NOT_COPY.has(key)).flatMap(([key, item]) => textsOf(item, `${trail}.${key}`));
}

for (const built of builtPages.filter((page) => page.id === 'home')) {
  const root = readTree(built.file);
  const data = JSON.parse(blocksOf(root)[0].children[0].text);
  const graph = Object.fromEntries(data['@graph'].map((thing) => [thing['@type'], thing]));
  const address = site.origin + built.url;

  test(`${built.url}: one block of structured data that parses, with the page, the person, the site and the questions`, () => {
    assert.equal(blocksOf(root).length, 1);
    assert.equal(data['@context'], 'https://schema.org');
    assert.deepEqual(Object.keys(graph), ['WebSite', 'ProfilePage', 'Person', 'FAQPage']);
    assert.deepEqual([graph.ProfilePage.url, graph.ProfilePage.inLanguage, graph.FAQPage.inLanguage, graph.Person.url], [address, built.lang, built.lang, address]);
    assert.equal(graph.ProfilePage.mainEntity['@id'], graph.Person['@id']);
    assert.equal(graph.ProfilePage.isPartOf['@id'], graph.WebSite['@id']);
    assert.deepEqual([graph.WebSite.url, graph.WebSite.inLanguage], [`${site.origin}/`, ['en', 'uk']]);
  });

  test(`${built.url}: the person has a name, a job title, a description, five things known, a portrait, a city and a country, and the page's LinkedIn and GitHub`, () => {
    const person = graph.Person;
    for (const key of ['name', 'jobTitle', 'description']) assert.ok(person[key], key);
    assert.equal(person.knowsAbout.length, 5, 'the four services and UX/UI design');
    assert.deepEqual(Object.keys(person.address), ['@type', 'addressLocality', 'addressCountry']);
    const portrait = find(root, (node) => node.tag === 'img' && site.origin + node.attrs.src === person.image);
    assert.ok(portrait, 'the portrait is an image of the page');
    const links = findAll(root, (node) => node.tag === 'a').map((link) => link.attrs.href);
    assert.equal(person.sameAs.length, 2);
    for (const profile of person.sameAs) assert.ok(links.includes(profile), `${profile} is a link of the page`);
    assert.match(person.sameAs.join(' '), /linkedin\.com.+github\.com/);
  });

  test(`${built.url}: every text of the structured data is on the page or in its description`, () => {
    const body = find(root, (node) => node.tag === 'body');
    const description = find(root, (node) => node.tag === 'meta' && node.attrs.name === 'description').attrs.content;
    const title = textOf(find(root, (node) => node.tag === 'title'));
    // Image descriptions and spoken names are text of the page too (a service title is broken over two lines on screen).
    const alts = findAll(body, (node) => node.attrs.alt || node.attrs['aria-label']).map((node) => node.attrs.alt || node.attrs['aria-label']);
    const known = squeeze([textOf(body), spaced(body), description, title, ...alts].join(' ¶ '));
    for (const [trail, text] of textsOf(data)) assert.ok(known.includes(squeeze(text)), `${trail}: "${text.slice(0, 80)}" is not on the page`);
  });

  test(`${built.url}: the questions are the visible ones, in order, each with its whole answer`, () => {
    const questions = findAll(root, (node) => node.attrs['data-js'] === 'faq-item').map((item) => [
      textOf(find(item, (node) => hasClass(node, 'faq-item__text'))),
      spaced(find(item, (node) => hasClass(node, 'faq-item__copy'))),
    ]);
    assert.equal(questions.length, faq.items.length);
    assert.deepEqual(graph.FAQPage.mainEntity.map((entry) => [entry.name, squeeze(entry.acceptedAnswer.text)]), questions);
  });
}

test('no other page has structured data', () => {
  for (const built of builtPages.filter((page) => page.id !== 'home')) assert.equal(blocksOf(readTree(built.file)).length, 0, built.url);
});
