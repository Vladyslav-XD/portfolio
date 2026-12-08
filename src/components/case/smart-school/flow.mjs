// IT Smart School case page: 05 User flow. Three roles behind three tabs; in each role a row of steps, and a step
// shows its detail under the row, one at a time (src/scripts/case/smart-school-flow.js). The markup is the page
// without a script: every role one under another, each step followed by its detail. With a script data-open says
// which role and which steps show; a language switch hands them over (data-keep).

import { html, attrs } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { flow as FLOW } from '../../../data/cases/smart-school/flow.mjs';
import { chips, head, langOf } from './common.mjs';

const TITLE = 'ss-flow-title';

/** The way in: Log in → the role's dashboard → what the role can do. */
function path(ctx, role) {
  const { t } = ctx;
  const arrow = html`<span class="ss-path__arrow">→</span>`;
  return html`<p class="ss-path t-label"><span class="ss-path__box">${t(role.logIn)}</span>${arrow}<span class="ss-path__box ss-path__box--now">${t(role.dashboard)}</span>${arrow}<span class="ss-path__can">${t(role.can)}</span></p>`;
}

/** A step and its detail. The first step of a role is the open one when the page opens. */
function step(ctx, role, item, index) {
  const { t } = ctx;
  const id = `ss-step-${role.key}-${item.key}`;
  const button = attrs({ type: 'button', class: 'ss-step', 'aria-expanded': 'true', 'aria-controls': id, 'data-js': 'ss-step', 'data-open': index === 0, 'data-keep': 'data-open' });
  return html`<button${button}><span class="ss-step__name t-display">${t(item.name)}</span> <span${attrs({ class: 'ss-step__screen t-label', lang: langOf(ctx, item.screen) })}>${t(item.screen)}</span></button>
<div class="ss-detail" id="${id}"><p class="ss-detail__title">${t(item.title)}</p><p class="ss-detail__text">${t(item.text)}</p>${chips(ctx, item.chips)}</div>`;
}

/** A role: its name (shown only without a script, where the tabs are not), its way in, its steps and what any screen offers. */
function panel(ctx, role, index) {
  const { t } = ctx;
  const box = attrs({ class: `ss-flow__role ss-flow__role--${role.key}`, role: 'tabpanel', id: `ss-role-${role.key}`, 'aria-labelledby': `ss-tab-${role.key}`, 'data-js': 'ss-role', 'data-open': index === 0, 'data-keep': 'data-open' });
  return html`<div${box}>
<h3 class="ss-flow__name t-display">${t(role.name)}</h3>
${path(ctx, role)}
<div class="ss-grid ss-steps ss-steps--${role.steps.length}">
${role.steps.map((item, at) => html`${step(ctx, role, item, at)}\n`)}</div>
<p class="ss-any t-label"><span>${t(role.any.label)}</span>${role.any.items.map((item) => html`<span class="ss-any__item">${t(item)}</span>`)}</p>
</div>`;
}

function tab(ctx, role, index) {
  const first = index === 0;
  const button = attrs({ type: 'button', class: `ss-flow__tab ss-flow__tab--${role.key} t-display`, role: 'tab', id: `ss-tab-${role.key}`, 'aria-controls': `ss-role-${role.key}`, 'aria-selected': String(first), tabindex: first ? null : '-1', 'data-js': 'ss-tab' });
  return html`<button${button}>${ctx.t(role.name)}</button>`;
}

export function flow(ctx) {
  return caseSection({
    name: 'ss-paths',
    body: html`${head(ctx, FLOW, TITLE)}
<p class="ss-lead">${ctx.t(FLOW.lead)}</p>
<div class="ss-flow" data-js="ss-flow">
<div class="ss-flow__tabs u-js-only" role="tablist" aria-labelledby="${TITLE}">${FLOW.roles.map((role, index) => tab(ctx, role, index))}</div>
${FLOW.roles.map((role, index) => html`${panel(ctx, role, index)}\n`)}</div>`,
  });
}
