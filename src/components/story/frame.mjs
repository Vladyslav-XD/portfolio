// The frame of a story, inside <main>: one progress segment per slide, the slides, and the bar with Previous, the
// slide number and Next. Without JavaScript the progress and the bar are hidden and the slides stand one under
// another (stories/frame.css); features/story-slides.js shows one slide at a time.

import { html, attrs } from '../../../build/lib/html.mjs';
import { storyTexts } from '../../data/stories.mjs';
import { renderSlide } from './slides.mjs';

function progress(count) {
  const segments = Array.from({ length: count }, () => html`<span class="story__segment" data-js="story-segment"></span>`);
  return html`<div class="story__progress u-js-only" aria-hidden="true">${segments}</div>`;
}

function bar({ t }, count) {
  const previous = attrs({ type: 'button', class: 'story__step', 'data-js': 'story-previous', 'aria-label': t(storyTexts.previous) });
  const next = attrs({ type: 'button', class: 'story__step story__step--next', 'data-js': 'story-next', 'aria-label': t(storyTexts.next) });
  return html`<div class="story__bar u-js-only"><button${previous}><span aria-hidden="true">←</span></button><span class="story__counter t-label" data-js="story-counter" aria-live="polite" aria-atomic="true">1 / ${count}</span><button${next}><span aria-hidden="true">→</span></button></div>`;
}

/** props: ctx, story (src/data/stories/<id>.mjs). */
export function storyFrame({ ctx, story }) {
  const count = story.slides.length;
  const slides = story.slides.map((slide, index) => html`${renderSlide({ ctx, story, slide, index })}\n`);
  const main = attrs({ class: `page__main story story--${story.id}`, id: 'main', tabindex: '-1', 'data-js': 'story', 'data-story': story.id, 'data-keep': 'data-at' });
  return html`<main${main}>
${progress(count)}
<div class="story__area" role="region" aria-label="${ctx.t(storyTexts.area)}" data-js="story-area">
${slides}</div>
${bar(ctx, count)}
</main>`;
}
