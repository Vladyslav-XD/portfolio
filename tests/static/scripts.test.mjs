// The published scripts in dist/assets/site: each one is valid JavaScript (the build strips comments and
// rewrites import paths), and none of them reaches for another host, apart from the two distance services.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { DIST, requireDist } from '../lib/site.mjs';

requireDist();

const folder = path.join(DIST, 'assets/site');
const scripts = [
  ...readdirSync(folder).filter((name) => name.endsWith('.js')).map((name) => path.join(folder, name)),
  ...readdirSync(path.join(folder, 'js')).map((name) => path.join(folder, 'js', name)),
];

test('every published script parses', () => {
  assert.ok(scripts.length > 5);
  for (const file of scripts) {
    const check = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
    assert.equal(check.status, 0, `${path.relative(DIST, file)}: ${check.stderr}`);
  }
});

// The two services that tell the home page roughly where the visitor is (features/distance.js), both in connect-src
// of the Content-Security-Policy (docs/architecture.md, "Other hosts in the policy").
const DISTANCE_SERVICES = ['https://ipwho.is/', 'https://get.geojs.io/v1/ip/geo.json'];

test('no published script or style sheet names another host, apart from the two distance services', () => {
  const sheets = readdirSync(folder).filter((name) => name.endsWith('.css')).map((name) => path.join(folder, name));
  for (const file of [...scripts, ...sheets]) {
    const hosts = (readFileSync(file, 'utf8').match(/\bhttps?:\/\/[^\s'"`)]+/g) || []).filter((address) => !DISTANCE_SERVICES.includes(address));
    assert.deepEqual(hosts, [], `${path.relative(DIST, file)} mentions ${hosts.join(', ')}`);
  }
});
