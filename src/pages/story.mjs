// A phone story: /stories/<id>.html and /uk/stories/<id>.html, one page per story in src/data/stories.mjs.
// The shared header with "← All work", then the story's frame (components/story/frame.mjs). No site footer: the
// Privacy control sits on the last slide. On wider screens the story keeps its phone layout in a centred column.

import { html } from '../../build/lib/html.mjs';
import { storyTexts } from '../data/stories.mjs';
import { layout } from '../components/layout.mjs';
import { siteHeader } from '../components/site-header.mjs';
import { storyFrame } from '../components/story/frame.mjs';
import { rowOf, storyPageId } from '../components/story/links.mjs';

const STYLES = [
  'tokens.css', 'fonts.css', 'base.css',
  'components/site-header.css', 'components/music-toggle.css', 'components/privacy-open.css',
  'stories/frame.css', 'stories/slides.css',
];

/** The page module of one story. Its product's colours are in tokens/<id>.css, its own styles in stories/<id>.css. */
// A story with motion of its own has its own entry module: the base features and its own (src/scripts/story/).
const SCRIPTS = { charon: 'pages/story-charon.js', tverdokhlib: 'pages/story-tverdokhlib.js' };
// A product face that its case page uses too lives in a style sheet of its own.
const FONTS = { 'pace-tape': ['fonts-pace-tape.css'], charon: ['fonts-charon.css'] };

export function storyPage(story) {
  const row = rowOf(story.id);
  if (!row) throw new Error(`Story "${story.id}" has no work row with that case page`);
  return {
    id: storyPageId(story.id),
    file: `stories/${story.id}.html`,
    sitemap: true,
    // The story has no site footer; its Privacy control is on the last slide.
    footer: false,
    styles: [...STYLES, `tokens/${story.id}.css`, ...(FONTS[story.id] || []), `stories/${story.id}.css`],
    script: SCRIPTS[story.id] || 'pages/story.js',
    render(ctx) {
      const { t } = ctx;
      const title = `${row.title} · ${t(storyTexts.title)} · ${t(storyTexts.author)}`;
      const description = `${t(row.tagline)} ${t(row.description)}`;
      const back = { label: t(storyTexts.back), href: ctx.href('home', '#works') };
      const body = html`<div class="page story-page">
${siteHeader({ ctx, back })}
${storyFrame({ ctx, story })}
</div>`;
      return layout({ ctx, title, description, body });
    },
  };
}
