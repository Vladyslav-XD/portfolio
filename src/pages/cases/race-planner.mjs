// The Race Planner case page: /race-planner.html and /uk/race-planner.html. The hero, 00 About the project, 01 the
// problem and the user, 02 the product goal, 03 research, 04 the user flow, 05 the solution, 06 onboarding, 07 sign
// in and registration, 08 key screens, the call to action and the next project. Texts: src/data/cases/race-planner/.
// No description of its own: the work row's lead line and description.

import { html } from '../../../build/lib/html.mjs';
import { casePage } from '../case.mjs';
import { ctaBand, nextCard } from '../../components/case/parts.mjs';
import { about, goal, hero, problem } from '../../components/case/race-planner/intro.mjs';
import { flow, research, solution } from '../../components/case/race-planner/research.mjs';
import { keyScreens, onboarding, signIn } from '../../components/case/race-planner/screens.mjs';
import { meta } from '../../data/cases/race-planner/intro.mjs';
import { cta, next } from '../../data/cases/race-planner/screens.mjs';

const SECTIONS = [hero, about, problem, goal, research, flow, solution, onboarding, signIn, keyScreens];

export const racePlanner = casePage({
  id: 'race-planner',
  title: meta.title,
  styles: ['case/race-planner-intro.css', 'case/race-planner-research.css', 'case/race-planner-screens.css'],
  script: 'pages/case-race-planner.js',
  sections: (ctx) => html`${SECTIONS.map((section) => html`${section(ctx)}\n`)}${ctaBand(ctx, cta)}
${nextCard(ctx, next)}`,
});
