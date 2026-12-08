// The answers: what "Don't allow" and "Allow" do and how long they are kept; the "Your choice" row of the Privacy
// panel, withdrawal included; the banner's link to it; the legacy pages. The banner itself: consent-banner.test.mjs.
// Helpers: tests/lib/consent.mjs, tests/lib/analytics.mjs.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { clickOn, contrast, phoneTargets, problems } from '../lib/browser.mjs';
import { CLARITY_TAG, GOOGLE_ID, GOOGLE_TAG, STUBS, analyticsStarted, asked, startAnalyticsBrowser, tagsAsked } from '../lib/analytics.mjs';
import { BANNER_OPEN, DAY, LEGACY_CONTROL, PANEL_OPEN, focused, stored, wheel } from '../lib/consent.mjs';
import { QUIET_MS, until, untilEqual, waitFor } from '../lib/wait.mjs';
import { legacy, readDist } from '../lib/site.mjs';
import { privacy } from '../../src/data/privacy.mjs';

let browser;
before(async () => { browser = await startAnalyticsBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 180000 };
const CLARITY_GRANTED = ['consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' }];
const GOOGLE_SETTINGS = { allow_google_signals: false, allow_ad_personalization_signals: false };
const GONE = '!document.querySelector("dialog.consent")';
const PILLS = `[...document.querySelectorAll('dialog.privacy [data-js="consent-choice"]')].map((pill) => pill.dataset.choice + '=' + pill.getAttribute('aria-pressed'))`;

/** A page on the public address. */
const visit = (pathname, pageOptions = {}) => browser.open(pathname, { width: 1280, inject: STUBS, origin: browser.publicUrl, ...pageOptions });
/** What one stubbed service was handed. A Date (Google's 'js' call) reads as {}. */
const calls = (page, service) => page.evaluate(`window.__sent.filter((item) => item.service === '${service}').map((item) => item.call)`);
/** An expression: the choice buttons of the Privacy panel show this answer (marked after it was applied). */
const shows = (choice) => `${PILLS}.join() === 'denied=${choice === 'denied'},granted=${choice === 'granted'}'`;

/** Answers in the banner. The answer is applied before the banner closes. */
async function answered(page, choice) {
  await analyticsStarted(page, false, 'before the answer'); // the banner waits for the first scroll from here
  await wheel(page);
  await until(page, BANNER_OPEN);
  await clickOn(page, `[data-js="consent-answer"][data-choice="${choice}"]`);
  await until(page, GONE);
}

/** Loads Paintings again, with a fresh record of its requests, and waits until its analytics have started. */
async function reload(page, allowed) {
  page.requests.length = 0;
  await page.goto(`${browser.publicUrl}/art.html`);
  await analyticsStarted(page, allowed, 'the reload');
}

test('"Don’t allow": the banner closes, the answer is kept with its time, Clarity and Google are never asked; a reload asks no more', options, async () => {
  const page = await visit('/art.html');
  const from = Date.now();
  await answered(page, 'denied');
  await page.sleep(QUIET_MS);
  const kept = await stored(page);
  assert.equal(kept.choice, 'denied');
  assert.equal(new Date(kept.at).toISOString(), kept.at, 'an ISO time');
  assert.ok(Date.parse(kept.at) >= from - 1000 && Date.parse(kept.at) <= Date.now() + 1000, kept.at);
  assert.deepEqual(asked(page), []);
  assert.deepEqual([...await calls(page, 'clarity'), ...await calls(page, 'gtag')], []);
  await reload(page, false);
  await wheel(page);
  assert.equal(await page.evaluate(BANNER_OPEN), false);
  assert.deepEqual(asked(page), []);
  page.disconnect();
});

test('"Allow": Clarity starts with analytics granted and ads denied, Google without signals and ad personalisation; a reload asks no more', options, async () => {
  const page = await visit('/art.html');
  await answered(page, 'granted');
  await tagsAsked(page, '"Allow"');
  assert.equal((await stored(page)).choice, 'granted');
  assert.deepEqual(asked(page), [CLARITY_TAG, GOOGLE_TAG].sort());
  const clarity = await calls(page, 'clarity');
  assert.deepEqual(clarity[0], CLARITY_GRANTED);
  assert.deepEqual(clarity.slice(1).map((call) => call.slice(0, 2).join(' ')), ['set page', 'set theme', 'set lang']);
  assert.deepEqual((await calls(page, 'gtag')).map((call) => call.slice(0, 1).concat(call.slice(1).filter((part) => typeof part !== 'object' || Object.keys(part).length))), [['js'], ['config', GOOGLE_ID, GOOGLE_SETTINGS]]);
  assert.equal(await page.evaluate(`window['ga-disable-${GOOGLE_ID}']`), false);
  await reload(page, true);
  await wheel(page);
  assert.equal(await page.evaluate(BANNER_OPEN), false);
  assert.deepEqual(asked(page), [CLARITY_TAG, GOOGLE_TAG].sort(), 'both start on load');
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
    await analyticsStarted(page, !asks, JSON.stringify(consent));
    assert.equal(asked(page).length === 0, asks, `${JSON.stringify(consent)}: ${asks ? 'nothing starts' : 'both start'}`);
    await wheel(page);
    if (asks) await until(page, BANNER_OPEN);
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

/** Leaves cookies and a tab id of Clarity and Google Analytics, and one of ours, as if their scripts had run. */
const KEEP_THEIRS = `for (const cookie of ${JSON.stringify([...THEIR_COOKIES, 'vf-test=kept'])}) document.cookie = cookie + '; path=/';
  document.cookie = '_ga=GA1.1.2.2; path=/; domain=.' + location.hostname;
  sessionStorage.setItem('_cltk', 'tab');`;
/** What Clarity and Google Analytics kept here that is still there. */
const KEPT = "[document.cookie, sessionStorage.getItem('_cltk')]";

test('Privacy shows the current answer; "Don’t allow" there stops both at once and deletes what they kept, without a reload', options, async () => {
  const page = await visit('/art.html', { consent: 'granted' });
  await tagsAsked(page, '"Allow" kept');
  await page.evaluate(`window.__sameDocument = true; ${KEEP_THEIRS}`);
  await clickOn(page, '[data-js="privacy-open"]');
  await until(page, PANEL_OPEN);
  assert.deepEqual(await page.evaluate(PILLS), ['denied=false', 'granted=true']);
  await page.evaluate('window.__sent.splice(0)');
  await clickOn(page, 'dialog.privacy [data-choice="denied"]');
  await until(page, shows('denied'));
  // Not consent(false): Clarity would restart its recording without cookies.
  assert.deepEqual(await calls(page, 'clarity'), [['stop']], 'Clarity: stopped');
  assert.equal(await page.evaluate(`window['ga-disable-${GOOGLE_ID}']`), true, 'Google Analytics: switched off');
  assert.deepEqual(await page.evaluate(KEPT), ['vf-test=kept', null], 'their cookies and Clarity\'s tab id are gone, ours stay');
  assert.equal((await stored(page)).choice, 'denied');
  assert.deepEqual(await page.evaluate(PILLS), ['denied=true', 'granted=false']);
  assert.equal(await page.evaluate('window.__sameDocument'), true, 'no reload');
  await page.press('Escape');
  await page.evaluate('window.__sent.splice(0)');
  await clickOn(page, '.theme-toggle');
  // The event goes to every service that runs in one call: once Vercel has it, the others would have it too.
  await until(page, 'window.__sent.length > 0');
  assert.deepEqual(await page.evaluate('window.__sent.map((item) => item.service)'), ['va'], 'events go to Vercel only');

  await clickOn(page, '[data-js="privacy-open"]');
  await until(page, PANEL_OPEN);
  await clickOn(page, 'dialog.privacy [data-choice="granted"]');
  await until(page, shows('granted'));
  assert.deepEqual((await calls(page, 'clarity')).slice(0, 2), [['start', {}], CLARITY_GRANTED], '"Allow" again: Clarity starts with its own settings, then the consent');
  assert.equal(await page.evaluate(`window['ga-disable-${GOOGLE_ID}']`), false, 'and Google Analytics');
  page.disconnect();
});

test('"Don’t allow" in Privacy is applied in the same task as the click: Clarity is stopped and the answer kept before the click returns', options, async () => {
  const page = await visit('/art.html', { consent: 'granted' });
  await tagsAsked(page, '"Allow" kept');
  await clickOn(page, '[data-js="privacy-open"]');
  await until(page, PANEL_OPEN);
  // One task: nothing of the page (a frame of an animation, a module that arrives) can run between the click and the stop.
  const atOnce = await page.evaluate(`(() => {
    window.__sent.splice(0);
    document.querySelector('dialog.privacy [data-choice="denied"]').click();
    return [window.__sent.filter((item) => item.service === 'clarity').map((item) => item.call[0]), JSON.parse(localStorage.getItem('vf-consent')).choice, window['ga-disable-${GOOGLE_ID}']];
  })()`);
  assert.deepEqual(atOnce, [['stop'], 'denied', true]);
  await until(page, shows('denied'));
  assert.deepEqual(await calls(page, 'clarity'), [['stop']], 'and only once');
  page.disconnect();
});

// Stands in for Clarity's and Google's scripts arriving late: Clarity starts as its script runs, sets its cookies and
// tab id, then runs the stop that waited in its queue.
const LATE = `${KEEP_THEIRS} window.__late = (window.__late || 0) + 1;`;

test('"Don’t allow" before their scripts have arrived: what they keep when they run is deleted', options, async () => {
  const page = await visit('/art.html');
  // Chrome hands their requests to the test, which holds them until after the answer.
  const held = [];
  page.on((message) => { if (message.method === 'Fetch.requestPaused') held.push(message.params.requestId); });
  await page.send('Network.setBlockedURLs', { urls: [] });
  await page.send('Fetch.enable', { patterns: [{ urlPattern: 'https://*' }] });
  await answered(page, 'granted');
  await waitFor(() => held.length === 2, "Clarity's and Google's tags held");
  await clickOn(page, '[data-js="privacy-open"]');
  await until(page, PANEL_OPEN);
  await clickOn(page, 'dialog.privacy [data-choice="denied"]');
  await until(page, shows('denied'));
  assert.deepEqual((await calls(page, 'clarity')).at(-1), ['stop'], 'the stop waits in Clarity\'s queue, behind the start');
  const body = Buffer.from(LATE).toString('base64');
  for (const requestId of held) await page.send('Fetch.fulfillRequest', { requestId, responseCode: 200, responseHeaders: [{ name: 'Content-Type', value: 'text/javascript' }], body });
  await until(page, 'window.__late === 2');
  assert.deepEqual(await page.evaluate(KEPT), ['vf-test=kept', null], 'deleted as soon as each script has run; ours stays');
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
    await tagsAsked(page, `${width} px, "Allow" in the panel`);
    assert.deepEqual(asked(page), [CLARITY_TAG, GOOGLE_TAG].sort());
    page.disconnect();
  });
}

const legacyWithAnalytics = legacy.pages.filter((item) => readDist(item.file).includes('vf-analytics.js'));

test('legacy pages: a Privacy control in the footer, the banner on the first scroll, nothing from Clarity or Google before "Allow"', { timeout: 300000, skip: !legacyWithAnalytics.length && 'no legacy page left' }, async () => {
  for (const legacyPage of legacyWithAnalytics) {
    const page = await visit(`/${encodeURI(legacyPage.file)}`);
    await until(page, `${LEGACY_CONTROL} === 1`);
    await wheel(page);
    await until(page, BANNER_OPEN);
    assert.deepEqual(asked(page), [], legacyPage.file);
    assert.deepEqual(page.errors, [], legacyPage.file);
    page.disconnect();
  }
});

test('a legacy case page: the control follows the language switch, opens the shared panel in its theme; "Allow" starts both', { ...options, skip: !legacyWithAnalytics.some((item) => item.file === 'mocktail-finder.html') }, async () => {
  const page = await visit('/mocktail-finder.html', { consent: 'denied', theme: 'dark' });
  await until(page, `${LEGACY_CONTROL} === 1`);
  await clickOn(page, '[id$="-lang"]');
  await untilEqual(page, 'document.querySelector("footer [data-js=\\"privacy-open\\"]").textContent', privacy.open.uk, 'the control follows the language');
  await clickOn(page, 'footer [data-js="privacy-open"]');
  await until(page, PANEL_OPEN);
  assert.equal(await page.evaluate('document.getElementById("privacy-title").textContent'), privacy.title.uk);
  // The legacy runtime's own #dc-root comes first and has no theme; the page's #mf-root has it.
  assert.equal(await page.evaluate('document.querySelector("dialog.privacy").dataset.theme'), 'dark', 'the panel takes the page\'s dark theme');
  await clickOn(page, 'dialog.privacy [data-choice="granted"]');
  await tagsAsked(page, 'mocktail-finder.html, "Allow"');
  assert.deepEqual(asked(page), [CLARITY_TAG, GOOGLE_TAG].sort());
  page.disconnect();

  const first = await visit('/mocktail-finder.html', { theme: 'dark' });
  await until(first, `${LEGACY_CONTROL} === 1`); // the kit has run: the banner waits for the first scroll from here
  await wheel(first);
  await until(first, BANNER_OPEN);
  assert.equal(await first.evaluate('document.querySelector("dialog.consent").dataset.theme'), 'dark', 'the banner takes it too');
  first.disconnect();
});
