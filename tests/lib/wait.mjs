// How a browser test waits: for the thing it checks, never for a fixed time, so it passes on a slow machine too
// (SLOW_CPU=4 in tests/lib/browser.mjs). A check that something does NOT happen first waits for a sign that the code
// which would make it happen has run, then watches for QUIET_MS.

import assert from 'node:assert/strict';
import { isDeepStrictEqual } from 'node:util';

// How long "nothing more happens" is watched for, once the code that would make it happen has run.
export const QUIET_MS = 500;
const TIMEOUT_MS = 8000;
const POLL_MS = 50;

const pause = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

/** Waits until `expression` is true in the page, across a soft navigation or a page load. */
export async function until(page, expression, timeout = TIMEOUT_MS) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    try { if (await page.evaluate(expression)) return; } catch { /* between two documents */ }
    await pause(POLL_MS);
  }
  throw new Error(`Timed out waiting for: ${expression}`);
}

/** Waits until `expression` in the page gives `expected`; if it never does, fails with the last value it gave. */
export async function untilEqual(page, expression, expected, message) {
  const end = Date.now() + TIMEOUT_MS;
  let actual;
  while (Date.now() < end) {
    try { actual = await page.evaluate(expression); } catch { /* between two documents */ }
    if (isDeepStrictEqual(actual, expected)) return;
    await pause(POLL_MS);
  }
  // Without a message the failure shows the two values; an undefined message would hide them behind a type error.
  if (message === undefined) assert.deepEqual(actual, expected);
  else assert.deepEqual(actual, expected, message);
}

/** Waits until `check()` (run here, in the test) is true: for what the test records, such as the requests. */
export async function waitFor(check, what, timeout = TIMEOUT_MS) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    if (check()) return;
    await pause(POLL_MS);
  }
  throw new Error(`Timed out waiting for: ${what}`);
}

/** An expression: nothing in the elements that match `selector` moves any more (animations and transitions done). */
export const still = (selector) => `[...document.querySelectorAll(${JSON.stringify(selector)})].every((el) => el.getAnimations({ subtree: true }).every((motion) => motion.playState !== 'running'))`;
