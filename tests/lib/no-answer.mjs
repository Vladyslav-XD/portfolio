// What a page was doing when Chrome gave no answer to a command (tests/lib/chrome.mjs), and the one case in which a
// test may run once more: the page's process stalled on the machine.

import { freemem, loadavg, totalmem } from 'node:os';
import { betweenLooks } from './chrome-processes.mjs';

/** How long each question after a missing answer waits. */
export const PROBE_MS = 3000;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * For the error of a command that got no answer: the expression that was evaluated, and what the page was doing. Its
 * process crashed; or a promise in the expression is simply still waiting; or a page process is busy (a script,
 * layout or drawing that does not end: the page's fault); or no process of a page is busy and the page still answers
 * nothing: it has stalled on this machine ({ stalled: true }; onceMoreIfStalled below). The last two add the
 * processor time of each of Chrome's processes and what Chrome wrote to its own log. On 4 and 7 Dec 2026 the home
 * page stalled on GitHub's runner, never on a Mac, not in 150 runs on a CPU six times slower either, and its longest
 * task was 57 ms there. The debugger is not used: switched on for every tab from the start (cc78689) it came with
 * more stalls on GitHub (3 of 6 jobs, before 3 of about 24), and without it a running script shows as a busy process.
 */
export async function whatThePageDoes({ ask, state, chrome }, method, params) {
  const asked = method === 'Runtime.evaluate' ? ` Asked: ${params.expression.replace(/\s+/g, ' ').trim().slice(0, 160)}.` : '';
  const crashed = { text: `${asked} The page's process had crashed.` };
  if (state.crashed) return crashed;
  const alive = await ask('Runtime.evaluate', { expression: '1', returnByValue: true }, PROBE_MS).then(() => true, () => false);
  if (state.crashed) return crashed;
  if (alive) return { text: `${asked} The page still answers a simple question: its scripts are not busy, so a promise in what was asked is still waiting.` };
  const first = { at: Date.now(), processes: chrome.processes() };
  await sleep(PROBE_MS);
  const seen = betweenLooks(first.processes, chrome.processes(), Date.now() - first.at);
  const open = await chrome.tabs();
  const answers = open === null ? 'Chrome itself does not answer either' : `Chrome itself still answers, with ${open.length} tabs open`;
  const machine = `free memory ${(freemem() / 2 ** 30).toFixed(1)} of ${(totalmem() / 2 ** 30).toFixed(1)} GB, load ${loadavg().map((load) => load.toFixed(1)).join(' ')}`;
  const log = chrome.log();
  const facts = `${answers}; ${machine}. ${seen.text} Chrome's own log, last 2 minutes: ${log.length ? log.join(' | ') : 'nothing'}.`;
  if (seen.busy) return { text: `${asked} The page answers nothing at all and a page process is busy: a script, layout or drawing that does not end. ${facts}` };
  return { stalled: true, text: `${asked} The page answers nothing at all and no page process is busy: it has stalled on this machine. ${facts}` };
}

/**
 * Runs a test's body once more, from the start in new tabs, when Chrome stalled on this machine: the page answered
 * nothing and no page process was busy (whatThePageDoes). One line in the log says so. A failure of the page itself
 * (a check, an error, a script or a layout that never ends) is never run again, and a second stall fails the test.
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
