// A painting as a button that opens the viewer. The viewer reads what it shows from the data attributes;
// data-title-en is the name analytics reports, the same in both languages.

import { html, attrs } from '../../build/lib/html.mjs';
import { paintingsFolder } from '../data/paintings.mjs';
import { art } from '../data/art.mjs';

function cardAttrs(ctx, painting, image, extraClass) {
  return attrs({
    type: 'button',
    class: `painting-card ${extraClass}`,
    'data-js': 'painting',
    'data-full': image.src,
    'data-width': image.width,
    'data-height': image.height,
    'data-title': ctx.t(painting.viewerTitle || painting.title),
    'data-title-en': (painting.viewerTitle || painting.title).en,
    'data-medium': ctx.t(painting.medium),
  });
}

function picture(image, { lazy }) {
  return html`<img class="painting-card__image" src="${image.src}" alt="" width="${image.width}" height="${image.height}"${attrs(lazy ? { loading: 'lazy', decoding: 'async' } : {})}>`;
}

function viewChip(ctx) {
  return html`<span class="painting-card__view t-label">${ctx.t(art.view)}</span>`;
}

/** The large painting of the hero: picture only; its title is spoken, not shown. */
export function heroPainting({ ctx, painting }) {
  const image = ctx.image(paintingsFolder + painting.file);
  return html`<button${cardAttrs(ctx, painting, image, 'painting-card--hero')}>${picture(image, { lazy: false })}${viewChip(ctx)}<span class="u-sr-only">${ctx.t(painting.title)}</span><span class="u-sr-only">${ctx.t(painting.medium)}</span></button>`;
}

/** A painting on the wall, with its caption. props: ctx, painting, className (layout class of the parent). */
export function paintingCard({ ctx, painting, className }) {
  const image = ctx.image(paintingsFolder + painting.file);
  const badge = painting.badge ? html`<span class="painting-card__badge t-label">${ctx.t(painting.badge)}</span>` : null;
  return html`<button${cardAttrs(ctx, painting, image, className)}><span class="painting-card__frame">${picture(image, { lazy: true })}${badge}</span>${viewChip(ctx)}<span class="painting-card__caption"><span class="painting-card__dot painting-card__dot--${painting.accent}"></span><span class="painting-card__text"><span class="painting-card__title t-display">${ctx.t(painting.title)}</span><span class="painting-card__medium t-label">${ctx.t(painting.medium)}</span></span></span></button>`;
}
