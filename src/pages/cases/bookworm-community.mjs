// The Bookworm Community case page: /bookworm-community.html and /uk/bookworm-community.html. The hero with the
// homepage in a browser window, then the case study in twelve sections and the "Safety by design" band, the call to
// action and the next project. Texts: src/data/cases/bookworm-community/. No description of its own: the page takes
// its work row's (casePage).

import { html } from '../../../build/lib/html.mjs';
import { casePage } from '../case.mjs';
import { ctaBand, nextCard } from '../../components/case/parts.mjs';
import { hero, overview, problem } from '../../components/case/bookworm-community/intro.mjs';
import { jobs, personas, research, safety } from '../../components/case/bookworm-community/research.mjs';
import { flows, journey, priorities, timeline } from '../../components/case/bookworm-community/map.mjs';
import { screens, style, testing } from '../../components/case/bookworm-community/ui.mjs';
import { meta } from '../../data/cases/bookworm-community/intro.mjs';
import { cta, next } from '../../data/cases/bookworm-community/ui.mjs';

const SECTIONS = [hero, overview, problem, research, personas, jobs, safety, priorities, journey, flows, timeline, style, testing, screens];

export const bookwormCommunity = casePage({
  id: 'bookworm-community',
  title: meta.title,
  styles: ['case/bookworm-community-intro.css', 'case/bookworm-community-research.css', 'case/bookworm-community-map.css', 'case/bookworm-community-ui.css'],
  script: 'pages/case-bookworm-community.js',
  sections: (ctx) => html`${SECTIONS.map((section) => html`${section(ctx)}\n`)}${ctaBand(ctx, cta)}
${nextCard(ctx, next)}`,
});
