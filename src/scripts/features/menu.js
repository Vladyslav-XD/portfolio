// Phone menu: the menu button opens and closes it. The button's label and spoken name follow the state;
// both texts are in the markup.

const LAPTOP = '(min-width: 900px)';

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
}
