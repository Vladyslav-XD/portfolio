// Selected Work. "All 14 projects" shows the rest of the list and hides it again. On phones the head of a row is a
// button that opens the row, one row at a time. On laptops a row opens on hover and on keyboard focus (CSS); a row
// without a case page has no link, so there it takes the focus itself. Rows in view rise into place as the page arrives.

const LAPTOP = '(min-width: 900px)';
const CALM = '(prefers-reduced-motion: reduce)';
// The rows come in for this long after the page starts; after it every row is simply there.
const ARRIVAL_MS = 1500;
const SWEEP_AFTER_MS = 400;

function setRow(row, open) {
  row.toggleAttribute('data-open', open);
  row.querySelector('[data-js="work-toggle"]').setAttribute('aria-expanded', String(open));
}

function onToggle(rows, row) {
  const open = !row.hasAttribute('data-open');
  for (const other of rows) if (other !== row && other.hasAttribute('data-open')) setRow(other, false);
  setRow(row, open);
  // A long row above may have closed: keep the tapped row where the finger is.
  const head = row.querySelector('[data-js="work-toggle"]');
  if (open && head.getBoundingClientRect().top < 0) head.scrollIntoView({ block: 'start' });
}

function showAll({ section, button, signal }) {
  const more = button.querySelector('[data-js="work-show-all-more"]');
  const less = button.querySelector('[data-js="work-show-all-less"]');
  const set = (all) => {
    section.toggleAttribute('data-all', all);
    button.setAttribute('aria-expanded', String(all));
    more.hidden = all;
    less.hidden = !all;
  };
  // A language switch hands over whether the whole list was shown (soft navigation, data-keep).
  set(section.hasAttribute('data-all'));
  button.addEventListener('click', () => {
    const all = !section.hasAttribute('data-all');
    set(all);
    // Focus was in a row that is hidden again: it goes back to the button.
    const focused = document.activeElement instanceof Element ? document.activeElement.closest('[data-extra]') : null;
    if (!all && focused) button.focus();
  }, { signal });
}

/**
 * On laptops the rows that are in view while the page arrives rise into place (CSS, data-arrive). Not with reduced
 * motion, and not when the page only changed its language in place (data-kept, navigation/keep-place.js).
 */
function arrive(rows, signal) {
  if (!matchMedia(LAPTOP).matches || matchMedia(CALM).matches || document.documentElement.hasAttribute('data-kept')) return;
  for (const row of rows) row.setAttribute('data-arrive', 'wait');
  const sweep = () => {
    for (const row of rows) {
      const box = row.getBoundingClientRect();
      if (row.getAttribute('data-arrive') === 'wait' && box.top < innerHeight * 0.92 && box.bottom > 0) row.setAttribute('data-arrive', 'in');
    }
  };
  sweep();
  addEventListener('scroll', sweep, { passive: true, signal });
  const timers = [setTimeout(sweep, SWEEP_AFTER_MS), setTimeout(() => { for (const row of rows) row.removeAttribute('data-arrive'); }, ARRIVAL_MS)];
  signal.addEventListener('abort', () => timers.forEach(clearTimeout));
}

export function init({ signal }) {
  const section = document.querySelector('[data-js="work"]');
  if (!section) return;
  const rows = [...section.querySelectorAll('[data-js="work-row"]')];
  for (const row of rows) {
    // A language switch hands over the row that was open (soft navigation, data-keep).
    setRow(row, row.hasAttribute('data-open'));
    row.querySelector('[data-js="work-toggle"]').addEventListener('click', () => onToggle(rows, row), { signal });
  }
  showAll({ section, button: section.querySelector('[data-js="work-show-all"]'), signal });
  arrive(rows, signal);

  const laptop = matchMedia(LAPTOP);
  const focusable = () => {
    for (const row of rows.filter((entry) => !entry.hasAttribute('data-clickable'))) {
      if (laptop.matches) row.tabIndex = 0;
      else row.removeAttribute('tabindex');
    }
  };
  focusable();
  laptop.addEventListener('change', focusable, { signal });
}
