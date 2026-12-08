// Small parts the Mocktail Finder case page uses in many sections: its pictures and the head of a section.

import { html, attrs, lines } from '../../../../build/lib/html.mjs';

const FOLDER = '/assets/images/mocktail-finder/';

/** A picture of the case, lazy unless it is in the first screen. alt: { en, uk }, or '' for a decorative one. */
export function picture(ctx, { file, alt, name, eager = false }) {
  const image = ctx.image(FOLDER + file);
  const loading = eager ? null : 'lazy';
  return html`<img${attrs({ class: name, src: image.src, width: image.width, height: image.height, alt: alt ? ctx.t(alt) : '', loading, decoding: 'async', draggable: 'false' })}>`;
}

/**
 * The kicker, the title (h2; a title of several lines breaks where the legacy page broke it) and the lead paragraphs of
 * a section. The section's class sets the title's width and the leads' margins (mocktail-finder-*.css).
 */
export function head(ctx, { kicker, title, lead, leads = lead ? [lead] : [] }) {
  const { t } = ctx;
  const text = t(title);
  return html`<p class="case-kicker t-label">${t(kicker)}</p>
<h2 class="case-title t-display" data-reveal>${Array.isArray(text) ? lines(text) : text}</h2>
${leads.map((item) => html`<p class="mf-lead">${t(item)}</p>`)}`;
}

/** A small label in the label face (SIGNAL 01, PATH A · DISCOVER, TABS…). name: its class. */
export const label = (ctx, text, name) => html`<p class="${name} t-label">${ctx.t(text)}</p>`;
