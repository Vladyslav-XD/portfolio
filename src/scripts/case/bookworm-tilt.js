// The homepage in the hero of the Bookworm Community case page leans towards the mouse, as on the legacy page: up to
// 10° about its height and 8° about its width, and 16 px of travel, eased towards the pointer each frame; it settles
// back when the mouse leaves the panel. Only with a mouse, and not with reduced motion.

const MOUSE = '(hover: hover) and (pointer: fine)';
const STILL = '(prefers-reduced-motion: reduce)';
/** How far each frame goes towards the target, and when it is close enough to stop. */
const EASE = 0.12;
const NEAR = 0.01;

function leaner(card, signal) {
  const now = { rx: 0, ry: 0, x: 0, y: 0 };
  const target = { ...now };
  let frame = 0;
  const tick = () => {
    for (const key of Object.keys(now)) now[key] += (target[key] - now[key]) * EASE;
    card.style.transform = `rotateX(${now.rx.toFixed(2)}deg) rotateY(${now.ry.toFixed(2)}deg) translate(${now.x.toFixed(1)}px, ${now.y.toFixed(1)}px)`;
    const moving = Object.keys(now).some((key) => Math.abs(target[key] - now[key]) > NEAR);
    frame = moving ? requestAnimationFrame(tick) : 0;
  };
  signal.addEventListener('abort', () => cancelAnimationFrame(frame));
  return (next) => {
    Object.assign(target, next);
    if (!frame) frame = requestAnimationFrame(tick);
  };
}

export function init({ signal }) {
  const zone = document.querySelector('[data-js="bw-tilt-zone"]');
  const card = document.querySelector('[data-js="bw-tilt"]');
  if (!zone || !card || !matchMedia(MOUSE).matches || matchMedia(STILL).matches) return;
  const lean = leaner(card, signal);
  zone.addEventListener('mousemove', (event) => {
    const box = zone.getBoundingClientRect();
    const across = (event.clientX - box.left) / box.width - 0.5;
    const down = (event.clientY - box.top) / box.height - 0.5;
    card.style.transition = 'transform .08s linear';
    lean({ rx: -down * 8, ry: across * 10, x: across * 16, y: down * 16 });
  }, { signal });
  zone.addEventListener('mouseleave', () => {
    card.style.transition = 'transform .5s ease-out';
    lean({ rx: 0, ry: 0, x: 0, y: 0 });
  }, { signal });
}
