// The test library itself, against real Chrome: when Chrome gives no answer, the error says what was asked and what
// the page was doing (a script of its own that runs, with where it is; or a process that stalled on this machine,
// the one case a test may run once more), and a page that never settles is an error with a reason. So a red run
// names its cause. A test's tab closes when the test lets go of it. And a moment the page notes stands exactly among
// its requests.

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { NOTE_MOMENT, onceMoreIfStalled, settle, startBrowser, watchMoments } from '../lib/browser.mjs';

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

test('no answer, busy scripts: the error says a script of the page is running and where; it is not a stall', options, async () => {
  const page = await browser.open('/404.html', { width: 390 });
  try {
    page.answerWithin(1000);
    // Busy for longer than the wait for the answer and the questions after it take together.
    await assert.rejects(page.evaluate('(() => { const end = Date.now() + 9000; while (Date.now() < end); return 1; })()'), (error) => {
      assert.match(error.message, /Asked: \(\(\) => \{ const end .* The page answers nothing at all: a script of the page is running, at \(anonymous\) \(evaluated:1:\d+\)/);
      assert.equal(error.stalled, false);
      return true;
    });
  } finally { page.disconnect(); }
});

/** Chrome's renderer processes (every process under Chrome's own whose command says --type=renderer). */
function renderers(chromePid) {
  const rows = execSync('ps -ax -o pid=,ppid=,command=').toString().trim().split('\n').map((line) => line.trim().match(/^(\d+)\s+(\d+)\s+(.*)$/)).filter(Boolean);
  const ours = new Set([String(chromePid)]);
  for (let grew = true; grew;) {
    grew = false;
    for (const [, pid, parent] of rows) if (!ours.has(pid) && ours.has(parent)) { ours.add(pid); grew = true; }
  }
  return rows.filter(([, pid, , command]) => ours.has(pid) && command.includes('--type=renderer')).map(([, pid]) => Number(pid));
}

test('no answer, a page process that stalled: the error says it runs no script while Chrome answers, and marks it stalled', options, async () => {
  const page = await browser.open('/404.html', { width: 390 });
  const stopped = renderers(browser.pid);
  assert.ok(stopped.length > 0, 'Chrome has renderer processes');
  try {
    page.answerWithin(1000);
    // As on GitHub's runner on 4 and 7 Dec 2026: the page's process does nothing at all for a while.
    for (const pid of stopped) process.kill(pid, 'SIGSTOP');
    await assert.rejects(page.evaluate('document.title'), (error) => {
      assert.match(error.message, /The page answers nothing at all and runs no script of its own: its process has stalled on this machine\. Chrome itself still answers, with \d+ tabs open; free memory [\d.]+ of [\d.]+ GB, load [\d. ]+\./);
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
