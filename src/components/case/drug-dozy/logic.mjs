// Drug Dozy case page: 03 State logic (the main path, twelve states, three safe behaviours, the logic table) and 04
// Physical prototype (sensors and actuators, the bill of materials, six scenario frames). Texts:
// src/data/cases/drug-dozy/logic.mjs.

import { html, attrs } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { english, head, langOf, piece, say, swatch } from './common.mjs';
import { logic, prototype } from '../../../data/cases/drug-dozy/logic.mjs';

/** A table that scrolls sideways on narrow screens: a stop for the keyboard, named by its heading. */
const scroller = (ctx, label, body) => html`<div class="dd-scroll" tabindex="0" role="region" aria-label="${say(ctx, label)}">${body}</div>`;

/** The main path in English, then "branch:" in the page's language, then the three verdicts. */
function flow(ctx) {
  const state = (name, tone = '') => html`<span class="dd-flow__state${tone ? ` dd-flow__state--${tone}` : ''}">${name}</span>`;
  const arrow = html`<span class="dd-flow__arrow" aria-hidden="true">→</span>`;
  return html`<p class="dd-flow t-label"${english(ctx)}>${logic.flow.map((name) => html`${state(name)}${arrow}`)}${state(logic.evaluation, 'ai')}
<span class="dd-flow__arrow"${attrs({ lang: ctx.lang === 'en' ? null : ctx.lang })}>${ctx.t(logic.branch)}</span>
${logic.verdicts.map((item) => state(item.text, item.tone))}</p>`;
}

/** A cell of the logic table: a plain string, or a text with a tone (a rule in grey, the AI in blue, a verdict). */
function cell(ctx, value) {
  if (typeof value === 'string') return html`<td${langOf(ctx, value)}>${value}</td>`;
  const text = html`<span${langOf(ctx, value.text)}>${say(ctx, value.text)}</span>`;
  return html`<td class="dd-say--${value.tone}">${text}</td>`;
}

function table(ctx) {
  const { title, columns, rows } = logic.table;
  return html`<h3 class="dd-subtitle t-display">${ctx.t(title)}</h3>
${scroller(ctx, title, html`<table class="dd-table dd-table--logic"><thead><tr>${columns.map((column) => html`<th scope="col">${ctx.t(column)}</th>`)}</tr></thead>
<tbody class="t-label">${rows.map((row) => html`<tr>${row.map((value) => cell(ctx, value))}</tr>`)}</tbody></table>`)}`;
}

export function stateLogic(ctx) {
  const state = (item) => html`<li class="dd-state"><p class="dd-state__name t-label">${swatch('dd-state__mark', item.tone)}<span${langOf(ctx, item.name)}>${item.name}</span></p><p class="dd-state__text">${ctx.t(item.text)}</p></li>`;
  const mode = (item) => html`<div class="dd-mode dd-edge--${item.tone}"><p class="dd-mode__title t-display">${ctx.t(item.title)}</p><p class="dd-mode__text">${ctx.t(item.text)}</p></div>`;
  return caseSection({
    tone: 'surface',
    name: 'dd-logic',
    body: html`${head(ctx, logic)}
${flow(ctx)}
<ul class="dd-states">${logic.states.map(state)}</ul>
<div class="dd-modes">${logic.modes.map(mode)}</div>
${table(ctx)}`,
  });
}

/** A card of parts: each part's name in its colour beside what it does. */
function parts(ctx, { label, parts: list, enclosure }) {
  const row = (item, tone) => html`<li class="dd-part${tone === 'muted' ? ' dd-part--optional' : ''}"><span class="dd-part__name dd-say--${tone} t-label"${langOf(ctx, item.name)}><span>${say(ctx, item.name)}</span></span><span class="dd-part__text">${ctx.t(item.text)}</span></li>`;
  return html`<div class="dd-parts__card">
<p class="dd-parts__label t-label">${ctx.t(label)}</p>
<ul class="dd-parts__list">${list.map((item) => row(item, item.tone))}${enclosure ? html`<li class="dd-part dd-part--enclosure"><span class="dd-part__name dd-say--muted t-label"><span>${ctx.t(enclosure.name)}</span></span><span class="dd-part__text">${ctx.t(enclosure.text)}</span></li>` : null}</ul>
</div>`;
}

/** A frame of the scenario: its state's ring (breathing, pulsing or blinking for a while when it comes into view). */
function frame(ctx, item) {
  return html`<li class="dd-frame dd-edge--${item.tone}"><span${attrs({ class: `dd-frame__ring dd-ring--${item.tone}`, 'data-motion': item.motion ?? null, 'aria-hidden': 'true' })}></span><p class="dd-frame__name t-label"${english(ctx)}>${item.name}</p><p class="dd-frame__text">${ctx.t(item.text)}</p></li>`;
}

export function physical(ctx) {
  const { materials, frames } = prototype;
  const material = (item) => html`<li class="dd-bom__item">${piece(ctx, 'span', 'dd-bom__name', item.name)}<span class="dd-bom__price t-label">${item.price}</span></li>`;
  return caseSection({
    tone: 'paper',
    name: 'dd-prototype',
    body: html`${head(ctx, prototype)}
<div class="dd-parts">${parts(ctx, prototype.sensors)}${parts(ctx, prototype.actuators)}</div>
<h3 class="dd-subtitle t-display">${ctx.t(materials.title)}</h3>
<ul class="dd-bom">${materials.items.map(material)}</ul>
<h3 class="dd-subtitle t-display">${ctx.t(frames.title)}</h3>
<ul class="dd-frames" data-js="dd-frames">${frames.items.map((item) => frame(ctx, item))}</ul>`,
  });
}
