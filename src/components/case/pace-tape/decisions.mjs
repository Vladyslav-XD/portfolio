// Pace Tape case page, section 06: seven design decisions, each beside a demo to try (demos.mjs, demos-voice.mjs).
// A demo with two options keeps the chosen one in data-choice ("a" the first button, "b" the second); the page's
// script switches it (src/scripts/case/pace-tape-demos.js). Without a script the chosen option shows and the
// buttons and sliders are hidden, so the page reads top to bottom.

import { html } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { label } from './common.mjs';
import { decisions as DECISIONS } from '../../../data/cases/pace-tape/decisions.mjs';
import { colour, keypad, look, platform, shadow } from './demos.mjs';
import { type, voice } from './demos-voice.mjs';

const DEMOS = { platform, look, colour, shadow, type, voice, keypad };

function call(ctx, item, index) {
  const { t } = ctx;
  return html`<div class="pt-call">
<p class="pt-call__head"><span class="pt-call__number t-label">${String(index + 1).padStart(2, '0')}</span><span class="pt-badge t-label">${t(DECISIONS.call)}</span></p>
<h3 class="pt-call__title t-display">${t(item.title)}</h3>
<div>${label(ctx, DECISIONS.why, 'pt-small')}<p class="pt-call__text">${t(item.why)}</p></div>
<div class="pt-call__rejected">${label(ctx, DECISIONS.rejected, 'pt-small pt-small--red')}<p class="pt-call__text pt-call__text--muted">${t(item.rejected)}</p></div>
</div>`;
}

export function decisions(ctx) {
  const { t } = ctx;
  const row = (item, index) => html`<li class="pt-decision">${call(ctx, item, index)}${DEMOS[item.demo](ctx)}</li>`;
  return caseSection({
    tone: 'surface',
    name: 'pt-decisions',
    body: html`<p class="case-kicker t-label">${t(DECISIONS.kicker)}</p>
<h2 class="case-title t-display" data-reveal>${t(DECISIONS.title)}</h2>
<p class="case-note pt-decisions__hint">${t(DECISIONS.hint)}</p>
<ol class="pt-decisions__list">${DECISIONS.calls.map(row)}</ol>`,
  });
}
