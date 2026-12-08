// Small parts the Tverdokhlib case page uses in many sections: its pictures, its section frame and its labels.

import { html, attrs } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';

const OWN = '/assets/images/tverdokhlib/';
// The emblems, the silhouette, the avatar and the Instagram screen are the story's files (the same pictures; the
// badge and the compact mark there are the clean copies without the baked-in shadow, design fixes E14 and J12).
const STORY = '/assets/images/stories/tverdokhlib/';
// The build reads the size of WebP, PNG and JPEG files; an SVG's is its viewBox.
const VECTORS = {
  full: ['emblem-full.svg', 951, 1305],
  teal: ['emblem-teal.svg', 1006, 1351],
  badge: ['emblem-badge.svg', 1006, 1351],
  simplified: ['emblem-simplified.svg', 422, 800],
  compact: ['emblem-compact.svg', 540, 540],
  silhouette: ['silhouette.svg', 422, 800],
};

const loading = (eager) => (eager ? {} : { loading: 'lazy', decoding: 'async' });

/** An emblem or another drawing of the club (an SVG of the story's folder). */
export function vector(ctx, { name, alt, className, eager = false }) {
  const [file, width, height] = VECTORS[name];
  return html`<img${attrs({ class: className, src: STORY + file, width, height, alt: ctx.t(alt), ...loading(eager), draggable: 'false' })}>`;
}

/** A photo of the case: a file of its own folder, or of the story's (story: true). Lazy, unless it is in the hero. */
export function photo(ctx, { file, alt, className, story = false, eager = false }) {
  const image = ctx.image((story ? STORY : OWN) + file);
  return html`<img${attrs({ class: className, src: image.src, width: image.width, height: image.height, alt: alt === '' ? '' : ctx.t(alt), ...loading(eager), draggable: 'false' })}>`;
}

/**
 * A label in the label face. tone: the club colour it had on the legacy page (teal, orange). K5: neither holds 12 px
 * text on the paper, so the text is in ink and the colour is a square before it.
 */
export function label(ctx, text, { tone, className = '' } = {}) {
  const mark = tone ? html`<span class="trt-mark trt-mark--${tone}" aria-hidden="true"></span>` : null;
  return html`<p class="trt-label t-label${className ? ` ${className}` : ''}">${mark}<span>${ctx.t(text)}</span></p>`;
}

/** The kicker and the title (h2) of a section. */
export function head(ctx, { kicker, title }, { tone = 'teal' } = {}) {
  return html`${label(ctx, kicker, { tone, className: 'trt-kicker' })}
<h2 class="trt-title t-display" data-reveal>${ctx.t(title)}</h2>`;
}

/** A section of the page, on the paper or the surface. inner: the padding is on the inner column (section 05). */
export function section({ id, tone, name, body, inner = false }) {
  return caseSection({ id, tone, name: `trt-section ${name}${inner ? ' trt-section--inner' : ''}`, body: html`<div class="trt-wrap">${body}</div>` });
}
