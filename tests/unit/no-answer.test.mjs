// What the error of a page without an answer reads from Chrome's processes and its own log (tests/lib/chrome-processes.mjs):
// a page process that used the processor time is busy (the page's fault, never run again); one that used none is
// waiting (Chrome or the machine); and only the log lines of the last minutes are quoted. Made-up numbers, no Chrome.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { betweenLooks, recentLog } from '../lib/chrome-processes.mjs';
import { whatThePageDoes } from '../lib/no-answer.mjs';

const proc = (pid, kind, state, cpu) => ({ pid, kind, state, cpu, waits: '' });
const BEFORE = [proc(1, 'browser', 'S', 10), proc(2, 'zygote', 'S', 0.1), proc(3, 'renderer', 'S', 4), proc(4, 'gpu-process', 'S', 2)];

test('a renderer that used most of the time is busy, and the text names every process but the zygote', () => {
  const seen = betweenLooks(BEFORE, [proc(1, 'browser', 'S', 10.02), proc(2, 'zygote', 'S', 0.1), proc(3, 'renderer', 'R', 6.9), proc(4, 'gpu-process', 'S', 2.05)], 3000);
  assert.equal(seen.busy, true);
  assert.equal(seen.text, 'Processor time of Chrome\'s processes in 3.0 s: browser 1 waiting, 0.02 s; renderer 3 running, 2.90 s; gpu-process 4 waiting, 0.05 s.');
});

test('a renderer that used no time is not busy; on Linux the text says where the kernel holds it', () => {
  const seen = betweenLooks(BEFORE, [proc(1, 'browser', 'S', 10.01), { ...proc(3, 'renderer', 'S', 4), waits: 'futex_wait_queue' }, proc(4, 'gpu-process', 'S', 2)], 3000);
  assert.equal(seen.busy, false);
  assert.match(seen.text, /renderer 3 waiting in futex_wait_queue, 0\.00 s/);
});

test('a busy GPU or browser process does not make the page busy; a stopped renderer is not busy either', () => {
  const seen = betweenLooks(BEFORE, [proc(1, 'browser', 'R', 12.9), proc(3, 'renderer', 'T', 4), proc(4, 'gpu-process', 'R', 4.9)], 3000);
  assert.equal(seen.busy, false);
  assert.match(seen.text, /renderer 3 stopped, 0\.00 s/);
});

test('a process that appeared between the looks is left out; none read at all is said so', () => {
  assert.doesNotMatch(betweenLooks(BEFORE, [proc(9, 'renderer', 'R', 3)], 3000).text, /renderer 9/);
  assert.equal(betweenLooks([], [], 3000).text, 'Processor time of Chrome\'s processes in 3.0 s: none of them could be read.');
});

test('Chrome\'s log: only lines of the last minutes, at most 12, each cut short', () => {
  const folder = mkdtempSync(path.join(tmpdir(), 'vf-log-'));
  try {
    const file = path.join(folder, 'chrome.log');
    const at = (secondsAgo) => {
      const time = new Date(Date.now() - secondsAgo * 1000);
      const two = (number) => String(number).padStart(2, '0');
      return `[100:200:${two(time.getMonth() + 1)}${two(time.getDate())}/${two(time.getHours())}${two(time.getMinutes())}${two(time.getSeconds())}.123456:ERROR:file.cc(1)]`;
    };
    const lines = [`${at(600)} old`, 'a line without a time', ...Array.from({ length: 14 }, (_, index) => `${at(30)} new ${index} ${'x'.repeat(300)}`)];
    writeFileSync(file, `${lines.join('\n')}\n`);
    const found = recentLog(file);
    assert.equal(found.length, 12);
    assert.match(found[0], /\] new 2 x/);
    assert.ok(found.every((line) => line.length === 220));
    assert.deepEqual(recentLog(path.join(folder, 'none.log')), []);
  } finally { rmSync(folder, { recursive: true, force: true }); }
});

test('the whole error: a busy page process is the page\'s fault (no second run); a waiting one is a stall', async () => {
  // A page that answers nothing and whose script the debugger cannot stop; two looks at Chrome's processes.
  const fake = (after) => {
    const looks = [BEFORE, after];
    return {
      ask: (method) => (method === 'Runtime.evaluate' ? Promise.reject(new Error('no answer')) : Promise.resolve({})),
      state: { crashed: false },
      listeners: new Set(),
      chrome: { tabs: async () => ['a', 'b'], processes: () => looks.shift(), log: () => ['[1:2:1207/212233.1:ERROR:x.cc(1)] a line'] },
    };
  };
  const [busy, waits] = await Promise.all([
    whatThePageDoes(fake([proc(1, 'browser', 'S', 10), proc(3, 'renderer', 'R', 6.5)]), 'Runtime.evaluate', { expression: 'document.title' }),
    whatThePageDoes(fake([proc(1, 'browser', 'S', 10), { ...proc(3, 'renderer', 'S', 4), waits: 'futex_wait_queue' }]), 'Runtime.evaluate', { expression: 'document.title' }),
  ]);
  assert.notEqual(busy.stalled, true);
  assert.match(busy.text, /^ Asked: document\.title\. The page answers nothing at all and runs no script, but a page process is busy: layout or drawing that does not end\. Chrome itself still answers, with 2 tabs open; .*renderer 3 running, 2\.\d\d s\. Chrome's own log, last 2 minutes: \[1:2:1207\/212233\.1:ERROR:x\.cc\(1\)\] a line\.$/);
  assert.equal(waits.stalled, true);
  assert.match(waits.text, /no page process is busy: it has stalled on this machine\. .*renderer 3 waiting in futex_wait_queue, 0\.00 s/);
});
