// E-commerce UX Audit case page, sections 07 to 09: errors in data and copy, the product page, the cart and the order
// form. Each shows a screenshot from the site beside a mock of how it should be, in the shop's own look (.ca-shop).
// A mock's texts come in reading order (src/data/cases/coffee-audit/), so each mock below reads them in turn.

import { html } from '../../../../build/lib/html.mjs';
import { caseSection } from '../parts.mjs';
import { data as DATA } from '../../../data/cases/coffee-audit/copy.mjs';
import { product as PRODUCT } from '../../../data/cases/coffee-audit/product.mjs';
import { checkout as CHECKOUT } from '../../../data/cases/coffee-audit/checkout.mjs';
import { findings, head, k, notes, picture, rich, sevTag, shot, should } from './common.mjs';

/** The figure's class: the marks of each screenshot have their places in the style sheet. */
const figName = (file) => `ca-m-${file.replace(/\.\w+$/, '')}`;
/** A "Should be" block: tag, title, the mock and what changes. */
const fixBlock = (ctx, fix, mock) => html`<div class="ca-fix">${should(ctx, fix)}${mock}${notes(ctx, fix.notes)}</div>`;
/** A screenshot and its "Should be" side by side. */
const pair = (ctx, data, mock, name = '') => html`<div class="ca-grid ca-pair${name}">${shot(ctx, { ...data.shot, name: figName(data.shot.file) })}${fixBlock(ctx, data.fix, mock)}</div>`;
/** Reads a mock's texts in turn. */
const reader = (ctx, texts) => { let i = 0; return () => ctx.t(texts[i++]); };

function originMock(ctx) {
  const next = reader(ctx, DATA.fix.mock);
  const item = () => html`<li><i></i><b>${next()}</b><span>${next()}</span><span><b>${next()}</b> ${next()}</span></li>`;
  return html`<ul class="ca-origin">${item()}${item()}${item()}</ul>`;
}

export function copy(ctx) {
  return caseSection({
    id: 'ca-s07',
    name: 'ca-copy',
    body: html`${head(ctx, DATA)}${pair(ctx, DATA, originMock(ctx))}
${findings(ctx, DATA.findings)}`,
  });
}

function buyMock(ctx) {
  const next = reader(ctx, PRODUCT.fix.mock);
  return html`<div class="ca-shop"><b>${next()}</b><p>${next()}</p><p class="ca-tags"><span>${next()}</span><span>${next()}</span><span>${next()}</span></p><p class="ca-price"><b>${next()}</b><small>${next()}</small></p><small class="ca-link">${next()}</small><p class="ca-field"><span>${next()}</span><i>${next()}</i><small>${next()}</small></p><p class="ca-field"><span>${next()}</span><span class="ca-seg"><mark>${next()}</mark><span>${next()}</span></span></p><p class="ca-buyrow"><span>${next()}<span>${next()}</span>${next()}</span><span class="ca-cta">${next()}</span></p></div>`;
}

function description(ctx) {
  const { t } = ctx;
  const { text, blocks } = PRODUCT;
  return html`<div class="ca-grid ca-descr"><div class="ca-descr__now" data-sev="${text.sev}">${sevTag(ctx, text.sev)}<h3>${t(text.title)}</h3><p>${t(text.text)}</p><div class="ca-fig__shot ca-m-descr">${picture(ctx, { ...text.shot, name: 'ca-fig__image' })}<span aria-hidden="true"><i>1</i></span></div><div>${k(ctx, text.shot.source, ' ca-red')}<ol class="ca-marklist">${text.shot.items.map((item) => html`<li>${t(item)}</li>`)}</ol></div><p class="ca-descr__end">${t(text.end)}</p></div>
<div class="ca-descr__should">${k(ctx, blocks.label)}<div class="ca-descr__blocks">${blocks.items.map((item) => html`<div><h4>${t(item.title)}</h4><p>${t(item.text)}</p></div>`)}</div><p>${t(blocks.note)}</p></div></div>`;
}

export function product(ctx) {
  return caseSection({
    id: 'ca-s08',
    tone: 'surface',
    name: 'ca-product',
    body: html`${head(ctx, PRODUCT)}${pair(ctx, PRODUCT, buyMock(ctx))}
${findings(ctx, PRODUCT.findings)}
${description(ctx)}`,
  });
}

function cartMock(ctx, texts) {
  const next = reader(ctx, texts);
  return html`<div class="ca-shop ca-cart"><p class="ca-cart__item"><i></i><span><b>${next()}</b>${next()}</span><b>${next()}</b></p><p class="ca-cart__sum"><span>${next()}<span>${next()}</span></span><span>${next()}<span>${next()}</span></span><span>${next()}<span>${next()}</span></span><small>${next()}</small></p><p class="ca-cart__more"><span>${next()}</span><span>${next()}<span>${next()}</span></span></p><span class="ca-cta">${next()}</span><small class="ca-link">${next()}</small></div>`;
}

function deliveryMock(ctx, texts) {
  const next = reader(ctx, texts);
  const radio = (on) => html`<span class="ca-radio${on ? ' ca-radio--on' : ''}">${next()}</span>`;
  return html`<div class="ca-shop ca-deliv"><span class="ca-shop__k">${next()}</span>${radio(true)}<p class="ca-field ca-deliv__fields"><span>${next()}</span><i>${next()}</i><span>${next()}</span><i class="ca-hint">${next()}</i></p>${radio()}${radio()}<span class="ca-shop__k">${next()}</span>${radio(true)}${radio()}</div>`;
}

function formMock(ctx, texts) {
  const next = reader(ctx, texts);
  return html`<div class="ca-shop"><p class="ca-field"><span>${next()}</span><i>${next()}</i><span>${next()}</span><i class="ca-hint">${next()}</i><span>${next()}</span><i class="ca-hint">${next()}</i><span>${next()}</span><span class="ca-seg"><span>${next()}</span><mark>${next()}</mark></span></p><p class="ca-agree"><span>${next()}</span>${next()}</p><span class="ca-cta">${next()}</span><small class="ca-center">${next()}</small></div>`;
}

const MOCKS = [cartMock, deliveryMock, formMock];

function reconstruction(ctx) {
  const next = reader(ctx, CHECKOUT.form);
  const mark = () => html`<i>${next()}</i>`;
  // Groups (their lines sit in the form's own column): the options (the first one chosen), the missing fields, the
  // inputs and the sums (the last one missing).
  return html`<div class="ca-shop ca-recon"><p class="ca-shop__k">${next()}</p><p class="ca-recon__k">${next()}${mark()}</p><div class="ca-recon__opts"><p>${next()}${mark()}</p><p>${next()}</p><p>${next()}</p></div><div class="ca-recon__none"><p>${next()}${mark()}</p><p>${next()}</p></div><p class="ca-recon__k">${next()}</p><div class="ca-recon__opts"><p>${next()}</p><p>${next()}</p></div><div class="ca-recon__ins"><p>${next()}</p><p>${next()}</p><p>${next()}</p><p>${next()}</p></div><div class="ca-recon__sums"><p><span>${next()}</span><b>${next()}</b></p><p><span>${next()}</span><b>${next()}</b></p><p><span>${next()}</span><span>${next()}${mark()}</span></p></div><span class="ca-cta">${next()}</span><span class="ca-cta">${next()}</span><p class="ca-recon__call"><span>${next()}</span><span>${next()}</span></p></div>`;
}

export function checkout(ctx) {
  const { t } = ctx;
  const column = (item, i) => html`<div class="ca-col">${shot(ctx, { ...item.shot, name: figName(item.shot.file) })}${fixBlock(ctx, item.fix, MOCKS[i](ctx, item.fix.mock))}</div>`;
  const step = ([number, text]) => html`<li><b>${t(number)}</b>${rich(ctx, text)}</li>`;
  return caseSection({
    id: 'ca-s09',
    name: 'ca-checkout',
    body: html`${head(ctx, CHECKOUT)}<div class="ca-grid ca-cols">${CHECKOUT.pairs.map(column)}</div>
<div class="ca-grid ca-recon__grid"><div class="ca-recon__cell">${reconstruction(ctx)}</div>${findings(ctx, CHECKOUT.findings, 'ca-recon__cards')}</div>
<div class="ca-box ca-path">${k(ctx, CHECKOUT.path.label)}<ol>${CHECKOUT.path.steps.map(step)}</ol></div>`,
  });
}
