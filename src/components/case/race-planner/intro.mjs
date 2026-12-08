// Race Planner case page: the hero (the app's splash screen on a floating phone), 00 About the project, 01 the problem
// beside the user, and the blue band of 02 (the product goal).

import { html, attrs, lines } from '../../../../build/lib/html.mjs';
import { about as ABOUT, goal as GOAL, hero as HERO, problem as PROBLEM, user as USER } from '../../../data/cases/race-planner/intro.mjs';
import { kicker, number, phone, picture, say } from './common.mjs';

/** The product's name is English on both pages. */
const english = (ctx) => (ctx.lang === 'en' ? null : 'en');

export function hero(ctx) {
  const { t } = ctx;
  const fact = (item) => html`<div><dt class="rp-hero__fact-label">${t(item.label)}</dt><dd class="rp-hero__fact-text">${t(item.text)}</dd></div>`;
  const splash = picture(ctx, { ...HERO.splash, name: 'rp-phone__image', eager: true });
  return html`<section class="case-hero rp-hero">
<div class="rp-hero__main">
<p class="rp-hero__meta t-label"><span class="rp-square rp-square--magenta" aria-hidden="true"></span><span>${t(HERO.meta)}</span></p>
<div><h1${attrs({ class: 'rp-hero__title t-display', lang: english(ctx) })}>${lines(HERO.title)}</h1><p class="rp-hero__lead">${t(HERO.lead)}</p></div>
<dl class="rp-hero__facts t-label">${HERO.facts.map(fact)}</dl>
</div>
<div class="rp-hero__panel">
<div class="rp-hero__stripes" aria-hidden="true"></div>
${phone('rp-phone--hero', splash)}
</div>
</section>`;
}

export function about(ctx) {
  const { t } = ctx;
  return html`<section class="case-section rp-about">
<div class="rp-about__grid">
<div>${kicker(ctx, ABOUT.kicker, true)}<h2 class="case-title t-display" data-reveal>${t(ABOUT.title)}</h2></div>
<div class="rp-about__text">${ABOUT.leads.map((lead) => html`<p class="rp-about__lead">${t(lead)}</p>`)}</div>
</div>
</section>`;
}

/** The problem (four points) and the user (a magenta card), side by side. */
export function problem(ctx) {
  const { t } = ctx;
  const point = (item, index) => html`<li class="rp-problem__point">${number(index, item.tone, 'rp-problem__number')}<span class="rp-problem__text">${t(item.text)}</span></li>`;
  return html`<section class="rp-problem">
<div class="rp-problem__grid">
<div class="rp-problem__side">
${kicker(ctx, PROBLEM.kicker)}
<h2 class="case-title t-display" data-reveal>${lines(t(PROBLEM.title))}</h2>
<ol class="rp-problem__points">${PROBLEM.points.map(point)}</ol>
</div>
<div class="rp-user">
<div><p class="rp-user__kicker t-label">${t(USER.kicker)}</p><h2 class="rp-user__title t-display">${t(USER.title)}</h2><p class="rp-user__text">${t(USER.text)}</p></div>
<ul class="rp-user__needs t-label">${USER.needs.map((need) => html`<li class="rp-user__need">${t(need)}</li>`)}</ul>
</div>
</div>
</section>`;
}

/** The product goal: a blue band that wipes in, as the call to action does, with the value for runners and organisers. */
export function goal(ctx) {
  const { t } = ctx;
  const value = (item) => html`<div class="rp-goal__value"><p class="rp-goal__label t-label">${t(item.label)}</p><ul class="rp-goal__items">${item.items.map((text) => html`<li class="rp-goal__item"><span class="rp-goal__arrow" aria-hidden="true">→</span><span>${t(text)}</span></li>`)}</ul></div>`;
  return html`<section class="rp-goal" data-band>
<div class="rp-goal__head">${say(ctx, 'p', 'rp-goal__kicker t-label', GOAL.kicker)}<h2 class="rp-goal__title t-display">${t(GOAL.title)}</h2></div>
<div class="rp-goal__values">${GOAL.values.map(value)}</div>
</section>`;
}
