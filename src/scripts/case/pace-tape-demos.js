// The demos of section 06 on the Pace Tape case page (src/components/case/pace-tape/decisions.mjs): two buttons that
// switch a demo between the rejected and the chosen option, before / after sliders, the counting digits of the type
// demo and the ticker of the voice demo, whose joke follows the run pace.

const CALM = '(prefers-reduced-motion: reduce)';
/** The type demo counts on from 4:41 through 4:30 … 4:59, a step every 220 ms while it is in view, for 5 s at most
    (WCAG 2.2.2). */
const STEP_MS = 220;
const COUNT_MS = 5000;
/** Under 3:00 /km the ticker asks who you are running from. */
const FAST_PACE = 180;

const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

/** Plays the CSS animations inside an element again from the start. */
function replay(element) {
  for (const animation of element.getAnimations({ subtree: true })) {
    animation.cancel();
    animation.play();
  }
}

function toggles(root, signal) {
  for (const demo of root.querySelectorAll('[data-demo]')) {
    const buttons = [...demo.querySelectorAll('[data-choice-of]')];
    for (const button of buttons) {
      button.addEventListener('click', () => {
        const choice = button.getAttribute('data-choice-of');
        demo.setAttribute('data-choice', choice);
        for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
        const band = demo.querySelector('[data-js="pt-band"]');
        if (band && choice === 'b') replay(band);
      }, { signal });
    }
  }
}

function sliders(root, signal) {
  for (const range of root.querySelectorAll('.pt-compare__range')) {
    const frame = range.closest('.pt-compare').querySelector('.pt-compare__frame');
    range.addEventListener('input', () => frame.style.setProperty('--split', `${range.value}%`), { signal });
  }
}

function counter(root, signal) {
  const demo = root.querySelector('[data-demo="pt-type"]');
  if (!demo || matchMedia(CALM).matches) return;
  const digits = [...demo.querySelectorAll('[data-js="pt-count"]')];
  let step = 11;
  let timer = 0;
  // data-counting: the digits are counting (the tests wait for it to end).
  const stop = () => { clearInterval(timer); demo.removeAttribute('data-counting'); };
  const watch = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    watch.disconnect();
    const until = Date.now() + COUNT_MS;
    demo.setAttribute('data-counting', '');
    timer = setInterval(() => {
      step = (step + 1) % 30;
      for (const digit of digits) digit.textContent = `4:${30 + step}`;
      if (Date.now() >= until) stop();
    }, STEP_MS);
  }, { threshold: 0.3 });
  watch.observe(demo);
  signal.addEventListener('abort', () => { watch.disconnect(); stop(); });
}

function ticker(root, signal) {
  const demo = root.querySelector('[data-demo="pt-voice"]');
  if (!demo) return;
  const band = demo.querySelector('[data-js="pt-band"]');
  const range = demo.querySelector('.pt-voice__range');
  const shown = demo.querySelector('[data-js="pt-pace"]');
  range.addEventListener('input', () => {
    const pace = Number(range.value);
    shown.textContent = `${clock(pace)} /km`;
    const fast = pace < FAST_PACE;
    if (fast === band.hasAttribute('data-fast')) return;
    band.toggleAttribute('data-fast', fast);
    replay(band);
  }, { signal });
  demo.querySelector('.pt-voice__replay').addEventListener('click', () => replay(band), { signal });
}

export function init({ signal }) {
  const root = document.querySelector('.pt-decisions');
  if (!root) return;
  toggles(root, signal);
  sliders(root, signal);
  counter(root, signal);
  ticker(root, signal);
}
