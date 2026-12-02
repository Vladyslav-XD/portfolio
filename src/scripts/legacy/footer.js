// A Privacy control in the footer of every legacy page, at the start of its place line (the home page has its own,
// #vf-privacy-open, and keeps it). The legacy runtime renders and swaps footers whenever it likes, so every footer
// that appears without one gets one. Its two texts ride along in data-en / data-ua, which the legacy language
// switch reads. Delete with the last legacy page (rebuild step 4).

import { privacyOpen } from '../../components/privacy-open.mjs';
import { privacy } from '../../data/privacy.mjs';
import { render, textPicker } from '../consent/kit.js';

const HAS_ONE = '[data-js="privacy-open"], #vf-privacy-open';

function place() {
  for (const footer of document.querySelectorAll('footer')) {
    // The legacy runtime keeps the page's markup inside <x-dc> as a hidden template.
    const where = footer.lastElementChild;
    if (footer.closest('x-dc') || footer.querySelector(HAS_ONE) || !where) continue;
    const extra = { 'data-en': privacy.open.en, 'data-ua': privacy.open.uk };
    where.prepend(render(privacyOpen({ t: textPicker(), inline: true, extra })));
  }
}

/** Called once the kit's style sheet applies, so the control never shows unstyled. */
export function addPrivacyControls() {
  place();
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; place(); });
  }).observe(document.body, { childList: true, subtree: true });
}
