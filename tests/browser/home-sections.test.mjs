// The sections of the home page in a browser: Selected Work, More about me (habits, album, cat, distance, fundraising),
// the questions, the recommendations and the footer. Without JavaScript every closed part is open. What was decided
// on the legacy page (the list that lived in tests/legacy/check-home.mjs) and needs a browser is checked here.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { clickOn, startBrowser, tapOn } from '../lib/browser.mjs';
import { until, untilEqual } from '../lib/wait.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 120000 };
const READY = `document.querySelector('[data-js="work-show-all"]') !== null && document.querySelector('[data-js="faq-question"]').getAttribute('aria-expanded') === 'false'`;
const STILL = `document.getAnimations().every((motion) => motion.playState !== 'running')`;
// Helpers that run in the page: every element with a hook; whether an element is drawn and readable.
const IN_PAGE = `
  const all = (name, root = document) => [...root.querySelectorAll('[data-js="' + name + '"]')];
  const shown = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility === 'visible' && el.getBoundingClientRect().height > 1;
  const flags = (name, attribute) => all(name).map((el) => Number(el.hasAttribute(attribute))).join('');
`;
const inPage = (body) => `(() => { ${IN_PAGE} ${body} })()`;

async function withPage(pathname, pageOptions, run) {
  const page = await browser.open(pathname, pageOptions);
  try {
    if (pageOptions.scripts !== false) await until(page, READY);
    await run(page);
    assert.deepEqual(page.errors, [], 'console errors');
  } finally { page.disconnect(); }
}

for (const width of [390, 1280]) {
  test(`${width} px, without JavaScript: every project, More about me, every answer and every recommendation can be read; controls that need a script are not shown`, options, () => withPage('/uk/', { width, scripts: false }, async (page) => {
    const got = await page.evaluate(inPage(`return {
      rows: all('work-row').filter(shown).length,
      details: [...document.querySelectorAll('.work-row__description')].filter(shown).length,
      about: shown(document.querySelector('.about-intro')) && shown(document.querySelector('.fund')),
      habits: [...document.querySelectorAll('.habit__more')].filter(shown).length,
      answers: [...document.querySelectorAll('.faq-item__copy')].filter(shown).length,
      quotes: [...document.querySelectorAll('.rec__quote')].filter(shown).length,
      scriptOnly: [...document.querySelectorAll('.u-js-only')].filter((el) => el.getClientRects().length > 0).length,
      stories: all('work-story').filter(shown).length + all('work-read').filter(shown).length,
    };`));
    assert.deepEqual(got, { rows: 14, details: 14, about: true, habits: 5, answers: 10, quotes: 5, scriptOnly: 0, stories: 11 });
  }));
}

test('Selected Work on laptops: six rows, then all 14 and six again; a row without a case takes the keyboard focus itself', options, () => withPage('/', { width: 1280 }, async (page) => {
  const rows = inPage(`return all('work-row').filter(shown).length;`);
  assert.equal(await page.evaluate(rows), 6);
  await clickOn(page, '[data-js="work-show-all"]');
  await untilEqual(page, `[${rows}, document.querySelector('[data-js="work-show-all"]').getAttribute('aria-expanded')]`, [14, 'true']);
  assert.deepEqual(await page.evaluate(inPage(`return all('work-row').map((row) => (row.querySelector('[data-js="work-read"]') ? 'link' : row.tabIndex === 0 ? 'row' : 'none')).filter((kind) => kind !== 'link');`)), ['row', 'row', 'row'], 'the three rows without a case page');
  assert.equal(await page.evaluate(inPage(`return all('work-toggle').filter((button) => button.getClientRects().length > 0).length;`)), 0, 'no row buttons on laptops');
  // Focus in a row that is hidden again goes back to the button.
  await page.evaluate(inPage(`all('work-row').filter((row) => row.hasAttribute('data-extra') && row.tabIndex === 0).pop().focus();`));
  assert.equal(await page.evaluate(`document.activeElement.getAttribute('data-js')`), 'work-row');
  await page.evaluate(`document.querySelector('[data-js="work-show-all"]').click()`);
  await untilEqual(page, `[${rows}, document.activeElement.getAttribute('data-js')]`, [6, 'work-show-all']);
}));

test('Selected Work on laptops: a row opens under the pointer and with the keyboard focus on its link', options, () => withPage('/', { width: 1280, reducedMotion: true }, async (page) => {
  const open = inPage(`return all('work-row').map((row) => { const detail = row.querySelector('.work-detail'); return Number(getComputedStyle(detail).opacity === '1' && detail.getBoundingClientRect().height > 40); }).join('');`);
  assert.equal(await page.evaluate(open), '0'.repeat(14));
  await page.evaluate(inPage(`all('work-read')[0].focus();`));
  await page.press('Tab');
  await untilEqual(page, `[${open}, document.activeElement === document.querySelectorAll('[data-js="work-read"]')[1]]`, ['01000000000000', true]);
  await page.evaluate('document.activeElement.blur()');
  // The pointer goes to where the row is now: a row above that closes (it lost the focus) moves the rows under it,
  // and one pointer event is all a test sends, so it is sent again until the row is under it.
  const title = inPage(`const row = all('work-row')[2]; row.scrollIntoView({ block: 'center', behavior: 'instant' }); const box = row.querySelector('.work-row__title').getBoundingClientRect(); return [box.left + 20, box.top + box.height / 2];`);
  let opened = '';
  for (let attempt = 0; attempt < 20 && opened !== '00100000000000'; attempt++) {
    const [x, y] = await page.evaluate(title);
    await page.mouseMove(x + (attempt % 2), y);
    await page.sleep(150);
    opened = await page.evaluate(open);
  }
  assert.equal(opened, '00100000000000', 'the third row is open under the pointer, and only it');
}));

test('Selected Work on phones: the head of a row is a button; one row is open at a time and ends with "Read the story" and "Let’s Talk"', options, () => withPage('/', { width: 390, height: 664 }, async (page) => {
  const state = inPage(`return [flags('work-row', 'data-open'), all('work-toggle').map((button) => Number(button.getAttribute('aria-expanded') === 'true')).join(''), all('work-row').filter((row) => shown(row.querySelector('.work-row__description'))).length];`);
  assert.deepEqual(await page.evaluate(state), ['0'.repeat(14), '0'.repeat(14), 0]);
  assert.ok(await page.evaluate(inPage(`return all('work-toggle').slice(0, 6).every((button) => { const box = button.getBoundingClientRect(); return box.height >= 44 && box.width >= 300; });`)), 'the whole head is the button, at least 44 px high');
  await tapOn(page, '[aria-controls="work-01-more"]');
  await untilEqual(page, state, ['10000000000000', '10000000000000', 1]);
  await until(page, STILL);
  assert.deepEqual(await page.evaluate(inPage(`const row = all('work-row')[0]; return [shown(row.querySelector('[data-js="work-story"]')), row.querySelector('[data-js="work-story"]').getAttribute('href'), shown(row.querySelector('[data-js="talk-open"]')), row.querySelector('[data-js="work-read"]').getClientRects().length];`)), [true, '/stories/pace-tape.html', true, 0], 'the first row, Pace Tape, leads to its story');
  await tapOn(page, '[aria-controls="work-03-more"]');
  await untilEqual(page, state, ['00100000000000', '00100000000000', 1]);
  assert.ok(await page.evaluate(`document.querySelector('[aria-controls="work-03-more"]').getBoundingClientRect().top >= -1`), 'the tapped row stays on screen when a row above closes');
  await tapOn(page, '[aria-controls="work-03-more"]');
  await untilEqual(page, state, ['0'.repeat(14), '0'.repeat(14), 0]);
}));

for (const width of [390, 1280]) {
  test(`${width} px: More about me starts closed and inert, opens to its real height and closes with the focus back on its heading`, options, () => withPage('/', { width, reducedMotion: true }, async (page) => {
    const state = `(() => { const section = document.querySelector('[data-js="about"]'); const panel = section.querySelector('[data-js="about-panel"]'); return [section.hasAttribute('data-open'), section.querySelector('[data-js="about-toggle"]').getAttribute('aria-expanded'), panel.inert, Math.round(panel.getBoundingClientRect().height) > 10]; })()`;
    assert.deepEqual(await page.evaluate(state), [false, 'false', true, false]);
    await clickOn(page, '[data-js="about-toggle"]');
    await untilEqual(page, state, [true, 'true', false, true]);
    assert.ok(await page.evaluate(`(() => { const panel = document.querySelector('[data-js="about-panel"]'); return Math.abs(panel.getBoundingClientRect().height - panel.firstElementChild.getBoundingClientRect().height) <= 1 && panel.getBoundingClientRect().height > 1500; })()`), 'the panel is as high as its content');
    await until(page, `document.querySelector('[data-js="endurance"]').hasAttribute('data-run')`);
    await page.evaluate(`document.querySelector('[data-js="pronounce"]').focus()`);
    await page.evaluate(`document.querySelector('[data-js="about-toggle"]').click()`);
    await untilEqual(page, `[...${state}, document.activeElement.getAttribute('data-js')]`, [false, 'false', true, false, 'about-toggle']);
  }));
}

test('What the sport taught me: on phones one habit is open at a time, the first one at the start; on laptops all five are read side by side', options, async () => {
  const open = inPage(`return [flags('habit', 'data-open'), all('habit').map((item) => Number(shown(item.querySelector('.habit__more')))).join(''), all('habit-toggle').map((button) => button.getAttribute('aria-expanded') === 'true' ? 1 : 0).join('')];`);
  await withPage('/#about', { width: 390, reducedMotion: true }, async (page) => {
    await until(page, `document.querySelector('[data-js="about"]').hasAttribute('data-open')`);
    assert.deepEqual(await page.evaluate(open), ['10000', '10000', '10000']);
    await tapOn(page, '[data-js="habit"]:nth-child(3) [data-js="habit-toggle"]');
    await untilEqual(page, open, ['00100', '00100', '00100']);
    await tapOn(page, '[data-js="habit"]:nth-child(3) [data-js="habit-toggle"]');
    await untilEqual(page, open, ['00000', '00000', '00000']);
  });
  await withPage('/#about', { width: 1280, reducedMotion: true }, async (page) => {
    await until(page, `document.querySelector('[data-js="about"]').hasAttribute('data-open')`);
    assert.deepEqual(await page.evaluate(inPage(`const tops = all('habit').map((item) => Math.round(item.getBoundingClientRect().top)); return [all('habit').filter((item) => shown(item.querySelector('.habit__more'))).length, new Set(tops).size, all('habit-toggle').filter((button) => button.getClientRects().length > 0).length];`)), [5, 1, 0]);
  });
});

test('The album: arrows and the count step through frames and entries; a chart row shows its entry; "NOW SHOWING" sits on a solid strip', options, () => withPage('/#about', { width: 1280, reducedMotion: true }, async (page) => {
  await until(page, `document.querySelector('[data-js="about"]').hasAttribute('data-open')`);
  const state = inPage(`const slot = all('album-slot').find((el) => el.hasAttribute('data-on')); return [document.querySelector('[data-js="album-count"]').textContent, slot.dataset.slot, all('album-frame', slot).findIndex((frame) => frame.hasAttribute('data-on')), all('album-frame', slot).length, all('album-caption').filter(shown).length];`);
  const first = await page.evaluate(state);
  assert.deepEqual([first[0], first[2], first[4]], ['01 / 12', 0, 1]);
  // Every frame of the first entry, then the second entry.
  for (let frame = 1; frame < first[3]; frame++) { await clickOn(page, '[data-js="album-next"]'); await untilEqual(page, `${state}[2]`, frame); }
  await clickOn(page, '[data-js="album-next"]');
  await untilEqual(page, `${state}[0]`, '02 / 12');
  await clickOn(page, '[data-js="album-previous"]');
  await untilEqual(page, `[${state}[0], ${state}[2]]`, ['01 / 12', first[3] - 1], 'back to the last frame of the first entry');
  // A row of the charts shows its entry, and its square under the photo is the current one.
  const event = await page.evaluate(inPage(`const row = all('album-event')[4]; return [row.dataset.event, row.getAttribute('role'), row.tabIndex];`));
  assert.deepEqual(event.slice(1), ['button', 0]);
  await page.evaluate(inPage(`all('album-event')[4].focus();`));
  await untilEqual(page, `${state}[1]`, event[0]);
  assert.deepEqual(await page.evaluate(inPage(`return all('album-go').filter((button) => button.getAttribute('aria-current') === 'true').map((button) => button.dataset.slot);`)), [event[0]]);
  await page.press('ArrowRight');
  assert.notDeepEqual(await page.evaluate(state), [first[0], event[0], 0], 'the arrow keys step on');
  // The photo of the entry on show has its file; an entry far away has none yet.
  assert.ok(await page.evaluate(inPage(`const frame = all('album-frame').find((el) => el.hasAttribute('data-on')); return frame.tagName === 'VIDEO' ? Boolean(frame.getAttribute('poster')) : Boolean(frame.getAttribute('src'));`)));
  const strip = await page.evaluate(`(() => { const style = getComputedStyle(document.querySelector('.album__tag')); return [style.backgroundColor, style.opacity]; })()`);
  assert.deepEqual(strip, ['rgb(20, 17, 11)', '1'], 'ink strip, not faded');
}));

test('The cat is one toggle button named by its caption; the fundraising buttons are 44 px pills', options, () => withPage('/#about', { width: 390, reducedMotion: true }, async (page) => {
  await until(page, `document.querySelector('[data-js="about"]').hasAttribute('data-open')`);
  const cat = `(() => { const button = document.querySelector('[data-js="cat"]'); const smile = button.querySelector('.about-cat__image--smile'); return [button.getAttribute('aria-pressed'), getComputedStyle(smile).visibility, getComputedStyle(button.querySelector('.about-cat__image--vlad')).visibility]; })()`;
  assert.deepEqual(await page.evaluate(cat), ['false', 'hidden', 'visible']);
  await tapOn(page, '[data-js="cat"]');
  await untilEqual(page, cat, ['true', 'visible', 'hidden']);
  await tapOn(page, '[data-js="cat"]');
  await untilEqual(page, cat, ['false', 'hidden', 'visible']);
  const pills = await page.evaluate(`[...document.querySelectorAll('.fund__link')].map((link) => { const box = link.getBoundingClientRect(); return [box.height >= 44, parseFloat(getComputedStyle(link).borderTopLeftRadius) >= 22]; })`);
  assert.deepEqual(pills, [[true, true], [true, true]]);
}));

// The two services of the distance line, answered by the test: Chrome refuses every https address, so the page's
// own fetch is replaced before its scripts run.
const place = (answers) => `(() => {
  const answers = ${JSON.stringify(answers)};
  window.__asked = [];
  window.fetch = async (url) => {
    window.__asked.push(String(url));
    const answer = answers[new URL(url).host];
    if (!answer) throw new TypeError('Failed to fetch');
    return { ok: true, json: async () => answer };
  };
})()`;
const DISTANCE = `(() => { const line = document.querySelector('[data-js="distance"]'); return [line.hidden, document.querySelector('[data-js="distance-note"]').hidden, line.querySelector('[data-js="distance-value"]').textContent]; })()`;

test('The distance line: hidden until a service answers; kilometres rounded to 5; the second service is asked when the first fails; asked once', options, async () => {
  await withPage('/', { width: 1280, inject: place({}) }, async (page) => {
    await until(page, 'window.__asked.length === 2');
    assert.deepEqual(await page.evaluate(`[window.__asked, ${DISTANCE}]`), [['https://ipwho.is/', 'https://get.geojs.io/v1/ip/geo.json'], [true, true, '']]);
  });
  // Kyiv, from the second service.
  await withPage('/', { width: 1280, inject: place({ 'get.geojs.io': { latitude: '50.4501', longitude: '30.5234' } }) }, async (page) => {
    await untilEqual(page, DISTANCE, [false, false, '≈2,515 km']);
    await clickOn(page, '.lang-switch');
    await until(page, `location.pathname === '/uk/'`);
    await untilEqual(page, DISTANCE, [false, false, '≈2 515 км']);
    assert.equal(await page.evaluate('window.__asked.length'), 2, 'the other language asks nobody again');
  });
  // Dublin itself.
  await withPage('/uk/', { width: 390, inject: place({ 'ipwho.is': { success: true, latitude: 53.34, longitude: -6.26 } }) }, async (page) => {
    await until(page, `${DISTANCE}[0] === false`);
    assert.deepEqual(await page.evaluate(`[${DISTANCE}[2] === document.querySelector('[data-js="distance"]').dataset.near, window.__asked.length]`), [true, 1]);
  });
});

test('Questions: all closed at the start; a question opens its answer and closes the other; a closed answer is hidden from everyone', options, () => withPage('/', { width: 390, reducedMotion: true }, async (page) => {
  const state = inPage(`return [flags('faq-item', 'data-open'), all('faq-question').map((button) => Number(button.getAttribute('aria-expanded') === 'true')).join(''), [...document.querySelectorAll('.faq-item__copy')].map((copy) => Number(getComputedStyle(copy).visibility === 'visible' && copy.getBoundingClientRect().height > 1)).join('')];`);
  assert.deepEqual(await page.evaluate(state), ['0000000000', '0000000000', '0000000000']);
  await tapOn(page, '[data-js="faq-item"]:nth-child(2) [data-js="faq-question"]');
  await untilEqual(page, state, ['0100000000', '0100000000', '0100000000']);
  assert.ok(await page.evaluate(`(() => { const answer = document.querySelector('#faq-2'); return Math.abs(answer.getBoundingClientRect().height - answer.firstElementChild.getBoundingClientRect().height) <= 1; })()`), 'the answer is as high as its text');
  await tapOn(page, '[data-js="faq-item"]:nth-child(5) [data-js="faq-question"]');
  await untilEqual(page, state, ['0000100000', '0000100000', '0000100000']);
  await tapOn(page, '[data-js="faq-item"]:nth-child(5) [data-js="faq-question"]');
  await untilEqual(page, state, ['0000000000', '0000000000', '0000000000']);
}));

const RECS = inPage(`return [flags('rec', 'data-current'), all('rec-open').map((button) => Number(button.getAttribute('aria-expanded') === 'true')).join(''), document.querySelector('[data-js="recs-count"]').textContent, [...document.querySelectorAll('.rec__quote')].filter(shown).length];`);

test('Recommendations on phones: one at a time, whole, with a pager of 44 px buttons and a count', options, () => withPage('/uk/', { width: 390 }, async (page) => {
  assert.deepEqual(await page.evaluate(RECS), ['10000', '10000', '01 / 05', 1]);
  assert.deepEqual(await page.evaluate(inPage(`return [all('rec').filter((item) => item.getClientRects().length > 0).length, ...['recs-previous', 'recs-next'].map((name) => { const box = document.querySelector('[data-js="' + name + '"]').getBoundingClientRect(); return Math.min(box.width, box.height) >= 44; }), document.querySelector('[data-js="recs-pause"]').getClientRects().length];`)), [1, true, true, 0], 'one block, the pager, no Pause pill');
  assert.ok(await page.evaluate(`(() => { const quote = document.querySelector('[data-js="rec"][data-current] .rec__quote'); return quote.scrollHeight <= quote.clientHeight + 1 && getComputedStyle(quote).webkitLineClamp === 'none'; })()`), 'the quote is not folded');
  await tapOn(page, '[data-js="recs-next"]');
  await untilEqual(page, RECS, ['01000', '01000', '02 / 05', 1]);
  await tapOn(page, '[data-js="recs-previous"]');
  await tapOn(page, '[data-js="recs-previous"]');
  await untilEqual(page, RECS, ['00001', '00001', '05 / 05', 1]);
}));

test('Recommendations on laptops: a click opens a block; Pause becomes Play and back, without aria-pressed; with reduced motion there is no Pause', options, async () => {
  await withPage('/', { width: 1280 }, async (page) => {
    assert.deepEqual(await page.evaluate(RECS), ['10000', '10000', '01 / 05', 1]);
    await clickOn(page, '[data-js="rec"]:nth-child(3) [data-js="rec-open"]');
    await untilEqual(page, RECS, ['00100', '00100', '03 / 05', 1]);
    const pause = `(() => { const button = document.querySelector('[data-js="recs-pause"]'); return [button.hidden, button.textContent.trim().replace(/\\s+/g, ' '), button.hasAttribute('aria-pressed'), button.getBoundingClientRect().height >= 44]; })()`;
    assert.deepEqual(await page.evaluate(pause), [false, '❚❚ Pause', false, true]);
    await clickOn(page, '[data-js="recs-pause"]');
    await untilEqual(page, pause, [false, '▶ Play', false, true]);
    await clickOn(page, '[data-js="recs-pause"]');
    await untilEqual(page, pause, [false, '❚❚ Pause', false, true]);
    assert.equal(await page.evaluate(`document.querySelector('.recs__pager').getClientRects().length`), 0, 'no pager on laptops');
  });
  await withPage('/uk/', { width: 1280, reducedMotion: true }, async (page) => {
    assert.equal(await page.evaluate(`document.querySelector('[data-js="recs-pause"]').hidden`), true);
  });
});

// Opening a block on laptops changes no height while it grows: its panel keeps the width of an open block, so its
// text does not wrap into a narrow column for a moment. On 7 Dec 2026 the list was 1232 px high for about 0.1 s
// instead of 520, everything under it jumped, the page could scroll by itself, and a click on Pause missed it.
// The first look is taken in the click itself, when the block has just started to grow.
test('Recommendations on laptops: opening a block moves nothing under it while the block grows', options, async () => {
  for (const width of [1280, 1440]) {
    await withPage('/', { width }, async (page) => {
      await page.evaluate(`(() => {
        const list = document.querySelector('[data-js="recs"]');
        const pause = document.querySelector('[data-js="recs-pause"]');
        const note = () => window.__looks.push([Math.round(list.getBoundingClientRect().height), Math.round(pause.getBoundingClientRect().top + scrollY)]);
        document.addEventListener('click', (event) => {
          if (!event.target.closest('[data-js="rec-open"]')) return;
          note();
          const start = performance.now();
          const frame = () => { note(); if (performance.now() - start < 1400) requestAnimationFrame(frame); };
          requestAnimationFrame(frame);
        });
      })()`);
      for (const n of [3, 5, 2]) {
        await page.evaluate('window.__looks = []');
        await clickOn(page, `[data-js="rec"]:nth-child(${n}) [data-js="rec-open"]`);
        await page.sleep(1500);
        await until(page, STILL);
        const looks = await page.evaluate('window.__looks');
        const [height, pause] = looks.at(-1);
        const moved = looks.filter(([h, p]) => Math.abs(h - height) > 1 || Math.abs(p - pause) > 1);
        assert.deepEqual(moved, [], `${width} px, block ${n}: the list stays ${height} px high and Pause at ${pause} px from the top of the page while the block grows`);
      }
    });
  }
});

test('The footer: an ink WhatsApp pill; on phones it is full width and at least 48 px, and the QR code and its line are not shown; Privacy is underlined, 44 px', options, async () => {
  const footer = `(() => {
    const link = document.querySelector('.whatsapp__link');
    const style = getComputedStyle(link);
    const privacy = document.querySelector('.home-footer [data-js="privacy-open"]');
    const inner = document.querySelector('.whatsapp__text').getBoundingClientRect().width;
    return {
      colours: [style.backgroundColor, style.color],
      wide: Math.abs(link.getBoundingClientRect().width - inner) <= 1 && inner > 280, height: Math.round(link.getBoundingClientRect().height),
      qr: document.querySelector('.whatsapp__qr').getClientRects().length, note: document.querySelector('.whatsapp__note').getClientRects().length,
      privacy: [privacy.tagName, getComputedStyle(privacy).textDecorationLine, privacy.getBoundingClientRect().height >= 44],
    };
  })()`;
  await withPage('/', { width: 390 }, async (page) => {
    const got = await page.evaluate(footer);
    assert.deepEqual({ ...got, height: got.height >= 48 }, { colours: ['rgb(20, 17, 11)', 'rgb(244, 241, 232)'], wide: true, height: true, qr: 0, note: 0, privacy: ['BUTTON', 'underline', true] });
  });
  await withPage('/', { width: 1280 }, async (page) => {
    const got = await page.evaluate(footer);
    assert.deepEqual([got.colours, got.wide, got.qr, got.note, got.privacy], [['rgb(20, 17, 11)', 'rgb(244, 241, 232)'], false, 1, 1, ['BUTTON', 'underline', true]]);
  });
});
