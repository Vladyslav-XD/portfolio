// The slides of the Pharmacy Brand System story that no other story has: the cover with the logo, "What I did", the
// research and the concept (each closed by a green band), the mark with the name, colour and type, the photos of the
// applications and the merch. A slide has at most one <img>, shown whole; the close-ups (the capsule from the logo,
// the three from the merch photo) are drawn by the style sheet (stories/my-eco-pharmacy.css), each named with
// role="img".

import { html, attrs, lines } from '../../../build/lib/html.mjs';

const label = (t, text) => html`<div class="story-slide__label t-label">${t(text)}</div>`;
const mark = (colour) => html`<span class="story-mark story-mark--${colour}" aria-hidden="true"></span>`;
const heading = (t, text) => html`<h2 class="mep-heading t-display">${t(text)}</h2>`;
/** A group's title, set as a label. */
const groupTitle = (t, text, block) => html`<h3 class="${block} story-slide__label t-label">${t(text)}</h3>`;
/** The green band that closes a slide with its one idea. */
const band = (t, text) => html`<div class="mep-band"><p class="mep-band__text t-display">${t(text)}</p></div>`;
const points = (t, list) => list.map((point) => html`<li class="mep-point">${mark(point.mark)}<span class="mep-point__text">${t(point.text)}</span></li>`);

/** The slide's one <img>: a logo (an SVG, its size in the data) or a photo (its size read by the build). */
function picture(ctx, slide, className) {
  const image = slide.logo || ctx.image(slide.image);
  return html`<img${attrs({ class: className, src: image.src, width: image.width, height: image.height, alt: ctx.t(slide.alt), loading: 'lazy', decoding: 'async', draggable: 'false' })}>`;
}

const stripe = html`<div class="mep-stripe" aria-hidden="true"><span class="mep-stripe__part mep-stripe__part--green"></span><span class="mep-stripe__part mep-stripe__part--orange"></span><span class="mep-stripe__part mep-stripe__part--white"></span></div>`;

function cover({ ctx, slide }) {
  const { t } = ctx;
  return html`<div class="mep-cover">${label(t, slide.label)}<div class="mep-cover__logo">${picture(ctx, slide, 'mep-cover__image')}</div><h1 class="mep-cover__title t-display">${lines(t(slide.title))}</h1><p class="mep-cover__lead">${t(slide.lead)}</p></div>${stripe}`;
}

function did({ ctx: { t }, slide }) {
  const facts = slide.facts.map((fact) => html`<div class="mep-did__fact"><dt class="mep-did__key story-slide__label t-label">${t(fact.label)}</dt><dd class="mep-did__value">${t(fact.value)}</dd></div>`);
  return html`<div class="mep-page">${label(t, slide.label)}${heading(t, slide.heading)}<dl class="mep-did__facts">${facts}</dl><ul class="mep-points">${points(t, slide.points)}</ul></div>`;
}

function research({ ctx: { t }, slide }) {
  const group = html`<div class="mep-research">${groupTitle(t, slide.group, 'mep-research__title')}<ul class="mep-points mep-points--open">${points(t, slide.points)}</ul></div>`;
  return html`<div class="mep-page mep-page--banded">${label(t, slide.label)}${heading(t, slide.heading)}<p class="mep-intro">${t(slide.text)}</p>${group}</div>${band(t, slide.band)}`;
}

/** The concept: three pillars, each with its number, then the band. */
function concept({ ctx: { t }, slide }) {
  const pillars = slide.pillars.map((pillar) => html`<li class="mep-pillar"><span class="mep-pillar__mark mep-pillar__mark--${pillar.mark}" aria-hidden="true"></span><div><div class="story-slide__label t-label">${pillar.number}</div><h3 class="mep-pillar__title t-display">${t(pillar.title)}</h3><p class="mep-pillar__text">${t(pillar.text)}</p></div></li>`);
  return html`<div class="mep-page mep-page--banded">${label(t, slide.label)}${heading(t, slide.heading)}<p class="mep-intro mep-intro--concept">${t(slide.text)}</p><ul class="mep-pillars">${pillars}</ul></div>${band(t, slide.band)}`;
}

/** The mark: the capsule enlarged from the logo, its two parts, then the three words of the name. */
function markSlide({ ctx, slide }) {
  const { t } = ctx;
  const parts = slide.parts.map((part) => html`<div class="mep-part"><dt class="mep-strong t-label">${t(part.title)}</dt><dd class="mep-part__text">${t(part.text)}</dd></div>`);
  const words = slide.words.map((entry) => html`<div class="mep-word"><dt class="mep-word__word mep-word__word--${entry.colour} t-display" lang="uk">${entry.word}</dt><dd class="mep-word__text"><b>${t(entry.lead)}</b> <span>${t(entry.text)}</span></dd></div>`);
  const crop = html`<div class="mep-crop"><div class="mep-crop__window"><span class="mep-crop__logo" role="img" aria-label="${t(slide.closeUp)}"></span></div></div>`;
  return html`<div class="mep-page">${label(t, slide.label)}${heading(t, slide.heading)}${crop}<dl class="mep-parts">${parts}</dl>${groupTitle(t, slide.nameLabel, 'mep-words__title')}<dl class="mep-words">${words}</dl></div>`;
}

function colour({ ctx, slide }) {
  const { t } = ctx;
  const swatches = slide.swatches.map((swatch) => html`<li class="mep-swatch"><span class="mep-swatch__colour mep-swatch__colour--${swatch.colour}" aria-hidden="true"></span><div class="mep-swatch__text"><div class="mep-strong t-label">${t(swatch.label)}</div><p class="mep-swatch__about">${t(swatch.text)}</p></div></li>`);
  const type = html`<div class="mep-type"><div class="mep-strong t-label">${t(slide.type.label)}</div><p class="mep-type__about">${t(slide.type.text)}</p></div>`;
  return html`<div class="mep-page mep-page--colour"><div>${label(t, slide.label)}${heading(t, slide.heading)}</div><ul class="mep-swatches">${swatches}</ul>${type}<div class="mep-logo">${picture(ctx, slide, 'mep-logo__image')}</div></div>`;
}

/** Under a photo: the caption, its edge in the colour of the slide. */
const caption = (t, slide) => html`<div class="mep-caption mep-caption--${slide.edge}">${label(t, slide.label)}<h2 class="mep-caption__title t-display">${t(slide.title)}</h2><p class="mep-caption__text">${t(slide.text)}</p></div>`;

/** A photo of the identity in use: the picture takes the space above its caption. */
function application({ ctx, slide }) {
  return html`<div class="mep-application">${picture(ctx, slide, `mep-application__image mep-application__image--${slide.picture}`)}</div>${caption(ctx.t, slide)}`;
}

/** The merch: three close-ups of one photo, one under another, above the caption. */
function merch({ ctx: { t }, slide }) {
  const items = slide.items.map((item) => html`<li class="mep-merch__item"><span class="mep-merch__picture mep-merch__picture--${item.picture}" role="img" aria-label="${t(item.name)}"></span></li>`);
  return html`<ul class="mep-merch">${items}</ul>${caption(t, slide)}`;
}

export const myEcoPharmacySlides = {
  'my-eco-pharmacy-cover': cover,
  'my-eco-pharmacy-did': did,
  'my-eco-pharmacy-research': research,
  'my-eco-pharmacy-concept': concept,
  'my-eco-pharmacy-mark': markSlide,
  'my-eco-pharmacy-colour': colour,
  'my-eco-pharmacy-application': application,
  'my-eco-pharmacy-merch': merch,
};
