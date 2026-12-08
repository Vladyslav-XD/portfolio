// Language Course Landing case page: sections 03 to 06, the landing page part by part. Each part is a framed
// screenshot or mock with its caption; under a mouse the frame lifts and its picture grows a little (CSS).

import { html } from '../../../../build/lib/html.mjs';
import { sections as SECTIONS } from '../../../data/cases/language-course/interface.mjs';
import { head, picture } from './common.mjs';
import { mock } from './mocks.mjs';

function part(ctx, item) {
  const shown = item.mock ? mock(ctx, item.mock, 'lc-part__zoomed') : picture(ctx, { file: item.image, alt: item.alt, name: 'lc-part__zoomed lc-part__image' });
  return html`<figure class="lc-part" data-reveal>
<div class="lc-part__zoom">${shown}</div>
<figcaption class="lc-part__caption t-label">${ctx.t(item.caption)}</figcaption>
</figure>`;
}

function section(ctx, item) {
  return html`<section class="case-section case-section--${item.tone} lc-section">
<div class="lc-wrap">
${head(ctx, item)}
${item.parts.map((entry) => part(ctx, entry))}
</div>
</section>`;
}

export const landing = (ctx) => html`${SECTIONS.map((item) => html`${section(ctx, item)}\n`)}`;
