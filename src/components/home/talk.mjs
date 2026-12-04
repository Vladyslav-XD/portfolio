// Let's Talk: a dialog in two steps (contact details, then the idea and a budget) that writes an email in the
// visitor's own mail app; the last step offers to open the email again, to copy its text, or WhatsApp
// (features/talk.js). On phones it is a full-screen sheet.

import { html, attrs, lines } from '../../../build/lib/html.mjs';
import { contact } from '../../data/contact.mjs';
import { talk } from '../../data/talk.mjs';
import { arrow } from '../arrow.mjs';

/** A label, its field and, for a required field, the error line that the script shows under it. */
function field({ t }, name, control) {
  const id = `talk-${name}`;
  const entry = talk.fields[name];
  const input = attrs({ class: 'talk__input', id, 'data-js': `talk-${name}`, required: Boolean(entry.error), ...control });
  const error = entry.error ? html`<p class="talk__error" id="${id}-error" hidden data-js="talk-${name}-error"><span class="talk__bang t-label" aria-hidden="true">!</span><span>${t(entry.error)}</span></p>` : null;
  const tag = name === 'idea' ? html`<textarea${input}></textarea>` : html`<input${input}>`;
  return html`<label class="talk__label t-label" for="${id}">${t(entry.label)}</label>${tag}${error}`;
}

function contactPane(ctx) {
  const { t } = ctx;
  return html`<div class="talk__pane" data-js="talk-pane" data-pane="1"><h3 class="talk__title t-display">${t(talk.details)}</h3>${field(ctx, 'name', { type: 'text', autocomplete: 'name', enterkeyhint: 'next' })}${field(ctx, 'email', { type: 'email', autocomplete: 'email', inputmode: 'email', enterkeyhint: 'next' })}${field(ctx, 'company', { type: 'text', autocomplete: 'organization', enterkeyhint: 'next' })}<button type="button" class="talk__go talk__go--next" data-js="talk-next">${t(talk.next)} ${arrow('→')}</button></div>`;
}

function ideaPane(ctx) {
  const { t } = ctx;
  const budgets = talk.budgets.map((budget) => html`<button type="button" class="talk__budget t-label" aria-pressed="false" data-js="talk-budget" data-budget="${budget.value}">${budget.label ? t(budget.label) : budget.value}</button>`);
  return html`<div class="talk__pane" hidden data-js="talk-pane" data-pane="2"><h3 class="talk__title t-display">${t(talk.idea)}</h3>${field(ctx, 'idea', { rows: 3 })}<p class="talk__label talk__label--budget t-label" id="talk-budget">${t(talk.budget)}</p><div class="talk__budgets" role="group" aria-labelledby="talk-budget">${budgets}</div><div class="talk__actions"><button type="button" class="talk__back" data-js="talk-back">${arrow('←')} ${t(talk.back)}</button><button type="button" class="talk__go talk__go--send" data-js="talk-send">${t(talk.send)} ${arrow('→')}</button></div></div>`;
}

function donePane({ t }) {
  const { done } = talk;
  const copy = attrs({ type: 'button', class: 'talk__copy', 'data-js': 'talk-copy', 'data-copy': t(done.copy), 'data-copied': t(done.copied) });
  return html`<div class="talk__pane talk__pane--done" hidden data-js="talk-pane" data-pane="done"><p class="talk__done t-display" tabindex="-1" data-js="talk-done">${t(done.title)}</p><p class="talk__sent">${t(done.text)}</p><div class="talk__last"><a class="talk__go talk__go--again" href="mailto:${contact.email}" data-js="talk-again">${t(done.again)}</a><button${copy}>${t(done.copy)}</button><a class="talk__whatsapp" href="${contact.whatsapp}" target="_blank" rel="noopener noreferrer">${t(done.whatsapp)} ${arrow('→')}</a></div><span class="u-sr-only" role="status" data-js="talk-status"></span></div>`;
}

export function homeTalk(ctx) {
  const { t } = ctx;
  const step = attrs({ class: 'talk__step t-label', 'data-js': 'talk-step', 'data-step-1': t(talk.steps[1]), 'data-step-2': t(talk.steps[2]), 'data-step-done': t(talk.steps.done) });
  return html`<dialog class="talk" aria-label="${t(talk.name)}" data-js="talk">
<button type="button" class="talk__close" aria-label="${t(talk.close)}" data-js="talk-close">${arrow('✕')}</button>
<div class="talk__rail"><div><p${step}>${t(talk.steps[1])}</p><h2 class="talk__heading t-display">${lines(t(talk.heading))}</h2></div><p class="talk__contact t-label"><span>${contact.email}</span><span class="talk__dot" aria-hidden="true"> · </span><span class="talk__place">${t(talk.place)}</span></p></div>
<div class="talk__form">${contactPane(ctx)}${ideaPane(ctx)}${donePane(ctx)}</div>
</dialog>`;
}
