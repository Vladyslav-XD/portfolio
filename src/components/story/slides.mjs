// The kinds of slide that recur across the stories: "What I did", a screenshot, "How it was made" and the last
// slide. A story's own slides (its cover, for one) are in src/components/story/<story>.mjs. Every slide is a
// <section> named with its slide name; the first one is shown before the script runs (data-current).

import { html, attrs } from '../../../build/lib/html.mjs';
import { letsTalk } from '../../data/site.mjs';
import { storyTexts } from '../../data/stories.mjs';
import { arrow } from '../arrow.mjs';
import { privacyOpen } from '../privacy-open.mjs';
import { nextOf, storyHref } from './links.mjs';
import { paceTapeSlides } from './pace-tape.mjs';
import { mocktailFinderSlides } from './mocktail-finder.mjs';
import { charonSlides } from './charon.mjs';
import { drugDozySlides } from './drug-dozy.mjs';
import { coffeeAuditSlides } from './coffee-audit.mjs';
import { tverdokhlibSlides } from './tverdokhlib.mjs';
import { languageCourseSlides } from './language-course.mjs';
import { racePlannerSlides } from './race-planner.mjs';
import { bookwormCommunitySlides } from './bookworm-community.mjs';
import { smartSchoolSlides } from './smart-school.mjs';
import { myEcoPharmacySlides } from './my-eco-pharmacy.mjs';

/** The <section> of a slide. */
export function slideSection({ ctx, slide, index, kind, content }) {
  const section = attrs({ class: `story-slide story-slide--${kind}`, 'data-js': 'story-slide', 'aria-label': ctx.t(slide.name), 'data-current': index === 0 });
  return html`<section${section}>${content}</section>`;
}

const label = (t, text) => html`<div class="story-slide__label t-label">${t(text)}</div>`;

function did({ ctx: { t }, slide }) {
  const facts = slide.facts.map((fact) => html`<div class="story-did__fact"><dt class="story-did__key t-label">${t(fact.label)}</dt><dd class="story-did__value">${t(fact.value)}</dd></div>`);
  const points = slide.points.map((point) => html`<li class="story-did__point"><span class="story-mark story-mark--${point.mark}" aria-hidden="true"></span><div><div class="story-did__title">${t(point.title)}</div><div class="story-did__text">${t(point.text)}</div></div></li>`);
  return html`<div class="story-did">${label(t, slide.label)}<h2 class="story-did__heading t-display">${t(slide.heading)}</h2><dl class="story-did__facts">${facts}</dl><ul class="story-did__points">${points}</ul></div>`;
}

function stripe(story) {
  if (!story.stripe) return null;
  return html`<div class="story-stripe" aria-hidden="true">${story.stripe.map((mark) => html`<span class="story-mark story-mark--${mark}"></span>`)}</div>`;
}

function screen({ ctx, story, slide }) {
  const { t } = ctx;
  const image = ctx.image(slide.image);
  const picture = attrs({ class: 'story-screen__image', src: image.src, width: image.width, height: image.height, alt: t(slide.alt), loading: 'lazy', decoding: 'async', draggable: 'false' });
  const link = slide.link ? html`<div class="story-screen__more"><a class="story-pill story-pill--ink t-label" href="${slide.link.href}"><span>${t(slide.link.text)} ${arrow('↗')}</span></a></div>` : null;
  return html`<div class="story-screen__head">${label(t, slide.label)}</div><div class="story-screen__frame"><img${picture}></div>${link}${stripe(story)}`;
}

function made({ ctx: { t }, slide }) {
  const group = (entry) => {
    const rows = entry.rows.map((row) => html`<div class="story-made__row"><dt class="story-made__key t-label">${t(row.label)}</dt><dd class="story-made__value">${t(row.value)}</dd></div>`);
    return html`<div${attrs({ class: `story-made__group${entry.grow ? ` story-made__group--grow-${entry.grow}` : ''}` })}><h3 class="story-made__title"><span class="story-mark story-mark--${entry.mark}" aria-hidden="true"></span><span class="t-display">${t(entry.title)}</span></h3><dl class="story-made__rows">${rows}</dl></div>`;
  };
  return html`<div${attrs({ class: `story-made${slide.compact ? ' story-made--compact' : ''}` })}>${label(t, slide.label)}<h2 class="story-made__heading t-display">${t(slide.heading)}</h2>${slide.groups.map(group)}</div>`;
}

function nextStory(ctx, story) {
  const { t } = ctx;
  const { row, number } = nextOf(story.id);
  const link = attrs({ class: 'story-end__next', href: storyHref(ctx, row.page), 'data-js': 'story-next-story', 'data-story': story.id, 'data-to': row.page });
  return html`<a${link}><span class="story-end__next-text"><span class="story-end__next-label t-label">${t(storyTexts.nextStory)}<span aria-hidden="true"> · ${number}</span></span> <span class="story-end__next-name">${row.title}</span></span>${arrow('→')}</a>`;
}

function end({ ctx, story, slide }) {
  const { t } = ctx;
  const points = slide.points.map((point) => html`<li class="story-end__point"><span class="story-end__mark" aria-hidden="true"></span><span>${t(point)}</span></li>`);
  const full = attrs({ class: 'story-pill story-pill--cream t-label', href: ctx.href(story.id, slide.caseHash || ''), 'data-js': 'story-full-case', 'data-story': story.id });
  const talk = html`<a class="story-end__talk" href="${ctx.href(letsTalk.page, letsTalk.hash)}"><span class="t-display">${t(letsTalk.label)}</span>${arrow('→')}</a>`;
  return html`${label(t, storyTexts.inFullCase)}<ul class="story-end__points">${points}</ul><a${full}><span>${t(storyTexts.readFullCase)} ${arrow('→')}</span></a><div class="story-end__actions">${label(t, storyTexts.likeIt)}${talk}${nextStory(ctx, story)}<div class="story-end__privacy">${privacyOpen({ t })}</div></div>`;
}

// A story's own kinds carry its name (pace-tape-cover), so no two stories clash.
const KINDS = { did, screen, made, end, ...paceTapeSlides, ...mocktailFinderSlides, ...charonSlides, ...drugDozySlides, ...coffeeAuditSlides, ...tverdokhlibSlides, ...languageCourseSlides, ...racePlannerSlides, ...bookwormCommunitySlides, ...smartSchoolSlides, ...myEcoPharmacySlides };

/** One slide of a story, by its kind. */
export function renderSlide({ ctx, story, slide, index }) {
  const kind = KINDS[slide.kind];
  if (!kind) throw new Error(`Story "${story.id}", slide ${index + 1}: unknown kind "${slide.kind}"`);
  return slideSection({ ctx, slide, index, kind: slide.kind, content: kind({ ctx, story, slide }) });
}
