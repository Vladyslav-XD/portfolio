// The test library itself, against real Chrome: when Chrome gives no answer, the error says what was asked and what
// the page was doing (a page process that is busy, the page's fault; or a process that stalled on this machine, the
// one case a test may run once more; both with the processor time of Chrome's processes and Chrome's own log), and a
// page that never settles is an error with a reason. So a red run
// names its cause. A test's tab closes when the test lets go of it. The sideways check lets text run past the window
// only inside a box that scrolls or clips sideways and fits in it. The 12 px check leaves out only the text inside a
// mock marked data-scaled-mock (Language Course on phones), which the contrast check still reads. And a moment the page
// notes stands exactly among its requests.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { NOTE_MOMENT, contrast, noSidewaysScroll, noSmallText, onceMoreIfStalled, problems, settle, startBrowser, watchMoments } from '../lib/browser.mjs';
import { chromeProcesses } from '../lib/chrome-processes.mjs';

let browser;
before(async () => { browser = await startBrowser(); });
after(async () => { await browser?.close(); });

const options = { timeout: 60000 };

test('no answer, a promise that never settles: the error names the expression and says the page is not busy', options, async () => {
  const page = await browser.open('/404.html', { width: 390 });
  try {
    page.answerWithin(1000);
    await assert.rejects(page.evaluate('new Promise(() => { window.__never = true; })'), (error) => {
      assert.match(error.message, /^Chrome did not answer Runtime\.evaluate within 1 seconds/);
      assert.match(error.message, /Asked: new Promise\(\(\) => \{ window\.__never = true; \}\)\./);
      assert.match(error.message, /still answers a simple question/);
      return true;
    });
    assert.equal(await page.evaluate('window.__never'), true, 'the page goes on answering');
  } finally { page.disconnect(); }
});

test('no answer, busy scripts: the error says a page process is busy; it is not a stall', options, async () => {
  const page = await browser.open('/404.html', { width: 390 });
  try {
    page.answerWithin(1000);
    // Busy for longer than the wait for the answer and the questions after it take together.
    await assert.rejects(page.evaluate('(() => { const end = Date.now() + 9000; while (Date.now() < end); return 1; })()'), (error) => {
      assert.match(error.message, /Asked: \(\(\) => \{ const end .* The page answers nothing at all and a page process is busy: a script, layout or drawing that does not end\. .*renderer \d+ running( in \w+)?, [1-9]\.\d\d s/);
      assert.equal(error.stalled, false);
      return true;
    });
  } finally { page.disconnect(); }
});

/** Chrome's renderer processes. */
const renderers = () => chromeProcesses(browser.pid).filter(({ kind }) => kind === 'renderer').map(({ pid }) => pid);

test('Chrome\'s processes: Chrome itself and its renderers, each with its state and processor time', options, async () => {
  const page = await browser.open('/404.html', { width: 390 });
  try {
    const found = chromeProcesses(browser.pid);
    assert.equal(found.find(({ pid }) => pid === browser.pid)?.kind, 'browser');
    assert.ok(found.some(({ kind }) => kind === 'renderer'), 'a renderer is among them');
    for (const { state, cpu } of found) {
      assert.match(state, /^[A-Za-z]$/);
      assert.ok(Number.isFinite(cpu) && cpu >= 0, `processor time ${cpu}`);
    }
  } finally { page.disconnect(); }
});

test('no answer, a page process that stalled: the error says no page process is busy, and marks it stalled', options, async () => {
  const page = await browser.open('/404.html', { width: 390 });
  const stopped = renderers();
  assert.ok(stopped.length > 0, 'Chrome has renderer processes');
  try {
    page.answerWithin(1000);
    // As on GitHub's runner on 4 and 7 Dec 2026: the page's process does nothing at all for a while.
    for (const pid of stopped) process.kill(pid, 'SIGSTOP');
    await assert.rejects(page.evaluate('document.title'), (error) => {
      assert.match(error.message, /The page answers nothing at all and no page process is busy: it has stalled on this machine\. Chrome itself still answers, with \d+ tabs open; free memory [\d.]+ of [\d.]+ GB, load [\d. ]+\./);
      // On Linux the state also says where the kernel holds the process: "stopped in do_signal_stop".
      assert.match(error.message, new RegExp(`Processor time of Chrome's processes in [\\d.]+ s: .*renderer ${stopped[0]} stopped( in \\w+)?, 0\\.00 s`));
      assert.match(error.message, /Chrome's own log, last 2 minutes: /);
      assert.equal(error.stalled, true);
      return true;
    });
  } finally {
    for (const pid of stopped) { try { process.kill(pid, 'SIGCONT'); } catch { /* gone */ } }
    page.disconnect();
  }
});

test('onceMoreIfStalled runs a test again after a stall, once; never after a failure of the page', async () => {
  const stall = () => Object.assign(new Error('stalled'), { stalled: true });
  let runs = 0;
  assert.equal(await onceMoreIfStalled('a test', async () => { runs += 1; if (runs === 1) throw stall(); return 'done'; }), 'done');
  assert.equal(runs, 2);
  runs = 0;
  await assert.rejects(onceMoreIfStalled('a test', async () => { runs += 1; throw stall(); }), /stalled/);
  assert.equal(runs, 2, 'a second stall fails the test');
  runs = 0;
  await assert.rejects(onceMoreIfStalled('a test', async () => { runs += 1; throw new Error('a check failed'); }), /a check failed/);
  assert.equal(runs, 1, 'a failure is never run again');
});

test('a test\'s tab closes when the test lets go of it', options, async () => {
  const page = await browser.open('/404.html', { width: 390 });
  assert.ok((await browser.tabs()).includes(page.id), 'the tab is open');
  page.disconnect();
  const deadline = Date.now() + 5000;
  while ((await browser.tabs()).includes(page.id) && Date.now() < deadline) await new Promise((resolve) => setTimeout(resolve, 100));
  assert.ok(!(await browser.tabs()).includes(page.id), 'the tab is gone');
});

test('settle: a page that grows faster than it is scrolled is an error with its heights, not a wait without end', options, async () => {
  const page = await browser.open('/404.html', { width: 390, height: 664 });
  try {
    // A block at the end of the page that gets 2000 px higher every 20 ms: faster than settle() scrolls.
    await page.evaluate(`(() => { const more = document.body.appendChild(document.createElement('div')); let high = 0; setInterval(() => { more.style.height = (high += 2000) + 'px'; }, 20); })()`);
    await assert.rejects(settle(page), /The page did not settle: its end was not reached in 200 screens \(height \d+ px at first, \d+ px now, window 664 px high\)/);
  } finally { page.disconnect(); }
});

test('the sideways check: text may run past the window inside a box that scrolls or clips sideways, if that box fits in it', options, async () => {
  const page = await browser.open('/404.html', { width: 390, height: 664 });
  try {
    await page.evaluate(`(() => {
      const add = (className, overflowX, width, text) => {
        const box = document.body.appendChild(document.createElement('div'));
        box.className = className;
        if (overflowX) Object.assign(box.style, { overflowX, width });
        const line = box.appendChild(document.createElement('p'));
        Object.assign(line.style, { width: '900px', margin: '0' });
        line.textContent = text;
        return line;
      };
      add('scrolls', 'auto', '300px', 'In a table that scrolls');
      add('clips', 'hidden', '300px', 'In a ticker band that clips').style.transform = 'translateX(-700px)';
      add('wide-band', 'hidden', '600px', 'In a band wider than the window');
      add('plain', '', '', 'Too wide on its own');
    })()`);
    assert.deepEqual(await problems(page, noSidewaysScroll), [
      'the page is 900 px wide in a 390 px window',
      '<div.wide-band> "In a band wider than the window", which scrolls or clips sideways, runs outside the window',
      '<p> "Too wide on its own" runs outside the window',
    ]);
  } finally { page.disconnect(); }
});

test('the 12 px check skips text only inside an element marked data-scaled-mock; the contrast check still reads it', options, async () => {
  const page = await browser.open('/404.html', { width: 390, height: 664 });
  try {
    await page.evaluate(`(() => {
      const box = document.body.appendChild(document.createElement('div'));
      Object.assign(box.style, { position: 'fixed', top: '0', left: '0', zIndex: '1000', background: '#fff' });
      const add = (attribute, text, color) => {
        const holder = box.appendChild(document.createElement('div'));
        if (attribute) holder.setAttribute(attribute, '');
        const line = holder.appendChild(document.createElement('p'));
        Object.assign(line.style, { fontSize: '8px', margin: '0', color });
        line.textContent = text;
      };
      add('data-scaled-mock', 'Small text in a mock', '#000');
      add('data-scaled-mock', 'Pale text in a mock', '#bbb');
      add('data-scaled', 'Small text under another marker', '#000');
      add('', 'Small text with no marker', '#000');
    })()`);
    assert.deepEqual(await problems(page, noSmallText), [
      '<p> "Small text under another marker" is 8px',
      '<p> "Small text with no marker" is 8px',
    ]);
    const pale = (await problems(page, contrast)).filter((line) => line.includes('in a mock'));
    assert.deepEqual(pale, ['<p> "Pale text in a mock" has contrast 1.92:1']);
  } finally { page.disconnect(); }
});

test('a moment the page notes stands exactly between the requests made before and after it, of every kind', options, async () => {
  const page = await browser.open('/404.html', { width: 390 });
  try {
    await watchMoments(page);
    const made = page.requests.length;
    // As Clarity uploads: XMLHttpRequest for a regular upload, sendBeacon for the last one. All in one task.
    await page.evaluate(`(() => {
      const xhr = (url) => { const request = new XMLHttpRequest(); request.open('POST', url); request.send('x'); };
      xhr('/robots.txt?xhr-before'); navigator.sendBeacon('/robots.txt?beacon-before', 'x'); fetch('/robots.txt?fetch-before');
      ${NOTE_MOMENT};
      xhr('/robots.txt?xhr-after'); navigator.sendBeacon('/robots.txt?beacon-after', 'x'); fetch('/robots.txt?fetch-after');
    })()`);
    await page.sleep(300);
    const names = (urls) => urls.map((url) => new URL(url).search.slice(1));
    assert.equal(page.moments.length, 1);
    assert.deepEqual(names(page.requests.slice(made, page.moments[0].from)), ['xhr-before', 'beacon-before', 'fetch-before']);
    assert.deepEqual(names(page.requests.slice(page.moments[0].from)), ['xhr-after', 'beacon-after', 'fetch-after']);
  } finally { page.disconnect(); }
});
