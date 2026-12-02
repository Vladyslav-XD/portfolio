// The answers: what "Don't allow" and "Allow" do and how long they are kept; the "Your choice" row of the Privacy
// panel, withdrawal included; the banner's link to it; the legacy pages. The banner itself: consent-banner.test.mjs.
// Helpers: tests/lib/consent.mjs, tests/lib/analytics.mjs.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { clickOn, contrast, phoneTargets, problems } from '../lib/browser.mjs';
import { CLARITY_TAG, GOOGLE_ID, GOOGLE_TAG, STUBS, isClarityHost, isGoogleHost, startAnalyticsBrowser, until } from '../lib/analytics.mjs';
import { BANNER_OPEN, DAY, PANEL_OPEN, focused, stored, wheel } from '../lib/consent.mjs';
import { legacy, readDist } from '../lib/site.mjs';
import { privacy } from '../../src/data/privacy.mjs';

let browser;
before(async () => { browser = await startAnalyticsBrowser(); });
after(async () => { await browser.close(); });

const options = { timeout: 180000 };
const CLARITY_GRANTED = ['consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' }];
const GOOGLE_SETTINGS = { allow_google_signals: false, allow_ad_personalization_signals: false };
const GONE = '!document.querySelector("dialog.consent")';
const PILLS = `[...document.querySelectorAll('dialog.privacy [data-js="consent-choice"]')].map((pill) => pill.dataset.choice + '=' + pill.getAttribute('aria-pressed'))`;

/** A page on the public address. */
const visit = (pathname, pageOptions = {}) => browser.open(pathname, { width: 1280, inject: STUBS, origin: browser.publicUrl, ...pageOptions });
/** The addresses of Clarity and Google the page asked for, once each, sorted. */
const askedFor = (page) => [...new Set(page.requests.filter((url) => isClarityHost(new URL(url).host) || isGoogleHost(new URL(url).host)))].sort();
/** What one stubbed service was handed. A Date (Google's 'js' call) reads as {}. */
const calls = (page, service) => page.evaluate(`window.__sent.filter((item) => item.service === '${service}').map((item) => item.call)`);

async function answered(page, choice) {
  await wheel(page);
  await until(page, BANNER_OPEN);
  await clickOn(page, `[data-js="consent-answer"][data-choice="${choice}"]`);
  await until(page, GONE);
  await page.sleep(400);
}

test('"Don’t allow": the banner closes, the answer is kept with its time, Clarity and Google are never asked; a reload asks no more', options, async () => {
  const page = await visit('/art.html');
  const from = Date.now();
  await answered(page, 'denied');
  const kept = await stored(page);
  assert.equal(kept.choice, 'denied');
  assert.equal(new Date(kept.at).toISOString(), kept.at, 'an ISO time');
  assert.ok(Date.parse(kept.at) >= from - 1000 && Date.parse(kept.at) <= Date.now() + 1000, kept.at);
  assert.deepEqual(askedFor(page), []);
  assert.deepEqual([...await calls(page, 'clarity'), ...await calls(page, 'gtag')], []);
  await page.goto(`${browser.publicUrl}/art.html`);
  await wheel(page);
  assert.equal(await page.evaluate(BANNER_OPEN), false);
  assert.deepEqual(askedFor(page), []);
  page.disconnect();
});

test('"Allow": Clarity starts with analytics granted and ads denied, Google without signals and ad personalisation; a reload asks no more', options, async () => {
  const page = await visit('/art.html');
  await answered(page, 'granted');
  assert.equal((await stored(page)).choice, 'granted');
  assert.deepEqual(askedFor(page), [CLARITY_TAG, GOOGLE_TAG].sort());
  const clarity = await calls(page, 'clarity');
  assert.deepEqual(clarity[0], CLARITY_GRANTED);
  assert.deepEqual(clarity.slice(1).map((call) => call.slice(0, 2).join(' ')), ['set page', 'set theme', 'set lang']);
  assert.deepEqual((await calls(page, 'gtag')).map((call) => call.slice(0, 1).concat(call.slice(1).filter((part) => typeof part !== 'object' || Object.keys(part).length))), [['js'], ['config', GOOGLE_ID, GOOGLE_SETTINGS]]);
  assert.equal(await page.evaluate(`window['ga-disable-${GOOGLE_ID}']`), false);
  await page.goto(`${browser.publicUrl}/art.html`);
  await wheel(page);
  assert.equal(await page.evaluate(BANNER_OPEN), false);
  assert.deepEqual(askedFor(page), [CLARITY_TAG, GOOGLE_TAG].sort(), 'both start on load');
  page.disconnect();
});

test('an answer is kept for 183 days: after that, or when it cannot be read, the banner asks again and nothing starts', options, async () => {
  const cases = [
    [{ choice: 'granted', at: new Date(Date.now() - 182 * DAY).toISOString() }, false],
    [{ choice: 'granted', at: new Date(Date.now() - 184 * DAY).toISOString() }, true],
    [{ choice: 'granted', at: 'yesterday' }, true],
    [{ choice: 'maybe', at: new Date().toISOString() }, true],
  ];
  for (const [consent, asks] of cases) {
    const page = await visit('/art.html', { consent });
    await page.sleep(300);
    assert.equal(askedFor(page).length === 0, asks, `${JSON.stringify(consent)}: ${asks ? 'nothing starts' : 'both start'}`);
    await wheel(page);
    await page.sleep(400);
    assert.equal(await page.evaluate(BANNER_OPEN), asks, JSON.stringify(consent));
    page.disconnect();
  }
});

for (const width of [390, 1280]) {
  test(`${width} px: the Privacy panel's "Your choice" row, both languages and themes, no pill filled before an answer`, options, async () => {
    for (const [lang, pathname] of [['en', '/art.html'], ['uk', '/uk/art.html']]) {
      for (const theme of ['light', 'dark']) {
        const where = `${pathname} at ${width} px, ${theme}`;
        const page = await browser.open(pathname, { width, theme }); // a local address: no banner in the way
        await clickOn(page, '[data-js="privacy-open"]');
        await until(page, PANEL_OPEN);
        assert.equal(await focused(page), 'button.privacy__close', where);
        assert.equal(await page.evaluate('document.getElementById("privacy-choice").textContent'), privacy.choice.label[lang], where);
        assert.deepEqual(await page.evaluate(`[...document.querySelectorAll('dialog.privacy [data-js="consent-choice"]')].map((pill) => [pill.textContent, Math.round(pill.getBoundingClientRect().height)])`), [[privacy.choice.denied[lang], 44], [privacy.choice.granted[lang], 44]], where);
        assert.deepEqual(await page.evaluate(PILLS), ['denied=false', 'granted=false'], where);
        assert.deepEqual(await problems(page, contrast), [], `${where}: contrast`);
        if (width < 900) assert.deepEqual(await problems(page, phoneTargets), [], `${where}: targets`);
        page.disconnect();
      }
    }
  });
}

const THEIR_COOKIES = ['_ga=GA1.1.1.1', `_ga_${GOOGLE_ID.slice(2)}=GS1.1`, '_clck=a', '_clsk=b'];

test('Privacy shows the current answer; "Don’t allow" there stops both at once and deletes their cookies, without a reload', options, async () => {
  const page = await visit('/art.html', { consent: 'granted' });
  await page.sleep(300);
  await page.evaluate(`window.__sameDocument = true;
    for (const cookie of ${JSON.stringify([...THEIR_COOKIES, 'vf-test=kept'])}) document.cookie = cookie + '; path=/';
    document.cookie = '_ga=GA1.1.2.2; path=/; domain=.' + location.hostname;`);
  await clickOn(page, '[data-js="privacy-open"]');
  await until(page, PANEL_OPEN);
  assert.deepEqual(await page.evaluate(PILLS), ['denied=false', 'granted=true']);
  await page.evaluate('window.__sent.splice(0)');
  await clickOn(page, 'dialog.privacy [data-choice="denied"]');
  await page.sleep(200);
  assert.deepEqual(await calls(page, 'clarity'), [['consent', false]], 'Clarity: consent withdrawn');
  assert.equal(await page.evaluate(`window['ga-disable-${GOOGLE_ID}']`), true, 'Google Analytics: switched off');
  assert.equal(await page.evaluate('document.cookie'), 'vf-test=kept', 'their cookies are gone, ours stay');
  assert.equal((await stored(page)).choice, 'denied');
  assert.deepEqual(await page.evaluate(PILLS), ['denied=true', 'granted=false']);
  assert.equal(await page.evaluate('window.__sameDocument'), true, 'no reload');
  await page.press('Escape');
  await page.evaluate('window.__sent.splice(0)');
  await clickOn(page, '.theme-toggle');
  await page.sleep(100);
  assert.deepEqual(await page.evaluate('window.__sent.map((item) => item.service)'), ['va'], 'events go to Vercel only');

  await clickOn(page, '[data-js="privacy-open"]');
  await clickOn(page, 'dialog.privacy [data-choice="granted"]');
  await page.sleep(200);
  assert.deepEqual((await calls(page, 'clarity'))[0], CLARITY_GRANTED, '"Allow" again: Clarity resumes');
  assert.equal(await page.evaluate(`window['ga-disable-${GOOGLE_ID}']`), false, 'and Google Analytics');
  page.disconnect();
});

for (const width of [390, 1280]) {
  test(`${width} px: the banner's link opens Privacy at "Your choice"; closing returns focus to the link; an answer there closes the banner`, options, async () => {
    const page = await visit('/art.html', { width });
    await wheel(page);
    await until(page, BANNER_OPEN);
    await clickOn(page, '.consent__privacy');
    await until(page, PANEL_OPEN);
    assert.equal(await focused(page), 'privacy-choice', 'focus on the row');
    assert.equal(await page.evaluate('(() => { const r = document.getElementById("privacy-choice").getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; })()'), true, 'the row is in view');
    await page.press('Escape');
    assert.equal(await page.evaluate(PANEL_OPEN), false);
    assert.equal(await page.evaluate(BANNER_OPEN), true, 'the banner is still there');
    assert.equal(await focused(page), 'button.consent__privacy', 'focus is back on the link');

    await clickOn(page, '.consent__privacy');
    await until(page, PANEL_OPEN);
    await clickOn(page, 'dialog.privacy [data-choice="granted"]');
    await until(page, GONE);
    assert.deepEqual(await page.evaluate(PILLS), ['denied=false', 'granted=true'], 'the panel stays, with the answer');
    assert.deepEqual(askedFor(page), [CLARITY_TAG, GOOGLE_TAG].sort());
    page.disconnect();
  });
}

const legacyWithAnalytics = legacy.pages.filter((item) => readDist(item.file).includes('vf-analytics.js'));
const LEGACY_CONTROL = '[...document.querySelectorAll("footer [data-js=\\"privacy-open\\"], #vf-privacy-open")].filter((el) => !el.closest("x-dc") && el.getClientRects().length > 0).length';

test('legacy pages: a Privacy control in the footer, the banner on the first scroll, nothing from Clarity or Google before "Allow"', { timeout: 300000 }, async () => {
  for (const legacyPage of legacyWithAnalytics) {
    const page = await visit(`/${encodeURI(legacyPage.file)}`);
    await until(page, `${LEGACY_CONTROL} === 1`);
    await wheel(page);
    await until(page, BANNER_OPEN);
    assert.deepEqual(askedFor(page), [], legacyPage.file);
    assert.deepEqual(page.errors, [], legacyPage.file);
    page.disconnect();
  }
});

test('a legacy case page: the control follows the language switch, opens the shared panel in its theme; "Allow" starts both', { ...options, skip: !legacyWithAnalytics.some((item) => item.file === 'pace-tape.html') }, async () => {
  const page = await visit('/pace-tape.html', { consent: 'denied', theme: 'dark' });
  await until(page, `${LEGACY_CONTROL} === 1`);
  await clickOn(page, '[id$="-lang"]');
  await page.sleep(300);
  assert.equal(await page.evaluate('document.querySelector("footer [data-js=\\"privacy-open\\"]").textContent'), privacy.open.uk);
  await clickOn(page, 'footer [data-js="privacy-open"]');
  await until(page, PANEL_OPEN);
  assert.equal(await page.evaluate('document.getElementById("privacy-title").textContent'), privacy.title.uk);
  // The legacy runtime's own #dc-root comes first and has no theme; the page's #pt-root has it.
  assert.equal(await page.evaluate('document.querySelector("dialog.privacy").dataset.theme'), 'dark', 'the panel takes the page\'s dark theme');
  await clickOn(page, 'dialog.privacy [data-choice="granted"]');
  await page.sleep(400);
  assert.deepEqual(askedFor(page), [CLARITY_TAG, GOOGLE_TAG].sort());
  page.disconnect();

  const first = await visit('/pace-tape.html', { theme: 'dark' });
  await wheel(first);
  await until(first, BANNER_OPEN);
  assert.equal(await first.evaluate('document.querySelector("dialog.consent").dataset.theme'), 'dark', 'the banner takes it too');
  first.disconnect();
});
