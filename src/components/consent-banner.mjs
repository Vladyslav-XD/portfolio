// The consent banner: a modal dialog at the bottom of the window. Rendered in the browser, only when there is no
// answer yet (src/scripts/consent/banner.js), on rebuilt and legacy pages alike. Look: the canvas, 2 December 2026.

import { html } from '../../build/lib/html.mjs';
import { banner } from '../data/privacy.mjs';

/** props: t (picks the language from a { en, uk } text). */
export function consentBanner({ t }) {
  const answer = (choice) => html`<button type="button" class="consent__answer consent__answer--${choice}" data-js="consent-answer" data-choice="${choice}">${t(banner[choice])}</button>`;
  return html`<dialog class="consent vf-kit" data-js="consent" data-persist aria-labelledby="consent-heading" aria-describedby="consent-text">
<div class="consent__text"><p class="consent__label">${t(banner.label)}</p><h2 class="consent__heading" id="consent-heading" tabindex="-1" data-js="consent-heading">${t(banner.heading)}</h2><p class="consent__body" id="consent-text">${t(banner.text)}</p></div>
<div class="consent__more"><button type="button" class="consent__privacy" data-js="consent-privacy">${t(banner.privacy)} <span aria-hidden="true">→</span></button></div>
${answer('denied')}${answer('granted')}
</dialog>`;
}
