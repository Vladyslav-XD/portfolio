// Bookworm Community case page: 05 (the Impact–Effort matrix), 06 (the customer journey map, a table that scrolls
// sideways; a stage under the mouse or a tap is outlined down the map), 07 (three user flows; the one under the mouse
// comes forward) and 08 (the design timeline).

import { html } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { flows as FLOWS, journey as JOURNEY, priorities as PRIORITIES, timeline as TIMELINE } from '../../../data/cases/bookworm-community/map.mjs';
import { head } from './common.mjs';

export function priorities(ctx) {
  const { t } = ctx;
  const quadrant = (item) => html`<div class="bw-quadrant bw-quadrant--${item.tone}"><p class="bw-quadrant__label t-label">${t(item.label)}</p><ul class="bw-quadrant__list">${item.items.map((entry) => html`<li>${t(entry)}</li>`)}</ul></div>`;
  return caseSection({
    name: 'bw-priorities',
    body: html`${head(ctx, PRIORITIES)}
<div class="bw-quadrants">${PRIORITIES.quadrants.map(quadrant)}</div>`,
  });
}

/** The map: a table, stages as columns and layers as rows. data-stage on each cell names its column (0: the labels). */
function map(ctx) {
  const { t } = ctx;
  const cell = (layer) => (value, index) => html`<td class="bw-map__cell${layer.kind ? ` bw-map__cell--${layer.kind}` : ''}" data-stage="${index + 1}">${t(value)}</td>`;
  const row = (layer) => html`<tr><th class="bw-map__layer t-label${layer.kind === 'solution' ? ' bw-map__layer--solution' : ''}" scope="row" data-stage="0">${t(layer.label)}</th>${layer.cells.map(cell(layer))}</tr>`;
  return html`<table class="bw-map" data-js="bw-map">
<thead><tr><td class="bw-map__corner" data-stage="0"></td>${JOURNEY.stages.map((stage, index) => html`<th class="bw-map__stage t-display" scope="col" data-stage="${index + 1}">${t(stage)}</th>`)}</tr></thead>
<tbody>${JOURNEY.layers.map(row)}</tbody>
</table>`;
}

export function journey(ctx) {
  const { t } = ctx;
  return html`<section class="case-section case-section--surface bw-journey">
<div class="bw-journey__head">${head(ctx, JOURNEY, { id: 'bw-journey-title' })}
<p class="bw-journey__hint t-label" aria-hidden="true" data-js="bw-map-hint">${t(JOURNEY.hint)}</p></div>
<div class="bw-journey__scroll" tabindex="0" role="region" aria-labelledby="bw-journey-title">
${map(ctx)}
</div>
</section>`;
}

/** A box of a flow. Every box but the first follows an arrow. */
function box(ctx, item) {
  const { t } = ctx;
  if (item.kind === 'decision') return html`<span class="bw-box bw-box--decision"><span class="bw-box__diamond" aria-hidden="true"></span><span>${t(item.text)}</span></span>`;
  if (item.kind === 'star') return html`<span class="bw-box bw-box--star"><span>${t(item.text)}</span><span class="t-display" aria-hidden="true">★</span></span>`;
  return html`<span class="bw-box bw-box--${item.kind}">${t(item.text)}</span>`;
}

/** A step: one box, or a branch of two answers, each with its label (YES, NO, PEND) and its box. */
function step(ctx, item) {
  if (item.kind !== 'branch') return html`<li class="bw-step">${box(ctx, item)}</li>`;
  const answer = (entry) => html`<span class="bw-answer"><span class="bw-answer__label bw-answer__label--${entry.tone}">${ctx.t(entry.label)}</span>${box(ctx, entry)}</span>`;
  return html`<li class="bw-step bw-branch">${item.answers.map(answer)}</li>`;
}

/** A flow: its letter and name, then its steps with an arrow between two (the arrows wrap on their own, as before). */
function lane(ctx, item) {
  const arrow = html`<li class="bw-arrow" aria-hidden="true">→</li>`;
  return html`<li class="bw-lane bw-lane--${item.tone}">
<h3 class="bw-lane__head"><span class="bw-lane__letter bw-lane__letter--${item.tone} t-display">${item.letter}</span><span class="bw-lane__title t-display">${ctx.t(item.title)}</span></h3>
<ol class="bw-lane__steps t-label">${item.nodes.map((node, index) => html`${index ? arrow : null}${step(ctx, node)}`)}</ol>
</li>`;
}

export function flows(ctx) {
  const { t } = ctx;
  return caseSection({
    name: 'bw-flows',
    body: html`${head(ctx, FLOWS)}
<ul class="bw-legend t-label" aria-hidden="true">${FLOWS.legend.map((item) => html`<li class="bw-legend__item"><span class="bw-legend__mark bw-legend__mark--${item.kind}"></span><span>${t(item.text)}</span></li>`)}</ul>
<ol class="bw-lanes">${FLOWS.lanes.map((item) => lane(ctx, item))}</ol>`,
  });
}

export function timeline(ctx) {
  const { t } = ctx;
  const phase = (item) => html`<li class="bw-phase"><span class="bw-phase__name bw-phase__name--${item.tone} t-display">${t(item.name)}</span><span class="bw-phase__work">${t(item.work)}</span><span class="bw-phase__when t-label">${t(item.when)}</span></li>`;
  return caseSection({
    name: 'bw-timeline',
    body: html`${head(ctx, TIMELINE)}
<ol class="bw-phases">${TIMELINE.phases.map(phase)}</ol>`,
  });
}
