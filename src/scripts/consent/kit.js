// What the banner and the Privacy panel share: their style sheet, their language and theme, their markup, and Tab
// going round their own controls. Loaded with them, only when one of them is needed.

import { theme, themeRoot } from '../analytics.js';

// The style sheet of the two dialogs. Its address is in <meta name="vf-consent-css">: on rebuilt pages it holds
// their components; on legacy pages it also holds the tokens, scoped to them (build/lib/legacy-kit.mjs).
let styles = null;

/**
 * Adds the dialogs' style sheet once. Resolves when it applies, so a dialog never shows unstyled; rejects when it
 * does not load (a page left open across a new deployment, see lazy.js), and the next call tries again.
 */
export function loadStyles() {
  if (!styles) {
    styles = new Promise((resolve, reject) => {
      const meta = document.querySelector('meta[name="vf-consent-css"]');
      if (!meta) { resolve(); return; }
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = meta.content;
      // A soft navigation swaps the page's style sheet; this one stays.
      link.setAttribute('data-persist', '');
      link.addEventListener('load', resolve);
      link.addEventListener('error', () => {
        link.remove();
        styles = null;
        reject(new Error(`Style sheet ${meta.content} did not load`));
      });
      document.head.append(link);
    });
  }
  return styles;
}

/** The language of the page now: a legacy page switches it in place. */
export const currentLang = () => (document.documentElement.lang === 'uk' ? 'uk' : 'en');

/** Picks the page's language from a { en, uk } text. */
export function textPicker(lang = currentLang()) {
  return (value) => value[lang];
}

/** The element of a piece of markup. */
export function render(markup) {
  const holder = document.createElement('template');
  holder.innerHTML = String(markup).trim();
  return holder.content.firstElementChild;
}

/** A legacy page keeps its theme on its own root, not on <html>: the dialog takes it over. */
export function matchTheme(dialog) {
  if (themeRoot()) dialog.setAttribute('data-theme', theme());
}

/** Tab and Shift+Tab go round `controls()` only, starting from wherever focus is in the dialog. */
export function keepTabIn(dialog, controls) {
  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const list = controls().filter((control) => control.getClientRects().length > 0);
    if (!list.length) return;
    event.preventDefault();
    const at = list.indexOf(document.activeElement);
    const step = event.shiftKey ? -1 : 1;
    const next = at === -1 ? (event.shiftKey ? list.length - 1 : 0) : (at + step + list.length) % list.length;
    list[next].focus();
  });
}

/** Whether a click landed outside the dialog's box (on its backdrop). */
export function isOutside(dialog, event) {
  const box = dialog.getBoundingClientRect();
  return event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
}
