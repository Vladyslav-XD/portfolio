// The checks written for the redesign, kept for the pages that are not rebuilt yet. They run against dist/.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { requireDist } from '../lib/site.mjs';

requireDist();

for (const script of ['check-home.mjs', 'check-references.mjs']) {
  test(`legacy pages: ${script}`, () => {
    const run = spawnSync(process.execPath, [fileURLToPath(new URL(`./${script}`, import.meta.url))], { encoding: 'utf8' });
    assert.equal(run.status, 0, run.stderr || run.stdout);
  });
}
