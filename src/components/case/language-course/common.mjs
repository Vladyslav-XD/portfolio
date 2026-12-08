// Small parts every section of the Language Course Landing case page uses: its pictures, and the kicker, title and
// lead that open a section (both rise into place as on the legacy page, data-reveal).

import { html, attrs } from '../../../../build/lib/html.mjs';

const FOLDER = '/assets/images/language-course/';

/**
 * A picture of the case. Lazy, unless it is in the first screen. lang: the language of its description, when the
 * picture stands inside a part in another language (a mock of the landing page, in English on both pages).
 */
export function picture(ctx, { file, alt, name, eager = false, lang = null }) {
  const image = ctx.image(FOLDER + file);
  const loading = eager ? null : 'lazy';
  return html`<img${attrs({ class: name, src: image.src, width: image.width, height: image.height, alt: ctx.t(alt), lang, loading, decoding: 'async', draggable: 'false' })}>`;
}

/** The kicker, the title (h2) and the lead of a section. */
export function head(ctx, { kicker, title, lead }) {
  const { t } = ctx;
  return html`<p class="lc-head__kicker t-label">${t(kicker)}</p>
<h2 class="lc-head__title t-display" data-reveal>${t(title)}</h2>
<p class="lc-head__lead" data-reveal>${t(lead)}</p>`;
}
