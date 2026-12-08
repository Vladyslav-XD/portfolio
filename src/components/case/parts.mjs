// Parts every case page shares: a section with its kicker, title and lead; a numbered list; the call to action band;
// the card of the next project. Their look is the legacy case pages' (src/styles/case/case.css). A case's own parts
// live in src/components/case/<id>/.

import { html, attrs } from '../../../build/lib/html.mjs';

/**
 * A section of a case page. tone: its ground (paper, surface, stone). name: the case's class for it. A title rises
 * into place when the page opens, as on the legacy pages (data-reveal; not with reduced motion).
 */
export function caseSection({ id, tone = 'paper', name, body }) {
  return html`<section${attrs({ class: `case-section case-section--${tone}${name ? ` ${name}` : ''}`, id })}>
${body}
</section>`;
}

/** The kicker, the title (h2) and the lead paragraph of a section; the lead is optional. */
export function caseHead(ctx, { kicker, title, lead }) {
  const { t } = ctx;
  return html`<p class="case-kicker t-label">${t(kicker)}</p>
<h2 class="case-title t-display" data-reveal>${t(title)}</h2>
${lead ? html`<p class="case-lead">${t(lead)}</p>` : null}`;
}

/** A small label above a list or a grid, in capitals (WHAT’S NEW IN 1.2.1, STILL IN THE BACKLOG). */
export const caseLabel = (ctx, text, name = '') => html`<p class="case-label t-label${name ? ` ${name}` : ''}">${ctx.t(text)}</p>`;

/**
 * A numbered list of titles with a line each: 01, 02… in red (in ink for `plain`). keep: three columns, then two on
 * a tablet, then one on a phone; otherwise three, then one from 900 px down.
 */
export function numberedList(ctx, items, { keep = false, plain = false } = {}) {
  const { t } = ctx;
  const list = `case-list${keep ? ' case-list--keep' : ''}${plain ? ' case-list--plain' : ''}`;
  return html`<ol class="${list}">${items.map((item, index) => html`<li class="case-list__item"><span class="case-list__number t-label">${String(index + 1).padStart(2, '0')}</span><div><p class="case-list__title">${t(item.title)}</p><p class="case-list__text">${t(item.text)}</p></div></li>`)}</ol>`;
}

/** The red band at the end: an invitation to start a project, and a second link of the case (to its app). */
export function ctaBand(ctx, { kicker, title, start, second }) {
  const { t } = ctx;
  return html`<section class="case-cta" data-band>
<p class="case-cta__kicker t-label">${t(kicker)}</p>
<h2 class="case-cta__title t-display">${t(title)}</h2>
<a class="case-cta__start" href="${ctx.href('home', '#cta')}">${t(start)}</a>
${second ? html`<div class="case-cta__more"><a class="case-cta__second" href="${second.href}" target="_blank" rel="noopener">${t(second.text)}</a></div>` : null}
</section>`;
}

/** The card of the next project. */
export function nextCard(ctx, { label, page, name }) {
  return html`<section class="case-next">
<a class="case-next__card" href="${ctx.href(page)}"><div><p class="case-next__label t-label">${ctx.t(label)}</p><p class="case-next__name t-display">${name}</p></div><span class="case-next__arrow t-display" aria-hidden="true">→</span></a>
</section>`;
}
