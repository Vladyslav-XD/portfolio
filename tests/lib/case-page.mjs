// The browser tests of the case pages share one way in: one Chrome for the test file, and a page that must run
// without errors.

import { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startBrowser } from './browser.mjs';

/**
 * Starts one browser for the test file (before) and closes it (after). Returns withPage(path, settings, run): the page
 * at 1280 px unless the settings say otherwise, given to run(page); then no console error or exception, and the page
 * is let go.
 */
export function casePages() {
  let browser;
  before(async () => { browser = await startBrowser(); });
  after(async () => { await browser?.close(); });
  return async function withPage(path, settings, run) {
    const page = await browser.open(path, { width: 1280, ...settings });
    try {
      await run(page);
      assert.deepEqual(page.errors, []);
    } finally {
      page.disconnect();
    }
  };
}
