// The My Eco Pharmacy case page (src/components/case/my-eco-pharmacy/), as on the legacy page: the hero's four
// backgrounds, the swatches that copy their hex, and the video of the landing page. Without a script the page shows
// the logo on chalk and the video's still picture (its poster).

const CALM = '(prefers-reduced-motion: reduce)';
/** "COPIED ✓" stays this long in place of the hex. */
const COPIED_MS = 1100;
/** The video rests once it has played this many seconds: what moves by itself ends within 5 s (WCAG 2.2.2). */
const PLAY_S = 4.5;

/** The hero: a press on a button puts its background on the stage; the style sheet shows the logo that goes with it. */
export function stage({ signal }) {
  const box = document.querySelector('[data-js="mep-stage"]');
  const row = document.querySelector('[data-js="mep-grounds"]');
  if (!box || !row) return;
  const buttons = [...row.querySelectorAll('button[data-ground]')];
  const put = (ground) => {
    box.dataset.ground = ground;
    buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.ground === ground)));
  };
  // The background a language switch handed over (data-keep), or chalk.
  put(box.dataset.ground);
  row.addEventListener('click', (event) => {
    const pressed = event.target.closest('button[data-ground]');
    if (pressed) put(pressed.dataset.ground);
  }, { signal });
}

/**
 * A click on a swatch copies its hex, and the hex says so in the page's language for a moment (it is a polite live
 * region). Where the clipboard refuses, it says so all the same, as the legacy page did.
 */
export function swatches({ signal }) {
  const list = document.querySelector('[data-js="mep-swatches"]');
  if (!list) return;
  const timers = new Map();
  const say = (swatch) => {
    if (signal.aborted) return;
    const line = swatch.querySelector('[data-js="mep-hex"]');
    line.textContent = list.dataset.copied;
    clearTimeout(timers.get(swatch));
    timers.set(swatch, setTimeout(() => { line.textContent = swatch.dataset.hex; }, COPIED_MS));
  };
  list.addEventListener('click', (event) => {
    const swatch = event.target.closest('[data-hex]');
    if (!swatch) return;
    const written = navigator.clipboard ? navigator.clipboard.writeText(swatch.dataset.hex) : Promise.resolve();
    written.then(() => say(swatch), () => say(swatch));
  }, { signal });
  signal.addEventListener('abort', () => timers.forEach((timer) => clearTimeout(timer)));
}

/**
 * The video of the landing page plays while it is in view, PLAY_S seconds of it in all, then rests on that frame
 * (the legacy page looped its 8 s without end). With reduced motion it never starts: its still picture stands.
 */
export function video({ signal }) {
  const clip = document.querySelector('[data-js="mep-video"]');
  if (!clip || matchMedia(CALM).matches || !('IntersectionObserver' in window)) return;
  const played = () => clip.currentTime >= PLAY_S;
  clip.addEventListener('timeupdate', () => { if (played()) clip.pause(); }, { signal });
  const watch = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || played()) { clip.pause(); return; }
    clip.muted = true;
    // A browser that refuses to start a video leaves its still picture in place.
    clip.play().catch(() => {});
  }, { threshold: 0.2 });
  watch.observe(clip);
  signal.addEventListener('abort', () => { watch.disconnect(); clip.pause(); });
}
