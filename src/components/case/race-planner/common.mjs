// Small parts the Race Planner case page uses in many sections: its pictures, a text that may stay English on the
// Ukrainian page, the kicker of a section, a number in its colour and the frame of a phone.

import { html, attrs } from '../../../../build/lib/html.mjs';

const FOLDER = '/assets/images/race-planner/';

/** A picture of the case, lazy unless it is in the first screen. */
export function picture(ctx, { file, alt, name, eager = false, extra = {} }) {
  const image = ctx.image(FOLDER + file);
  const loading = eager ? null : 'lazy';
  return html`<img${attrs({ class: name, src: image.src, width: image.width, height: image.height, alt: ctx.t(alt), loading, decoding: 'async', draggable: 'false', ...extra })}>`;
}

/** lang="en" for a text that stays English on the Ukrainian page too (data: english(), the method name of 04). */
const langOf = (ctx, text) => (text.lang && text.lang !== ctx.lang ? text.lang : null);

/** A text in an element of its own, marked as English on the Ukrainian page when it stays English there. */
export function say(ctx, tag, name, text) {
  return html`<${tag}${attrs({ class: name, lang: langOf(ctx, text) })}>${ctx.t(text)}</${tag}>`;
}

/**
 * The kicker of a section (00 / ABOUT THE PROJECT…), red as on the legacy page. `mark`: cream on a magenta mark
 * (K5: the legacy magenta text had 3.9:1 on paper).
 */
export function kicker(ctx, text, mark = false) {
  return say(ctx, 'p', `case-kicker t-label${mark ? ' rp-kicker--mark' : ''}`, text);
}

/** The small note under a kicker: "Shown in the app’s own visual language". */
export const note = (ctx, text) => html`<p class="rp-note t-label">${ctx.t(text)}</p>`;

/** 01, 02… in the colour of its tone: red, blue and ink text; magenta and amber are marks (K5). */
export const number = (index, tone, name) => html`<span class="${name} rp-tone rp-tone--${tone} t-label">${String(index + 1).padStart(2, '0')}</span>`;

/** A phone: its body, its screen with the picture (or a track of pictures) and its notch. name: the size and look. */
export function phone(name, screen, { notch = true } = {}) {
  return html`<div class="rp-phone ${name}">
<div class="rp-phone__body" aria-hidden="true"></div>
<div class="rp-phone__screen">${screen}</div>
${notch ? html`<div class="rp-phone__notch" aria-hidden="true"></div>` : null}
</div>`;
}
