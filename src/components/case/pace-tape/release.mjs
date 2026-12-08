// Pace Tape case page, sections 10 to 12: how it was built (the way to the release and ten key decisions), the
// results (four numbers and what I took away) and the two updates after the launch.

import { html } from '../../../../build/lib/html.mjs';
import { caseHead, caseLabel, caseSection, numberedList } from '../parts.mjs';
import { afterLaunch as AFTER, build as BUILD, results as RESULTS } from '../../../data/cases/pace-tape/build.mjs';
import { APP_STORE } from '../../../data/cases/pace-tape/intro.mjs';

const number = (index) => String(index + 1).padStart(2, '0');

/** The way to the release; from 1100 px down it scrolls sideways, so the list takes the keyboard's focus. */
function timeline(ctx) {
  const { t } = ctx;
  const link = (item) => (item.link ? html`<a class="pt-step__link t-label" href="#${item.link.hash}">${t(item.link.text)}</a>` : null);
  const step = (item) => html`<li class="pt-step"><p class="pt-step__label t-label">${t(item.label)}</p><h3 class="pt-step__title">${t(item.title)}</h3><p class="pt-step__text">${t(item.text)}</p>${link(item)}</li>`;
  const { released } = BUILD;
  return html`<ol class="pt-timeline" tabindex="0" aria-label="${t(BUILD.kicker)}">${BUILD.steps.map(step)}<li class="pt-step pt-step--released"><p class="pt-step__date t-label">${t(released.date)}</p><p class="pt-step__released t-display">${t(released.text)}</p></li></ol>`;
}

export function build(ctx) {
  const { t } = ctx;
  const decision = (item, index) => html`<li class="pt-key"><span class="pt-key__number t-label">${number(index)}</span><div><p class="pt-key__text">${t(item.text)}</p>${item.why ? html`<p class="pt-key__why">${t(item.why)}</p>` : null}</div><span class="pt-key__tag t-label">${t(item.tag)}</span></li>`;
  return caseSection({
    tone: 'surface',
    name: 'pt-build',
    body: html`${caseHead(ctx, BUILD)}
${timeline(ctx)}
<p class="case-note">${t(BUILD.process)}</p>
<h3 class="case-subtitle pt-build__title">${t(BUILD.decisionsTitle)}</h3>
<p class="case-note pt-build__note">${t(BUILD.decisionsNote)}</p>
<ol class="pt-keys">${BUILD.decisions.map(decision)}</ol>`,
  });
}

export function results(ctx) {
  const { t } = ctx;
  const stat = (item) => html`<li class="pt-stat pt-tone--${item.tone}"><p class="pt-stat__value t-display">${item.value}<span class="pt-stat__unit"> ${t(item.unit)}</span></p><p class="pt-stat__text">${t(item.text)}</p><p class="pt-stat__note t-label">${t(item.note)}</p></li>`;
  return html`<section class="pt-results">
<div class="pt-results__head">${caseHead(ctx, RESULTS)}<p class="case-note pt-results__facts">${t(RESULTS.facts)}</p><p class="pt-results__ask">${t(RESULTS.ask)}</p><a class="case-button pt-results__store" href="${APP_STORE}" target="_blank" rel="noopener">${t(RESULTS.store)}</a></div>
<ul class="pt-stats">${RESULTS.stats.map(stat)}</ul>
<div class="pt-results__away">${caseLabel(ctx, RESULTS.takeawaysTitle, 'pt-results__label')}${numberedList(ctx, RESULTS.takeaways)}</div>
</section>`;
}

export function afterLaunch(ctx) {
  const { t } = ctx;
  const [newest, earlier] = AFTER.releases;
  const release = (item) => html`${caseLabel(ctx, item.label)}${numberedList(ctx, item.items, { keep: true })}`;
  return caseSection({
    tone: 'surface',
    name: 'pt-after',
    body: html`${caseHead(ctx, { kicker: AFTER.kicker, title: newest.title, lead: newest.lead })}
${release(newest)}
<div class="pt-after__rule" aria-hidden="true"></div>
<h2 class="case-title t-display" data-reveal>${t(earlier.title)}</h2>
<p class="case-lead">${t(earlier.lead)}</p>
${release(earlier)}
${caseLabel(ctx, AFTER.backlogTitle, 'pt-after__backlog')}${numberedList(ctx, AFTER.backlog, { plain: true })}`,
  });
}
