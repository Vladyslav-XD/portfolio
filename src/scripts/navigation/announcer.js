// After a soft navigation: focus goes to the page's heading and the new title is read out once.

/** A polite live region that stays in the document through every swap. */
export function createAnnouncer() {
  const region = document.createElement('div');
  region.className = 'u-sr-only';
  region.setAttribute('aria-live', 'polite');
  region.setAttribute('aria-atomic', 'true');
  region.setAttribute('data-persist', '');
  document.body.append(region);
  return (text) => {
    region.textContent = '';
    requestAnimationFrame(() => { region.textContent = text; });
  };
}

/** Moves focus to the h1 without scrolling, so reading starts at the top of the new page. */
export function focusHeading() {
  const heading = document.querySelector('h1');
  if (!heading) return;
  heading.setAttribute('tabindex', '-1');
  heading.focus({ preventScroll: true });
}
