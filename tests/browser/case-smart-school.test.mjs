// The IT Smart School case page works as the legacy page did. In the user flow a tab shows its role at the role's
// first step, a step shows its detail under the whole row and closes the one that was open; the tabs take the arrow
// keys, Home and End, and a language switch keeps the role and the step. Without a script there are no tabs: every
// role and every detail shows. The labels the legacy page coloured below 4.5:1 or set under 12 px take the K5 look in
// both themes, and the English labels of the legacy page are marked as English on the Ukrainian page.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clickOn } from '../lib/browser.mjs';
import { casePages } from '../lib/case-page.mjs';
import { until, untilEqual } from '../lib/wait.mjs';

const withPage = casePages();

const options = { timeout: 90000 };

/** What the flow shows: the selected tab, the tabs' places in the Tab order, the roles on screen, which of their
    steps say they are open, and the titles of the details on screen. */
const FLOW = `(() => {
  const shown = (el) => el.getClientRects().length > 0;
  const tabs = [...document.querySelectorAll('[data-js="ss-tab"]')];
  const roles = [...document.querySelectorAll('[data-js="ss-role"]')].filter(shown);
  const steps = roles.flatMap((role) => [...role.querySelectorAll('[data-js="ss-step"]')]);
  return {
    tab: tabs.filter((tab) => tab.getAttribute('aria-selected') === 'true').map((tab) => tab.textContent).join('|'),
    stops: tabs.map((tab) => tab.tabIndex).join(' '),
    roles: roles.length,
    open: steps.map((step) => (step.getAttribute('aria-expanded') === 'true' ? 1 : 0)).join(''),
    details: [...document.querySelectorAll('.ss-detail')].filter(shown).map((detail) => detail.querySelector('.ss-detail__title').textContent),
  };
})()`;
const state = (tab, stops, open, detail) => ({ tab, stops, roles: 1, open, details: [detail] });
const step = (role, number) => `#ss-role-${role} [data-js="ss-step"]:nth-of-type(${number})`;

const PAGES = [
  { path: '/smart-school.html', tabs: ['Student', 'Teacher', 'Mentor'], first: ['Reads performance at a glance', 'Opens the full cohort table', 'Checks mentee performance'], third: 'Lays out the teaching week' },
  { path: '/uk/smart-school.html', tabs: ['Студент', 'Викладач', 'Ментор'], first: ['Оцінює успішність одним поглядом', 'Відкриває таблицю всієї групи', 'Перевіряє прогрес менті'], third: 'Складає навчальний тиждень' },
];

for (const { path, tabs, first, third } of PAGES) {
  test(`${path}: a tab shows its role at the first step, and a step shows its detail alone`, options, () => withPage(path, {}, async (page) => {
    assert.deepEqual(await page.evaluate(FLOW), state(tabs[0], '0 -1 -1', '10000', first[0]));
    await clickOn(page, '#ss-tab-teacher');
    await untilEqual(page, FLOW, state(tabs[1], '-1 0 -1', '1000', first[1]));
    await clickOn(page, step('teacher', 3));
    await untilEqual(page, FLOW, state(tabs[1], '-1 0 -1', '0010', third));
    // The open step stays open when it is clicked again: one step of a role always shows.
    await clickOn(page, step('teacher', 3));
    assert.deepEqual(await page.evaluate(FLOW), state(tabs[1], '-1 0 -1', '0010', third));
    await clickOn(page, '#ss-tab-mentor');
    await untilEqual(page, FLOW, state(tabs[2], '-1 -1 0', '100', first[2]));
    // Back at a role, its first step again, as on the legacy page.
    await clickOn(page, '#ss-tab-teacher');
    await untilEqual(page, FLOW, state(tabs[1], '-1 0 -1', '1000', first[1]));
  }));
}

test('the tabs take the arrow keys, Home and End; Tab goes on to the steps, and Enter opens one', options, () => withPage('/smart-school.html', {}, async (page) => {
  const focused = `document.activeElement.id || document.activeElement.getAttribute('aria-controls')`;
  await page.evaluate(`document.querySelector('#ss-tab-student').focus()`);
  for (const [key, id] of [['ArrowRight', 'ss-tab-teacher'], ['End', 'ss-tab-mentor'], ['ArrowRight', 'ss-tab-student'], ['ArrowLeft', 'ss-tab-mentor'], ['Home', 'ss-tab-student']]) {
    await page.press(key);
    assert.equal(await page.evaluate(focused), id, key);
    assert.equal(await page.evaluate(`document.querySelector('[data-js="ss-tab"][aria-selected="true"]').id`), id, key);
  }
  await page.press('ArrowRight');
  await page.press('Tab');
  assert.equal(await page.evaluate(focused), 'ss-step-teacher-journal');
  await page.press('Tab');
  await page.press('Enter');
  assert.deepEqual(await page.evaluate(FLOW), state('Teacher', '-1 0 -1', '0100', 'Edits grades and attendance'));
}));

/** The open detail and the steps of the role on screen: the rows the steps take, the gap between the last row and the
    detail, and whether the detail is as wide as the row. */
const UNDER = `(() => {
  const role = document.querySelector('[data-js="ss-role"][data-open]');
  const steps = [...role.querySelectorAll('[data-js="ss-step"]')].map((step) => step.getBoundingClientRect());
  const detail = [...role.querySelectorAll('.ss-detail')].find((el) => el.getClientRects().length > 0).getBoundingClientRect();
  return {
    rows: new Set(steps.map((box) => Math.round(box.top))).size,
    gap: Math.round(detail.top - Math.max(...steps.map((box) => box.bottom))),
    whole: Math.round(detail.width) === role.querySelector('.ss-steps').clientWidth,
  };
})()`;

for (const [width, rows] of [[1280, 1], [390, 3]]) {
  test(`at ${width} px the detail lies under the whole row of steps, 2 px of the rule between them`, options, () => withPage('/smart-school.html', { width }, async (page) => {
    assert.deepEqual(await page.evaluate(UNDER), { rows, gap: 2, whole: true });
    await clickOn(page, step('student', 2));
    await untilEqual(page, UNDER, { rows, gap: 2, whole: true });
  }));
}

test('a language switch keeps the role and the step, and the blue band does not wipe in again', options, () => withPage('/smart-school.html', {}, async (page) => {
  assert.equal(await page.evaluate(`getComputedStyle(document.querySelector('.ss-problem')).animationName`), 'case-wipe');
  await clickOn(page, '#ss-tab-teacher');
  await clickOn(page, step('teacher', 3));
  await page.evaluate('window.__same = true');
  await clickOn(page, '.site-nav [data-js="language-switch"]');
  await until(page, `location.pathname === '/uk/smart-school.html'`);
  await untilEqual(page, FLOW, state('Викладач', '-1 0 -1', '0010', 'Складає навчальний тиждень'));
  assert.equal(await page.evaluate('window.__same'), true, 'no page load');
  assert.equal(await page.evaluate(`getComputedStyle(document.querySelector('.ss-problem')).animationName`), 'none');
}));

const MARKS = '.ss-label--yellow, .ss-process__number--yellow';
const SMALL = '.ss-label, .ss-process__number, .ss-step__screen, .ss-chip, .ss-any, .ss-theme__caption, .ss-weight__name, .ss-swatch';
const LOOK = `(() => {
  const look = (el) => { const style = getComputedStyle(el); return style.color + ' on ' + style.backgroundColor; };
  const all = (selector) => [...document.querySelectorAll(selector)];
  return {
    marks: all(${JSON.stringify(MARKS)}).map((el) => el.textContent + ': ' + look(el)),
    codes: ['blue', 'orange'].map((name) => look(document.querySelector('.ss-swatch--' + name))),
    sizes: [...new Set(all(${JSON.stringify(SMALL)}).map((el) => getComputedStyle(el).fontSize))],
  };
})()`;

test('in both themes the dark yellow labels are ink on a yellow mark, the codes on blue and orange are black, and no label is under 12 px (K5)', options, async () => {
  const mark = 'rgb(20, 17, 11) on rgb(242, 194, 0)';
  for (const theme of ['light', 'dark']) {
    await withPage('/smart-school.html', { theme }, async (page) => {
      assert.deepEqual(await page.evaluate(LOOK), {
        marks: [`03: ${mark}`, `GOAL: ${mark}`, `GOAL: ${mark}`, `C · TEACHER’S JOURNAL: ${mark}`],
        codes: ['rgb(20, 17, 11) on rgb(1, 119, 253)', 'rgb(20, 17, 11) on rgb(255, 110, 43)'],
        sizes: ['12px'],
      }, theme);
    });
  }
});

/** How many labels are marked as English. The portfolio's own labels are Ukrainian on the Ukrainian page since
    8 Dec 2026; the method name "05 / USER FLOW" and the product's screen names under the steps stay English. */
const ENGLISH = `(() => {
  const marked = (selector) => [...document.querySelectorAll(selector)].filter((el) => el.lang === 'en').length;
  return { hero: marked('.ss-hero__kicker'), kickers: marked('.case-kicker, .ss-problem__kicker'), screens: marked('.ss-step__screen'), titles: marked('.case-title') };
})()`;

test('the Ukrainian page has its own labels in Ukrainian and marks the ones that stay English', options, async () => {
  await withPage('/uk/smart-school.html', {}, async (page) => {
    assert.deepEqual(await page.evaluate(ENGLISH), { hero: 0, kickers: 1, screens: 12, titles: 0 });
    assert.equal(await page.evaluate(`document.querySelector('.ss-hero__kicker').textContent.trim()`), 'ОСВІТНІЙ SAAS · 2024');
    const kickers = await page.evaluate(`[...document.querySelectorAll('.case-kicker, .ss-problem__kicker')].map((el) => [el.lang, el.textContent.trim()])`);
    assert.deepEqual(kickers.filter(([lang]) => lang === 'en'), [['en', '05 / USER FLOW']]);
    assert.ok(kickers.some(([, text]) => text === '06 / РІШЕННЯ'), kickers.join(' | '));
  });
  await withPage('/smart-school.html', {}, async (page) => {
    assert.deepEqual(await page.evaluate(ENGLISH), { hero: 0, kickers: 0, screens: 0, titles: 0 });
  });
});

test('with reduced motion the blue band and the call to action show whole and nothing moves', options, () => withPage('/smart-school.html', { reducedMotion: true }, async (page) => {
  await page.evaluate(`new Promise((done) => { document.querySelector('.case-cta').scrollIntoView({ block: 'center', behavior: 'instant' }); requestAnimationFrame(() => requestAnimationFrame(done)); })`);
  for (const selector of ['.ss-problem', '.case-cta']) {
    const clip = await page.evaluate(`getComputedStyle(document.querySelector('${selector}')).clipPath`);
    assert.match(clip, /^(none|inset\((0(px|%)? ?)+\))$/, `${selector} shows whole`);
  }
  await until(page, `document.getAnimations().every((motion) => motion.playState !== 'running')`);
}));

test('the title of the call to action is as wide as on the legacy page, 820 px', options, () => withPage('/smart-school.html', { width: 1440 }, async (page) => {
  assert.equal(await page.evaluate(`getComputedStyle(document.querySelector('.case-cta__title')).maxWidth`), '820px');
  assert.equal(await page.evaluate(`Math.round(document.querySelector('.case-cta__title').getBoundingClientRect().width)`), 820);
}));

test('without a script there are no tabs: every role shows under its name, each step followed by its detail', options, () => withPage('/smart-school.html', { scripts: false }, async (page) => {
  const found = await page.evaluate(`(() => {
    const shown = (selector) => [...document.querySelectorAll(selector)].filter((el) => el.getClientRects().length > 0);
    const boxes = shown('#ss-role-student .ss-steps > *').map((el) => el.getBoundingClientRect());
    return {
      tabs: shown('[data-js="ss-tab"]').length,
      names: shown('.ss-flow__name').map((el) => el.textContent),
      details: shown('.ss-detail').length,
      oneColumn: boxes.every((box, at) => at === 0 || box.top >= boxes[at - 1].bottom),
    };
  })()`);
  assert.deepEqual(found, { tabs: 0, names: ['Student', 'Teacher', 'Mentor'], details: 12, oneColumn: true });
}));
