// E-commerce UX Audit case page, sections 10 to 12: trust and repeat purchases, the first screen and the structure,
// the tone switch and the music.

import { html } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { structure as STRUCTURE, trust as TRUST } from '../../../data/cases/coffee-audit/trust.mjs';
import { tone as TONE } from '../../../data/cases/coffee-audit/tone.mjs';
import { finding, findings, head, k, notes, rich, shot, should } from './common.mjs';

/** A screenshot beside its "Should be" (as in sections 07 to 09). */
function pair(ctx, data, mock) {
  const name = `ca-m-${data.shot.file.replace(/\.\w+$/, '')}`;
  return html`<div class="ca-grid ca-pair">${shot(ctx, { ...data.shot, name })}<div class="ca-fix">${should(ctx, data.fix)}${mock}${notes(ctx, data.fix.notes)}</div></div>`;
}

export function trust(ctx) {
  const { t } = ctx;
  const [first, second] = TRUST.columns;
  return caseSection({
    id: 'ca-s10',
    tone: 'surface',
    name: 'ca-trust',
    body: html`${head(ctx, TRUST)}<div class="ca-cards ca-trust__grid"><p class="ca-k">${t(first)}</p><p class="ca-k">${t(second)}</p>${TRUST.findings.map((item) => finding(ctx, item))}</div>
<div class="ca-ink ca-times"><p>${TRUST.box.times}</p>${TRUST.box.texts.map((text) => html`<p>${rich(ctx, text)}</p>`)}</div>`,
  });
}

function heroMock(ctx) {
  const [menu, tools, title, line, choose, pick, ...facts] = STRUCTURE.fix.mock.map(ctx.t);
  return html`<div class="ca-dark"><p class="ca-dark__bar"><span>${menu}</span><span>${tools}</span></p><p class="ca-dark__title">${title}</p><p class="ca-dark__small">${line}</p><p class="ca-dark__buttons"><span>${choose}</span><span>${pick}</span></p><p class="ca-dark__facts">${facts.map((fact) => html`<span>${fact}</span>`)}</p></div>`;
}

export function structure(ctx) {
  return caseSection({
    id: 'ca-s11',
    name: 'ca-structure',
    body: html`${head(ctx, STRUCTURE)}${pair(ctx, STRUCTURE, heroMock(ctx))}
${findings(ctx, STRUCTURE.findings, 'ca-structure__cards')}`,
  });
}

function toneMock(ctx) {
  const [switcher, title, button, joke] = TONE.fix.mock;
  return html`<div class="ca-dark"><p class="ca-dark__switch"><span>${rich(ctx, switcher)}</span></p><p class="ca-dark__title">${ctx.t(title)}</p><p class="ca-dark__buttons"><span>${ctx.t(button)}</span><span class="ca-dark__small">${ctx.t(joke)}</span></p></div>`;
}

function verdict(ctx) {
  const { t } = ctx;
  const [lead, ...rest] = TONE.verdict;
  const score = (item) => html`<div><p class="ca-k">${t(item.label)}</p><p class="t-display">${item.value}</p></div>`;
  return html`<div class="ca-grid ca-tone__verdict"><div class="ca-cell"><p class="ca-tone__lead">${t(lead)}</p>${rest.map((text) => html`<p>${t(text)}</p>`)}</div><div class="ca-tone__scores">${TONE.scores.map(score)}</div></div>`;
}

function switches(ctx) {
  const { t } = ctx;
  const { next, lists } = TONE;
  const list = (item) => html`<div class="ca-cell">${k(ctx, item.label)}<ul class="ca-tone__list">${item.items.map((text) => html`<li>${t(text)}</li>`)}</ul></div>`;
  return html`<div class="ca-cards ca-grid--on">${TONE.findings.map((item) => finding(ctx, item))}<div class="ca-tone__next">${k(ctx, next.label)}<ul class="ca-dots">${next.items.map((text) => html`<li>${t(text)}</li>`)}</ul></div></div>
<div class="ca-grid ca-grid--on ca-tone__lists">${lists.map(list)}</div>`;
}

export function tone(ctx) {
  const { t } = ctx;
  const { music } = TONE;
  return caseSection({
    id: 'ca-s12',
    tone: 'stone',
    name: 'ca-tone',
    body: html`${head(ctx, TONE)}${pair(ctx, TONE, toneMock(ctx))}
${verdict(ctx)}
${switches(ctx)}
<div class="ca-music"><h3 class="t-display" data-reveal>${t(music.title)}</h3><p>${t(music.lead)}</p></div>${findings(ctx, music.findings, 'ca-music__cards')}
<div class="ca-music__box">${music.box.map((text) => html`<p>${rich(ctx, text)}</p>`)}</div>`,
  });
}
