// The hint under the laptop hero ("Try building your own balance…"). It shows until the visitor rearranges the
// composition or closes it, and then never again (localStorage vf-hint-seen, the legacy page's key).

const KEY = 'vf-hint-seen';

function wasSeen() {
  try { return Boolean(localStorage.getItem(KEY)); } catch (error) { return false; }
}

export function init({ signal }) {
  const hint = document.querySelector('[data-js="hero-hint"]');
  if (!hint) return;
  const close = hint.querySelector('[data-js="hero-hint-close"]');
  hint.hidden = wasSeen();

  const retire = () => {
    hint.hidden = true;
    try { localStorage.setItem(KEY, '1'); } catch (error) { /* storage is blocked: it is gone for this page */ }
  };
  document.addEventListener('hero:arranged', retire, { signal });
  close.addEventListener('click', () => {
    // The button disappears: a keyboard user goes on from the heading of the section below.
    const next = document.activeElement === close ? document.querySelector('[data-js="work-title"]') : null;
    retire();
    if (!next) return;
    next.tabIndex = -1;
    next.focus({ preventScroll: true });
  }, { signal });
}
