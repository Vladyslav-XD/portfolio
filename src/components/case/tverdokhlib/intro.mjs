// Tverdokhlib case page: the hero (the emblem on its stage, whose background the four buttons under it change),
// 01 the story behind the logo and 02 the club.

import { html, attrs } from '../../../../build/lib/html.mjs';
import { club as CLUB, hero as HERO, story as STORY } from '../../../data/cases/tverdokhlib/intro.mjs';
import { head, label, photo, section, vector } from './common.mjs';

// The emblems the stage can show; the style sheet shows the one of its background (data-bg).
const STAGE_EMBLEMS = ['teal', 'badge', 'full'];

/** The stage and its four buttons (scripts/case/tverdokhlib.js). Without a script: chalk, and no buttons. */
function stage(ctx) {
  const { t } = ctx;
  const [first] = HERO.backgrounds;
  const emblems = STAGE_EMBLEMS.map((name) => vector(ctx, { name, alt: HERO.emblemAlt, className: `trt-hero__emblem trt-hero__emblem--${name}`, eager: true }));
  const button = ({ key, name }) => html`<button${attrs({ type: 'button', class: `trt-hero__background trt-hero__background--${key}`, 'data-bg': key, 'aria-label': t(name), 'aria-pressed': String(key === first.key) })}></button>`;
  return html`<div class="trt-hero__side">
<div class="trt-hero__stage" data-js="trt-stage" data-bg="${first.key}" data-keep="data-bg">${emblems}<p class="trt-hero__hint t-label u-js-only">${t(HERO.hint)}</p></div>
<div class="trt-hero__backgrounds u-js-only" data-js="trt-backgrounds">${HERO.backgrounds.map(button)}</div>
</div>`;
}

export function hero(ctx) {
  const { t } = ctx;
  const fact = (item) => html`<div class="trt-hero__fact"><dt class="trt-hero__key">${t(item.label)}</dt><dd class="trt-hero__value">${t(item.text)}</dd></div>`;
  return html`<section class="case-hero trt-hero">
<div class="trt-hero__main">
<div class="trt-hero__top">${label(ctx, HERO.kicker, { tone: 'teal' })}<p class="trt-hero__year t-label">${t(HERO.year)}</p></div>
<div><h1 class="trt-hero__title t-display" data-reveal>${HERO.title[0]}<br><span class="trt-hero__accent">${HERO.title[1]}</span></h1><p class="trt-hero__lead" data-reveal>${t(HERO.lead)}</p></div>
<dl class="trt-hero__facts t-label">${HERO.facts.map(fact)}</dl>
</div>
${stage(ctx)}
</section>`;
}

/** 48.06: counts up once it is in view (scripts/case/tverdokhlib.js); the spoken text is the number itself. */
function record(ctx) {
  return html`<div class="trt-record"><span class="trt-record__number t-display"><span class="u-sr-only">${STORY.record}</span><span aria-hidden="true" data-js="trt-count" data-count="${STORY.record}">${STORY.record}</span></span><span class="trt-record__text t-label">${ctx.t(STORY.recordText)}</span></div>`;
}

export function story(ctx) {
  const { t } = ctx;
  const figure = (item, picture) => html`<figure class="trt-story__figure"><div class="trt-story__frame">${picture}</div><figcaption class="trt-story__caption t-label">${t(item.caption)}</figcaption></figure>`;
  const shot = photo(ctx, { file: 'trt-oleh.webp', alt: STORY.photo.alt, className: 'trt-story__photo' });
  const traced = vector(ctx, { name: 'silhouette', alt: STORY.silhouette.alt, className: 'trt-story__silhouette' });
  return section({
    id: 's-story',
    tone: 'paper',
    name: 'trt-story',
    body: html`<p class="trt-label t-label trt-kicker">${t(STORY.kicker)}</p>
<h2 class="trt-story__title t-display" data-reveal>${t(STORY.title)}</h2>
<p class="trt-story__lead" data-reveal>${t(STORY.lead)}</p>
<div class="trt-story__figures" data-reveal>${figure(STORY.photo, shot)}${figure(STORY.silhouette, traced)}</div>
${record(ctx)}`,
  });
}

export function club(ctx) {
  const { t } = ctx;
  const coach = photo(ctx, { file: 'trt-coach.webp', alt: CLUB.coach.alt, className: 'trt-club__coach' });
  const value = (item) => html`<span class="trt-club__value trt-club__value--${item.tone} t-label" data-reveal>${t(item.text)}</span>`;
  return section({
    id: 's-club',
    tone: 'paper',
    name: 'trt-club',
    body: html`${head(ctx, CLUB)}
<div class="trt-club__grid">
<div>
<div class="trt-club__text">${CLUB.text.map((text) => html`<p class="trt-text" data-reveal>${t(text)}</p>`)}</div>
<div class="trt-club__name" data-reveal><p class="trt-club__name-label t-label">${t(CLUB.name.label)}</p><p class="trt-club__name-text">${t(CLUB.name.text)}</p></div>
</div>
<figure class="trt-club__figure" data-reveal><div class="trt-club__frame">${coach}</div><figcaption class="trt-caption t-label">${t(CLUB.coach.caption)}</figcaption></figure>
</div>
<div class="trt-club__values">${CLUB.values.map(value)}</div>`,
  });
}
