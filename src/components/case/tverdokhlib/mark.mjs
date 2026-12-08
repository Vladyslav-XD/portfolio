// Tverdokhlib case page: 03 the anatomy of the mark (a dot on each part of the emblem and a card for it, linked
// when either is hovered or a dot has the focus: scripts/case/tverdokhlib.js) and 04 clear space and minimum size.

import { html } from '../../../../build/lib/html.mjs';
import { anatomy as ANATOMY, space as SPACE } from '../../../data/cases/tverdokhlib/mark.mjs';
import { head, label, photo, section, vector } from './common.mjs';

export function anatomy(ctx) {
  const { t } = ctx;
  const dot = (part) => html`<button type="button" class="trt-anatomy__dot trt-anatomy__dot--${part.region}" data-region="${part.region}" aria-label="${t(part.dot)}"></button>`;
  const card = (part, i) => html`<div class="trt-anatomy__card" data-region="${part.region}" data-reveal><span class="trt-anatomy__number trt-anatomy__number--${part.colour} t-label">${String(i + 1).padStart(2, '0')}</span><div><p class="trt-anatomy__title t-display">${t(part.title)}</p><p class="trt-anatomy__text">${t(part.text)}</p></div></div>`;
  return section({
    id: 's-anatomy',
    tone: 'paper',
    name: 'trt-anatomy',
    body: html`${head(ctx, ANATOMY)}
<p class="trt-hint t-label" data-reveal>${t(ANATOMY.hint)}</p>
<div class="trt-anatomy__grid" data-js="trt-anatomy">
<div class="trt-anatomy__emblem" data-reveal>${vector(ctx, { name: 'teal', alt: ANATOMY.emblemAlt, className: 'trt-anatomy__image' })}${ANATOMY.parts.map(dot)}</div>
<div class="trt-anatomy__cards">${ANATOMY.parts.map(card)}</div>
</div>`,
  });
}

/** The runner figure that measures a margin: above the mark, or turned on its side at its left. */
const figure = (ctx, alt, side) => html`<div class="trt-space__module trt-space__module--${side}">${photo(ctx, { file: 'trt-runner-figure.png', alt, className: 'trt-space__figure' })}</div>`;
const mark = (text, where) => html`<span class="trt-space__x trt-space__x--${where} t-label">${text}</span>`;

function primary(ctx) {
  const { t } = ctx;
  const item = SPACE.primary;
  return html`<div class="trt-space__panel">${label(ctx, item.label, { tone: 'orange' })}
<div class="trt-space__grid trt-space__grid--primary" data-reveal>${figure(ctx, item.top, 'top')}${figure(ctx, item.side, 'side')}${mark('X', 'top')}${mark('X', 'side')}<div class="trt-space__box">${vector(ctx, { name: 'teal', alt: item.alt, className: 'trt-space__emblem' })}</div><div class="trt-space__line trt-space__line--width"></div><span class="trt-space__size trt-space__size--width t-label">${t(item.width)}</span><div class="trt-space__line trt-space__line--height"></div><span class="trt-space__size trt-space__size--height t-label">${t(item.height)}</span></div>
<p class="trt-space__note">${t(item.note)}</p></div>`;
}

function compact(ctx) {
  const { t } = ctx;
  const item = SPACE.compact;
  return html`<div class="trt-space__panel">${label(ctx, item.label, { tone: 'orange' })}
<div class="trt-space__grid trt-space__grid--compact" data-reveal>${figure(ctx, item.top, 'top')}${figure(ctx, item.side, 'side')}<div class="trt-space__box">${vector(ctx, { name: 'compact', alt: item.alt, className: 'trt-space__emblem' })}</div>${mark('X', 'top')}<span class="trt-space__min t-label">${t(item.min)}</span></div>
<p class="trt-space__note">${t(item.note)}</p></div>`;
}

export function space(ctx) {
  return section({
    id: 's-space',
    tone: 'paper',
    name: 'trt-space',
    body: html`${head(ctx, SPACE)}
<p class="trt-text trt-space__lead" data-reveal>${ctx.t(SPACE.lead)}</p>
<div class="trt-space__panels">${primary(ctx)}${compact(ctx)}</div>`,
  });
}
