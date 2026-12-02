// Measures the focus ring as Chrome paints it, edge by edge.
//
// For the control that has keyboard focus, three screenshots of the same piece of the window: with the ring, without
// it (outline colour transparent) and with the ring in a marker colour. The marker screenshot shows which pixels the
// ring covers; the other two give, for each of those pixels, the ring's colour and the colour the ring is drawn over.
//
// An edge passes when its pixels that reach 3:1 against the pixel they cover add up to at least a 2 px line along the
// control's side: the minimum area of WCAG 2.4.13 (Focus Appearance), asked of each edge on its own. An edge that
// lies outside the window or under the sticky header is not on screen: it is listed, not measured.

import { readPng } from './png.mjs';

export const MIN_CONTRAST = 3;
/** Thickness, in pixels, of the line at 3:1 that each edge must add up to. */
export const MIN_LINE = 2;
/** Share of an edge's length that must be painted for the edge to count as drawn. A round ring paints 71%. */
const MIN_PAINTED = 0.6;
const MARKER = [255, 0, 255];
const SIDES = ['top', 'right', 'bottom', 'left'];
const ALONG_X = new Set(['top', 'bottom']);

const PAINT = {
  ring: `window.__ringOf.style.removeProperty('outline-color')`,
  none: `window.__ringOf.style.setProperty('outline-color', 'transparent', 'important')`,
  marker: `window.__ringOf.style.setProperty('outline-color', 'rgb(${MARKER.join(', ')})', 'important')`,
};
// Animations (the drifting 404 blocks, the music bars) stand still while the three screenshots are taken.
const HOLD = `document.getAnimations().forEach((animation) => animation.pause())`;
const RESTORE = `(() => {
  const el = window.__ringOf;
  el.style.removeProperty('outline-color');
  if (el.getAttribute('style') === '') el.removeAttribute('style');
  document.getAnimations().forEach((animation) => animation.play());
})()`;

/**
 * Brings the focused control's whole ring into the room below the sticky header (when the control is not in the
 * header or in a dialog) and waits until it stands still. Returns where the control and its ring are.
 */
const FOCUSED = `(async () => {
  const el = document.activeElement;
  if (!el || el === document.body || el === document.documentElement) return null;
  const cs = getComputedStyle(el);
  const width = parseFloat(cs.outlineWidth) || 0;
  const reach = (parseFloat(cs.outlineOffset) || 0) + width;
  const header = document.querySelector('.site-header');
  const roomTop = !header || el.closest('.site-header, dialog[open]') ? 0 : Math.max(0, header.getBoundingClientRect().bottom);
  const before = el.getBoundingClientRect();
  const outerTop = before.top - Math.max(reach, 0);
  const outerHeight = before.height + 2 * Math.max(reach, 0);
  if (outerTop < roomTop || outerTop + outerHeight > innerHeight) {
    const room = innerHeight - roomTop;
    const target = outerHeight <= room ? roomTop + (room - outerHeight) / 2 : roomTop;
    scrollBy({ top: outerTop - target, behavior: 'instant' });
  }
  let box = null;
  for (let i = 0; i < 20; i++) {
    await new Promise((resolve) => setTimeout(resolve, 50));
    const r = el.getBoundingClientRect();
    const now = { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
    if (box && JSON.stringify(now) === JSON.stringify(box)) break;
    box = now;
  }
  const stops = (window.__ringStops = window.__ringStops || []);
  const again = stops.includes(el);
  if (!again) stops.push(el);
  window.__ringOf = el;
  const grow = Math.max(reach, 0) + 1;
  const view = { left: Math.max(0, Math.floor(box.left - grow)), top: Math.max(0, Math.floor(box.top - grow)) };
  view.right = Math.min(innerWidth, Math.ceil(box.right + grow));
  view.bottom = Math.min(innerHeight, Math.ceil(box.bottom + grow));
  const text = (el.getAttribute('aria-label') || el.textContent).replace(/\\s+/g, ' ').trim().slice(0, 40);
  return {
    name: '<' + el.tagName.toLowerCase() + '.' + String(el.className).split(' ')[0] + '> "' + text + '"',
    again, box, width, reach, view, window: { width: innerWidth, height: innerHeight },
    clip: { x: view.left + scrollX, y: view.top + scrollY, width: view.right - view.left, height: view.bottom - view.top },
  };
})()`;

/** What lies on top at a point of the window: 'header' (the sticky header), or a short name of the element. */
const TOPMOST = (x, y) => `(() => {
  const top = document.elementFromPoint(${x}, ${y});
  if (!top) return 'nothing';
  if (top.closest('.site-header') && !window.__ringOf.closest('.site-header')) return 'header';
  return '<' + top.tagName.toLowerCase() + '.' + String(top.className).split(' ')[0] + '>';
})()`;

const channel = (value) => (value / 255 <= 0.04045 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4);
const luminance = ([r, g, b]) => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);

/** WCAG contrast ratio of two colours given as [r, g, b]. */
export function contrastRatio(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

const hex = (colour) => `#${colour.map((value) => value.toString(16).padStart(2, '0')).join('')}`;
const colourAt = (image, index) => [image.data[index * 4], image.data[index * 4 + 1], image.data[index * 4 + 2]];
/** Below this difference from the marker, a pixel's colour says nothing about how much of it the ring covers. */
const MIN_SIGNAL = 48;

/**
 * How much of a pixel the ring covers, from 0 to 1: where the edge of a round ring is smoothed, the marker colour is
 * mixed with the colour under it. Null when the colour under the pixel is too close to the marker to tell.
 */
function coverage(marked, under) {
  const differences = MARKER.map((value, i) => value - under[i]);
  const channel = differences.reduce((best, value, i) => (Math.abs(value) > Math.abs(differences[best]) ? i : best), 0);
  if (Math.abs(differences[channel]) < MIN_SIGNAL) return null;
  return Math.min(1, Math.max(0, (marked[channel] - under[channel]) / differences[channel]));
}

/** The ring's own colour: the most common colour of the pixels it covers fully. */
function ringColour(shots) {
  const seen = new Map();
  for (let index = 0; index < shots.marker.width * shots.marker.height; index++) {
    if (coverage(colourAt(shots.marker, index), colourAt(shots.none, index)) !== 1) continue;
    const key = hex(colourAt(shots.ring, index));
    seen.set(key, (seen.get(key) || 0) + 1);
  }
  const [best] = [...seen.entries()].sort((a, b) => b[1] - a[1]);
  return best ? best[0].slice(1).match(/../g).map((pair) => parseInt(pair, 16)) : null;
}

/** The ring's outer box in window coordinates. */
function outerBox({ box, reach }) {
  return { left: box.left - reach, top: box.top - reach, right: box.right + reach, bottom: box.bottom + reach };
}

/** The side or sides of the ring a pixel (window coordinates of its top left corner) is nearest to. */
function sidesOfPixel(x, y, outer) {
  const distance = { top: y + 0.5 - outer.top, right: outer.right - x - 0.5, bottom: outer.bottom - y - 0.5, left: x + 0.5 - outer.left };
  const least = Math.min(...Object.values(distance));
  return SIDES.filter((side) => distance[side] - least < 0.01);
}

/** Adds one covered pixel to a side: a pixel the ring covers by half counts as half a pixel. */
function addToSide(side, place, pixel) {
  if (pixel.share >= 0.5) side.places.add(place);
  side.count += pixel.share;
  if (pixel.ratio >= MIN_CONTRAST) side.strong += pixel.share;
  if (pixel.share >= 0.5 && (!side.weakest || pixel.ratio < side.weakest.ratio)) side.weakest = pixel;
}

/**
 * For each side: the positions along it where the ring is painted, the area it covers (`count`, in pixels) and the
 * part of that area at 3:1 or more against the colour under it (`strong`).
 */
function paintedPixels(focused, shots) {
  const outer = outerBox(focused);
  const sides = Object.fromEntries(SIDES.map((side) => [side, { places: new Set(), strong: 0, count: 0, weakest: null }]));
  const colour = ringColour(shots);
  const { width } = shots.marker;
  for (let index = 0; colour && index < width * shots.marker.height; index++) {
    const under = colourAt(shots.none, index);
    const share = coverage(colourAt(shots.marker, index), under);
    if (!share || share < 0.1) continue;
    const ring = share === 1 ? colourAt(shots.ring, index) : colour;
    const pixel = { ring, under, share, ratio: contrastRatio(ring, under) };
    const x = focused.view.left + (index % width);
    const y = focused.view.top + Math.floor(index / width);
    for (const name of sidesOfPixel(x, y, outer)) addToSide(sides[name], ALONG_X.has(name) ? x : y, pixel);
  }
  return sides;
}

/**
 * Where a side lies: `length`, the part of the control's side inside the window; `span`, the part of the ring's
 * side inside the window; `offWindow`, the side's band lies outside the window; `middle`, a point of the band.
 */
function sideGeometry(name, focused) {
  const outer = outerBox(focused);
  const { box, width, window: win } = focused;
  const along = ALONG_X.has(name);
  const clipped = (from, to, limit) => Math.max(0, Math.min(to, limit) - Math.max(from, 0));
  const length = along ? clipped(box.left, box.right, win.width) : clipped(box.top, box.bottom, win.height);
  const span = along ? clipped(outer.left, outer.right, win.width) : clipped(outer.top, outer.bottom, win.height);
  const band = { top: outer.top, bottom: outer.bottom - width, left: outer.left, right: outer.right - width }[name];
  const limit = along ? win.height : win.width;
  const offWindow = span === 0 || band + width <= 0 || band >= limit;
  const across = band + width / 2;
  const middle = along ? [Math.max(0, outer.left) + span / 2, across] : [across, Math.max(0, outer.top) + span / 2];
  return { length, span, offWindow, middle: middle.map(Math.round) };
}

/** Judges one side from its pixels and its geometry; asks the page what covers it when it is not painted. */
async function judgeSide(page, name, painted, geometry) {
  if (geometry.offWindow) return { status: 'outside the window' };
  if (painted.places.size < MIN_PAINTED * geometry.span) {
    const cover = await page.evaluate(TOPMOST(...geometry.middle));
    return { status: cover === 'header' ? 'under the sticky header' : 'not painted', cover };
  }
  const needed = Math.ceil(MIN_LINE * Math.min(geometry.length, painted.places.size) * 10) / 10;
  const { weakest } = painted;
  return {
    status: 'measured',
    strong: Math.round(painted.strong * 10) / 10,
    needed,
    weakShare: 1 - painted.strong / painted.count,
    lowest: Math.floor(weakest.ratio * 100) / 100,
    ring: hex(weakest.ring),
    under: hex(weakest.under),
  };
}

/**
 * Measures the ring of the control that has focus. Resolves to { name, again, edges }, or null when nothing has
 * focus. `again` says the control was measured before on this page (the walk is back at its start).
 */
export async function measureRing(page) {
  const focused = await page.evaluate(FOCUSED);
  if (!focused) return null;
  const shots = {};
  await page.evaluate(HOLD);
  for (const [state, paint] of Object.entries(PAINT)) {
    await page.evaluate(paint);
    shots[state] = readPng(await page.screenshot(focused.clip));
  }
  await page.evaluate(RESTORE);
  const painted = paintedPixels(focused, shots);
  const edges = {};
  for (const side of SIDES) edges[side] = await judgeSide(page, side, painted[side], sideGeometry(side, focused));
  return { name: focused.name, again: focused.again, edges };
}

// Moves the start of keyboard navigation to the top of the document: a tap or a click leaves it on the control
// that was touched, and the next Tab would go on from there.
const FROM_THE_TOP = `(() => {
  window.__ringStops = [];
  scrollTo(0, 0);
  const root = document.documentElement;
  root.setAttribute('tabindex', '-1');
  root.focus({ preventScroll: true });
  root.blur();
  root.removeAttribute('tabindex');
})()`;

/** The number of focus stops of the page, or of the open dialog. */
export function focusStopCount(page) {
  return page.evaluate(`(() => {
    const rendered = (el) => { for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || e.inert) return false; } return true; };
    const scope = document.querySelector('dialog[open]') || document;
    return [...scope.querySelectorAll('a[href], button, input, select, textarea, [tabindex]')].filter((el) => el.tabIndex >= 0 && !el.disabled && !el.closest('dialog:not([open])') && rendered(el)).length;
  })()`);
}

/** Presses Tab through every focus stop of the page (or of the open dialog) and measures each ring. */
export async function walkRings(page, limit = 80) {
  await page.evaluate(FROM_THE_TOP);
  const rings = [];
  for (let i = 0; i < limit; i++) {
    await page.press('Tab');
    const ring = await measureRing(page);
    if (!ring && rings.length) break;
    if (!ring) continue;
    if (ring.again) break;
    rings.push(ring);
  }
  return rings;
}

/** What is wrong with a measured ring, as a list of sentences (empty = fine). */
export function ringProblems(ring) {
  const out = [];
  for (const [side, edge] of Object.entries(ring.edges)) {
    if (edge.status === 'not painted') out.push(`${ring.name}: the ${side} edge of the focus ring is not painted (${edge.cover} lies on top of it)`);
    if (edge.status !== 'measured' || edge.strong >= edge.needed) continue;
    const share = Math.round(edge.weakShare * 100);
    out.push(`${ring.name}: the ${side} edge of the focus ring has ${edge.strong} px at ${MIN_CONTRAST}:1, a ${MIN_LINE} px line along it needs ${edge.needed}; ${share}% of it is under ${MIN_CONTRAST}:1, the weakest ${edge.ring} over ${edge.under} at ${edge.lowest}:1`);
  }
  return out;
}

/** The edges of a ring that are not on screen, as sentences: they are listed, not measured. */
export function hiddenEdges(ring) {
  return Object.entries(ring.edges).filter(([, edge]) => edge.status === 'outside the window' || edge.status === 'under the sticky header').map(([side, edge]) => `${ring.name}: ${side} edge ${edge.status}`);
}
