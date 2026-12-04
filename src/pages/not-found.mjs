// 404: /404.html (served by Vercel for every unknown address) and /uk/404.html.
// The English file also carries the Ukrainian copy and title: boot.js switches <html lang> and the title when the
// address starts with /uk/ or the browser's first language is Ukrainian, and CSS shows the copy in that language.
// Each copy links to the home page of its own language.

import { html, attrs } from '../../build/lib/html.mjs';
import { DEFAULT_LANG, LANGS, pick } from '../../build/lib/i18n.mjs';
import { notFound } from '../data/not-found.mjs';
import { layout } from '../components/layout.mjs';
import { arrow } from '../components/arrow.mjs';

const BLOCKS = ['red', 'blue', 'yellow', 'ink'];

function copy(ctx, lang, alternate) {
  const t = (value) => pick(value, lang);
  return html`<div class="balance__copy" lang="${lang}"${attrs({ 'data-alternate': alternate })}>
<p class="balance__heading t-label" data-js="balance-idle">${t(notFound.heading)}</p><p class="balance__heading t-label" data-js="balance-done" hidden>${t(notFound.headingDone)}</p>
<p class="balance__text" data-js="balance-idle">${t(notFound.text)}</p><p class="balance__text" data-js="balance-done" hidden>${t(notFound.textDone)}</p>
<a class="balance__restore" href="${ctx.href('home', '', lang)}" data-js="balance-restore">${arrow('←')} ${t(notFound.restore)}</a>
</div>`;
}

export default {
  id: 'not-found',
  file: '404.html',
  sitemap: false,
  // Never a target of soft navigation: an unknown address must answer with status 404.
  soft: false,
  styles: ['tokens.css', 'fonts.css', 'base.css', 'pages/not-found.css'],
  script: 'pages/not-found.js',
  render(ctx) {
    // Only the file Vercel serves for unknown addresses needs the other languages.
    const others = ctx.lang === DEFAULT_LANG ? LANGS.map((entry) => entry.code).filter((code) => code !== ctx.lang) : [];
    const body = html`${BLOCKS.map((colour) => html`<div class="balance__block balance__block--${colour}" aria-hidden="true"></div>\n`)}<main class="balance__center">
<h1 class="balance__code">${notFound.code}</h1>
${copy(ctx, ctx.lang, false)}
${others.map((lang) => copy(ctx, lang, true))}
</main>`;
    return layout({
      ctx,
      title: ctx.t(notFound.title),
      robots: 'noindex',
      indexable: false,
      skipLink: false,
      htmlAttrs: { 'data-alternate-lang': others.join(' ') || null, ...Object.fromEntries(others.map((lang) => [`data-title-${lang}`, pick(notFound.title, lang)])) },
      bodyAttrs: { class: 'balance', 'data-js': 'balance' },
      body,
    });
  },
};
