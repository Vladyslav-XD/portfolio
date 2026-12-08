// CHARON case page: section 07 (the send-off cart in three steps), 08 (four more screens of the site) and 09 (what I
// learned, the limitations and three hypotheses).

import { html } from '../../../../build/lib/html.mjs';
import { caseHead, caseSection } from '../parts.mjs';
import { cart as CART, outcomes as OUTCOMES, screens as SCREENS } from '../../../data/cases/charon/cart.mjs';
import { label, numbered, picture } from './common.mjs';

/**
 * A screenshot of the site with its number and title above it and its caption below. kind: step (on night, under
 * a heading of a fixed height) or screen (on the page's ground).
 */
function figure(ctx, item, n, kind) {
  const image = picture(ctx, { file: item.image, alt: item.alt, name: 'ch-figure__image' });
  return html`<figure class="ch-figure ch-figure--${kind}" data-reveal>
${numbered(ctx, n, item.title, 'ch-figure__head')}
<div class="ch-figure__shot">${item.crop ? html`<div class="ch-figure__crop">${image}</div>` : image}</div>
<figcaption class="ch-figure__caption t-label">${ctx.t(item.caption)}</figcaption>
</figure>`;
}

export function cart(ctx) {
  const { t } = ctx;
  const stat = (item) => html`<li class="ch-stat" data-reveal><p class="ch-stat__value t-display">${item.value}</p><p class="ch-stat__label t-label">${t(item.label)}</p></li>`;
  return caseSection({
    tone: 'surface',
    name: 'ch-cart',
    body: html`${caseHead(ctx, CART)}
<div class="ch-cart__grid">
<div><div class="ch-cart__text">${CART.paragraphs.map((text) => html`<p data-reveal>${t(text)}</p>`)}</div><ul class="ch-stats">${CART.stats.map(stat)}</ul></div>
${figure(ctx, CART.review, CART.review.n, 'review')}
</div>
<div class="ch-figures">${CART.steps.map((item) => figure(ctx, item, item.n, 'step'))}</div>`,
  });
}

export function screens(ctx) {
  return caseSection({
    tone: 'surface',
    name: 'ch-screens',
    body: html`${caseHead(ctx, SCREENS)}
<div class="ch-figures">${SCREENS.items.map((item, index) => figure(ctx, item, index + 1, 'screen'))}</div>`,
  });
}

export function outcomes(ctx) {
  const { t } = ctx;
  const limit = (text) => html`<li class="ch-limits__item"><span class="ch-limits__mark" aria-hidden="true">—</span><span>${t(text)}</span></li>`;
  const fact = (term, text) => html`<div class="ch-fact"><dt class="ch-fact__term t-label">${t(term)}</dt><dd class="ch-fact__text">${t(text)}</dd></div>`;
  const hypothesis = (item) => html`<li class="ch-hypothesis" data-reveal>
${label(ctx, item.label, 'ch-hypothesis__label')}
<p class="ch-hypothesis__text">${t(item.text)}</p>
<dl class="ch-facts">${fact(OUTCOMES.test, item.test)}${fact(OUTCOMES.signal, item.signal)}</dl>
</li>`;
  return caseSection({
    tone: 'paper',
    name: 'ch-outcomes',
    body: html`${caseHead(ctx, OUTCOMES)}
<div class="ch-outcomes__grid">
<div class="ch-outcomes__text">${OUTCOMES.paragraphs.map((text) => html`<p>${t(text)}</p>`)}
<div class="ch-limits">${label(ctx, OUTCOMES.limitsLabel, 'ch-limits__label')}<ul class="ch-limits__list">${OUTCOMES.limits.map(limit)}</ul></div>
</div>
<ul class="ch-hypotheses">${OUTCOMES.hypotheses.map(hypothesis)}</ul>
</div>`,
  });
}
