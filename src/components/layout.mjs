// The document around every page: <head>, skip link, <body>.

import { html, attrs } from '../../build/lib/html.mjs';
import { site, labels } from '../data/site.mjs';

function seoLinks(ctx) {
  return html`<link rel="canonical" href="${ctx.absolute(ctx.path)}">
${ctx.alternates.map((alt) => html`<link rel="alternate" hreflang="${alt.lang}" href="${ctx.absolute(alt.path)}">\n`)}`;
}

function openGraph(ctx, { title, description }) {
  return html`<meta name="description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${ctx.absolute(ctx.path)}">
<meta property="og:image" content="${ctx.absolute(site.ogImage)}">
<meta name="twitter:card" content="summary_large_image">
`;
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
 * props: ctx, title, description, robots, indexable (canonical, hreflang, description and Open Graph tags),
 * skipLink, htmlAttrs, bodyAttrs, body. A page that search engines may index must have a description.
 */
export function layout({ ctx, title, description, robots, indexable = true, skipLink = true, htmlAttrs = {}, bodyAttrs = {}, body }) {
  if (indexable && !description) throw new Error(`Page "${ctx.page.id}" (${ctx.lang}) has no description`);
  return html`<!doctype html>
<html lang="${ctx.lang}"${attrs(htmlAttrs)}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${indexable ? seoLinks(ctx) : null}${indexable ? openGraph(ctx, { title, description }) : null}${robots ? html`<meta name="robots" content="${robots}">\n` : null}${scriptSettings(ctx)}<link rel="icon" type="image/png" href="${site.icon}">
<link rel="stylesheet" href="${ctx.assets.css}">
${scripts(ctx)}
</head>
<body${attrs(bodyAttrs)}>
${skipLink ? html`<a class="skip-link" href="#main">${ctx.t(labels.skip)}</a>\n` : null}${body}
</body>
</html>
`;
}
