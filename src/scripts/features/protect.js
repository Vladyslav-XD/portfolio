// Images: no context menu and no drag (with the CSS in base.css, also no long-press menu on phones).
// A deterrent, not protection: screenshots still work.

const MEDIA = 'img, picture, video, canvas, svg image, [data-protect]';

function block(event) {
  if (event.target instanceof Element && event.target.closest(MEDIA)) event.preventDefault();
}

export function init() {
  document.addEventListener('contextmenu', block, true);
  document.addEventListener('dragstart', block, true);
}
