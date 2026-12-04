// What the sport taught me, on phones: the head of a habit is a button and one habit is open at a time; the first
// one starts open. On laptops the five habits stand side by side and the buttons are not shown (CSS).

function setHabit(item, open) {
  item.toggleAttribute('data-open', open);
  item.querySelector('[data-js="habit-toggle"]').setAttribute('aria-expanded', String(open));
}

export function init({ signal }) {
  const items = [...document.querySelectorAll('[data-js="habit"]')];
  if (!items.length) return;
  // A language switch hands over which habit was open (soft navigation, data-keep).
  const kept = items.some((item) => item.hasAttribute('data-open'));
  items.forEach((item, index) => {
    setHabit(item, kept ? item.hasAttribute('data-open') : index === 0);
    item.querySelector('[data-js="habit-toggle"]').addEventListener('click', () => {
      const open = !item.hasAttribute('data-open');
      for (const other of items) setHabit(other, other === item && open);
    }, { signal });
  });
}
