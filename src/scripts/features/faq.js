// Questions, answered: a question opens its answer and closes the one that was open. All start closed.

function setItem(item, open) {
  item.toggleAttribute('data-open', open);
  item.querySelector('[data-js="faq-question"]').setAttribute('aria-expanded', String(open));
}

export function init({ signal }) {
  const items = [...document.querySelectorAll('[data-js="faq-item"]')];
  for (const item of items) {
    // A language switch hands over the answer that was open (soft navigation, data-keep).
    setItem(item, item.hasAttribute('data-open'));
    item.querySelector('[data-js="faq-question"]').addEventListener('click', () => {
      const open = !item.hasAttribute('data-open');
      for (const other of items) setItem(other, other === item && open);
    }, { signal });
  }
}
