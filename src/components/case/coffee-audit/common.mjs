// Parts the E-commerce UX Audit case page uses in many sections: a text with bold runs, the head of a section, the tag
// of a finding, a finding card, a screenshot with its numbered marks, a "Should be" block and its list. The markup is
// kept lean (descendant selectors in the style sheets): the page holds the whole report in one language, within the
// case budget of 120 KB.

import { html, SafeHtml, esc } from '../../../../build/lib/html.mjs';
import { caseHead } from '../parts.mjs';
import { levels } from '../../../data/cases/coffee-audit/intro.mjs';

const FOLDER = '/assets/images/coffee-audit/';

/** A legacy text that holds <strong>, <b> or <br>: everything is escaped, then only those tags come back. */
export const rich = (ctx, text) => new SafeHtml(esc(ctx.t(text)).replace(/&lt;(\/?)(strong|b)&gt;/g, '<$1$2>').replace(/&lt;br&gt;/g, '<br>'));

/** The label, title and lead of a section (the shared head; the audit's look is in coffee-audit-base.css). */
export const head = (ctx, { label, title, lead }) => caseHead(ctx, { kicker: label, title, lead });

/** A small label in the label face (THE BRAND, WHERE IT BREAKS…). */
export const k = (ctx, text, name = '') => html`<p class="ca-k${name}">${ctx.t(text)}</p>`;

/** The tag of a finding (its first child): its colour comes from the data-sev of the finding. */
export const sevTag = (ctx, level) => html`<b>${ctx.t(levels[level])}</b>`;

/**
 * A finding: its tag, its title and its text, or its labelled parts ([label, text, label, text]). `data-sev` lets the
 * filter of findings find it.
 */
export function finding(ctx, item, name = '') {
  const body = item.parts
    ? item.parts.map((part, i) => (i % 2 ? html`<p>${rich(ctx, part)}</p>` : k(ctx, part)))
    : [item.text, ...(item.more || [])].map((text) => html`<p>${rich(ctx, text)}</p>`);
  return html`<div${name ? html` class="${name}"` : null} data-sev="${item.sev}">${sevTag(ctx, item.sev)}<h3>${ctx.t(item.title)}</h3>${body}</div>`;
}

/** A grid of findings with 5 px rules between them (`name`: the grid's own class). */
export const findings = (ctx, items, name = '') => html`<div class="ca-cards${name ? ` ${name}` : ''}">${items.map((item) => finding(ctx, item))}</div>`;

/** A picture of the case, lazy unless `eager`. */
export function picture(ctx, { file, alt, name, eager = false }) {
  const image = ctx.image(FOLDER + file);
  return html`<img${name ? html` class="${name}"` : null} src="${image.src}" width="${image.width}" height="${image.height}" alt="${ctx.t(alt)}"${eager ? null : html` loading="lazy" decoding="async"`}>`;
}

/** The numbered red marks over a screenshot (hidden from screen readers: the list under it says the same). */
const marks = (count) => html`<span aria-hidden="true">${Array.from({ length: count }, (_, i) => html`<i>${i + 1}</i>`)}</span>`;

/** The list of what the marks point to, 1, 2, 3… */
export const markList = (ctx, items) => html`<ol class="ca-marklist">${items.map((item) => html`<li>${rich(ctx, item)}</li>`)}</ol>`;

/**
 * A screenshot from the site with its marks (positioned by the case's style sheet: `name` names the figure), its source,
 * its caption and what the marks point to.
 */
export function shot(ctx, { file, alt, name, source, caption, label, items }) {
  return html`<figure class="ca-fig ${name}"><div class="ca-fig__shot">${picture(ctx, { file, alt })}${marks(items.length)}</div><figcaption><p class="ca-k ca-red">${ctx.t(source)}</p>${caption ? html`<p>${rich(ctx, caption)}</p>` : null}${label ? k(ctx, label) : null}${markList(ctx, items)}</figcaption></figure>`;
}

/** The blue "Should be" tag and the title of a proposal (the first children of a .ca-fix block). */
export const should = (ctx, { tag, title }) => html`<b>${ctx.t(tag)}</b><h3>${ctx.t(title)}</h3>`;

/** A list with blue squares (what the proposal changes). */
export const notes = (ctx, items, name = '') => html`<ul class="ca-notes${name}">${items.map((item) => html`<li>${rich(ctx, item)}</li>`)}</ul>`;
