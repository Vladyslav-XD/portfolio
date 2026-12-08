// E-commerce UX Audit case page, section 13: the mobile walkthrough. Ten screens in three views: the screenshots as
// seen, a schematic with the issues in red, and how they should be. The views switch with
// src/scripts/case/coffee-audit-views.js; a schematic is an empty <i> that shows its frame of an SVG sprite
// (coffee-audit-mobile.css). Without a script the screenshots show and the buttons are hidden.

import { html } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { mobile as MOBILE } from '../../../data/cases/coffee-audit/mobile.mjs';
import { findings, head, k, picture } from './common.mjs';
import { viewButton } from './choose.mjs';

const VIEWS = ['real', 'schema', 'fix'];

export function mobile(ctx) {
  const { t } = ctx;
  const screen = (item) => html`<li>${picture(ctx, item)}<i></i><p><b>${t(item.title)}</b><span>${t(item.text)}</span><span>${t(item.fix)}</span><small>${t(item.reads)}</small></p></li>`;
  const rule = (item) => html`<div>${k(ctx, item.label)}${item.items ? html`<ul class="ca-dots">${item.items.map((text) => html`<li>${t(text)}</li>`)}</ul>` : html`<p>${t(item.text)}</p>`}</div>`;
  return caseSection({
    id: 'ca-s13',
    name: 'ca-mobile',
    body: html`${head(ctx, MOBILE)}<div class="ca-mobile__box" data-js="ca-views" data-view="real"><div class="ca-modes u-js-only">${MOBILE.modes.map((label, i) => viewButton(VIEWS[i], i === 0, t(label)))}</div>
<ol class="ca-screens">${MOBILE.screens.map(screen)}</ol></div>
${findings(ctx, MOBILE.findings, 'ca-mobile__cards')}
<div class="ca-grid ca-grid--on ca-mobile__rules">${MOBILE.rules.map(rule)}</div>`,
  });
}
