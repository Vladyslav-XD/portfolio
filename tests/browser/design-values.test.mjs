// The design values as Chrome resolves them: the browser is the second independent reader of src/styles/tokens.css
// (the first is tests/lib/token-reader.mjs, in tests/static/design-copy.test.mjs). On the home page, in the light and
// the dark theme, in a 1440 px and a 390 px wide window, one probe element takes every colour token as its colour and
// every size token (px, clamp() and em) as its letter spacing; what Chrome computes equals design/tokens.json, the
// copy that build/design-copy.mjs writes for the tools outside the code (docs/architecture.md, "Design values").

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { startBrowser } from '../lib/browser.mjs';
import { ROOT } from '../lib/site.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const { tokens } = JSON.parse(readFileSync(path.join(ROOT, 'design/tokens.json'), 'utf8'));
const byName = new Map(tokens.map((token) => [token.name, token]));
const colours = tokens.filter((token) => token.kind === 'colour');
const sizes = tokens.filter((token) => ['length', 'clamp', 'em'].includes(token.kind));

// The light theme is the page with no data-theme. The probe's font size is 100 px, so an em value shows as its percent. Letter spacing takes any length, a negative
// one too, and Chrome reports it as written, not rounded to a layout unit.
const PROBE = `((names) => {
  const probe = document.createElement('span');
  probe.style.fontSize = '100px';
  document.body.append(probe);
  const read = (property, name) => { probe.style.setProperty(property, 'var(' + name + ')'); return getComputedStyle(probe).getPropertyValue(property); };
  const found = { theme: document.documentElement.dataset.theme || 'light', width: innerWidth, colour: names.colour.map((name) => read('color', name)), size: names.size.map((name) => read('letter-spacing', name)) };
  probe.remove();
  return found;
})(${JSON.stringify({ colour: colours.map((token) => token.name), size: sizes.map((token) => token.name) })})`;

/** A colour of the copy in one theme, a reference followed to its value: 'rgb(r, g, b)' or 'rgba(r, g, b, a)', as Chrome writes it. */
function expectedColour(token, theme) {
  const side = token[theme];
  if (side.ref) return expectedColour(byName.get(side.ref), theme);
  const channels = [1, 3, 5].map((at) => parseInt(side.hex.slice(at, at + 2), 16)).join(', ');
  return side.alpha === 1 ? `rgb(${channels})` : `rgba(${channels}, ${side.alpha})`;
}

const expectedSize = (token, width) => ({ length: token.px, clamp: token[`at${width}`], em: token.percent })[token.kind];

test('the copy has 43 colour tokens and 36 size tokens to resolve', () => {
  assert.deepEqual([colours.length, sizes.length], [43, 36]);
});

for (const theme of ['light', 'dark']) {
  for (const width of [1440, 390]) {
    test(`home page, ${theme}, ${width} px wide: every colour and size token resolves in Chrome to the value in design/tokens.json`, { timeout: 60000 }, async () => {
      const page = await browser.open('/', { width, theme });
      try {
        const found = await page.evaluate(PROBE);
        assert.deepEqual([found.theme, found.width], [theme, width]);
        const wrongColours = colours.map((token, index) => [token.name, found.colour[index], expectedColour(token, theme)]).filter(([, got, wanted]) => got !== wanted);
        assert.deepEqual(wrongColours, [], 'colour tokens: [name, in Chrome, in the copy]');
        const wrongSizes = sizes.map((token, index) => [token.name, found.size[index], `${expectedSize(token, width)}px`]).filter(([, got, wanted]) => got !== wanted);
        assert.deepEqual(wrongSizes, [], 'size tokens: [name, in Chrome, in the copy]');
      } finally { page.disconnect(); }
    });
  }
}
