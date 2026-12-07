// The slides of the Pace Tape story that no other story has: the cover with the three tapes of the app icon, and
// "What it does" with one row per sport. Product colours are classes (stories/pace-tape.css).

import { html } from '../../../build/lib/html.mjs';

// The tapes of the boards' cover, in the 390 × 336 drawing: the band, then where its word sits and how it turns.
const TAPES = [
  { points: '-10,74 400,22 400,82 -10,134', word: { x: 24, y: 118, turn: -7.2 } },
  { points: '-10,140 400,176 400,236 -10,200', word: { x: 24, y: 186, turn: 5 } },
  { points: '-10,262 400,226 400,286 -10,322', word: { x: 24, y: 304, turn: -5 } },
];

function tapes({ t }, slide) {
  const bands = slide.tapes.map((tape, i) => html`<polygon class="pt-tape pt-tape--${tape.colour}" points="${TAPES[i].points}"></polygon>`);
  const words = slide.tapes.map((tape, i) => {
    const { x, y, turn } = TAPES[i].word;
    return html`<text class="pt-tape__word" x="${x}" y="${y}" transform="rotate(${turn} ${x} ${y})">${t(tape.word)}</text>`;
  });
  return html`<svg class="pt-cover__tapes" viewBox="0 0 390 336" role="img" aria-label="${t(slide.tapesName)}">${bands}${words}</svg>`;
}

function cover({ ctx, slide }) {
  const { t } = ctx;
  return html`<div class="pt-cover__head"><div class="pt-cover__status t-label"><span class="pt-cover__dot" aria-hidden="true"></span><span>${t(slide.status)}</span></div><h1 class="pt-cover__title t-display">${t(slide.title)}</h1><div class="pt-cover__tagline t-display">${t(slide.tagline)}</div></div>${tapes(ctx, slide)}<div class="pt-cover__foot"><div class="pt-cover__meta t-label">${t(slide.meta)}</div><div class="pt-cover__fact">${t(slide.fact)}</div></div>`;
}

function does({ ctx: { t }, slide }) {
  const rows = slide.rows.map((row) => html`<div class="pt-does__row"><dt class="pt-does__sport pt-does__sport--${row.colour}">${t(row.label)}</dt><dd class="pt-does__text">${t(row.text)}</dd></div>`);
  return html`<div class="story-slide__label t-label">${t(slide.label)}</div><h2 class="pt-does__heading t-display">${t(slide.heading)}</h2><p class="pt-does__lead">${t(slide.lead)}</p><dl class="pt-does__table">${rows}</dl><div class="pt-does__band t-label">${t(slide.band)}</div>`;
}

export const paceTapeSlides = { 'pace-tape-cover': cover, 'pace-tape-does': does };
