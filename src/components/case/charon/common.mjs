// Small parts the CHARON case page uses in many sections: its pictures, its labels and its chips.

import { html, attrs } from '../../../../build/lib/html.mjs';

const FOLDER = '/assets/images/charon/';

/** A screenshot of the CHARON site, lazy unless it is in the first screen. */
export function picture(ctx, { file, alt, name, eager = false }) {
  const image = ctx.image(FOLDER + file);
  return html`<img${attrs({ class: name, src: image.src, width: image.width, height: image.height, alt: ctx.t(alt), loading: eager ? null : 'lazy', decoding: 'async', draggable: 'false' })}>`;
}

/** A small label in the label face (ROLE, DECISION, SIGNAL 01 · CATEGORY…). name: its class. */
export const label = (ctx, text, name) => html`<p class="${name} t-label">${ctx.t(text)}</p>`;

/** A row of chips in the label face (Desk research, Price ranges…). */
export const chips = (ctx, list) => html`<ul class="ch-chips">${list.map((chip) => html`<li class="ch-chip t-label">${ctx.t(chip)}</li>`)}</ul>`;

/** A step's number in violet beside its title (1 Land, 3 Review…). */
export const numbered = (ctx, n, title, name) => html`<p class="ch-numbered ${name}"><span class="ch-numbered__n t-display">${n}</span><span class="ch-numbered__title t-display">${ctx.t(title)}</span></p>`;

