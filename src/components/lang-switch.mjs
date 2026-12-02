// Language switch: a link to the same page in the other language. data-js marks it for analytics.

import { html } from '../../build/lib/html.mjs';
import { LANGS } from '../../build/lib/i18n.mjs';
import { labels, languageNames } from '../data/site.mjs';

// The spaces between the parts are for the spoken name; the flex layout ignores them.
function options(ctx) {
  return LANGS.map(({ code }, i) => html`${i > 0 ? html` <span class="lang-switch__slash">/</span> ` : null}<span class="${code === ctx.lang ? 'lang-switch__option lang-switch__option--current' : 'lang-switch__option'}">${languageNames[code]}</span>`);
}

/** "EN / УКР" in the laptop header. */
export function langSwitch({ ctx }) {
  return html`<a class="lang-switch t-label" href="${ctx.otherLanguage.path}" hreflang="${ctx.otherLanguage.lang}" data-js="language-switch">${options(ctx)} <span class="u-sr-only">${ctx.t(labels.languageSwitch)}</span></a>`;
}

/** "LANGUAGE  EN / УКР" in the phone menu. */
export function langControl({ ctx }) {
  return html`<a class="phone-menu__control t-label" href="${ctx.otherLanguage.path}" hreflang="${ctx.otherLanguage.lang}" data-js="language-switch"><span>${ctx.t(labels.language)}</span> <span class="phone-menu__values">${options(ctx)}</span> <span class="u-sr-only">${ctx.t(labels.languageSwitch)}</span></a>`;
}
