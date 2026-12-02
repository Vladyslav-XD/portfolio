// Paintings: /art.html and /uk/art.html.

import { html, lines } from '../../build/lib/html.mjs';
import { art } from '../data/art.mjs';
import { paintings } from '../data/paintings.mjs';
import { layout } from '../components/layout.mjs';
import { siteHeader } from '../components/site-header.mjs';
import { siteFooter } from '../components/site-footer.mjs';
import { heroPainting, paintingCard } from '../components/painting-card.mjs';
import { paintingViewer } from '../components/painting-viewer.mjs';
import { arrow } from '../components/arrow.mjs';

function hero(ctx) {
  const { t } = ctx;
  return html`<section class="art-hero">
<div class="art-hero__text"><div class="art-hero__kicker t-label">${t(art.kicker)}</div><div class="art-hero__body"><h1 class="art-hero__title t-display">${lines(t(art.heading))}</h1><p class="art-hero__lead">${t(art.lead)}</p></div></div>
${heroPainting({ ctx, painting: paintings[0] })}
</section>`;
}

function wall(ctx) {
  const { t } = ctx;
  const cards = paintings.slice(1).map((painting) => html`${paintingCard({ ctx, painting, className: 'art-wall__card' })}\n`);
  return html`<section class="art-wall">
<div class="art-wall__inner">
<div class="art-wall__head"><h2 class="art-wall__title t-display">${t(art.wall)}</h2><div class="art-wall__hint t-label"><span class="art-wall__hint-click">${t(art.hintClick)}</span><span class="art-wall__hint-tap">${t(art.hintTap)}</span></div></div>
<div class="art-wall__grid">
${cards}</div>
</div>
</section>`;
}

function closing(ctx) {
  const { t } = ctx;
  return html`<section class="art-closing">
<div class="art-closing__inner"><div><div class="art-closing__kicker t-label">${t(art.closingKicker)}</div><h2 class="art-closing__title t-display">${lines(t(art.closingHeading))}</h2></div><a class="art-closing__link" href="${ctx.href('home', '#works')}">${t(art.closingLink)} ${arrow('→')}</a></div>
</section>`;
}

export default {
  id: 'art',
  file: 'art.html',
  sitemap: true,
  styles: [
    'tokens.css', 'fonts.css', 'base.css',
    'components/site-header.css', 'components/music-toggle.css', 'components/painting-card.css',
    'components/viewer.css', 'components/cursor-ring.css', 'components/site-footer.css', 'components/privacy-open.css',
    'pages/art.css',
  ],
  script: 'pages/art.js',
  render(ctx) {
    const body = html`<div class="page">
${siteHeader({ ctx, current: 'art' })}
<main class="page__main" id="main" tabindex="-1">
${hero(ctx)}
${wall(ctx)}
${closing(ctx)}
</main>
${siteFooter({ ctx })}
${paintingViewer({ ctx, paintings })}
<div class="cursor-ring" aria-hidden="true" data-js="cursor-ring"></div>
</div>`;
    return layout({ ctx, title: ctx.t(art.title), description: ctx.t(art.description), robots: 'noimageindex', body });
  },
};
