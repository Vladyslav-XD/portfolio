// Shared by the consent browser tests (consent-banner, consent-choice): the banner and the Privacy panel as the
// tests read them, and a visitor's turn of the mouse wheel. The pages run on the public test address with the
// analytics stand-ins of tests/lib/analytics.mjs, because the banner asks only where the analytics run.

import { QUIET_MS } from './wait.mjs';

export const BANNER_OPEN = 'document.querySelector("dialog.consent[open]") !== null';
export const PANEL_OPEN = 'document.querySelector("dialog.privacy[open]") !== null';
export const DAY = 24 * 60 * 60 * 1000;
// How many Privacy controls a legacy page shows in its footer (the runtime's hidden templates aside). The kit adds
// it after it has started the analytics and the banner: one means the kit has run.
export const LEGACY_CONTROL = '[...document.querySelectorAll("footer [data-js=\\"privacy-open\\"], #vf-privacy-open")].filter((el) => !el.closest("x-dc") && el.getClientRects().length > 0).length';

/**
 * A turn of the mouse wheel near the left edge of the window, as a visitor scrolls (not over a case page's
 * embedded prototype in the middle, which scrolls itself). Then a quiet while: a check that the banner did not
 * open, or the page did not move, can follow; one that it did waits for it with until().
 */
export async function wheel(page, deltaY = 400) {
  const [x, y] = await page.evaluate('[12, Math.round(innerHeight / 2)]');
  await page.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x, y, deltaX: 0, deltaY });
  await page.sleep(QUIET_MS);
}

/** The answer kept in localStorage, or null. */
export const stored = (page) => page.evaluate("JSON.parse(localStorage.getItem('vf-consent'))");

/** The id, or else the tag and class, of the element that has focus. */
export const focused = (page) => page.evaluate(`(() => {
  const el = document.activeElement;
  return el.id || el.tagName.toLowerCase() + '.' + String(el.className).split(' ')[0] + (el.dataset.choice ? ':' + el.dataset.choice : '');
})()`);

/** The banner as a visitor meets it: texts, names, focus, size and colours, and its motion. */
export const BANNER = `(() => {
  const dialog = document.querySelector('dialog.consent');
  const part = (selector) => dialog.querySelector(selector);
  const style = (selector) => getComputedStyle(part(selector));
  const box = (el) => el.getBoundingClientRect();
  // The colours the tokens give here, to compare the bar with.
  const probe = document.createElement('i');
  probe.style.cssText = 'background: var(--stone); color: var(--rule)';
  dialog.append(probe);
  const tokens = { stone: getComputedStyle(probe).backgroundColor, rule: getComputedStyle(probe).color };
  probe.remove();
  const link = part('.consent__privacy');
  const answers = [...dialog.querySelectorAll('[data-js="consent-answer"]')];
  const cs = getComputedStyle(dialog);
  return {
    texts: {
      label: part('.consent__label').textContent, heading: part('h2').textContent, text: part('#consent-text').textContent,
      link: link.firstChild.textContent.trim(), arrow: link.querySelector('[aria-hidden="true"]').textContent,
      answers: answers.map((button) => button.textContent),
    },
    named: [dialog.getAttribute('aria-labelledby'), dialog.getAttribute('aria-describedby')],
    modal: dialog.matches(':modal'),
    focus: document.activeElement.id,
    order: answers.map((button) => button.dataset.choice),
    bar: {
      atBottom: Math.round(innerHeight - box(dialog).bottom), fullWidth: Math.round(box(dialog).width) === innerWidth,
      stone: cs.backgroundColor === tokens.stone, rule: cs.borderTopColor === tokens.rule, border: cs.borderTopWidth,
    },
    type: {
      label: [style('.consent__label').fontSize, style('.consent__label').fontWeight],
      heading: [style('h2').fontSize, style('h2').fontWeight],
      text: [style('#consent-text').fontSize, style('#consent-text').fontWeight],
      answer: [style('.consent__answer').fontSize, style('.consent__answer').fontWeight, style('.consent__answer').textTransform],
    },
    linkHeight: Math.round(box(link).height),
    answers: answers.map((button) => [Math.round(box(button).width), Math.round(box(button).height)]),
    motion: [cs.animationName, cs.animationDuration, cs.animationTimingFunction],
    rootOverflow: getComputedStyle(document.documentElement).overflow,
  };
})()`;

/** Whether a focused control shows its ring inside its own box, as the header cells do. */
export const RING_INSIDE = `(() => {
  const cs = getComputedStyle(document.activeElement);
  return cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0 && parseFloat(cs.outlineOffset) < 0;
})()`;
