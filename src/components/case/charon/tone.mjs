// CHARON case page: section 04 (the four writing rules, on the night band), 05 (palette, type and icons) and 06 (the
// six details of the atmosphere).

import { html } from '../../../../build/lib/html.mjs';
import { caseHead, caseSection } from '../parts.mjs';
import { atmosphere as MOOD, tone as TONE, visual as VISUAL } from '../../../data/cases/charon/tone.mjs';
import { label, picture } from './common.mjs';

const two = (index) => String(index + 1).padStart(2, '0');

/** A headline with its violet italic middle: { before, em, after }, each a text or { en, uk }. */
const withEm = (ctx, parts, name) => {
  const say = (text) => (typeof text === 'string' ? text : ctx.t(text));
  return html`${say(parts.before)}<em class="${name}">${say(parts.em)}</em>${say(parts.after)}`;
};

export function tone(ctx) {
  const { t } = ctx;
  const rule = (item, index) => html`<li class="ch-rule"><span class="ch-rule__n">${two(index)}</span><p class="ch-rule__title">${t(item.title)}</p><p class="ch-rule__text">${t(item.text)}</p></li>`;
  const line = (text) => html`<li class="ch-lines__item"><span class="ch-lines__mark">†</span><span>${t(text)}</span></li>`;
  return caseSection({
    tone: 'paper',
    name: 'ch-tone',
    body: html`<p class="case-kicker t-label">${t(TONE.kicker)}</p>
<h2 class="ch-tone__title">${withEm(ctx, TONE.title, 'ch-tone__em')}</h2>
<p class="ch-tone__lead">${t(TONE.lead)}</p>
<ol class="ch-rules">${TONE.rules.map(rule)}</ol>
<div class="ch-lines">${label(ctx, TONE.linesLabel, 'ch-lines__label')}<ul class="ch-lines__list">${TONE.lines.map(line)}</ul></div>`,
  });
}

// The 1.4 px icons of the site, drawn on a 24 px grid (the legacy page's paths).
const ICONS = {
  candle: html`<path d="M12 2v13M8 6h8M12 15l-2.5 4h5z"/>`,
  coffin: html`<path d="M9 3h6l3 7-3 11H9L6 10z"/><path d="M11 11h2"/>`,
  headstone: html`<path d="M6 21V11a6 6 0 0 1 12 0v10"/><path d="M12 8v6M9.5 11h5"/>`,
  skull: html`<path d="M6 11a6 6 0 0 1 12 0v3l-1 2h-1.5v2h-5v-2H8l-1-2z"/><circle class="ch-icon__eye" cx="9.5" cy="11.5" r="1.5"/><circle class="ch-icon__eye" cx="14.5" cy="11.5" r="1.5"/>`,
  moon: html`<path d="M18 13.5A6.5 6.5 0 1 1 10.5 6 5 5 0 0 0 18 13.5z"/>`,
};

function typeBox(ctx) {
  const icon = (item) => html`<svg class="ch-icon" width="28" height="28" viewBox="0 0 24 24" role="img" aria-label="${ctx.t(item.name)}">${ICONS[item.icon]}</svg>`;
  return html`<div class="ch-type">
<div><p class="ch-type__headline">${withEm(ctx, VISUAL.headline, 'ch-type__em')}</p><p class="ch-type__note t-label">${VISUAL.headlineNote}</p></div>
<div class="ch-type__part"><p class="ch-type__body">${VISUAL.body}</p><p class="ch-type__note t-label">${VISUAL.bodyNote}</p></div>
<div class="ch-type__part ch-type__icons">${VISUAL.icons.map(icon)}${label(ctx, VISUAL.iconsNote, 'ch-type__note')}</div>
</div>`;
}

/** A screenshot of the site on night, with its caption. */
export const shot = (ctx, item) => html`<figure class="ch-shot" data-reveal>${picture(ctx, { file: item.image, alt: item.alt, name: 'ch-shot__image' })}<figcaption class="ch-shot__caption t-label">${ctx.t(item.caption)}</figcaption></figure>`;

export function visual(ctx) {
  const swatch = (item) => html`<li class="ch-swatch ch-swatch--${item.swatch} t-label"><span class="ch-swatch__name">${item.name}</span>${item.hex}</li>`;
  return caseSection({
    tone: 'surface',
    name: 'ch-visual',
    body: html`${caseHead(ctx, VISUAL)}
<div class="ch-visual__grid">
<div>${label(ctx, VISUAL.paletteLabel, 'ch-visual__label')}<ul class="ch-palette">${VISUAL.palette.map(swatch)}</ul><p class="ch-visual__text">${ctx.t(VISUAL.paletteText)}</p></div>
<div>${label(ctx, VISUAL.typeLabel, 'ch-visual__label')}${typeBox(ctx)}</div>
</div>
${shot(ctx, VISUAL.hero)}`,
  });
}

// The small drawing at the top right of each detail card.
const MARKS = {
  candle: html`<span class="ch-candle" aria-hidden="true"><span class="ch-candle__flame"></span><span class="ch-candle__wick"></span><span class="ch-candle__wax"></span></span>`,
  star: html`<span class="ch-mood__star" aria-hidden="true"></span>`,
  moon: html`<svg class="ch-mood__moon" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><circle class="ch-mood__moon-light" cx="12" cy="12" r="9"/><path class="ch-mood__moon-dark" d="M12 3a9 9 0 0 0 0 18z"/><circle class="ch-mood__moon-rim" cx="12" cy="12" r="9"/></svg>`,
  fog: html`<span class="ch-mood__fog" aria-hidden="true"></span>`,
  notes: html`<span class="ch-mood__notes" aria-hidden="true">♩ ♪</span>`,
  line: html`<span class="ch-mood__line" aria-hidden="true"></span>`,
};

export function atmosphere(ctx) {
  const { t } = ctx;
  const detail = (item) => html`<li class="ch-mood" data-reveal>
<div class="ch-mood__head"><p class="ch-mood__tag t-label">${item.tag}</p>${MARKS[item.mark]}</div>
<p class="ch-mood__title">${t(item.title)}</p>
<p class="ch-mood__text">${t(item.text)}</p>
</li>`;
  return caseSection({
    tone: 'paper',
    name: 'ch-atmosphere',
    body: html`${caseHead(ctx, MOOD)}
<ul class="ch-moods">${MOOD.details.map(detail)}</ul>
${shot(ctx, MOOD.horizon)}`,
  });
}
