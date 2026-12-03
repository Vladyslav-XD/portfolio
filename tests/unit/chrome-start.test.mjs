// Chrome's start for the browser tests (tests/lib/chrome.mjs): a start that does not finish in time is stopped and
// tried once more with a fresh profile; a second failure ends the run at once with a clear message instead of
// hanging until the job's time limit; every failed start leaves one line in the log. A stand-in for Chrome (a small
// Node script) plays the browser that never starts, so these checks need no Chrome and take about a second.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { startBrowser } from '../lib/browser.mjs';
import { launchChrome } from '../lib/chrome.mjs';
import { waitFor } from '../lib/wait.mjs';

const START_MS = 400;

// The stand-in: notes its process id and profile, then either never starts (mode "never") or starts on its second
// run only (mode "second"), by writing the file Chrome writes when it listens. It stays alive until it is killed.
const STAND_IN = `
const [mode, notes] = process.argv.slice(2);
const fs = require('node:fs'), path = require('node:path');
const profile = process.argv.find((arg) => arg.startsWith('--user-data-dir=')).slice('--user-data-dir='.length);
const runs = fs.existsSync(path.join(notes, 'runs')) ? fs.readFileSync(path.join(notes, 'runs'), 'utf8').split('\\n').filter(Boolean) : [];
fs.appendFileSync(path.join(notes, 'runs'), process.pid + ' ' + profile + '\\n');
if (mode === 'second' && runs.length === 1) fs.writeFileSync(path.join(profile, 'DevToolsActivePort'), '9\\n/devtools/browser/stand-in\\n');
setInterval(() => {}, 1000);
`;

function standIn(mode) {
  const notes = mkdtempSync(path.join(tmpdir(), 'vf-chrome-stand-in-'));
  const script = path.join(notes, 'chrome.cjs');
  writeFileSync(script, STAND_IN);
  const runs = () => readFileSync(path.join(notes, 'runs'), 'utf8').split('\n').filter(Boolean).map((line) => {
    const [pid, profile] = line.split(' ');
    return { pid: Number(pid), profile };
  });
  return { command: [process.execPath, script, mode, notes], runs, remove: () => rmSync(notes, { recursive: true, force: true }) };
}

const alive = (pid) => { try { process.kill(pid, 0); return true; } catch { return false; } };

test('a start that never finishes is tried once more with a fresh profile, then the run fails at once with a clear message', async (t) => {
  const log = t.mock.method(console, 'error', () => {});
  const chrome = standIn('never');
  try {
    const began = Date.now();
    await assert.rejects(launchChrome({ command: chrome.command, startMs: START_MS }), /Chrome did not start in 2 tries of 0\.4 seconds each/);
    assert.ok(Date.now() - began < 4 * START_MS + 3000, 'it waited longer than two starts');
    const runs = chrome.runs();
    assert.equal(runs.length, 2, 'Chrome was started twice, no more');
    assert.notEqual(runs[0].profile, runs[1].profile, 'the second start has a fresh profile');
    assert.deepEqual(runs.filter((run) => alive(run.pid)), [], 'a Chrome that did not start is still running');
    assert.deepEqual(runs.filter((run) => existsSync(run.profile)), [], 'a profile is left behind');
    assert.deepEqual(log.mock.calls.map((call) => call.arguments.join(' ')), [
      'Chrome did not start within 0.4 seconds (try 1 of 2).',
      'Chrome did not start within 0.4 seconds (try 2 of 2).',
    ]);
  } finally {
    chrome.remove();
  }
});

test('when Chrome does not start, the test server is closed too, so nothing keeps the test file running', async (t) => {
  t.mock.method(console, 'error', () => {});
  const chrome = standIn('never');
  const servers = () => process.getActiveResourcesInfo().filter((kind) => kind === 'TCPServerWrap').length;
  try {
    const before = servers();
    await assert.rejects(startBrowser({ start: { command: chrome.command, startMs: START_MS } }), /Chrome did not start/);
    // a closed server lets go of its handle a moment after close()
    await waitFor(() => servers() === before, 'the test server to close', 2000);
  } finally {
    chrome.remove();
  }
});

test('when the second start works, the tests go on, with one line in the log for the failed start', async (t) => {
  const log = t.mock.method(console, 'error', () => {});
  const chrome = standIn('second');
  try {
    const browser = await launchChrome({ command: chrome.command, startMs: START_MS });
    const [first, second] = chrome.runs();
    assert.ok(!alive(first.pid), 'the Chrome that did not start is still running');
    assert.ok(alive(second.pid), 'the Chrome that started is not running');
    assert.equal(log.mock.calls.length, 1);
    await browser.close();
    assert.ok(!alive(second.pid), 'close() leaves Chrome running');
    assert.ok(!existsSync(second.profile), 'close() leaves the profile behind');
  } finally {
    chrome.remove();
  }
});
