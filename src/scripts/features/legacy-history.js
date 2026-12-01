// Bridge to the legacy pages; delete it together with the last of them (rebuild step 4).
// Their soft navigation (assets/js/vf-nav.js) writes a history entry before it finds out that a rebuilt page
// cannot be swapped in. The browser then treats that entry and this page as one document, so Back changes
// the address but not the page. When Back or Forward lands on another address, load it for real.

export function init() {
  const loadedAs = location.pathname;
  addEventListener('popstate', () => {
    if (location.pathname !== loadedAs) location.reload();
  });
}
