// Tverdokhlib case page: 09 applications. The tee and the socks, the club's banner, the profile on a phone and the
// avatar at four sizes. A card lifts under the pointer (and its photo zooms in), as on the legacy page.

import { html } from '../../../../build/lib/html.mjs';
import { applications as APPLY } from '../../../data/cases/tverdokhlib/use.mjs';
import { head, label, photo, section, vector } from './common.mjs';

function photos(ctx) {
  const item = (shot) => html`<figure class="trt-lift trt-apply__photo" data-reveal><div class="trt-apply__frame">${photo(ctx, { file: shot.file, alt: shot.alt, className: 'trt-apply__image trt-zoom' })}</div><figcaption class="trt-apply__caption">${label(ctx, shot.label, { tone: 'orange' })}</figcaption></figure>`;
  return html`<div class="trt-apply__photos">${APPLY.photos.map(item)}</div>`;
}

function banner(ctx) {
  const { banner: item } = APPLY;
  const name = item.name.map((line, i) => html`${i ? html`<br>` : null}${line}`);
  return html`<figure class="trt-lift trt-banner" data-reveal>${vector(ctx, { name: 'teal', alt: item.alt, className: 'trt-banner__emblem' })}<div class="trt-banner__words"><p class="trt-banner__name t-display">${name}</p><p class="trt-banner__place t-label">${ctx.t(item.place)}</p></div></figure>`;
}

/** The avatar at the four sizes of the feed: decorative pictures, each with its size under it. */
function ladder(ctx) {
  const size = (px) => html`<div class="trt-social__avatar">${photo(ctx, { file: 'avatar.png', alt: '', story: true, className: `trt-social__image trt-social__image--${px}` })}<span class="trt-social__size t-label">${px}px</span></div>`;
  return html`<div class="trt-social__ladder">${APPLY.social.sizes.map(size)}</div>`;
}

function social(ctx) {
  const { t } = ctx;
  const { social: item } = APPLY;
  return html`<div class="trt-apply__social">
<figure class="trt-lift trt-apply__phone" data-reveal>${photo(ctx, { file: 'instagram.webp', alt: APPLY.phone.alt, story: true, className: 'trt-apply__screen' })}</figure>
<div class="trt-social"><p class="trt-social__label t-label">${t(item.label)}</p><h3 class="trt-social__title t-display" data-reveal>${t(item.title)}</h3><p class="trt-social__text" data-reveal>${t(item.text)}</p>${ladder(ctx)}</div>
</div>`;
}

export function applications(ctx) {
  return section({
    id: 's-apply',
    tone: 'surface',
    name: 'trt-apply',
    body: html`${head(ctx, APPLY)}
${photos(ctx)}
${banner(ctx)}
${social(ctx)}`,
  });
}
