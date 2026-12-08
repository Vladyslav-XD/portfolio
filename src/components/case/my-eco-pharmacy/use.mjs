// My Eco Pharmacy case page: 07 the logo on any background, 08 the six forbidden variations and 09 applications (the
// landing page's video, the sign and the citylight, the charity campaign, the merch). A card of the applications lifts
// under the pointer and its picture zooms in, as on the legacy page.

import { html, attrs } from '../../../../build/lib/html.mjs';
import { applications as APPLY, grounds as GROUNDS, misuse as MISUSE } from '../../../data/cases/my-eco-pharmacy/use.mjs';
import { head, label, logo, photo, section } from './common.mjs';

const PICTURES = '/assets/images/my-eco-pharmacy/';
const VIDEOS = '/assets/video/my-eco-pharmacy/';

export function grounds(ctx) {
  const cell = (item) => html`<div class="mep-surfaces__cell mep-ground--${item.ground}">${logo(ctx, { version: item.logo, className: 'mep-surfaces__logo' })}</div>`;
  return section({
    id: 's-bg',
    name: 'mep-surfaces',
    body: html`${head(ctx, GROUNDS)}
<div class="mep-surfaces__grid">${GROUNDS.cells.map(cell)}</div>
<p class="mep-note">${ctx.t(GROUNDS.note)}</p>`,
  });
}

/** 08: the logo misused six ways (the style sheet stretches, recolours, shades, turns and blurs it), each crossed out. */
export function misuse(ctx) {
  const { t } = ctx;
  const cell = (item) => html`<figure class="mep-misuse__item"><div class="mep-misuse__stage mep-misuse__stage--${item.kind}"><div class="mep-misuse__logo mep-misuse__logo--${item.kind}">${logo(ctx, { version: 'colour', className: 'mep-misuse__image' })}</div><span class="mep-misuse__cross" aria-hidden="true">✕</span></div><figcaption class="mep-misuse__rule t-label">${t(item.text)}</figcaption></figure>`;
  return section({
    id: 's-misuse',
    tone: 'surface',
    name: 'mep-misuse',
    body: html`<p class="mep-label t-label mep-kicker mep-kicker--dont">${t(MISUSE.kicker)}</p>
<h2 class="mep-title t-display" data-reveal>${t(MISUSE.title)}</h2>
<p class="mep-text mep-lead">${t(MISUSE.lead)}</p>
<div class="mep-misuse__grid">${MISUSE.cells.map(cell)}</div>`,
  });
}

/** A card of the applications: its picture in a frame that crops the zoom, and its caption. */
function card(ctx, { name = '', media, item }) {
  const more = item.text ? html`<p class="mep-apply__text">${ctx.t(item.text)}</p>` : null;
  return html`<figure class="mep-lift mep-apply__card${name ? ` ${name}` : ''}"><div class="mep-apply__frame">${media}</div><figcaption class="mep-apply__caption">${label(ctx, item.label, { tone: 'orange' })}${more}</figcaption></figure>`;
}

/**
 * The landing page on a laptop: a video that plays once when it comes into view (scripts/case/my-eco-pharmacy.js).
 * Without a script, and with reduced motion, its still picture stands (the poster).
 */
function landing(ctx) {
  const item = APPLY.landing;
  const poster = ctx.image(PICTURES + item.poster);
  const media = html`<video${attrs({ class: 'mep-apply__media mep-apply__media--landing mep-zoom', 'data-js': 'mep-video', src: VIDEOS + item.video, poster: poster.src, width: poster.width, height: poster.height, muted: true, playsinline: true, preload: 'none', disablepictureinpicture: true, 'aria-label': ctx.t(item.name) })}></video>`;
  return card(ctx, { media, item });
}

const shot = (ctx, item, kind) => photo(ctx, { file: item.file, alt: item.alt, className: `mep-apply__media mep-apply__media--${kind} mep-zoom` });

export function applications(ctx) {
  const pair = APPLY.pair.map((item) => card(ctx, { media: shot(ctx, item, 'pair'), item }));
  const wide = APPLY.wide.map((item) => card(ctx, { name: 'mep-apply__card--wide', media: shot(ctx, item, item.kind), item }));
  return section({
    id: 's-apply',
    tone: 'surface',
    name: 'mep-apply',
    body: html`${head(ctx, APPLY)}
${landing(ctx)}
<div class="mep-apply__pair">${pair}</div>
${wide}`,
  });
}
