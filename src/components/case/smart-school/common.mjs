// Small parts the IT Smart School case page uses in many sections: its pictures, its labels, the head of a section
// and the chips.

import { html, attrs } from '../../../../build/lib/html.mjs';

const FOLDER = '/assets/images/smart-school/';

/** lang="en" on the Ukrainian page for a text the legacy page shows in English in both languages. */
export const langOf = (ctx, text) => (text.english && ctx.lang !== 'en' ? 'en' : null);

/** A picture of the case, lazy unless it is in the first screen. */
export function picture(ctx, { file, alt, name, eager = false }) {
  const image = ctx.image(FOLDER + file);
  const loading = eager ? {} : { loading: 'lazy', decoding: 'async' };
  return html`<img${attrs({ class: name, src: image.src, width: image.width, height: image.height, alt: ctx.t(alt), ...loading, draggable: 'false' })}>`;
}

/** A label in the label face (PROJECT OVERVIEW, PAIN POINT, B · CENTRALISED CALENDAR HUB…). name: its classes. */
export const label = (ctx, text, name) => html`<p${attrs({ class: `ss-label ${name} t-label`, lang: langOf(ctx, text) })}>${ctx.t(text)}</p>`;

/** The kicker and the title (h2) of a section; the title rises into place. id: for a part the title names. */
export function head(ctx, { kicker, title }, id = null) {
  return html`<p${attrs({ class: 'case-kicker t-label', lang: langOf(ctx, kicker) })}>${ctx.t(kicker)}</p>
<h2${attrs({ class: 'case-title t-display', id, 'data-reveal': true })}>${ctx.t(title)}</h2>`;
}

/** Chips: short facts in outlined boxes. name: the class of the list's variant. */
export const chips = (ctx, items, name = '') => html`<ul class="ss-chips${name ? ` ${name}` : ''} t-label">${items.map((item) => html`<li class="ss-chip">${ctx.t(item)}</li>`)}</ul>`;
