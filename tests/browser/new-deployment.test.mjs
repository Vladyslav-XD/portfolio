// A page that stays open while a new deployment goes live: its own hashed files are gone from the server
// (tests/lib/deployment.mjs makes such a build). Soft navigation must not swap in a page of the new build (it would
// start a second copy of the code), and a lazy part that can no longer load reloads the page once, which then does
// what the visitor asked for (src/scripts/lazy.js).

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { clickOn } from '../lib/browser.mjs';
import { STUBS, startAnalyticsBrowser, tagsAsked } from '../lib/analytics.mjs';
import { BANNER_OPEN, LEGACY_CONTROL, PANEL_OPEN, wheel } from '../lib/consent.mjs';
import { nextBuild } from '../lib/deployment.mjs';
import { QUIET_MS, until, waitFor } from '../lib/wait.mjs';
import { site } from '../../src/data/site.mjs';
import { legacy, readDist } from '../lib/site.mjs';

let browser;
const builds = [];
before(async () => { browser = await startAnalyticsBrowser(); });
after(async () => {
  await browser?.close();
  for (const build of builds) build.remove();
});

const options = { timeout: 60000 };
const FOOTER_PRIVACY = 'footer [data-js="privacy-open"]';
// A legacy page with the analytics kit, while one is left (rebuild step 4 rebuilds them all).
const legacyPage = legacy.pages.find((item) => readDist(item.file).includes('vf-analytics.js'));
const legacyPath = legacyPage && `/${encodeURI(legacyPage.file)}`;

/**
 * A page of dist/ on the public address; then go() puts the next build live under it. `loads` lists the addresses
 * the tab loads from then on (a swap is not a load).
 */
async function openThenDeploy(pathname, pageOptions = {}, buildOptions = {}) {
  browser.deploy();
  const page = await browser.open(pathname, { inject: STUBS, origin: browser.publicUrl, ...pageOptions });
  const loads = [];
  page.on(({ method, params }) => { if (method === 'Page.frameNavigated' && !params.frame.parentId) loads.push(new URL(params.frame.url).pathname); });
  const build = nextBuild(buildOptions);
  builds.push(build);
  return { page, build, loads, go: () => browser.deploy(build.root) };
}

/** The page's modules that are files of the next build, and those that are not: { next, old }. */
const modules = (page, build) => page.evaluate(`(() => {
  const next = new Set(${JSON.stringify([...build.names.values()])});
  const names = performance.getEntriesByType('resource').map((entry) => new URL(entry.name).pathname.split('/').pop()).filter((name) => name.endsWith('.js'));
  return { app: names.filter((name) => /^app\\.[0-9a-f]{10}\\.js$/.test(name)).length, old: names.filter((name) => /\\.[0-9a-f]{10}\\.js$/.test(name) && !next.has(name)) };
})()`);

/** Only the files of the old build may be missing (404); nothing else may go wrong. */
function onlyOldFilesMissing(page, build, where) {
  const missing = /^network: Failed to load resource: the server responded with a status of 404 \(Not Found\) (\S+)$/;
  const other = page.errors.filter((error) => !missing.test(error) || !build.names.has(new URL(missing.exec(error)[1]).pathname.split('/').pop()));
  assert.deepEqual(other, [], `${where}: no other errors`);
}

test('the language switch on a page of the old build loads the next page from the server: one copy of the code runs', options, async () => {
  const { page, build, loads, go } = await openThenDeploy('/art.html', { consent: 'granted' });
  await tagsAsked(page, 'the first page');
  go();
  await clickOn(page, '.lang-switch');
  await until(page, "location.pathname === '/uk/art.html' && document.readyState === 'complete'");
  await tagsAsked(page, 'the next page');
  assert.equal(await page.evaluate("document.documentElement.getAttribute('data-navigation')"), null, 'a normal load, not a swap');
  assert.deepEqual(loads, ['/uk/art.html'], 'a normal load, not a swap');
  assert.deepEqual(await modules(page, build), { app: 1, old: [] }, 'one copy of the code, all of the next build');
  const scripts = await page.evaluate(`[${JSON.stringify(site.analyticsScript)}, ${JSON.stringify(site.clarityTag)}, ${JSON.stringify(site.googleTag)}]
    .map((src) => [...document.scripts].filter((script) => script.src.endsWith(src) || script.src === src).length)`);
  assert.deepEqual(scripts, [1, 1, 1], 'Vercel, Clarity and Google: one script each');
  assert.deepEqual(page.errors, [], 'no errors');
});

test('Privacy on a page of the old build: the page loads again once, and the Privacy panel opens', options, async () => {
  const { page, build, loads, go } = await openThenDeploy('/art.html', { consent: 'granted' });
  go();
  await clickOn(page, FOOTER_PRIVACY);
  await until(page, PANEL_OPEN);
  assert.deepEqual(loads, ['/art.html'], 'loaded once more');
  assert.deepEqual((await modules(page, build)).old, [], 'the fresh page runs the next build');
  onlyOldFilesMissing(page, build, 'Privacy');
});

test('the first scroll on a page of the old build, with no answer yet: the page loads again once, and the banner opens', options, async () => {
  const { page, build, loads, go } = await openThenDeploy('/art.html');
  go();
  await wheel(page);
  await until(page, BANNER_OPEN);
  assert.deepEqual(loads, ['/art.html'], 'loaded once more');
  assert.deepEqual((await modules(page, build)).old, [], 'the fresh page runs the next build');
  onlyOldFilesMissing(page, build, 'the banner');
});

test('a legacy page of the old build: Privacy loads the page again once, and the Privacy panel opens', { ...options, skip: !legacyPage && 'no legacy page left' }, async () => {
  const { page, build, loads, go } = await openThenDeploy(legacyPath, { consent: 'denied' });
  await until(page, `${LEGACY_CONTROL} === 1`);
  go();
  await clickOn(page, FOOTER_PRIVACY);
  await until(page, PANEL_OPEN);
  assert.deepEqual(loads, [legacyPath], 'loaded once more');
  assert.deepEqual((await modules(page, build)).old, [], 'the fresh page runs the next build');
  onlyOldFilesMissing(page, build, 'Privacy on a legacy page');
});

test('when the fresh page cannot load the part either, it does not load again: the failure is in the console', options, async () => {
  const { page, loads, go } = await openThenDeploy('/art.html', { consent: 'granted' }, { leaveOut: ['privacy-dialog'] });
  go();
  await clickOn(page, FOOTER_PRIVACY);
  const reported = () => page.errors.some((error) => error.startsWith('console.error: Could not load the privacy part'));
  await waitFor(reported, 'the failure reported in the console');
  await page.sleep(QUIET_MS);
  assert.deepEqual(loads, ['/art.html'], 'loaded once more, not again');
  assert.equal(await page.evaluate(PANEL_OPEN), false);
});
