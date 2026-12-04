// The life of a page. Every entry module (src/scripts/pages/*.js) lists the features of its page and calls mount().
// A feature is init({ signal }): it adds its listeners with that signal, so stopping a page removes them all.
// Parts that outlive a page (the music player, analytics and consent, soft navigation) are started once.

import { pageView, start as startAnalytics } from './analytics.js';
import { pageChanged, watchConsent } from './consent/consent.js';
import { init as softNavigation } from './features/soft-navigation.js';
import { watchEvents } from './page-events.js';

let mounted = false;
let page = null;

/** Starts the features of the page that is in the document now and its events, and tells analytics which page it is. */
export function startPage(features) {
  page = new AbortController();
  watchEvents(page.signal);
  for (const init of features) init({ signal: page.signal });
  pageView();
}

/** Stops them: every listener and loop registered with the page's signal goes away. */
export function stopPage() {
  if (page) page.abort();
  page = null;
}

/** A page that soft navigation has put in place: started like the first one, and a page change for consent. */
function startNextPage(features) {
  startPage(features);
  pageChanged();
}

/**
 * A folder's page that was reached by its file name (/index.html: the legacy pages link to the home page so) gets
 * the folder's address, the one every rebuilt page links to. The history entry and its state stay the same.
 */
function tidyAddress() {
  const file = '/index.html';
  if (!location.pathname.endsWith(file)) return;
  history.replaceState(history.state, '', location.pathname.slice(0, 1 - file.length) + location.search + location.hash);
}

/**
 * Called by the entry module of the page the browser loaded. Later pages arrive through soft navigation,
 * which imports their entry module and starts its `features` itself, so only the first call does anything.
 */
export function mount(features) {
  if (mounted) return;
  mounted = true;
  tidyAddress();
  startAnalytics();
  watchConsent();
  startPage(features);
  softNavigation({ startPage: startNextPage, stopPage });
}
