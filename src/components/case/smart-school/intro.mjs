// IT Smart School case page: the hero (the name beside the dashboard on blue), 01 About the project, 02 Design
// process, 03 User personas and the blue band of 04 Problem definition.

import { html, attrs, lines } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { about as ABOUT, hero as HERO, personas as PERSONAS, problem as PROBLEM, process as PROCESS } from '../../../data/cases/smart-school/intro.mjs';
import { head, label, langOf, picture } from './common.mjs';

export function hero(ctx) {
  const { t } = ctx;
  const fact = (item) => html`<div><dt${attrs({ class: 'ss-hero__key', lang: langOf(ctx, item.label) })}>${t(item.label)}</dt><dd${attrs({ class: 'ss-hero__value', lang: langOf(ctx, item.text) })}>${t(item.text)}</dd></div>`;
  return html`<section class="case-hero ss-hero">
<div class="ss-hero__main">
${label(ctx, HERO.kicker, 'ss-hero__kicker')}
<div><h1 class="ss-hero__title t-display">${lines(HERO.title)}</h1><p class="ss-hero__lead">${t(HERO.lead)}</p></div>
<dl class="ss-hero__facts t-label">${HERO.facts.map(fact)}</dl>
</div>
<div class="ss-hero__panel">${picture(ctx, { ...HERO.picture, name: 'ss-hero__image', eager: true })}</div>
</section>`;
}

export function about(ctx) {
  const { t } = ctx;
  const objective = (item) => html`<li class="ss-objective"><span class="ss-objective__square ss-tone--${item.tone}" aria-hidden="true"></span><div><p class="ss-objective__title t-display">${t(item.title)}</p><p class="ss-objective__text">${t(item.text)}</p></div></li>`;
  return caseSection({
    name: 'ss-about',
    body: html`${head(ctx, ABOUT)}
<div class="ss-grid ss-about__grid">
<div class="ss-cell ss-about__cell">${label(ctx, ABOUT.overview.label, 'ss-label--muted')}<p class="ss-about__text">${t(ABOUT.overview.text)}</p></div>
<div class="ss-cell ss-about__cell">${label(ctx, ABOUT.objectives.label, 'ss-label--muted')}<ul class="ss-objectives">${ABOUT.objectives.items.map(objective)}</ul></div>
</div>`,
  });
}

/** The four steps of the process. K5: the dark yellow number 03 is ink on a yellow mark. */
export function process(ctx) {
  const { t } = ctx;
  const step = (item, index) => html`<li class="ss-cell ss-process__step"><p class="ss-process__number ss-process__number--${item.tone} t-label">${String(index + 1).padStart(2, '0')}</p><h3 class="ss-process__title t-display">${t(item.title)}</h3><p class="ss-process__text">${t(item.text)}</p></li>`;
  return caseSection({
    tone: 'surface',
    name: 'ss-process',
    body: html`${head(ctx, PROCESS)}
<ol class="ss-grid ss-process__steps">${PROCESS.steps.map(step)}</ol>`,
  });
}

/** A persona: the initials on the persona's colour, the name, then the pain point and the goal in its yellow box. */
function persona(ctx, person) {
  const { t } = ctx;
  const [age, role, city] = person.about;
  return html`<li class="ss-cell ss-user">
<div class="ss-user__head"><span class="ss-user__initials ss-tone--${person.tone} t-display" aria-hidden="true">${person.initials}</span><div><h3 class="ss-user__name t-display">${person.name}</h3><p class="ss-user__about t-label">${age} · ${t(role)} · ${city}</p></div></div>
<div class="ss-user__pain">${label(ctx, PERSONAS.painLabel, 'ss-label--red')}<p class="ss-user__text">${t(person.pain)}</p></div>
<div class="ss-user__goal">${label(ctx, PERSONAS.goalLabel, 'ss-label--yellow')}<p class="ss-user__text ss-user__text--goal">${t(person.goal)}</p></div>
</li>`;
}

export function personas(ctx) {
  return caseSection({
    name: 'ss-users',
    body: html`${head(ctx, PERSONAS)}
<ul class="ss-grid ss-users__grid">${PERSONAS.people.map((person) => persona(ctx, person))}</ul>`,
  });
}

/** The four frictions: a blue band that wipes in, as the call to action does. */
export function problem(ctx) {
  const { t } = ctx;
  const friction = (item) => html`<li class="ss-problem__cell"><h3 class="ss-problem__name t-display">${t(item.title)}</h3><p class="ss-problem__text">${t(item.text)}</p></li>`;
  return html`<section class="ss-problem" data-band>
<p${attrs({ class: 'ss-problem__kicker t-label', lang: langOf(ctx, PROBLEM.kicker) })}>${t(PROBLEM.kicker)}</p>
<h2 class="ss-problem__title t-display">${t(PROBLEM.title)}</h2>
<ul class="ss-problem__grid">${PROBLEM.frictions.map(friction)}</ul>
</section>`;
}
