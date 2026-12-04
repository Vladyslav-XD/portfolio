// The phone menu closes when focus leaves it: Tab past its last item, Shift+Tab before its first, a click or a tap
// outside it. Focus simply moves on, and the control that takes it must be in view: below the header, above the
// bottom of the window, with nothing lying over it (WCAG 2.4.11). Escape closes the menu and returns focus to the
// menu button. Both languages, both themes, from the top of the page and from further down.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { MENU_OPEN, settle, startBrowser, tapOn } from '../lib/browser.mjs';
import { until, untilEqual } from '../lib/wait.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 90000 };
const PAGES = { en: '/art.html', uk: '/uk/art.html' };

// The menu, and where the focused element is: its class, whether the menu holds it, whether it lies below the
// header (or is part of it) and above the bottom of the window, and how many of its corners something else covers.
const STATE = `(() => {
  const menu = document.querySelector('[data-js="phone-menu"]');
  const focused = document.activeElement;
  const box = focused.getBoundingClientRect();
  const headerBottom = document.querySelector('.site-header').getBoundingClientRect().bottom;
  const corners = [[box.left + 1, box.top + 1], [box.right - 2, box.top + 1], [box.left + 1, box.bottom - 2], [box.right - 2, box.bottom - 2]];
  const covered = corners.filter(([x, y]) => {
    const hit = document.elementFromPoint(x, y);
    return !hit || !(hit === focused || focused.contains(hit));
  }).length;
  return {
    open: menu.hasAttribute('data-open'),
    expanded: document.querySelector('[data-js="menu-button"]').getAttribute('aria-expanded'),
    shown: getComputedStyle(menu).display !== 'none',
    focus: focused.className.split(' ')[0] || focused.tagName,
    inMenu: menu.contains(focused),
    inView: (focused.closest('.site-header') !== null || box.top >= headerBottom) && box.bottom <= innerHeight,
    covered,
  };
})()`;

const ITEMS = `[...document.querySelectorAll('[data-js="phone-menu"] a[href], [data-js="phone-menu"] button')].filter((el) => el.getClientRects().length).length`;
const CLOSED = { open: false, expanded: 'false', shown: false, inMenu: false, inView: true, covered: 0 };

/** Opens the menu with a tap and puts keyboard focus on the menu button, `scrollY` pixels down the page. */
async function openMenu(page, scrollY) {
  await page.evaluate(`scrollTo({ top: ${scrollY}, behavior: 'instant' })`);
  await tapOn(page, '[data-js="menu-button"]');
  await until(page, MENU_OPEN);
  await page.evaluate(`document.querySelector('[data-js="menu-button"]').focus()`);
}

async function withMenuPage(lang, theme, run) {
  const page = await browser.open(PAGES[lang], { width: 390, theme });
  try {
    await settle(page);
    await run(page);
    assert.deepEqual(page.errors, []);
  } finally {
    page.disconnect();
  }
}

for (const lang of ['en', 'uk']) {
  for (const theme of ['light', 'dark']) {
    test(`phone menu, ${lang}, ${theme}: Tab past the last item closes it, and the next control is in view`, options, () => withMenuPage(lang, theme, async (page) => {
      for (const scrollY of [0, 1500]) {
        await openMenu(page, scrollY);
        const items = await page.evaluate(ITEMS);
        for (let i = 0; i < items; i++) await page.press('Tab');
        const last = await page.evaluate(STATE);
        assert.deepEqual([last.open, last.inMenu, last.focus], [true, true, 'phone-menu__talk'], `from ${scrollY} px: Tab reaches the last item`);
        await page.press('Tab');
        // Closed, and focus moves on to the first painting, which is in view.
        await untilEqual(page, STATE, { ...CLOSED, focus: 'painting-card' }, `from ${scrollY} px`);
      }
    }));

    test(`phone menu, ${lang}, ${theme}: Shift+Tab before the first item closes it, and focus is on the menu button`, options, () => withMenuPage(lang, theme, async (page) => {
      for (const scrollY of [0, 1500]) {
        await openMenu(page, scrollY);
        await page.press('Tab');
        assert.deepEqual((await page.evaluate(STATE)).inMenu, true, `from ${scrollY} px: Tab enters the menu`);
        await page.press('Tab', { shift: true });
        await untilEqual(page, STATE, { ...CLOSED, focus: 'menu-button' }, `from ${scrollY} px`);
      }
    }));
  }
}

test('phone menu: a tap outside closes it, the menu button still opens and closes it, Escape closes it and returns focus to the button', options, () => withMenuPage('en', 'light', async (page) => {
  await openMenu(page, 0);
  await tapOn(page, '.art-hero__lead');
  assert.deepEqual((await page.evaluate(STATE)).open, false, 'a tap outside the menu closes it');
  await tapOn(page, '[data-js="menu-button"]');
  assert.deepEqual((await page.evaluate(STATE)).open, true, 'a tap on the button opens it');
  await tapOn(page, '[data-js="menu-button"]');
  assert.deepEqual((await page.evaluate(STATE)).open, false, 'a second tap on the button closes it');
  await openMenu(page, 0);
  await page.press('Tab');
  await page.press('Tab');
  await page.press('Escape');
  assert.deepEqual(await page.evaluate(STATE), { ...CLOSED, focus: 'menu-button' }, 'Escape closes it and focus is on the button');
}));

for (const pathname of ['/', '/art.html']) {
  test(`phone menu on ${pathname}: the hairline stands between Theme and Language, not at the edge of the screen`, options, async () => {
    const page = await browser.open(pathname, { width: 390, height: 664 });
    try {
      await tapOn(page, '[data-js="menu-button"]');
      await until(page, MENU_OPEN);
      const lines = await page.evaluate(`[...document.querySelectorAll('.phone-menu__control')].map((control) => parseFloat(getComputedStyle(control).borderRightWidth) > 0)`);
      assert.deepEqual(lines, [true, false]);
      assert.equal(await page.evaluate(`Math.round(document.querySelector('.phone-menu__values').getBoundingClientRect().right)`), 390 - 24, 'EN / УКР ends at the padding of the row');
    } finally { page.disconnect(); }
  });
}

// The menu of every page has the same rows: Work, About, FAQ, Paintings, the two controls, Let's Talk. On the two
// smallest phones the whole menu fits under the header's bar, no text is cut and every row is a full touch target.
const ROWS = `(() => {
  const menu = document.querySelector('[data-js="phone-menu"]');
  const rows = [...menu.querySelectorAll('.phone-menu__link, .phone-menu__control, .phone-menu__talk')];
  const box = menu.getBoundingClientRect();
  const cut = (el) => el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight;
  return {
    links: rows.filter((row) => row.matches('.phone-menu__link')).map((row) => new URL(row.href).hash || new URL(row.href).pathname.replace('/uk/', '/')),
    rows: rows.length,
    lowest: Math.floor(Math.min(...rows.map((row) => row.getBoundingClientRect().height))),
    cut: rows.filter(cut).map((row) => row.textContent.trim()),
    outside: rows.filter((row) => { const r = row.getBoundingClientRect(); return r.left < 0 || r.right > innerWidth || r.top < 0 || r.bottom > innerHeight; }).length,
    fits: box.top >= 0 && box.bottom <= innerHeight,
    sideways: document.documentElement.scrollWidth > innerWidth,
  };
})()`;

for (const [width, height] of [[360, 560], [390, 664]]) {
  for (const lang of ['en', 'uk']) {
    for (const theme of ['light', 'dark']) {
      test(`phone menu of Paintings at ${width} × ${height}, ${lang}, ${theme}: Work, About, FAQ, Paintings; nothing is cut, every row is at least 44 px`, options, async () => {
        const page = await browser.open(PAGES[lang], { width, height, theme });
        try {
          await settle(page);
          await tapOn(page, '[data-js="menu-button"]');
          await until(page, MENU_OPEN);
          const menu = await page.evaluate(ROWS);
          assert.ok(menu.lowest >= 44, `the lowest row is ${menu.lowest} px`);
          assert.deepEqual({ ...menu, lowest: 44 }, { links: ['#works', '#about', '#faq', '/art.html'], rows: 7, lowest: 44, cut: [], outside: 0, fits: true, sideways: false });
          assert.deepEqual(page.errors, []);
        } finally { page.disconnect(); }
      });
    }
  }
}
