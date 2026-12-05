// Waiting for a page to be ready to be measured, and noting a moment of the page among its requests.

// settle(): the most screens a page is scrolled through, and how long its fonts may take. Past either, the test
// fails with what was found, instead of waiting for an answer that never comes.
const SETTLE = { screens: 200, fontsMs: 8000 };

/** Scrolls through the page so lazy images load, then returns to the top and waits for fonts. */
export async function settle(page) {
  const trouble = await page.evaluate(`(async () => {
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const within = (promise, ms) => Promise.race([promise.then(() => true), wait(ms).then(() => false)]);
    const first = document.documentElement.scrollHeight;
    let screens = 0;
    for (let y = 0; y < document.documentElement.scrollHeight && screens < ${SETTLE.screens}; y += Math.max(innerHeight, 1), screens++) { scrollTo(0, y); await wait(40); }
    if (screens === ${SETTLE.screens}) return 'its end was not reached in ${SETTLE.screens} screens (height ' + first + ' px at first, ' + document.documentElement.scrollHeight + ' px now, window ' + innerHeight + ' px high)';
    scrollTo(0, 0);
    if (!await within(document.fonts.ready, ${SETTLE.fontsMs})) return 'fonts were still loading after ${SETTLE.fontsMs / 1000} s: ' + [...document.fonts].filter((face) => face.status === 'loading').map((face) => face.family + ' ' + face.weight).join(', ');
    const pending = [...document.images].filter((img) => !img.complete && img.getClientRects().length > 0);
    await within(Promise.all(pending.map((img) => img.decode().catch(() => {}))), 5000);
    await wait(900);
    return null;
  })()`);
  if (trouble) throw new Error(`The page did not settle: ${trouble}`);
}

// The moment a page does something, placed exactly among its requests. A count taken in the test before a click is
// sent is a few milliseconds early: a request the page makes in between would count as made after the click. So
// the page says when: its code calls NOTE_MOMENT right before the action, in the same evaluate, and Chrome reports
// that call in the same stream as the page's requests, in the order they happened.
const MOMENT = 'vfTestMoment';
export const NOTE_MOMENT = `window.${MOMENT}('')`;
/** From now on `page.moments` gets { from, at } per NOTE_MOMENT: how many requests the page had made, and the time. */
export async function watchMoments(page) {
  page.moments = [];
  page.on(({ method, params }) => { if (method === 'Runtime.bindingCalled' && params.name === MOMENT) page.moments.push({ from: page.requests.length, at: Date.now() }); });
  await page.send('Runtime.addBinding', { name: MOMENT });
}
