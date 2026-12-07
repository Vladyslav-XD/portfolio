// The slides of the IT Smart School story that no other story has: the cover, "What I did", the research with its
// two personas, "What it is", a screenshot with its caption, and the Messenger with the same chat in both themes.
// Colours are classes (stories/smart-school.css): a mark is blue, yellow or red.

import { html, attrs, lines } from '../../../build/lib/html.mjs';

const label = (t, text) => html`<div class="story-slide__label t-label">${t(text)}</div>`;
const mark = (colour, extra = '') => html`<span class="ss-mark ss-mark--${colour}${extra}" aria-hidden="true"></span>`;

/** A picture ({ image, alt }), loaded lazily (the story loads the current and the next slide's at once). */
function picture(ctx, entry, className) {
  const image = ctx.image(entry.image);
  return html`<img${attrs({ class: className, src: image.src, width: image.width, height: image.height, alt: ctx.t(entry.alt), loading: 'lazy', decoding: 'async', draggable: 'false' })}>`;
}

function cover({ ctx, slide }) {
  const { t } = ctx;
  const stripe = html`<div class="ss-stripe" aria-hidden="true"><span class="ss-stripe__blue"></span><span class="ss-stripe__yellow"></span><span class="ss-stripe__white"></span></div>`;
  return html`<div class="ss-cover__head">${label(t, slide.label)}</div><div class="ss-cover__art">${picture(ctx, slide, 'ss-cover__image')}</div><div class="ss-cover__body"><h1 class="ss-cover__title t-display">${lines(t(slide.title))}</h1><p class="ss-cover__lead">${t(slide.lead)}</p></div>${stripe}`;
}

function did({ ctx: { t }, slide }) {
  const facts = slide.facts.map((fact) => html`<div class="ss-did__fact"><dt class="ss-did__key t-label">${t(fact.label)}</dt><dd class="ss-did__value">${t(fact.value)}</dd></div>`);
  const points = slide.points.map((point) => html`<li class="ss-did__point">${mark(point.mark)}<span>${t(point.text)}</span></li>`);
  return html`<div class="ss-did">${label(t, slide.label)}<h2 class="ss-did__heading t-display">${t(slide.heading)}</h2><dl class="ss-did__facts">${facts}</dl><ul class="ss-did__points">${points}</ul></div>`;
}

function persona(t, slide, entry) {
  const fact = (key, value, strong) => html`<div class="ss-persona__fact"><dt class="ss-persona__key t-label">${t(key)}</dt><dd${attrs({ class: `ss-persona__value${strong ? ' ss-persona__value--goal' : ''}` })}>${t(value)}</dd></div>`;
  const head = html`<div class="ss-persona__head"><h3 class="ss-persona__name">${t(entry.name)}</h3><p class="ss-persona__about t-label">${t(entry.about)}</p></div>`;
  return html`<div class="ss-persona ss-persona--${entry.mark}">${head}<dl class="ss-persona__facts">${fact(slide.painLabel, entry.pain, false)}${fact(slide.goalLabel, entry.goal, true)}</dl></div>`;
}

function research({ ctx: { t }, slide }) {
  const band = html`<div class="ss-band"><p class="ss-band__label t-label">${t(slide.band.label)}</p><p class="ss-band__text">${t(slide.band.text)}</p></div>`;
  return html`${label(t, slide.label)}<h2 class="ss-research__heading t-display">${t(slide.heading)}</h2><p class="ss-research__lead">${t(slide.lead)}</p>${slide.people.map((entry) => persona(t, slide, entry))}${band}`;
}

function what({ ctx: { t }, slide }) {
  const points = slide.points.map((point) => html`<li class="ss-what__point">${mark(point.mark, ' ss-what__mark')}<div><div class="ss-what__title">${t(point.title)}</div><p class="ss-what__text">${t(point.text)}</p></div></li>`);
  return html`<div class="story-slide__label ss-what__label t-label">${t(slide.label)}</div><h2 class="ss-what__heading t-display">${t(slide.heading)}</h2><ul class="ss-what__points">${points}</ul><p class="ss-what__band t-label">${t(slide.band)}</p>`;
}

const head = (t, slide) => html`<div class="ss-screen__head">${label(t, slide.label)}<h2 class="ss-screen__heading t-display">${t(slide.heading)}</h2></div>`;
const caption = (t, slide) => html`<div class="ss-screen__caption ss-screen__caption--${slide.mark}"><p class="ss-screen__text">${t(slide.caption)}</p></div>`;

function screen({ ctx, slide }) {
  const frame = attrs({ class: `ss-screen__frame${slide.whole ? ' ss-screen__frame--whole' : ''}` });
  return html`${head(ctx.t, slide)}<div${frame}>${picture(ctx, slide, 'ss-screen__image')}</div>${caption(ctx.t, slide)}`;
}

function messenger({ ctx, slide }) {
  const { t } = ctx;
  const chats = slide.pictures.map((entry) => html`<div class="ss-chat">${picture(ctx, entry, 'ss-chat__image')}<span class="ss-chat__tag ss-chat__tag--${entry.theme} t-label">${t(entry.tag)}</span></div>`);
  return html`${head(t, slide)}<div class="ss-screen__frame ss-screen__frame--chats">${chats}</div>${caption(t, slide)}`;
}

export const smartSchoolSlides = {
  'smart-school-cover': cover,
  'smart-school-did': did,
  'smart-school-research': research,
  'smart-school-what': what,
  'smart-school-screen': screen,
  'smart-school-messenger': messenger,
};
