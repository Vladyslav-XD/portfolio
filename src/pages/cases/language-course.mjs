// The Language Course Landing case page: /language-course.html and /uk/language-course.html. The hero, the brief, the
// UI kit, the landing page part by part (03 to 06), the call to action and the next project. Texts:
// src/data/cases/language-course/. No description of its own: the work row's lead line and description.

import { html } from '../../../build/lib/html.mjs';
import { casePage } from '../case.mjs';
import { ctaBand, nextCard } from '../../components/case/parts.mjs';
import { brief, hero, kit } from '../../components/case/language-course/intro.mjs';
import { landing } from '../../components/case/language-course/interface.mjs';
import { meta } from '../../data/cases/language-course/intro.mjs';
import { cta, next } from '../../data/cases/language-course/interface.mjs';

const SECTIONS = [hero, brief, kit, landing];

export const languageCourse = casePage({
  id: 'language-course',
  title: meta.title,
  styles: ['fonts-language-course.css', 'case/language-course-intro.css', 'case/language-course-parts.css', 'case/language-course-mocks.css'],
  script: 'pages/case-language-course.js',
  sections: (ctx) => html`${SECTIONS.map((section) => html`${section(ctx)}\n`)}${ctaBand(ctx, cta)}
${nextCard(ctx, next)}`,
});
