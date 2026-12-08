// Pace Tape case page, sections 01–05: the problem, the research, insights turned into rules, the users and the scope.

import { html } from '../../../../build/lib/html.mjs';
import { caseHead, caseSection } from '../parts.mjs';
import { context as CONTEXT, insights as INSIGHTS, research as RESEARCH, scope as SCOPE, users as USERS } from '../../../data/cases/pace-tape/research.mjs';
import { label } from './common.mjs';

const items = (ctx, list, name) => html`<ul class="${name}">${list.map((item) => html`<li>${ctx.t(item)}</li>`)}</ul>`;

export function context(ctx) {
  const { t } = ctx;
  const problem = (item) => html`<div class="pt-problem"><p class="pt-problem__letter pt-problem__letter--${item.colour} t-display">${item.letter}</p><p class="pt-problem__title">${t(item.title)}</p><p class="pt-problem__text">${t(item.text)}</p></div>`;
  return caseSection({
    name: 'pt-context',
    body: html`${caseHead(ctx, CONTEXT)}
<div class="pt-grid pt-grid--three">${CONTEXT.problems.map(problem)}</div>
<p class="case-note pt-context__note">${t(CONTEXT.note)}</p>`,
  });
}

function table(ctx) {
  const { t } = ctx;
  const app = (row) => html`<tr><td class="pt-table__app"><a class="pt-table__link" href="${row.href}" target="_blank" rel="noopener">${row.name}</a><span class="pt-table__maker">${row.maker}</span></td>${row.cells.map((cell) => html`<td>${t(cell)}</td>`)}</tr>`;
  const ours = RESEARCH.ours;
  return html`<p class="pt-swipe t-label" aria-hidden="true">${t(RESEARCH.swipe)}</p>
<div class="pt-table-wrap" tabindex="0" role="region" aria-label="${t(RESEARCH.competitors)}">
<table class="pt-table"><thead><tr class="t-label">${RESEARCH.columns.map((column) => html`<th scope="col">${t(column)}</th>`)}</tr></thead>
<tbody>${RESEARCH.apps.map(app)}<tr class="pt-table__ours"><td>${ours.name}</td>${ours.cells.map((cell) => html`<td>${t(cell)}</td>`)}</tr></tbody></table>
</div>
<p class="case-note pt-research__source">${t(RESEARCH.source)}</p>
<p class="pt-finding">${t(RESEARCH.finding)}</p>`;
}

function interviews(ctx) {
  const { t } = ctx;
  const { count, would, dislike, design, format, heard } = RESEARCH;
  const said = (entry) => html`<div>${label(ctx, entry.label, 'pt-small')}<p class="pt-said">${t(entry.text)}</p></div>`;
  return html`<div class="pt-grid pt-grid--interviews">
<div class="pt-count"><div><p class="pt-count__number t-display">${count.number}</p><p class="pt-count__word">${t(count.word)}</p></div><p class="pt-count__note t-label">${t(count.note)}</p></div>
<div class="pt-heard">${said(would)}<div>${label(ctx, dislike.label, 'pt-small')}<ul class="pt-chips">${dislike.chips.map((chip) => html`<li class="pt-chip">${t(chip)}</li>`)}</ul></div>${said(design)}</div>
</div>
<div class="pt-pair">
<div class="pt-box">${label(ctx, format.label, 'pt-small')}<p class="pt-box__title t-display">${t(format.text)}</p></div>
<div class="pt-box">${label(ctx, heard.label, 'pt-small')}${items(ctx, heard.items, 'pt-box__list')}</div>
</div>`;
}

export function research(ctx) {
  const { t } = ctx;
  const quadrant = (item) => html`<div class="pt-quadrant pt-tone--${item.tone}"><h4 class="pt-quadrant__title t-display">${t(item.title)}</h4>${items(ctx, item.items, 'pt-quadrant__list')}</div>`;
  return caseSection({
    tone: 'surface',
    name: 'pt-research',
    body: html`${caseHead(ctx, RESEARCH)}
<h3 class="case-subtitle pt-research__first">${t(RESEARCH.competitors)}</h3>
${table(ctx)}
<h3 class="case-subtitle">${t(RESEARCH.interviews)}</h3>
${interviews(ctx)}
<h3 class="case-subtitle">${t(RESEARCH.swot)}</h3>
<div class="pt-grid pt-grid--two">${RESEARCH.quadrants.map(quadrant)}</div>`,
  });
}

export function insights(ctx) {
  const { t } = ctx;
  const row = (item) => html`<li class="pt-insight"><p class="pt-insight__from">${t(item.from)}</p><span class="pt-insight__arrow t-display" aria-hidden="true">→</span><p class="pt-insight__to">${t(item.to)}</p></li>`;
  return caseSection({
    name: 'pt-insights',
    body: html`${caseHead(ctx, INSIGHTS)}
<ul class="pt-insights__list">${INSIGHTS.rows.map(row)}</ul>`,
  });
}

export function users(ctx) {
  const { t } = ctx;
  const story = (text, index) => html`<li class="pt-story"><span class="pt-story__number t-label">${String(index + 1).padStart(2, '0')}</span><span>${t(text)}</span></li>`;
  const persona = (item) => html`<div class="pt-persona">${label(ctx, item.label, 'pt-small')}<p class="pt-persona__title t-display">${t(item.title)}</p><p class="pt-persona__text">${t(item.text)}</p>${item.warning ? html`<p class="pt-persona__warning t-label">${t(item.warning)}</p>` : null}</div>`;
  return caseSection({
    tone: 'surface',
    name: 'pt-users',
    body: html`${caseHead(ctx, USERS)}
<ol class="pt-grid pt-grid--two pt-stories">${USERS.stories.map(story)}</ol>
<div class="pt-pair pt-users__personas">${USERS.personas.map(persona)}</div>`,
  });
}

export function scope(ctx) {
  const { t } = ctx;
  const column = (item) => html`<div class="pt-column pt-tone--${item.tone}">${label(ctx, item.label, 'pt-column__label')}${items(ctx, item.items, 'pt-column__list')}</div>`;
  return caseSection({
    name: 'pt-scope',
    body: html`${caseHead(ctx, SCOPE)}
<div class="pt-grid pt-grid--four">${SCOPE.columns.map(column)}</div>`,
  });
}
