// A static server for dist/ that behaves like the Vercel deployment:
// headers from vercel.json, its "trailingSlash" rule and 404.html (status 404) for unknown addresses.
// Used by build/serve.mjs and by the browser tests.

import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4', '.pdf': 'application/pdf', '.wasm': 'application/wasm',
};

/** A vercel.json "source" as a regular expression (the subset this site uses: literals and (…) groups). */
export function sourceToRegExp(source) {
  return new RegExp(`^${source}$`);
}

/** Headers from vercel.json that apply to a path. Later rules win, as on Vercel. */
export function headersFor(pathname, config) {
  const out = {};
  for (const rule of config.headers || []) {
    if (!sourceToRegExp(rule.source).test(pathname)) continue;
    for (const { key, value } of rule.headers) out[key] = value;
  }
  return out;
}

/**
 * Where vercel.json's "trailingSlash" rule sends an address before any file is looked for, or null. false: the slash
 * comes off every address but "/". true: an address whose last part has no file extension gets one. No rule: nothing
 * is redirected, and a folder answers with its index.html at both addresses.
 */
export function slashRedirect(pathname, config) {
  const { trailingSlash } = config;
  if (trailingSlash === false && pathname.length > 1 && pathname.endsWith('/')) return pathname.replace(/\/+$/, '') || '/';
  if (trailingSlash === true && !pathname.endsWith('/') && !path.posix.extname(pathname)) return `${pathname}/`;
  return null;
}

function resolveFile(root, pathname) {
  const file = path.join(root, path.normalize(pathname));
  if (!file.startsWith(root)) return null;
  if (existsSync(file) && statSync(file).isDirectory()) {
    const index = path.join(file, 'index.html');
    return existsSync(index) ? index : null;
  }
  return existsSync(file) ? file : null;
}

/** Sends `file` with `status` and the headers in `extra`; a byte range when the request asks for one. */
function sendFile(req, res, { file, status, extra }) {
  const body = readFileSync(file);
  const type = TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream';
  const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
  if (range && status === 200) {
    const start = Number(range[1]);
    const end = range[2] ? Math.min(Number(range[2]), body.length - 1) : body.length - 1;
    res.writeHead(206, { ...extra, 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${start}-${end}/${body.length}`, 'Content-Length': end - start + 1 });
    res.end(req.method === 'HEAD' ? undefined : body.subarray(start, end + 1));
    return;
  }
  res.writeHead(status, { ...extra, 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Content-Length': body.length });
  res.end(req.method === 'HEAD' ? undefined : body);
}

/** Answers one request from `site`: { root, config, overrides }. */
function handle(req, res, { root, config, overrides }) {
  const asked = new URL(req.url, 'http://localhost');
  const moved = slashRedirect(asked.pathname, config);
  if (moved) { res.writeHead(308, { Location: moved + asked.search }); res.end(); return; }
  let pathname;
  try { pathname = decodeURIComponent(asked.pathname); } catch { pathname = '/'; }
  const extra = { 'Cache-Control': 'public, max-age=0, must-revalidate', ...headersFor(pathname, config) };
  if (overrides.has(pathname)) {
    const body = Buffer.from(overrides.get(pathname));
    res.writeHead(200, { ...extra, 'Content-Type': TYPES[path.extname(pathname).toLowerCase()] || 'application/octet-stream', 'Content-Length': body.length });
    res.end(req.method === 'HEAD' ? undefined : body);
    return;
  }
  const file = resolveFile(root, pathname);
  if (file) { sendFile(req, res, { file, status: 200, extra }); return; }
  const notFound = path.join(root, '404.html');
  if (existsSync(notFound)) { sendFile(req, res, { file: notFound, status: 404, extra }); return; }
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');
}

/**
 * Starts the server. port 0 picks a free port.
 * overrides: a Map of path → content that is served instead of the file (the tests use it to stage a page).
 * Resolves to { url, port, close(), deploy(root) }: deploy() serves another build from then on, as a new deployment
 * does (the tests use it to switch builds under an open page).
 */
export function serve({ root, config = {}, port = 0, host = '127.0.0.1', overrides = new Map() }) {
  const site = { root: path.resolve(root), config, overrides };
  const server = createServer((req, res) => handle(req, res, site));
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, host, () => {
      const actual = server.address().port;
      resolve({
        url: `http://${host}:${actual}`,
        port: actual,
        close: () => new Promise((done) => { server.closeAllConnections(); server.close(done); }),
        deploy: (next) => { site.root = path.resolve(next); },
      });
    });
  });
}
