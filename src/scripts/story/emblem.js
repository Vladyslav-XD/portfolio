// The emblem on the Tverdokhlib story's cover (design fixes E14, E24): a tap on its stage moves to the next
// background, chalk → teal → orange → ink → chalk, and the style sheet shows the emblem that goes with it (the
// background fades, the emblems cross-fade; with reduced motion the change is instant). The button's spoken name
// follows the background; the names are printed in the page (data-label-<background>), in its language. The
// squares under the stage give the order and ring the current one. A tap on a button is left to it by the story's
// touch handling, so the slide does not turn. A language switch hands the background over (data-keep).

/** Shows one background: on the stage, in the button's name and on the squares. */
function show({ stage, button, dots }, state) {
  stage.setAttribute('data-state', state);
  button.setAttribute('aria-label', button.getAttribute(`data-label-${state}`));
  for (const dot of dots) dot.toggleAttribute('data-current', dot.getAttribute('data-state') === state);
}

export function init({ signal }) {
  const stage = document.querySelector('[data-js="emblem-stage"]');
  const button = stage?.querySelector('[data-js="emblem"]');
  if (!button) return;
  const dots = [...document.querySelectorAll('[data-js="emblem-dot"]')];
  const states = dots.map((dot) => dot.getAttribute('data-state'));
  const parts = { stage, button, dots };
  // The background handed over by a language switch, or the first.
  const at = Math.max(states.indexOf(stage.getAttribute('data-state')), 0);
  show(parts, states[at]);
  button.addEventListener('click', () => {
    const next = (states.indexOf(stage.getAttribute('data-state')) + 1) % states.length;
    show(parts, states[next]);
  }, { signal });
}
