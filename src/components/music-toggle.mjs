// Header music button. The script reads the labels of its states from the data attributes.

import { html, attrs } from '../../build/lib/html.mjs';
import { site, music } from '../data/site.mjs';

const bar = html`<span class="music-toggle__bar" data-js="music-bar"></span>`;

/** props: ctx, phone (the larger button in the phone header, which hides its label on narrow screens). */
export function musicToggle({ ctx, phone = false }) {
  const { t } = ctx;
  const button = attrs({
    type: 'button',
    class: phone ? 'music-toggle music-toggle--phone' : 'music-toggle',
    'aria-pressed': 'false',
    'data-js': 'music-toggle',
    'data-compact': phone,
    'data-track': site.musicTrack,
    'data-label-off': t(music.off),
    'data-label-on': t(music.on),
    'data-label-resume': t(music.resume),
    'data-label-play': t(music.play),
  });
  return html`<button${button}><span class="music-toggle__label" data-js="music-label"><span class="music-toggle__text" data-js="music-text">${t(music.off)}</span></span><span class="music-toggle__bars" aria-hidden="true">${[bar, bar, bar]}</span></button>`;
}
