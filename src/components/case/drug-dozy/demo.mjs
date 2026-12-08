// Drug Dozy case page: 06 Interactive prototype. The device (its window, four compartments, the confirmation and the
// manual override) beside the controls, what the AI sees, the last event, the caregiver and the log; then five
// scenario hints. The markup is the demo's first state: the page's script (src/scripts/case/drug-dozy-demo.js) runs
// the state machine and keeps it up to date. Without the script the page shows that state and no controls.

import { html, attrs } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { english, head, langOf } from './common.mjs';
import { demo, SCREENS, SLOTS, TEXTS } from '../../../data/cases/drug-dozy/demo.mjs';

const FIRST = 'EVENING';
const FIRST_EVENT = {
  schema_version: 'v1', event: 'IDLE', expected_slot: FIRST, opened_slot: null, time_delta_min: 0, open_count_last_10_min: 0,
  ai_result: '—', confidence: null, reason: '—', action: 'WAIT', fallback: false,
};

/** A compartment: a button the script enables (disabled while there is no script to answer it). */
function lid({ slot, time }) {
  const due = slot === FIRST;
  return html`<li><button${attrs({ type: 'button', class: 'dd-lid', 'data-slot': slot, 'data-look': due ? 'due' : 'rest', disabled: true })}><span class="dd-lid__dot dd-lid__dot--${slot.toLowerCase()}" aria-hidden="true"></span><span class="dd-lid__slot t-label">${slot}</span><span class="dd-lid__time t-display">${time}</span><span class="dd-lid__hint">${due ? TEXTS.due : TEXTS.other}</span></button></li>`;
}

function device() {
  const screen = SCREENS.IDLE;
  return html`<div class="dd-device">
<p class="dd-device__top"><span class="dd-device__name t-display">${TEXTS.device}</span><span class="dd-device__clock t-label"><span data-js="dd-clock">${SLOTS[2].time}</span> <span>${TEXTS.expected}</span> <span data-js="dd-expected">${FIRST}</span></span></p>
<div class="dd-device__window">
<div class="dd-led"><span class="dd-led__ring" data-js="dd-ring"></span><span class="dd-led__icon t-label" data-js="dd-icon">${screen.icon}</span></div>
<div aria-live="polite"><p class="dd-device__main t-display" data-js="dd-main">${screen.main}</p><p class="dd-device__sub" data-js="dd-sub">${screen.sub}</p></div>
<div class="dd-conf" data-js="dd-conf" hidden><p class="dd-conf__top t-label"><span>${TEXTS.confidence} <span data-js="dd-conf-result">analyzing</span></span><span class="dd-conf__pct" data-js="dd-conf-pct">0%</span></p><div class="dd-conf__track"><div class="dd-conf__bar" data-js="dd-conf-bar"></div></div><p class="dd-conf__reason t-label">${TEXTS.reason} <span data-js="dd-conf-reason">—</span></p></div>
</div>
<ul class="dd-device__lids">${SLOTS.map(lid)}</ul>
<div class="dd-confirm" data-js="dd-confirm" hidden><button type="button" class="dd-confirm__yes" data-act="yes">${TEXTS.yes}</button><button type="button" class="dd-confirm__no" data-act="no">${TEXTS.cancel}</button></div>
<button type="button" class="dd-manual u-js-only" data-act="manual">${TEXTS.manual}</button>
</div>`;
}

function controls() {
  const control = (act, text, tone) => html`<button type="button" class="dd-control dd-control--${tone}" data-act="${act}"${act === 'offline' ? html` data-js="dd-offline"` : null}>${text}</button>`;
  const slot = ({ slot }) => html`<button${attrs({ type: 'button', class: 'dd-slot', 'data-act': 'slot', 'data-slot': slot, 'aria-pressed': String(slot === FIRST) })}>${slot}</button>`;
  return html`<div class="dd-panel u-js-only">
<p class="dd-panel__label t-label">${TEXTS.controls}</p>
<div class="dd-controls">${control('remind', TEXTS.remind, 'yellow')}${control('ignore', TEXTS.ignore, 'red')}${control('offline', TEXTS.online, 'rule')}${control('reset', TEXTS.reset, 'rule')}</div>
<div class="dd-slots"><span class="dd-slots__label">${TEXTS.active}</span>${SLOTS.map(slot)}</div>
</div>`;
}

function inputs() {
  const values = [FIRST, '—', '0', '0', 'false'];
  const value = (index) => (index < values.length ? html`<span data-js="dd-in">${values[index]}</span>` : html`<span class="dd-say--muted" data-js="dd-result"><span>analyzing</span></span>`);
  const item = (name, index) => html`<div class="dd-sees__item"><dt class="dd-sees__name">${name}</dt><dd class="dd-sees__value t-label">${value(index)}</dd></div>`;
  return html`<div class="dd-panel">
<p class="dd-panel__label t-label">${TEXTS.sees}</p>
<dl class="dd-sees">${TEXTS.inputs.map(item)}</dl>
</div>`;
}

function record() {
  return html`<div class="dd-event">
<p class="dd-event__top"><span class="dd-event__name t-label">${TEXTS.event}</span><span class="dd-event__live"><span class="dd-event__dot" aria-hidden="true"></span><span class="t-label">${TEXTS.live}</span></span></p>
<pre class="dd-event__json t-label" tabindex="0" role="region" aria-label="${TEXTS.event}" data-js="dd-json">${JSON.stringify(FIRST_EVENT, null, 2)}</pre>
</div>
<div class="dd-pair">
<div class="dd-care" data-js="dd-care" data-alerted="false"><p class="dd-care__label t-label">${TEXTS.caregiver}</p><p class="dd-care__state"><span class="dd-care__dot" aria-hidden="true"></span><span data-js="dd-care-text">${TEXTS.quiet}</span></p></div>
<div class="dd-log"><p class="dd-log__label t-label">${TEXTS.recent}</p><ul class="dd-log__list" data-js="dd-log"><li class="dd-log__entry"><span class="dd-log__time t-label">${TEXTS.noTime}</span><span class="dd-log__text dd-say--muted"><span>${TEXTS.noEvents}</span></span></li></ul></div>
</div>`;
}

export function liveDemo(ctx) {
  const hint = (item) => html`<li class="dd-hint dd-edge--${item.tone}"><p class="dd-hint__label dd-say--${item.tone} t-label"${langOf(ctx, item.label)}><span>${item.label}</span></p><p class="dd-hint__text">${ctx.t(item.text)}</p></li>`;
  return caseSection({
    id: 'demo',
    tone: 'paper',
    name: 'dd-demo',
    body: html`${head(ctx, demo)}
<div class="dd-safe" data-js="dd-safe"${english(ctx)} hidden><span class="dd-safe__dot" aria-hidden="true"></span><p class="dd-safe__text"><b>${TEXTS.safe.name}</b> ${TEXTS.safe.text}</p></div>
<div class="dd-demo__grid" data-js="dd-demo" data-state="IDLE"${english(ctx)}>
${device()}
<div class="dd-demo__side">
${controls()}
${inputs()}
${record()}
</div>
</div>
<ul class="dd-hints">${demo.hints.map(hint)}</ul>`,
  });
}
