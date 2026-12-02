// Phone menu: the menu button opens and closes it. The button's label and spoken name follow the state;
// both texts are in the markup. The menu also closes when focus leaves it (Tab past its last item, Shift+Tab
// before its first), on a click or tap outside it, and on Escape, which returns focus to the menu button.
// Leaving it moves focus nowhere special; the element that took focus is only kept out from under the header.

const LAPTOP = '(min-width: 900px)';
/** Space kept between the focused element and the header or the bottom of the window: its focus ring lies there. */
const RING_ROOM = 8;

/** Scrolls the focused element out from under the header, or up from below the window. Focus stays where it is. */
function keepInView(header) {
  const element = document.activeElement;
  if (!element || element === document.body || header.contains(element)) return;
  const top = header.getBoundingClientRect().bottom + RING_ROOM;
  const box = element.getBoundingClientRect();
  const below = box.bottom - (innerHeight - RING_ROOM);
  if (box.top < top) scrollBy({ top: box.top - top, behavior: 'instant' });
  else if (below > 0) scrollBy({ top: Math.min(below, box.top - top), behavior: 'instant' });
}

/** Closes the menu when focus, a click or Escape leaves it. `set(false)` closes it. */
function closeOnLeaving({ menu, button, set, signal }) {
  const header = menu.closest('header') || menu;
  const isOpen = () => menu.hasAttribute('data-open');
  // A press of the mouse or a finger can move focus before its click arrives: then the click decides, not the focus.
  let pressing = false;
  document.addEventListener('pointerdown', () => { pressing = true; }, { signal, capture: true });
  document.addEventListener('pointercancel', () => { pressing = false; }, { signal, capture: true });
  document.addEventListener('click', (event) => {
    pressing = false;
    if (isOpen() && !menu.contains(event.target) && !button.contains(event.target)) set(false);
  }, { signal, capture: true });
  menu.addEventListener('focusout', (event) => {
    const next = event.relatedTarget;
    if (pressing || !next || menu.contains(next)) return;
    set(false);
    requestAnimationFrame(() => keepInView(header));
  }, { signal });
  document.addEventListener('keydown', (event) => {
    pressing = false;
    if (event.key !== 'Escape' || !isOpen() || document.querySelector('dialog[open]')) return;
    set(false);
    button.focus();
  }, { signal });
}

export function init({ signal }) {
  const button = document.querySelector('[data-js="menu-button"]');
  const menu = document.querySelector('[data-js="phone-menu"]');
  if (!button || !menu) return;
  const whenClosed = button.querySelector('[data-js="menu-button-open"]');
  const whenOpen = button.querySelector('[data-js="menu-button-close"]');

  const set = (open) => {
    menu.toggleAttribute('data-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? button.dataset.labelClose : button.dataset.labelOpen);
    whenClosed.hidden = open;
    whenOpen.hidden = !open;
  };

  button.addEventListener('click', () => set(!menu.hasAttribute('data-open')), { signal });
  for (const link of menu.querySelectorAll('a')) link.addEventListener('click', () => set(false), { signal });
  matchMedia(LAPTOP).addEventListener('change', (event) => { if (event.matches) set(false); }, { signal });
  closeOnLeaving({ menu, button, set, signal });
}
