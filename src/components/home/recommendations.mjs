// What it's like to work with me: five recommendations. Without scripts all five are open, one under another.
// With scripts, laptops show one open and the others as narrow blocks to click, and move on by themselves with a
// Pause button; phones show one at a time with a pager (features/recommendations.js).

import { html, attrs } from '../../../build/lib/html.mjs';
import { recommendations } from '../../data/recommendations.mjs';
import { arrow } from '../arrow.mjs';
import { mark } from './mark.mjs';

const two = (number) => String(number).padStart(2, '0');

function photo(ctx, entry, alt) {
  const image = ctx.image(entry.photo);
  return html`<img${attrs({ class: `rec__image rec__image--${entry.id}`, src: image.src, alt, width: image.width, height: image.height, loading: 'lazy', decoding: 'async' })}>`;
}

function recommendation(ctx, entry, index) {
  const { t } = ctx;
  const id = `recommendation-${index + 1}`;
  const count = `${two(index + 1)} / ${two(recommendations.items.length)}`;
  const open = attrs({ type: 'button', class: 'rec__open u-js-only', 'aria-expanded': 'false', 'aria-controls': id, 'data-js': 'rec-open' });
  const quote = entry.quote.map((paragraph) => html`<p class="rec__paragraph">${t(paragraph)}</p>`);
  return html`<article${attrs({ class: `rec rec--${entry.colour}`, 'data-js': 'rec', 'data-keep': 'data-current', 'data-current': index === 0 })}><button${open}><span class="rec__number t-label">${two(index + 1)}</span><span class="rec__name t-display">${t(entry.name)}</span><span class="rec__thumb">${photo(ctx, entry, '')}</span></button><div class="rec__panel" id="${id}"><div class="rec__body"><p class="rec__meta t-label"><span class="rec__count">${count}</span><span>${t(entry.role)}</span></p><blockquote class="rec__quote">${quote}</blockquote><div class="rec__who"><span class="rec__square"></span><div><p class="rec__person t-display">${t(entry.name)}</p><span class="rec__company">${t(entry.company)}</span></div></div></div><div class="rec__photo">${photo(ctx, entry, entry.alt)}</div></div><div class="rec__progress" data-js="rec-progress"></div></article>`;
}

export function homeRecommendations(ctx) {
  const { t } = ctx;
  const step = (way, name, glyph) => html`<button type="button" class="recs__step" aria-label="${name}" data-js="recs-${way}">${arrow(glyph)}</button>`;
  const total = two(recommendations.items.length);
  const pause = attrs({ type: 'button', class: 'recs__pause t-label', hidden: true, 'data-js': 'recs-pause', 'data-pause': t(recommendations.pause), 'data-play': t(recommendations.play) });
  return html`<section class="recs" id="testimonials">
<div class="recs__head">${mark('red', t(recommendations.kicker))}<h2 class="recs__title t-display">${t(recommendations.heading)}</h2></div>
<div class="recs__list" data-js="recs">
${recommendations.items.map((entry, index) => recommendation(ctx, entry, index))}</div>
<div class="recs__pager u-js-only" role="group" aria-label="${t(recommendations.group)}">${step('previous', t(recommendations.previous), '←')}<span class="recs__count t-label" aria-live="polite" data-js="recs-count">01 / ${total}</span>${step('next', t(recommendations.next), '→')}</div>
<div class="recs__controls u-js-only"><button${pause}><span aria-hidden="true" data-js="recs-pause-icon">❚❚</span> <span data-js="recs-pause-label">${t(recommendations.pause)}</span></button><span class="recs__hint t-label">${t(recommendations.hint)}</span></div>
</section>`;
}
