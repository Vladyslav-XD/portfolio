// Mocktail Finder case page: sections 05 (the user flow: two paths of boxes and arrows), 06 (the information
// architecture: three tabs and five screens) and 07 (nine key screens of version 1.1).

import { html } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { flow as FLOW, ia as IA, screens as SCREENS } from '../../../data/cases/mocktail-finder/product.mjs';
import { head, label, picture } from './common.mjs';

/** A row of boxes with arrows between them; from 900 px down it runs downwards and the arrows turn. */
function path(ctx, item) {
  const box = ({ look, text, small }) => html`<span class="mf-box mf-box--${look}${small ? ' mf-box--small' : ''}">${ctx.t(text)}</span>`;
  const step = (part) => (Array.isArray(part) ? html`<span class="mf-flow__choices">${part.map(box)}</span>` : box(part));
  const arrow = html`<span class="mf-flow__arrow" aria-hidden="true">→</span>`;
  return html`${label(ctx, item.label, 'mf-flow__label')}
<div class="mf-flow t-label">${item.steps.map((part, index) => html`${index ? arrow : null}${step(part)}`)}</div>`;
}

export function flow(ctx) {
  return caseSection({
    name: 'mf-flow-section',
    body: html`${head(ctx, FLOW)}
${FLOW.paths.map((item) => path(ctx, item))}`,
  });
}

export function ia(ctx) {
  const { t } = ctx;
  const tab = (item) => html`<li class="mf-tab mf-tab--${item.tone} t-display">${t(item.name)}</li>`;
  const screen = (item) => html`<li class="mf-cell mf-screen mf-screen--${item.top}"><h3 class="mf-screen__name t-display">${t(item.name)}</h3><p class="mf-cell__text">${t(item.text)}</p></li>`;
  return caseSection({
    tone: 'surface',
    name: 'mf-ia',
    body: html`${head(ctx, IA)}
${label(ctx, IA.tabsLabel, 'mf-ia__label')}
<ul class="mf-grid mf-grid--tabs">${IA.tabs.map(tab)}</ul>
${label(ctx, IA.screensLabel, 'mf-ia__label mf-ia__label--screens')}
<ul class="mf-grid mf-grid--five">${IA.screens.map(screen)}</ul>`,
  });
}

export function screens(ctx) {
  const shot = (item) => html`<figure class="mf-shot">${picture(ctx, { file: item.file, alt: item.alt, name: 'mf-shot__image' })}<figcaption class="mf-shot__caption t-label">${ctx.t(item.caption)}</figcaption></figure>`;
  return caseSection({
    name: 'mf-screens',
    body: html`${head(ctx, SCREENS)}
<div class="mf-grid mf-grid--shots">${SCREENS.shots.map(shot)}</div>`,
  });
}
