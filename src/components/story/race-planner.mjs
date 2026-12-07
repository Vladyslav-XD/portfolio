// The slides of the Race Planner story that no other story has: the cover with the magenta wordmark, "What I did" as
// one list, the research table of four apps, "What it is", and the key screens with their caption bar.
// Product colours are classes (stories/race-planner.css).

import { html, attrs } from '../../../build/lib/html.mjs';

const label = (t, text) => html`<div class="story-slide__label t-label">${t(text)}</div>`;

/** A picture of the story, loaded lazily (the engine loads the current and the next slide's at once). */
function picture(ctx, slide, className) {
  const image = ctx.image(slide.image);
  return html`<img${attrs({ class: className, src: image.src, width: image.width, height: image.height, alt: ctx.t(slide.alt), loading: 'lazy', decoding: 'async', draggable: 'false' })}>`;
}

function cover({ ctx, slide }) {
  const { t } = ctx;
  const stripe = html`<div class="rp-cover__stripe" aria-hidden="true"><span class="rp-cover__band rp-cover__band--magenta"></span><span class="rp-cover__band rp-cover__band--cream"></span></div>`;
  return html`<div class="rp-cover__head"><div class="rp-cover__meta t-label">${t(slide.meta)}</div></div><div class="rp-cover__logo">${picture(ctx, slide, 'rp-cover__wordmark')}</div><div class="rp-cover__foot"><h1 class="rp-cover__title t-display">${t(slide.title)}</h1><p class="rp-cover__lead">${t(slide.lead)}</p></div>${stripe}`;
}

// What I did: the facts, then one line per part of the work; the lines share the height down to the bar.
function did({ ctx: { t }, slide }) {
  const facts = slide.facts.map((fact) => html`<div class="rp-did__fact"><dt class="rp-did__key t-label">${t(fact.label)}</dt><dd class="rp-did__value">${t(fact.value)}</dd></div>`);
  const points = slide.points.map((point) => html`<li class="rp-did__point"><span class="rp-did__mark rp-did__mark--${point.mark}" aria-hidden="true"></span><span>${t(point.text)}</span></li>`);
  return html`<div class="rp-did">${label(t, slide.label)}<h2 class="rp-did__heading t-display">${t(slide.heading)}</h2><dl class="rp-did__facts">${facts}</dl><ul class="rp-did__points">${points}</ul></div>`;
}

// The ✓ and the ✗ of the research table, drawn as on the boards; a hidden word says what each line is.
const SIGNS = { good: 'M2 7.5l3 3 7-7', misses: 'M3 3l8 8M11 3l-8 8' };

function verdict(t, slide, app, sign) {
  const drawing = html`<svg class="rp-research__sign rp-research__sign--${sign}" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="${SIGNS[sign]}"></path></svg>`;
  return html`<p class="rp-research__line rp-research__line--${sign}">${drawing}<span><span class="u-sr-only">${t(slide[sign])}</span> <span>${t(app[sign])}</span></span></p>`;
}

function research({ ctx: { t }, slide }) {
  const apps = slide.apps.map((app) => html`<li class="rp-research__app"><h3 class="rp-research__name">${t(app.name)}</h3>${verdict(t, slide, app, 'good')}${verdict(t, slide, app, 'misses')}</li>`);
  const gap = html`<div class="rp-research__gap"><div class="rp-research__gap-label t-label">${t(slide.gap.label)}</div><p class="rp-research__gap-text">${t(slide.gap.text)}</p></div>`;
  return html`${label(t, slide.label)}<h2 class="rp-research__heading t-display">${t(slide.heading)}</h2><p class="rp-research__lead">${t(slide.lead)}</p><ul class="rp-research__apps">${apps}</ul>${gap}`;
}

// What it is: a framed list, one row per job of the app, and the band of facts under it.
function is({ ctx: { t }, slide }) {
  const rows = slide.rows.map((row) => html`<li class="rp-is__row"><span class="rp-is__mark" aria-hidden="true"></span><div><h3 class="rp-is__title">${t(row.title)}</h3><p class="rp-is__text">${t(row.text)}</p></div></li>`);
  return html`${label(t, slide.label)}<h2 class="rp-is__heading t-display">${t(slide.heading)}</h2><ul class="rp-is__list">${rows}</ul><p class="rp-is__band t-label">${t(slide.band)}</p>`;
}

// A key screen: the screenshot fills the slide from its top, the caption bar under it keeps one height.
function screen({ ctx, slide }) {
  const { t } = ctx;
  return html`<div class="rp-screen__picture">${picture(ctx, slide, 'rp-screen__image')}</div><div class="rp-screen__caption"><div class="rp-screen__label t-label">${t(slide.label)}</div><h2 class="rp-screen__title t-display">${t(slide.title)}</h2><p class="rp-screen__text">${t(slide.text)}</p></div>`;
}

export const racePlannerSlides = {
  'race-planner-cover': cover,
  'race-planner-did': did,
  'race-planner-research': research,
  'race-planner-is': is,
  'race-planner-screen': screen,
};
