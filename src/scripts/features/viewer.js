// Painting viewer: a native <dialog>. Every painting button carries what the viewer shows
// (file, size, title, medium) in data attributes. Arrow keys and the two buttons step through the wall;
// Escape, the close button or a click outside the painting close it, and focus returns to the painting.
// Tab goes round the viewer's own buttons.

function pad(n) {
  return String(n).padStart(2, '0');
}

function part(dialog, name) {
  return dialog.querySelector(`[data-js="viewer-${name}"]`);
}

/** Tab on the last button goes to the first, Shift+Tab on the first goes to the last. */
function keepTabInside(dialog, event) {
  const buttons = [...dialog.querySelectorAll('button')].filter((button) => button.getClientRects().length > 0);
  const edge = event.shiftKey ? buttons[0] : buttons[buttons.length - 1];
  if (document.activeElement !== edge) return;
  event.preventDefault();
  (event.shiftKey ? buttons[buttons.length - 1] : buttons[0]).focus();
}

export function init({ signal }) {
  const dialog = document.querySelector('[data-js="viewer"]');
  const paintings = [...document.querySelectorAll('[data-js="painting"]')];
  if (!dialog || !paintings.length || typeof dialog.showModal !== 'function') return;
  const image = part(dialog, 'image');
  let current = 0;

  const show = (index) => {
    current = (index + paintings.length) % paintings.length;
    const { full, width, height, title, medium } = paintings[current].dataset;
    image.src = full;
    image.alt = title;
    image.width = Number(width);
    image.height = Number(height);
    part(dialog, 'title').textContent = title;
    part(dialog, 'medium').textContent = medium;
    part(dialog, 'counter').textContent = `${pad(current + 1)} / ${pad(paintings.length)}`;
  };

  paintings.forEach((painting, index) => painting.addEventListener('click', () => { show(index); dialog.showModal(); }, { signal }));
  part(dialog, 'close').addEventListener('click', () => dialog.close(), { signal });
  part(dialog, 'previous').addEventListener('click', () => show(current - 1), { signal });
  part(dialog, 'next').addEventListener('click', () => show(current + 1), { signal });
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); }, { signal });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') show(current + 1);
    else if (event.key === 'ArrowLeft') show(current - 1);
    else if (event.key === 'Tab') keepTabInside(dialog, event);
  }, { signal });
}
