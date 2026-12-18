import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { APP_POLICY, APPS, appSource, cspSource } from '../../build/lib/hosting.mjs';
import { headersFor, serve, slashRedirect, sourceToRegExp } from '../../build/lib/server.mjs';
import { hosting, ROOT } from '../lib/site.mjs';

const cspRule = hosting.headers.find((rule) => rule.headers.some((header) => header.key === 'Content-Security-Policy'));
const csp = cspRule.headers.find((header) => header.key === 'Content-Security-Policy').value;

test('vercel.json builds with the checks and deploys only dist/', () => {
  assert.equal(hosting.outputDirectory, 'dist');
  assert.match(hosting.buildCommand, /^node build\/build\.mjs && node --test /);
  for (const group of ['quality', 'unit', 'static']) assert.ok(hosting.buildCommand.includes(`tests/${group}/`), `the Vercel build must run tests/${group}`);
  assert.ok(hosting.buildCommand.length <= 256, 'Vercel limits the build command to 256 characters');
});

// The Widgetbook is a finished Flutter app that the build copies unchanged; it compiles WebAssembly, which the
// site's policy refuses, so its folder is outside the site's rule and has a narrow policy of its own
// (build/lib/hosting.mjs; Vlad, 8 Dec 2026: 'self' and 'wasm-unsafe-eval', nothing more).
test('the site policy leaves out exactly the copied apps, the Pace Tape Widgetbook, which has its own narrow policy', () => {
  assert.deepEqual(APPS, ['pace-tape/widgetbook']);
  assert.equal(cspRule.source, cspSource(), 'update the CSP rule "source" in vercel.json to the value on the right');
  const rules = hosting.headers.filter((rule) => rule.headers.some((header) => header.key === 'Content-Security-Policy'));
  assert.deepEqual(rules.map((rule) => rule.source), [cspSource(), appSource()], 'two rules carry a policy: the site\'s, then the apps\'');
  assert.deepEqual(rules[1].headers, [{ key: 'Content-Security-Policy', value: APP_POLICY }]);
});

test("the Widgetbook's policy names no host: every source is 'self', 'wasm-unsafe-eval' or 'none'", () => {
  const directives = Object.fromEntries(APP_POLICY.split('; ').map((part) => { const [name, ...sources] = part.split(' '); return [name, sources]; }));
  assert.deepEqual(directives, {
    'default-src': ["'self'"], 'script-src': ["'self'", "'wasm-unsafe-eval'"], 'object-src': ["'none'"],
    'base-uri': ["'self'"], 'form-action': ["'self'"], 'frame-ancestors': ["'self'"],
  });
});

// Microsoft documents these two for Clarity (learn.microsoft.com/clarity, "Content Security Policy"); see docs/architecture.md.
const CLARITY_HOSTS = ['https://*.clarity.ms', 'https://c.bing.com'];
// Google's CSP guide, "Google Analytics without any Ads features" (developers.google.com/tag-platform/security/guides/csp).
const GOOGLE_HOSTS = {
  script: ['https://www.googletagmanager.com'],
  img: ['https://www.googletagmanager.com', 'https://*.google-analytics.com'],
  connect: ['https://www.googletagmanager.com', 'https://*.google-analytics.com', 'https://*.google.com'],
};

// The home page asks one of these roughly where the visitor is, for the distance from Dublin (features/distance.js;
// docs/architecture.md, "Other hosts in the policy"). Connections only: no script, image or frame of theirs.
const DISTANCE_HOSTS = ['https://ipwho.is', 'https://get.geojs.io'];

// The CHARON case page shows its live concept site in a frame (rebuild step 4, Vlad's decision 7 and his answer of
// 8 Dec 2026; docs/architecture.md, "Other hosts in the policy"). The host is in the policy of every page, so a soft
// navigation can arrive at CHARON; tests/static/links.test.mjs keeps the frame on the CHARON page only.
const CHARON_FRAME = 'https://charon-beta.vercel.app';

test('the Content-Security-Policy allows this site, the documented Clarity and Google Analytics hosts, the two distance services and CHARON\'s live site in a frame, nothing else', () => {
  const policy = Object.fromEntries(csp.split('; ').map((directive) => { const [name, ...sources] = directive.split(' '); return [name, sources]; }));
  const expected = {
    'default-src': ["'self'"], 'script-src': ["'self'", ...CLARITY_HOSTS, ...GOOGLE_HOSTS.script], 'style-src': ["'self'"],
    'img-src': ["'self'", ...CLARITY_HOSTS, ...GOOGLE_HOSTS.img], 'font-src': ["'self'"], 'media-src': ["'self'"],
    'connect-src': ["'self'", ...CLARITY_HOSTS, ...GOOGLE_HOSTS.connect, ...DISTANCE_HOSTS], 'frame-src': [CHARON_FRAME], 'object-src': ["'none'"],
    'base-uri': ["'self'"], 'form-action': ["'self'"], 'frame-ancestors': ["'self'"],
  };
  assert.deepEqual(policy, expected);
  assert.ok(!/unsafe-inline|unsafe-eval|data:|blob:/.test(csp), csp);
});

test('pages, their files and unknown addresses get the site policy; the Widgetbook gets its own', () => {
  const policyOf = (pathname) => headersFor(pathname, hosting)['Content-Security-Policy'];
  const inside = ['/', '/uk/', '/art.html', '/uk/art.html', '/pace-tape.html', '/uk/pace-tape.html', '/404.html', '/uk/404.html', '/no-such-page', '/uk/nothing/here',
    '/assets/site/art.0123456789.css', '/assets/documents/cv-vlad-filon.pdf', '/pace-tape/', '/pace-tape/widgetbook-old', '/uk/pace-tape/widgetbook/'];
  for (const pathname of inside) assert.equal(policyOf(pathname), csp, pathname);
  // The folder answers with the app with its slash and without it (no "trailingSlash" rule): both have the app's policy.
  const app = ['/pace-tape/widgetbook', '/pace-tape/widgetbook/', '/pace-tape/widgetbook/index.html', '/pace-tape/widgetbook/canvaskit/canvaskit.wasm'];
  for (const pathname of app) assert.equal(policyOf(pathname), APP_POLICY, pathname);
});

test('every address gets the security headers; hashed files are cached for a year', () => {
  const headers = headersFor('/uk/art.html', hosting);
  assert.equal(headers['X-Content-Type-Options'], 'nosniff');
  assert.equal(headers['Referrer-Policy'], 'strict-origin-when-cross-origin');
  assert.match(headers['Permissions-Policy'], /accelerometer=\(self\).*gyroscope=\(self\)/);
  assert.match(headers['Permissions-Policy'], /camera=\(\).*microphone=\(\).*geolocation=\(\)/);
  assert.equal(headersFor('/assets/site/art.0123456789.css', hosting)['Cache-Control'], 'public, max-age=31536000, immutable');
  assert.equal(headersFor('/art.html', hosting)['Cache-Control'], undefined);
});

// A browser prints a console warning on every page for a feature of this header that it does not know. Chrome has
// removed both: interest-cohort (FLoC) and browsing-topics (the Topics API: deprecated in Chrome 144; no other engine
// had it). The site has no ads and no ad network, so no script on it calls either, with or without an entry.
test('the Permissions-Policy header names neither browsing-topics nor interest-cohort, on any address', () => {
  for (const pathname of ['/', '/uk/art.html', '/pace-tape.html', '/pace-tape/widgetbook/', '/no-such-page']) {
    const value = headersFor(pathname, hosting)['Permissions-Policy'];
    assert.ok(value, `${pathname} has the header`);
    assert.doesNotMatch(value, /browsing-topics|interest-cohort/, `${pathname}: a feature current Chrome no longer knows; take it out of vercel.json`);
  }
});

// A page names the hashed files of its own build, which a new deployment takes away. So no page may be cached:
// vercel.json sets nothing for them, and Vercel's default ("public, max-age=0, must-revalidate") asks the server on
// every visit.
test('pages are asked for again on every visit: no Cache-Control of their own', () => {
  for (const pathname of ['/', '/art.html', '/uk/art.html', '/404.html', '/pace-tape.html']) assert.equal(headersFor(pathname, hosting)['Cache-Control'], undefined, pathname);
});

test('package.json has no dependencies and follows the Node LTS without manual bumps', () => {
  const manifest = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  for (const key of ['dependencies', 'devDependencies', 'optionalDependencies', 'peerDependencies']) assert.ok(!(key in manifest), `package.json must not have ${key}`);
  assert.deepEqual(Object.keys(manifest.scripts), ['build', 'test', 'test:site', 'test:pages', 'test:stories']);
  assert.match(manifest.engines.node, /^>=\d+$/, 'a lower bound only, so Vercel moves to each new LTS by itself');
  assert.equal(readFileSync(path.join(ROOT, '.nvmrc'), 'utf8').trim(), 'lts/*');
});

test('every "source" in vercel.json is a valid pattern', () => {
  for (const rule of hosting.headers) assert.doesNotThrow(() => sourceToRegExp(rule.source), rule.source);
});

test('cspSource() covers every address but the folders of the copied apps', () => {
  assert.equal(cspSource([]), '/(.*)');
  assert.equal(cspSource(['pace-tape/widgetbook']), '/((?!(?:pace-tape/widgetbook)(?:/|$)).*)');
  assert.equal(cspSource(['a.b', 'old/app']), '/((?!(?:a\\.b|old/app)(?:/|$)).*)');
});

test('appSource() covers the folders of the copied apps, with the slash and without it, and their files', () => {
  assert.equal(appSource(['pace-tape/widgetbook']), '/((?:pace-tape/widgetbook)(?:/.*)?)');
  assert.equal(appSource(['a.b', 'old/app']), '/((?:a\\.b|old/app)(?:/.*)?)');
});

test('slashRedirect() follows the "trailingSlash" rule: false takes the slash off, true adds it to an address without an extension, no rule moves nothing', () => {
  const addresses = ['/', '/uk/', '/uk', '/uk/art.html', '/pace-tape/widgetbook/', '/pace-tape/widgetbook/assets/NOTICES', '/nothing'];
  const moved = (config) => Object.fromEntries(addresses.map((address) => [address, slashRedirect(address, config)]).filter(([, to]) => to));
  assert.deepEqual(moved({}), {});
  assert.deepEqual(moved({ trailingSlash: false }), { '/uk/': '/uk', '/pace-tape/widgetbook/': '/pace-tape/widgetbook' });
  assert.deepEqual(moved({ trailingSlash: true }), { '/uk': '/uk/', '/pace-tape/widgetbook/assets/NOTICES': '/pace-tape/widgetbook/assets/NOTICES/', '/nothing': '/nothing/' });
});

const site = mkdtempSync(path.join(tmpdir(), 'vf-serve-'));
mkdirSync(path.join(site, 'uk'));
writeFileSync(path.join(site, 'index.html'), 'home');
writeFileSync(path.join(site, '404.html'), 'not found');
writeFileSync(path.join(site, 'uk/art.html'), 'картини');
after(() => rmSync(site, { recursive: true, force: true }));

test('serve() answers like the deployment: files, folders, 404.html and headers', async () => {
  const server = await serve({ root: site, config: { headers: [{ source: '/uk/(.*)', headers: [{ key: 'X-Test', value: 'yes' }] }] } });
  try {
    const home = await fetch(`${server.url}/`);
    assert.equal(home.status, 200);
    assert.equal(await home.text(), 'home');
    const page = await fetch(`${server.url}/uk/art.html`);
    assert.equal(page.headers.get('x-test'), 'yes');
    assert.match(page.headers.get('content-type'), /text\/html/);
    const missing = await fetch(`${server.url}/uk/nothing`);
    assert.equal(missing.status, 404);
    assert.equal(await missing.text(), 'not found');
    assert.equal(missing.headers.get('x-test'), 'yes');
    assert.equal((await fetch(`${server.url}/..%2f..%2fetc/passwd`)).status, 404);
    server.deploy(path.join(site, 'uk'));
    assert.equal(await (await fetch(`${server.url}/art.html`)).text(), 'картини', 'deploy(): the other build answers');
    assert.equal((await fetch(`${server.url}/uk/art.html`)).status, 404, 'deploy(): the first build is gone');
  } finally {
    await server.close();
  }
});

test('serve() redirects as the "trailingSlash" rule says, with 308 and the query kept; with no rule a folder answers at both addresses', async () => {
  writeFileSync(path.join(site, 'uk/index.html'), 'головна');
  const ask = async (config, address) => {
    const server = await serve({ root: site, config });
    try {
      const answer = await fetch(server.url + address, { redirect: 'manual' });
      return [answer.status, answer.headers.get('location') || (await answer.text())];
    } finally {
      await server.close();
    }
  };
  assert.deepEqual(await ask({}, '/uk/'), [200, 'головна']);
  assert.deepEqual(await ask({}, '/uk'), [200, 'головна']);
  assert.deepEqual(await ask({ trailingSlash: false }, '/uk/?from=menu'), [308, '/uk?from=menu']);
  assert.deepEqual(await ask({ trailingSlash: false }, '/'), [200, 'home']);
  assert.deepEqual(await ask({ trailingSlash: true }, '/uk'), [308, '/uk/']);
  assert.deepEqual(await ask({ trailingSlash: true }, '/uk/art.html'), [200, 'картини']);
});
