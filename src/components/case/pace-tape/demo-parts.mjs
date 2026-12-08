// What the demos of section 06 share: the two buttons of a demo with two options, and the demo's box.

import { html, attrs } from '../../../../build/lib/html.mjs';

/** The two buttons of a demo with two options. pressed: which one is pressed at first, 'a' or 'b'. */
export function toggle(ctx, options, pressed = 'b') {
  const button = (text, choice) => html`<button class="pt-toggle__button t-label" type="button" data-choice-of="${choice}" aria-pressed="${String(choice === pressed)}">${ctx.t(text)}</button>`;
  return html`<div class="pt-toggle u-js-only">${button(options[0], 'a')}${button(options[1], 'b')}</div>`;
}

/** A demo's box on the app's paper. */
export const demoBox = ({ name, choice, body }) => html`<div${attrs({ class: `pt-demo ${name}`, 'data-demo': name, 'data-choice': choice })}>${body}</div>`;
