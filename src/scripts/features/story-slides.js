// A story: one slide at a time. Previous and Next, the arrow keys, and on touch a tap or a swipe turn the slide
// (story/gestures.js); no slide advances by itself. The progress shows one segment per slide and the counter the
// real slide number. The slide is in the address as #N: a change replaces the address (Back leaves the story in one
// step, a reload stays on the slide). A language switch hands the slide over (data-at, soft navigation's data-keep).
// The first change of slide asks for consent, like the first scroll of another page. Events: story_open,
// story_slide and story_end here; story_full_case and story_next are clicks (page-events.js).

import { track } from '../analytics.js';
import { ask } from '../consent/consent.js';
import { watchTouch } from '../story/gestures.js';

const TYPING = 'input, textarea, select, [contenteditable="true"]';
// While one of these is open, keys and touches belong to it, not to the slides behind.
const ON_TOP = 'dialog[open], [data-js="phone-menu"][data-open]';

const slideInAddress = () => (/^#\d+$/.test(location.hash) ? Number(location.hash.slice(1)) : 0);

/** The slide to start on, 1-based: the one a language switch handed over, the address's, or the first. */
function firstSlide(root, count) {
  const wanted = Number(root.getAttribute('data-at')) || slideInAddress() || 1;
  return Math.min(Math.max(wanted, 1), count);
}

function parts(root) {
  const all = (name) => [...root.querySelectorAll(`[data-js="${name}"]`)];
  const one = (name) => root.querySelector(`[data-js="${name}"]`);
  return { slides: all('story-slide'), segments: all('story-segment'), counter: one('story-counter'), previous: one('story-previous'), next: one('story-next'), area: one('story-area') };
}

/** The current and the next slide's pictures load now, so a turn does not wait for them. */
function warmPictures(slides, at) {
  for (const slide of slides.slice(at - 1, at + 1)) for (const picture of slide.querySelectorAll('img[loading="lazy"]')) picture.loading = 'eager';
}

/** Puts slide `at` (1-based) on screen: the slide, the progress, the counter, the buttons. */
function render(view, at) {
  const { slides, segments, counter, previous, next } = view;
  slides.forEach((slide, i) => {
    slide.toggleAttribute('data-current', i === at - 1);
    if (i === at - 1) slide.tabIndex = 0;
    else slide.removeAttribute('tabindex');
  });
  segments.forEach((segment, i) => segment.toggleAttribute('data-done', i < at));
  counter.textContent = `${at} / ${slides.length}`;
  previous.setAttribute('aria-disabled', String(at === 1));
  next.setAttribute('aria-disabled', String(at === slides.length));
  warmPictures(slides, at);
}

/** Arrow keys, anywhere on the page, unless the reader types, a dialog is open or the phone menu is. */
function watchKeys(step, signal) {
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if ((event.target instanceof Element && event.target.closest(TYPING)) || document.querySelector(ON_TOP)) return;
    event.preventDefault();
    step(event.key === 'ArrowRight' ? 1 : -1, { fromKeys: true });
  }, { signal });
}

export function init({ signal }) {
  const root = document.querySelector('[data-js="story"]');
  if (!root) return;
  const view = parts(root);
  const story = root.getAttribute('data-story');
  const count = view.slides.length;
  let at = firstSlide(root, count);
  let ended = false;

  const go = (to, { fromKeys = false } = {}) => {
    if (to < 1 || to > count || to === at) return;
    const hadFocus = view.slides[at - 1].contains(document.activeElement);
    const from = at;
    at = to;
    root.setAttribute('data-at', String(at));
    root.setAttribute('data-moved', '');
    render(view, at);
    history.replaceState(history.state, '', `#${at}`);
    // The arrow keys move the focus with the slide, so a screen reader reads the new slide's name.
    if (fromKeys || hadFocus) view.slides[at - 1].focus({ preventScroll: true });
    // A story's own features follow the change (the CHARON ravens fly to the new slide).
    root.dispatchEvent(new CustomEvent('story-change', { detail: { from, to: at, count } }));
    ask();
    track('story_slide', { story, slide: at });
    if (at === count && !ended) { ended = true; track('story_end', { story }); }
  };
  const step = (by, options) => go(at + by, options);

  // The slide is noted on the root from the start, so a language switch hands over a slide named in the address too.
  root.setAttribute('data-at', String(at));
  render(view, at);
  if (at > 1) history.replaceState(history.state, '', `#${at}`);
  view.previous.addEventListener('click', () => step(-1), { signal });
  view.next.addEventListener('click', () => step(1), { signal });
  watchKeys(step, signal);
  watchTouch({ area: view.area, step: (by) => { if (!document.querySelector(ON_TOP)) step(by); }, signal });
  addEventListener('hashchange', () => { if (slideInAddress()) go(Math.min(slideInAddress(), count)); }, { signal });
  // A language switch is the same visit: the story was opened already.
  if (!document.documentElement.hasAttribute('data-kept')) track('story_open', { story });
}
