// The six colours of the UI kit on the Language Course Landing case page (src/components/case/language-course/
// intro.mjs): a click copies a colour's code to the clipboard, and the code says so (the swatches' data-copied, in
// the page's language) for 1.1 s, as on the legacy page. Where the clipboard refuses, it says so all the same, as
// the legacy page did.

const SHOWN_MS = 1100;

export function init({ signal }) {
  const list = document.querySelector('[data-js="lc-swatches"]');
  if (!list) return;
  const copied = list.getAttribute('data-copied');
  const timers = new Map();
  for (const swatch of list.querySelectorAll('[data-hex]')) {
    const code = swatch.querySelector('.lc-swatch__hex');
    const hex = swatch.getAttribute('data-hex');
    const done = () => {
      if (signal.aborted) return;
      code.textContent = copied;
      clearTimeout(timers.get(swatch));
      timers.set(swatch, setTimeout(() => { code.textContent = hex; }, SHOWN_MS));
    };
    swatch.addEventListener('click', () => {
      const writing = navigator.clipboard?.writeText(hex);
      if (writing) writing.then(done, done);
      else done();
    }, { signal });
  }
  signal.addEventListener('abort', () => { for (const timer of timers.values()) clearTimeout(timer); });
}
