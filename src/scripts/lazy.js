// The lazy parts of a page (the consent banner, the Privacy panel, the answer, their style sheet) are files with
// hashed names. A new deployment takes away the files of the one before, so a page that stayed open across it can
// no longer load its own lazy parts. Such a failure loads the page again from the server, once: the fresh page and
// its files belong together. What the visitor asked for ('banner' or 'privacy') is done again on the fresh page.
// A second failure within a minute does not reload again (no loop), and neither does one while the browser is
// offline or storage is blocked: it is reported in the console instead.

// sessionStorage, only after such a reload: { at, path, wish }.
const RELOAD = 'vf-reload';
const LOOP_MS = 60 * 1000;

function lastReload() {
  try { return JSON.parse(sessionStorage.getItem(RELOAD)) || {}; } catch (error) { return {}; }
}

/** Reloads the page unless it was reloaded for this less than a minute ago. Returns whether it does. */
function reloadOnce(wish) {
  if (!navigator.onLine || Date.now() - (lastReload().at || 0) < LOOP_MS) return false;
  try { sessionStorage.setItem(RELOAD, JSON.stringify({ at: Date.now(), path: location.pathname, wish })); } catch (error) { return false; }
  location.reload();
  return true;
}

/**
 * Runs `load` (an import() and whatever starts the part). Resolves to its result. When it fails, the page is
 * loaded again (the promise then never settles), or the failure is reported and the promise rejects.
 */
export function lazy(load, wish) {
  return load().catch((error) => {
    if (reloadOnce(wish)) return new Promise(() => {});
    console.error(`Could not load the ${wish} part: reload the page.`, error);
    throw error;
  });
}

/** What the visitor asked for just before this page was loaded again, once; otherwise null. */
export function takeWish() {
  const { at, path, wish } = lastReload();
  if (!wish) return null;
  try { sessionStorage.setItem(RELOAD, JSON.stringify({ at })); } catch (error) { return null; }
  return path === location.pathname && Date.now() - at < LOOP_MS ? wish : null;
}
