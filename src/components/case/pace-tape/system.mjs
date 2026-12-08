// Pace Tape case page, sections 08 and 09: the design system (three layers, four numbers, the accent rule) and the
// key screens (the six App Store screens, then eight details, each in the page's language where the app has a twin).

import { html } from '../../../../build/lib/html.mjs';
import { caseHead, caseSection } from '../parts.mjs';
import { screens as SCREENS, system as SYSTEM } from '../../../data/cases/pace-tape/system.mjs';
import { label, picture } from './common.mjs';

export function system(ctx) {
  const { t } = ctx;
  const layer = (item) => html`<li class="pt-layer">${label(ctx, item.label, 'pt-small')}<p class="pt-layer__text">${t(item.text)}</p></li>`;
  const number = (item) => html`<li class="pt-number pt-tone--${item.tone}"><p class="pt-number__value t-display">${item.value}</p><p class="pt-number__text">${t(item.text)}</p></li>`;
  const { card } = SYSTEM;
  return caseSection({
    tone: 'surface',
    name: 'pt-system',
    body: html`${caseHead(ctx, SYSTEM)}
<p class="case-lead pt-system__more">${t(SYSTEM.more)}</p>
<ul class="pt-grid pt-grid--three pt-system__layers">${SYSTEM.layers.map(layer)}</ul>
<ul class="pt-grid pt-grid--four pt-system__numbers">${SYSTEM.numbers.map(number)}</ul>
<h3 class="case-subtitle pt-system__rule">${t(SYSTEM.ruleTitle)}</h3>
<p class="pt-system__text">${t(SYSTEM.rule)}</p>
<figure class="pt-states">${picture(ctx, { file: card.image, alt: card.alt, name: 'pt-states__image' })}<figcaption class="pt-states__caption t-label">${t(card.caption)}</figcaption></figure>`,
  });
}

export function screens(ctx) {
  const { t } = ctx;
  const shot = (item) => html`<li class="pt-store">${picture(ctx, { file: item.image, alt: item.alt, name: 'pt-store__image' })}<p class="pt-store__caption t-label">${t(item.caption)}</p></li>`;
  const detail = (item) => html`<li class="pt-detail"><div class="pt-detail__frame">${picture(ctx, { file: item.image, alt: item.alt, name: 'pt-detail__image' })}</div><h3 class="pt-detail__title">${t(item.title)}</h3><p class="pt-detail__text">${t(item.text)}</p></li>`;
  return caseSection({
    name: 'pt-screens-section',
    body: html`${caseHead(ctx, SCREENS)}
<ul class="pt-store-list">${SCREENS.store.map(shot)}</ul>
<p class="case-note pt-store-list__note">${t(SCREENS.storeNote)}</p>
<ul class="pt-details">${SCREENS.details.map(detail)}</ul>`,
  });
}
