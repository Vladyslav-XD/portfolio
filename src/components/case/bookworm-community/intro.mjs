// Bookworm Community case page: the hero (the homepage in a browser window that leans towards the mouse), 00 (the
// product overview) and 01 (the problem beside the goals).

import { html, lines } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { hero as HERO, overview as OVERVIEW, problem as PROBLEM } from '../../../data/cases/bookworm-community/intro.mjs';
import { dots, head, picture, text } from './common.mjs';

const number = (index) => String(index + 1).padStart(2, '0');

function facts(ctx) {
  const { t } = ctx;
  return html`<dl class="bw-hero__facts t-label">${HERO.facts.map((fact) => html`<div><dt class="bw-hero__fact-label">${t(fact.label)}</dt><dd class="bw-hero__fact-text">${t(fact.text)}</dd></div>`)}</dl>`;
}

/** The homepage in a browser window on the blue panel. With a mouse it leans towards the pointer (case/bookworm-tilt.js). */
function browser(ctx) {
  return html`<div class="bw-hero__panel" data-js="bw-tilt-zone">
<div class="bw-hero__window" data-js="bw-tilt">
<p class="bw-hero__bar">${dots('bw-dots bw-dots--mac')}<span class="bw-hero__url t-label">${HERO.url}</span></p>
${picture(ctx, { file: HERO.image.file, alt: HERO.image.alt, name: 'bw-hero__image', eager: true })}
</div>
</div>`;
}

export function hero(ctx) {
  const { t } = ctx;
  return html`<section class="case-hero bw-hero">
<div class="bw-hero__main">
<p class="bw-hero__meta t-label"><span class="bw-hero__mark" aria-hidden="true"></span><span>${t(HERO.meta)}</span></p>
<div><h1 class="bw-hero__title t-display">${lines(t(HERO.title))}</h1><p class="bw-hero__lead">${t(HERO.lead)}</p></div>
${facts(ctx)}
</div>
${browser(ctx)}
</section>`;
}

export function overview(ctx) {
  const { t } = ctx;
  return caseSection({
    name: 'bw-overview',
    body: html`<div class="bw-overview__grid">
<div>${head(ctx, OVERVIEW)}</div>
<div class="bw-overview__text"><p class="bw-overview__lead">${t(OVERVIEW.text)}</p><p class="bw-overview__lead bw-overview__lead--muted">${t(OVERVIEW.more)}</p>
<ul class="bw-tools t-label">${OVERVIEW.tools.map((tool) => html`<li class="bw-tools__item">${tool}</li>`)}</ul></div>
</div>`,
  });
}

export function problem(ctx) {
  const { t } = ctx;
  const goal = (item, index) => html`<li class="bw-goal"><span class="bw-goal__number t-display">${number(index)}</span><span class="bw-goal__text">${t(item)}</span></li>`;
  return caseSection({
    name: 'bw-problem',
    body: html`<div class="bw-problem__grid"><div class="bw-problem__panel">${head(ctx, { kicker: PROBLEM.kicker, title: PROBLEM.title })}
<p class="bw-problem__text">${t(PROBLEM.text)}</p></div>
<div class="bw-problem__goals">${text(ctx, 'p', 'bw-problem__label t-label', PROBLEM.goalsLabel)}
<ol class="bw-goals">${PROBLEM.goals.map(goal)}</ol></div></div>`,
  });
}
