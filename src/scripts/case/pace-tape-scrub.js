// The pace to drag left or right in section 07 of the Pace Tape case page (src/components/case/pace-tape/
// testflight-calls.mjs), as on the legacy page: 6 px of drag is one second; ← and → step one second. The script makes
// the box a slider (without it the box only reads 4:30 /km); ↑ ↓, Home and End work as on any slider.

const MIN = 150;
const MAX = 600;
/** Pixels of drag per second of pace. */
const PX_PER_SECOND = 6;
const STEPS = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 };

const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
const clamp = (value) => Math.max(MIN, Math.min(MAX, value));

function slider(box) {
  const shown = box.querySelector('[data-js="pt-scrub-value"]');
  const per = box.getAttribute('data-per');
  let value = Number(box.getAttribute('data-value'));
  const set = (next) => {
    value = clamp(next);
    shown.textContent = clock(value);
    box.setAttribute('aria-valuenow', String(value));
    box.setAttribute('aria-valuetext', `${clock(value)} ${per}`);
  };
  box.setAttribute('role', 'slider');
  box.setAttribute('tabindex', '0');
  box.setAttribute('aria-label', box.getAttribute('data-name'));
  box.setAttribute('aria-valuemin', String(MIN));
  box.setAttribute('aria-valuemax', String(MAX));
  set(value);
  return { get: () => value, set };
}

function key(event, pace) {
  if (event.key === 'Home') pace.set(MIN);
  else if (event.key === 'End') pace.set(MAX);
  else if (STEPS[event.key]) pace.set(pace.get() + STEPS[event.key]);
  else return;
  event.preventDefault();
}

export function init({ signal }) {
  const box = document.querySelector('[data-js="pt-scrub"]');
  if (!box) return;
  const pace = slider(box);
  let start = null;
  box.addEventListener('pointerdown', (event) => {
    start = { x: event.clientX, value: pace.get() };
    box.setPointerCapture(event.pointerId);
  }, { signal });
  box.addEventListener('pointermove', (event) => {
    if (start) pace.set(start.value + Math.round((event.clientX - start.x) / PX_PER_SECOND));
  }, { signal });
  for (const type of ['pointerup', 'pointercancel']) box.addEventListener(type, () => { start = null; }, { signal });
  box.addEventListener('keydown', (event) => key(event, pace), { signal });
}
