// The hero of the home page. One set of blocks serves both layouts: on laptops a composition that can be
// rearranged (features/hero-arrange.js), on phones a grid of tiles that leans with the phone (features/hero-tilt.js).

import { html, attrs, lines } from '../../../build/lib/html.mjs';
import { hero } from '../../data/hero.mjs';
import { work } from '../../data/work.mjs';
import { arrow } from '../arrow.mjs';

/** How far the portrait block may be resized, in cells of the 12 × 8 grid. */
const PORTRAIT_LIMITS = { 'data-min-w': 2, 'data-max-w': 3, 'data-min-h': 4, 'data-max-h': 6 };
const PORTRAITS = [
  { shirt: 'black', theme: 'light' },
  { shirt: 'yellow', theme: 'dark' },
];

/** key: the block's name in the saved arrangement (localStorage vf-hero-v7), when it is not its id. */
function block({ id, key = id, name, limits = {} }, content) {
  return html`<div class="hero-block hero-block--${id}" role="group" aria-label="${name}" data-js="hero-block" data-block="${key}"${attrs(limits)}>${content}</div>`;
}

function nameBlock({ t }) {
  return block({ id: 'name', name: t(hero.blockNames.name) }, html`<div class="hero-name"><p class="hero-name__greeting t-label">${t(hero.greeting)}</p><h1 class="hero-name__title t-display t-name">${lines(hero.name)}</h1></div><div class="hero-name__lines"><p class="hero-name__role">${t(hero.role)}</p><p class="hero-name__line">${t(hero.line)}</p></div>`);
}

/** A service: a block to move on laptops; on phones its button covers the tile and opens the sheet. */
function serviceBlock({ t }, service) {
  const titleId = `hero-service-${service.number}`;
  const button = attrs({ type: 'button', class: 'hero-service__open u-js-only', 'aria-haspopup': 'dialog', 'aria-labelledby': `${titleId}-number ${titleId}`, 'data-js': 'hero-service', 'data-colour': service.id });
  return block({ id: service.id, name: t(hero.blockNames.service) + t(service.name) }, html`<span class="hero-service__number t-label" id="${titleId}-number" data-js="hero-service-number">${service.number}</span><div class="hero-service__text"><span class="hero-service__title t-display" id="${titleId}" data-name="${t(service.name)}" data-js="hero-service-title">${lines(t(service.title))}</span><p class="hero-service__description" data-js="hero-service-description">${t(service.description)}</p></div><button${button}><span class="hero-service__plus t-label" aria-hidden="true" data-js="hero-service-plus">+</span></button>`);
}

/** Four files: the shirt follows the theme, the smile comes on hover. CSS shows one; the script fetches the rest ahead. */
function portraitBlock(ctx) {
  const { t } = ctx;
  const images = PORTRAITS.flatMap(({ shirt, theme }) => ['neutral', 'smile'].map((mood) => {
    const image = ctx.image(`/assets/images/home/portrait-${shirt}-${mood}.png`);
    const first = theme === 'light' && mood === 'neutral';
    return html`<img${attrs({ class: `hero-portrait__image hero-portrait__image--${mood}`, src: image.src, alt: hero.portraitAlt, width: image.width, height: image.height, 'data-theme-only': theme, 'data-js': 'hero-portrait', loading: first ? null : 'lazy', decoding: first ? null : 'async' })}>`;
  }));
  return block({ id: 'portrait', name: t(hero.blockNames.portrait), limits: PORTRAIT_LIMITS }, html`${images}<div class="hero-quote" aria-hidden="true" data-js="hero-quote"><p class="hero-quote__label t-label">${t(hero.principles.label)}</p><p class="hero-quote__text" data-js="hero-quote-text"></p><p class="hero-quote__author t-label" data-js="hero-quote-author"></p></div><button type="button" class="hero-portrait__principles t-label u-js-only" aria-haspopup="dialog" data-js="hero-principles">${t(hero.principles.open)}</button>`);
}

function approachBlock({ t }) {
  return block({ id: 'approach', key: 'about', name: t(hero.blockNames.approach) }, html`<p class="hero-approach__label t-label">${t(hero.approachLabel)}</p><p class="hero-approach__text">${t(hero.approach)}</p>`);
}

/** Phones: the link to the work list and the tilt chip, whose five states are in its data attributes. */
function phoneBar({ t }) {
  const chip = attrs({ type: 'button', class: 'hero-bar__tilt t-label u-js-only', 'aria-pressed': 'false', 'data-js': 'hero-tilt', 'data-wait': t(hero.tilt.wait), 'data-on': t(hero.tilt.on), 'data-off': t(hero.tilt.off), 'data-unavailable': t(hero.tilt.unavailable), 'data-reduced': t(hero.tilt.reduced) });
  return html`<div class="hero-bar"><a class="hero-bar__work t-display" href="#works">${t(work.heading)} ${arrow('↓')}</a><button${chip}>${t(hero.tilt.wait)}</button></div>`;
}

/** Phones: the bottom sheet that shows a service or a principle. The script fills it. */
function sheet({ t }) {
  const names = attrs({ 'data-name-service': t(hero.sheetNames.service), 'data-name-principles': t(hero.sheetNames.principles), 'data-label-principles': t(hero.principles.label) });
  return html`<div class="hero-sheet" role="dialog" aria-modal="false" aria-label="${t(hero.sheetNames.service)}" inert data-js="hero-sheet"${names}><p class="hero-sheet__number t-label" data-js="hero-sheet-number"></p><p class="hero-sheet__title t-display" aria-live="polite" data-js="hero-sheet-title"></p><p class="hero-sheet__text" data-js="hero-sheet-text"></p><div class="hero-sheet__actions"><button type="button" class="hero-sheet__next t-label" data-js="hero-sheet-next" hidden>${t(hero.principles.next)} ${arrow('→')}</button><button type="button" class="hero-sheet__close t-label" data-js="hero-sheet-close">${t(hero.principles.close)} ${arrow('✕')}</button></div></div>`;
}

// Four arrows from one centre: "move".
const MOVE_ICON = html`<svg class="hero-hint__arrows" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><path d="M12 3v18M3 12h18M8 7l4-4 4 4M8 17l4 4 4-4M7 8l-4 4 4 4M17 8l4 4-4 4"/></svg>`;

/** Laptops: the hint under the composition, until the first move or its close button (localStorage vf-hint-seen). */
export function heroHint({ t }) {
  return html`<div class="hero-hint" data-js="hero-hint" hidden><p class="hero-hint__pill t-label"><span class="hero-hint__icon" aria-hidden="true">${MOVE_ICON}</span><span class="hero-hint__lines"><span class="hero-hint__lead">${t(hero.hint.lead)} <i>${hero.hint.work}</i></span><span class="hero-hint__keys">${t(hero.hint.keys)}</span></span></p><button type="button" class="hero-hint__close" aria-label="${t(hero.hint.close)}" data-js="hero-hint-close">${arrow('✕')}</button></div>`;
}

export function homeHero(ctx) {
  const { t } = ctx;
  return html`<section class="hero" id="top" data-js="hero">
<div class="hero__stage" data-js="hero-stage">
<div class="hero__gridlines" aria-hidden="true"></div><div class="hero__preview" aria-hidden="true" data-js="hero-preview"></div>
${nameBlock(ctx)}
${hero.services.map((service) => html`${serviceBlock(ctx, service)}\n`)}${portraitBlock(ctx)}
</div>
${phoneBar(ctx)}
${approachBlock(ctx)}
<div class="hero__controls"><button type="button" class="hero__restore t-label" aria-describedby="hero-restore-name" data-js="hero-restore" hidden>${arrow('↺')} ${t(hero.restore.label)}</button><span class="u-sr-only" id="hero-restore-name">${t(hero.restore.name)}</span></div>
${sheet(ctx)}
</section>`;
}
