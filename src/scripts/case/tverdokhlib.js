// The Tverdokhlib case page (src/components/case/tverdokhlib/), as on the legacy page: the hero's four backgrounds,
// the record that counts up to 48.06, the anatomy's dots linked with their cards, and the swatches that copy their
// hex. Without a script the page shows the emblem on chalk, the record and every card as they are.

const CALM = '(prefers-reduced-motion: reduce)';
/** The record counts up for 1.4 s, easing out, once half of it is in view. */
const COUNT_MS = 1400;
/** "COPIED ✓" stays this long in place of the hex. */
const COPIED_MS = 1100;

/** The hero: a button puts its background on the stage; the style sheet shows the emblem that goes with it. */
export function stage({ signal }) {
  const box = document.querySelector('[data-js="trt-stage"]');
  const buttons = [...document.querySelectorAll('[data-js="trt-backgrounds"] [data-bg]')];
  if (!box || !buttons.length) return;
  const show = (key) => {
    box.setAttribute('data-bg', key);
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.getAttribute('data-bg') === key));
  };
  // The background a language switch handed over (data-keep), or chalk.
  show(box.getAttribute('data-bg'));
  for (const button of buttons) button.addEventListener('click', () => show(button.getAttribute('data-bg')), { signal });
}

/**
 * 48.06 counts up from 0 once half of it is in view, once. Not with reduced motion, and not when the page only
 * changed its language in place (data-kept): then it stays as printed.
 */
export function count({ signal }) {
  const counter = document.querySelector('[data-js="trt-count"]');
  if (!counter || matchMedia(CALM).matches || document.documentElement.hasAttribute('data-kept')) return;
  if (!('IntersectionObserver' in window)) return;
  const target = Number(counter.getAttribute('data-count'));
  let frame = 0;
  const run = () => {
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - start) / COUNT_MS);
      counter.textContent = (target * (1 - (1 - progress) ** 3)).toFixed(2);
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  };
  const watch = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    watch.disconnect();
    run();
  }, { threshold: 0.5 });
  watch.observe(counter);
  signal.addEventListener('abort', () => {
    watch.disconnect();
    cancelAnimationFrame(frame);
    counter.textContent = target.toFixed(2);
  });
}

/**
 * The anatomy: a pointer over a dot or a card, or the focus on a dot, links the two (data-on on the grid: the dot
 * grows, the other cards fade, the card moves out). A tap on a phone links them until the next tap elsewhere.
 */
export function anatomy({ signal }) {
  const grid = document.querySelector('[data-js="trt-anatomy"]');
  if (!grid) return;
  const off = () => grid.removeAttribute('data-on');
  for (const part of grid.querySelectorAll('[data-region]')) {
    const on = () => grid.setAttribute('data-on', part.getAttribute('data-region'));
    for (const type of ['mouseenter', 'focus']) part.addEventListener(type, on, { signal });
    for (const type of ['mouseleave', 'blur']) part.addEventListener(type, off, { signal });
  }
}

/** A swatch copies its hex and says so in its place for a moment (the hex is a polite live region). */
export function swatches({ signal }) {
  const list = document.querySelector('[data-js="trt-swatches"]');
  if (!list) return;
  const copied = list.getAttribute('data-copied');
  for (const swatch of list.querySelectorAll('[data-hex]')) {
    const hex = swatch.getAttribute('data-hex');
    const label = swatch.querySelector('[data-js="trt-hex"]');
    let timer = 0;
    const done = () => {
      label.textContent = copied;
      clearTimeout(timer);
      timer = setTimeout(() => { label.textContent = hex; }, COPIED_MS);
    };
    swatch.addEventListener('click', () => {
      if (navigator.clipboard) navigator.clipboard.writeText(hex).then(done, done);
      else done();
    }, { signal });
    signal.addEventListener('abort', () => clearTimeout(timer));
  }
}
