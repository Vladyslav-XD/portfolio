// The cat: the photo and its caption are one toggle button. Pressed, the cat smiles (CSS shows the other photo;
// on laptops a hover does the same).

export function init({ signal }) {
  const button = document.querySelector('[data-js="cat"]');
  if (!button) return;
  button.addEventListener('click', () => {
    button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
  }, { signal });
}
