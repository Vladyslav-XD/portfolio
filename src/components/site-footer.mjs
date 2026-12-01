// Site footer: the name (a link home) and the place.

import { html } from '../../build/lib/html.mjs';
import { site, labels } from '../data/site.mjs';

export function siteFooter({ ctx }) {
  return html`<footer class="site-footer"><a class="site-footer__home t-display" href="${ctx.href('home')}">${site.brand}</a><span class="site-footer__place t-label">${ctx.t(labels.place)}</span></footer>`;
}
