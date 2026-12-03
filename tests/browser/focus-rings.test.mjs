// Focus rings as Chrome paints them. For every focus stop of the rebuilt pages, in both themes, with the phone menu
// and the painting viewer open and closed: each edge of the ring reaches 3:1 against the pixels it is drawn over.
// How an edge is measured: tests/lib/rings.mjs. There is no list of exceptions.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { MENU_OPEN, clickOn, settle, startBrowser, tapOn, viewerOpen } from '../lib/browser.mjs';
import { until } from '../lib/wait.mjs';
import { focusStopCount, hiddenEdges, ringProblems, walkRings } from '../lib/rings.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 120000 };

async function openMenu(page) {
  await tapOn(page, '[data-js="menu-button"]');
  await until(page, MENU_OPEN);
}

async function openViewer(page, width) {
  if (width < 900) await tapOn(page, '.art-wall__card'); else await clickOn(page, '.art-wall__card');
  await until(page, viewerOpen());
}

const STATES = [
  { name: 'Paintings on a laptop', pathname: '/art.html', width: 1280 },
  { name: 'Paintings in Ukrainian on a wide laptop', pathname: '/uk/art.html', width: 1440 },
  { name: 'Paintings on a phone, menu closed', pathname: '/art.html', width: 390 },
  { name: 'Paintings on a phone, menu open', pathname: '/art.html', width: 390, prepare: openMenu },
  { name: 'Paintings in Ukrainian on a narrow phone, menu open', pathname: '/uk/art.html', width: 360, prepare: openMenu },
  { name: 'Paintings on a laptop, viewer open', pathname: '/art.html', width: 1280, prepare: openViewer },
  { name: 'Paintings on a phone, viewer open', pathname: '/art.html', width: 390, prepare: openViewer },
  { name: '404 on a laptop', pathname: '/404.html', width: 1280 },
  { name: '404 in Ukrainian on a narrow phone', pathname: '/uk/404.html', width: 360 },
];

for (const theme of ['light', 'dark']) {
  for (const state of STATES) {
    test(`focus rings, ${state.name}, ${theme} theme: every edge of every ring at 3:1`, options, async (t) => {
      const page = await browser.open(state.pathname, { width: state.width, theme });
      try {
        await settle(page);
        if (state.prepare) await state.prepare(page, state.width);
        const expected = await focusStopCount(page);
        const rings = await walkRings(page);
        assert.equal(rings.length, expected, 'every focus stop was measured');
        const unseen = rings.filter((ring) => !Object.values(ring.edges).some((edge) => edge.status === 'measured')).map((ring) => ring.name);
        assert.deepEqual(unseen, [], 'rings with no edge on screen');
        assert.deepEqual(rings.flatMap(ringProblems), [], 'weak or covered edges');
        const hidden = rings.flatMap(hiddenEdges);
        if (hidden.length) t.diagnostic(`${rings.length} stops; not measured, because not on screen: ${hidden.length} edges (outside the window or under the sticky header)`);
      } finally {
        page.disconnect();
      }
    });
  }
}
