// The Privacy control of the footers: a button that looks like the home page's Privacy link. It opens a dialog,
// so it is a button, and it needs JavaScript, so it is hidden without it (like the theme switch).

import { html } from '../../build/lib/html.mjs';
import { privacy } from '../data/privacy.mjs';

/** props: t. */
export function privacyOpen({ t }) {
  return html`<button type="button" class="privacy-open u-js-only" data-js="privacy-open">${t(privacy.open)}</button>`;
}
