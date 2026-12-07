// The slides of the Language Course Landing story that no other story has: the cover with the first screen,
// "What I did", the research, the brief, the UI kit and the two slides with two screenshots each. Every slide stands
// on the landing page's cloud grey. Styles: stories/language-course.css.

import { html, attrs, lines } from '../../../build/lib/html.mjs';

const label = (t, text, extra = '') => html`<div class="story-slide__label${extra} t-label">${t(text)}</div>`;
const heading = (t, text) => html`<h2 class="lc-heading t-display">${t(text)}</h2>`;
const lead = (t, text) => html`<p class="lc-lead">${t(text)}</p>`;
const band = (t, text) => html`<p class="lc-band t-display">${t(text)}</p>`;

/** A list whose rows share the height, each with a square in one of the palette's colours. */
function list(t, points) {
  return html`<ul class="lc-list">${points.map((point) => html`<li class="lc-list__item lc-list__item--${point.mark}">${t(point.text)}</li>`)}</ul>`;
}

/** A picture of the landing page, at its size; the slide's engine loads it one slide ahead. */
function picture(ctx, { src, alt, className }) {
  const image = ctx.image(src);
  return html`<img${attrs({ class: className, src: image.src, width: image.width, height: image.height, alt: ctx.t(alt), loading: 'lazy', decoding: 'async', draggable: 'false' })}>`;
}

function cover({ ctx, slide }) {
  const { t } = ctx;
  const stripe = slide.stripe.map((colour) => html`<span class="lc-cover__colour lc-cover__colour--${colour}"></span>`);
  const shot = picture(ctx, { src: slide.image, alt: slide.alt, className: 'lc-cover__image' });
  return html`${label(t, slide.label, ' lc-cover__label')}<div class="lc-cover__picture">${shot}</div><div class="lc-cover__text"><h1 class="lc-cover__title t-display">${lines(t(slide.title))}</h1><p class="lc-cover__lead">${t(slide.lead)}</p></div><div class="lc-cover__stripe" aria-hidden="true">${stripe}</div>`;
}

function did({ ctx: { t }, slide }) {
  const facts = slide.facts.map((fact) => html`<div class="lc-did__fact"><dt class="lc-did__key story-slide__label t-label">${t(fact.label)}</dt><dd class="lc-did__value">${t(fact.value)}</dd></div>`);
  return html`${label(t, slide.label)}${heading(t, slide.heading)}<dl class="lc-did__facts">${facts}</dl>${list(t, slide.points)}`;
}

function research({ ctx: { t }, slide }) {
  return html`<div class="lc-research">${label(t, slide.label)}${heading(t, slide.heading)}${lead(t, slide.lead)}<div class="lc-research__found"><h3 class="lc-research__title story-slide__label t-label">${t(slide.found)}</h3>${list(t, slide.points)}</div></div>${band(t, slide.band)}`;
}

function brief({ ctx: { t }, slide }) {
  const goals = slide.goals.map((goal, i) => html`<li class="lc-goal lc-goal--${goal.mark}"><div class="lc-goal__body"><div class="story-slide__label t-label" aria-hidden="true">${String(i + 1).padStart(2, '0')}</div><h3 class="lc-goal__title t-display">${t(goal.title)}</h3><p class="lc-goal__text">${t(goal.text)}</p></div></li>`);
  return html`<div class="lc-brief">${label(t, slide.label)}${heading(t, slide.heading)}${lead(t, slide.lead)}<ol class="lc-goals">${goals}</ol></div>${band(t, slide.band)}`;
}

function kit({ ctx: { t }, slide }) {
  const swatches = slide.swatches.map((swatch) => html`<li class="lc-kit__swatch"><span class="lc-kit__colour lc-kit__colour--${swatch.colour}" aria-hidden="true"></span><span class="lc-kit__info"><span class="lc-kit__name">${t(swatch.name)}</span><span class="lc-kit__hex t-label">${t(swatch.hex)}</span></span></li>`);
  const mark = html`<div class="lc-kit__wordmark"><h3 class="lc-kit__title t-label">${t(slide.wordmark.title)}</h3><p class="lc-kit__text">${t(slide.wordmark.text)}</p></div>`;
  return html`${label(t, slide.label)}${heading(t, slide.heading)}${lead(t, slide.lead)}<ul class="lc-kit__swatches">${swatches}</ul><p class="lc-kit__note">${t(slide.note)}</p>${mark}`;
}

function shots({ ctx, slide }) {
  const { t } = ctx;
  const figures = slide.shots.map((shot) => html`<figure class="lc-shot">${picture(ctx, { src: shot.image, alt: shot.alt, className: 'lc-shot__image' })}<figcaption class="lc-shot__caption"><b>${t(shot.title)}</b> <span>${t(shot.text)}</span></figcaption></figure>`);
  return html`${label(t, slide.label, ' lc-shots__label')}${figures}`;
}

export const languageCourseSlides = {
  'language-course-cover': cover,
  'language-course-did': did,
  'language-course-research': research,
  'language-course-brief': brief,
  'language-course-kit': kit,
  'language-course-shots': shots,
};
