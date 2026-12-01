// Theme switch. Both icons and both spoken names are in the markup; CSS shows the pair of the current theme.

import { html } from '../../build/lib/html.mjs';
import { labels } from '../data/site.mjs';

function names(ctx) {
  return html`<span class="u-sr-only" data-theme-only="light">${ctx.t(labels.themeToDark)}</span><span class="u-sr-only" data-theme-only="dark">${ctx.t(labels.themeToLight)}</span>`;
}

const icons = html`<span aria-hidden="true" data-theme-only="light">☾</span><span aria-hidden="true" data-theme-only="dark">☀</span>`;

/** The icon-only switch of the laptop header. */
export function themeToggle({ ctx }) {
  return html`<button type="button" class="theme-toggle t-label u-js-only" data-js="theme-toggle">${icons}${names(ctx)}</button>`;
}

/** The labelled switch of the phone menu. */
export function themeControl({ ctx }) {
  return html`<button type="button" class="phone-menu__control t-label u-js-only" data-js="theme-toggle"><span>${ctx.t(labels.theme)}</span> ${names(ctx)}${icons}</button>`;
}
