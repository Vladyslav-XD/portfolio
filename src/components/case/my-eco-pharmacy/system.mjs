// My Eco Pharmacy case page: 03 colour (a swatch copies its hex: scripts/case/my-eco-pharmacy.js), 04 typography,
// 05 clear space and minimum size, 06 black and white.

import { html, attrs } from '../../../../build/lib/html.mjs';
import { colour as COLOUR, mono as MONO, space as SPACE, type as TYPE } from '../../../data/cases/my-eco-pharmacy/system.mjs';
import { english, head, label, logo, mark, photo, section } from './common.mjs';

export function colour(ctx) {
  const { t } = ctx;
  const swatch = (item) => html`<button type="button" class="mep-colour__swatch mep-colour__swatch--${item.tone}" data-hex="${item.hex}"><span class="mep-colour__head"><span${attrs({ class: 'mep-colour__name t-display', lang: english(ctx) })}>${item.name}</span><span class="mep-colour__hex t-label" data-js="mep-hex" aria-live="polite">${item.hex}</span></span><span class="mep-colour__text">${t(item.text)}</span></button>`;
  return section({
    id: 's-colour',
    tone: 'surface',
    name: 'mep-colour',
    inner: true,
    body: html`${head(ctx, COLOUR)}
<p class="mep-colour__hint t-label u-js-only">${t(COLOUR.hint)}</p>
<div class="mep-colour__swatches" data-js="mep-swatches" data-copied="${t(COLOUR.copied)}">${COLOUR.swatches.map(swatch)}</div>`,
  });
}

/** 04: the specimen of Nunito on chalk, beside the text and the two weights. */
export function type(ctx) {
  const letters = TYPE.letters.map((line, index) => html`${index ? html`<br>` : null}${line}`);
  const weight = (text, index) => html`<span class="mep-font__weight mep-font__weight--${index ? 'text' : 'display'}">${text}</span>`;
  return section({
    id: 's-type',
    name: 'mep-font',
    body: html`${head(ctx, TYPE)}
<div class="mep-font__grid">
<div class="mep-font__specimen"><p class="mep-font__sample">${TYPE.specimen}</p><p class="mep-font__letters">${letters}</p></div>
<div class="mep-font__notes"><p class="mep-text">${ctx.t(TYPE.text)}</p><p${attrs({ class: 'mep-font__weights t-label', lang: english(ctx) })}>${TYPE.weights.map(weight)}</p></div>
</div>`,
  });
}

/** The construction grid: the margin around the logo is the height of its letter А. */
function clearSpace(ctx) {
  const { clear } = SPACE;
  return html`<div class="mep-space__panel">${label(ctx, clear.label, { tone: 'orange' })}
<div class="mep-space__sheet">${photo(ctx, { file: clear.file, alt: clear.alt, className: 'mep-space__grid' })}</div>
<p class="mep-space__note">${ctx.t(clear.note)}</p></div>`;
}

/** The logo at its smallest. */
function minimumSize(ctx) {
  const { minimum } = SPACE;
  return html`<div class="mep-space__panel mep-space__panel--minimum">${label(ctx, minimum.label, { tone: 'orange' })}
<div class="mep-space__smallest">${logo(ctx, { version: 'colour', className: 'mep-space__logo' })}<p${attrs({ class: 'mep-space__size t-label', lang: english(ctx) })}>${mark('green')}<span>${minimum.size}</span></p></div>
<p class="mep-space__note">${ctx.t(minimum.note)}</p></div>`;
}

export function space(ctx) {
  return section({
    id: 's-space',
    tone: 'surface',
    name: 'mep-space',
    body: html`${head(ctx, SPACE)}
<p class="mep-text mep-lead">${ctx.t(SPACE.lead)}</p>
<div class="mep-space__panels">${clearSpace(ctx)}${minimumSize(ctx)}</div>`,
  });
}

export function mono(ctx) {
  const { t } = ctx;
  const side = (item) => html`<div class="mep-mono__side mep-mono__side--${item.ground} mep-ground--${item.ground}"><span class="mep-mono__tag t-label">${t(item.tag)}</span>${logo(ctx, { version: item.logo, className: 'mep-mono__logo' })}</div>`;
  return section({
    id: 's-mono',
    name: 'mep-mono',
    body: html`${head(ctx, MONO)}
<p class="mep-text mep-lead">${t(MONO.lead)}</p>
<div class="mep-mono__sides">${MONO.sides.map(side)}</div>
<p class="mep-note">${t(MONO.note)}</p>`,
  });
}
