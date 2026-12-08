// Mocktail Finder case page: the hero (the app and its drawn launch screen), section 01 (the context) and the blue
// band of section 02 (the product goal).

import { html, lines } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { APP_STORE, context as CONTEXT, goal as GOAL, hero as HERO } from '../../../data/cases/mocktail-finder/intro.mjs';
import { head, label, picture } from './common.mjs';

function links(ctx) {
  const { t } = ctx;
  return html`<div class="mf-hero__links"><a class="case-button" href="${APP_STORE}" target="_blank" rel="noopener"><span>${t(HERO.store)}</span></a><a class="case-pill" href="${HERO.github.href}" target="_blank" rel="noopener">${t(HERO.github.text)}</a><a class="case-pill" href="${ctx.href('mocktail-finder-privacy')}">${t(HERO.privacy)}</a><a class="case-pill" href="${ctx.href('mocktail-finder-support')}">${t(HERO.support)}</a></div>`;
}

function facts(ctx) {
  const { t } = ctx;
  return html`<dl class="mf-hero__facts t-label">${HERO.facts.map((fact) => html`<div><dt class="mf-hero__fact-label">${t(fact.label)}</dt><dd class="mf-hero__fact-text">${t(fact.text)}</dd></div>`)}</dl>`;
}

/**
 * The app's launch screen, drawn as the legacy page drew it: the glass pops in, five bubbles rise from it, the name
 * comes up and the loading bar fills. It plays once, in under 5 s, and rests with all of it shown (the legacy page
 * played it again and again); with reduced motion it stands in that state from the start.
 */
function launch(ctx) {
  const bubbles = [1, 2, 3, 4, 5].map((n) => html`<span class="mf-launch__bubble mf-launch__bubble--${n}"></span>`);
  return html`<div class="mf-hero__panel"><div class="mf-launch" role="img" aria-label="${ctx.t(HERO.launch.name)}">
<span class="mf-launch__glyph">${picture(ctx, { file: HERO.launch.glyph, alt: '', name: 'mf-launch__image', eager: true })}</span>${bubbles}
<span class="mf-launch__word t-display">${HERO.launch.word}</span>
<span class="mf-launch__bar"><span class="mf-launch__fill"></span></span>
</div></div>`;
}

export function hero(ctx) {
  const { t } = ctx;
  return html`<section class="case-hero mf-hero">
<div class="mf-hero__main">
<div class="mf-hero__top"><p class="mf-hero__meta t-label">${t(HERO.meta)}</p><p class="mf-status t-label"><span class="mf-status__dot" aria-hidden="true"></span><span>${t(HERO.status)}</span></p></div>
<div><h1 class="mf-hero__title t-display">${lines(t(HERO.title))}</h1><p class="mf-hero__lead">${t(HERO.lead)}</p>
${links(ctx)}</div>
${facts(ctx)}
</div>
${launch(ctx)}
</section>`;
}

export function context(ctx) {
  const { t } = ctx;
  const signal = (item) => html`<li class="mf-cell mf-signal">${label(ctx, item.label, 'mf-cell__label')}<h3 class="mf-signal__title t-display">${t(item.title)}</h3><p class="mf-cell__text">${t(item.text)}</p></li>`;
  return caseSection({
    name: 'mf-context',
    body: html`${head(ctx, CONTEXT)}
<ul class="mf-grid mf-grid--three">${CONTEXT.signals.map(signal)}</ul>`,
  });
}

/** The product goal: a blue band that wipes in, as the call to action does. */
export function goal(ctx) {
  const { t } = ctx;
  return html`<section class="mf-goal" data-band>
<p class="mf-goal__kicker t-label">${t(GOAL.kicker)}</p>
<h2 class="mf-goal__title t-display">${t(GOAL.title)}</h2>
<p class="mf-goal__lead">${t(GOAL.lead)}</p>
</section>`;
}
