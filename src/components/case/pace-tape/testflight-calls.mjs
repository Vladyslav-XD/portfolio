// Pace Tape case page, section 07: the six calls of the TestFlight round (a–f), each beside what shows it: the
// Figma board of options, the idle nudge, the band's copy, the band on two phones and a pace to drag left or right.
// The drag works only with the page's script (src/scripts/case/pace-tape-demos.js), which makes it a slider; without
// it the pace simply reads 4:30 /km.

import { html, attrs } from '../../../../build/lib/html.mjs';
import { roundCalls as CALLS, roundFigures as FIGURES, testflight as TESTFLIGHT } from '../../../data/cases/pace-tape/testflight.mjs';
import { label, picture } from './common.mjs';

/** The pace of the scrub at first, in seconds per km (4:30). */
const SCRUB_START = 270;

const items = (ctx, list) => html`<ul class="pt-round__list">${list.map((item) => html`<li>${ctx.t(item)}</li>`)}</ul>`;

function options(ctx, list) {
  const { t } = ctx;
  const option = ([name, text, chosen]) => html`<li class="pt-option${chosen ? ' pt-option--chosen' : ''}"><span class="pt-option__label t-label">${t(name)}</span><span class="pt-option__text">${t(text)}</span></li>`;
  return html`<ul class="pt-options">${list.map(option)}</ul>`;
}

/** A block under a rule: its small label, then a text or a list. */
const block = (ctx, name, body, tone = '') => html`<div class="pt-round__block">${label(ctx, name, `pt-small${tone}`)}${body}</div>`;
const text = (ctx, value) => html`<p class="pt-round__text">${ctx.t(value)}</p>`;

function details(ctx, item) {
  const why = TESTFLIGHT.why;
  if (item.idea) return html`${text(ctx, item.text)}${block(ctx, item.limitsLabel, html`<ul class="pt-limits">${item.limits.map((limit) => html`<li class="pt-limit t-label">${ctx.t(limit)}</li>`)}</ul>`)}`;
  if (item.rules) return html`${options(ctx, item.options)}${block(ctx, item.rulesLabel, items(ctx, item.rules))}${block(ctx, item.exceptionLabel, text(ctx, item.exception))}`;
  if (item.reasons) return html`${options(ctx, item.options)}${block(ctx, why, items(ctx, item.reasons))}${block(ctx, item.testLabel, text(ctx, item.test), ' pt-small--blue')}`;
  if (!item.options) return block(ctx, why, text(ctx, item.why));
  return html`${options(ctx, item.options)}${block(ctx, why, text(ctx, item.why))}`;
}

function card(ctx, item) {
  const { t } = ctx;
  return html`<div class="pt-call pt-round">
<p class="pt-call__head"><span class="pt-call__number t-label">${item.letter}</span><span class="pt-badge${item.idea ? ' pt-badge--blue' : ''} t-label">${t(item.badge)}</span></p>
<h4 class="pt-call__title t-display">${t(item.title)}</h4>
${details(ctx, item)}
</div>`;
}

function figure(ctx, { image, alt, caption }, name) {
  return html`<figure class="pt-figure ${name}">${picture(ctx, { file: `${image}.jpg`, alt, name: 'pt-figure__image' })}<figcaption class="pt-figure__caption t-label">${ctx.t(caption)}</figcaption></figure>`;
}

function copy(ctx) {
  const { t } = ctx;
  const { rejected, tip, chosen, bands } = FIGURES.copy;
  const band = (entry) => html`<p class="pt-tape"${attrs({ lang: entry.lang === ctx.lang ? null : entry.lang })}>${entry.text}</p>`;
  return html`<div class="pt-figure pt-figure--copy">
<p class="pt-figure__rejected t-label">${t(rejected)}</p>
<p class="pt-tape pt-tape--struck"${attrs({ lang: ctx.lang === 'en' ? null : 'en' })}>${tip}</p>
<p class="pt-figure__chosen t-label">${t(chosen)}</p>
${bands.map(band)}
</div>`;
}

function scrub(ctx) {
  const { t } = ctx;
  const { hint, name, per, label: pace, unit, less, more } = FIGURES.scrub;
  const value = `${Math.floor(SCRUB_START / 60)}:${String(SCRUB_START % 60).padStart(2, '0')}`;
  const box = attrs({ class: 'pt-scrub', 'data-js': 'pt-scrub', 'data-name': t(name), 'data-per': t(per), 'data-value': SCRUB_START });
  return html`<div class="pt-figure pt-figure--scrub">
<p class="pt-scrub__hint t-label u-js-only">${t(hint)}</p>
<div${box}><p class="pt-scrub__label t-label">${pace}</p><p class="pt-scrub__row"><span class="pt-scrub__chevron" aria-hidden="true">‹</span><span class="pt-scrub__value" data-js="pt-scrub-value">${value}</span><span class="pt-scrub__chevron" aria-hidden="true">›</span><span class="pt-scrub__unit">${unit}</span></p></div>
<p class="pt-scrub__ends t-label u-js-only" aria-hidden="true"><span>${t(less)}</span><span>${t(more)}</span></p>
</div>`;
}

export function roundCallsList(ctx) {
  const [a, b, c, d, e, f] = CALLS;
  const row = (left, right) => html`<li class="pt-decision">${left}${right}</li>`;
  return html`<ol class="pt-decisions__list pt-rounds">
${row(html`<div class="pt-round__pair">${card(ctx, a)}${card(ctx, b)}</div>`, figure(ctx, FIGURES.options, 'pt-figure--board'))}
${row(card(ctx, c), figure(ctx, FIGURES.nudge, 'pt-figure--phone'))}
${row(card(ctx, d), copy(ctx))}
${row(card(ctx, e), html`<div class="pt-figure pt-figure--two">${FIGURES.band.map((entry) => figure(ctx, entry, 'pt-figure--small'))}</div>`)}
${row(card(ctx, f), scrub(ctx))}
</ol>`;
}
