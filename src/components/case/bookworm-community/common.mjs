// Small parts the Bookworm Community case page uses in many sections: its pictures, the head of a section and texts
// the legacy page shows in English on its Ukrainian page too.

import { html, attrs } from '../../../../build/lib/html.mjs';

const FOLDER = '/assets/images/bookworm-community/';

/** A picture of the case, lazy unless it is in the first screen. */
export function picture(ctx, { file, alt, name, eager = false }) {
  const image = ctx.image(FOLDER + file);
  const loading = eager ? null : 'lazy';
  return html`<img${attrs({ class: name, src: image.src, width: image.width, height: image.height, alt: ctx.t(alt), loading, decoding: 'async', draggable: 'false' })}>`;
}

/** lang="en" for a text the legacy page left in English on its Ukrainian page (data: english()). */
export const langOf = (ctx, value) => (value && value.english && ctx.lang !== 'en' ? 'en' : null);

/** A text in an element of its own: <tag class lang>text</tag>. */
export const text = (ctx, tag, name, value) => html`<${tag}${attrs({ class: name, lang: langOf(ctx, value) })}>${ctx.t(value)}</${tag}>`;

/** A text inside a line, in a span of its own: lang="en" where the legacy page left it in English. */
export const inline = (ctx, value) => text(ctx, 'span', null, value);

/**
 * The kicker, a note under it (09 and 11), the title (h2) and the lead of a section. rise: the title rises into place
 * as on every case page; the titles of the bands that wipe in (and of the key screens) did not rise on the legacy
 * page. id: the title's, for a part it names. The section's class sets the title's size, width and gap
 * (bookworm-community-*.css).
 */
export function head(ctx, { kicker, note, title, lead }, { rise = true, id = null } = {}) {
  return html`${text(ctx, 'p', 'case-kicker t-label', kicker)}
${note ? html`<p class="bw-note t-label">${ctx.t(note)}</p>` : null}
<h2${attrs({ class: 'case-title t-display', id, 'data-reveal': rise })}>${ctx.t(title)}</h2>
${lead ? html`<p class="bw-lead">${ctx.t(lead)}</p>` : null}`;
}

/** The browser bar above a picture of the product: three dots and an address. name: its class. */
export const dots = (name) => html`<span class="${name}" aria-hidden="true"><span></span><span></span><span></span></span>`;
