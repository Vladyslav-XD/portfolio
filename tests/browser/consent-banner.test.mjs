// The consent banner: when it opens, what it says and looks like, and how it holds the page while it is open, in
// both languages, both themes, on a phone and a laptop, with reduced motion on and off. The answers, the Privacy
// panel and the legacy pages: consent-choice.test.mjs. Helpers: tests/lib/consent.mjs, tests/lib/analytics.mjs.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { clickOn, contrast, phoneTargets, problems } from '../lib/browser.mjs';
import { STUBS, analyticsStarted, hostsOf, startAnalyticsBrowser } from '../lib/analytics.mjs';
import { BANNER, BANNER_OPEN, RING_INSIDE, focused, wheel } from '../lib/consent.mjs';
import { QUIET_MS, still, until } from '../lib/wait.mjs';
import { legacy } from '../lib/site.mjs';
import { banner } from '../../src/data/privacy.mjs';

let browser;
before(async () => { browser = await startAnalyticsBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 180000 };
const PAGES = { en: '/art.html', uk: '/uk/art.html' };
const BANNER_CODE = /\/js\/(banner|consent-banner)\.[0-9a-f]{10}\.js$/;

/** A page on the public address, with no answer yet. */
const visit = (pathname, pageOptions = {}) => browser.open(pathname, { width: 1280, inject: STUBS, origin: browser.publicUrl, ...pageOptions });

/** Opens a page, checks the first screen has no banner (nor its code), and scrolls once: the banner opens. */
async function scrolledTo(pathname, pageOptions) {
  const page = await visit(pathname, pageOptions);
  assert.equal(await page.evaluate(BANNER_OPEN), false, `${pathname}: no banner on the first screen`);
  assert.ok(!page.requests.some((url) => BANNER_CODE.test(url)), `${pathname}: its code loads only when it is needed`);
  await wheel(page);
  await until(page, BANNER_OPEN);
  await until(page, still('dialog.consent')); // past its motion
  return page;
}

function checkBanner(state, { lang, phone, reducedMotion }, where) {
  const t = (value) => value[lang];
  const texts = { label: t(banner.label), heading: t(banner.heading), text: t(banner.text), link: t(banner.privacy), arrow: '→', answers: [t(banner.denied), t(banner.granted)] };
  assert.deepEqual(state.texts, texts, where);
  assert.deepEqual(state.named, ['consent-heading', 'consent-text'], `${where}: named by its heading, described by its text`);
  assert.equal(state.modal, true, where);
  assert.equal(state.focus, 'consent-heading', `${where}: focus starts on the heading`);
  assert.deepEqual(state.order, ['denied', 'granted'], where);
  assert.deepEqual(state.bar, { atBottom: 0, fullWidth: true, stone: true, rule: true, border: '5px' }, where);
  const type = { label: ['12px', '700'], heading: [phone ? '18px' : '20px', '800'], text: ['14px', '500'], answer: ['13px', '700', 'uppercase'] };
  assert.deepEqual(state.type, type, where);
  assert.ok(state.linkHeight >= 44, `${where}: the link is ${state.linkHeight} px high`);
  const [denied, granted] = state.answers;
  assert.deepEqual(denied, granted, `${where}: the two answers are the same size`);
  assert.equal(phone ? denied[1] : denied[0], phone ? 56 : 200, `${where}: answers ${denied.join(' × ')} px`);
  if (reducedMotion) assert.equal(state.motion[0], 'none', `${where}: no motion`);
  else assert.deepEqual(state.motion, ['consent-rise', '0.4s', 'cubic-bezier(0.2, 0.8, 0.2, 1)'], where);
  assert.equal(state.rootOverflow, 'hidden', `${where}: the page does not scroll`);
}

for (const [lang, pathname] of Object.entries(PAGES)) {
  for (const width of [390, 1280]) {
    test(`${lang}, ${width} px: no banner on the first screen; the first scroll opens it as drawn, focus on its heading`, options, async () => {
      for (const theme of ['light', 'dark']) {
        for (const reducedMotion of [false, true]) {
          const where = `${pathname} at ${width} px, ${theme}, reduced motion ${reducedMotion ? 'on' : 'off'}`;
          const page = await scrolledTo(pathname, { width, theme, reducedMotion });
          checkBanner(await page.evaluate(BANNER), { lang, phone: width < 900, reducedMotion }, where);
          assert.deepEqual(await problems(page, contrast), [], `${where}: contrast`);
          if (width < 900) assert.deepEqual(await problems(page, phoneTargets), [], `${where}: targets`);
          assert.deepEqual(page.errors, [], where);
          page.disconnect();
        }
      }
    });
  }
}

for (const width of [390, 1280]) {
  test(`${width} px: while it is open the page cannot be used or scrolled, Escape does nothing, Tab goes round the link and the answers`, options, async () => {
    const page = await scrolledTo('/art.html', { width });
    const scrolled = await page.evaluate('scrollY');
    await wheel(page, 800);
    assert.equal(await page.evaluate('scrollY'), scrolled, 'the wheel does not scroll the page');
    await page.click(30, 30); // the header's home link, behind the veil
    await page.sleep(QUIET_MS);
    assert.equal(await page.evaluate('location.pathname'), '/art.html', 'a click behind the banner does nothing');
    await page.press('Escape');
    assert.equal(await page.evaluate(BANNER_OPEN), true, 'Escape does not close it');
    const stops = [];
    for (let i = 0; i < 4; i++) {
      await page.press('Tab');
      stops.push(await focused(page));
      if (stops.at(-1).startsWith('button.consent__answer')) assert.equal(await page.evaluate(RING_INSIDE), true, `${stops.at(-1)}: a ring inside the cell`);
    }
    assert.deepEqual(stops, ['button.consent__privacy', 'button.consent__answer:denied', 'button.consent__answer:granted', 'button.consent__privacy']);
    await page.press('Tab', { shift: true });
    assert.equal(await focused(page), 'button.consent__answer:granted', 'Shift+Tab goes round the other way');
    page.disconnect();
  });
}

test('the first change to another page opens it at once: a soft navigation, a new load, after a page that cannot scroll', options, async () => {
  let page = await visit('/art.html');
  await clickOn(page, '.lang-switch');
  await until(page, 'location.pathname === "/uk/art.html"');
  await until(page, BANNER_OPEN);
  assert.equal((await page.evaluate(BANNER)).texts.heading, banner.heading.uk, 'in the language of the new page');
  page.disconnect();

  page = await visit('/no-such-page');
  assert.equal(await page.evaluate('document.documentElement.scrollHeight <= innerHeight'), true, 'the 404 page fits the window');
  await wheel(page);
  assert.equal(await page.evaluate(BANNER_OPEN), false, 'a page that cannot scroll does not ask on its own');
  await page.goto(`${browser.publicUrl}/art.html`);
  await until(page, BANNER_OPEN);
  page.disconnect();
});

test('no banner where the analytics do not run (a local address), nor when storage is blocked', options, async () => {
  const local = await browser.open('/art.html', { width: 1280 });
  await wheel(local);
  assert.equal(await local.evaluate(BANNER_OPEN), false, 'a local address');
  assert.ok(!local.requests.some((url) => BANNER_CODE.test(url)), 'its code is not loaded');
  local.disconnect();

  const blocked = `${STUBS}; Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Blocked', 'SecurityError'); } });`;
  const page = await browser.open('/art.html', { width: 1280, inject: blocked, origin: browser.publicUrl });
  await analyticsStarted(page, false, 'storage blocked');
  await wheel(page);
  assert.equal(await page.evaluate(BANNER_OPEN), false, 'storage blocked: no answer can be kept, so no question');
  assert.deepEqual(hostsOf(page), [new URL(browser.publicUrl).host], 'and neither Clarity nor Google is asked');
  assert.deepEqual(await page.evaluate('window.__sent.filter((item) => item.service !== "va")'), []);
  page.disconnect();
});

const HINT_SHOWN = `[...document.querySelectorAll('#vf-hero-bar')].some((bar) => bar.getClientRects().length > 0)`;

test('the home page: the composition hint waits while the banner is open and shows after the answer', { ...options, skip: !legacy.pages.some((item) => item.file === 'index.html') }, async () => {
  const page = await visit('/', { width: 1440 });
  await until(page, HINT_SHOWN);
  await wheel(page);
  await until(page, BANNER_OPEN);
  assert.equal(await page.evaluate(HINT_SHOWN), false, 'hidden while the banner is open');
  await clickOn(page, '[data-js="consent-answer"][data-choice="denied"]');
  await until(page, '!document.querySelector("dialog.consent")');
  assert.equal(await page.evaluate(HINT_SHOWN), true, 'back after the answer, as it has not been seen');
  page.disconnect();
});
