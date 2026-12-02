// The Privacy panel: a modal dialog with what the site does with data and the visitor's analytics choice.
// Rendered in the browser when it is first opened (src/scripts/consent/privacy-dialog.js), on rebuilt and legacy
// pages alike. It looks like the legacy home page's panel: a centred dialog on laptops, a full-screen sheet with a
// sticky top bar on phones.

import { html, lines } from '../../build/lib/html.mjs';
import { privacy } from '../data/privacy.mjs';

/** "Your choice": two equal pills; the current answer is filled and pressed (consent.js keeps aria-pressed). */
function choiceRow(t) {
  const pill = (choice) => html`<button type="button" class="privacy__pill" data-js="consent-choice" data-choice="${choice}" aria-pressed="false">${t(privacy.choice[choice])}</button>`;
  return html`<div class="privacy__label" id="privacy-choice" tabindex="-1" data-js="privacy-choice">${t(privacy.choice.label)}</div><div class="privacy__choice" role="group" aria-labelledby="privacy-choice">${pill('denied')}${pill('granted')}</div>`;
}

/** props: t (picks the language from a { en, uk } text). */
export function privacyPanel({ t }) {
  const rows = privacy.rows.map((row) => html`<div class="privacy__label">${t(row.label)}</div><p class="privacy__text">${t(row.text)}</p>${row.id === 'analytics' ? choiceRow(t) : null}`);
  return html`<dialog class="privacy vf-kit" data-js="privacy" data-persist aria-labelledby="privacy-title">
<div class="privacy__bar"><div class="privacy__title" id="privacy-title">${t(privacy.title)}</div><button type="button" class="privacy__close" data-js="privacy-close" aria-label="${t(privacy.close)}"><span aria-hidden="true">✕</span></button></div>
<div class="privacy__body">
<h2 class="privacy__heading">${lines(t(privacy.heading))}</h2>
<p class="privacy__intro">${t(privacy.intro)}</p>
<div class="privacy__rows">${rows}</div>
<p class="privacy__updated">${t(privacy.updated)}</p>
</div>
</dialog>`;
}
