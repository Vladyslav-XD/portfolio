// 404: "Restore balance" is a link to the home page. With motion allowed, the blocks first settle
// into a tidy stack (CSS, on data-state="restored"), the message changes, and then the link is followed.

const SETTLE_MS = 1400;

function isPlainClick(event) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

export function init({ signal }) {
  const stage = document.querySelector('[data-js="balance"]');
  if (!stage) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  stage.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest('[data-js="balance-restore"]') : null;
    if (!link || still.matches || !isPlainClick(event)) return;
    event.preventDefault();
    if (stage.getAttribute('data-state') === 'restored') return;
    stage.setAttribute('data-state', 'restored');
    for (const line of stage.querySelectorAll('[data-js="balance-idle"]')) line.hidden = true;
    for (const line of stage.querySelectorAll('[data-js="balance-done"]')) line.hidden = false;
    const timer = setTimeout(() => { location.href = link.href; }, SETTLE_MS);
    signal.addEventListener('abort', () => clearTimeout(timer));
  }, { signal });
}
