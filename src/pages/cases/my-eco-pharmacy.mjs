// The My Eco Pharmacy case page: /my-eco-pharmacy.html and /uk/my-eco-pharmacy.html. The logo on its four
// backgrounds (the hero), then the logobook in nine sections, the call to action and the next project. Texts:
// src/data/cases/my-eco-pharmacy/. No description of its own: the work row's (src/pages/case.mjs).

import { html } from '../../../build/lib/html.mjs';
import { casePage } from '../case.mjs';
import { ctaBand, nextCard } from '../../components/case/parts.mjs';
import { concept, hero, naming } from '../../components/case/my-eco-pharmacy/intro.mjs';
import { colour, mono, space, type } from '../../components/case/my-eco-pharmacy/system.mjs';
import { applications, grounds, misuse } from '../../components/case/my-eco-pharmacy/use.mjs';
import { meta } from '../../data/cases/my-eco-pharmacy/intro.mjs';
import { cta, next } from '../../data/cases/my-eco-pharmacy/use.mjs';

const SECTIONS = [hero, concept, naming, colour, type, space, mono, grounds, misuse, applications];

export const myEcoPharmacy = casePage({
  id: 'my-eco-pharmacy',
  title: meta.title,
  styles: ['fonts-my-eco-pharmacy.css', 'case/my-eco-pharmacy-intro.css', 'case/my-eco-pharmacy-system.css', 'case/my-eco-pharmacy-use.css'],
  script: 'pages/case-my-eco-pharmacy.js',
  sections: (ctx) => html`${SECTIONS.map((section) => html`${section(ctx)}\n`)}${ctaBand(ctx, cta)}
${nextCard(ctx, next)}`,
});
