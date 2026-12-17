// The document around every page: <head>, skip link, <body>.

import { html, attrs, SafeHtml } from '../../build/lib/html.mjs';
import { site, labels } from '../data/site.mjs';

function seoLinks(ctx) {
  return html`<link rel="canonical" href="${ctx.absolute(ctx.path)}">
${ctx.alternates.map((alt) => html`<link rel="alternate" hreflang="${alt.lang}" href="${ctx.absolute(alt.path)}">\n`)}`;
}

/**
 * What link previews show. Open Graph (messengers, LinkedIn) and the X card may each have a shorter description
 * of their own (share.description, share.card); their title is the page's title. The picture is named by its
 * fingerprinted address (ctx.shareImage, build/build.mjs); its size is read from the file. The page icon has a
 * fingerprinted address too (ctx.assets.icon): browsers keep an icon by its address.
 */
function openGraph(ctx, { title, description, share }) {
  const image = ctx.image(site.ogImage);
  const shared = share.description || description;
  return html`<meta name="description" content="${description}">
<meta name="author" content="${site.author}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${shared}">
<meta property="og:url" content="${ctx.absolute(ctx.path)}">
<meta property="og:image" content="${ctx.absolute(ctx.shareImage)}">
<meta property="og:image:width" content="${image.width}">
<meta property="og:image:height" content="${image.height}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${share.card || shared}">
<meta name="twitter:image" content="${ctx.absolute(ctx.shareImage)}">
`;
}

/**
 * Structured data (JSON-LD) for search engines and AI agents: the one block of the site that is written into the
 * page. It is data, not a script that runs, so the Content-Security-Policy lets it through (docs/architecture.md).
 */
function structuredData(data) {
  return html`<script type="application/ld+json">${new SafeHtml(JSON.stringify(data).replace(/</g, '\\u003c'))}</script>\n`;
}

/**
 * For the scripts: the pages soft navigation may swap in and the build they must come from, where the three
 * analytics scripts live, and the style sheet of the consent banner and the Privacy panel (loaded when one opens).
 */
function scriptSettings(ctx) {
  return html`<meta name="vf-pages" content="${ctx.softPages.join(' ')}">
<meta name="vf-build" content="${ctx.assets.build}">
<meta name="vf-analytics" content="${site.analyticsScript}">
<meta name="vf-clarity" content="${site.clarityTag}">
<meta name="vf-google" content="${site.googleTag}">
<meta name="vf-consent-css" content="${ctx.assets.consentCss}">
`;
}

function scripts(ctx) {
  return html`<script src="${ctx.assets.boot}"></script>
${ctx.assets.preload.map((href) => html`<link rel="modulepreload" href="${href}">\n`)}<script type="module" src="${ctx.assets.entry}"></script>`;
}

/**
 * props: ctx, title, description, share ({ description, card }: shorter texts for link previews), structured
 * (JSON-LD data), robots, indexable (canonical, hreflang, description and Open Graph tags), skipLink, htmlAttrs,
 * bodyAttrs, body. A page that search engines may index must have a description.
 */
export function layout({ ctx, title, description, share = {}, structured, robots, indexable = true, skipLink = true, htmlAttrs = {}, bodyAttrs = {}, body }) {
  if (indexable && !description) throw new Error(`Page "${ctx.page.id}" (${ctx.lang}) has no description`);
  return html`<!doctype html>
<html lang="${ctx.lang}"${attrs(htmlAttrs)}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${indexable ? seoLinks(ctx) : null}${indexable ? openGraph(ctx, { title, description, share }) : null}${robots ? html`<meta name="robots" content="${robots}">\n` : null}${structured ? structuredData(structured) : null}${scriptSettings(ctx)}<link rel="icon" type="image/png" href="${ctx.assets.icon}">
<link rel="stylesheet" href="${ctx.assets.css}">
${scripts(ctx)}
</head>
<body${attrs(bodyAttrs)}>
${skipLink ? html`<a class="skip-link" href="#main">${ctx.t(labels.skip)}</a>\n` : null}${body}
</body>
</html>
`;
}
