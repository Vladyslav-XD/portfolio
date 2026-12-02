// The Privacy control of the footers: a button that looks like the home page's Privacy link. It opens a dialog,
// so it is a button, and it needs JavaScript, so it is hidden without it (like the theme switch).

import { html, attrs } from '../../build/lib/html.mjs';
import { privacy } from '../data/privacy.mjs';

/**
 * props: t; inline: it sits inside the place line of a legacy footer, so it keeps its own distance to it;
 * extra: more attributes (the legacy pages add their data-en / data-ua texts).
 */
export function privacyOpen({ t, inline = false, extra = {} }) {
  return html`<button type="button" class="privacy-open${inline ? ' privacy-open--inline' : ''} u-js-only vf-kit" data-js="privacy-open"${attrs(extra)}>${t(privacy.open)}</button>`;
}
