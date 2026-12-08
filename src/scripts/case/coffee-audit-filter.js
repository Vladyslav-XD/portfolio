// The E-commerce UX Audit case page (src/components/case/coffee-audit/intro.mjs): the filter of findings, which fades
// every finding without the chosen tag and counts the rest, and the bars of section 02, which lead to their section
// below the header and the filter and light its label up for a moment.

const CALM = '(prefers-reduced-motion: reduce)';
/** The label of the section a bar led to stays lit this long (as on the legacy page). */
const LIT_MS = 1600;
/** The section lands this far below the header and the filter. */
const GAP = 8;

function filter(bar, signal) {
  const main = bar.closest('main');
  const total = main.querySelectorAll('[data-sev]').length;
  const count = bar.querySelector('[data-js="ca-count"]');
  const buttons = [...bar.querySelectorAll('[data-level]')];
  const choose = (level) => {
    if (level === 'all') main.removeAttribute('data-show');
    else main.setAttribute('data-show', level);
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.getAttribute('data-level') === level));
    const shown = level === 'all' ? total : main.querySelectorAll(`[data-sev="${level}"]`).length;
    count.textContent = level === 'all' ? `${shown} ${count.dataset.words}` : `${shown} ${count.dataset.of} ${total}`;
  };
  for (const button of buttons) button.addEventListener('click', () => choose(button.getAttribute('data-level')), { signal });
}

function light(section, signal) {
  const label = section.querySelector('.case-kicker');
  if (!label) return;
  label.setAttribute('data-lit', '');
  const timer = setTimeout(() => label.removeAttribute('data-lit'), LIT_MS);
  signal.addEventListener('abort', () => clearTimeout(timer));
}

function bars(signal) {
  const header = document.querySelector('.site-header');
  const bar = document.querySelector('[data-js="ca-filter"]');
  for (const link of document.querySelectorAll('[data-js="ca-goto"]')) {
    link.addEventListener('click', (event) => {
      const section = document.getElementById(link.hash.slice(1));
      if (!section || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const offset = (header ? header.offsetHeight : 0) + (bar ? bar.offsetHeight : 0) + GAP;
      const top = section.getBoundingClientRect().top + scrollY - offset;
      scrollTo({ top, behavior: matchMedia(CALM).matches ? 'auto' : 'smooth' });
      section.setAttribute('tabindex', '-1');
      section.focus({ preventScroll: true });
      light(section, signal);
    }, { signal });
  }
}

export function init({ signal }) {
  const bar = document.querySelector('[data-js="ca-filter"]');
  if (!bar) return;
  filter(bar, signal);
  bars(signal);
}
