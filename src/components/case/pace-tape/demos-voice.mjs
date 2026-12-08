// Section 06, the demos of the type call and the voice call. Type: the same pace in proportional and in tabular
// digits while the page's script counts it up (at most 5 s), and the app's heading in English and in Ukrainian.
// Voice: the ticker band of the app, an endless loop or one joke per screen; the joke follows the run pace.

import { html, attrs } from '../../../../build/lib/html.mjs';
import { demos as DEMOS } from '../../../data/cases/pace-tape/decisions.mjs';
import { demoBox, toggle } from './demo-parts.mjs';
import { english } from './demos.mjs';

/** The pace the counter shows first (and keeps under reduced motion, as on the legacy page), and the run pace of
    the ticker at first (285 s = 4:45 /km). */
const START = '4:41';
export const RUN_PACE = 285;
const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

/** A text in one of the app's languages: marked with it when the page is in the other one. */
const inLanguage = (ctx, code) => attrs({ lang: ctx.lang === code ? null : code });

export function type(ctx) {
  const { t } = ctx;
  const { proportional, tabular, unit, languages, fonts } = DEMOS.type;
  const digits = (name) => html`<p class="pt-digits pt-digits--${name}"${english(ctx)}><span data-js="pt-count">${START}</span><span class="pt-digits__unit">${unit}</span></p>`;
  const codes = languages.map(({ code }) => ({ en: code, uk: code }));
  const shown = (entry, index) => html`<div class="pt-type__text pt-show-${index ? 'b' : 'a'}"${inLanguage(ctx, entry.code.toLowerCase())}><p class="pt-type__head">${entry.head}</p><p class="pt-type__ui">${entry.ui}</p></div>`;
  return demoBox({
    name: 'pt-type',
    choice: 'a',
    body: html`<div class="pt-type__digits"><p class="pt-type__label pt-type__label--rejected t-label">${t(proportional)}</p>${digits('proportional')}<p class="pt-type__label t-label">${t(tabular)}</p>${digits('tabular')}</div>
<div class="pt-type__languages">${toggle(ctx, codes, 'a')}${languages.map(shown)}<p class="pt-type__fonts t-label">${fonts}</p></div>`,
  });
}

function ticker(ctx) {
  const { loop, fast, slogan } = DEMOS.voice;
  const run = loop.repeat(4);
  return html`<div class="pt-ticker"${english(ctx)}>
<div class="pt-band pt-show-a"><div class="pt-band__loop"><span>${run}</span><span aria-hidden="true">${run}</span></div></div>
<div class="pt-band pt-band--once pt-show-b" data-js="pt-band"><div class="pt-band__once"><span class="pt-band__slogan">${slogan}</span><span class="pt-band__fast">${fast}</span></div></div>
</div>`;
}

export function voice(ctx) {
  const { t } = ctx;
  const { options, pace, paceName, replay, written, english: line, literal, written2 } = DEMOS.voice;
  return demoBox({
    name: 'pt-voice',
    choice: 'b',
    body: html`${toggle(ctx, options)}
${ticker(ctx)}
<div class="pt-voice__controls pt-show-b u-js-only"><p class="pt-voice__pace t-label"><span>${t(pace)}</span><span class="pt-voice__value" data-js="pt-pace">${clock(RUN_PACE)} /km</span></p><input class="pt-voice__range" type="range" min="150" max="400" step="5" value="${RUN_PACE}" aria-label="${t(paceName)}"><button class="pt-voice__replay t-label" type="button">${t(replay)}</button></div>
<div class="pt-voice__written"><p class="pt-voice__label t-label">${t(written)}</p><p class="pt-voice__line"${english(ctx)}>${line}</p><p class="pt-voice__line pt-voice__line--struck"${inLanguage(ctx, 'uk')}>${literal}</p><p class="pt-voice__line"${inLanguage(ctx, 'uk')}><span class="pt-voice__mark">${written2}</span></p></div>`,
  });
}
