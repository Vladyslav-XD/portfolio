// CHARON case page: the hero (the project, and the live concept site beside it) and section 01, the brief.

import { html } from '../../../../build/lib/html.mjs';
import { caseHead, caseSection } from '../parts.mjs';
import { LIVE_SITE, brief as BRIEF, hero as HERO } from '../../../data/cases/charon/intro.mjs';
import { label, picture } from './common.mjs';

/** The site's hero in the place of its live site: the legacy page's fallback, in the first screen. */
const still = (ctx) => picture(ctx, { file: 'charon-hero.webp', alt: HERO.still, name: 'ch-live__frame ch-live__still', eager: true });

function live(ctx) {
  const { t } = ctx;
  return html`<div class="ch-live">
<div class="ch-live__bar t-label"><p class="ch-live__status"><span class="ch-live__dot" aria-hidden="true"></span><span>${t(HERO.live)}</span></p><a class="ch-live__open" href="${LIVE_SITE}">${t(HERO.open)}</a></div>
${still(ctx)}
</div>`;
}

export function hero(ctx) {
  const { t } = ctx;
  return html`<section class="case-hero ch-hero">
<div class="ch-hero__main">
${label(ctx, HERO.kind, 'ch-hero__kind')}
<div><h1 class="ch-hero__name t-display">${HERO.name}</h1><p class="ch-hero__lead">${t(HERO.lead)}</p></div>
<div class="ch-hero__role t-label"><p class="ch-hero__role-label">${t(HERO.role)}</p><p class="ch-hero__role-text">${HERO.roleText}</p></div>
</div>
${live(ctx)}
</section>`;
}

export function brief(ctx) {
  const { t } = ctx;
  const signal = (item) => html`<li class="ch-signal" data-reveal>${label(ctx, item.label, 'ch-signal__label')}<p class="ch-signal__text">${t(item.text)}</p></li>`;
  return caseSection({
    tone: 'paper',
    name: 'ch-brief',
    body: html`${caseHead(ctx, BRIEF)}
<div class="ch-brief__grid">
<div class="ch-brief__text">${BRIEF.paragraphs.map((text) => html`<p data-reveal>${t(text)}</p>`)}</div>
<ul class="ch-signals">${BRIEF.signals.map(signal)}</ul>
</div>`,
  });
}
