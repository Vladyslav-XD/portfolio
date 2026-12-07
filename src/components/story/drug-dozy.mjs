// The slides of the Drug Dozy story that no other story has: the cover with the pill organiser, "What I did" with
// one line a point, "What it is" (Nina and what she needs), the interaction laws, and the three verdicts of the AI
// layer. The organiser is a drawing, hidden from screen readers. Styles: stories/drug-dozy.css.

import { html } from '../../../build/lib/html.mjs';

const label = (t, text) => html`<div class="story-slide__label t-label">${t(text)}</div>`;

/** The pill organiser: four lids, one for each time of day. */
function organiser(t, lids, place) {
  const cells = lids.map((lid) => html`<div class="dd-organiser__lid dd-organiser__lid--${lid.lid}">${t(lid.time)}</div>`);
  return html`<div class="dd-organiser dd-organiser--${place}" aria-hidden="true"><div class="dd-organiser__box">${cells}</div></div>`;
}

function cover({ ctx: { t }, slide }) {
  return html`${label(t, slide.label)}${organiser(t, slide.organiser, 'cover')}<h1 class="dd-cover__title t-display">${t(slide.title)}</h1><p class="dd-cover__lead">${t(slide.lead)}</p><div class="dd-cover__foot"><div class="dd-cover__meta story-slide__label t-label">${t(slide.meta)}</div></div>`;
}

function did({ ctx: { t }, slide }) {
  const facts = slide.facts.map((fact) => html`<div class="dd-did__fact"><dt class="dd-did__key story-slide__label t-label">${t(fact.label)}</dt><dd class="dd-did__value">${t(fact.value)}</dd></div>`);
  const points = slide.points.map((point) => html`<li class="dd-did__point"><span class="dd-mark dd-mark--${point.mark}" aria-hidden="true"></span><span>${t(point.text)}</span></li>`);
  return html`<div class="dd-did">${label(t, slide.label)}<h2 class="dd-did__heading t-display">${t(slide.heading)}</h2><dl class="dd-did__facts">${facts}</dl><ul class="dd-did__points">${points}</ul></div>`;
}

function what({ ctx: { t }, slide }) {
  const rows = slide.rows.map((row) => html`<li class="dd-what__row"><span class="dd-what__mark dd-mark--${row.mark}" aria-hidden="true"></span><div><div class="dd-what__title">${t(row.title)}</div><div class="dd-what__text">${t(row.text)}</div></div></li>`);
  return html`${label(t, slide.label)}<h2 class="dd-what__heading t-display">${t(slide.heading)}</h2><ul class="dd-what__rows">${rows}</ul>${organiser(t, slide.organiser, 'centre')}`;
}

function laws({ ctx: { t }, slide }) {
  const items = slide.laws.map((law) => html`<li class="dd-laws__law"><span class="dd-laws__number t-label">${t(law.number)}</span><div class="dd-laws__text"><b>${t(law.title)}</b> <span>${t(law.text)}</span></div></li>`);
  return html`<div class="dd-laws">${label(t, slide.label)}<h2 class="dd-laws__heading t-display">${t(slide.heading)}</h2><ol class="dd-laws__list">${items}</ol></div>`;
}

function verdicts({ ctx: { t }, slide }) {
  const items = slide.verdicts.map((verdict) => html`<div class="dd-verdicts__verdict dd-verdicts__verdict--${verdict.tone}"><dt class="dd-verdicts__word t-display">${t(verdict.word)}</dt><dd class="dd-verdicts__text">${t(verdict.text)}</dd></div>`);
  return html`<div class="dd-verdicts__head">${label(t, slide.label)}<h2 class="dd-verdicts__heading t-display">${t(slide.heading)}</h2></div><dl class="dd-verdicts__list">${items}</dl><p class="dd-verdicts__rule t-display">${t(slide.rule)}</p>`;
}

export const drugDozySlides = { 'drug-dozy-cover': cover, 'drug-dozy-did': did, 'drug-dozy-what': what, 'drug-dozy-laws': laws, 'drug-dozy-verdicts': verdicts };
