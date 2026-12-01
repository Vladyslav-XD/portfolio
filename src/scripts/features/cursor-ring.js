// A small ring that follows the mouse, a little behind it. It appears on the first mouse move.
// An open dialog covers the page, so the ring moves into it to stay on top.

const EASE = 0.25;

export function init() {
  const ring = document.querySelector('[data-js="cursor-ring"]');
  if (!ring) return;
  const home = ring.parentElement;
  let x = innerWidth / 2;
  let y = innerHeight / 2;
  let targetX = x;
  let targetY = y;

  addEventListener('mousemove', (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    ring.setAttribute('data-state', 'on');
    const host = document.querySelector('dialog[open]') || home;
    if (ring.parentElement !== host) host.appendChild(ring);
  });

  const frame = () => {
    requestAnimationFrame(frame);
    if (Math.abs(targetX - x) < 0.01 && Math.abs(targetY - y) < 0.01) return;
    x += (targetX - x) * EASE;
    y += (targetY - y) * EASE;
    ring.style.transform = `translate(${x}px,${y}px)`;
  };
  frame();
}
