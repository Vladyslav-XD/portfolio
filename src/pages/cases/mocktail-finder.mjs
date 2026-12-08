// The Mocktail Finder case page: /mocktail-finder.html and /uk/mocktail-finder.html. The app first (the hero with its
// drawn launch screen), then the case study in ten sections, the call to action and the next project. Texts:
// src/data/cases/mocktail-finder/.

import { html } from '../../../build/lib/html.mjs';
import { casePage } from '../case.mjs';
import { ctaBand, nextCard } from '../../components/case/parts.mjs';
import { context, goal, hero } from '../../components/case/mocktail-finder/intro.mjs';
import { course, numbers, role } from '../../components/case/mocktail-finder/path.mjs';
import { flow, ia, screens } from '../../components/case/mocktail-finder/product.mjs';
import { decisions, stack, store } from '../../components/case/mocktail-finder/build.mjs';
import { meta } from '../../data/cases/mocktail-finder/intro.mjs';
import { cta, next } from '../../data/cases/mocktail-finder/build.mjs';

const SECTIONS = [hero, context, goal, course, numbers, role, flow, ia, screens, decisions, stack, store];

export const mocktailFinder = casePage({
  id: 'mocktail-finder',
  title: meta.title,
  description: meta.description,
  styles: ['case/mocktail-finder-intro.css', 'case/mocktail-finder-path.css', 'case/mocktail-finder-product.css', 'case/mocktail-finder-build.css'],
  script: 'pages/case-mocktail-finder.js',
  sections: (ctx) => html`${SECTIONS.map((section) => html`${section(ctx)}\n`)}${ctaBand(ctx, cta)}
${nextCard(ctx, next)}`,
});
