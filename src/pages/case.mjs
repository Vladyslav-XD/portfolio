// A case page: /<id>.html in English (the legacy address) and /uk/<id>.html in Ukrainian. The shared header with
// "← All work" (to Selected Work), the case's sections, the shared footer with Privacy, and the cursor ring of the
// legacy case pages, which grows over links and buttons. Each case lists its own sections and style sheets
// (src/pages/cases/<id>.mjs).

import { html } from '../../build/lib/html.mjs';
import { storyTexts } from '../data/stories.mjs';
import { layout } from '../components/layout.mjs';
import { siteHeader } from '../components/site-header.mjs';
import { siteFooter } from '../components/site-footer.mjs';
import { rowOf } from '../components/story/links.mjs';

const STYLES = [
  'tokens.css', 'fonts.css', 'base.css',
  'components/site-header.css', 'components/music-toggle.css', 'components/cursor-ring.css',
  'components/site-footer.css', 'components/privacy-open.css',
  'case/case.css',
];

/**
 * The page module of a case: { id, title, description?, styles, script, sections(ctx) }. Its title is the legacy
 * page's. A case without a description of its own takes its work row's lead line and description (decision 4 of
 * rebuild step 4); so does the Ukrainian page of every case, from the row's Ukrainian texts.
 */
export function casePage(page) {
  const row = rowOf(page.id);
  if (!row) throw new Error(`Case "${page.id}" has no work row`);
  return {
    id: page.id,
    file: `${page.id}.html`,
    sitemap: true,
    kind: 'case',
    styles: [...STYLES, `tokens/${page.id}.css`, ...page.styles],
    script: page.script,
    render(ctx) {
      const { t } = ctx;
      const description = ctx.lang === 'en' && page.description ? page.description : `${t(row.tagline)} ${t(row.description)}`;
      const back = { label: t(storyTexts.back), href: ctx.href('home', '#works') };
      const body = html`<div class="page case-page case-page--${page.id}">
<div class="cursor-ring" aria-hidden="true" data-js="cursor-ring" data-grow></div>
${siteHeader({ ctx, back })}
<main class="page__main" id="main" tabindex="-1">
${page.sections(ctx)}
</main>
${siteFooter({ ctx })}
</div>`;
      return layout({ ctx, title: t(page.title), description, body });
    },
  };
}
