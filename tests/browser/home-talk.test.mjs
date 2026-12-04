// Let's Talk, the dialog of the home page: every "Let's Talk" control and an address that ends with #cta open it;
// two steps with an error line per field, then the last step with the email, a copy of its text and WhatsApp.
// On phones it is a full-screen sheet with the actions at the bottom. Nothing is sent to a server.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { clickOn, startBrowser, tapOn } from '../lib/browser.mjs';
import { QUIET_MS, until, untilEqual } from '../lib/wait.mjs';
import { compose } from '../../src/scripts/talk/compose.js';
import { talk } from '../../src/data/talk.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 120000 };
// Runs before the page's own scripts: records where the page tries to go (the mailto: address) and what it copies.
const PROBE = `(() => {
  window.__went = [];
  window.__copied = [];
  navigation.addEventListener('navigate', (event) => { if (!event.destination.url.startsWith('http')) window.__went.push(event.destination.url); });
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (text) => { if (window.__noClipboard) throw new Error('refused'); window.__copied.push(text); } } });
})()`;
const part = (name) => `document.querySelector('[data-js="talk-${name}"]')`;
const READY = `document.querySelector('[data-js="faq-question"]').getAttribute('aria-expanded') === 'false'`;
const OPEN = `document.querySelector('[data-js="talk"]').open && document.activeElement === ${part('name')}`;
// The pane on show, the step label, and where the focus is.
const STATE = `(() => {
  const dialog = document.querySelector('[data-js="talk"]');
  return {
    open: dialog.open,
    pane: [...dialog.querySelectorAll('[data-js="talk-pane"]')].filter((pane) => !pane.hidden).map((pane) => pane.dataset.pane).join(),
    step: dialog.querySelector('[data-js="talk-step"]').textContent,
    focus: document.activeElement.getAttribute('data-js') || document.activeElement.tagName,
  };
})()`;
// The fields with an error line: is the line shown, and is the field tied to it.
const ERRORS = `['name', 'email', 'idea'].map((name) => {
  const input = document.querySelector('[data-js="talk-' + name + '"]');
  const error = document.querySelector('[data-js="talk-' + name + '-error"]');
  const shown = !error.hidden && error.getClientRects().length > 0;
  return name + ':' + [shown, input.getAttribute('aria-invalid') === 'true', input.getAttribute('aria-describedby') === error.id].map(Number).join('');
}).join(' ')`;

async function withPage(pathname, pageOptions, run) {
  const page = await browser.open(pathname, { inject: PROBE, ...pageOptions });
  try { await until(page, READY); await run(page); assert.deepEqual(page.errors, [], 'console errors'); } finally { page.disconnect(); }
}
const type = (page, text) => page.send('Input.insertText', { text });
async function fill(page, name, text) {
  await page.evaluate(`${part(name)}.focus()`);
  await type(page, text);
}

test('every "Let’s Talk" control opens the dialog on its first step with the cursor in the name field; closing gives the focus back', options, () => withPage('/', { width: 1280 }, async (page) => {
  const openers = [
    ['.site-header a[href="/#cta"]', 'the header link'],
    ['.cta [data-js="talk-open"]', '"Start a project"'],
  ];
  for (const [selector, what] of openers) {
    await clickOn(page, selector);
    await until(page, OPEN);
    assert.deepEqual(await page.evaluate(STATE), { open: true, pane: '1', step: talk.steps[1].en, focus: 'talk-name' }, what);
    assert.equal(await page.evaluate('location.hash'), '', `${what}: the address stays as it was`);
    await clickOn(page, '[data-js="talk-close"]');
    await untilEqual(page, `[document.querySelector('[data-js="talk"]').open, document.activeElement === document.querySelector(${JSON.stringify(selector)})]`, [false, true], `${what}: closed, focus back on it`);
  }
  // Escape closes it; a click on the dark ground around it too.
  await clickOn(page, '.cta [data-js="talk-open"]');
  await until(page, OPEN);
  await page.press('Escape');
  await until(page, `!document.querySelector('[data-js="talk"]').open`);
  await clickOn(page, '.cta [data-js="talk-open"]');
  await until(page, OPEN);
  await page.mouseMove(8, 8);
  await page.click(8, 8);
  await until(page, `!document.querySelector('[data-js="talk"]').open`);
}));

test('an address that ends with #cta opens the dialog over the call to action', options, () => withPage('/uk/#cta', { width: 1280 }, async (page) => {
  await until(page, OPEN);
  assert.deepEqual(await page.evaluate(STATE), { open: true, pane: '1', step: talk.steps[1].uk, focus: 'talk-name' });
  assert.equal(await page.evaluate(`document.querySelector('[data-js="talk"]').getAttribute('aria-label')`), talk.name.uk);
}));

test('the two steps: an error line per wrong field, tied to it while it shows; Enter moves on; Back keeps what was typed; one budget at most', options, () => withPage('/', { width: 1280 }, async (page) => {
  await clickOn(page, '.cta [data-js="talk-open"]');
  await until(page, OPEN);
  assert.equal(await page.evaluate(ERRORS), 'name:000 email:000 idea:000');
  await clickOn(page, '[data-js="talk-next"]');
  await untilEqual(page, `[${ERRORS}, ${STATE}.pane, ${STATE}.focus]`, ['name:111 email:111 idea:000', '1', 'talk-name'], 'both wrong: the cursor goes to the first');
  await type(page, 'Olena');
  await untilEqual(page, ERRORS, 'name:000 email:111 idea:000', 'an error goes as soon as its field is right');
  await page.press('Enter');
  await untilEqual(page, `${STATE}.focus`, 'talk-email', 'Enter goes to the next field');
  await type(page, 'olena@example');
  await page.press('Enter');
  await page.press('Enter');
  await untilEqual(page, `[${ERRORS}, ${STATE}.pane, ${STATE}.focus]`, ['name:000 email:111 idea:000', '1', 'talk-email'], 'an address without a domain is not an email');
  await type(page, '.com');
  await untilEqual(page, ERRORS, 'name:000 email:000 idea:000');
  await page.press('Enter');
  await untilEqual(page, `${STATE}.focus`, 'talk-company');
  await page.press('Enter');
  await untilEqual(page, STATE, { open: true, pane: '2', step: talk.steps[2].en, focus: 'talk-idea' }, 'Enter in the last field goes to step 2');

  await clickOn(page, '[data-js="talk-send"]');
  await untilEqual(page, `[${ERRORS}, ${STATE}.pane, ${STATE}.focus]`, ['name:000 email:000 idea:111', '2', 'talk-idea']);
  const pressed = `[...document.querySelectorAll('[data-js="talk-budget"]')].map((chip) => Number(chip.getAttribute('aria-pressed') === 'true')).join('')`;
  await clickOn(page, '[data-js="talk-budget"]:nth-child(2)');
  await clickOn(page, '[data-js="talk-budget"]:nth-child(3)');
  await untilEqual(page, pressed, '0010');
  await clickOn(page, '[data-js="talk-budget"]:nth-child(3)');
  await untilEqual(page, pressed, '0000', 'a second press takes the choice back');
  await clickOn(page, '[data-js="talk-back"]');
  await untilEqual(page, STATE, { open: true, pane: '1', step: talk.steps[1].en, focus: 'talk-name' });
  assert.deepEqual(await page.evaluate(`[${part('name')}.value, ${part('email')}.value]`), ['Olena', 'olena@example.com']);
}));

for (const [width, height, lang] of [[1280, 800, 'en'], [390, 664, 'uk']]) {
  const phone = width < 900;
  test(`${width} px: Send opens the email in the mail app; the last step opens it again, copies its text and names WhatsApp`, options, () => withPage(lang === 'uk' ? '/uk/' : '/', { width, height }, async (page) => {
    const press = (selector) => (phone ? tapOn(page, selector) : clickOn(page, selector));
    await press('.cta [data-js="talk-open"]');
    await until(page, OPEN);
    const fields = { name: 'Olena K', email: 'olena@example.com', company: 'Studio & Co', idea: 'A booking app.\nTwo screens.' };
    for (const name of ['name', 'email', 'company']) await fill(page, name, fields[name]);
    await press('[data-js="talk-next"]');
    await untilEqual(page, `${STATE}.pane`, '2');
    await fill(page, 'idea', fields.idea);
    await press('[data-js="talk-budget"]:nth-child(3)');
    await press('[data-js="talk-send"]');
    await untilEqual(page, STATE, { open: true, pane: 'done', step: talk.steps.done[lang], focus: 'talk-done' });
    const letter = compose({ ...fields, budget: talk.budgets[2].value });
    await untilEqual(page, `[window.__went, ${part('again')}.getAttribute('href')]`, [[letter.mailto], letter.mailto], 'the mail app is asked once, with the whole letter');
    assert.ok(!/—/.test(letter.text) && letter.text.includes('vladfilon.com'), 'the letter has no long dash and names the site');
    assert.equal(await page.evaluate(`document.querySelector('.talk__whatsapp').href.startsWith('https://wa.me/')`), true);

    await press('[data-js="talk-copy"]');
    await untilEqual(page, `[window.__copied, ${part('copy')}.textContent, ${part('status')}.textContent, ${part('status')}.getAttribute('role')]`, [[letter.text], talk.done.copied[lang], talk.done.copied[lang], 'status']);
    await until(page, `${part('copy')}.textContent === ${JSON.stringify(talk.done.copy[lang])} && ${part('status')}.textContent === ''`, 5000);
    // Where the browser refuses the clipboard, the text is copied the older way and the button says so too.
    await page.evaluate('window.__noClipboard = true');
    await press('[data-js="talk-copy"]');
    await until(page, `${part('copy')}.textContent === ${JSON.stringify(talk.done.copied[lang])}`);
    assert.equal(await page.evaluate(`document.querySelectorAll('[data-js="talk"] textarea').length`), 1, 'the helper field of the older way is gone again');
    await page.sleep(QUIET_MS);
    assert.deepEqual(await page.evaluate('window.__went'), [letter.mailto], 'nothing else was opened');
    assert.deepEqual(await page.evaluate('window.__handedOver'), [letter.mailto], 'the test page held the address back: no letter opens in the mail app of this computer (tests/lib/chrome.mjs)');
  }));
}

test('on phones the dialog is a full-screen sheet: Continue and the last actions sit at its bottom; chips and buttons are at least 44 px', options, () => withPage('/', { width: 390, height: 664 }, async (page) => {
  await tapOn(page, '.cta [data-js="talk-open"]');
  await until(page, OPEN);
  const box = (selector) => `(() => { const box = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [Math.round(box.left), Math.round(box.top), Math.round(box.width), Math.round(box.height), Math.round(box.bottom)]; })()`;
  assert.deepEqual(await page.evaluate(box('[data-js="talk"]')), [0, 0, 390, 664, 664]);
  const next = await page.evaluate(box('[data-js="talk-next"]'));
  assert.ok(next[4] > 664 - 60 && next[4] <= 664 && next[3] >= 44, `Continue ends at ${next[4]} of 664 px`);
  const close = await page.evaluate(box('[data-js="talk-close"]'));
  assert.ok(close[2] >= 44 && close[3] >= 44, 'the close button');
  await fill(page, 'name', 'Olena');
  await fill(page, 'email', 'olena@example.com');
  await tapOn(page, '[data-js="talk-next"]');
  await untilEqual(page, `${STATE}.pane`, '2');
  assert.deepEqual(await page.evaluate(`[...document.querySelectorAll('[data-js="talk-budget"], [data-js="talk-back"], [data-js="talk-send"]')].filter((el) => el.getBoundingClientRect().height < 44).length`), 0);
  await fill(page, 'idea', 'An app');
  await tapOn(page, '[data-js="talk-send"]');
  await untilEqual(page, `${STATE}.pane`, 'done');
  const last = await page.evaluate(box('.talk__last'));
  assert.ok(last[4] > 664 - 60 && last[4] <= 664, `the last actions end at ${last[4]} of 664 px`);
}));

test('on laptops the dialog is a panel in the middle of the window, over a dark ground', options, () => withPage('/', { width: 1280, height: 800 }, async (page) => {
  await clickOn(page, '.cta [data-js="talk-open"]');
  await until(page, OPEN);
  const [left, right, top, bottom] = await page.evaluate(`(() => { const box = document.querySelector('[data-js="talk"]').getBoundingClientRect(); return [box.left, innerWidth - box.right, box.top, innerHeight - box.bottom]; })()`);
  assert.ok(left > 100 && Math.abs(left - right) <= 1 && top > 20 && Math.abs(top - bottom) <= 1, `margins ${left}, ${right}, ${top}, ${bottom}`);
}));

// Kept on purpose: the legacy field showed its focus with the caret alone. The line is the only sign, so the dialog
// is opened from script here, with no real click or key press: a test page draws its focus styles as a visitor's does.
for (const [theme, colour] of [['light', 'rgb(30, 63, 207)'], ['dark', 'rgb(143, 162, 255)']]) {
  test(`the field in focus has a blue line under it, ${theme} theme; the other fields keep the dark one`, options, () => withPage('/', { width: 1280, theme }, async (page) => {
    await page.evaluate(`document.querySelector('.cta [data-js="talk-open"]').click()`);
    await until(page, OPEN);
    const line = (name) => `getComputedStyle(${part(name)}).borderBottomColor`;
    assert.equal(await page.evaluate('document.hasFocus()'), true, 'the test page has the keyboard focus');
    assert.equal(await page.evaluate(line('name')), colour);
    assert.notEqual(await page.evaluate(line('email')), colour);
    await page.press('Tab');
    assert.deepEqual(await page.evaluate(`[${line('name')} === ${line('company')}, ${line('email')}]`), [true, colour], 'the line follows the focus');
  }));
}
