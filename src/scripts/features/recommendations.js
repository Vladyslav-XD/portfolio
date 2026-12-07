// The recommendations. On laptops one is open and the others are narrow blocks to click; the open one moves on
// by itself after 20 seconds (a thin bar at its top shows the time), unless the pointer or the keyboard focus is
// on the blocks, the Pause button is on, the blocks are off screen or the tab is hidden. With reduced motion
// nothing moves by itself and there is no Pause button. On phones one shows at a time: a pager and a swipe.

const TURN_MS = 20000;
/** How many times wider the open block is than a closed one. */
const GROW = 7;
const GAP = 5;
const SWIPE_PX = 48;
const PHONE = '(max-width: 899.98px)';
const two = (number) => String(number).padStart(2, '0');

function createCarousel(list, count) {
  const items = [...list.querySelectorAll('[data-js="rec"]')];
  const state = { current: 0, elapsed: 0 };
  /**
   * The panel keeps the width of an open block while its block is still growing: exactly that width, to a fraction
   * of a pixel, because it does not shrink (styles/home/recommendations.css), so a wider one would be cut off.
   */
  const size = () => {
    const style = getComputedStyle(list);
    const inside = list.getBoundingClientRect().width - parseFloat(style.borderLeftWidth) - parseFloat(style.borderRightWidth);
    const room = inside - GAP * (items.length - 1);
    list.style.setProperty('--panel-width', `${(room * GROW) / (GROW + items.length - 1)}px`);
  };
  const show = (index) => {
    state.current = (index + items.length) % items.length;
    state.elapsed = 0;
    count.textContent = `${two(state.current + 1)} / ${two(items.length)}`;
    items.forEach((item, at) => {
      item.toggleAttribute('data-current', at === state.current);
      item.querySelector('[data-js="rec-open"]').setAttribute('aria-expanded', String(at === state.current));
      item.style.setProperty('--progress', '0');
    });
  };
  /** Moves the time bar on; after a full turn the next block opens. */
  const tick = (ms) => {
    state.elapsed += ms;
    const done = Math.min(1, state.elapsed / TURN_MS);
    items[state.current].style.setProperty('--progress', String(done));
    if (done >= 1) show(state.current + 1);
  };
  return { items, state, size, show, tick, step: (by) => show(state.current + by) };
}

/** Phones: a sideways swipe over the blocks turns the page. */
function swipe(list, carousel, signal) {
  const phone = matchMedia(PHONE);
  let from = null;
  list.addEventListener('touchstart', (event) => {
    from = phone.matches && event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
  }, { signal, passive: true });
  list.addEventListener('touchend', (event) => {
    if (!from || !event.changedTouches.length) return;
    const dx = event.changedTouches[0].clientX - from.x;
    const dy = event.changedTouches[0].clientY - from.y;
    from = null;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.3) carousel.step(dx < 0 ? 1 : -1);
  }, { signal, passive: true });
}

/** The Pause / Play button: its icon and word follow its state. Returns a function that says whether it is on. */
function pauseButton(button, signal) {
  let paused = false;
  button.hidden = false;
  button.addEventListener('click', () => {
    paused = !paused;
    button.querySelector('[data-js="recs-pause-icon"]').textContent = paused ? '▶' : '❚❚';
    button.querySelector('[data-js="recs-pause-label"]').textContent = paused ? button.dataset.play : button.dataset.pause;
  }, { signal });
  return () => paused;
}

/** Laptops, motion allowed: the open block moves on by itself while nobody is reading it. */
function autoAdvance({ list, carousel, userPaused, signal }) {
  const phone = matchMedia(PHONE);
  let visible = false;
  let last = 0;
  const watcher = new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }, { threshold: 0.25 });
  watcher.observe(list);
  signal.addEventListener('abort', () => watcher.disconnect());
  const busy = () => list.matches(':hover') || list.contains(document.activeElement);
  const frame = (now) => {
    if (signal.aborted) return;
    const ms = last ? Math.min(now - last, 100) : 0;
    last = now;
    if (!busy() && !userPaused() && visible && !document.hidden && !phone.matches) carousel.tick(ms);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

export function init({ signal }) {
  const list = document.querySelector('[data-js="recs"]');
  if (!list) return;
  const section = list.parentElement;
  const carousel = createCarousel(list, section.querySelector('[data-js="recs-count"]'));
  carousel.size();
  // A language switch hands over the recommendation that was open (soft navigation, data-keep).
  carousel.show(Math.max(0, carousel.items.findIndex((item) => item.hasAttribute('data-current'))));
  addEventListener('resize', carousel.size, { signal });
  carousel.items.forEach((item, index) => item.querySelector('[data-js="rec-open"]').addEventListener('click', () => carousel.show(index), { signal }));
  section.querySelector('[data-js="recs-previous"]').addEventListener('click', () => carousel.step(-1), { signal });
  section.querySelector('[data-js="recs-next"]').addEventListener('click', () => carousel.step(1), { signal });
  swipe(list, carousel, signal);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  autoAdvance({ list, carousel, userPaused: pauseButton(section.querySelector('[data-js="recs-pause"]'), signal), signal });
}
