// The Drug Dozy case page: /drug-dozy.html and /uk/drug-dozy.html. The hero, 01 to 07 (context, the laws, state
// logic, the physical prototype, the AI's role, the live demo, testing), what I learned, the call to action and the
// next project. Texts: src/data/cases/drug-dozy/. No description of its own: the work row's lead line and description.

import { html } from '../../../build/lib/html.mjs';
import { casePage } from '../case.mjs';
import { ctaBand, nextCard } from '../../components/case/parts.mjs';
import { hero, laws, problem } from '../../components/case/drug-dozy/intro.mjs';
import { physical, stateLogic } from '../../components/case/drug-dozy/logic.mjs';
import { liveDemo } from '../../components/case/drug-dozy/demo.mjs';
import { aiRole, evaluation, lessons } from '../../components/case/drug-dozy/system.mjs';
import { meta } from '../../data/cases/drug-dozy/intro.mjs';
import { cta, next } from '../../data/cases/drug-dozy/system.mjs';

const SECTIONS = [hero, problem, laws, stateLogic, physical, aiRole, liveDemo, evaluation, lessons];

export const drugDozy = casePage({
  id: 'drug-dozy',
  title: meta.title,
  styles: ['case/drug-dozy-intro.css', 'case/drug-dozy-logic.css', 'case/drug-dozy-system.css', 'case/drug-dozy-demo.css'],
  script: 'pages/case-drug-dozy.js',
  sections: (ctx) => html`${SECTIONS.map((section) => html`${section(ctx)}\n`)}${ctaBand(ctx, cta)}
${nextCard(ctx, next)}`,
});
