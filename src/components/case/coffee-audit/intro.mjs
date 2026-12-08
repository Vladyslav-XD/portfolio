// E-commerce UX Audit case page: the hero, the filter of findings and sections 01 to 03.

import { html, lines } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { assessment as ASSESSMENT, context as CONTEXT, filter as FILTER, hero as HERO, levels, works as WORKS } from '../../../data/cases/coffee-audit/intro.mjs';
import { head, k, rich } from './common.mjs';

export function hero(ctx) {
  const { t } = ctx;
  const fact = (item) => html`<div><dt>${t(item.label)}</dt><dd>${t(item.value)}</dd></div>`;
  const stat = (item) => html`<li class="ca-stat--${item.tone}"><b>${item.value}</b><p>${t(item.text)}</p></li>`;
  return html`<section class="case-hero ca-hero">
<div class="ca-hero__main"><p class="ca-hero__kicker t-label">${t(HERO.kicker)}</p><div><h1 class="ca-hero__title t-display">${lines(t(HERO.title))}</h1><p class="ca-hero__lead">${t(HERO.lead)}</p></div><dl class="ca-hero__facts t-label">${HERO.facts.map(fact)}</dl></div>
<div class="ca-hero__side"><ul class="ca-stats">${HERO.stats.map(stat)}</ul></div>
</section>`;
}

/**
 * The filter of findings, under the header: one tag at a time, the others fade (the script sets data-show on the
 * page's main). It needs a script, so it is hidden without one. The count follows the choice and is read out.
 */
export function filter(ctx) {
  const { t } = ctx;
  const button = (level, text, mark) => html`<button type="button" data-level="${level}" aria-pressed="${level === 'all' ? 'true' : 'false'}">${mark ? html`<i></i>` : null}${t(text)}</button>`;
  return html`<div class="ca-filter u-js-only" role="group" aria-labelledby="ca-filter-label" data-js="ca-filter">
<span class="ca-filter__label" id="ca-filter-label">${t(FILTER.label)}</span>${button('all', FILTER.all)}${Object.entries(levels).map(([level, text]) => button(level, text, true))}<span class="ca-filter__count" aria-live="polite" data-js="ca-count" data-words="${t(FILTER.words)}" data-of="${t(FILTER.of)}">${t(FILTER.count)}</span>
</div>`;
}

export function context(ctx) {
  const { t } = ctx;
  const part = (item) => html`<div>${k(ctx, item.label)}<p>${t(item.text)}</p></div>`;
  const key = (level, i) => html`<div data-key="${level}"><dt>${t(levels[level])}</dt><dd>${t(CONTEXT.tags.items[i])}</dd></div>`;
  const check = (item) => html`<li>${rich(ctx, item)}</li>`;
  return caseSection({
    id: 'ca-s01',
    name: 'ca-context',
    body: html`${head(ctx, CONTEXT)}<div class="ca-grid ca-context__grid"><div class="ca-cell ca-context__about">${part(CONTEXT.brand)}${part(CONTEXT.brief)}${part(CONTEXT.missing)}<div>${k(ctx, CONTEXT.tags.label)}<dl class="ca-key">${Object.keys(levels).map(key)}</dl></div></div>
<div class="ca-cell">${k(ctx, CONTEXT.checked.label)}<ol class="ca-checked">${CONTEXT.checked.items.map(check)}</ol><p class="ca-context__note">${t(CONTEXT.note)}</p></div></div>`,
  });
}

/** Overall assessment: the verdict, and a score per area whose bar leads to its section. */
export function assessment(ctx) {
  const { t } = ctx;
  const { scale } = ASSESSMENT;
  const bar = (item) => html`<a class="ca-bar" href="#ca-${item.target}" data-score="${item.score}" data-js="ca-goto"><span>${t(item.area)}</span><b>${item.score}/10</b><i></i></a>`;
  return caseSection({
    id: 'ca-s02',
    tone: 'stone',
    name: 'ca-assess',
    body: html`${head(ctx, ASSESSMENT)}<div class="ca-grid ca-assess__grid"><div class="ca-cell ca-assess__text"><p class="ca-assess__verdict">${t(ASSESSMENT.verdict)}</p>${ASSESSMENT.text.map((text) => html`<p>${t(text)}</p>`)}<p class="ca-assess__end">${t(ASSESSMENT.conclusion)}</p></div>
<div class="ca-cell"><p class="ca-assess__head"><span>${t(scale.label)}</span><span class="ca-red">${t(scale.hint)}</span></p><p class="ca-assess__note">${rich(ctx, scale.note)}</p>${ASSESSMENT.areas.map(bar)}</div></div>`,
  });
}

/** What already works: the foundation to keep, as chips tagged GOOD for the filter. */
export function works(ctx) {
  return caseSection({
    id: 'ca-s03',
    name: 'ca-works',
    body: html`${head(ctx, WORKS)}<ul class="ca-chips">${WORKS.items.map((item) => html`<li data-sev="good">${ctx.t(item)}</li>`)}</ul>`,
  });
}
