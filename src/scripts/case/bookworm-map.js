// The customer journey map of the Bookworm Community case page (section 06). A stage under the mouse, or tapped, is
// outlined in red down the whole map, as on the legacy page (the table's data-column names it;
// bookworm-community-map.css draws it). The hint "↔ scroll" shows only while the map is wider than its box.

/** The stage of the cell under the pointer: 1 to 6, or null for the labels and the lines between the cells. */
function stageOf(target) {
  const cell = target instanceof Element ? target.closest('[data-stage]') : null;
  const stage = cell ? cell.getAttribute('data-stage') : '0';
  return stage === '0' ? null : stage;
}

export function init({ signal }) {
  const map = document.querySelector('[data-js="bw-map"]');
  const hint = document.querySelector('[data-js="bw-map-hint"]');
  if (!map) return;
  map.addEventListener('mouseover', (event) => {
    const stage = stageOf(event.target);
    if (stage) map.setAttribute('data-column', stage);
    else map.removeAttribute('data-column');
  }, { signal });
  map.addEventListener('mouseleave', () => map.removeAttribute('data-column'), { signal });
  const box = map.parentElement;
  const check = () => { if (hint) hint.hidden = box.scrollWidth - box.clientWidth <= 4; };
  check();
  addEventListener('resize', check, { signal });
}
