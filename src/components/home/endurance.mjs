// Beyond the desk: the charts (marathon majors, the sub-3 project, open water) and the photo album next to them.
// A chart row or a major that was run shows its entry of the album (features/album.js). Without scripts the
// album shows its first frame and the bars stand at their full length.

import { html, attrs } from '../../../build/lib/html.mjs';
import { endurance } from '../../data/about.mjs';
import { album } from '../../data/album.mjs';
import { arrow } from '../arrow.mjs';
import { mark } from './mark.mjs';

const text = (ctx, value) => (typeof value === 'string' ? value : ctx.t(value));
const event = (id) => ({ 'data-js': 'album-event', 'data-event': id });

function chartHead(colour, label, goal) {
  return html`<div class="chart-head">${mark(colour, label)}<span class="chart-head__goal t-label">${goal}</span></div>`;
}

function major({ t }, city) {
  if (!city.event) return html`<div class="major"><span class="major__name t-label">${t(city.name)}</span><span class="major__time t-label" aria-hidden="true">—:—:—</span><span class="u-sr-only">${t(endurance.majors.notRun)}</span></div>`;
  return html`<div${attrs({ class: `major major--${city.colour}`, ...event(city.event) })}><span class="major__name t-label">${t(city.name)}</span><span class="major__time t-label">${city.time}</span></div>`;
}

function majors(ctx) {
  const { t } = ctx;
  return html`<div class="majors">${chartHead('yellow', t(endurance.majors.label), t(endurance.majors.done))}<div class="majors__list">${endurance.majors.cities.map((city) => major(ctx, city))}</div></div>`;
}

/** A bar: the track, the fill (its length is in the style sheet, by event) and, for a swim, the distance at its end. */
function chartRow(ctx, row) {
  const { t } = ctx;
  const best = row.best ? html`<span class="chart-row__best">${endurance.best}</span>` : null;
  const result = best || row.time ? html`<span class="chart-row__result t-label">${best}${row.time ? html`<span class="chart-row__time">${row.time}</span>` : null}</span>` : null;
  const km = row.km ? html`<span class="chart-row__km t-label">${text(ctx, row.km)}</span>` : null;
  return html`<div${attrs({ class: 'chart-row', ...event(row.event) })}><div class="chart-row__head"><span class="chart-row__place t-label"><span>${t(row.place)}</span><span class="chart-row__where"> · </span><span class="chart-row__where">${t(row.where)}</span></span>${result}</div><div class="chart-row__bar"><div class="chart-row__fill chart-row__fill--${row.event}">${km}</div></div></div>`;
}

function chart(ctx, kind, colour) {
  const data = endurance[kind];
  return html`<div class="chart chart--${kind}">${chartHead(colour, ctx.t(data.label), ctx.t(data.goal))}<div class="chart__rows">${data.rows.map((row) => chartRow(ctx, row))}</div><div class="chart__axis t-label"><span class="chart__from">${text(ctx, data.from)}</span><span class="chart__to">${text(ctx, data.to)}</span></div><p class="chart__note">${ctx.t(data.note)}</p></div>`;
}

/** The first frame of the first entry is in the HTML; the others get their file when their entry is near. */
function frame(ctx, entry, first) {
  const base = { class: `album__frame album__frame--${entry.key}`, 'data-js': 'album-frame', 'data-on': first };
  if (entry.video) {
    const poster = first ? { poster: entry.poster } : { 'data-poster': entry.poster };
    return html`<video${attrs({ ...base, ...poster, 'data-src': entry.video, muted: true, loop: true, playsinline: true, preload: 'none', disablepictureinpicture: true, 'aria-label': ctx.t(entry.alt) })}></video>`;
  }
  const image = ctx.image(entry.src);
  return html`<img${attrs({ ...base, [first ? 'src' : 'data-src']: image.src, alt: ctx.t(entry.alt), width: image.width, height: image.height, loading: 'lazy', decoding: 'async', draggable: 'false' })}>`;
}

function slot(ctx, entry, index) {
  const frames = entry.frames.map((item, at) => frame(ctx, item, index === 0 && at === 0));
  const dots = entry.frames.length > 1 ? html`<div class="album__dots" aria-hidden="true">${entry.frames.map((item, at) => html`<span${attrs({ class: 'album__dot', 'data-js': 'album-dot', 'data-on': at === 0 })}></span>`)}</div>` : null;
  return html`<div${attrs({ class: 'album__slot', 'data-js': 'album-slot', 'data-slot': entry.id, 'data-on': index === 0 })}>${frames}${dots}</div>`;
}

function caption(ctx, entry, item, first) {
  const { t } = ctx;
  const big = item.big ? html`<p class="album__big t-display"><span>${text(ctx, item.big)}</span>${item.time ? html` <span class="album__time t-label">${item.time}</span>` : null}</p>` : null;
  const line = item.line ? html`<p class="album__line t-display">${t(item.line)}</p>` : null;
  const more = item.text ? html`<p class="album__text">${t(item.text)}</p>` : null;
  const link = item.link ? html`<a class="album__link t-label" href="${ctx.href(item.link.page)}">${t(item.link.text)} ${arrow('→')}</a>` : null;
  const state = { class: `album__caption album__caption--${item.colour}`, 'data-js': 'album-caption', 'data-slot': entry.id, 'data-frames': item.frames ? item.frames.join(',') : null, 'data-on': first };
  return html`<div${attrs(state)}><p class="album__kicker t-label">${t(item.kicker)}</p>${big}${line}${more}${link}</div>`;
}

function homeAlbum(ctx) {
  const { t } = ctx;
  const captions = album.slots.flatMap((entry, index) => entry.captions.map((item, at) => caption(ctx, entry, item, index === 0 && at === 0)));
  const stage = attrs({ class: 'album__stage', role: 'region', 'aria-roledescription': 'album', 'aria-label': t(album.name), 'data-js': 'album-stage' });
  const go = (entry, index) => html`<button${attrs({ type: 'button', class: 'album__go', 'aria-label': t(entry.name), 'aria-current': String(index === 0), 'data-js': 'album-go', 'data-slot': entry.id, 'data-on': index === 0 })}><span class="album__square album__square--${entry.colour}"></span></button>`;
  const nav = (way, name, glyph) => html`<button type="button" class="album__nav t-label" aria-label="${name}" data-js="album-${way}">${arrow(glyph)}</button>`;
  const total = String(album.slots.length).padStart(2, '0');
  return html`<div class="album" data-js="album"><div${stage}>${album.slots.map((entry, index) => slot(ctx, entry, index))}<p class="album__tag t-label">${t(album.showing)}</p>${captions}</div><div class="album__bar u-js-only">${nav('previous', t(album.previous), '←')}<div class="album__index">${album.slots.map(go)}</div><span class="album__count t-label" aria-live="polite" data-js="album-count">01 / ${total}</span>${nav('next', t(album.next), '→')}</div></div>`;
}

export function homeEndurance(ctx) {
  const { t } = ctx;
  return html`<div class="endurance" data-js="endurance"><div class="endurance__charts"><div class="endurance__intro">${mark('red', t(endurance.label))}<h3 class="endurance__heading t-display">${t(endurance.heading)}</h3><p class="endurance__text">${t(endurance.text)}</p></div>${majors(ctx)}${chart(ctx, 'marathon', 'red')}${chart(ctx, 'water', 'blue')}</div>${homeAlbum(ctx)}</div>`;
}
