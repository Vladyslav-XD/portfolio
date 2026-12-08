// CHARON case page: section 02, the eight stages, and section 03, the user flow with its five decisions, the flow
// map and the wireframes beside the final screens.

import { html } from '../../../../build/lib/html.mjs';
import { caseHead, caseSection } from '../parts.mjs';
import { flow as FLOW, journey as JOURNEY, process as PROCESS, wireframes as WIRES } from '../../../data/cases/charon/process.mjs';
import { chips, label, numbered, picture } from './common.mjs';

const two = (index) => String(index + 1).padStart(2, '0');

export function process(ctx) {
  const { t } = ctx;
  const stage = (item, index) => html`<li class="ch-stage ch-stage--${item.tone}" data-reveal>
<div class="ch-stage__head"><span class="ch-stage__n t-display">${two(index)}</span>${label(ctx, item.phase, 'ch-stage__phase')}</div>
<p class="ch-stage__title t-display">${t(item.title)}</p>
<p class="ch-stage__text">${t(item.text)}</p>
${chips(ctx, item.chips)}
</li>`;
  return caseSection({
    tone: 'surface',
    name: 'ch-process',
    body: html`${caseHead(ctx, PROCESS)}
<ol class="ch-stages" data-reveal>${PROCESS.stages.map(stage)}</ol>`,
  });
}

function steps(ctx) {
  const step = (item, index) => html`<li class="ch-step" data-reveal>
<div class="ch-step__text">${numbered(ctx, index + 1, item.title, 'ch-step__head')}${label(ctx, JOURNEY.decision, 'ch-step__label')}<p class="ch-step__line">${ctx.t(item.text)}</p></div>
<div class="ch-step__shot">${picture(ctx, { file: item.image, alt: item.alt, name: 'ch-step__image' })}</div>
</li>`;
  return html`<ol class="ch-steps">${JOURNEY.steps.map(step)}</ol>`;
}

function flowMap(ctx) {
  const { t } = ctx;
  const arrow = html`<li class="ch-flow__arrow t-display" aria-hidden="true">→</li>`;
  const path = FLOW.path.map((item, index) => html`${index ? arrow : null}<li class="ch-flow__step t-label${item.lit ? ' ch-flow__step--lit' : ''}">${t(item.text)}</li>`);
  return html`<div class="ch-subhead" data-reveal>${label(ctx, FLOW.label, 'ch-subhead__label')}</div>
<div class="ch-flow" data-reveal>
<ol class="ch-flow__path">${path}</ol>
<ul class="ch-flow__states">${FLOW.states.map((state) => html`<li class="ch-flow__state t-label">${t(state)}</li>`)}</ul>
</div>`;
}

/** The low-fi hero: the claim, lines of copy and two buttons on the left, the coin on the right. */
const heroWire = html`<div class="ch-wire ch-wire--hero" aria-hidden="true">
<div class="ch-wire__copy"><div class="ch-wire__box ch-wire__box--kicker"></div><div class="ch-wire__box ch-wire__box--claim"></div><div class="ch-wire__box ch-wire__box--claim2"></div><div class="ch-wire__dash ch-wire__dash--1"></div><div class="ch-wire__dash ch-wire__dash--2"></div><div class="ch-wire__actions"><div class="ch-wire__button"></div><div class="ch-wire__button ch-wire__button--ghost"></div></div></div>
<div class="ch-wire__coin"><div class="ch-wire__orbit"><div class="ch-wire__fare t-label">FARE</div></div></div>
</div>`;

/** The low-fi services: a row of filters over six uniform cards. */
const card = html`<div class="ch-wire__card"><div class="ch-wire__name"></div><div class="ch-wire__line"></div><div class="ch-wire__foot"><div class="ch-wire__price"></div><div class="ch-wire__add"></div></div></div>`;
const servicesWire = html`<div class="ch-wire ch-wire--services" aria-hidden="true">
<div class="ch-wire__filters"><div class="ch-wire__filter ch-wire__filter--on"></div><div class="ch-wire__filter"></div><div class="ch-wire__filter"></div><div class="ch-wire__filter"></div></div>
<div class="ch-wire__cards">${[1, 2, 3, 4, 5, 6].map(() => card)}</div>
</div>`;

function wireframes(ctx) {
  const { t } = ctx;
  const low = (item, drawing) => html`<li class="ch-pair__low" data-reveal>${label(ctx, item.low, 'ch-pair__label')}${drawing}<p class="ch-pair__text">${t(item.text)}</p></li>`;
  const final = (item) => html`<li class="ch-pair__final" data-reveal>${label(ctx, item.final, 'ch-pair__label')}${picture(ctx, { file: item.image, alt: item.alt, name: 'ch-pair__image' })}</li>`;
  return html`<div class="ch-subhead" data-reveal>${label(ctx, WIRES.label, 'ch-subhead__label')}<p class="ch-subhead__note">${t(WIRES.note)}</p></div>
<ul class="ch-pairs">${low(WIRES.hero, heroWire)}${final(WIRES.hero)}${low(WIRES.services, servicesWire)}${final(WIRES.services)}</ul>`;
}

export function journey(ctx) {
  return caseSection({
    tone: 'paper',
    name: 'ch-journey',
    body: html`${caseHead(ctx, JOURNEY)}
${steps(ctx)}
${flowMap(ctx)}
${wireframes(ctx)}`,
  });
}
