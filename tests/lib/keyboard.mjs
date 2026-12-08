// The keyboard walk of the page checks: Tab through a whole page, stop by stop.

/** The page's controls in document order (kept in window.__controls); returns the indexes of the ones Tab must reach. */
const EXPECTED = `(() => {
  if (document.activeElement) document.activeElement.blur();
  scrollTo(0, 0);
  const rendered = (el) => { for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || e.inert) return false; } return !el.closest('dialog:not([open])'); };
  window.__controls = [...document.querySelectorAll('a[href], button, input, select, textarea, iframe, [tabindex]')];
  return window.__controls.map((el, index) => (el.tabIndex >= 0 && !el.disabled && rendered(el) ? index : -1)).filter((index) => index >= 0);
})()`;

/** The element that has the focus now, or null when the focus is on the page itself. */
const STOP = `(() => {
  const el = document.activeElement;
  if (!el || el === document.body || el === document.documentElement) return null;
  const cs = getComputedStyle(el);
  const r = el.getBoundingClientRect();
  return {
    name: '<' + el.tagName.toLowerCase() + '> "' + (el.getAttribute('aria-label') || el.getAttribute('title') || el.textContent).replace(/\\s+/g, ' ').trim().slice(0, 40) + '"',
    index: window.__controls.indexOf(el),
    frame: el.tagName === 'IFRAME',
    named: Boolean((el.getAttribute('title') || '').trim()),
    // The ring may be drawn by ::before or ::after: a link that stands for its whole row draws it around the row.
    ring: [cs, getComputedStyle(el, '::before'), getComputedStyle(el, '::after')].some((style) => (style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0) || style.boxShadow !== 'none'),
    onScreen: r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth && r.width > 0 && r.height > 0,
  };
})()`;

/** Presses Tab until the focus leaves the frame it is in (true), or gives up after `limit` presses (false). */
async function tabOutOfFrame(page, limit) {
  for (let i = 0; i < limit; i++) {
    await page.press('Tab');
    if (!(await page.evaluate(`document.activeElement?.tagName === 'IFRAME'`))) return true;
  }
  return false;
}

/** What is wrong with one stop. A frame needs a name; every other stop needs a focus indicator. */
function faults(stop) {
  const out = [];
  if (stop.frame && !stop.named) out.push(`${stop.name} is a frame with no title`);
  if (!stop.frame && !stop.ring) out.push(`${stop.name} shows no focus indicator`);
  if (!stop.onScreen) out.push(`${stop.name} takes focus off screen`);
  return out;
}

/**
 * Presses Tab through the whole page. Every stop must be visible and show a focus indicator,
 * and the stops must be exactly the page's controls in document order.
 * A frame is one stop (Vlad's yes of 8 Dec 2026, for CHARON's live site): Tab goes through the framed page's own
 * controls, then on to this page's next control. While the focus is inside it, the framed page draws the indicator
 * on its own control, which this page can neither see nor style, so the walk asks a frame for a name (its title)
 * instead of a ring, and that the focus leaves it again.
 * Returns { stops, problems }.
 */
export async function keyboardWalk(page, limit = 80) {
  const expected = await page.evaluate(EXPECTED);
  const found = [];
  const walked = [];
  let moved = false; // true when the Tab that left a frame has already moved the focus to the next stop
  for (let i = 0; i < limit; i++) {
    if (!moved) await page.press('Tab');
    moved = false;
    const stop = await page.evaluate(STOP);
    if (!stop) { if (walked.length) break; continue; }
    if (walked.includes(stop.index)) break; // back at the start
    walked.push(stop.index);
    found.push(...faults(stop));
    if (!stop.frame) continue;
    moved = await tabOutOfFrame(page, limit);
    if (!moved) { found.push(`${stop.name} keeps the focus: Tab never leaves the frame`); break; }
  }
  if (walked.join(',') !== expected.join(',')) found.push(`Tab order ${walked.join(',')} is not the document order of the visible controls ${expected.join(',')}`);
  return { stops: walked.length, problems: found };
}
