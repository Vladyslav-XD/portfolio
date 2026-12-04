// More about me. Without scripts the section is open. With scripts it starts closed and its heading is the button
// that opens it (features/about.js). Inside: four facts and the cat, the charts and the album
// (components/home/endurance.mjs), the habits and the fundraising band.

import { html, attrs } from '../../../build/lib/html.mjs';
import { about, habits, fund } from '../../data/about.mjs';
import { arrow } from '../arrow.mjs';
import { mark } from './mark.mjs';
import { homeEndurance } from './endurance.mjs';

const SPEAKER = html`<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><polygon points="4,9 8,9 13,5 13,19 8,15 4,15"/><path d="M16.5 9.5a4 4 0 0 1 0 5"/><path d="M19 7a7.5 7.5 0 0 1 0 10"/></svg>`;

function nameFact({ t }) {
  const { name } = about;
  const hear = attrs({ type: 'button', class: 'about-fact__hear t-label u-js-only', 'aria-label': t(name.hear), 'data-js': 'pronounce', 'data-say': name.say });
  return html`<div class="about-fact about-fact--name">${mark('red', t(name.label))}<p class="about-fact__name"><span class="about-fact__full t-display">${name.value}</span> <span class="about-fact__short">${t(name.short)}</span></p><button${hear}><span aria-hidden="true">${name.sound}</span>${SPEAKER}</button></div>`;
}

/** The distance line stays hidden until the script knows roughly where the visitor is (features/distance.js). */
function locationFact({ t }) {
  const { location } = about;
  const distance = attrs({ class: 'about-fact__distance', hidden: true, 'data-js': 'distance', 'data-near': t(location.near), 'data-unit': t(location.unit) });
  return html`<div class="about-fact">${mark('blue', t(location.label))}<p class="about-fact__text">${t(location.text)}</p><p${distance}>${t(location.before)}<span class="about-fact__km" data-js="distance-value"></span>${t(location.after)}</p><p class="about-fact__note t-label" hidden data-js="distance-note">${t(location.note)}</p></div>`;
}

function artFact(ctx) {
  const { t } = ctx;
  return html`<div class="about-fact">${mark('black', t(about.art.label))}<p class="about-fact__text">${t(about.art.before)}<a class="about-fact__link" href="${ctx.href('art')}">${t(about.art.link)}</a>${t(about.art.after)}</p></div>`;
}

/** Two photos in one place: the script and a hover on laptops swap them (aria-pressed on the button). */
function cat(ctx) {
  const { t } = ctx;
  const images = ['vlad', 'smile'].map((mood) => {
    const image = ctx.image(`/assets/images/home/cat-${mood}.webp`);
    return html`<img${attrs({ class: `about-cat__image about-cat__image--${mood}`, src: image.src, alt: '', width: image.width, height: image.height, loading: 'lazy', decoding: 'async' })}>`;
  });
  return html`<div class="about-cat"><p class="about-cat__line t-display">${t(about.cat.line)}</p><button type="button" class="about-cat__button" aria-pressed="false" data-js="cat"><span class="about-cat__photo">${images}</span><span class="about-cat__caption t-label">${t(about.cat.caption)}</span></button></div>`;
}

function intro(ctx) {
  const { t } = ctx;
  const outside = html`<div class="about-fact">${mark('yellow', t(about.outside.label))}<p class="about-fact__text">${t(about.outside.text)}</p></div>`;
  return html`<div class="about-intro"><div class="about-intro__facts">${nameFact(ctx)}${locationFact(ctx)}${outside}${artFact(ctx)}</div>${cat(ctx)}</div>`;
}

/** One habit, two layouts: a column on laptops; on phones its head is a button and one habit is open at a time. */
function habit({ t }, item, index) {
  const number = String(index + 1).padStart(2, '0');
  const id = `habit-${index + 1}`;
  const toggle = attrs({ type: 'button', class: 'habit__toggle u-js-only', 'aria-expanded': 'true', 'aria-controls': `${id}-more`, 'aria-labelledby': id, 'data-js': 'habit-toggle' });
  const part = (kind, label, text) => html`<p class="habit__part habit__part--${kind}"><span class="habit__label t-label">${label}</span><span>${text}</span></p>`;
  return html`<div class="habit habit--${item.accent}" data-js="habit" data-keep="data-open"><div class="habit__head"><span class="mark__square mark__square--${item.colour}"></span><span class="habit__number t-label">${number}</span><h4 class="habit__title t-display" id="${id}">${t(item.title)}</h4><button${toggle}><span class="habit__sign t-label" aria-hidden="true"></span></button></div><div class="habit__more" id="${id}-more">${part('sport', t(habits.sport), t(item.sport))}${part('work', t(habits.work), t(item.work))}</div></div>`;
}

function homeHabits(ctx) {
  const { t } = ctx;
  return html`<div class="habits"><div class="habits__intro">${mark('blue', t(habits.label))}<h3 class="habits__heading t-display">${t(habits.heading)}</h3><p class="habits__text">${t(habits.text)}</p></div><div class="habits__list" data-js="habits">${habits.items.map((item, index) => habit(ctx, item, index))}</div></div>`;
}

function homeFund({ t, lang }) {
  const links = fund.links.map((link, index) => {
    const href = typeof link.href === 'string' ? link.href : link.href[lang];
    return html`<a class="fund__link fund__link--${index === 0 ? 'solid' : 'outline'} t-label" href="${href}" target="_blank" rel="noopener noreferrer">${t(link.text)} ${arrow('→')}</a>`;
  });
  return html`<div class="fund">${mark('yellow', t(fund.label))}<h3 class="fund__heading t-display">${t(fund.heading)}</h3><p class="fund__text">${t(fund.text)}</p><div class="fund__links">${links}</div></div>`;
}

export function homeAbout(ctx) {
  const { t } = ctx;
  const toggle = attrs({ type: 'button', class: 'about__toggle', 'aria-expanded': 'true', 'aria-controls': 'about-panel', 'data-js': 'about-toggle' });
  return html`<section class="about" id="about" data-js="about" data-keep="data-open">
<h2 class="about__heading"><button${toggle}><span class="about__title t-display">${t(about.heading)}</span><span class="about__sign t-label u-js-only" aria-hidden="true">+</span></button></h2>
<div class="about__panel" id="about-panel" data-js="about-panel"><div class="about__inner">
${intro(ctx)}
${homeEndurance(ctx)}
${homeHabits(ctx)}
${homeFund(ctx)}
</div></div>
</section>`;
}
