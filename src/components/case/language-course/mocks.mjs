// The three parts of the landing page that the legacy case page drew from the landing page's own markup: pricing,
// teachers and reviews, rebuilt as HTML in the page. Vlad's decision 6, option A: on phones each shows its laptop
// layout scaled down to the width of its frame, like a screenshot of the design; its text stays real text. The frame
// carries data-scaled-mock, the one place the 12 px rule does not apply (tests/lib/browser.mjs). Their buttons are
// pictures of buttons, not controls. English on both pages: the landing page's own words.

import { html, attrs } from '../../../../build/lib/html.mjs';
import { pricing as PRICING, reviews as REVIEWS, teachers as TEACHERS } from '../../../data/cases/language-course/mocks.mjs';
import { picture } from './common.mjs';

/** The heading of a mock, its second part underlined in red, and the line under it. */
const top = ({ title: [plain, marked], lead }) => html`<p class="lc-mock__title">${plain} <span class="lc-mock__mark">${marked}</span></p>
<p class="lc-mock__lead">${lead}</p>`;

/** A photo of a person in a mock; its description in the page's language. */
const photo = (ctx, person, name) => picture(ctx, { file: person.photo, alt: person.alt, name, lang: ctx.lang === 'en' ? null : ctx.lang });

function pricing() {
  const plan = (item) => html`<li class="lc-plan${item.chosen ? ' lc-plan--chosen' : ''}"><p class="lc-plan__name">${item.name}</p><p class="lc-plan__price">${item.price} <span class="lc-plan__unit">${PRICING.unit}</span></p><p class="lc-plan__text">${item.text}</p><span class="lc-plan__button">${PRICING.button}</span></li>`;
  return html`${top(PRICING)}
<ul class="lc-plans">${PRICING.plans.map(plan)}</ul>`;
}

function teachers(ctx) {
  const person = (item) => html`<li class="lc-teacher">${photo(ctx, item, 'lc-teacher__photo')}<p class="lc-teacher__name">${item.name}</p><p class="lc-teacher__text">${item.text}</p></li>`;
  return html`${top(TEACHERS)}
<ul class="lc-teachers">${TEACHERS.people.map(person)}</ul>`;
}

function reviews(ctx) {
  const person = (item) => html`<li class="lc-review"><div class="lc-review__head">${photo(ctx, item, 'lc-review__photo')}<div><p class="lc-review__name">${item.name}</p><p class="lc-review__role">${REVIEWS.role}</p></div></div><p class="lc-review__text">${item.text}</p></li>`;
  return html`${top(REVIEWS)}
<ul class="lc-reviews">${REVIEWS.people.map(person)}</ul>`;
}

const MOCKS = { pricing, teachers, reviews };

/** The frame of a mock: the width its scaled layout measures against on phones. */
export function mock(ctx, name, className) {
  return html`<div${attrs({ class: `${className} lc-mock lc-mock--${name}`, 'data-scaled-mock': true, lang: ctx.lang === 'en' ? null : 'en' })}><div class="lc-mock__page">
${MOCKS[name](ctx)}
</div></div>`;
}
