// A long list of checks shared by several jobs side by side (ci.yml: PAGE_CHECKS=k/n in each of n jobs).

/**
 * spec: 'k/n' (k from 1 to n) or nothing. Returns a test of a check's place in the list (0, 1, 2 …): true for every
 * n-th check from the k-th, so each part gets a share of every page; with no spec, true for all of them.
 */
export function partOf(spec, name = 'PAGE_CHECKS') {
  if (!spec) return () => true;
  const match = /^(\d+)\/(\d+)$/.exec(spec);
  const [part, parts] = match ? [Number(match[1]), Number(match[2])] : [0, 0];
  if (!(parts >= 1 && part >= 1 && part <= parts)) throw new Error(`${name} must be k/n with k from 1 to n, not "${spec}"`);
  return (index) => index % parts === part - 1;
}
