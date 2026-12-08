// Section 06, the demos of five calls: platform, look, colour, shadows and the keypad. Their app texts are in
// English on both pages, as on the legacy page (they show the app's English screens), marked as English.

import { html, attrs } from '../../../../build/lib/html.mjs';
import { decisions as DECISIONS, demos as DEMOS } from '../../../data/cases/pace-tape/decisions.mjs';
import { picture } from './common.mjs';
import { demoBox, toggle } from './demo-parts.mjs';

/** lang="en" for the app's English texts on the Ukrainian page. */
export const english = (ctx) => attrs({ lang: ctx.lang === 'en' ? null : 'en' });

const node = (ctx, { name, note }, dark = false) => html`<div class="pt-node${dark ? ' pt-node--ink' : ''}"${english(ctx)}><p class="pt-node__name">${name}</p><p class="pt-node__note t-label">${note}</p></div>`;
const arrow = (sign, name = '') => html`<span class="pt-arrow${name}" aria-hidden="true">${sign}</span>`;

export function platform(ctx) {
  const { native, flutter, options } = DEMOS.platform;
  const pair = ([from, to]) => html`${node(ctx, from)}${arrow('→')}${node(ctx, to)}`;
  return demoBox({
    name: 'pt-platform',
    choice: 'b',
    body: html`${toggle(ctx, options)}
<div class="pt-flow pt-show-a">${native.map(pair)}</div>
<div class="pt-flow pt-show-b"><div class="pt-flow__source">${node(ctx, flutter, true)}</div>${arrow('⇉', ' pt-arrow--tall')}${node(ctx, flutter.ios)}${node(ctx, flutter.android)}</div>`,
  });
}

/**
 * A picture with an earlier version over it, cut at the slider: the earlier one on the left. The slider is the
 * page's script's; without it the cut stays in the middle.
 */
function compare(ctx, { after, before, labels }) {
  const { t } = ctx;
  return html`<div class="pt-compare"><div class="pt-compare__frame">${after}<div class="pt-compare__before">${before}</div><span class="pt-compare__line" aria-hidden="true"></span><span class="pt-compare__tag pt-compare__tag--before t-label">${t(labels[0])}</span><span class="pt-compare__tag pt-compare__tag--after t-label">${t(labels[1])}</span></div>
<input class="pt-compare__range u-js-only" type="range" min="0" max="100" value="50" aria-label="${t(DECISIONS.slider)}"></div>`;
}

/** The rejected look, drawn: a grey form calculator with an ad banner (an illustration, not an earlier build). */
function greyForm(ctx) {
  const { form } = DEMOS.look;
  const field = ([name, hint]) => html`<div><p class="pt-mock__label">${name}</p><p class="pt-mock__field">${hint}</p></div>`;
  return html`<div class="pt-mock"${english(ctx)}><p class="pt-mock__title">${form.title}</p>${form.fields.map(field)}<p class="pt-mock__button">${form.button}</p><p class="pt-mock__ad">${form.ad}</p></div>`;
}

export function look(ctx) {
  const { image, alt, before, after } = DEMOS.look;
  const chosen = picture(ctx, { file: { en: `${image}.webp`, uk: 'store-uk-1.webp' }, alt, name: 'pt-compare__image' });
  return demoBox({ name: 'pt-look', body: compare(ctx, { after: chosen, before: greyForm(ctx), labels: [before, after] }) });
}

export function keypad(ctx) {
  const { after, before, beforeLabel, afterLabel } = DEMOS.keypad;
  const shot = (entry) => picture(ctx, { file: `${entry.image}.webp`, alt: entry.alt, name: 'pt-compare__image' });
  return demoBox({ name: 'pt-keypad', body: compare(ctx, { after: shot(after), before: shot(before), labels: [beforeLabel, afterLabel] }) });
}

const value = ({ value: number, unit }) => (unit ? `${number} ${unit}` : number);

export function colour(ctx) {
  const { options, cards } = DEMOS.colour;
  const card = (entry, index) => html`<div class="pt-card pt-card--${index < 2 ? 'input' : 'result'}"${english(ctx)}><p class="pt-card__label t-label">${entry.label}</p><p class="pt-card__value">${value(entry)}</p></div>`;
  return demoBox({ name: 'pt-colour', choice: 'b', body: html`${toggle(ctx, options)}<div class="pt-cards">${cards.map(card)}</div>` });
}

export function shadow(ctx) {
  const { options, card } = DEMOS.shadow;
  return demoBox({
    name: 'pt-shadow',
    choice: 'b',
    body: html`${toggle(ctx, options)}<div class="pt-card pt-card--shadow"${english(ctx)}><p class="pt-card__label t-label">${card.label}</p><p class="pt-card__value pt-card__value--big">${card.value} <span class="pt-card__unit">${card.unit}</span></p></div>`,
  });
}
