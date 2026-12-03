// Fetches a page of this site for soft navigation. A link is warmed up when the pointer reaches it,
// so the swap after the click does not wait for the network.

const FRESH_MS = 5 * 60 * 1000;
const cache = new Map();
// The build of the code that runs now (<meta name="vf-build">, a fingerprint of all its modules, written by the
// build). A page of another build (deployed while this one was open) would import a second copy of the code with
// its own file names, so it is not swapped in: the browser loads it.
const buildOf = (doc) => doc.querySelector('meta[name="vf-build"]')?.content;
const RUNNING = buildOf(document);

async function fetchHtml(url) {
  const response = await fetch(url.href, { headers: { Accept: 'text/html' }, credentials: 'same-origin' });
  if (!response.ok || !/text\/html/.test(response.headers.get('content-type') || '')) throw new Error(`${url.pathname} did not answer with a page`);
  return response.text();
}

/** Starts fetching a page, or returns the fetch that is already under way or fresh. */
export function warm(url) {
  const key = url.pathname + url.search;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < FRESH_MS) return hit.html;
  const html = fetchHtml(url);
  cache.set(key, { at: Date.now(), html });
  html.catch(() => cache.delete(key));
  return html;
}

/** The parsed document of a rebuilt page of this build. Throws for anything else, so the caller falls back to a normal load. */
export async function loadPage(url) {
  const next = new DOMParser().parseFromString(await warm(url), 'text/html');
  if (!next.querySelector('meta[name="vf-pages"]')) throw new Error(`${url.pathname} is not a rebuilt page`);
  if (!RUNNING || buildOf(next) !== RUNNING) throw new Error(`${url.pathname} belongs to another build`);
  return next;
}
