// Giving the answer, from the banner or a Privacy panel, and showing it on the panels' choice buttons.
// Kept apart from consent.js, which loads the banner and the panel: the published file names are content hashes,
// so no module may import (even lazily) one that imports it back.

import { readChoice } from './choice.js';
import { choose } from '../analytics.js';

/** Marks the current answer on every choice button in the document (aria-pressed; the CSS fills the pressed one). */
export function showChoice() {
  const choice = readChoice();
  for (const button of document.querySelectorAll('[data-js="consent-choice"]')) {
    button.setAttribute('aria-pressed', String(button.dataset.choice === choice));
  }
}

/** Shows an answer that has been applied on the choice buttons and tells the page (the banner closes on it). */
export function announce(choice) {
  showChoice();
  document.dispatchEvent(new CustomEvent('vf:consent', { detail: { choice } }));
}

/** Applies an answer at once and announces it. */
export function answer(choice) {
  choose(choice);
  announce(choice);
}
