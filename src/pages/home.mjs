// The home page: / and /uk/.

import { html } from '../../build/lib/html.mjs';
import { home } from '../data/home.mjs';
import { layout } from '../components/layout.mjs';
import { siteHeader } from '../components/site-header.mjs';
import { homeHero, heroHint } from '../components/home/hero.mjs';
import { homeWork } from '../components/home/work.mjs';
import { homeAbout } from '../components/home/about.mjs';
import { homeFaq } from '../components/home/faq.mjs';
import { homeRecommendations } from '../components/home/recommendations.mjs';
import { homeCta } from '../components/home/cta.mjs';
import { homeFooter } from '../components/home/footer.mjs';
import { homeTalk } from '../components/home/talk.mjs';
import { homeStructuredData } from '../components/home/structured-data.mjs';

export default {
  id: 'home',
  file: 'index.html',
  sitemap: true,
  styles: [
    'tokens.css', 'fonts.css', 'base.css',
    'components/site-header.css', 'components/music-toggle.css', 'components/cursor-ring.css', 'components/privacy-open.css',
    'home/hero.css', 'home/work.css', 'home/about.css', 'home/endurance.css', 'home/faq.css', 'home/recommendations.css', 'home/cta.css', 'home/talk.css',
  ],
  script: 'pages/home.js',
  render(ctx) {
    const { t } = ctx;
    const body = html`<div class="page">
${siteHeader({ ctx, current: 'home', back: false })}
<main class="page__main" id="main" tabindex="-1">
${homeHero(ctx)}
${heroHint(ctx)}
${homeWork(ctx)}
${homeAbout(ctx)}
${homeFaq(ctx)}
${homeRecommendations(ctx)}
${homeCta(ctx)}
</main>
${homeFooter(ctx)}
${homeTalk(ctx)}
<div class="cursor-ring" aria-hidden="true" data-js="cursor-ring"></div>
</div>`;
    const share = { description: t(home.shareDescription), card: t(home.cardDescription) };
    return layout({ ctx, title: t(home.title), description: t(home.description), share, structured: homeStructuredData(ctx), body });
  },
};
