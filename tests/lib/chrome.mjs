// Starts headless Chrome for the browser tests and talks to it over the DevTools protocol.
// Our own minimal client: Node's built-in WebSocket and fetch, nothing else.

import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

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

export function findChrome() {
  const found = CANDIDATES.find((file) => file && existsSync(file));
  if (!found) throw new Error('Chrome was not found. Install Google Chrome or set CHROME_BIN to its path.');
  return found;
}

async function debuggingPort(profile) {
  const file = path.join(profile, 'DevToolsActivePort');
  for (let i = 0; i < 150; i++) {
    if (existsSync(file)) {
      const port = Number(readFileSync(file, 'utf8').split('\n')[0]);
      if (port) return port;
    }
    await sleep(100);
  }
  throw new Error('Chrome did not start within 15 seconds.');
}

/** Starts Chrome. `args` are extra command-line switches. Resolves to { openPage(), close() }. */
export async function launchChrome({ args = [] } = {}) {
  const profile = mkdtempSync(path.join(tmpdir(), 'vf-chrome-'));
  const flags = [
    '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--lang=en-IE',
    '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--mute-audio', '--disable-gpu',
    // Pages see a mouse that can hover (hover: hover, pointer: fine), whatever is attached to the machine.
    // Phone sizes switch on touch emulation, which reports a touch screen instead (hover: none, pointer: coarse).
    '--blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4',
    ...(process.platform === 'linux' ? ['--no-sandbox'] : []),
    ...args,
    'about:blank',
  ];
  const chrome = spawn(findChrome(), flags, { stdio: 'ignore' });
  const stop = () => { try { chrome.kill('SIGKILL'); } catch { /* already gone */ } };
  process.once('exit', stop);
  const port = await debuggingPort(profile);
  const pages = [];
  return {
    async openPage() {
      const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
      const page = await connect(target.webSocketDebuggerUrl);
      pages.push(page);
      return page;
    },
    async close() {
      for (const page of pages) page.disconnect();
      stop();
      await sleep(150);
      rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    },
  };
}

function keyEvent(type, key, modifiers) {
  const codes = { Tab: 9, Enter: 13, Escape: 27, ' ': 32, ArrowLeft: 37, ArrowRight: 39 };
  return { type, key, code: key === ' ' ? 'Space' : key, windowsVirtualKeyCode: codes[key] || 0, modifiers, ...(key === 'Enter' ? { text: '\r' } : {}) };
}

async function connect(url) {
  const socket = new WebSocket(url);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let nextId = 0;
  const pending = new Map();
  const listeners = new Set();
  socket.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message)); else resolve(message.result);
    } else if (message.method) {
      for (const listener of listeners) listener(message);
    }
  };
  // Every command gets an answer or fails after 30 seconds, so a stuck browser is an error with a name, not a hang.
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++nextId;
    const timer = setTimeout(() => { pending.delete(id); reject(new Error(`Chrome did not answer ${method} within 30 seconds`)); }, 30000);
    pending.set(id, { resolve: (value) => { clearTimeout(timer); resolve(value); }, reject: (error) => { clearTimeout(timer); reject(error); } });
    socket.send(JSON.stringify({ id, method, params }));
  });
  const page = pageApi(send, listeners, () => socket.close());
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Network.enable');
  await send('Log.enable');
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
