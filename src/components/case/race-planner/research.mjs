// Race Planner case page: 03 Research (four competitors and the gap they leave), 04 User flow (three phases of steps)
// and 05 The solution (four pillars).

import { html, lines } from '../../../../build/lib/html.mjs';
import { flow as FLOW, research as RESEARCH, solution as SOLUTION } from '../../../data/cases/race-planner/research.mjs';
import { kicker, number, say } from './common.mjs';

/** The kicker, the title (it rises into place, as on the legacy page) and the lead of a section. */
function head(ctx, { kicker: text, title, lead }) {
  const { t } = ctx;
  const words = t(title);
  return html`${kicker(ctx, text)}
<h2 class="case-title t-display" data-reveal>${Array.isArray(words) ? lines(words) : words}</h2>
<p class="rp-lead">${t(lead)}</p>`;
}

/** A small label; `square`: a green square before it (K5: the legacy green text had 3.8:1, the word is ink now). */
const label = (ctx, text, name, square = false) => html`<p class="${name} t-label">${square ? html`<span class="rp-square rp-square--green" aria-hidden="true"></span>` : null}${ctx.t(text)}</p>`;

export function research(ctx) {
  const { t } = ctx;
  const app = (item) => html`<li class="rp-app"><h3 class="rp-app__name t-display">${t(item.name)}</h3><p class="rp-app__who">${t(item.who)}</p>
<div class="rp-app__notes"><div>${label(ctx, RESEARCH.strength, 'rp-app__label', true)}<p class="rp-app__note">${t(item.strength)}</p></div><div>${label(ctx, RESEARCH.gapLabel, 'rp-app__label rp-app__label--gap')}<p class="rp-app__note rp-app__note--gap">${t(item.gap)}</p></div></div></li>`;
  return html`<section class="case-section case-section--surface rp-research">
${head(ctx, RESEARCH)}
<ul class="rp-apps">${RESEARCH.apps.map(app)}</ul>
<p class="rp-gap"><span class="rp-gap__arrow t-display" aria-hidden="true">↳</span><span>${t(RESEARCH.gap)}</span></p>
</section>`;
}

/** One step of the flow, drawn by its kind (src/data/cases/race-planner/research.mjs). */
function step(ctx, item) {
  const { t } = ctx;
  if (item.kind === 'question') return html`<span class="rp-node rp-node--question"><span class="rp-node__diamond" aria-hidden="true"></span><span>${t(item.text)}</span></span>`;
  if (item.kind === 'branch') {
    const way = (word, text, tone) => html`<span class="rp-branch__way"><span class="rp-branch__word rp-branch__word--${tone}">${tone === 'yes' ? html`<span class="rp-square rp-square--green" aria-hidden="true"></span>` : null}${t(word)}</span><span class="rp-node rp-node--outline">${t(text)}</span></span>`;
    return html`<span class="rp-branch">${way(item.yes, item.ifYes, 'yes')}${way(item.no, item.ifNo, 'no')}</span>`;
  }
  if (item.kind === 'via') return html`<span class="rp-via"><span class="rp-via__label">${t(item.text)}</span><span class="rp-via__ways">${item.ways.map((way) => html`<span class="rp-via__way">${way}</span>`)}</span></span>`;
  if (item.kind === 'done') return say(ctx, 'span', 'rp-done t-display', item.text);
  if (!item.tick) return html`<span class="rp-node rp-node--${item.kind}">${t(item.text)}</span>`;
  return html`<span class="rp-node rp-node--${item.kind}"><span>${t(item.text)}</span><span class="rp-node__tick t-display" aria-hidden="true">${item.tick}</span></span>`;
}

/** The three phases. An arrow follows every step but the last and the one before the stamp. */
export function flow(ctx) {
  const { t } = ctx;
  const phase = (item) => {
    const steps = item.steps.map((one, index) => {
      const arrow = index < item.steps.length - 1 && item.steps[index + 1].kind !== 'done';
      return html`<li class="rp-flow__step">${step(ctx, one)}${arrow ? html`<span class="rp-flow__arrow" aria-hidden="true">→</span>` : null}</li>`;
    });
    return html`<li class="rp-phase rp-phase--${item.tone}"><h3 class="rp-phase__head"><span class="rp-phase__letter t-display">${item.letter}</span><span class="rp-phase__name t-display">${t(item.name)}</span></h3><ol class="rp-flow__steps t-label">${steps}</ol></li>`;
  };
  return html`<section class="case-section rp-flow">
${head(ctx, FLOW)}
<ol class="rp-flow__phases">${FLOW.phases.map(phase)}</ol>
</section>`;
}

export function solution(ctx) {
  const { t } = ctx;
  const pillar = (item, index) => html`<li class="rp-pillar">${number(index, item.tone, 'rp-pillar__number')}<h3 class="rp-pillar__title t-display">${t(item.title)}</h3><p class="rp-pillar__text">${t(item.text)}</p></li>`;
  return html`<section class="case-section rp-solution">
${head(ctx, SOLUTION)}
<ol class="rp-pillars">${SOLUTION.pillars.map(pillar)}</ol>
</section>`;
}
