// Consent on every page. The banner is not on the first screen: it opens on the first scroll of a page, or at once
// on the first change to another page (a soft navigation, or a page loaded after another one in this tab), while
// there is no valid answer. A page that cannot scroll asks on the first page change. It asks only where the
// analytics run (not on a local host, a file or in a frame), and never when storage is blocked.
// The banner and the Privacy panel are loaded only when they are needed (banner.js, privacy-dialog.js); a page that
// cannot load them any more (after a new deployment) is loaded again, and the banner or the panel opens there (lazy.js).
// Every Privacy control (data-js="privacy-open") opens the panel; every choice button (data-js="consent-choice",
// in the panel or in the legacy home page's own panel) applies its answer at once.

import { readChoice } from './choice.js';
import { choose, isLive } from '../analytics.js';
import { lazy, takeWish } from '../lazy.js';

// The first page this tab showed, so a later load of another page counts as a page change.
const FIRST_PAGE = 'vf-consent-first-page';
// How far the page must move before it counts as a scroll, not a rounding of a restored position.
const SCROLL_STEP = 2;

let asking = false;

const unanswered = () => isLive() && readChoice() === 'none';

/** Opens the banner, once, while there is no answer. */
export function ask() {
  if (asking || !unanswered()) return;
  asking = true;
  lazy(() => import('./banner.js').then((banner) => banner.open()), 'banner').catch(() => { asking = false; });
}

/** Opens the Privacy panel; `control` takes focus back when it closes. */
function openPrivacy(control) {
  lazy(() => import('./privacy-dialog.js').then((panel) => panel.open(control)), 'privacy').catch(() => {}); // reported by lazy()
}

function onClick(event) {
  const control = event.target instanceof Element ? event.target.closest('[data-js="privacy-open"], [data-js="consent-choice"]') : null;
  if (!control) return;
  if (control.dataset.js === 'privacy-open') { openPrivacy(control); return; }
  // The answer is applied here, in the same task as the click: after "Don't allow" Clarity records nothing more,
  // not even for the milliseconds a module takes to arrive. Showing the answer on the buttons can wait for
  // answer.js; should that fail, the fresh page opens the Privacy panel, which shows the kept answer.
  choose(control.dataset.choice);
  lazy(() => import('./answer.js').then((given) => given.announce(control.dataset.choice)), 'privacy').catch(() => {});
}

function cameFromAnotherPage() {
  try {
    const first = sessionStorage.getItem(FIRST_PAGE);
    if (first === null) sessionStorage.setItem(FIRST_PAGE, location.pathname);
    return first !== null && first !== location.pathname;
  } catch (error) {
    return false;
  }
}

/** Asks on the first scroll after the page has loaded (a restored scroll position is not one). */
function askOnFirstScroll() {
  const arm = () => {
    const from = scrollY;
    const onScroll = () => {
      if (Math.abs(scrollY - from) < SCROLL_STEP) return;
      removeEventListener('scroll', onScroll);
      ask();
    };
    addEventListener('scroll', onScroll, { passive: true });
  };
  if (document.readyState === 'complete') setTimeout(arm);
  else addEventListener('load', () => setTimeout(arm), { once: true });
}

/** Called once, when the first page starts (after analytics). */
export function watchConsent() {
  document.addEventListener('click', onClick);
  const wish = takeWish();
  if (wish === 'privacy') openPrivacy([...document.querySelectorAll('[data-js="privacy-open"]')].find((el) => el.getClientRects().length > 0));
  if (!unanswered()) return;
  if (cameFromAnotherPage() || wish === 'banner') ask();
  else askOnFirstScroll();
}

/** Called after every page change. */
export function pageChanged() {
  ask();
}
