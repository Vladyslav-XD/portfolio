// My Eco Pharmacy case page: the hero (the logo on its stage, whose background the four buttons under it change),
// 01 the concept and 02 naming and the logo.

import { html, attrs } from '../../../../build/lib/html.mjs';
import { concept as CONCEPT, hero as HERO, naming as NAMING } from '../../../data/cases/my-eco-pharmacy/intro.mjs';
import { english, head, label, logo, mark, section } from './common.mjs';

/**
 * The stage and its four buttons (scripts/case/my-eco-pharmacy.js). Both versions of the logo lie on the stage; the
 * style sheet shows the one of its background. Without a script: chalk, and no buttons.
 */
function stage(ctx) {
  const { t } = ctx;
  const [first] = HERO.backgrounds;
  const versions = [...new Set(HERO.backgrounds.map((item) => item.logo))];
  const button = (item) => html`<button${attrs({ type: 'button', class: `mep-hero__ground mep-hero__ground--${item.key}`, 'data-ground': item.key, 'aria-label': t(item.name), 'aria-pressed': String(item === first) })}></button>`;
  return html`<div class="mep-hero__side">
<div class="mep-hero__stage" data-js="mep-stage" data-ground="${first.key}" data-keep="data-ground">${versions.map((version) => logo(ctx, { version, className: `mep-hero__logo mep-hero__logo--${version}`, eager: true }))}<p class="mep-hero__hint t-label u-js-only">${t(HERO.hint)}</p></div>
<div class="mep-hero__grounds u-js-only" data-js="mep-grounds">${HERO.backgrounds.map(button)}</div>
</div>`;
}

export function hero(ctx) {
  const { t } = ctx;
  const [first, second] = HERO.title;
  const fact = (item) => html`<div class="mep-hero__fact"><dt class="mep-hero__key">${t(item.label)}</dt><dd class="mep-hero__value">${t(item.text)}</dd></div>`;
  return html`<section class="case-hero mep-hero" id="s-hero">
<div class="mep-hero__main">
<div class="mep-hero__top">${label(ctx, HERO.kicker, { tone: 'green' })}<p class="mep-hero__year t-label">${t(HERO.year)}</p></div>
<div><h1${attrs({ class: 'mep-hero__title t-display', 'data-reveal': true, lang: english(ctx) })}>${first}<br><span class="mep-hero__accent">${second}</span></h1><p class="mep-hero__lead">${t(HERO.lead)}</p></div>
<dl class="mep-hero__facts t-label">${HERO.facts.map(fact)}</dl>
</div>
${stage(ctx)}
</section>`;
}

/** 01: the three pillars on the brand's green, and the orange band that sums them up. */
export function concept(ctx) {
  const { t } = ctx;
  const pillar = (item, index) => html`<li class="mep-concept__pillar"><span class="mep-concept__number t-label">${String(index + 1).padStart(2, '0')}</span><h3 class="mep-concept__name t-display">${t(item.title)}</h3><p class="mep-concept__text">${t(item.text)}</p></li>`;
  return section({
    id: 's-concept',
    name: 'mep-concept',
    body: html`${label(ctx, CONCEPT.kicker, { name: 'mep-kicker' })}
<h2 class="mep-concept__title t-display" data-reveal>${t(CONCEPT.title)}</h2>
<p class="mep-text mep-concept__lead">${t(CONCEPT.lead)}</p>
<ol class="mep-concept__pillars">${CONCEPT.pillars.map(pillar)}</ol>
<p class="mep-concept__band"><span class="mep-concept__arrow t-display" aria-hidden="true">→</span><span>${t(CONCEPT.band)}</span></p>`,
  });
}

/** 02: the logo beside the three words of its name. The words are Ukrainian on both pages. */
export function naming(ctx) {
  const { t } = ctx;
  const ukrainian = ctx.lang === 'uk' ? null : 'uk';
  const word = (item) => html`<div class="mep-naming__row"><dt${attrs({ class: 'mep-naming__word t-label', lang: ukrainian })}>${mark(item.tone)}<span>${item.word}</span></dt><dd class="mep-naming__text">${t(item.text)}</dd></div>`;
  return section({
    id: 's-naming',
    name: 'mep-naming',
    body: html`${head(ctx, NAMING)}
<p class="mep-text mep-lead mep-naming__lead">${t(NAMING.lead)}</p>
<div class="mep-naming__grid">
<div class="mep-naming__logo mep-ground--chalk">${logo(ctx, { version: 'colour', className: 'mep-naming__image' })}</div>
<dl class="mep-naming__words">${NAMING.words.map(word)}</dl>
</div>`,
  });
}
