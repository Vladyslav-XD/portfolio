// Small parts every section of the Drug Dozy case page uses. A text is either { en, uk } or a plain string: a plain
// string is one the legacy page showed in English on both pages (a kicker, a state, a label), so on the Ukrainian page
// it is marked lang="en".

import { html, attrs } from '../../../../build/lib/html.mjs';

/** A text in the page's language, or a plain string as it is. */
export const say = (ctx, text) => (typeof text === 'string' ? text : ctx.t(text));

/** lang="en" for a plain string on the Ukrainian page. */
export const langOf = (ctx, text) => attrs({ lang: typeof text === 'string' && ctx.lang !== 'en' ? 'en' : null });

/** lang="en" for a part in English on both pages (the live demo, a JSON event). */
export const english = (ctx) => attrs({ lang: ctx.lang === 'en' ? null : 'en' });

/** A text in an element of its own: `<tag class>text</tag>`, marked English where it is a plain string. */
export const piece = (ctx, tag, name, text) => html`<${tag} class="${name}"${langOf(ctx, text)}>${say(ctx, text)}</${tag}>`;

/** The kicker, the title (h2, rises into place) and the lead of a section; the lead is optional. */
export function head(ctx, { kicker, title, lead }) {
  return html`${piece(ctx, 'p', 'case-kicker t-label', kicker)}
<h2 class="case-title t-display" data-reveal>${say(ctx, title)}</h2>
${lead ? html`<p class="dd-lead">${say(ctx, lead)}</p>` : null}`;
}

/** A tone's mark: a square (or a ring) in a state's colour. */
export const swatch = (name, tone) => html`<span class="${name} dd-tone--${tone}" aria-hidden="true"></span>`;
