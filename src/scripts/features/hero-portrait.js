// The portrait of the hero. The shirt follows the theme and the smile comes while the pointer is over the photo: four
// files, of which the style sheet shows one. This fetches the other three ahead, so the change is instant. On
// laptops each visit of the pointer also shows the next of the principles (src/data/principles.mjs).

import { principles } from '../../data/principles.mjs';

const LAPTOP = '(min-width: 900px)';

export function init({ signal }) {
  const quote = document.querySelector('[data-js="hero-quote"]');
  const block = quote ? quote.closest('[data-js="hero-block"]') : null;
  if (!block) return;
  for (const image of block.querySelectorAll('[data-js="hero-portrait"]')) new Image().src = image.src;

  const laptop = matchMedia(LAPTOP);
  const text = quote.querySelector('[data-js="hero-quote-text"]');
  const author = quote.querySelector('[data-js="hero-quote-author"]');
  let next = 0;
  block.addEventListener('mouseenter', () => {
    if (!laptop.matches) return;
    const principle = principles[next % principles.length];
    next += 1;
    text.textContent = `“${principle.text}”`;
    author.textContent = `— ${[principle.author, principle.source].filter(Boolean).join('   ·   ')}`;
    quote.setAttribute('data-ready', '');
  }, { signal });
}
