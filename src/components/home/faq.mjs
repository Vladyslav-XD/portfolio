// Questions, answered. Without scripts every answer is open. With scripts a question is a button that opens its
// answer, one at a time (features/faq.js).

import { html, attrs } from '../../../build/lib/html.mjs';
import { faq } from '../../data/faq.mjs';

function item({ t }, entry, index) {
  const number = String(index + 1).padStart(2, '0');
  const id = `faq-${index + 1}`;
  const question = attrs({ type: 'button', class: 'faq-item__question', 'aria-expanded': 'true', 'aria-controls': id, 'data-js': 'faq-question' });
  const answer = entry.answer.map((paragraph) => html`<p class="faq-item__paragraph">${t(paragraph)}</p>`);
  return html`<div class="faq-item faq-item--${entry.colour}" data-js="faq-item" data-keep="data-open"><h3 class="faq-item__heading"><button${question}><span class="faq-item__number t-label">${number}</span><span class="faq-item__text t-display">${t(entry.question)}</span><span class="faq-item__sign t-label u-js-only" aria-hidden="true">+</span></button></h3><div class="faq-item__answer" id="${id}"><div class="faq-item__copy">${answer}</div></div></div>`;
}

export function homeFaq(ctx) {
  const { t } = ctx;
  return html`<section class="faq" id="faq">
<div class="faq__head"><h2 class="faq__title t-display">${t(faq.heading)}</h2><span class="faq__kicker t-label">${faq.kicker}</span></div>
<div class="faq__list">
${faq.items.map((entry, index) => item(ctx, entry, index))}</div>
</section>`;
}
