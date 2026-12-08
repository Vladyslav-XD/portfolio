// Nothing is deployed that nothing uses: every file in dist/ is pointed to by a page, a style sheet or a script
// (tests/lib/references.mjs). The list of unreferenced legacy files that this test allowed went with the legacy files,
// in the clean-up of rebuild step 4.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findUnreferenced } from '../lib/references.mjs';
import { DIST, requireDist } from '../lib/site.mjs';

requireDist();

test('no file in dist/ is unused', () => {
  assert.deepEqual(findUnreferenced(DIST), [], 'these files are deployed but nothing points to them: use them, move them out of public/, or delete them');
});
