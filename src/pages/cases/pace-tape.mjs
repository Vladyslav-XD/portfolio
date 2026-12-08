// The Pace Tape case page: /pace-tape.html and /uk/pace-tape.html. The app first (the hero), then the design case
// study in twelve sections, the call to action and the next project. Texts: src/data/cases/pace-tape/.

import { html } from '../../../build/lib/html.mjs';
import { casePage } from '../case.mjs';
import { ctaBand, nextCard } from '../../components/case/parts.mjs';
import { hero, overview } from '../../components/case/pace-tape/intro.mjs';
import { context, insights, research, scope, users } from '../../components/case/pace-tape/research.mjs';
import { decisions } from '../../components/case/pace-tape/decisions.mjs';
import { testflight } from '../../components/case/pace-tape/testflight.mjs';
import { screens, system } from '../../components/case/pace-tape/system.mjs';
import { afterLaunch, build, results } from '../../components/case/pace-tape/release.mjs';
import { APP_STORE, meta } from '../../data/cases/pace-tape/intro.mjs';
import { cta, next } from '../../data/cases/pace-tape/build.mjs';

const SECTIONS = [hero, overview, context, research, insights, users, scope, decisions, testflight, system, screens, build, results, afterLaunch];

export const paceTape = casePage({
  id: 'pace-tape',
  title: meta.title,
  description: meta.description,
  styles: ['fonts-pace-tape.css', 'case/pace-tape-intro.css', 'case/pace-tape-research.css', 'case/pace-tape-decisions.css', 'case/pace-tape-demos.css', 'case/pace-tape-testflight.css', 'case/pace-tape-round.css', 'case/pace-tape-system.css', 'case/pace-tape-release.css'],
  script: 'pages/case-pace-tape.js',
  sections: (ctx) => html`${SECTIONS.map((section) => html`${section(ctx)}\n`)}${ctaBand(ctx, { ...cta, second: { href: APP_STORE, text: cta.try } })}
${nextCard(ctx, next)}`,
});
