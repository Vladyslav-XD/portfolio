// Site footer: the name (a link home), then the Privacy control and the place, side by side.

import { html } from '../../build/lib/html.mjs';
import { site, labels } from '../data/site.mjs';
import { privacyOpen } from './privacy-open.mjs';

export function siteFooter({ ctx }) {
  return html`<footer class="site-footer"><a class="site-footer__home t-display t-name" href="${ctx.href('home')}">${site.brand}</a><div class="site-footer__end">${privacyOpen({ t: ctx.t })}<span class="site-footer__place t-label">${ctx.t(labels.place)}</span></div></footer>`;
}
