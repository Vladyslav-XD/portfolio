// Site header: logo, back link, laptop navigation, phone music button, menu button and the phone menu.

import { html, attrs } from '../../build/lib/html.mjs';
import { site, navigation, letsTalk, labels } from '../data/site.mjs';
import { arrow } from './arrow.mjs';
import { musicToggle } from './music-toggle.mjs';
import { themeToggle, themeControl } from './theme-toggle.mjs';
import { langSwitch, langControl } from './lang-switch.mjs';

function navLink(ctx, item, current) {
  const label = ctx.t(item.label);
  if (item.id === current) return html`<span class="site-nav__link site-nav__link--current" aria-current="page">${label}</span>`;
  return html`<a class="site-nav__link" href="${ctx.href(item.page, item.hash)}">${label}</a>`;
}

function siteNav(ctx, current, items) {
  return html`<nav class="site-nav" aria-label="${ctx.t(labels.menu)}">${items.map((item) => navLink(ctx, item, current))}<div class="site-nav__cell u-js-only">${musicToggle({ ctx })}</div>${themeToggle({ ctx })}${langSwitch({ ctx })}<a class="site-nav__talk" href="${ctx.href(letsTalk.page, letsTalk.hash)}">${ctx.t(letsTalk.label)}</a></nav>`;
}

function menuButton(ctx) {
  const button = attrs({
    type: 'button',
    class: 'menu-button t-label u-js-only',
    'data-js': 'menu-button',
    'aria-expanded': 'false',
    'aria-controls': 'phone-menu',
    'aria-label': ctx.t(labels.menuOpenName),
    'data-label-open': ctx.t(labels.menuOpenName),
    'data-label-close': ctx.t(labels.menuCloseName),
  });
  return html`<button${button}><span data-js="menu-button-open">${ctx.t(labels.menuOpen)}</span><span class="menu-button__close" data-js="menu-button-close" hidden>${ctx.t(labels.menuClose)} ${arrow('✕')}</span></button>`;
}

function phoneMenu(ctx, current, items) {
  const links = items.map((item) => html`<a class="phone-menu__link" href="${ctx.href(item.page, item.hash)}"${attrs({ 'aria-current': item.id === current ? 'page' : null })}>${ctx.t(item.label)}</a>`);
  return html`<nav class="phone-menu" id="phone-menu" aria-label="${ctx.t(labels.menu)}" data-js="phone-menu">${links}<div class="phone-menu__controls">${themeControl({ ctx })}${langControl({ ctx })}</div><a class="phone-menu__talk" href="${ctx.href(letsTalk.page, letsTalk.hash)}">${ctx.t(letsTalk.label)} ${arrow('→')}</a></nav>`;
}

/** The Back link: "← Back" to the home page, or a link of the page's own ({ label, href }: a story's "← All work"). */
function backLink(ctx, back, home) {
  if (!back) return null;
  const { label, href } = back === true ? { label: ctx.t(labels.back), href: home } : back;
  return html`<a class="site-header__back t-label" href="${href}">${arrow('←')} ${label}</a>`;
}

/**
 * props: ctx, current (id of the navigation item of this page), back (false on the home page: no Back link;
 * { label, href } for a link of the page's own), items (the navigation items to show: all of them, unless the
 * page has fewer, as the app pages' Work · Paintings).
 */
export function siteHeader({ ctx, current, back = true, items = navigation }) {
  const home = ctx.href('home');
  return html`<header class="site-header">
<div class="site-header__bar"><a class="site-header__home" href="${home}"><span class="logo-mark t-display">${site.logo}</span><span class="u-sr-only">, ${ctx.t(labels.home)}</span></a>${backLink(ctx, back, home)}${siteNav(ctx, current, items)}<div class="site-header__music u-js-only">${musicToggle({ ctx, phone: true })}</div>${menuButton(ctx)}</div>
${phoneMenu(ctx, current, items)}
</header>`;
}
