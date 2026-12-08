// Small parts the Pace Tape case page uses in many sections: its pictures and its labels.

import { html, attrs } from '../../../../build/lib/html.mjs';

const FOLDER = '/assets/images/pace-tape/';

/**
 * A picture of the case. file: a file name, or { en, uk } for a screen that has a Ukrainian twin (the page shows the
 * one of its language, as the legacy page swapped them). Lazy, unless it is in the first screen.
 */
export function picture(ctx, { file, alt, name, eager = false }) {
  const chosen = typeof file === 'string' ? file : file[ctx.lang];
  const image = ctx.image(FOLDER + chosen);
  const loading = eager ? null : 'lazy';
  return html`<img${attrs({ class: name, src: image.src, width: image.width, height: image.height, alt: ctx.t(alt), loading, decoding: 'async', draggable: 'false' })}>`;
}

/** A small label in the label face (ROLE, WHY, BUGS FOUND · 7…). name: its class. */
export const label = (ctx, text, name) => html`<p class="${name} t-label">${ctx.t(text)}</p>`;
