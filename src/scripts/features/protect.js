// Images: no context menu and no drag (with the CSS in base.css, also no long-press menu on phones).
// A deterrent, not protection: screenshots still work.

const MEDIA = 'img, picture, video, canvas, svg image, [data-protect]';

function block(event) {
  if (event.target instanceof Element && event.target.closest(MEDIA)) event.preventDefault();
}

export function init({ signal }) {
  document.addEventListener('contextmenu', block, { capture: true, signal });
  document.addEventListener('dragstart', block, { capture: true, signal });
}
