// Small parts the My Eco Pharmacy case page uses in many sections: the logo in its four versions (the legacy page's
// logo board, "My Eco Logo", is this part now), its photos, its labels and its section frame.

import { html, attrs } from '../../../../build/lib/html.mjs';
import { logo as LOGO } from '../../../data/cases/my-eco-pharmacy/intro.mjs';
import { caseSection } from '../parts.mjs';

const OWN = '/assets/images/my-eco-pharmacy/';
// The full-colour logo and the one-colour cream one are the story's files (the same drawings).
const STORY = '/assets/images/stories/my-eco-pharmacy/';
// The versions of the logo: full colour for light grounds, the same on a white pill for the brand's grounds, one
// colour in ink and in cream. They are SVG files, whose size the build does not read: it is written here.
const VERSIONS = {
  colour: { src: `${STORY}logo.svg`, width: 328, height: 117 },
  badge: { src: `${OWN}pharm-logo-badge.svg`, width: 328, height: 117 },
  mono: { src: `${OWN}logo-mono.svg`, width: 377, height: 134 },
  cream: { src: `${STORY}logo-one-colour.svg`, width: 377, height: 134 },
};

/** Attributes of a picture below the first screen. */
const LATER = { loading: 'lazy', decoding: 'async' };

/** lang="en" for a text the legacy page had in English on both pages, on the Ukrainian one. */
export const english = (ctx) => (ctx.lang === 'en' ? null : 'en');

/** The logo in one of its versions. `eager`: it stands in the hero. */
export function logo(ctx, { version, className, eager = false }) {
  return html`<img${attrs({ class: className, ...VERSIONS[version], alt: ctx.t(LOGO.alt), ...(eager ? {} : LATER), draggable: 'false' })}>`;
}

/** A photo of the case, from its own folder. */
export function photo(ctx, { file, alt, className }) {
  const { src, width, height } = ctx.image(OWN + file);
  return html`<img${attrs({ class: className, src, width, height, alt: ctx.t(alt), ...LATER, draggable: 'false' })}>`;
}

/** The square of a brand colour that stands before a label (K5: the label itself is in ink). */
export const mark = (tone) => html`<span class="mep-mark mep-mark--${tone}" aria-hidden="true"></span>`;

/**
 * A label in the label face. tone: the brand colour it had on the legacy page (green, orange). K5: neither holds
 * 12 px text on a light ground, so the text is in ink and the colour is a square before it.
 */
export function label(ctx, text, { tone, name = '' } = {}) {
  return html`<p class="mep-label t-label${name ? ` ${name}` : ''}">${tone ? mark(tone) : null}<span>${ctx.t(text)}</span></p>`;
}

/** The kicker and the title (h2) of a section; the title rises into place. */
export function head(ctx, { kicker, title }, { tone = 'green' } = {}) {
  return html`${label(ctx, kicker, { tone, name: 'mep-kicker' })}
<h2 class="mep-title t-display" data-reveal>${ctx.t(title)}</h2>`;
}

/** A section of the page. inner: the padding is on the inner column, as in the legacy page's section 03. */
export function section({ id, tone, name, body, inner = false }) {
  const classes = ['mep-section', name, inner ? 'mep-section--inner' : ''].filter(Boolean).join(' ');
  return caseSection({ id, tone, name: classes, body: html`<div class="mep-wrap">${body}</div>` });
}
