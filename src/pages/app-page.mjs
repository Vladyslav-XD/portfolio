// The four app pages Apple sends App Store users to: privacy and support of Pace Tape and Mocktail Finder.
// Their addresses are in App Store Connect, so each English page keeps its address; the Ukrainian page lives under
// /uk/ with the same file name. Every text is the legacy page's, word for word (src/data/apps/).
// The header has Work · Paintings only, no About (Vlad, 6 Nov 2026: people come here for an answer), and the Back
// link of the legacy page. The shared footer with Privacy.

import { html, attrs } from '../../build/lib/html.mjs';
import { navigation } from '../data/site.mjs';
import { layout } from '../components/layout.mjs';
import { siteHeader } from '../components/site-header.mjs';
import { siteFooter } from '../components/site-footer.mjs';
import * as paceTapePrivacy from '../data/apps/pace-tape-privacy.mjs';
import * as paceTapeSupport from '../data/apps/pace-tape-support.mjs';
import * as mocktailFinderPrivacy from '../data/apps/mocktail-finder-privacy.mjs';
import * as mocktailFinderSupport from '../data/apps/mocktail-finder-support.mjs';

const APPS = {
  'pace-tape-privacy': paceTapePrivacy,
  'pace-tape-support': paceTapeSupport,
  'mocktail-finder-privacy': mocktailFinderPrivacy,
  'mocktail-finder-support': mocktailFinderSupport,
};

const ITEMS = navigation.filter((item) => item.id === 'work' || item.id === 'art');

/** A text the legacy page shows in English in both languages is marked as English on the Ukrainian page. */
const langOf = (ctx, value) => (value.english && ctx.lang !== 'en' ? 'en' : null);

function link(ctx, part) {
  const href = part.href || ctx.href(part.page);
  return html`<a class="app-text__link"${attrs({ href, lang: langOf(ctx, part.text) })}>${ctx.t(part.text)}</a>`;
}

/** A paragraph: one text, or texts and links joined by spaces, as on the legacy page. */
function paragraph(ctx, text) {
  if (!Array.isArray(text)) return html`<p class="app-text__para">${ctx.t(text)}</p>`;
  const parts = text.map((part) => (part.text ? link(ctx, part) : ctx.t(part)));
  return html`<p class="app-text__para">${parts.map((part, index) => (index ? html` ${part}` : part))}</p>`;
}

function block(ctx, entry) {
  if (entry.h2) return html`<h2 class="app-text__heading t-display">${ctx.t(entry.h2)}</h2>`;
  if (entry.h3) return html`<h3 class="app-text__question">${ctx.t(entry.h3)}</h3>`;
  if (entry.list) return html`<ul class="app-text__list">${entry.list.map((item) => html`<li class="app-text__item">${ctx.t(item)}</li>`)}</ul>`;
  return paragraph(ctx, entry.text);
}

function hero(ctx, page) {
  const { t } = ctx;
  return html`<section class="app-hero">
<div class="app-hero__inner"><p class="app-hero__kicker t-label"${attrs({ lang: langOf(ctx, page.kicker) })}>${t(page.kicker)}</p><h1 class="app-hero__title t-display">${t(page.heading)}</h1><p class="app-hero__note t-label">${t(page.note)}</p></div>
</section>`;
}

function appPage(id, { PAGE, BODY }) {
  return {
    id,
    file: `${id}.html`,
    // As before the rebuild: not in sitemap.xml. People reach these pages from the App Store.
    sitemap: false,
    kind: 'app',
    styles: [
      'tokens.css', 'fonts.css', 'base.css',
      'components/site-header.css', 'components/music-toggle.css', 'components/site-footer.css', 'components/privacy-open.css',
      'pages/app-pages.css',
    ],
    script: 'pages/app-pages.js',
    render(ctx) {
      const { t } = ctx;
      const back = { label: t(PAGE.back.label), href: ctx.href(PAGE.back.page, PAGE.back.hash) };
      const body = html`<div class="page app-page">
${siteHeader({ ctx, back, items: ITEMS })}
<main class="page__main" id="main" tabindex="-1">
${hero(ctx, PAGE)}
<section class="app-text"><div class="app-text__inner">
${BODY.map((entry) => html`${block(ctx, entry)}\n`)}</div></section>
</main>
${siteFooter({ ctx })}
</div>`;
      return layout({ ctx, title: t(PAGE.title), description: t(PAGE.description), body });
    },
  };
}

export const appPages = Object.entries(APPS).map(([id, data]) => appPage(id, data));
