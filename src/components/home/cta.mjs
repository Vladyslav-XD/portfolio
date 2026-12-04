// The call to action above the footer: one button that opens the Let's Talk dialog (features/talk.js).

import { html, lines } from '../../../build/lib/html.mjs';
import { cta } from '../../data/talk.mjs';
import { arrow } from '../arrow.mjs';

export function homeCta({ t }) {
  return html`<section class="cta" id="cta">
<p class="cta__kicker t-label">${t(cta.kicker)}</p>
<h2 class="cta__title t-display">${lines(t(cta.heading))}</h2>
<div class="cta__actions"><button type="button" class="cta__button u-js-only" data-js="talk-open">${t(cta.button)} ${arrow('→')}</button></div>
</section>`;
}
