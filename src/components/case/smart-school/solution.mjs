// IT Smart School case page: 06 The solution (the dashboard with its three features, the calendar and the journal
// each beside its text, the messenger in its two themes) and 07 Colours and typeface.

import { html, attrs } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { solution as SOLUTION, type as TYPE } from '../../../data/cases/smart-school/solution.mjs';
import { chips, head, label, langOf, picture } from './common.mjs';

/** A: the dashboard, the centrepiece, and the three features under it. */
function dashboard(ctx) {
  const { t } = ctx;
  const { dashboard: part } = SOLUTION;
  const feature = (item) => html`<li class="ss-cell ss-feature"><h3 class="ss-feature__title t-display">${t(item.title)}</h3><p class="ss-feature__text">${t(item.text)}</p></li>`;
  return html`<figure class="ss-shot">${picture(ctx, { ...part, name: 'ss-shot__image' })}<figcaption class="ss-shot__caption t-label"><span${attrs({ class: 'ss-shot__label', lang: langOf(ctx, part.label) })}>${t(part.label)}</span><span class="ss-shot__text">${t(part.caption)}</span></figcaption></figure>
<ul class="ss-grid ss-features">${part.features.map(feature)}</ul>`;
}

/** B and C: a text beside a screen. K5: the dark yellow label of C is ink on a yellow mark. */
function row(ctx, item) {
  const { t } = ctx;
  return html`<div class="ss-row">
<div>${label(ctx, item.label, `ss-label--${item.tone}`)}<h3 class="ss-row__title t-display">${t(item.title)}</h3><p class="ss-row__text">${t(item.text)}</p>${chips(ctx, item.chips, 'ss-chips--row')}</div>
<div class="ss-row__frame">${picture(ctx, { ...item.picture, name: 'ss-row__image' })}</div>
</div>`;
}

/** D: the messenger, the same screen in the light theme and in the dark one. */
function messenger(ctx) {
  const { t } = ctx;
  const { messenger: part } = SOLUTION;
  const theme = (item) => html`<figure class="ss-theme ss-theme--${item.key}">${picture(ctx, { ...item, name: 'ss-theme__image' })}<figcaption${attrs({ class: 'ss-theme__caption t-label', lang: langOf(ctx, item.caption) })}>${t(item.caption)}</figcaption></figure>`;
  return html`<div class="ss-themes">
${label(ctx, part.label, 'ss-label--red')}<h3 class="ss-themes__title t-display">${t(part.title)}</h3><p class="ss-themes__text">${t(part.text)}</p>
<div class="ss-grid ss-themes__grid">${part.themes.map(theme)}</div>
</div>`;
}

export function solution(ctx) {
  return caseSection({
    tone: 'surface',
    name: 'ss-solution',
    body: html`${head(ctx, SOLUTION)}
<p class="ss-lead">${ctx.t(SOLUTION.lead)}</p>
${dashboard(ctx)}
${SOLUTION.rows.map((item) => html`${row(ctx, item)}\n`)}${messenger(ctx)}`,
  });
}

/** 07: the typeface with its four weights, and the product's palette. K5: the codes on the blue and on the orange
    are black. */
export function type(ctx) {
  const { t } = ctx;
  const weight = (item) => html`<li class="ss-cell ss-weight"><span class="ss-weight__sample ss-weight__sample--${item.key}">${TYPE.specimen}</span><span${attrs({ class: 'ss-weight__name t-label', lang: langOf(ctx, item.name) })}>${t(item.name)}</span></li>`;
  const swatch = (item) => html`<li class="ss-swatch ss-swatch--${item.key} t-label">${item.hex}</li>`;
  return caseSection({
    name: 'ss-type',
    body: html`<p${attrs({ class: 'case-kicker t-label', lang: langOf(ctx, TYPE.kicker) })}>${t(TYPE.kicker)}</p>
<div class="ss-grid ss-type__grid">
<div class="ss-cell ss-type__cell"><h2 class="ss-type__title t-display">${t(TYPE.title)}</h2><p class="ss-type__text">${t(TYPE.text)}</p><ul class="ss-grid ss-weights">${TYPE.weights.map(weight)}</ul></div>
<div class="ss-cell ss-type__cell">${label(ctx, TYPE.paletteLabel, 'ss-label--muted')}<ul class="ss-grid ss-palette">${TYPE.palette.map(swatch)}</ul><p class="ss-type__note">${t(TYPE.paletteNote)}</p></div>
</div>`,
  });
}
