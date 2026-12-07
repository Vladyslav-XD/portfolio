// The slides of the Tverdokhlib Running Team story that no other story has: the cover with the emblem on its stage
// (a tap changes the background: scripts/story/emblem.js), "What I did", the research cards, the mark from the
// photograph, colour and type, and the photos of the applications. A slide has at most one <img>; the other
// pictures (the emblem on the stage, the close-ups, the strip, the versions, the avatars) are drawn by the style
// sheet (stories/tverdokhlib.css), named with role="img" where they carry meaning and hidden where they decorate.

import { html, attrs, lines } from '../../../build/lib/html.mjs';

const label = (t, text) => html`<div class="story-slide__label t-label">${t(text)}</div>`;
const mark = (colour) => html`<span class="story-mark story-mark--${colour}" aria-hidden="true"></span>`;
const heading = (t, text) => html`<h2 class="trt-heading t-display">${t(text)}</h2>`;
/** A picture the style sheet draws, with its spoken name. */
const drawn = (t, { picture, name }, block) => html`<span class="${block}__picture ${block}__picture--${picture}" role="img" aria-label="${t(name)}"></span>`;

/** The slide's one <img>: its `image`, described by its `alt`. */
function photo(ctx, slide, className) {
  const image = ctx.image(slide.image);
  return html`<img${attrs({ class: className, src: image.src, width: image.width, height: image.height, alt: ctx.t(slide.alt), loading: 'lazy', decoding: 'async', draggable: 'false' })}>`;
}

// The emblems the stage can show; the style sheet picks one for each background (design fixes E24).
const EMBLEMS = ['teal', 'full', 'badge'];

/** The stage: the emblem on its background. With scripts, a button over it moves to the next background. */
function stage({ t }, slide) {
  const [first] = slide.stage;
  const names = Object.fromEntries(slide.stage.map(({ state, name }) => [`data-label-${state}`, t(name)]));
  const button = attrs({ type: 'button', class: 'trt-stage__button u-js-only', 'data-js': 'emblem', 'aria-label': t(first.name), ...names });
  const emblems = EMBLEMS.map((emblem) => html`<span class="trt-stage__emblem trt-stage__emblem--${emblem}" aria-hidden="true"></span>`);
  return html`<div class="trt-stage" data-js="emblem-stage" data-state="${first.state}" data-keep="data-state">${emblems}<button${button}></button></div>`;
}

/** Under the stage: "↻ Tap the emblem" and one square per background, the current one ringed. Scripts only. */
function hint({ t }, slide) {
  const dots = slide.stage.map(({ state }, i) => html`<span${attrs({ class: `trt-stage__dot trt-stage__dot--${state}`, 'data-js': 'emblem-dot', 'data-state': state, 'data-current': i === 0 })}></span>`);
  return html`<div class="trt-stage__hint u-js-only"><span class="story-slide__label t-label"><span aria-hidden="true">↻ </span><span>${t(slide.hint)}</span></span><span class="trt-stage__dots" aria-hidden="true">${dots}</span></div>`;
}

const stripe = html`<div class="trt-stripe" aria-hidden="true"><span class="trt-stripe__part trt-stripe__part--teal"></span><span class="trt-stripe__part trt-stripe__part--orange"></span><span class="trt-stripe__part trt-stripe__part--chalk"></span></div>`;

function cover({ ctx, slide }) {
  const { t } = ctx;
  return html`<div class="trt-cover">${label(t, slide.label)}${stage(ctx, slide)}${hint(ctx, slide)}<h1 class="trt-cover__title t-display">${lines(t(slide.title))}</h1><p class="trt-cover__lead">${t(slide.lead)}</p></div>${stripe}`;
}

function did({ ctx: { t }, slide }) {
  const facts = slide.facts.map((fact) => html`<div class="trt-did__fact"><dt class="trt-did__key story-slide__label t-label">${t(fact.label)}</dt><dd class="trt-did__value">${t(fact.value)}</dd></div>`);
  const points = slide.points.map((point) => html`<li class="trt-did__point">${mark(point.mark)}<span class="trt-did__text">${t(point.text)}</span></li>`);
  return html`<div class="trt-page">${label(t, slide.label)}${heading(t, slide.heading)}<dl class="trt-did__facts">${facts}</dl><ul class="trt-did__points">${points}</ul></div>`;
}

function research({ ctx: { t }, slide }) {
  const cards = slide.cards.map((card, i) => html`<li class="trt-research__card"><span class="trt-crop trt-crop--${i + 1}" aria-hidden="true"><span class="trt-crop__emblem"></span></span><div class="trt-research__text"><div class="trt-research__source">${mark(card.mark)}<span class="trt-research__label story-slide__label t-label">${t(card.source)}</span></div><p class="trt-research__finding">${t(card.finding)}</p><p class="trt-research__in"><b>${t(slide.inMarkLabel)}</b> <span>${t(card.inMark)}</span></p></div></li>`);
  return html`<div class="trt-page">${label(t, slide.label)}${heading(t, slide.heading)}<ul class="trt-research__cards">${cards}</ul></div>`;
}

/** "From the photograph to the emblem": the strip of three pictures with their captions, then the parts. */
function markSlide({ ctx, slide }) {
  const { t } = ctx;
  const picture = (step) => (step.picture === 'photo' ? photo(ctx, slide, 'trt-strip__image') : drawn(t, step, 'trt-strip'));
  const steps = slide.steps.map((step) => html`<figure class="trt-strip__step"><div class="trt-strip__frame trt-strip__frame--${step.picture}">${picture(step)}</div><figcaption class="trt-strip__caption t-label">${t(step.caption)}</figcaption></figure>`);
  const parts = slide.parts.map((part) => html`<li class="trt-parts__row"><span class="trt-parts__number">${mark(part.mark)}<span class="trt-parts__digits t-label">${part.number}</span></span><div><div class="trt-parts__title">${t(part.title)}</div><div class="trt-parts__text">${t(part.text)}</div></div></li>`);
  return html`<div class="trt-page">${label(t, slide.label)}${heading(t, slide.heading)}<div class="trt-strip">${steps}</div><ul class="trt-parts">${parts}</ul></div>`;
}

function colour({ ctx: { t }, slide }) {
  const swatches = slide.swatches.map((swatch) => html`<li class="trt-swatch"><span class="trt-swatch__colour trt-swatch__colour--${swatch.colour}" aria-hidden="true"></span><div class="trt-swatch__text"><div class="trt-strong t-label">${t(swatch.label)}</div><p class="trt-swatch__about">${t(swatch.text)}</p></div></li>`);
  const versions = slide.versions.map((version) => html`<figure class="trt-version"><div class="trt-version__frame">${drawn(t, version, 'trt-version')}</div><figcaption class="trt-version__caption t-label">${t(version.caption)}</figcaption></figure>`);
  const type = html`<div class="trt-type"><div class="trt-strong t-label">${t(slide.type.label)}</div><p class="trt-type__about">${t(slide.type.text)}</p></div>`;
  return html`<div class="trt-page trt-page--colour"><div>${label(t, slide.label)}${heading(t, slide.heading)}</div><ul class="trt-swatches">${swatches}</ul>${type}<div class="trt-versions">${versions}</div></div>`;
}

/** The avatar at four sizes: decorative pictures, each with its size. */
function avatars(slide) {
  if (!slide.avatars) return null;
  const items = slide.avatars.map((size, i) => html`<li class="trt-avatars__item"><span class="trt-avatars__picture trt-avatars__picture--${i + 1}" aria-hidden="true"></span><span class="trt-avatars__size story-slide__label t-label">${size}</span></li>`);
  return html`<ul class="trt-avatars">${items}</ul>`;
}

/** A photo of the identity in use: the picture takes the space above its caption, which has the colour of its edge. */
function application({ ctx, slide }) {
  const { t } = ctx;
  const picture = photo(ctx, slide, `trt-application__image trt-application__image--${slide.picture}`);
  return html`<div class="trt-application__photo trt-application__photo--${slide.picture}">${picture}</div><div class="trt-application__caption trt-application__caption--${slide.edge}">${label(t, slide.label)}<h2 class="trt-application__title t-display">${t(slide.title)}</h2><p class="trt-application__text">${t(slide.text)}</p>${avatars(slide)}</div>`;
}

export const tverdokhlibSlides = {
  'tverdokhlib-cover': cover,
  'tverdokhlib-did': did,
  'tverdokhlib-research': research,
  'tverdokhlib-mark': markSlide,
  'tverdokhlib-colour': colour,
  'tverdokhlib-application': application,
};
