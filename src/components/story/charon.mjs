// The slides of the CHARON story that no other story has: the cover with the emblem, "What I did" with one line a
// point, "What it is", and the screenshots of the site with their captions. Styles: stories/charon.css.
// The lines a raven may stand on carry data-js="raven-perch" (src/scripts/story/ravens.js), as on the boards:
// data-rx, its x as shares of the slide's width (one perch each); data-edge="bottom", the element's lower edge
// instead of its top; data-floor, the top of the bar under the slide; data-char, the top of these letters;
// data-dy, a shift down in pixels, or in % of the element's height.

import { html, attrs } from '../../../build/lib/html.mjs';

const perch = ({ rx, dy, edge, floor, char }) => ({ 'data-js': 'raven-perch', 'data-rx': rx, 'data-dy': dy, 'data-edge': edge, 'data-floor': floor, 'data-char': char });

// A raven of the CHARON site, perched and flying, kept inert on the cover; ravens.js makes the flock of two from it.
// It rides in the page rather than in the script, which would pass the story's script budget with it.
const RAVEN = html`<template data-js="raven-drawing"><div class="ch-raven" data-js="raven" data-tap hidden><div class="ch-raven__pose ch-raven__pose--perch"><svg class="ch-raven__drawing" width="58" height="56" viewBox="0 0 48 46"><g class="ch-raven__body"><path d="M10 9.2 0.8 12 10 14.2 Z"/><circle cx="15" cy="11.5" r="5.4"/><path d="M11.5 13 C9.8 17.8 11 22 14.6 24.6 L20 15 Z"/><ellipse cx="23" cy="23.5" rx="12.6" ry="9" transform="rotate(24 23 23.5)"/><path d="M30 28 45.6 40.5 34.5 41.5 26 32.5 Z"/></g><ellipse class="ch-raven__belly" cx="24.5" cy="22.5" rx="8.6" ry="5.6" transform="rotate(24 24.5 22.5)"/><path class="ch-raven__fold" d="M17.5 27.5 C21 30.5 26 31.3 30.3 29.6"/><circle class="ch-raven__glow" cx="16.2" cy="10.6" r="2.1"/><circle class="ch-raven__eye" cx="16.2" cy="10.6" r="1"/><path class="ch-raven__legs" d="M20 32.5 19 40 M24.5 33 24.8 40"/><path class="ch-raven__toes" d="M19 40 16.4 42.6 M19 40 21.6 42.4 M24.8 40 22.4 42.6 M24.8 40 27.4 42.4"/></svg></div><div class="ch-raven__pose ch-raven__pose--fly"><svg class="ch-raven__drawing ch-raven__drawing--fly" width="78" height="40" viewBox="0 0 68 34"><g class="ch-raven__body"><path d="M14.5 17 4 19.4 14.5 21 Z"/><circle cx="19" cy="18.6" r="3.9"/><ellipse cx="33" cy="20.5" rx="13.5" ry="4.8" transform="rotate(-3 33 20.5)"/><path d="M44 19 66 17.5 57.5 24.5 44.5 23 Z"/></g><path class="ch-raven__wing" d="M29 19 C20 8 10 2.5 1.5 3.5 C8.5 11 17 17.5 29 22.5 Z"/><path class="ch-raven__wing ch-raven__wing--far" d="M37 19 C43 7.5 52 1.5 62.5 2 C55.5 10 47.5 16.5 37 22 Z"/><circle class="ch-raven__eye" cx="20" cy="17.8" r="1"/></svg></div></div></template>`;

const label = (t, text, more = {}) => html`<div${attrs({ class: `story-slide__label t-label${more.class ? ` ${more.class}` : ''}`, ...more.perch })}>${t(text)}</div>`;

/** The emblem of the CHARON site: two rings and a C. A raven may stand on the inner ring. */
function emblem(t, letter) {
  const holder = attrs({ class: 'ch-cover__perch', ...perch({ rx: '52', dy: '18.5%' }) });
  return html`<div class="ch-cover__emblem"><div${holder}><svg class="ch-emblem" viewBox="0 0 120 120" aria-hidden="true"><circle class="ch-emblem__ring" cx="60" cy="60" r="54" stroke-width="4"></circle><circle class="ch-emblem__ring" cx="60" cy="60" r="38" stroke-width="2"></circle><text class="ch-emblem__letter" x="60" y="76" text-anchor="middle">${t(letter)}</text></svg></div></div>`;
}

function cover({ ctx: { t }, slide }) {
  const title = attrs({ class: 'ch-cover__title', ...perch({ char: 'H N', dy: '1' }) });
  const foot = attrs({ class: 'ch-cover__foot', ...perch({ floor: true, rx: '82 62' }) });
  return html`${label(t, slide.label)}${emblem(t, slide.emblem)}<h1${title}>${t(slide.title)}</h1><p class="ch-cover__lead">${t(slide.lead)}</p><div${foot}>${label(t, slide.meta, { class: 'ch-cover__meta' })}</div>${RAVEN}`;
}

function did({ ctx: { t }, slide }) {
  const facts = slide.facts.map((fact) => html`<div${attrs({ class: 'ch-did__fact', ...(fact.perch && perch({ rx: fact.perch })) })}><dt class="ch-did__key story-slide__label t-label">${t(fact.label)}</dt><dd class="ch-did__value">${t(fact.value)}</dd></div>`);
  const points = slide.points.map((point) => {
    const item = attrs({ class: `ch-did__point${point.long ? ' ch-did__point--long' : ''}`, ...(point.perch && perch({ rx: point.perch })) });
    return html`<li${item}><span class="ch-mark ch-mark--${point.mark}" aria-hidden="true"></span><span>${t(point.text)}</span></li>`;
  });
  const list = attrs({ class: 'ch-did__points', ...perch({ floor: true, rx: '60 84' }) });
  const end = attrs({ class: 'ch-did__end', ...perch({ rx: '94' }) });
  return html`<div class="ch-did">${label(t, slide.label)}<h2 class="ch-did__heading t-display">${t(slide.heading)}</h2><dl class="ch-did__facts">${facts}</dl><div class="ch-did__list"><ul${list}>${points}</ul><div${end}></div></div></div>`;
}

function what({ ctx: { t }, slide }) {
  const rows = slide.rows.map((row) => html`<li${attrs({ class: 'ch-what__row', ...(row.perch && perch({ rx: row.perch })) })}><span class="ch-what__mark" aria-hidden="true"></span><div><div class="ch-what__title">${t(row.title)}</div><div class="ch-what__text">${t(row.text)}</div></div></li>`);
  const box = attrs({ class: 'ch-what__rows', ...perch({ rx: '88' }) });
  return html`${label(t, slide.label, { perch: perch({ floor: true, dy: '-22', rx: '86 64' }) })}<h2 class="ch-what__heading t-display">${t(slide.heading)}</h2><ul${box}>${rows}</ul>`;
}

function screen({ ctx, slide }) {
  const { t } = ctx;
  const image = ctx.image(slide.image);
  const picture = attrs({ class: 'ch-screen__image', src: image.src, width: image.width, height: image.height, alt: t(slide.alt), loading: 'lazy', decoding: 'async', draggable: 'false' });
  const head = attrs({ class: 'ch-screen__head', ...perch({ edge: 'bottom', rx: '94 74' }) });
  return html`<div${head}>${label(t, slide.label, { class: 'ch-screen__label', perch: perch({ floor: true, rx: '84 58' }) })}<h2 class="ch-screen__heading t-display">${t(slide.heading)}</h2></div><div class="ch-screen__frame"><img${picture}></div><div class="ch-screen__caption"><p class="ch-screen__text">${t(slide.caption)}</p></div>`;
}

export const charonSlides = { 'charon-cover': cover, 'charon-did': did, 'charon-what': what, 'charon-screen': screen };
