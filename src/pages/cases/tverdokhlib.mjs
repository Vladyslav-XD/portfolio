// The Tverdokhlib Running Team case page: /tverdokhlib.html and /uk/tverdokhlib.html. The emblem on its four
// backgrounds (the hero), then the logobook in nine sections, the call to action and the next project. Texts:
// src/data/cases/tverdokhlib/. No description of its own: the work row's (src/pages/case.mjs).

import { html } from '../../../build/lib/html.mjs';
import { casePage } from '../case.mjs';
import { ctaBand, nextCard } from '../../components/case/parts.mjs';
import { club, hero, story } from '../../components/case/tverdokhlib/intro.mjs';
import { anatomy, space } from '../../components/case/tverdokhlib/mark.mjs';
import { colour, marks, rules, type } from '../../components/case/tverdokhlib/system.mjs';
import { applications } from '../../components/case/tverdokhlib/use.mjs';
import { meta } from '../../data/cases/tverdokhlib/intro.mjs';
import { cta, next } from '../../data/cases/tverdokhlib/use.mjs';

const SECTIONS = [hero, story, club, anatomy, space, colour, type, marks, rules, applications];

export const tverdokhlib = casePage({
  id: 'tverdokhlib',
  title: meta.title,
  styles: ['fonts-tverdokhlib.css', 'case/tverdokhlib-intro.css', 'case/tverdokhlib-mark.css', 'case/tverdokhlib-system.css', 'case/tverdokhlib-use.css'],
  script: 'pages/case-tverdokhlib.js',
  sections: (ctx) => html`${SECTIONS.map((section) => html`${section(ctx)}\n`)}${ctaBand(ctx, cta)}
${nextCard(ctx, next)}`,
});
