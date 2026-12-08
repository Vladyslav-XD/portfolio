// The CHARON case page: /charon.html and /uk/charon.html. The project and its live concept site first (the hero),
// then the case study in nine sections, the call to action and the next project. Texts: src/data/cases/charon/.

import { html } from '../../../build/lib/html.mjs';
import { casePage } from '../case.mjs';
import { ctaBand, nextCard } from '../../components/case/parts.mjs';
import { brief, hero } from '../../components/case/charon/intro.mjs';
import { journey, process } from '../../components/case/charon/process.mjs';
import { atmosphere, tone, visual } from '../../components/case/charon/tone.mjs';
import { cart, outcomes, screens } from '../../components/case/charon/cart.mjs';
import { meta } from '../../data/cases/charon/intro.mjs';
import { cta, next } from '../../data/cases/charon/cart.mjs';

const SECTIONS = [hero, brief, process, journey, tone, visual, atmosphere, cart, screens, outcomes];

export const charon = casePage({
  id: 'charon',
  title: meta.title,
  description: meta.description,
  styles: ['fonts-charon.css', 'case/charon-intro.css', 'case/charon-process.css', 'case/charon-tone.css', 'case/charon-cart.css'],
  script: 'pages/case-charon.js',
  sections: (ctx) => html`${SECTIONS.map((section) => html`${section(ctx)}\n`)}${ctaBand(ctx, cta)}
${nextCard(ctx, next)}`,
});
