// Touch on a story's slide: a tap on the right two thirds goes on, a tap on the left third goes back, a swipe to
// the left goes on and one to the right goes back. Mouse clicks do nothing here (laptops use the buttons and the
// arrow keys). A touch on a control inside the slide (a link, a button) is left to the control. Vertical moves
// stay the browser's: the slide scrolls (touch-action: pan-y on the area, stories/frame.css).

// A swipe: at least this far sideways, and clearly more sideways than up or down.
const SWIPE_PX = 40;
const SWIPE_RATIO = 1.5;
// A tap: the finger barely moved and was not held.
const TAP_PX = 10;
const TAP_MS = 500;
// [data-tap]: a slide's own tap target that is no control (a CHARON raven).
const CONTROLS = 'a[href], button, input, select, textarea, label, summary, [role="button"], [data-tap]';

const isTouch = (event) => event.pointerType === 'touch' || event.pointerType === 'pen';

/** The step a finished touch asks for: 1, -1, or 0 for none. */
function stepOf(start, event, area) {
  const dx = event.clientX - start.x;
  const dy = event.clientY - start.y;
  if (Math.abs(dx) >= SWIPE_PX && Math.abs(dx) > Math.abs(dy) * SWIPE_RATIO) return dx < 0 ? 1 : -1;
  if (Math.abs(dx) > TAP_PX || Math.abs(dy) > TAP_PX || event.timeStamp - start.time > TAP_MS || start.control) return 0;
  const box = area.getBoundingClientRect();
  return event.clientX < box.left + box.width / 3 ? -1 : 1;
}

/** Calls step(1) or step(-1) for the taps and swipes in the area, until the signal ends. */
export function watchTouch({ area, step, signal }) {
  let start = null;
  area.addEventListener('pointerdown', (event) => {
    if (!isTouch(event) || !event.isPrimary) { start = null; return; }
    const control = event.target instanceof Element ? event.target.closest(CONTROLS) : null;
    start = { x: event.clientX, y: event.clientY, time: event.timeStamp, control: Boolean(control && area.contains(control)) };
  }, { signal });
  area.addEventListener('pointerup', (event) => {
    if (!start || !isTouch(event) || !event.isPrimary) return;
    const by = stepOf(start, event, area);
    start = null;
    if (by) step(by);
  }, { signal });
  // The browser took the touch over (a scroll): it is no tap and no swipe.
  area.addEventListener('pointercancel', () => { start = null; }, { signal });
}
