// Starts headless Chrome for the browser tests and talks to it over the DevTools protocol.
// Our own minimal client: Node's built-in WebSocket and fetch, nothing else.

import { spawn } from 'node:child_process';
import { closeSync, existsSync, mkdtempSync, openSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { chromeProcesses, recentLog } from './chrome-processes.mjs';
import { PROBE_MS, whatThePageDoes } from './no-answer.mjs';

const CANDIDATES = [
  process.env.CHROME_BIN,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// How long one start of Chrome may take (a healthy start takes about a second). On GitHub's runners a start sometimes
// never finishes: on 2026-12-03 two runs waited for it until their job's time limit. Such a start is stopped and tried
// once more, with a fresh profile; only the start is tried again, never a test.
const START_MS = 20000;
const TRIES = 2;
/** Chrome's own log (its stderr), in its profile. */
const LOG = 'chrome.log';

export function findChrome() {
  const found = CANDIDATES.find((file) => file && existsSync(file));
  if (!found) throw new Error('Chrome was not found. Install Google Chrome or set CHROME_BIN to its path.');
  return found;
}

const running = (chrome) => chrome.exitCode === null && chrome.signalCode === null;

/** The port Chrome listens on, or null when it has not said so within `limit` ms or has quit. */
async function debuggingPort(chrome, profile, limit) {
  const file = path.join(profile, 'DevToolsActivePort');
  for (const end = Date.now() + limit; Date.now() < end && running(chrome);) {
    if (existsSync(file)) {
      const port = Number(readFileSync(file, 'utf8').split('\n')[0]);
      if (port) return port;
    }
    await sleep(100);
  }
  return null;
}

/** Ends a Chrome process, waits until it is gone (at most 2 seconds) and deletes its profile. */
async function stop(started) {
  const { chrome, profile, kill } = started;
  process.off('exit', kill);
  if (running(chrome)) {
    const gone = new Promise((resolve) => { chrome.once('exit', resolve); setTimeout(resolve, 2000); });
    kill();
    await gone;
  }
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
}

/** One start, with a fresh profile: { chrome, profile, kill, port }, or null after stopping a start that did not finish. */
async function startOnce(command, args, limit) {
  const profile = mkdtempSync(path.join(tmpdir(), 'vf-chrome-'));
  // Chrome's own log goes to a file in its profile; the error of a page that stalled quotes its last lines.
  const log = openSync(path.join(profile, LOG), 'w');
  const flags = [
    '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--lang=en-IE', '--enable-logging=stderr',
    '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--mute-audio', '--disable-gpu',
    // Pages see a mouse that can hover (hover: hover, pointer: fine), whatever is attached to the machine.
    // Phone sizes switch on touch emulation, which reports a touch screen instead (hover: none, pointer: coarse).
    '--blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4',
    ...(process.platform === 'linux' ? ['--no-sandbox'] : []),
    ...args,
    'about:blank',
  ];
  const chrome = spawn(command[0], [...command.slice(1), ...flags], { stdio: ['ignore', 'ignore', log] });
  closeSync(log);
  chrome.on('error', () => { /* it could not start at all: seen as "did not start" below */ });
  // Chrome never keeps the tests' process alive on its own; it is killed when that process ends.
  chrome.unref();
  const kill = () => { try { chrome.kill('SIGKILL'); } catch { /* already gone */ } };
  process.once('exit', kill);
  const started = { chrome, profile, kill, port: await debuggingPort(chrome, profile, limit) };
  if (started.port) return started;
  await stop(started);
  return null;
}

// How long a command waits for Chrome's answer (the questions after a missing answer: tests/lib/no-answer.mjs).
const ANSWER_MS = 30000;

// A page under test never hands an address to another program. Chrome would pass a mailto: link to the mail app of
// the computer the tests run on, which opens a letter there on every run. Every page gets this script before its
// own: such a navigation is cancelled and noted in window.__handedOver, where a test can read it.
const STAY_IN_BROWSER = `window.__handedOver = [];
if (window.navigation) navigation.addEventListener('navigate', (event) => {
  if (/^(https?|about|blob|data|file):/.test(event.destination.url)) return;
  window.__handedOver.push(event.destination.url);
  event.preventDefault();
});`;

/**
 * Starts Chrome. `args` are extra command-line switches; `command` and `startMs` are for tests/unit/chrome-start.test.mjs
 * (a stand-in for Chrome, a shorter limit). Resolves to { openPage(), close() }. Each start that does not finish within
 * the limit writes one line to the log; after the second, the promise fails at once, with nothing left running.
 */
export async function launchChrome({ args = [], command = [findChrome()], startMs = START_MS } = {}) {
  for (let attempt = 1; attempt <= TRIES; attempt++) {
    const started = await startOnce(command, args, startMs);
    if (started) return browserApi(started);
    console.error(`Chrome did not start within ${startMs / 1000} seconds (try ${attempt} of ${TRIES}).`);
  }
  throw new Error(`Chrome did not start in ${TRIES} tries of ${startMs / 1000} seconds each. No test was run again. If it happens again, re-run the job; if it happens often, look at the Chrome of that machine.`);
}

/** The ids of the tabs open in this Chrome, or null when Chrome itself does not answer within PROBE_MS. */
async function openTabs(port) {
  try {
    const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`, { signal: AbortSignal.timeout(PROBE_MS) })).json();
    return targets.filter((target) => target.type === 'page').map((target) => target.id);
  } catch { return null; }
}

function browserApi(started) {
  const pages = [];
  /** What the error of a page without an answer looks at besides the page (tests/lib/no-answer.mjs). */
  const chrome = {
    tabs: () => openTabs(started.port),
    processes: () => chromeProcesses(started.chrome.pid),
    log: () => recentLog(path.join(started.profile, LOG)),
  };
  return {
    /** The process id of Chrome itself (tests/browser/test-library.test.mjs stops its renderers). */
    pid: started.chrome.pid,
    tabs: chrome.tabs,
    async openPage() {
      const target = await (await fetch(`http://127.0.0.1:${started.port}/json/new?about:blank`, { method: 'PUT' })).json();
      const page = await connect(target.webSocketDebuggerUrl, chrome);
      page.id = target.id;
      // A test's tab is closed when the test lets go of it. Tabs left open kept their pages, and a process each, for
      // the rest of the file: about 250 in pages.test.mjs.
      const disconnect = page.disconnect;
      page.disconnect = () => {
        disconnect();
        fetch(`http://127.0.0.1:${started.port}/json/close/${target.id}`).catch(() => { /* Chrome has already gone */ });
      };
      pages.push(page);
      return page;
    },
    async close() {
      for (const page of pages) page.disconnect();
      await stop(started);
    },
  };
}

function keyEvent(type, key, modifiers) {
  const codes = { Tab: 9, Enter: 13, Escape: 27, ' ': 32, ArrowLeft: 37, ArrowRight: 39 };
  return { type, key, code: key === ' ' ? 'Space' : key, windowsVirtualKeyCode: codes[key] || 0, modifiers, ...(key === 'Enter' ? { text: '\r' } : {}) };
}

async function connect(url, chrome) {
  const socket = new WebSocket(url);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let nextId = 0;
  const pending = new Map();
  const listeners = new Set();
  const state = { crashed: false, answerMs: ANSWER_MS };
  socket.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.method === 'Inspector.targetCrashed') state.crashed = true;
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message)); else resolve(message.result);
    } else if (message.method) {
      for (const listener of listeners) listener(message);
    }
  };
  const ask = (method, params, ms) => new Promise((resolve, reject) => {
    const id = ++nextId;
    const timer = setTimeout(() => { pending.delete(id); reject(Object.assign(new Error(`Chrome did not answer ${method} within ${ms / 1000} seconds`), { unanswered: true })); }, ms);
    pending.set(id, { resolve: (value) => { clearTimeout(timer); resolve(value); }, reject: (error) => { clearTimeout(timer); reject(error); } });
    socket.send(JSON.stringify({ id, method, params }));
  });
  // Every command gets an answer or fails after 30 seconds, so a stuck browser is an error with a name, not a hang.
  // The error says what was asked and what the page was doing, so a red run names its cause.
  const send = (method, params = {}) => ask(method, params, state.answerMs).catch(async (error) => {
    if (!error.unanswered) throw error;
    const found = await whatThePageDoes({ ask, state, listeners, chrome }, method, params);
    throw Object.assign(new Error(`${error.message}${found.text}`), { stalled: found.stalled === true });
  });
  const page = pageApi(send, listeners, () => socket.close());
  /** For tests of this file: a shorter wait for an answer. */
  page.answerWithin = (ms) => { state.answerMs = ms; };
  await send('Inspector.enable');
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Page.addScriptToEvaluateOnNewDocument', { source: STAY_IN_BROWSER });
  // The window has the keyboard focus, as a visitor's has. Without this a page that got no real click or key press
  // has no focus: :focus styles are not drawn (a screenshot misses them) and focus events do not reach the page.
  await send('Emulation.setFocusEmulationEnabled', { enabled: true });
  await send('Network.enable');
  await send('Log.enable');
  // On from the start: only then can the debugger stop a script that is already running and say where it is
  // (whatThePageDoes). No page of the site has a debugger statement.
  await send('Debugger.enable');
  return page;
}

function pageApi(send, listeners, disconnect) {
  const waitFor = (method, timeout = 20000) => new Promise((resolve) => {
    const finish = (value) => { clearTimeout(timer); listeners.delete(listener); resolve(value); };
    const listener = (message) => { if (message.method === method) finish(message.params); };
    const timer = setTimeout(() => finish(null), timeout);
    listeners.add(listener);
  });
  return {
    send,
    disconnect,
    on(listener) { listeners.add(listener); return () => listeners.delete(listener); },
    /** Evaluates an expression (it may be a promise) and returns its JSON value. */
    async evaluate(expression) {
      const result = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true, timeout: 30000 });
      if (result.exceptionDetails) throw new Error(`In the page: ${result.exceptionDetails.exception?.description || result.exceptionDetails.text}`);
      return result.result.value;
    },
    async goto(url, settle = 300) {
      const loaded = waitFor('Page.loadEventFired');
      await send('Page.navigate', { url });
      await loaded;
      await sleep(settle);
    },
    async viewport(width, height) {
      const phone = width < 900;
      await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: phone });
      await send('Emulation.setTouchEmulationEnabled', { enabled: phone });
      await sleep(150); // let the page lay itself out for the new size before the next action
    },
    /** features: { 'prefers-reduced-motion': 'reduce' } and the like. */
    media(features) {
      return send('Emulation.setEmulatedMedia', { features: Object.entries(features).map(([name, value]) => ({ name, value })) });
    },
    language(tag) {
      return send('Emulation.setUserAgentOverride', { userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36', acceptLanguage: tag });
    },
    ...inputApi(send),
    /** A PNG of the window, or of `clip`: { x, y, width, height } in page coordinates. */
    async screenshot(clip) {
      const shot = await send('Page.captureScreenshot', { format: 'png', ...(clip ? { clip: { ...clip, scale: 1 } } : {}) });
      return Buffer.from(shot.data, 'base64');
    },
    sleep,
  };
}

/** Keys, mouse and touch, sent to the page as input events. */
function inputApi(send) {
  return {
    async press(key, { shift = false } = {}) {
      const modifiers = shift ? 8 : 0;
      await send('Input.dispatchKeyEvent', keyEvent('keyDown', key, modifiers));
      await send('Input.dispatchKeyEvent', keyEvent('keyUp', key, modifiers));
      await sleep(40);
    },
    async mouseMove(x, y) { await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y }); },
    /** modifiers: 2 = Ctrl, 4 = Meta, 8 = Shift. */
    async click(x, y, modifiers = 0) {
      for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1, modifiers });
      await sleep(60);
    },
    async tap(x, y) {
      await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
      await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await sleep(120);
    },
  };
}
