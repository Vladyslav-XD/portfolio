// A switch to the other language of the same page keeps the reader's place. The element at the reading line is
// put back at the same height on screen, and the parts that were open stay open: an element says which of its
// attributes to hand over with data-keep="attribute names", and the features read them when they start. Both
// language pages have the same structure, so an element is found again by its position in the page.
// Back and Forward use the same open parts: a page comes back with what was open when it was left (openParts and
// putParts, kept per history entry by features/soft-navigation.js).

const KEEP = '[data-keep]';
// The reading line: this share of the window's height, from its top.
const LINE = 0.3;
const names = (element) => element.getAttribute('data-keep').split(' ').filter(Boolean);

/**
 * True when the address is a language version of the page that is shown (its <link rel="alternate" hreflang>).
 * Soft navigation asks only about addresses other than the one shown, so it is the other language.
 */
export function isOtherLanguage(url) {
  const alternates = [...document.querySelectorAll('link[rel="alternate"][hreflang]')];
  return alternates.some((link) => new URL(link.href, location.href).pathname === url.pathname);
}

/** Child positions from <body> down to the element. */
function pathTo(element) {
  const path = [];
  for (let node = element; node !== document.body; node = node.parentElement) path.unshift([...node.parentElement.children].indexOf(node));
  return path;
}

/** The element at the end of the path, or the last one that exists on the way. */
function follow(path) {
  let node = document.body;
  for (const index of path) {
    if (!node.children[index]) break;
    node = node.children[index];
  }
  return node;
}

/** The block of the page (not the header, not a panel that stays through swaps) under the reading line. */
function atReadingLine() {
  const hits = document.elementsFromPoint(innerWidth / 2, Math.round(innerHeight * LINE));
  let element = hits.find((hit) => hit.closest('main, footer') && !hit.closest('[data-persist]')) || document.body;
  // A piece of a line is not at the same position in both languages; its block is.
  while (element !== document.body && getComputedStyle(element).display.startsWith('inline')) element = element.parentElement;
  return element;
}

/** Focus stays on the language switch, or on the menu button when the switch is inside the closed phone menu. */
function focusSwitch() {
  const shown = (element) => element.getClientRects().length > 0;
  const target = [...document.querySelectorAll('[data-js="language-switch"], [data-js="menu-button"]')].find(shown);
  if (target) target.focus({ preventScroll: true });
  return Boolean(target);
}

/**
 * Notes the place and the open parts of the page that is shown now. Returns:
 * carry(next): writes the open parts into the fetched page, before it is put in place;
 * restore(): after the new page has started, brings the same element to the same height and keeps the focus.
 *   False when there was nothing to focus, so the caller can focus the heading.
 */
/** The kept attributes of the page that is shown now, in the order of its data-keep elements. */
export function openParts() {
  return [...document.querySelectorAll(KEEP)].map((element) => names(element).map((name) => element.getAttribute(name)));
}

/** Writes kept attributes into a fetched page before it is put in place; nothing when its structure differs. */
export function putParts(next, state) {
  const elements = [...next.querySelectorAll(KEEP)];
  if (elements.length !== state.length) return;
  elements.forEach((element, at) => names(element).forEach((name, n) => {
    if (state[at][n] === null) element.removeAttribute(name);
    else element.setAttribute(name, state[at][n]);
  }));
}

export function notePlace() {
  const state = openParts();
  const anchor = atReadingLine();
  const path = pathTo(anchor);
  const top = anchor.getBoundingClientRect().top;
  const atTop = scrollY === 0;
  const settle = () => { if (!atTop) scrollBy({ top: follow(path).getBoundingClientRect().top - top, behavior: 'instant' }); };
  return {
    carry(next) {
      // For the features: this page takes the place of its other language, so nothing makes an entrance.
      next.documentElement.setAttribute('data-kept', '');
      putParts(next, state);
    },
    restore() {
      settle();
      // Once more after the first frame: features may have set sizes of their own by then.
      requestAnimationFrame(settle);
      return focusSwitch();
    },
  };
}
