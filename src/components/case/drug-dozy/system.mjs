// Drug Dozy case page: 05 AI role & architecture (three verdicts, the edge-first architecture beside the event it
// reads, six privacy risks), 07 Testing & evaluation (the results table, the jitter finding, insights and changes) and
// what I learned. Texts: src/data/cases/drug-dozy/system.mjs.

import { html } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { english, head, langOf, piece, say } from './common.mjs';
import { ai, learned, testing } from '../../../data/cases/drug-dozy/system.mjs';

/** A box of the architecture: its level in capitals and what runs there. */
const level = (ctx, item, name) => html`<div class="dd-level ${name}"><p class="dd-level__name t-display"${langOf(ctx, item.name)}>${say(ctx, item.name)}</p><p class="dd-level__text">${ctx.t(item.text)}</p></div>`;
const arrow = (sign) => html`<p class="dd-arch__arrow t-label" aria-hidden="true">${sign}</p>`;

function architecture(ctx) {
  const { architecture: arch, contract } = ai;
  return html`<div class="dd-arch">
<div>
<p class="dd-arch__label t-label">${ctx.t(arch.label)}</p>
<p class="dd-arch__note">${ctx.t(arch.note)}</p>
<div class="dd-arch__stack">${level(ctx, arch.edge, '')}${arrow(arch.both)}${level(ctx, arch.level, 'dd-level--ai')}${arrow(arch.down)}<div class="dd-arch__outputs">${arch.outputs.map((item) => level(ctx, item, 'dd-level--small'))}</div></div>
</div>
<div>
<p class="dd-arch__label dd-arch__label--contract t-label">${ctx.t(contract.label)}</p>
<div class="dd-code"${english(ctx)}><p class="dd-code__name t-label">${contract.name}</p><pre class="dd-code__json t-label" tabindex="0" role="region" aria-label="${contract.name}">${contract.json}</pre></div>
</div>
</div>`;
}

export function aiRole(ctx) {
  const verdict = (item) => html`<li class="dd-verdict dd-edge--${item.tone}"><p class="dd-verdict__name dd-say--${item.tone} t-label"${langOf(ctx, item.name)}><span>${item.name}</span></p><p class="dd-verdict__text">${ctx.t(item.text)}</p></li>`;
  const risk = (item) => html`<li class="dd-risk"><p class="dd-risk__name t-label">${piece(ctx, 'span', 'dd-risk__code', item.code)} <span>${ctx.t(item.name)}</span></p><p class="dd-risk__text">${ctx.t(item.text)}</p></li>`;
  return caseSection({
    tone: 'surface',
    name: 'dd-ai',
    body: html`${head(ctx, ai)}
<ul class="dd-verdicts">${ai.verdicts.map(verdict)}</ul>
${architecture(ctx)}
<h3 class="dd-subtitle dd-subtitle--privacy t-display">${ctx.t(ai.privacy.title)}</h3>
<p class="dd-privacy__lead">${ctx.t(ai.privacy.lead)}</p>
<ul class="dd-risks">${ai.privacy.risks.map(risk)}</ul>`,
  });
}

function results(ctx) {
  const { columns, rows } = testing;
  const row = (item) => html`<tr><td class="dd-results__name">${item.name}</td><td class="dd-say--${item.tone}"><span>${item.success}</span></td><td class="t-label">${item.time}</td><td>${item.wrong}</td><td>${item.repeats}</td><td>${ctx.t(item.understood)}</td><td class="t-label">${item.confidence}</td></tr>`;
  return html`<div class="dd-scroll" tabindex="0" role="region" aria-label="${say(ctx, testing.title)}"><table class="dd-table dd-table--results"><thead><tr>${columns.map((column) => html`<th scope="col">${ctx.t(column)}</th>`)}</tr></thead>
<tbody>${rows.map(row)}</tbody></table></div>`;
}

export function evaluation(ctx) {
  const { jitter, insights, changes } = testing;
  const insight = (text, index) => html`<li class="dd-note"><span class="dd-note__number t-label">${String(index + 1).padStart(2, '0')}</span><span>${ctx.t(text)}</span></li>`;
  const change = (item) => html`<li class="dd-note dd-note--change"><span class="dd-note__tag dd-note__tag--${item.tone} t-label">${item.tag}</span><span>${ctx.t(item.text)}</span></li>`;
  return caseSection({
    tone: 'surface',
    name: 'dd-testing',
    body: html`${head(ctx, testing)}
${results(ctx)}
<div class="dd-jitter">${piece(ctx, 'p', 'dd-jitter__label t-label', jitter.label)}<p class="dd-jitter__text">${ctx.t(jitter.text)}</p></div>
<div class="dd-notes">
<div><h3 class="dd-subtitle dd-subtitle--flush t-display">${ctx.t(insights.title)}</h3><ul class="dd-notes__list">${insights.items.map(insight)}</ul></div>
<div><h3 class="dd-subtitle dd-subtitle--flush t-display">${ctx.t(changes.title)}</h3><ul class="dd-notes__list">${changes.items.map(change)}</ul></div>
</div>`,
  });
}

export function lessons(ctx) {
  return caseSection({
    tone: 'paper',
    name: 'dd-learned',
    body: html`${head(ctx, learned)}
<ul class="dd-learned__list">${learned.points.map((point) => html`<li class="dd-learned__item">${ctx.t(point)}</li>`)}</ul>`,
  });
}
