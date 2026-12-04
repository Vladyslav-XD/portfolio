// Let's Talk: the dialog that turns a short form into an email in the visitor's own mail app. Step 1 asks for a
// name and an email, step 2 for the idea and a budget; the last step can open the email again, copy its text or
// go to WhatsApp. Every "Let's Talk" button and link of the page opens it, and so does an address that ends
// with #cta or #talk. Nothing is sent to a server.

import { compose, isEmail } from '../talk/compose.js';

const FOCUS_AFTER_MS = 60;
const HASH_AFTER_MS = 350;
const COPIED_MS = 2000;
const HASHES = ['#cta', '#talk'];
const part = (dialog, name) => dialog.querySelector(`[data-js="talk-${name}"]`);

/** The fields with their checks. A field without a check has no error line. */
function readForm(dialog) {
  const field = (name, valid) => ({ input: part(dialog, name), error: part(dialog, `${name}-error`), valid });
  return {
    name: field('name', (value) => Boolean(value)),
    email: field('email', isEmail),
    company: field('company', null),
    idea: field('idea', (value) => Boolean(value)),
  };
}
const valueOf = (field) => field.input.value.trim();

/** An error shows a line under the field and ties it to the field, only while it is shown. */
function setError(field, bad) {
  field.input.toggleAttribute('aria-invalid', bad);
  if (bad) { field.input.setAttribute('aria-invalid', 'true'); field.input.setAttribute('aria-describedby', field.error.id); }
  else field.input.removeAttribute('aria-describedby');
  field.error.hidden = !bad;
}

/** Checks the given fields, marks the wrong ones and puts the cursor in the first of them. True when all are right. */
function check(fields) {
  const wrong = fields.filter((field) => !field.valid(valueOf(field)));
  for (const field of fields) setError(field, wrong.includes(field));
  if (wrong.length) wrong[0].input.focus();
  return !wrong.length;
}

function setStep(dialog, step) {
  for (const pane of dialog.querySelectorAll('[data-js="talk-pane"]')) pane.hidden = pane.dataset.pane !== String(step);
  const indicator = part(dialog, 'step');
  indicator.textContent = indicator.getAttribute(`data-step-${step}`);
  dialog.scrollTop = 0;
}

/** Budget chips: one at most; a second press takes the choice back. Returns a function that reads the choice. */
function budgets(dialog, signal) {
  const chips = [...dialog.querySelectorAll('[data-js="talk-budget"]')];
  for (const chip of chips) {
    chip.addEventListener('click', () => {
      const on = chip.getAttribute('aria-pressed') !== 'true';
      for (const other of chips) other.setAttribute('aria-pressed', String(other === chip && on));
    }, { signal });
  }
  return () => (chips.find((chip) => chip.getAttribute('aria-pressed') === 'true') || { dataset: { budget: '' } }).dataset.budget;
}

/** Puts a text on the clipboard. Where the browser does not let the page write to it, a selection is copied instead. */
async function copyText(dialog, text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (error) { /* the older way below */ }
  const area = document.createElement('textarea');
  area.value = text;
  area.readOnly = true;
  area.className = 'u-sr-only';
  dialog.append(area);
  area.select();
  let copied = false;
  try { copied = document.execCommand('copy'); } catch (error) { /* nothing was copied: the button says nothing */ }
  area.remove();
  return copied;
}

/** "Copy the message": the button says so for two seconds and a status line tells screen readers. */
function copyButton(dialog, message, signal) {
  const button = part(dialog, 'copy');
  const status = part(dialog, 'status');
  let timer = 0;
  button.addEventListener('click', async () => {
    if (!await copyText(dialog, message())) return;
    button.focus({ preventScroll: true });
    button.textContent = button.dataset.copied;
    status.textContent = button.dataset.copied;
    clearTimeout(timer);
    timer = setTimeout(() => { button.textContent = button.dataset.copy; status.textContent = ''; }, COPIED_MS);
  }, { signal });
}

/** Steps: Continue, Back, Send; Enter in a field of step 1 goes to the next field, then on. */
function steps({ dialog, form, later, signal }) {
  const budget = budgets(dialog, signal);
  let text = '';
  const first = [form.name.input, form.email.input, form.company.input];
  const next = () => {
    if (!check([form.name, form.email])) return;
    setStep(dialog, 2);
    later(() => form.idea.input.focus());
  };
  part(dialog, 'next').addEventListener('click', next, { signal });
  first.forEach((input, index) => input.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || event.isComposing) return;
    event.preventDefault();
    if (first[index + 1]) first[index + 1].focus();
    else next();
  }, { signal }));
  part(dialog, 'back').addEventListener('click', () => { setStep(dialog, 1); later(() => form.name.input.focus()); }, { signal });
  part(dialog, 'send').addEventListener('click', () => {
    if (!check([form.idea])) return;
    const letter = compose({ name: valueOf(form.name), email: valueOf(form.email), company: valueOf(form.company), budget: budget(), idea: valueOf(form.idea) });
    text = letter.text;
    part(dialog, 'again').href = letter.mailto;
    location.href = letter.mailto;
    setStep(dialog, 'done');
    later(() => part(dialog, 'done').focus({ preventScroll: true }));
  }, { signal });
  copyButton(dialog, () => text, signal);
}

/** A button, or a link of this page to #cta or #talk, that opens the dialog. */
function openerOf(event) {
  const hit = event.target instanceof Element ? event.target.closest('[data-js="talk-open"], a[href*="#"]') : null;
  if (!hit || hit.matches('[data-js="talk-open"]')) return hit;
  const url = new URL(hit.href, location.href);
  return url.pathname === location.pathname && HASHES.includes(url.hash) ? hit : null;
}

export function init({ signal }) {
  const dialog = document.querySelector('[data-js="talk"]');
  if (!dialog) return;
  const form = readForm(dialog);
  const checked = [form.name, form.email, form.idea];
  const later = (run, ms = FOCUS_AFTER_MS) => setTimeout(() => { if (!signal.aborted) run(); }, ms);
  let opener = null;

  const open = (from) => {
    opener = from;
    for (const field of checked) setError(field, false);
    if (!dialog.open) dialog.showModal();
    setStep(dialog, 1);
    later(() => form.name.input.focus());
  };
  // An error goes away as soon as the field is right again.
  for (const field of checked) field.input.addEventListener('input', () => { if (!field.error.hidden && field.valid(valueOf(field))) setError(field, false); }, { signal });
  steps({ dialog, form, later, signal });

  document.addEventListener('click', (event) => {
    const from = openerOf(event);
    if (!from) return;
    event.preventDefault();
    open(from);
  }, { signal });
  part(dialog, 'close').addEventListener('click', () => dialog.close(), { signal });
  // A click on the dark ground around the dialog closes it.
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); }, { signal });
  dialog.addEventListener('close', () => {
    if (opener && opener.isConnected && opener.getClientRects().length) opener.focus({ preventScroll: true });
  }, { signal });
  if (HASHES.includes(location.hash)) later(() => open(null), HASH_AFTER_MS);
}
