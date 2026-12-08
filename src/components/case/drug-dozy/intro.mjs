// Drug Dozy case page: the hero (the title and facts beside the organiser seen from above), 01 Context & problem (two
// people, three scenarios) and 02 The laws behind the buttons (a blue band of eight laws). Texts:
// src/data/cases/drug-dozy/intro.mjs.

import { html } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { english, head, piece, say } from './common.mjs';
import { context, hero as HERO, principles } from '../../../data/cases/drug-dozy/intro.mjs';

/** The organiser from above: four lids, one per time of day, in reading order. */
function organiser(ctx) {
  const { name, view, lids, encoder, buzzer, flow } = HERO.organiser;
  const lid = (item) => html`<div class="dd-board__lid dd-board__lid--${item.lid}"><span class="dd-board__dot" aria-hidden="true"></span><div><p class="dd-board__slot t-label">${item.label}</p><p class="dd-board__time t-display">${item.time}</p></div></div>`;
  return html`<div class="dd-board">
<p class="dd-board__top t-label">${piece(ctx, 'span', 'dd-board__name', name)}${piece(ctx, 'span', 'dd-board__view', view)}</p>
<div class="dd-board__box"${english(ctx)}>${lids.map(lid)}</div>
<p class="dd-board__parts t-label"${english(ctx)}><span>${encoder}</span><span>${buzzer}</span></p>
<p class="dd-board__flow t-label">${ctx.t(flow)}</p>
</div>`;
}

export function hero(ctx) {
  const fact = (item) => html`<div>${piece(ctx, 'dt', 'dd-hero__label', item.label)}<dd class="dd-hero__fact">${ctx.t(item.text)}</dd></div>`;
  return html`<section class="dd-hero">
<div class="dd-hero__text">
${piece(ctx, 'p', 'dd-hero__kicker t-label', HERO.kicker)}
<div><h1 class="dd-hero__title t-display"${english(ctx)}>${HERO.title[0]}<br>${HERO.title[1]}</h1><p class="dd-hero__lead">${ctx.t(HERO.lead)}</p></div>
<dl class="dd-hero__facts t-label">${HERO.facts.map(fact)}</dl>
</div>
<div class="dd-hero__board">
${organiser(ctx)}
</div>
</section>`;
}

/** A person: the letter in a coloured square, the name and role, three points with a mark each. */
function person(ctx, item) {
  const point = (entry) => html`<li class="dd-person__point"><span class="dd-person__mark dd-mark--${entry.mark}" aria-hidden="true"></span><span>${ctx.t(entry.text)}</span></li>`;
  return html`<div class="dd-person">
<div class="dd-person__head"><span class="dd-person__avatar dd-person__avatar--${item.tone} t-display" aria-hidden="true">${item.letter}</span><div><p class="dd-person__name t-display">${item.name}</p><p class="dd-person__role t-label">${ctx.t(item.role)}</p></div></div>
<ul class="dd-person__points">${item.points.map(point)}</ul>
</div>`;
}

function scenarios(ctx) {
  const { happy, cases } = context;
  const label = (text, tone) => html`<p class="dd-case__label dd-say--${tone} t-label"><span>${ctx.t(text)}</span></p>`;
  return html`<div class="dd-cases">
<div class="dd-case">${label(happy.label, 'green')}<ol class="dd-case__steps">${happy.steps.map((step) => html`<li>${ctx.t(step)}</li>`)}</ol></div>
${cases.map((item) => html`<div class="dd-case dd-case--${item.tone}">${label(item.label, item.tone)}<p class="dd-case__text">${ctx.t(item.text)}</p></div>`)}
</div>`;
}

export function problem(ctx) {
  return caseSection({
    tone: 'paper',
    name: 'dd-context',
    body: html`${head(ctx, context)}
<div class="dd-people">${context.personas.map((item) => person(ctx, item))}</div>
${scenarios(ctx)}`,
  });
}

/** A law: its number and name, its rule in small print, then how it shaped Drug Dozy and the proof. */
function law(ctx, item) {
  return html`<li class="dd-law">
<p class="dd-law__head">${piece(ctx, 'span', 'dd-law__number t-label', item.number)} ${piece(ctx, 'span', 'dd-law__name t-display', item.name)}</p>
<p class="dd-law__rule">${ctx.t(item.rule)}</p>
<div class="dd-law__applied"><p class="dd-law__label t-label">${ctx.t(principles.applied)}</p><p class="dd-law__text">${ctx.t(item.text)}</p>${piece(ctx, 'p', 'dd-law__proof t-label', item.proof)}</div>
</li>`;
}

export function laws(ctx) {
  return caseSection({
    tone: 'paper',
    name: 'dd-laws',
    body: html`${piece(ctx, 'p', 'dd-laws__kicker t-label', principles.kicker)}
<h2 class="dd-laws__title t-display">${say(ctx, principles.title)}</h2>
<p class="dd-laws__lead">${ctx.t(principles.lead)}</p>
<ul class="dd-laws__grid">${principles.laws.map((item) => law(ctx, item))}</ul>`,
  });
}
