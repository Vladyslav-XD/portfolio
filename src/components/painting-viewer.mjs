// The painting viewer: a native dialog. It opens on the first painting; the script fills in the chosen one.

import { html } from '../../build/lib/html.mjs';
import { viewer } from '../data/site.mjs';
import { paintingsFolder } from '../data/paintings.mjs';
import { arrow } from './arrow.mjs';

function pad(n) { return String(n).padStart(2, '0'); }

function step(ctx, direction, glyph) {
  return html`<button type="button" class="viewer__step viewer__step--${direction}" data-js="viewer-${direction}" aria-label="${ctx.t(viewer[direction])}">${arrow(glyph)}</button>`;
}

/** props: ctx, paintings. */
export function paintingViewer({ ctx, paintings }) {
  const first = paintings[0];
  const image = ctx.image(paintingsFolder + first.file);
  const title = ctx.t(first.viewerTitle || first.title);
  return html`<dialog class="viewer" data-js="viewer" aria-labelledby="viewer-title">
<button type="button" class="viewer__close" data-js="viewer-close" aria-label="${ctx.t(viewer.close)}">${arrow('✕')}</button>
<figure class="viewer__figure"><img class="viewer__image" data-js="viewer-image" src="${image.src}" alt="${title}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async"><div class="viewer__nav">${step(ctx, 'previous', '‹')}<span class="viewer__counter t-label" data-js="viewer-counter">${pad(1)} / ${pad(paintings.length)}</span>${step(ctx, 'next', '›')}</div><figcaption class="viewer__caption"><span class="viewer__title t-display" id="viewer-title" data-js="viewer-title">${title}</span><span class="viewer__medium t-label" data-js="viewer-medium">${ctx.t(first.medium)}</span></figcaption></figure>
</dialog>`;
}
