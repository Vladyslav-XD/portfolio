// Bookworm Community case page: 09 (the style guide: three colours, the type and the components, in the product's own
// colours in both themes), 10 (user testing) and 11 (the key screens in browser windows).

import { html } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { screens as SCREENS, style as STYLE, testing as TESTING } from '../../../data/cases/bookworm-community/ui.mjs';
import { dots, head, picture, text } from './common.mjs';

function colours(ctx) {
  const { t } = ctx;
  const colour = (item) => html`<li class="bw-colour"><span class="bw-colour__swatch bw-colour__swatch--${item.swatch}" aria-hidden="true"></span><div class="bw-colour__body"><p class="bw-colour__name t-display">${t(item.name)}</p><p class="bw-colour__hex t-label">${item.hex}</p><p class="bw-colour__text">${t(item.text)}</p></div></li>`;
  return html`<ul class="bw-colours">${STYLE.colours.map(colour)}</ul>
<div class="bw-why"><span class="bw-why__mark t-display" aria-hidden="true">✱</span><p class="bw-why__text">${t(STYLE.why)}</p></div>`;
}

/** The type: the sample, the face and its scale (K5: the Button specimen on an orange mark; its sizes at 12 px). */
function type(ctx) {
  const { t } = ctx;
  const { type: TYPE } = STYLE;
  const size = (item) => html`<li class="bw-scale__row">${text(ctx, 'span', `bw-scale__name bw-scale__name--${item.kind}`, item.name)}<span class="bw-scale__size t-label">${item.size}</span></li>`;
  return html`<div class="bw-kit__cell">${text(ctx, 'p', 'bw-kit__label t-label', TYPE.label)}
<p class="bw-type__sample t-display">${TYPE.sample}</p><p class="bw-type__face">${TYPE.face}</p><p class="bw-type__about">${t(TYPE.about)}</p>
<ul class="bw-scale">${TYPE.scale.map(size)}</ul></div>`;
}

/** The components: three buttons, the search field, the genre tags and a book card with its rating. */
function components(ctx) {
  const { t } = ctx;
  const { components: KIT } = STYLE;
  return html`<div class="bw-kit__cell"><p class="bw-kit__label bw-kit__label--wide t-label">${t(KIT.label)}</p>
<p class="bw-buttons">${KIT.buttons.map((item) => html`<span class="bw-button bw-button--${item.kind}">${t(item.text)}</span>`)}</p>
<p class="bw-search"><span class="bw-search__icon" aria-hidden="true">⌕</span><span class="bw-search__text">${t(KIT.search)}</span></p>
<ul class="bw-tags">${KIT.tags.map((item) => html`<li class="bw-tag bw-tag--${item.kind}">${t(item.text)}</li>`)}</ul>
<div class="bw-book"><span class="bw-book__cover" aria-hidden="true"></span><div><p class="bw-book__title t-display">${t(KIT.book.title)}</p><p class="bw-book__by">${t(KIT.book.by)}</p><p class="bw-book__stars">★★★★<span class="bw-book__star-off">☆</span></p></div></div></div>`;
}

export function style(ctx) {
  return caseSection({
    tone: 'surface',
    name: 'bw-style',
    body: html`${head(ctx, STYLE)}
${colours(ctx)}
<div class="bw-kit">${type(ctx)}${components(ctx)}</div>`,
  });
}

export function testing(ctx) {
  const { t } = ctx;
  const row = (item) => html`<li class="bw-test"><p class="bw-test__page t-display">${t(item.page)}</p><p class="bw-test__problem">${t(item.problem)}</p><p class="bw-test__fix">${t(item.fix)}</p></li>`;
  return caseSection({
    name: 'bw-testing',
    body: html`${head(ctx, TESTING)}
<ul class="bw-tests">${TESTING.rows.map(row)}</ul>`,
  });
}

/** A key screen: its label and line, then the picture in a browser window with its address. */
function screen(ctx, item) {
  const { t } = ctx;
  return html`<figure class="bw-key">
<figcaption class="bw-key__caption"><span class="bw-key__label bw-key__label--${item.tone} t-label">${t(item.label)}</span><span class="bw-key__text">${t(item.text)}</span></figcaption>
<div class="bw-key__frame"><p class="bw-key__bar">${dots('bw-dots bw-dots--brand')}<span class="bw-key__url t-label">${item.url}</span></p>
${picture(ctx, { file: item.file, alt: item.alt, name: 'bw-key__image' })}</div>
</figure>`;
}

export function screens(ctx) {
  return caseSection({
    tone: 'surface',
    name: 'bw-screens',
    body: html`${head(ctx, SCREENS, { rise: false })}
<div class="bw-screens__list">${SCREENS.list.map((item) => screen(ctx, item))}</div>`,
  });
}
