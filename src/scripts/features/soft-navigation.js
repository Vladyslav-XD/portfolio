// Soft navigation between rebuilt pages: a link is still a real link, but a plain click swaps the page in
// place, so the music keeps playing. The addresses it may handle are listed in <meta name="vf-pages">.
// Everything else (legacy pages, downloads, new tabs, modified clicks, #anchors) is left to the browser,
// and so is any page that fails to load or swap, or comes from another build (a deployment since this page loaded).
// Each swap calls history.pushState with the new address, which Vercel Web Analytics counts as a page view.
// A new page starts at its top, or at the element its address names (/#works). A switch to the other language of
// the same page is different: the reader stays where they were and what was open stays open (navigation/keep-place.js).
// Back and Forward bring a page back where it was left, with the parts that were open then (a work row, after
// Back from a story).

import { loadPage, warm } from '../navigation/page-loader.js';
import { discard, prepare, swap } from '../navigation/page-swap.js';
import { createScrollMemory } from '../navigation/scroll-memory.js';
import { createAnnouncer, focusHeading } from '../navigation/announcer.js';
import { isOtherLanguage, notePlace, openParts, putParts } from '../navigation/keep-place.js';

const keyOf = (url) => url.pathname + url.search;

function softPages() {
  const list = document.querySelector('meta[name="vf-pages"]');
  return new Set(list ? list.content.split(' ').filter(Boolean) : []);
}

/** The address a link leads to when soft navigation may handle it, otherwise null. */
function softAddress(link, pages) {
  if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return null;
  const url = new URL(link.href, location.href);
  if (url.origin !== location.origin || !pages.has(url.pathname)) return null;
  if (keyOf(url) === keyOf(location) && url.hash) return null;
  return url;
}

const linkOf = (event) => (event.target instanceof Element ? event.target.closest('a[href]') : null);
const isPlainClick = (event) => !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

/** Where a page that was just put in place starts: the element its address names, or its top. */
function startAt(url) {
  const target = url.hash.length > 1 ? document.getElementById(decodeURIComponent(url.hash.slice(1))) : null;
  if (target) target.scrollIntoView({ behavior: 'instant' });
  else scrollTo(0, 0);
}

/**
 * Where the reader is on a page that was just put in place. After a language switch: where they were, with the
 * focus on the switch. On a new page: at its start, with the focus on its heading. After Back or Forward: where
 * that page was left.
 */
function arrive({ url, push, place, scroll }) {
  if (place && place.restore()) return;
  focusHeading();
  if (place) return;
  if (push) startAt(url);
  else scrollTo(0, scroll.position());
}

function leave(stopPage) {
  for (const dialog of document.querySelectorAll('dialog[open]')) dialog.close();
  stopPage();
}

/** Fetches a page as soon as the pointer is over a link to it, so the click finds it ready. */
function warmOnHover(pages, shownKey) {
  document.addEventListener('pointerenter', (event) => {
    const url = softAddress(linkOf(event), pages);
    if (url && keyOf(url) !== shownKey()) warm(url).catch(() => {});
  }, true);
}

/**
 * What the next page takes over before it is put in place. A switch to the other language: the reader's place,
 * which is returned. Back or Forward: the parts that were open when that entry was left. A new page: nothing, and
 * the open parts of the page that is left are noted for its entry.
 */
function handOver({ url, push, next, parts, scroll }) {
  const place = isOtherLanguage(url) ? notePlace() : null;
  if (place) place.carry(next);
  else if (!push && parts.has(scroll.entry())) putParts(next, parts.get(scroll.entry()));
  if (push) parts.set(scroll.entry(), openParts());
  return place;
}

/** A plain click on a link soft navigation may handle: the same page goes to its top, another one is shown. */
function watchLinks({ pages, isShown, show }) {
  document.addEventListener('click', (event) => {
    const url = isPlainClick(event) ? softAddress(linkOf(event), pages) : null;
    if (!url) return;
    event.preventDefault();
    if (isShown(url)) scrollTo(0, 0);
    else show(url, { push: true });
  });
}

/** startPage and stopPage come from app.js: they start and stop the features of the page in the document. */
export function init({ startPage, stopPage }) {
  const pages = softPages();
  if (!pages.size) return;
  const scroll = createScrollMemory();
  const announce = createAnnouncer();
  // The open parts of each history entry's page when it was left, by entry.
  const parts = new Map();
  let shown = keyOf(location);
  let latest = 0;

  const show = async (url, { push }) => {
    const ticket = ++latest;
    let pushed = false;
    try {
      const next = await loadPage(url);
      const ready = await prepare(next);
      if (ticket !== latest) { discard(ready); return; }
      // Back and Forward between the two languages keep the place too.
      const place = handOver({ url, push, next, parts, scroll });
      leave(stopPage);
      // The new title first: the analytics read it when the address changes.
      if (push) { document.title = next.title; scroll.push(url); pushed = true; }
      swap(next, ready);
      shown = keyOf(url);
      startPage(ready.features);
      arrive({ url, push, place, scroll });
      announce(document.title);
    } catch (error) {
      if (ticket !== latest) return;
      if (push && !pushed) location.assign(url.href);
      else location.reload();
    }
  };

  watchLinks({ pages, isShown: (url) => keyOf(url) === shown, show });
  warmOnHover(pages, () => shown);

  addEventListener('popstate', () => {
    if (keyOf(location) === shown) return; // a #anchor on this page
    parts.set(scroll.entry(), openParts());
    scroll.traverse();
    // A legacy page's soft navigation may have left an entry that belongs to another page: load it for real.
    if (pages.has(location.pathname)) show(new URL(location.href), { push: false });
    else location.reload();
  });
}
