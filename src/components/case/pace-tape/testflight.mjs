// Pace Tape case page, section 07: the TestFlight round. What the test found, how each fix was made, four screens
// before and after, the calls of the round (testflight-calls.mjs), the final screens in Figma and the launch.

import { html } from '../../../../build/lib/html.mjs';
import { caseHead, caseSection } from '../parts.mjs';
import { launch as LAUNCH, testflight as TESTFLIGHT } from '../../../data/cases/pace-tape/testflight.mjs';
import { label, picture } from './common.mjs';
import { roundCallsList } from './testflight-calls.mjs';

const number = (index) => String(index + 1).padStart(2, '0');

function findings(ctx) {
  const { t } = ctx;
  const list = ({ label: name, items }, tone) => html`<div class="pt-found">${label(ctx, name, `pt-found__label pt-found__label--${tone}`)}<ol class="pt-found__list">${items.map((item, index) => html`<li class="pt-found__item"><span class="pt-found__number t-label">${number(index)}</span><span>${t(item)}</span></li>`)}</ol></div>`;
  const step = (item, index) => html`<li class="pt-process__step"><span class="pt-process__number t-label">${number(index)}</span><span class="pt-process__text">${t(item)}</span></li>`;
  return html`<div class="pt-grid pt-grid--found">${list(TESTFLIGHT.bugs, 'red')}${list(TESTFLIGHT.ux, 'blue')}</div>
<ol class="pt-process">${TESTFLIGHT.process.map(step)}</ol>`;
}

function pairs(ctx) {
  const { t } = ctx;
  const shot = (file, alt, tag) => html`<figure class="pt-shot">${picture(ctx, { file: `${file}.jpg`, alt, name: `pt-shot__image pt-shot__image--${tag}` })}<span class="pt-shot__tag pt-shot__tag--${tag} t-label" aria-hidden="true">${t(TESTFLIGHT[tag])}</span></figure>`;
  const pair = (item) => html`<li class="pt-pairs__item"><div class="pt-pairs__shots">${shot(item.before, item.beforeAlt, 'build')}${shot(item.after, item.afterAlt, 'after')}</div><p class="pt-pairs__caption">${t(item.caption)}</p></li>`;
  return html`<h3 class="case-subtitle">${t(TESTFLIGHT.pairsTitle)}</h3>
<ul class="pt-pairs">${TESTFLIGHT.pairs.map(pair)}</ul>
<p class="case-note pt-pairs__note">${t(TESTFLIGHT.pairsNote)}</p>`;
}

function launch(ctx) {
  const { t } = ctx;
  const step = (item) => html`<li class="pt-launch__step"><p class="pt-launch__date t-label">${t(item.date)}</p><p class="pt-launch__text">${t(item.text)}</p></li>`;
  return html`<h3 class="case-subtitle">${t(LAUNCH.screensTitle)}</h3>
<figure class="pt-screens">${picture(ctx, { file: `${LAUNCH.screens.image}.jpg`, alt: LAUNCH.screens.alt, name: 'pt-screens__image' })}</figure>
<h3 class="case-subtitle">${t(LAUNCH.title)}</h3>
<ol class="pt-launch">${LAUNCH.steps.map(step)}</ol>`;
}

export function testflight(ctx) {
  const { t } = ctx;
  return caseSection({
    id: 'testflight',
    name: 'pt-testflight',
    body: html`${caseHead(ctx, TESTFLIGHT)}
${findings(ctx)}
${pairs(ctx)}
<h3 class="case-subtitle pt-testflight__calls">${t(TESTFLIGHT.callsTitle)}</h3>
<p class="case-note pt-testflight__hint">${t(TESTFLIGHT.callsHint)}</p>
${roundCallsList(ctx)}
${launch(ctx)}`,
  });
}
