// Mocktail Finder case page: sections 08 (six decisions where design meets code), 09 (the stack, eight tools) and 10
// (the App Store listing: seven screenshots that make one panorama, its facts and the link to the app).

import { html } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { APP_STORE } from '../../../data/cases/mocktail-finder/intro.mjs';
import { decisions as DECISIONS, stack as STACK, store as STORE } from '../../../data/cases/mocktail-finder/build.mjs';
import { head, picture } from './common.mjs';

export function decisions(ctx) {
  const { t } = ctx;
  const row = ([name, text]) => html`<p class="mf-call__row"><span class="mf-call__label t-label">${t(name)}</span><span>${t(text)}</span></p>`;
  const call = (item, index) => html`<li class="mf-cell mf-call"><p class="mf-call__number mf-call__number--${item.tone} t-label">${String(index + 1).padStart(2, '0')}</p><h3 class="mf-call__title t-display">${t(item.title)}</h3>${item.rows.map(row)}</li>`;
  return caseSection({
    tone: 'surface',
    name: 'mf-decisions',
    body: html`${head(ctx, DECISIONS)}
<ol class="mf-grid mf-grid--three">${DECISIONS.calls.map(call)}</ol>`,
  });
}

export function stack(ctx) {
  const { t } = ctx;
  const tool = (item) => html`<li class="mf-cell mf-tool"><h3 class="mf-tool__name t-display">${t(item.name)}</h3><p class="mf-cell__text mf-tool__text">${t(item.text)}</p></li>`;
  return caseSection({
    name: 'mf-stack',
    body: html`${head(ctx, STACK)}
<ul class="mf-grid mf-grid--four">${STACK.tools.map(tool)}</ul>`,
  });
}

/** The panorama scrolls sideways when it is wider than its box (on phones), so it is a stop of Tab with a name. */
export function store(ctx) {
  const { t } = ctx;
  const shot = (item) => picture(ctx, { file: item.file, alt: item.alt, name: 'mf-pano__image' });
  const chips = STORE.chips.map((chip, index) => html`<li class="mf-chip${index === STORE.chips.length - 1 ? ' mf-chip--ink' : ''}">${t(chip)}</li>`);
  return caseSection({
    tone: 'surface',
    name: 'mf-store',
    body: html`${head(ctx, STORE)}
<div class="mf-pano" tabindex="0" role="region" aria-label="${t(STORE.name)}">${STORE.shots.map(shot)}</div>
<ul class="mf-chips t-label">${chips}</ul>
<p class="mf-store__get"><a class="case-button" href="${APP_STORE}" target="_blank" rel="noopener">${t(STORE.get)}</a></p>`,
  });
}
