// The slides of the Bookworm Community story that no other story has: the cover, "What I did", the research with
// its two people, "What it is" and a screenshot with its caption. Product colours are classes
// (stories/bookworm-community.css): a mark is brown or orange.

import { html, attrs, lines } from '../../../build/lib/html.mjs';

const label = (t, text) => html`<div class="story-slide__label t-label">${t(text)}</div>`;
const mark = (colour, extra = '') => html`<span class="bw-mark bw-mark--${colour}${extra}" aria-hidden="true"></span>`;

/** The slide's picture, loaded lazily (the story loads the current and the next slide's at once). */
function picture(ctx, slide, className) {
  const image = ctx.image(slide.image);
  return html`<img${attrs({ class: className, src: image.src, width: image.width, height: image.height, alt: ctx.t(slide.alt), loading: 'lazy', decoding: 'async', draggable: 'false' })}>`;
}

function cover({ ctx, slide }) {
  const { t } = ctx;
  const stripe = html`<div class="bw-stripe" aria-hidden="true"><span class="bw-stripe__brown"></span><span class="bw-stripe__orange"></span><span class="bw-stripe__paper"></span></div>`;
  return html`<div class="bw-cover__head">${label(t, slide.label)}</div><div class="bw-cover__art">${picture(ctx, slide, 'bw-cover__image')}</div><div class="bw-cover__body"><h1 class="bw-cover__title t-display">${lines(t(slide.title))}</h1><p class="bw-cover__lead">${t(slide.lead)}</p></div>${stripe}`;
}

function did({ ctx: { t }, slide }) {
  const facts = slide.facts.map((fact) => html`<div class="bw-did__fact"><dt class="bw-did__key t-label">${t(fact.label)}</dt><dd class="bw-did__value">${t(fact.value)}</dd></div>`);
  const points = slide.points.map((point) => html`<li class="bw-did__point">${mark(point.mark)}<span>${t(point.text)}</span></li>`);
  return html`<div class="bw-did">${label(t, slide.label)}<h2 class="bw-did__heading t-display">${t(slide.heading)}</h2><dl class="bw-did__facts">${facts}</dl><ul class="bw-did__points">${points}</ul></div>`;
}

function person(t, entry) {
  const said = html`<figure class="bw-person__said"><blockquote class="bw-person__quote">${t(entry.quote)}</blockquote><figcaption class="bw-person__who">${t(entry.who)}</figcaption></figure>`;
  return html`<div class="bw-person bw-person--${entry.mark}"><h3 class="bw-person__label t-label">${t(entry.label)}</h3>${said}<p class="bw-person__need">${t(entry.need)}</p></div>`;
}

function research({ ctx: { t }, slide }) {
  const band = html`<div class="bw-band"><p class="bw-band__label t-label">${t(slide.band.label)}</p><p class="bw-band__text">${t(slide.band.text)}</p></div>`;
  return html`${label(t, slide.label)}<h2 class="bw-research__heading t-display">${t(slide.heading)}</h2><p class="bw-research__lead">${t(slide.lead)}</p>${slide.people.map((entry) => person(t, entry))}${band}`;
}

function what({ ctx: { t }, slide }) {
  const points = slide.points.map((point) => html`<li class="bw-what__point">${mark(point.mark, ' bw-what__mark')}<div><div class="bw-what__title">${t(point.title)}</div><p class="bw-what__text">${t(point.text)}</p></div></li>`);
  return html`${label(t, slide.label)}<h2 class="bw-what__heading t-display">${t(slide.heading)}</h2><ul class="bw-what__points">${points}</ul><p class="bw-what__band t-label">${t(slide.band)}</p>`;
}

function screen({ ctx, slide }) {
  const { t } = ctx;
  return html`<div class="bw-screen__head">${label(t, slide.label)}<h2 class="bw-screen__heading t-display">${t(slide.heading)}</h2></div><div class="bw-screen__frame">${picture(ctx, slide, 'bw-screen__image')}</div><div class="bw-screen__caption bw-screen__caption--${slide.mark}"><p class="bw-screen__text">${t(slide.caption)}</p></div>`;
}

export const bookwormCommunitySlides = {
  'bookworm-community-cover': cover,
  'bookworm-community-did': did,
  'bookworm-community-research': research,
  'bookworm-community-what': what,
  'bookworm-community-screen': screen,
};
