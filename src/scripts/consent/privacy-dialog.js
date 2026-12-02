// The Privacy panel: a modal dialog, rendered from the shared component when it is first opened (and again when
// the page's language has changed). Focus goes to its close button, or to the "Your choice" row when it is opened
// from the banner. Escape, the close button or a click on the backdrop close it, and focus returns to the control
// that opened it. Tab goes round its own controls.

import { privacyPanel } from '../../components/privacy-panel.mjs';
import { showChoice } from './answer.js';
import { currentLang, isOutside, keepTabIn, loadStyles, matchTheme, render, textPicker } from './kit.js';

let dialog = null;
let lang = '';
let opener = null;
let fallback = null;

/** Where focus goes when the panel closes: the control that opened it, if it is still there to take it. */
function returnFocus() {
  const usable = opener && opener.isConnected && opener.getClientRects().length > 0 && !opener.closest('dialog:not([open])');
  const target = usable ? opener : fallback && fallback();
  if (target instanceof HTMLElement && target.isConnected && target !== document.body) target.focus({ preventScroll: true });
}

function create() {
  if (dialog) dialog.remove();
  lang = currentLang();
  dialog = render(privacyPanel({ t: textPicker(lang) }));
  const close = dialog.querySelector('[data-js="privacy-close"]');
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog && isOutside(dialog, event)) dialog.close(); });
  dialog.addEventListener('close', returnFocus);
  keepTabIn(dialog, () => [close, ...dialog.querySelectorAll('[data-js="consent-choice"]')]);
  document.body.append(dialog);
}

/** opener: the control that opened it. options.at = 'choice' shows the "Your choice" row; options.fallback() gives
 * the element to focus when the opener has gone (the banner closes when the answer is given in the panel). */
export async function open(from, options = {}) {
  await loadStyles();
  if (!dialog || lang !== currentLang()) create();
  opener = from;
  fallback = options.fallback || null;
  matchTheme(dialog);
  showChoice();
  dialog.showModal();
  if (options.at === 'choice') {
    const row = dialog.querySelector('[data-js="privacy-choice"]');
    row.scrollIntoView({ block: 'start' });
    row.focus({ preventScroll: true });
  } else {
    dialog.scrollTop = 0;
    dialog.querySelector('[data-js="privacy-close"]').focus();
  }
}
