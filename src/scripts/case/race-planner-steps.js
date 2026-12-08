// The steps of section 07 on the Race Planner case page (src/components/case/race-planner/screens.mjs): two tabs,
// registration and password recovery, each with its steps; a step shows its screen on the phone beside it, which
// fades in. A tab shows its steps from the first. The tab and the step shown are the stepper's data-journey and
// data-step, which a language switch hands over (data-keep).

export function init({ signal }) {
  const stepper = document.querySelector('[data-js="rp-stepper"]');
  if (!stepper) return;
  const tabs = [...stepper.querySelectorAll('.rp-tab')];
  const lists = [...stepper.querySelectorAll('.rp-steps')];
  const screens = [...stepper.querySelectorAll('.rp-stepper__screen')];

  const choose = (journey, index) => {
    stepper.setAttribute('data-journey', journey);
    stepper.setAttribute('data-step', String(index));
    for (const tab of tabs) tab.setAttribute('aria-pressed', String(tab.getAttribute('data-journey') === journey));
    let screen = '';
    for (const list of lists) {
      const shown = list.getAttribute('data-journey') === journey;
      list.hidden = !shown;
      [...list.querySelectorAll('.rp-step')].forEach((step, i) => {
        const on = shown && i === index;
        step.setAttribute('aria-pressed', String(on));
        if (on) screen = step.getAttribute('data-screen');
      });
    }
    for (const image of screens) {
      const on = image.getAttribute('data-screen') === screen;
      image.toggleAttribute('data-current', on);
      if (on) image.removeAttribute('aria-hidden');
      else image.setAttribute('aria-hidden', 'true');
    }
  };

  for (const tab of tabs) tab.addEventListener('click', () => choose(tab.getAttribute('data-journey'), 0), { signal });
  for (const list of lists) {
    [...list.querySelectorAll('.rp-step')].forEach((step, i) => {
      step.addEventListener('click', () => choose(list.getAttribute('data-journey'), i), { signal });
    });
  }
  const journey = stepper.getAttribute('data-journey');
  if (journey) choose(journey, Number(stepper.getAttribute('data-step')) || 0);
}
