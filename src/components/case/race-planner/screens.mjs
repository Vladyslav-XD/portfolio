// Race Planner case page: 06 Onboarding (a carousel of six screens), 07 Sign in, registration and recovery (two
// journeys of steps beside the chosen step's screen) and 08 Key screens (six phones in a row that scrolls sideways).
// Their scripts: src/scripts/case/race-planner-onboarding.js and race-planner-steps.js. Without a script each shows
// its first state: the first slide, the registration steps with the first screen.

import { html, attrs } from '../../../../build/lib/html.mjs';
import { keyScreens as KEY, onboarding as ONBOARDING, signIn as SIGN_IN } from '../../../data/cases/race-planner/screens.mjs';
import { kicker, note, number, phone, picture } from './common.mjs';

const two = (n) => String(n).padStart(2, '0');

/** The carousel's controls: Previous, Next, a dot per slide and the count. A script turns the slides. */
function controls(ctx) {
  const { t } = ctx;
  const count = ONBOARDING.slides.length;
  const dot = (item, index) => html`<button${attrs({ type: 'button', class: 'rp-dots__dot', 'data-to': index, 'aria-label': `${t(ONBOARDING.slide)} ${index + 1}`, 'aria-current': index === 0 ? 'true' : null })}></button>`;
  return html`<div class="rp-carousel__controls u-js-only">
<div class="rp-carousel__turns"><button type="button" class="rp-turn rp-turn--back" data-step="-1" aria-label="${t(ONBOARDING.previous)}"><span aria-hidden="true">←</span></button><button type="button" class="rp-turn rp-turn--on" data-step="1" aria-label="${t(ONBOARDING.next)}"><span aria-hidden="true">→</span></button></div>
<div class="rp-dots">${ONBOARDING.slides.map(dot)}</div>
<span class="rp-carousel__count t-label" data-js="rp-count" data-of="${two(count)}">01 / ${two(count)}</span>
</div>`;
}

export function onboarding(ctx) {
  const { t } = ctx;
  const caption = (item, index) => html`<div${attrs({ class: 'rp-caption', 'data-current': index === 0 })}><h3 class="rp-caption__title t-display">${t(item.title)}</h3><p class="rp-caption__text">${t(item.text)}</p></div>`;
  const shot = (item, index) => picture(ctx, { file: item.file, alt: item.alt, name: 'rp-carousel__image', extra: { 'aria-hidden': index === 0 ? null : 'true' } });
  return html`<section class="case-section case-section--surface rp-onboarding">
<div class="rp-carousel" data-js="rp-carousel" data-keep="data-at">
<div class="rp-carousel__text">
${kicker(ctx, ONBOARDING.kicker)}
${note(ctx, ONBOARDING.note)}
<div class="rp-carousel__captions" aria-live="polite">${ONBOARDING.slides.map(caption)}</div>
${controls(ctx)}
</div>
${phone('rp-phone--onboarding', html`<div class="rp-carousel__track" data-js="rp-track">${ONBOARDING.slides.map(shot)}</div>`)}
</div>
</section>`;
}

/** A journey's steps: the first is chosen; the recovery journey shows when its tab is pressed. */
function steps(ctx, journey, first) {
  const { t } = ctx;
  const item = (one, index) => html`<li><button${attrs({ type: 'button', class: 'rp-step', 'data-screen': one.screen, 'aria-pressed': String(first && index === 0) })}><span class="rp-step__number t-label">${two(index + 1)}</span><span class="rp-step__words"><span class="rp-step__title t-display">${t(one.title)}</span><span class="rp-step__text">${t(one.text)}</span></span></button></li>`;
  return html`<ol${attrs({ class: 'rp-steps', 'data-journey': journey.id, hidden: !first })}>${journey.steps.map(item)}</ol>`;
}

export function signIn(ctx) {
  const { t } = ctx;
  const tab = (journey, index) => html`<button type="button" class="rp-tab t-label" data-journey="${journey.id}" aria-pressed="${String(index === 0)}">${t(journey.tab)}</button>`;
  const screen = (item, index) => picture(ctx, { file: item.file, alt: item.alt, name: 'rp-stepper__screen', extra: { 'data-screen': item.name, 'data-current': index === 0, 'aria-hidden': index === 0 ? null : 'true' } });
  return html`<section class="case-section case-section--surface rp-sign-in">
${kicker(ctx, SIGN_IN.kicker)}
${note(ctx, SIGN_IN.note)}
<h2 class="case-title t-display">${t(SIGN_IN.title)}</h2>
<p class="rp-lead rp-lead--app">${t(SIGN_IN.lead)}</p>
<div class="rp-stepper" data-js="rp-stepper" data-keep="data-journey data-step">
<div><div class="rp-tabs u-js-only">${SIGN_IN.journeys.map(tab)}</div>${SIGN_IN.journeys.map((journey, index) => steps(ctx, journey, index === 0))}</div>
<div class="rp-stepper__phone">${SIGN_IN.screens.map(screen)}</div>
</div>
</section>`;
}

export function keyScreens(ctx) {
  const { t } = ctx;
  const frame = (item, index) => html`<li class="rp-key">${phone('rp-phone--key', picture(ctx, { file: item.file, alt: item.alt, name: 'rp-phone__image' }), { notch: false })}
<div class="rp-key__caption">${number(index, item.tone, 'rp-key__number')}<h3 class="rp-key__title t-display">${t(item.title)}</h3><p class="rp-key__text">${t(item.text)}</p></div></li>`;
  return html`<section class="case-section case-section--surface rp-keys">
<div class="rp-keys__head">
${kicker(ctx, KEY.kicker)}
${note(ctx, KEY.note)}
<h2 class="case-title t-display">${t(KEY.title)}</h2>
<p class="rp-lead rp-lead--app">${t(KEY.lead)}</p>
<p class="rp-keys__hint t-label">${t(KEY.hint)}</p>
</div>
<div class="rp-keys__scroll" tabindex="0" role="region" aria-label="${t(KEY.name)}"><ul class="rp-keys__row">${KEY.screens.map(frame)}</ul></div>
</section>`;
}
