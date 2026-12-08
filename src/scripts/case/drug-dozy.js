// Drug Dozy case page: the scenario frames (04) and the live demo (06). The frames' rings move for a few seconds once
// they come into view (not with reduced motion: CSS). The demo's script is a lazy part, loaded when the demo nears
// the screen; until then its compartments stay disabled, as they are without scripts.

import { lazy } from '../lazy.js';

/** Runs `then` once the element is within `margin` of the screen (at once without IntersectionObserver). */
function whenNear(element, margin, signal, then) {
  if (!('IntersectionObserver' in window)) {
    then();
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    then();
  }, { rootMargin: margin, threshold: margin === '0px' ? 0.3 : 0 });
  observer.observe(element);
  signal.addEventListener('abort', () => observer.disconnect());
}

export function init({ signal }) {
  const frames = document.querySelector('[data-js="dd-frames"]');
  if (frames) whenNear(frames, '0px', signal, () => frames.setAttribute('data-play', ''));
  const demo = document.querySelector('[data-js="dd-demo"]');
  if (!demo) return;
  const load = () => lazy(() => import('./drug-dozy-demo.js').then((part) => signal.aborted || part.start(demo, signal)), 'demo').catch(() => {}); // reported by lazy()
  whenNear(demo, '600px 0px', signal, load);
}
