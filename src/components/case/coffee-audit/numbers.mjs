// E-commerce UX Audit case page, sections 14 to 16: the technical state (Lighthouse in mobile mode), how other
// roasters solve it (a table that becomes cards on a phone) and the summary with the math.

import { html } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { benchmark as BENCHMARK, math as MATH, technical as TECHNICAL } from '../../../data/cases/coffee-audit/numbers.mjs';
import { finding, head, k, rich } from './common.mjs';

/** The Lighthouse table: a row per metric, its norm under it, the catalogue's and the product page's values. */
function lighthouse(ctx) {
  const { t } = ctx;
  const { heads, rows, note } = TECHNICAL.table;
  const value = (text, amber) => html`<p${amber ? html` class="ca-amber"` : null}>${text}</p>`;
  const row = (item) => html`<p>${t(item.metric)}<small>${t(item.norm)}</small></p>${item.values.map((text, i) => value(text, item.amber[i]))}`;
  return html`<div class="ca-lh">${heads.map((text) => k(ctx, text))}${rows.map(row)}<p class="ca-lh__note">${rich(ctx, note)}</p></div>`;
}

export function technical(ctx) {
  const { t } = ctx;
  const { known } = TECHNICAL;
  const list = (item) => html`<div class="ca-cell">${k(ctx, item.label)}<ul class="ca-dots">${item.items.map((text) => html`<li>${rich(ctx, text)}</li>`)}</ul>${item.end ? html`<p>${t(item.end)}</p>` : null}</div>`;
  return caseSection({
    id: 'ca-s14',
    tone: 'surface',
    name: 'ca-tech',
    body: html`${head(ctx, TECHNICAL)}${lighthouse(ctx)}
<div class="ca-grid ca-grid--on ca-tech__lists">${TECHNICAL.lists.map(list)}</div>
<div class="ca-cards ca-tech__cards"><div><p class="ca-sev ca-sev--is">${t(known.tag)}</p><h3>${t(known.title)}</h3><p>${t(known.text)}</p></div>${TECHNICAL.findings.map((item) => finding(ctx, item))}</div>
<div class="ca-ink">${TECHNICAL.box.map((text) => html`<p>${rich(ctx, text)}</p>`)}</div>`,
  });
}

/** Patterns buyers expect: on a phone each row becomes a card and the third cell takes its head as a label. */
export function benchmark(ctx) {
  const { t } = ctx;
  const [solution, why, here] = BENCHMARK.heads;
  const row = (item) => html`<p>${t(item.solution)}</p><p>${t(item.why)}</p><p data-label="${t(here)}">${t(item.here)}</p>`;
  return caseSection({
    id: 'ca-s15',
    name: 'ca-bench',
    body: html`${head(ctx, BENCHMARK)}<div class="ca-bm">${k(ctx, solution)}${k(ctx, why)}<p class="ca-k"><span>${t(here)}</span></p>${BENCHMARK.rows.map(row)}</div>`,
  });
}

export function math(ctx) {
  const { t } = ctx;
  const { cost, scenario } = MATH;
  const { diff } = scenario;
  const bar = (item) => html`<div><p>${t(item.label)}<b>${t(item.value)}</b></p><i data-width="${item.width}"></i></div>`;
  return caseSection({
    id: 'ca-s16',
    tone: 'stone',
    name: 'ca-math',
    body: html`${head(ctx, MATH)}<div class="ca-grid ca-math__grid"><div class="ca-math__cost">${k(ctx, cost.label)}<p class="ca-math__sum"><b>${t(cost.value)}</b>${t(cost.per)}</p><p>${rich(ctx, cost.text)}</p></div>
<div class="ca-cell ca-math__scenario">${k(ctx, scenario.label)}<div class="ca-math__bars">${scenario.bars.map(bar)}</div><div class="ca-math__diff"><div>${k(ctx, diff.label)}<p class="ca-math__sum"><b>${t(diff.value)}</b>${t(diff.per)}</p></div><p>${rich(ctx, scenario.text)}</p></div><p>${rich(ctx, MATH.note)}</p></div></div>`,
  });
}
