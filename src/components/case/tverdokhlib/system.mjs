// Tverdokhlib case page: 05 colour (a swatch copies its hex: scripts/case/tverdokhlib.js), 06 typography, 07 the
// mark system and 08 backgrounds and misuse.

import { html } from '../../../../build/lib/html.mjs';
import { colour as COLOUR, marks as MARKS, type as TYPE } from '../../../data/cases/tverdokhlib/mark.mjs';
import { rules as RULES } from '../../../data/cases/tverdokhlib/use.mjs';
import { head, label, section, vector } from './common.mjs';

export function colour(ctx) {
  const { t } = ctx;
  const swatch = (item) => html`<button type="button" class="trt-colour__swatch trt-colour__swatch--${item.tone}" data-hex="${item.hex}" data-reveal><span class="trt-colour__head"><span class="trt-colour__name t-display">${item.name}</span><span class="trt-colour__hex t-label" data-js="trt-hex" aria-live="polite">${item.hex}</span></span><span class="trt-colour__text">${t(item.text)}</span></button>`;
  return section({
    id: 's-colour',
    tone: 'surface',
    name: 'trt-colour',
    inner: true,
    body: html`${head(ctx, COLOUR)}
<p class="trt-hint t-label u-js-only" data-reveal>${t(COLOUR.hint)}</p>
<div class="trt-colour__swatches" data-js="trt-swatches" data-copied="${t(COLOUR.copied)}">${COLOUR.swatches.map(swatch)}</div>`,
  });
}

export function type(ctx) {
  const { t } = ctx;
  const letters = TYPE.letters.map((line, i) => html`${i ? html`<br>` : null}${line}`);
  return section({
    id: 's-type',
    tone: 'paper',
    name: 'trt-font',
    body: html`${head(ctx, TYPE)}
<div class="trt-font__grid">
<div class="trt-font__specimen" data-reveal><p class="trt-font__sample">${TYPE.specimen}</p><p class="trt-font__letters">${letters}</p></div>
<div class="trt-font__notes"><p class="trt-text" data-reveal>${t(TYPE.text)}</p><p class="trt-font__weights t-label" data-reveal>${TYPE.weights.map((weight, i) => html`<span class="trt-font__weight trt-font__weight--${i ? 'text' : 'display'}">${weight}</span>`)}</p></div>
</div>`,
  });
}

export function marks(ctx) {
  const { t } = ctx;
  const item = (mark) => html`<figure class="trt-lift trt-marks__item" data-reveal><div class="trt-marks__ground trt-ground--${mark.ground}">${vector(ctx, { name: mark.emblem, alt: mark.alt, className: `trt-marks__image trt-marks__image--${mark.emblem}` })}</div><figcaption class="trt-marks__caption">${label(ctx, mark.label, { tone: 'orange' })}<p class="trt-marks__text">${t(mark.text)}</p></figcaption></figure>`;
  return section({
    id: 's-marks',
    tone: 'surface',
    name: 'trt-marks',
    body: html`${head(ctx, MARKS)}
<div class="trt-marks__grid">${MARKS.items.map(item)}</div>`,
  });
}

function backgrounds(ctx) {
  const part = RULES.backgrounds;
  const cell = (item) => html`<div class="trt-rules__cell trt-ground--${item.ground}">${vector(ctx, { name: item.emblem, alt: item.alt, className: 'trt-rules__emblem' })}</div>`;
  return html`<div>${label(ctx, part.label, { tone: 'orange', className: 'trt-rules__label' })}<div class="trt-rules__grid" data-reveal>${part.cells.map(cell)}</div><p class="trt-note">${ctx.t(part.note)}</p></div>`;
}

function misuse(ctx) {
  const part = RULES.misuse;
  const cell = (item) => html`<div class="trt-rules__cell trt-rules__cell--misuse trt-ground--${item.ground}">${vector(ctx, { name: item.emblem, alt: item.alt, className: `trt-rules__misuse trt-rules__misuse--${item.misuse}` })}<span class="trt-rules__tag t-label">${ctx.t(item.text)}</span></div>`;
  return html`<div><p class="trt-label t-label trt-rules__label trt-rules__label--dont">${ctx.t(part.label)}</p><div class="trt-rules__grid" data-reveal>${part.cells.map(cell)}</div><p class="trt-note">${ctx.t(part.note)}</p></div>`;
}

export function rules(ctx) {
  return section({
    id: 's-rules',
    tone: 'paper',
    name: 'trt-rules',
    body: html`${head(ctx, RULES)}
<div class="trt-rules__columns">${backgrounds(ctx)}${misuse(ctx)}</div>`,
  });
}
