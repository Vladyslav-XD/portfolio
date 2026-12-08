// Pace Tape case page: the hero (the app, as it is on the App Store) and the opening of the design case study.

import { html } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { APP_STORE, hero as HERO, overview as OVERVIEW } from '../../../data/cases/pace-tape/intro.mjs';
import { picture } from './common.mjs';

function promises(ctx) {
  return html`<ul class="pt-promises">${HERO.promises.map((item) => html`<li><p class="pt-promise__word t-label"><span class="pt-mark pt-mark--${item.mark}" aria-hidden="true"></span><span>${ctx.t(item.word)}</span></p><p class="pt-promise__text">${ctx.t(item.text)}</p></li>`)}</ul>`;
}

function actions(ctx) {
  const { t } = ctx;
  return html`<div class="pt-hero__actions">
<div class="pt-hero__links"><a class="case-button" href="${APP_STORE}" target="_blank" rel="noopener"><span>${t(HERO.store)}</span></a><a class="case-pill" href="${ctx.href('pace-tape-support')}">${t(HERO.support)}</a><a class="case-pill" href="${ctx.href('pace-tape-privacy')}">${t(HERO.privacy)}</a></div>
<p class="pt-hero__facts t-label">${t(HERO.facts)}</p>
</div>`;
}

/** The three App Store screenshots of version 1.2.1, in the page's language, fanned out; on phones a strip that
    scrolls sideways, so it takes the keyboard's focus and has a name. */
function shots(ctx) {
  const shot = ({ n, alt }) => picture(ctx, { file: { en: `store-121-${n}.webp`, uk: `store-121-uk-${n}.webp` }, alt, name: 'pt-shots__image', eager: true });
  return html`<div class="pt-shots" tabindex="0" role="region" aria-label="${ctx.t(HERO.shotsName)}">${HERO.shots.map(shot)}</div>`;
}

export function hero(ctx) {
  const { t } = ctx;
  const icon = picture(ctx, { file: 'icon.webp', alt: HERO.icon.alt, name: 'pt-hero__icon', eager: true });
  return html`<section class="case-hero pt-hero">
<div class="pt-hero__main">
<div class="pt-hero__status"><p class="pt-status t-label"><span class="pt-status__dot" aria-hidden="true"></span><span>${t(HERO.status)}</span></p><p class="pt-hero__version t-label">${t(HERO.version)}</p></div>
<div><div class="pt-hero__name">${icon}<h1 class="pt-hero__title t-display">${HERO.name}</h1></div><p class="pt-hero__tagline t-display">${t(HERO.tagline)}</p><p class="pt-hero__lead">${t(HERO.lead)}</p></div>
${promises(ctx)}
${actions(ctx)}
<a class="pt-hero__more" href="#case-study"><span class="pt-hero__more-text"><span class="pt-hero__more-label t-label">${t(HERO.more)}</span><span class="pt-hero__more-title">${t(HERO.explore)}</span></span><span class="pt-hero__arrow t-display" aria-hidden="true">↓</span></a>
</div>
${shots(ctx)}
</section>`;
}

export function overview(ctx) {
  const { t } = ctx;
  const fact = (item) => html`<div class="pt-fact"><p class="pt-fact__label t-label">${t(item.label)}</p><p class="pt-fact__text">${t(item.text)}</p>${item.note ? html`<p class="pt-fact__note">${t(item.note)}</p>` : null}</div>`;
  return caseSection({
    id: 'case-study',
    tone: 'stone',
    name: 'pt-overview',
    body: html`<div class="pt-overview__head"><p class="case-kicker t-label">${t(OVERVIEW.kicker)}</p><p class="pt-tag t-label">${t(OVERVIEW.tag)}</p></div>
<h2 class="case-title t-display" data-reveal>${t(OVERVIEW.title)}</h2>
<p class="case-lead">${t(OVERVIEW.lead)}</p>
<div class="pt-facts">${OVERVIEW.facts.map(fact)}</div>
<p class="pt-overview__catalog"><a class="case-pill pt-pill--paper" href="${OVERVIEW.catalogHref}" target="_blank" rel="noopener">${t(OVERVIEW.catalog)}</a></p>`,
  });
}
