// More about me. The section starts closed; its heading is the button that opens it to its real height (CSS) and
// closes it again. While it is closed its content is inert. A link to #about on this page, and an address that
// ends with #about, open it and bring it under the header. The bars of the charts start to grow when it opens.

const HEADER = 64;
const BARS_AFTER_MS = 140;
const SCROLL_AFTER_MS = 60;

function aboutLink(event) {
  const link = event.target instanceof Element ? event.target.closest('a[href$="#about"]') : null;
  return link && new URL(link.href, location.href).pathname === location.pathname ? link : null;
}

export function init({ signal }) {
  const section = document.querySelector('[data-js="about"]');
  if (!section) return;
  const toggle = section.querySelector('[data-js="about-toggle"]');
  const panel = section.querySelector('[data-js="about-panel"]');
  const charts = section.querySelector('[data-js="endurance"]');
  const later = (run, ms) => setTimeout(() => { if (!signal.aborted) run(); }, ms);

  const set = (open) => {
    // Focus does not stay inside a part that is closing.
    if (!open && panel.contains(document.activeElement)) toggle.focus({ preventScroll: true });
    section.toggleAttribute('data-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    panel.inert = !open;
    if (open && charts) later(() => charts.setAttribute('data-run', ''), BARS_AFTER_MS);
  };
  const reveal = () => {
    if (!section.hasAttribute('data-open')) set(true);
    later(() => scrollTo({ top: section.getBoundingClientRect().top + scrollY - HEADER, behavior: 'auto' }), SCROLL_AFTER_MS);
  };

  // A language switch hands over the state the section had (soft navigation, data-keep).
  set(section.hasAttribute('data-open'));
  toggle.addEventListener('click', () => set(!section.hasAttribute('data-open')), { signal });
  document.addEventListener('click', (event) => {
    if (!aboutLink(event)) return;
    event.preventDefault();
    reveal();
  }, { signal });
  if (location.hash === '#about') reveal();
}
