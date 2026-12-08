// The two persona cards of the Bookworm Community case page. When a card comes into view its bar fills and its avatar
// pulses once (the legacy avatars pulsed without end: WCAG 2.2.2). Without the script, or with reduced motion, the
// bars are full and nothing moves (bookworm-community-research.css).

const STILL = '(prefers-reduced-motion: reduce)';

export function init({ signal }) {
  const cards = [...document.querySelectorAll('[data-js="bw-persona"]')];
  if (!cards.length || !('IntersectionObserver' in window) || matchMedia(STILL).matches) return;
  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.setAttribute('data-fill', 'on');
      entry.target.setAttribute('data-seen', '');
      seen.unobserve(entry.target);
    }
  }, { threshold: 0.4 });
  for (const card of cards) {
    card.setAttribute('data-fill', 'off');
    // The pulse is played once: it is not played again when the mouse leaves the card.
    for (const type of ['animationend', 'animationcancel']) {
      card.addEventListener(type, (event) => {
        if (event.animationName === 'bw-pulse') card.removeAttribute('data-seen');
      }, { signal });
    }
    seen.observe(card);
  }
  signal.addEventListener('abort', () => seen.disconnect());
}
