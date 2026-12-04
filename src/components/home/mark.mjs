// A small label with a coloured square in front: the kicker of the blocks of More about me.

import { html } from '../../../build/lib/html.mjs';

export function mark(colour, text) {
  return html`<p class="mark"><span class="mark__square mark__square--${colour}"></span><span class="mark__text t-label">${text}</span></p>`;
}
