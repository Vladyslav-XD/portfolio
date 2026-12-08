// Mocktail Finder case page: section 03 (the timeline from the course project to the App Store), the band of four
// numbers and section 04 (my role, in four cards).

import { html } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { course as COURSE, numbers as NUMBERS, role as ROLE } from '../../../data/cases/mocktail-finder/path.mjs';
import { head } from './common.mjs';

/** Seven stages on a line, side by side; from 1100 px down the line runs down the left. */
export function course(ctx) {
  const { t } = ctx;
  const stage = (item) => html`<li class="mf-stage"><span class="mf-stage__dot mf-dot--${item.dot}" aria-hidden="true"></span><p class="mf-stage__date t-label${item.done ? ' mf-stage__date--done' : ''}">${t(item.date)}</p><h3 class="mf-stage__title t-display">${t(item.title)}</h3><p class="mf-stage__text">${t(item.text)}</p>${item.steps ? html`<p class="mf-stage__steps t-label">${t(item.steps)}</p>` : null}</li>`;
  return caseSection({
    name: 'mf-course',
    body: html`${head(ctx, COURSE)}
<ol class="mf-timeline">${COURSE.stages.map(stage)}</ol>`,
  });
}

export function numbers(ctx) {
  const number = (item) => html`<li class="mf-number mf-number--${item.tone}"><p class="mf-number__value t-display">${item.value}</p><p class="mf-number__text t-label">${ctx.t(item.text)}</p></li>`;
  return html`<section class="mf-numbers"><ul class="mf-numbers__grid">${NUMBERS.map(number)}</ul></section>`;
}

export function role(ctx) {
  const { t } = ctx;
  const card = (item) => html`<li class="mf-role"><h3 class="mf-role__title mf-role__title--${item.tone} t-display">${t(item.title)}</h3><ul class="mf-role__items">${item.items.map((text) => html`<li>${t(text)}</li>`)}</ul></li>`;
  return caseSection({
    tone: 'surface',
    name: 'mf-role-section',
    body: html`${head(ctx, ROLE)}
<ul class="mf-grid mf-grid--four">${ROLE.cards.map(card)}</ul>`,
  });
}
