// The E-commerce UX Audit case page: /coffee-audit.html and /uk/coffee-audit.html. The hero, the filter of findings,
// the audit in eighteen sections, the call to action and the next project. Texts: src/data/cases/coffee-audit/.

import { html } from '../../../build/lib/html.mjs';
import { casePage } from '../case.mjs';
import { ctaBand, nextCard } from '../../components/case/parts.mjs';
import { assessment, context, filter, hero, works } from '../../components/case/coffee-audit/intro.mjs';
import { card, journey, scenarios } from '../../components/case/coffee-audit/choose.mjs';
import { checkout, copy, product } from '../../components/case/coffee-audit/shop.mjs';
import { structure, tone, trust } from '../../components/case/coffee-audit/trust.mjs';
import { mobile } from '../../components/case/coffee-audit/mobile.mjs';
import { benchmark, math, technical } from '../../components/case/coffee-audit/numbers.mjs';
import { learnings, plan } from '../../components/case/coffee-audit/plan.mjs';
import { meta } from '../../data/cases/coffee-audit/intro.mjs';
import { cta, next } from '../../data/cases/coffee-audit/plan.mjs';

const SECTIONS = [hero, filter, context, assessment, works, scenarios, journey, card, copy, product, checkout, trust, structure, tone, mobile, technical, benchmark, math,
  plan, learnings];

export const coffeeAudit = casePage({
  id: 'coffee-audit',
  title: meta.title,
  description: meta.description,
  styles: ['case/coffee-audit-base.css', 'case/coffee-audit-intro.css', 'case/coffee-audit-choose.css', 'case/coffee-audit-shop.css', 'case/coffee-audit-trust.css', 'case/coffee-audit-mobile.css',
    'case/coffee-audit-numbers.css', 'case/coffee-audit-plan.css'],
  script: 'pages/case-coffee-audit.js',
  sections: (ctx) => html`${SECTIONS.map((section) => html`${section(ctx)}\n`)}${ctaBand(ctx, cta)}
${nextCard(ctx, next)}`,
});
