// E-commerce UX Audit case page, sections 17 and 18: the plan in three iterations, the deliverable and what was learned.

import { html } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { learnings as LEARNINGS, plan as PLAN } from '../../../data/cases/coffee-audit/plan.mjs';
import { head, k } from './common.mjs';

export function plan(ctx) {
  const { t } = ctx;
  const work = (item) => html`<div><dt>${t(item.name)}</dt><dd>${t(item.text)}</dd></div>`;
  const iteration = (item) => html`<li class="ca-cell"><p class="ca-iter__top"><span class="ca-red">${t(item.label)}</span><span>${t(item.time)}</span></p><h3 class="ca-iter__title t-display">${t(item.title)}</h3><p class="ca-iter__goal">${t(item.goal)}</p><dl class="ca-iter__work">${item.items.map(work)}</dl></li>`;
  return caseSection({
    id: 'ca-s17',
    name: 'ca-plan',
    body: html`${head(ctx, PLAN)}<ol class="ca-grid ca-iters">${PLAN.iterations.map(iteration)}</ol>
<div class="ca-box ca-box--why">${k(ctx, PLAN.why.label)}<p>${t(PLAN.why.text)}</p></div>`,
  });
}

export function learnings(ctx) {
  return caseSection({
    id: 'ca-s18',
    name: 'ca-learnings',
    body: html`${head(ctx, LEARNINGS)}<div class="ca-grid ca-learned">${LEARNINGS.items.map((item) => html`<div class="ca-cell">${k(ctx, item.label)}<p>${ctx.t(item.text)}</p></div>`)}</div>`,
  });
}
