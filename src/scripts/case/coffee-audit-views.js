// The E-commerce UX Audit case page: the buttons that switch a block between its views (the stages of the buyer
// journey in 05, the catalogue card now and as it should be in 06, the mobile walkthrough in 13). The chosen view is
// the block's data-view, and its parts (data-in) carry data-on; the style sheet shows those. Without a script each
// block shows the choice it was built with.

export function init({ signal }) {
  for (const block of document.querySelectorAll('[data-js="ca-views"]')) {
    const buttons = [...block.querySelectorAll('[data-view-of]')];
    const parts = [...block.querySelectorAll('[data-in]')];
    for (const button of buttons) {
      button.addEventListener('click', () => {
        const view = button.getAttribute('data-view-of');
        block.setAttribute('data-view', view);
        for (const part of parts) part.toggleAttribute('data-on', part.getAttribute('data-in') === view);
        for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
      }, { signal });
    }
  }
}
