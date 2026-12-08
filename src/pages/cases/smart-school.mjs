// The IT Smart School case page: /smart-school.html and /uk/smart-school.html. The hero, the case study in seven
// sections (the user flow is the interactive one), the call to action and the next project. Texts:
// src/data/cases/smart-school/. The description comes from its row in the list of works.

import { html } from '../../../build/lib/html.mjs';
import { casePage } from '../case.mjs';
import { ctaBand, nextCard } from '../../components/case/parts.mjs';
import { about, hero, personas, problem, process } from '../../components/case/smart-school/intro.mjs';
import { flow } from '../../components/case/smart-school/flow.mjs';
import { solution, type } from '../../components/case/smart-school/solution.mjs';
import { meta } from '../../data/cases/smart-school/intro.mjs';
import { cta, next } from '../../data/cases/smart-school/solution.mjs';

const SECTIONS = [hero, about, process, personas, problem, flow, solution, type];

export const smartSchool = casePage({
  id: 'smart-school',
  title: meta.title,
  styles: ['case/smart-school-intro.css', 'case/smart-school-flow.css', 'case/smart-school-solution.css'],
  script: 'pages/case-smart-school.js',
  sections: (ctx) => html`${SECTIONS.map((section) => html`${section(ctx)}\n`)}${ctaBand(ctx, cta)}
${nextCard(ctx, next)}`,
});
