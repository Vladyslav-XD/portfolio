// A small ring that follows the mouse, a little behind it. Only for a mouse: it is shown where the device
// has a fine pointer that can hover, and it reacts only to pointer moves of type "mouse", never to a tap.
// An open dialog covers the page, so the ring moves into it to stay on top. On a case page (data-grow) it grows
// while the mouse is over a link or a button, as on the legacy case pages.

const EASE = 0.25;
const MOUSE = '(hover: hover) and (pointer: fine)';
const TARGETS = 'a, button, [data-cursor]';

export function init({ signal }) {
  const ring = document.querySelector('[data-js="cursor-ring"]');
  if (!ring || !matchMedia(MOUSE).matches) return;
  const home = ring.parentElement;
  let x = innerWidth / 2;
  let y = innerHeight / 2;
  let targetX = x;
  let targetY = y;

  addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    targetX = event.clientX;
    targetY = event.clientY;
    ring.setAttribute('data-state', 'on');
    const host = document.querySelector('dialog[open]') || home;
    if (ring.parentElement !== host) host.appendChild(ring);
  }, { signal });
  if (ring.hasAttribute('data-grow')) {
    addEventListener('pointerover', (event) => {
      const over = event.pointerType === 'mouse' && event.target instanceof Element && event.target.closest(TARGETS);
      ring.toggleAttribute('data-over', Boolean(over));
    }, { signal });
  }

  const frame = () => {
    if (signal.aborted) return;
    requestAnimationFrame(frame);
    if (ring.getAttribute('data-state') !== 'on') return;
    x += (targetX - x) * EASE;
    y += (targetY - y) * EASE;
    ring.style.transform = `translate(${x}px,${y}px)`;
  };
  frame();
}
