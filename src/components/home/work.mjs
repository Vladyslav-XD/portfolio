// Selected Work: the list of projects. One row serves both layouts. On laptops the row opens its detail on hover
// and on keyboard focus, and the whole row is the link to the case page (the READ link, stretched over the row).
// On phones the head of the row is a button that opens the row (one at a time, features/work-list.js), and the
// open row ends with "Read the story" (the project's phone story; its case page while the story is not built)
// and "Let's Talk".

import { html, attrs } from '../../../build/lib/html.mjs';
import { work } from '../../data/work.mjs';
import { letsTalk } from '../../data/site.mjs';
import { arrow } from '../arrow.mjs';
import { storyHref } from '../story/links.mjs';

/** Where a group goes on phones: role and tools first, then the lists, then the other texts. */
function groupKind(group) {
  if (group.items) return 'list';
  return group.label === 'role' || group.label === 'tools' ? 'lead' : 'note';
}

function group({ t }, entry) {
  const content = entry.items
    ? html`<ul class="work-detail__list">${entry.items.map((item) => html`<li class="work-detail__item">${t(item)}</li>`)}</ul>`
    : t(entry.text);
  return html`<div class="work-detail__group work-detail__group--${groupKind(entry)}"><dt class="work-detail__label t-label">${t(work.labels[entry.label])}</dt><dd class="work-detail__text">${content}</dd></div>`;
}

function detail(ctx, row) {
  const columns = row.columns.map((column) => html`<dl class="work-detail__column">${column.map((entry) => group(ctx, entry))}</dl>`);
  return html`<div class="work-detail"><p class="work-detail__tagline t-display">${ctx.t(row.tagline)}</p><div class="work-detail__columns">${columns}</div></div>`;
}

/** Phones: what an open row ends with. */
function actions(ctx, row, id) {
  const { t } = ctx;
  const talk = html`<button type="button" class="work-row__talk u-js-only" data-js="talk-open">${t(letsTalk.label)} ${arrow('→')}</button>`;
  if (!row.page) return html`${row.nda ? html`<p class="work-row__no-case t-label">${t(work.noCase)}</p>` : null}<div class="work-row__actions work-row__actions--single">${talk}</div>`;
  const story = attrs({ class: 'work-row__story', href: storyHref(ctx, row.page), 'aria-label': t(work.readStoryName) + row.title, 'data-js': 'work-story', 'data-project': `${row.page}.html` });
  return html`<div class="work-row__actions" id="${id}-actions"><a${story}>${t(work.readStory)} ${arrow('→')}</a>${talk}</div>`;
}

/** Laptops: the end of the row. READ is the link of the whole row; work under NDA says so; row 12 has neither. */
function end(ctx, row, id) {
  if (!row.page) return null;
  const link = attrs({ class: 'work-row__read t-label', id: `${id}-read`, href: ctx.href(row.page), 'aria-labelledby': `${id}-title ${id}-read`, 'aria-describedby': `${id}-description`, 'data-js': 'work-read' });
  return html`<a${link}>${ctx.t(work.read)} ${arrow('→')}</a>`;
}

function workRow(ctx, row, index) {
  const { t } = ctx;
  const number = String(index + 1).padStart(2, '0');
  const id = `work-${number}`;
  const item = attrs({ class: `work-row work-row--${row.colour}`, 'data-js': 'work-row', 'data-keep': 'data-open', 'data-project': row.title, 'data-clickable': Boolean(row.page), 'data-extra': Boolean(row.extra) });
  const toggle = attrs({ type: 'button', class: 'work-row__toggle u-js-only', 'aria-expanded': 'false', 'aria-controls': `${id}-more`, 'aria-labelledby': `${id}-title`, 'aria-describedby': `${id}-meta`, 'data-js': 'work-toggle' });
  const nda = row.nda ? html`<span class="work-row__nda"><span class="work-row__nda-dot"> · </span>${t(work.nda)}</span>` : null;
  return html`<li${item}><span class="work-row__number t-label">${number}</span><div class="work-row__body"><div class="work-row__head"><h3 class="work-row__title t-display" id="${id}-title">${row.title}</h3><p class="work-row__meta t-label" id="${id}-meta">${t(row.meta)}${nda}</p></div><button${toggle}><span class="work-row__sign" aria-hidden="true"></span></button><div class="work-row__more" id="${id}-more"><p class="work-row__description" id="${id}-description">${t(row.description)}</p>${detail(ctx, row)}${actions(ctx, row, id)}</div></div>${end(ctx, row, id)}</li>\n`;
}

export function homeWork(ctx) {
  const { t } = ctx;
  const showAll = attrs({ type: 'button', class: 'work__show-all t-label u-js-only', 'aria-expanded': 'false', 'aria-controls': 'work-list', 'data-js': 'work-show-all' });
  return html`<section class="work" id="works" data-js="work" data-keep="data-all">
<div class="work__head"><h2 class="work__title t-display" data-js="work-title">${t(work.heading)}</h2><span class="work__kicker t-label">${t(work.kicker)}</span></div>
<ol class="work-list" id="work-list">
${work.rows.map((row, index) => workRow(ctx, row, index))}</ol>
<button${showAll}><span data-js="work-show-all-more">${t(work.showAll)} ${arrow('↓')}</span><span data-js="work-show-all-less" hidden>${t(work.collapse)} ${arrow('↑')}</span></button>
</section>`;
}
