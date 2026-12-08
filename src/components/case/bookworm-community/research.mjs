// Bookworm Community case page: 02 (the survey and four voices), 03 (the child and the parent), 04 (jobs to be done, a
// yellow band) and "Safety by design" (a dark band). The two bands wipe in from the left when the page opens.

import { html } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { jobs as JOBS, personas as PERSONAS, research as RESEARCH, safety as SAFETY } from '../../../data/cases/bookworm-community/research.mjs';
import { head, inline, text } from './common.mjs';

const number = (index) => String(index + 1).padStart(2, '0');
/** A bar of a given length (bookworm-community-research.css has a class for each length the page uses). */
const fill = (name, width) => html`<span class="${name} bw-fill--${width}"></span>`;

function charts(ctx) {
  const { t } = ctx;
  const bar = (item) => html`<li class="bw-chart__row">${text(ctx, 'p', 'bw-chart__name', item.label)}<span class="bw-chart__track" aria-hidden="true">${fill('bw-chart__bar', item.width)}</span></li>`;
  const chart = (item) => html`<div class="bw-chart"><p class="bw-chart__label t-label">${t(item.label)}</p><ul class="bw-chart__bars">${item.bars.map(bar)}</ul></div>`;
  return html`<div class="bw-charts">${RESEARCH.charts.map(chart)}</div>
<p class="bw-research__note t-label">${t(RESEARCH.note)}</p>`;
}

export function research(ctx) {
  const { t } = ctx;
  const quote = (item) => html`<figure class="bw-quote"><blockquote class="bw-quote__text"><p>${t(item.text)}</p></blockquote><figcaption class="bw-quote__who t-label">${inline(ctx, item.who)} · <span>${t(item.role)}</span></figcaption></figure>`;
  return caseSection({
    tone: 'surface',
    name: 'bw-research',
    body: html`${head(ctx, { kicker: RESEARCH.kicker, title: RESEARCH.title, lead: RESEARCH.lead })}
${charts(ctx)}
<div class="bw-quotes">${RESEARCH.quotes.map(quote)}</div>`,
  });
}

/** The bar under a persona's quote: its label and value, then the bar, which fills when the card comes into view. */
function meter(ctx, { label, count, unit, value, width }) {
  const { t } = ctx;
  const shown = value ? t(value) : html`${count} <span>${t(unit)}</span>`;
  return html`<p class="bw-meter t-label"><span>${t(label)}</span><span>${shown}</span></p>
<span class="bw-meter__track" aria-hidden="true">${fill('bw-meter__fill', width)}</span>`;
}

function persona(ctx, card) {
  const { t } = ctx;
  const list = (item) => html`<div><p class="bw-persona__label t-label">${t(item.label)}</p><ul class="bw-persona__list">${item.items.map((entry) => html`<li>${t(entry)}</li>`)}</ul></div>`;
  return html`<div class="bw-persona bw-persona--${card.tone}" data-js="bw-persona">
<div class="bw-persona__top"><span class="bw-persona__avatar t-display" aria-hidden="true">${ctx.t(card.letter)}</span><div>${text(ctx, 'h3', 'bw-persona__name t-display', card.name)}${text(ctx, 'p', 'bw-persona__about t-label', card.about)}<p class="bw-persona__role t-label">${t(card.role)}</p></div></div>
<p class="bw-persona__quote">${t(card.quote)}</p>
${meter(ctx, card.meter)}
<div class="bw-persona__lists">${card.lists.map(list)}</div>
</div>`;
}

export function personas(ctx) {
  return caseSection({
    name: 'bw-personas',
    body: html`${head(ctx, PERSONAS)}
<div class="bw-personas__grid">${PERSONAS.cards.map((card) => persona(ctx, card))}</div>`,
  });
}

/** Jobs to be done: a yellow band that keeps the light theme's ink in both themes (K5). */
export function jobs(ctx) {
  const { t } = ctx;
  const row = (item) => html`<p class="bw-jobs__label t-display">${t(item.label)}</p><ul class="bw-jobs__cells">${item.cells.map((cell) => html`<li class="bw-job bw-job--${item.name}">${t(cell)}</li>`)}</ul>`;
  const hypothesis = (item, index) => html`<li class="bw-hypothesis"><span class="bw-hypothesis__number bw-hypothesis__number--${item.colour} t-display">${index + 1}</span><p class="bw-hypothesis__text">${t(item.text)}</p></li>`;
  return html`<section class="case-section bw-jobs" data-band>
${head(ctx, JOBS, { rise: false })}
<div class="bw-jobs__grid">${JOBS.rows.map(row)}</div>
<div class="bw-jobs__after"><p class="bw-jobs__small t-label">${t(JOBS.hypothesesLabel)}</p>
<ol class="bw-hypotheses">${JOBS.hypotheses.map(hypothesis)}</ol></div>
</section>`;
}

/** Safety by design: a band in the ink colour (a light band in the dark theme, as on the legacy page). */
export function safety(ctx) {
  const { t } = ctx;
  const pillar = (item, index) => html`<li class="bw-pillar"><span class="bw-pillar__number bw-pillar__number--${item.colour} t-display">${number(index)}</span><h3 class="bw-pillar__title t-display">${t(item.title)}</h3><p class="bw-pillar__text">${t(item.text)}</p></li>`;
  return html`<section class="case-section bw-safety" data-band>
${head(ctx, SAFETY, { rise: false })}
<ol class="bw-pillars">${SAFETY.pillars.map(pillar)}</ol>
</section>`;
}
