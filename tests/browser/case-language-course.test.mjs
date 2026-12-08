// The Language Course Landing case page works as the legacy page did. A colour of the UI kit says it was copied, in the
// page's language, then shows its code again; from the keyboard too. On phones (below 900 px) the three mocks of the
// landing page (pricing, teachers, reviews) show its 900 px layout scaled down to their frames, like a screenshot,
// their text still text (Vlad's decision 6, option A); on laptops they keep the legacy page's sizes. Their buttons, and
// the buttons of the UI kit, are pictures of buttons: no keyboard stops. The colours changed for contrast (K5) hold in
// both themes, and the dark theme is the legacy page's cooler one. The cursor ring grows over a pictured button.
// Without a script every part reads top to bottom and the copy hint is gone. The UI kit's Ukrainian names are set in
// Mulish's own Cyrillic, as on the legacy page (Vlad, 8 Dec 2026); the English page does not fetch that file.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { centreOf, clickOn } from '../lib/browser.mjs';
import { casePages } from '../lib/case-page.mjs';
import { until, untilEqual } from '../lib/wait.mjs';

const withPage = casePages();

const options = { timeout: 90000 };

const code = (colour) => `document.querySelector('.lc-swatch--${colour} .lc-swatch__hex').textContent`;

for (const [path, copied] of [['/language-course.html', 'COPIED ✓'], ['/uk/language-course.html', 'СКОПІЙОВАНО ✓']]) {
  test(`${path}: a colour says it was copied, then shows its code again`, options, () => withPage(path, {}, async (page) => {
    assert.equal(await page.evaluate(code('red')), '#E1251B');
    await clickOn(page, '.lc-swatch--red');
    await untilEqual(page, code('red'), copied);
    await untilEqual(page, code('red'), '#E1251B');
  }));
}

test('a colour is copied from the keyboard too', options, () => withPage('/language-course.html', {}, async (page) => {
  await page.evaluate(`document.querySelector('.lc-swatch--navy').focus()`);
  await page.press('Enter');
  await untilEqual(page, code('navy'), 'COPIED ✓');
}));

/** Each mock: its name, the width of its frame, its title's size, how many rows its cards take, what in it can take
    focus, and whether it is a container. */
const MOCKS = `[...document.querySelectorAll('[data-scaled-mock]')].map((mock) => ({
  name: [...mock.classList].find((name) => name.startsWith('lc-mock--')),
  frame: mock.clientWidth,
  title: parseFloat(getComputedStyle(mock.querySelector('.lc-mock__title')).fontSize),
  rows: new Set([...mock.querySelectorAll('li')].filter((li) => li.parentElement.parentElement.classList.contains('lc-mock__page')).map((li) => Math.round(li.getBoundingClientRect().top))).size,
  focusable: mock.querySelectorAll('a, button, input, select, textarea, [tabindex]').length,
  container: getComputedStyle(mock).containerType,
}))`;
const NAMES = ['lc-mock--pricing', 'lc-mock--teachers', 'lc-mock--reviews'];

for (const width of [360, 390]) {
  test(`at ${width} px the three mocks show the 900 px layout scaled down to their frames`, options, () => withPage('/language-course.html', { width }, async (page) => {
    const mocks = await page.evaluate(MOCKS);
    assert.deepEqual(mocks.map(({ name }) => name), NAMES);
    for (const mock of mocks) {
      // At 900 px the frame is 806 px wide and the title 3.3vw = 29.7 px.
      const expected = (mock.frame / 806) * 29.7;
      assert.ok(Math.abs(mock.title - expected) < 0.05, `${mock.name}: title ${mock.title} px, expected ${expected.toFixed(2)} px`);
      assert.deepEqual([mock.rows, mock.focusable, mock.container], [1, 0, 'inline-size'], mock.name);
    }
  }));
}

test('at 1280 px the mocks keep the legacy sizes', options, () => withPage('/language-course.html', {}, async (page) => {
  const mocks = await page.evaluate(MOCKS);
  const expected = Math.min(46, Math.max(25, 0.033 * (await page.evaluate('innerWidth'))));
  assert.deepEqual(mocks.map(({ name }) => name), NAMES);
  for (const mock of mocks) {
    assert.ok(Math.abs(mock.title - expected) < 0.05, `${mock.name}: title ${mock.title} px, expected ${expected.toFixed(2)} px`);
    assert.deepEqual([mock.rows, mock.focusable, mock.container], [1, 0, 'normal'], mock.name);
  }
}));

test('the pictured buttons are no keyboard stops, and the swatches are', options, () => withPage('/language-course.html', { width: 390 }, async (page) => {
  const found = await page.evaluate(`({
    pictured: [...document.querySelectorAll('.lc-button, .lc-plan__button')].map((el) => el.tagName + ' ' + el.tabIndex),
    swatches: [...document.querySelectorAll('.lc-swatch')].map((el) => el.tagName + ' ' + el.tabIndex),
  })`);
  assert.deepEqual(new Set(found.pictured), new Set(['SPAN -1']));
  assert.equal(found.pictured.length, 6);
  assert.deepEqual(found.swatches, Array(6).fill('BUTTON 0'));
}));

test('the Ukrainian page marks the English of the hero and the mocks as English, and names the people in Ukrainian', options, () => withPage('/uk/language-course.html', {}, async (page) => {
  const found = await page.evaluate(`({
    title: document.querySelector('.lc-hero__title').lang,
    mocks: [...document.querySelectorAll('[data-scaled-mock]')].map((mock) => mock.lang),
    people: [...document.querySelectorAll('.lc-teacher__photo, .lc-review__photo')].map((img) => img.lang + ' ' + img.alt),
  })`);
  assert.deepEqual(found, {
    title: 'en',
    mocks: ['en', 'en', 'en'],
    people: ['uk Оксана', 'uk Андрій', 'uk Ірина', 'uk Дмитро', 'uk Ганна', 'uk Вадим', 'uk Аліса'],
  });
}));

const LOOK = `(() => {
  const colour = (selector) => getComputedStyle(document.querySelector(selector)).color;
  const look = (el) => getComputedStyle(el).fontSize + ' ' + getComputedStyle(el).color;
  return {
    paper: getComputedStyle(document.querySelector('.case-page')).backgroundColor,
    header: getComputedStyle(document.querySelector('.site-header__bar')).backgroundColor,
    privacy: colour('.privacy-open'),
    labels: [...new Set([...document.querySelectorAll('.lc-card__label, .lc-card__hint')].map(look))],
    copy: look(document.querySelector('.lc-card__copy')),
    red: [colour('.lc-swatch--red .lc-swatch__name'), colour('.lc-swatch--red .lc-swatch__hex')],
  };
})()`;

test('in both themes the kit labels, the red swatch and the paper look as K5 and the legacy page say', options, async () => {
  // The legacy page's dark paper and header are cool; its Privacy control kept the site's warm grey.
  const expected = {
    light: { paper: 'rgb(244, 241, 232)', header: 'rgb(222, 220, 214)', privacy: 'rgb(111, 106, 89)' },
    dark: { paper: 'rgb(11, 12, 16)', header: 'rgb(27, 29, 39)', privacy: 'rgb(154, 146, 130)' },
  };
  for (const theme of ['light', 'dark']) {
    await withPage('/language-course.html', { theme }, async (page) => {
      assert.deepEqual(await page.evaluate(LOOK), {
        ...expected[theme],
        labels: ['12px rgb(111, 106, 89)'],
        copy: '12px rgb(30, 63, 207)',
        red: ['rgb(255, 255, 255)', 'rgb(255, 255, 255)'],
      }, theme);
    });
  }
});

test('the light theme\'s muted texts are the site\'s muted colour (K5)', options, () => withPage('/language-course.html', {}, async (page) => {
  const colours = await page.evaluate(`[...new Set([...document.querySelectorAll('.lc-hero__year, .lc-fact__label, .case-next__label')].map((el) => getComputedStyle(el).color))]`);
  assert.deepEqual(colours, ['rgb(111, 106, 89)']);
}));

test('the call to action stands still, and with reduced motion nothing moves', options, () => withPage('/language-course.html', { reducedMotion: true }, async (page) => {
  assert.equal(await page.evaluate(`getComputedStyle(document.querySelector('.case-cta')).animationName`), 'none');
  await until(page, `document.getAnimations().every((motion) => motion.playState !== 'running')`);
}));

test('the cursor ring grows over a pictured button', options, () => withPage('/language-course.html', {}, async (page) => {
  const [x, y] = await centreOf(page, '.lc-card--buttons .lc-button');
  await page.mouseMove(x - 200, y + 200);
  await page.mouseMove(x, y);
  await until(page, `document.querySelector('[data-js="cursor-ring"]').hasAttribute('data-over')`);
}));

test('without a script every part shows, the swatches show their codes, and the copy hint is gone', options, () => withPage('/language-course.html', { scripts: false }, async (page) => {
  const found = await page.evaluate(`({
    hint: document.querySelector('.lc-card__copy').getClientRects().length,
    codes: [...document.querySelectorAll('.lc-swatch__hex')].map((el) => el.textContent),
    parts: [...document.querySelectorAll('.lc-part')].filter((el) => el.getClientRects().length > 0).length,
  })`);
  assert.deepEqual(found, { hint: 0, codes: ['#122A66', '#234299', '#E1251B', '#A9BEEF', '#EEF0F4', '#FFFFFF'], parts: 7 });
}));

/** After the fonts settled: the Cyrillic texts set in the typeface, and which of its Cyrillic faces loaded. */
const cyrillic = (family) => `(async () => {
  const letters = /[\\u0400-\\u04FF]/;
  const own = (el) => [...el.childNodes].some((node) => node.nodeType === 3 && letters.test(node.textContent));
  const users = [...document.querySelectorAll('main *')].filter((el) => getComputedStyle(el).fontFamily.startsWith('${family}') && own(el));
  if (users[0]) users[0].scrollIntoView({ block: 'center', behavior: 'instant' });
  await document.fonts.ready;
  await Promise.all(users.slice(0, 1).map((el) => document.fonts.load(getComputedStyle(el).font, el.textContent)));
  const faces = [...document.fonts].filter((face) => face.family.includes('${family}') && face.unicodeRange.includes('U+400-45F'));
  return { users: users.length, faces: faces.length, loaded: faces.filter((face) => face.status === 'loaded').length };
})()`;

test('the Ukrainian names of the UI kit are in Mulish\'s Cyrillic; the English page does not fetch it', options, async () => {
  await withPage('/uk/language-course.html', {}, async (page) => {
    assert.deepEqual(await page.evaluate(cyrillic('Mulish')), { users: 6, faces: 2, loaded: 2 });
  });
  await withPage('/language-course.html', {}, async (page) => {
    assert.deepEqual(await page.evaluate(cyrillic('Mulish')), { users: 0, faces: 2, loaded: 0 });
  });
});
