// The GitHub Actions workflows: the job that keeps the monthly check switched on is run here with a stand-in for
// GitHub's `gh` command, so its behaviour is tested without GitHub.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const workflow = (name) => readFileSync(new URL(`../../.github/workflows/${name}`, import.meta.url), 'utf8');

/** The shell script of a step, found by its name: the lines of its `run: |` block, without their indentation. */
function stepScript(text, stepName) {
  const lines = text.split('\n');
  const start = lines.findIndex((line) => line.trim() === `- name: ${stepName}`);
  assert.ok(start >= 0, `no step "${stepName}"`);
  const run = lines.findIndex((line, i) => i > start && line.trim() === 'run: |');
  const depth = lines[run].search(/\S/);
  const body = [];
  for (const line of lines.slice(run + 1)) {
    if (line.trim() && line.search(/\S/) <= depth) break;
    body.push(line);
  }
  const indent = Math.min(...body.filter((line) => line.trim()).map((line) => line.search(/\S/)));
  return body.map((line) => line.slice(indent)).join('\n');
}

// Stands in for `gh`: `gh api …` prints the state in FAKE_STATE. When it is empty, it fails as the real `gh` does:
// GitHub's error body on stdout (without a line end), a short message on stderr, exit code 1. The message is
// FAKE_ERROR, or by default the one for a workflow GitHub does not know on the default branch (HTTP 404).
// `gh workflow enable` writes what it was asked to a log and fails when FAKE_ENABLE is "fail".
const FAKE_GH = `#!/bin/sh
if [ "$1" = api ]; then
  [ -n "$FAKE_STATE" ] && echo "$FAKE_STATE" && exit 0
  printf '%s' '{"message":"Not Found","documentation_url":"https://docs.github.com/rest/actions/workflows#get-a-workflow","status":"404"}'
  echo "\${FAKE_ERROR:-gh: Not Found (HTTP 404)}" >&2
  exit 1
fi
if [ "$1" = workflow ]; then echo "$*" >> "$FAKE_LOG"; [ "$FAKE_ENABLE" = fail ] && exit 1; exit 0; fi
exit 2
`;

/** Runs the check step as GitHub does (bash -e). Resolves to { status, output, enabled }. */
function runCheck({ state, enable = 'ok', error = '' }) {
  const dir = mkdtempSync(path.join(tmpdir(), 'vf-gh-'));
  try {
    writeFileSync(path.join(dir, 'gh'), FAKE_GH);
    chmodSync(path.join(dir, 'gh'), 0o755);
    const log = path.join(dir, 'log');
    writeFileSync(log, '');
    const env = { ...process.env, PATH: `${dir}${path.delimiter}${process.env.PATH}`, GH_REPO: 'owner/repo', FAKE_STATE: state, FAKE_ENABLE: enable, FAKE_ERROR: error, FAKE_LOG: log };
    const result = spawnSync('bash', ['-e', '-c', stepScript(workflow('ci.yml'), 'Check the state of monthly.yml')], { env, encoding: 'utf8' });
    return { status: result.status, output: result.stdout + result.stderr, enabled: readFileSync(log, 'utf8').trim() };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test('ci.yml: the monthly check is on, nothing to do, the run is green', () => {
  const run = runCheck({ state: 'active' });
  assert.deepEqual([run.status, run.enabled], [0, '']);
  assert.doesNotMatch(run.output, /::(notice|warning|error)::/);
});

test('ci.yml: GitHub switched the monthly check off: switched on again, a notice, and the run stays green', () => {
  const run = runCheck({ state: 'disabled_inactivity' });
  assert.deepEqual([run.status, run.enabled], [0, 'workflow enable monthly.yml']);
  assert.match(run.output, /::notice::GitHub had switched the monthly check off \(disabled_inactivity\)\. It is switched on again\./);
  assert.doesNotMatch(run.output, /::error::/);
});

test('ci.yml: GitHub does not know the monthly workflow on the default branch (HTTP 404): a notice, nothing switched, green', () => {
  const run = runCheck({ state: '' });
  assert.deepEqual([run.status, run.enabled], [0, '']);
  assert.match(run.output, /^monthly\.yml: not found \(HTTP 404\)$/m);
  assert.match(run.output, /::notice::GitHub does not know monthly\.yml on the default branch \(HTTP 404\), nothing to check\./);
});

// Since the release of 3 Dec 2026 monthly.yml is on main, so only a 404 stays green (Vlad).
test('ci.yml: any other error reading the state: the run is red, with the error, and nothing is switched', () => {
  for (const error of ['gh: Server Error (HTTP 500)', 'gh: Resource not accessible by integration (HTTP 403)', 'error connecting to api.github.com']) {
    const run = runCheck({ state: '', error });
    assert.notEqual(run.status, 0, error);
    assert.equal(run.enabled, '', error);
    assert.ok(run.output.includes(`::error::Could not read the state of monthly.yml: ${error}`), `${error}: ${run.output}`);
  }
});

test('ci.yml: switching it on fails: the run is red', () => {
  const run = runCheck({ state: 'disabled_manually', enable: 'fail' });
  assert.notEqual(run.status, 0);
});

test('monthly.yml checks Clarity and Google with their real scripts; npm test, which every push runs, does not', () => {
  assert.match(workflow('monthly.yml'), /run: node --test "tests\/live\/\*\.test\.mjs"/);
  const npmTest = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8')).scripts.test;
  assert.ok(!npmTest.includes('tests/live'), 'the live checks need the internet: keep them out of npm test');
});

test('monthly.yml also runs on a push that changes the live checks, their helpers or itself; it switches itself on only when scheduled or run by hand', () => {
  const text = workflow('monthly.yml');
  assert.match(text, /\n  push:\n    paths:\n      - 'tests\/live\/\*\*'\n      - 'tests\/lib\/\*\*'\n      - '\.github\/workflows\/monthly\.yml'\n/);
  assert.match(text, /keep-enabled:\n(?:.*\n)*?    if: github\.event_name != 'push'\n/);
});

test('monthly.yml switches itself on again after every run', () => {
  assert.match(workflow('monthly.yml'), /run: gh workflow enable monthly\.yml/);
});

test('ci.yml checks every phone story slide by slide, each in exactly one group, and the site tests apart; npm test is all three', async () => {
  const text = workflow('ci.yml');
  assert.match(text, /\n      - run: npm run test:site\n/);
  assert.match(text, /\n      - run: npm run test:stories\n        env:\n          STORIES: \$\{\{ matrix\.stories \}\}\n/);
  const block = text.match(/\n        stories:\n((?: {10}- [\w,-]+\n)+)/);
  assert.ok(block, 'no list of story groups in ci.yml');
  const named = block[1].trim().split('\n').flatMap((line) => line.replace(/^\s*- /, '').split(','));
  const { stories } = await import('../../src/data/stories.mjs');
  assert.deepEqual([...named].sort(), stories.map((story) => story.id).sort(), 'each story once, in one group');
  const scripts = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8')).scripts;
  assert.equal(scripts.test, 'npm run test:site && npm run test:pages && npm run test:stories', 'npm test is all three parts');
});

test('ci.yml runs the page checks in six parts side by side, 1/6 to 6/6, and the site tests do not run them again', () => {
  const text = workflow('ci.yml');
  assert.match(text, /\n      - run: npm run test:pages\n        env:\n          PAGE_CHECKS: \$\{\{ matrix\.checks \}\}\n/);
  const parts = text.match(/\n        checks: \[([^\]]+)\]\n/);
  assert.ok(parts, 'no list of parts in ci.yml');
  assert.deepEqual(parts[1].split(',').map((part) => part.trim().replace(/'/g, '')), ['1/6', '2/6', '3/6', '4/6', '5/6', '6/6']);
  const scripts = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8')).scripts;
  assert.match(scripts['test:pages'], /node --test "tests\/pages\/\*\.test\.mjs"$/);
  assert.doesNotMatch(scripts['test:site'], /tests\/pages/);
});

test('monthly.yml gives npm test in one job 120 minutes: it took 40 on 8 Dec 2026, before part 2 added about 30', () => {
  assert.match(workflow('monthly.yml'), /\n    name: Build and test \(Node \$\{\{ matrix\.node \}\}\)\n    runs-on: ubuntu-latest\n(?: +#.*\n)*    timeout-minutes: 120\n/);
});

test('ci.yml gives the site tests 30 minutes: they took 17 on 7 Dec 2026, and 20 left too little room', () => {
  assert.match(workflow('ci.yml'), /\n    name: Build and test \(Node LTS\)\n    runs-on: ubuntu-latest\n(?: +#.*\n)*    timeout-minutes: 30\n/);
});
