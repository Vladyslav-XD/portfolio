// The onboarding carousel of section 06 on the Race Planner case page (src/components/case/race-planner/screens.mjs):
// Previous and Next turn the six slides round, a dot goes to its slide; the caption, the phone's screen, the dots and
// the count follow. It never turns by itself (the legacy page turned it every 4 s; WCAG 2.2.2). The slide shown is
// the carousel's data-at, which a language switch hands over (data-keep).

export function init({ signal }) {
  const carousel = document.querySelector('[data-js="rp-carousel"]');
  if (!carousel) return;
  const captions = [...carousel.querySelectorAll('.rp-caption')];
  const images = [...carousel.querySelectorAll('.rp-carousel__image')];
  const dots = [...carousel.querySelectorAll('.rp-dots__dot')];
  const track = carousel.querySelector('[data-js="rp-track"]');
  const count = carousel.querySelector('[data-js="rp-count"]');
  const total = captions.length;
  let at = 0;

  // An attribute that is "true" on the slide's own element only.
  const mark = (list, name, on) => list.forEach((el, i) => ((i === at) === on ? el.setAttribute(name, 'true') : el.removeAttribute(name)));

  const show = (index) => {
    at = (index + total) % total;
    carousel.setAttribute('data-at', String(at));
    track.style.setProperty('--rp-at', String(at));
    captions.forEach((caption, i) => caption.toggleAttribute('data-current', i === at));
    mark(images, 'aria-hidden', false);
    mark(dots, 'aria-current', true);
    count.textContent = `${String(at + 1).padStart(2, '0')} / ${count.getAttribute('data-of')}`;
  };

  for (const turn of carousel.querySelectorAll('[data-step]')) {
    turn.addEventListener('click', () => show(at + Number(turn.getAttribute('data-step'))), { signal });
  }
  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i), { signal }));
  const kept = Number(carousel.getAttribute('data-at'));
  if (kept > 0 && kept < total) show(kept);
}
