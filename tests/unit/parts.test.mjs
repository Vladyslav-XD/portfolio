// partOf (tests/lib/parts.mjs): the jobs that share the page checks (PAGE_CHECKS=k/n) check each one exactly once.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { partOf } from '../lib/parts.mjs';

test('each check is in exactly one of the n parts, and each part gets every n-th', () => {
  for (const parts of [1, 2, 6]) {
    const tests = Array.from({ length: parts }, (_, k) => partOf(`${k + 1}/${parts}`));
    for (let index = 0; index < 100; index += 1) assert.equal(tests.filter((mine) => mine(index)).length, 1, `${index} of ${parts}`);
  }
  const second = partOf('2/6');
  assert.deepEqual([...Array(20).keys()].filter(second), [1, 7, 13, 19]);
});

test('with no part named, every check runs', () => {
  assert.ok([0, 1, 451].every(partOf(undefined)));
  assert.ok([0, 1, 451].every(partOf('')));
});

test('a part that does not exist is an error that names the setting', () => {
  for (const spec of ['0/6', '7/6', '1/0', '2', 'x/y', '1/6/2']) {
    assert.throws(() => partOf(spec), new Error(`PAGE_CHECKS must be k/n with k from 1 to n, not "${spec}"`), spec);
  }
});
