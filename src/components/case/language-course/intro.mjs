// Language Course Landing case page: the hero, 01 The brief and 02 UI kit. The landing page's own words (its name,
// its button) are English on both pages, marked as such on the Ukrainian one.

import { html, attrs } from '../../../../build/lib/html.mjs';
import { brief as BRIEF, hero as HERO, kit as KIT } from '../../../data/cases/language-course/intro.mjs';
import { head, picture } from './common.mjs';

/** lang="en" for the landing page's own English words on the Ukrainian page. */
export const english = (ctx) => (ctx.lang === 'en' ? null : 'en');

export function hero(ctx) {
  const { t } = ctx;
  const [first, second] = HERO.title;
  const fact = (item) => html`<div class="lc-fact"><dt class="lc-fact__label">${t(item.label)}</dt><dd class="lc-fact__text">${t(item.text)}</dd></div>`;
  return html`<section class="case-hero lc-hero">
<div class="lc-hero__text">
<div class="lc-hero__top"><p class="lc-hero__kicker t-label">${t(HERO.kicker)}</p><p class="lc-hero__year t-label">${HERO.year}</p></div>
<div><h1${attrs({ class: 'lc-hero__title t-display', 'data-reveal': true, lang: english(ctx) })}>${first}<br><span class="lc-hero__accent">${second}</span></h1><p class="lc-hero__lead" data-reveal>${t(HERO.lead)}</p></div>
<dl class="lc-facts t-label">${HERO.facts.map(fact)}</dl>
</div>
<div class="lc-hero__cover">${picture(ctx, { ...HERO.cover, name: 'lc-hero__image', eager: true })}</div>
</section>`;
}

export function brief(ctx) {
  const { t } = ctx;
  const aim = (item, index) => html`<li class="lc-aim" data-reveal><span class="lc-aim__number t-label">${String(index + 1).padStart(2, '0')}</span><p class="lc-aim__title t-display">${t(item.title)}</p><p class="lc-aim__text">${t(item.text)}</p></li>`;
  return html`<section class="case-section lc-section lc-task">
<div class="lc-wrap">
${head(ctx, BRIEF)}
<ul class="lc-aims">${BRIEF.aims.map(aim)}</ul>
<p class="lc-task__band" data-reveal><span class="lc-task__arrow t-display" aria-hidden="true">→</span><span>${t(BRIEF.band)}</span></p>
</div>
</section>`;
}

/** The logotype and the two button states of the landing page; the buttons are pictures of buttons, not controls. */
function sideCards(ctx) {
  const { t } = ctx;
  const lang = english(ctx);
  const button = (variant) => html`<span${attrs({ class: `lc-button${variant ? ` lc-button--${variant}` : ''}`, 'data-cursor': true, lang })}>${KIT.button}</span>`;
  const [navy, red] = KIT.wordmark;
  return html`<div class="lc-system__side">
<div class="lc-card lc-card--logo"><p class="lc-card__label t-label">${t(KIT.logotype)}</p><p${attrs({ class: 'lc-wordmark', lang })}>${navy}<span class="lc-wordmark__red">${red}</span></p><p class="lc-card__note">${t(KIT.wordmarkNote)}</p></div>
<div class="lc-card lc-card--buttons"><p class="lc-card__label t-label">${t(KIT.buttons)}</p>
<div class="lc-buttons">${button('')}${button('outline')}</div>
<div class="lc-buttons lc-buttons--wide">${button('wide')}<span class="lc-card__hint t-label">${t(KIT.fullWidth)}</span></div>
</div>
</div>`;
}

/** The six colours. A click copies a colour's code, which says so for a moment (src/scripts/case/language-course-swatches.js). */
function colours(ctx) {
  const { t } = ctx;
  const swatch = (item) => html`<li><button type="button" class="lc-swatch lc-swatch--${item.colour}" data-hex="${item.hex}"><span class="lc-swatch__name">${t(item.name)}</span><span class="lc-swatch__hex t-label" aria-live="polite">${item.hex}</span></button></li>`;
  return html`<div class="lc-card lc-card--colours">
<div class="lc-card__top"><p class="lc-card__label t-label">${t(KIT.colours)}</p><p class="lc-card__copy t-label u-js-only">${t(KIT.copyHint)}</p></div>
<ul class="lc-swatches" data-js="lc-swatches" data-copied="${t(KIT.copied)}">${KIT.swatches.map(swatch)}</ul>
<p class="lc-card__note lc-card__note--colours">${t(KIT.note)}</p>
</div>`;
}

export function kit(ctx) {
  return html`<section class="case-section lc-section lc-section--kit">
<div class="lc-wrap">
${head(ctx, KIT)}
<div class="lc-system">
${sideCards(ctx)}
${colours(ctx)}
</div>
</div>
</section>`;
}
