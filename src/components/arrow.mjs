// A decorative arrow next to a label. Screen readers skip it.

import { html } from '../../build/lib/html.mjs';

export function arrow(glyph) {
  return html`<span aria-hidden="true">${glyph}</span>`;
}
