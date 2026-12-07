// The slides of the E-commerce UX Audit story that no other story has: the cover with the buyer's path, "What I
// checked", "Where the business loses", the three before-and-after slides (a screenshot of the shop in 2025 with
// red frames on the problem, then the shop's "Should be" mock in HTML) and the plan. Styles: stories/coffee-audit.css.

import { html, attrs, lines } from '../../../build/lib/html.mjs';
import { arrow } from '../arrow.mjs';

const label = (t, text, extra = '') => html`<div class="story-slide__label${extra} t-label">${t(text)}</div>`;
const heading = (t, text, size = '') => html`<h2 class="ca-heading${size} t-display">${t(text)}</h2>`;

function path(t, slide) {
  const stops = slide.stops.map((stop) => {
    const level = stop.level ? html`<span class="ca-path__level ca-path__level--${stop.level} t-label">${t(slide.levels[stop.level])}</span>` : null;
    return html`<li class="ca-path__stop ca-path__stop--${stop.level || 'end'}"><span>${t(stop.text)}</span>${level}</li>`;
  });
  return html`<h2 class="ca-cover__path story-slide__label t-label">${t(slide.path)}</h2><div class="ca-path"><span class="ca-path__dot" aria-hidden="true"></span><ol class="ca-path__stops">${stops}</ol></div>`;
}

function cover({ ctx: { t }, slide }) {
  return html`${label(t, slide.label, ' ca-cover__label')}<h1 class="ca-cover__title t-display">${lines(t(slide.title))}</h1><p class="ca-cover__lead">${t(slide.lead)}</p>${path(t, slide)}<p class="ca-cover__client story-slide__label t-label">${t(slide.client)}</p>`;
}

function did({ ctx: { t }, slide }) {
  const facts = slide.facts.map((fact) => html`<div class="ca-did__fact"><dt class="ca-did__key story-slide__label t-label">${t(fact.label)}</dt><dd class="ca-did__value">${t(fact.value)}</dd></div>`);
  const points = slide.points.map((point) => html`<li class="ca-did__point">${t(point)}</li>`);
  return html`${label(t, slide.label)}${heading(t, slide.heading)}<dl class="ca-did__facts">${facts}</dl><ul class="ca-did__points">${points}</ul>`;
}

function losses({ ctx: { t }, slide }) {
  const rows = slide.rows.map((row) => {
    const level = row.level ? html`<span class="ca-losses__level ca-losses__level--${row.level} t-label">${t(slide.levels[row.level])}</span>` : null;
    return html`<li class="ca-losses__row"><div class="ca-losses__head">${level}<span class="ca-losses__page">${t(row.page)}</span><span class="story-slide__label t-label">${t(row.law)}</span></div><p class="ca-losses__text">${t(row.text)}</p></li>`;
  });
  return html`${label(t, slide.label)}${heading(t, slide.heading)}<ul class="ca-losses__rows">${rows}</ul>`;
}

// The "Should be" mocks: the case page's own, trimmed (design-fixes E10). Every text is real text of 12 px or more.
const note = (text, extra = '') => html`<span class="ca-mock__note${extra}">${text}</span>`;
const field = (name, value, empty) => html`<div class="ca-mock__field"><span class="ca-mock__label">${name}</span><div class="ca-mock__input${empty ? ' ca-mock__input--empty' : ''}">${value}</div></div>`;
const button = (text) => html`<div class="ca-mock__button">${text}</div>`;

function buy(t, mock) {
  const stepper = html`<div class="ca-mock__stepper">${arrow('−')}<span>${t(mock.quantity)}</span>${arrow('+')}</div>`;
  return html`<div class="ca-mock__price-row"><span class="ca-mock__price">${t(mock.price)}</span>${note(t(mock.perCup))}</div>${note(html`${t(mock.wholesale)} ${arrow('→')}`, ' ca-mock__note--link')}${field(t(mock.grind.label), html`${t(mock.grind.value)} ${arrow('▾')}`)}<div class="ca-mock__buy">${stepper}${button(t(mock.button))}</div>`;
}

function cart(t, mock) {
  const sum = (line, extra = '') => html`<div class="ca-mock__sum${extra}"><span>${t(line.label)}</span><span>${t(line.value)}</span></div>`;
  const item = html`<div class="ca-mock__item"><span class="ca-mock__thumb" aria-hidden="true"></span><div class="ca-mock__item-text"><span class="ca-mock__item-name">${t(mock.item.name)}</span>${note(t(mock.item.count))}</div><span class="ca-mock__item-sum">${t(mock.item.sum)}</span></div>`;
  return html`${item}<div class="ca-mock__sums">${mock.lines.map((line) => sum(line))}${sum(mock.total, ' ca-mock__sum--total')}${note(t(mock.note))}</div>${button(t(mock.button))}<div class="ca-mock__promo">${t(mock.promo)}</div>`;
}

function delivery(t, mock) {
  const option = (text, chosen) => html`<div class="ca-mock__option"><span${attrs({ class: `ca-mock__radio${chosen ? ' ca-mock__radio--on' : ''}`, 'aria-hidden': 'true' })}></span><span${attrs({ class: chosen ? 'ca-mock__chosen' : null })}>${text}</span></div>`;
  const fields = mock.fields.map((entry) => field(t(entry.label), t(entry.value || entry.placeholder), !entry.value));
  return html`<span class="ca-mock__label">${t(mock.title)}</span>${option(t(mock.chosen), true)}<div class="ca-mock__fields">${fields}</div>${mock.others.map((text) => option(t(text), false))}`;
}

const MOCKS = { buy, cart, delivery };

function pair({ ctx, slide }) {
  const { t } = ctx;
  const image = ctx.image(slide.image);
  const picture = attrs({ class: 'ca-shot__image', src: image.src, width: image.width, height: image.height, alt: t(slide.alt), loading: 'lazy', decoding: 'async', draggable: 'false' });
  const marks = slide.marks.map((mark) => html`<span class="ca-shot__mark ca-shot__mark--${mark}" aria-hidden="true"></span>`);
  const shot = html`<figure class="ca-pair__shot ca-pair__shot--${slide.shot}"><figcaption class="ca-tag t-label">${t(slide.tags.shot)}</figcaption><div class="ca-shot"><img${picture}>${marks}</div></figure>`;
  const mock = html`<figure class="ca-pair__mock"><figcaption class="ca-tag ca-tag--mock t-label">${t(slide.tags.mock)}</figcaption><div class="ca-mock ca-mock--${slide.mock.kind}">${MOCKS[slide.mock.kind](t, slide.mock)}</div></figure>`;
  return html`${label(t, slide.label)}${heading(t, slide.heading, ' ca-heading--small')}${shot}${mock}`;
}

function plan({ ctx: { t }, slide }) {
  const steps = slide.steps.map((step) => html`<li class="ca-plan__step ca-plan__step--${step.colour}"><div class="ca-plan__body"><div class="story-slide__label t-label">${t(step.when)}</div><h3 class="ca-plan__title t-display">${t(step.title)}</h3><p class="ca-plan__text">${t(step.text)}</p></div></li>`);
  return html`${label(t, slide.label)}${heading(t, slide.heading)}<ol class="ca-plan__steps">${steps}</ol><p class="ca-plan__note">${t(slide.note)}</p>`;
}

export const coffeeAuditSlides = {
  'coffee-audit-cover': cover,
  'coffee-audit-did': did,
  'coffee-audit-losses': losses,
  'coffee-audit-pair': pair,
  'coffee-audit-plan': plan,
};
