// The footer of the home page: where else to find Vlad (CV, email, LinkedIn, GitHub), WhatsApp with its QR code
// (laptops), then the name, the Privacy control and the place.

import { html, attrs } from '../../../build/lib/html.mjs';
import { site } from '../../data/site.mjs';
import { contact } from '../../data/contact.mjs';
import { footer } from '../../data/talk.mjs';
import { arrow } from '../arrow.mjs';
import { privacyOpen } from '../privacy-open.mjs';

const NEW_TAB = { target: '_blank', rel: 'noopener noreferrer' };

function pill(text, glyph, link) {
  return html`<a${attrs({ class: 'home-footer__pill', ...link })}>${text} ${arrow(glyph)}</a>`;
}

function whatsapp(ctx) {
  const { t } = ctx;
  const qr = ctx.image(contact.qr);
  return html`<div class="whatsapp"><img${attrs({ class: 'whatsapp__qr', src: qr.src, alt: t(footer.qrAlt), width: qr.width, height: qr.height, loading: 'lazy', decoding: 'async' })}><div class="whatsapp__text"><p class="whatsapp__title t-display">${footer.whatsapp}</p><p class="whatsapp__note t-label">${t(footer.scan)}</p><a${attrs({ class: 'whatsapp__link', href: contact.whatsapp, ...NEW_TAB })}>${t(footer.message)} ${arrow('→')}</a></div></div>`;
}

export function homeFooter(ctx) {
  const { t } = ctx;
  const links = [
    pill(t(footer.cv), '↓', { href: contact.cv.file, download: contact.cv.saveAs, ...NEW_TAB }),
    pill(footer.email, '↗', { href: `mailto:${contact.email}` }),
    pill(footer.linkedin, '↗', { href: contact.linkedin }),
    pill(footer.github, '↗', { href: contact.github, ...NEW_TAB }),
  ];
  return html`<footer class="home-footer">
<div class="home-footer__top"><div><p class="home-footer__label t-label">${t(footer.elsewhere)}</p><div class="home-footer__links">${links}</div></div>${whatsapp(ctx)}</div>
<div class="home-footer__bottom"><p class="home-footer__brand"><span class="home-footer__name t-display t-name">${site.brand}</span><span class="home-footer__year t-label">${footer.year}</span></p><div class="home-footer__end">${privacyOpen({ t })}<span class="home-footer__place t-label">${t(footer.place)}</span></div></div>
</footer>`;
}
