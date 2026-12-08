// E-commerce UX Audit case page, sections 04 to 06: the six buyer scenarios, the buyer journey (a stage at a time)
// and the catalogue card (now, or as it should be). The views switch with src/scripts/case/coffee-audit-views.js;
// without a script the chosen one shows and the buttons are hidden.

import { html } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { card as CARD, journey as JOURNEY, scenarios as SCENARIOS } from '../../../data/cases/coffee-audit/choose.mjs';
import { findings, head, k, markList, notes, picture, sevTag } from './common.mjs';

/** The curve of the journey, drawn in a 700 × 300 box, and the stage shown first (04, the product page). */
const CURVE = '50,84 150,111 250,192 350,233 450,219 550,273 650,241';
const FIRST_STAGE = '3';

export function scenarios(ctx) {
  const { labels } = SCENARIOS;
  const items = SCENARIOS.items.map((item) => ({ ...item, parts: [labels.where, item.where, labels.fix, item.fix] }));
  return caseSection({
    id: 'ca-s04',
    tone: 'surface',
    name: 'ca-scen',
    body: html`${head(ctx, SCENARIOS)}${findings(ctx, items)}
<div class="ca-box"><p>${ctx.t(SCENARIOS.box.title)}</p><p>${ctx.t(SCENARIOS.box.text)}</p></div>`,
  });
}

/** One toggle button of a block that switches views. */
export const viewButton = (value, pressed, label) => html`<button type="button" data-view-of="${value}" aria-pressed="${pressed ? 'true' : 'false'}">${label}</button>`;

export function journey(ctx) {
  const { t } = ctx;
  const stage = (name, i) => viewButton(String(i), String(i) === FIRST_STAGE, t(name));
  const on = (i) => (String(i) === FIRST_STAGE ? html` data-on` : null);
  const panel = (item, i) => html`<div class="ca-stage" data-in="${i}"${on(i)}><div>${k(ctx, item.mood)}<h3${item.red ? html` class="ca-red"` : null}>${t(item.title)}</h3><p>${t(item.text)}</p></div><div>${k(ctx, item.label, ' ca-red')}<p>${t(item.obstacle)}</p></div></div>`;
  return caseSection({
    id: 'ca-s05',
    name: 'ca-journey',
    body: html`${head(ctx, JOURNEY)}<div class="ca-journey__box" data-js="ca-views" data-view="${FIRST_STAGE}">
<div class="ca-chart"><p class="ca-k">${t(JOURNEY.calm)}</p><p class="ca-k ca-red">${t(JOURNEY.leave)}</p><svg viewBox="0 0 700 300" preserveAspectRatio="none" aria-hidden="true"><polygon points="50,300 ${CURVE} 650,300"/><polyline points="${CURVE}"/></svg>${JOURNEY.stages.map((_, i) => html`<i data-in="${i}"${on(i)}></i>`)}</div>
<div class="ca-stages u-js-only">${JOURNEY.stages.map(stage)}</div>
${JOURNEY.panels.map(panel)}</div>`,
  });
}

function cardMock(ctx) {
  const { t } = ctx;
  const { mock } = CARD;
  const scale = (item) => html`<p class="ca-card__scale"><span>${t(item.label)}</span><i data-width="${item.width}"></i><span>${t(item.value)}</span></p>`;
  return html`<div class="ca-shop ca-card__mock" data-in="fix"><p class="ca-card__photo"><span>${t(mock.photo)}</span><span>${t(mock.roasted)}</span></p><p class="ca-card__name">${t(mock.name)}</p><p>${t(mock.line)}</p><p class="ca-card__chips">${mock.chips.map((chip) => html`<span>${t(chip)}</span>`)}</p>${mock.scales.map(scale)}<p class="ca-card__brew">${t(mock.brew)}</p><p class="ca-card__price"><b>${mock.price}</b><span>${t(mock.per)}</span></p><p class="ca-card__buy">${t(mock.button)}</p></div>`;
}

export function card(ctx) {
  const { t } = ctx;
  const [now, fix] = CARD.modes;
  return caseSection({
    id: 'ca-s06',
    tone: 'stone',
    name: 'ca-card',
    body: html`${head(ctx, CARD)}<div class="ca-grid ca-card__grid" data-js="ca-views" data-view="now">
<div class="ca-cell ca-card__left"><div class="ca-card__now" data-in="now" data-on><div class="ca-card__shot">${picture(ctx, { ...CARD.shot, name: 'ca-card__image' })}<span aria-hidden="true"><i>1</i><i>2</i><i>3</i></span></div><div>${k(ctx, CARD.marks.label)}${markList(ctx, CARD.marks.items)}</div></div>${cardMock(ctx)}</div>
<div class="ca-cell ca-card__right"><div class="ca-modes u-js-only">${viewButton('now', true, t(now))}${viewButton('fix', false, t(fix))}</div><div data-in="now" data-on><div data-sev="${CARD.now.sev}">${sevTag(ctx, CARD.now.sev)}<h3>${t(CARD.now.title)}</h3></div><ol class="ca-nums">${CARD.now.items.map((item) => html`<li>${t(item)}</li>`)}</ol></div><div data-in="fix"><h3>${t(CARD.fix.title)}</h3>${notes(ctx, CARD.fix.items)}</div><p class="ca-card__note">${t(CARD.note)}</p></div></div>`,
  });
}
