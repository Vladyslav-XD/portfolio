// What a page was doing when Chrome gave no answer to a command (tests/lib/chrome.mjs), and the one case in which a
// test may run once more: the page's process stalled on the machine.

import { freemem, loadavg, totalmem } from 'node:os';
import { betweenLooks } from './chrome-processes.mjs';

/** How long each question after a missing answer waits. */
export const PROBE_MS = 3000;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * For the error of a command that got no answer: the expression that was evaluated, and what the page was doing. Its
 * process crashed; or a promise in the expression is simply still waiting; or a script of the page is running (the
 * debugger stops it and says where: an endless loop is the page's fault); or no script runs but a page process is
 * busy (layout or drawing that does not end: the page's fault too); or no process of a page is busy and the page
 * still answers nothing: it has stalled on this machine ({ stalled: true }; onceMoreIfStalled below). The last two
 * add the processor time of each of Chrome's processes and what Chrome wrote to its own log. On 4 and 7 Dec 2026 the
 * home page stalled on GitHub's runner, never on a Mac, not in 150 runs on a CPU six times slower either, and its
 * longest task was 57 ms there.
 */
export async function whatThePageDoes({ ask, state, listeners, chrome }, method, params) {
  const asked = method === 'Runtime.evaluate' ? ` Asked: ${params.expression.replace(/\s+/g, ' ').trim().slice(0, 160)}.` : '';
  const crashed = { text: `${asked} The page's process had crashed.` };
  if (state.crashed) return crashed;
  const alive = await ask('Runtime.evaluate', { expression: '1', returnByValue: true }, PROBE_MS).then(() => true, () => false);
  if (state.crashed) return crashed;
  if (alive) return { text: `${asked} The page still answers a simple question: its scripts are not busy, so a promise in what was asked is still waiting.` };
  const first = { at: Date.now(), processes: chrome.processes() };
  const where = await runningScript(ask, listeners);
  if (where) return { text: `${asked} The page answers nothing at all: a script of the page is running, at ${where}.` };
  const seen = betweenLooks(first.processes, chrome.processes(), Date.now() - first.at);
  const open = await chrome.tabs();
  const answers = open === null ? 'Chrome itself does not answer either' : `Chrome itself still answers, with ${open.length} tabs open`;
  const machine = `free memory ${(freemem() / 2 ** 30).toFixed(1)} of ${(totalmem() / 2 ** 30).toFixed(1)} GB, load ${loadavg().map((load) => load.toFixed(1)).join(' ')}`;
  const log = chrome.log();
  const facts = `${answers}; ${machine}. ${seen.text} Chrome's own log, last 2 minutes: ${log.length ? log.join(' | ') : 'nothing'}.`;
  if (seen.busy) return { text: `${asked} The page answers nothing at all and runs no script, but a page process is busy: layout or drawing that does not end. ${facts}` };
  return { stalled: true, text: `${asked} The page answers nothing at all, runs no script of its own and no page process is busy: it has stalled on this machine. ${facts}` };
}

/** Where a script of the page is running, from the debugger, which can stop it (an endless loop too); or null. */
async function runningScript(ask, listeners) {
  let stopped;
  const paused = new Promise((resolve) => { stopped = resolve; });
  const listener = (message) => { if (message.method === 'Debugger.paused') stopped(message.params); };
  listeners.add(listener);
  try {
    ask('Debugger.pause', {}, PROBE_MS).catch(() => { /* a stalled process does not answer */ });
    const found = await Promise.race([paused, sleep(PROBE_MS).then(() => null)]);
    if (!found) return null;
    ask('Debugger.resume', {}, PROBE_MS).catch(() => { /* it goes on as it can */ });
    return found.callFrames.slice(0, 4).map((frame) => `${frame.functionName || '(anonymous)'} (${frame.url ? frame.url.replace(/^.*\//, '') : 'evaluated'}:${frame.location.lineNumber + 1}:${frame.location.columnNumber + 1})`).join(' ← ');
  } finally { listeners.delete(listener); }
}

/**
 * Runs a test's body once more, from the start in new tabs, when Chrome stalled on this machine: the page answered
 * nothing, ran no script of its own and no page process was busy (whatThePageDoes). One line in the log says so. A
 * failure of the page itself (a check, an error, a script or a layout that never ends) is never run again, and a second
 * stall fails the test.
 */
export async function onceMoreIfStalled(label, run) {
  try {
    return await run();
  } catch (error) {
    if (!error.stalled) throw error;
    console.log(`${label}: Chrome stalled on this machine, so the test runs once more in a new tab. ${error.message}`);
    return run();
  }
}
