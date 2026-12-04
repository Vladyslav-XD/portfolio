// Phones: a tap on a service tile or on "Principles I work by" opens a sheet from the bottom of the screen. It is
// not modal: the page behind it still scrolls. A service shows its number, name and description in the tile's
// colours (the texts are read from the tile); the principles come one by one, with "Next principle".
// Escape and Close shut it and return focus to the button that opened it.

import { principles } from '../../data/principles.mjs';

/** The sheet slides in for this long; focus moves into it after. */
const SLIDE_MS = 320;

function parts(sheet) {
  const part = (name) => sheet.querySelector(`[data-js="hero-sheet-${name}"]`);
  return { sheet, number: part('number'), title: part('title'), text: part('text'), next: part('next'), close: part('close') };
}

function serviceOf(button) {
  const tile = button.closest('[data-js="hero-block"]');
  return {
    kind: 'service',
    colour: button.dataset.colour,
    number: tile.querySelector('[data-js="hero-service-number"]').textContent,
    title: tile.querySelector('[data-js="hero-service-title"]').dataset.name,
    text: tile.querySelector('[data-js="hero-service-description"]').textContent,
  };
}

function principleAt(index, sheet) {
  const { text, author, source } = principles[index % principles.length];
  return { kind: 'principles', colour: 'principles', number: sheet.dataset.labelPrinciples, title: `“${text}”`, text: [author, source].filter(Boolean).join(' · ') };
}

function fill(view, content) {
  const { sheet } = view;
  sheet.setAttribute('data-colour', content.colour);
  sheet.setAttribute('aria-label', content.kind === 'principles' ? sheet.dataset.namePrinciples : sheet.dataset.nameService);
  view.number.textContent = content.number;
  view.title.textContent = content.title;
  view.text.textContent = content.text;
  view.next.hidden = content.kind !== 'principles';
}

export function init({ signal }) {
  const sheet = document.querySelector('[data-js="hero-sheet"]');
  if (!sheet) return;
  const view = parts(sheet);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let opener = null;
  let index = 0;
  let timer = 0;

  const open = (content, from) => {
    if (from) opener = from;
    fill(view, content);
    if (!sheet.inert) return;
    sheet.inert = false;
    sheet.setAttribute('data-open', '');
    clearTimeout(timer);
    timer = setTimeout(() => (content.kind === 'principles' ? view.next : view.close).focus({ preventScroll: true }), still.matches ? 0 : SLIDE_MS);
  };
  const shut = () => {
    if (sheet.inert) return;
    clearTimeout(timer);
    sheet.removeAttribute('data-open');
    sheet.inert = true;
    if (opener) opener.focus({ preventScroll: true });
  };

  for (const button of document.querySelectorAll('[data-js="hero-service"]')) button.addEventListener('click', () => open(serviceOf(button), button), { signal });
  const principlesButton = document.querySelector('[data-js="hero-principles"]');
  if (principlesButton) principlesButton.addEventListener('click', () => open(principleAt(index, sheet), principlesButton), { signal });
  view.next.addEventListener('click', () => { index += 1; open(principleAt(index, sheet), null); }, { signal });
  view.close.addEventListener('click', shut, { signal });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') shut(); }, { signal });
  signal.addEventListener('abort', () => clearTimeout(timer));
}
