// The laptop hero is a composition the visitor can rearrange: drag a block, drop it on another to swap them, pull its
// corner to resize it, or use the arrow keys (Shift + arrows resize). The arrangement is kept in localStorage
// (vf-hero-v7, the legacy page's key and shape); "Restore balance" brings the default back. A block's place is four
// custom properties (--col, --row, --w, --h) that the style sheet turns into a position; the defaults are the style
// sheet's own. The hero grows with its text: at least 760 px, more when APPROACH needs it.

import { COLS, ROWS, coveredMost, moved, resized, sameLayout, savedLayout, swapped } from '../hero/layout.js';

const KEY = 'vf-hero-v7';
const LAPTOP = '(min-width: 900px)';
const FIELDS = ['col', 'row', 'w', 'h'];
const GAP = 6;
const HERO_MIN = 760;
/** The block whose text sets the height of the hero (APPROACH; "about" in the saved arrangement). */
const TEXT_BLOCK = 'about';
/** Room kept under the text of that block. */
const TEXT_ROOM = 10;
const TOP_LAYER = 45;
const KEY_PREVIEW_MS = 800;
const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

const number = (value) => parseFloat(value) || 0;

function readDefaults(blocks) {
  return Object.fromEntries(blocks.map((el) => {
    const style = getComputedStyle(el);
    return [el.dataset.block, Object.fromEntries(FIELDS.map((field) => [field, number(style.getPropertyValue(`--${field}`))]))];
  }));
}

function readSaved(defaults) {
  try {
    const layout = savedLayout(JSON.parse(localStorage.getItem(KEY) || 'null'), defaults);
    if (!layout) localStorage.removeItem(KEY);
    return layout;
  } catch (error) { return null; }
}

function store(layout) {
  try { localStorage.setItem(KEY, JSON.stringify(layout)); } catch (error) { /* storage is blocked: the arrangement lasts for this page */ }
}

const limitsOf = (el) => ({ minW: number(el.dataset.minW) || 1, maxW: number(el.dataset.maxW) || COLS, minH: number(el.dataset.minH) || 1, maxH: number(el.dataset.maxH) || ROWS });

function place(el, block) {
  for (const field of FIELDS) el.style.setProperty(`--${field}`, block[field]);
}

function cell(hero) {
  const box = hero.getBoundingClientRect();
  return { width: (box.width - 2 * GAP) / COLS, height: (box.height - 2 * GAP) / ROWS };
}

/** At least 760 px; more when the text block's text needs more than its rows give. */
function heroHeight(view) {
  const el = view.blocks.find((block) => block.dataset.block === TEXT_BLOCK);
  if (!el) return HERO_MIN;
  const style = getComputedStyle(el);
  const frame = number(style.paddingTop) + number(style.paddingBottom) + number(style.borderTopWidth) + number(style.borderBottomWidth);
  const text = [...el.children].reduce((sum, child) => sum + (child.hasAttribute('data-resize') ? 0 : child.offsetHeight), 0);
  const rows = Math.max(view.layout[TEXT_BLOCK].h, view.defaults[TEXT_BLOCK].h);
  return Math.max(HERO_MIN, Math.ceil(2 * GAP + ROWS * (frame + text + TEXT_ROOM + GAP) / rows));
}

/** Puts every block where the arrangement says. On phones the style sheet lays the tiles out, so nothing is set. */
function render(view) {
  const laptop = view.laptop.matches;
  for (const el of view.blocks) {
    if (laptop) { place(el, view.layout[el.dataset.block]); el.tabIndex = 0; continue; }
    for (const field of FIELDS) el.style.removeProperty(`--${field}`);
    el.removeAttribute('tabindex');
  }
  view.hero.style.height = laptop ? `${heroHeight(view)}px` : '';
}

function showPreview(view, block) {
  place(view.preview, block);
}
const editing = (view, on) => view.hero.toggleAttribute('data-editing', on);
const motion = (elements, kind) => elements.forEach((el) => el.setAttribute('data-motion', kind));

/** The arrangement changed: keep it, offer "Restore balance", tell the page (the hint under the hero goes away). */
function changed(view) {
  store(view.layout);
  view.restore.hidden = false;
  view.hero.dispatchEvent(new CustomEvent('hero:arranged', { bubbles: true }));
}

function startDrag(view, el, event) {
  const id = el.dataset.block;
  view.layer = Math.min(view.layer + 1, TOP_LAYER);
  el.style.zIndex = view.layer;
  view.drag = { el, id, mode: event.target.closest('[data-resize]') ? 'resize' : 'move', x: event.clientX, y: event.clientY, from: { ...view.layout[id] }, to: null };
  el.setAttribute('data-drag', view.drag.mode);
  editing(view, true);
  showPreview(view, view.layout[id]);
  try { el.setPointerCapture(event.pointerId); } catch (error) { /* the pointer is gone already */ }
  el.focus({ preventScroll: true });
  event.preventDefault();
}

function moveDrag(view, event) {
  const { el, mode, from, x, y } = view.drag;
  const size = cell(view.hero);
  const cols = Math.round((event.clientX - x) / size.width);
  const rows = Math.round((event.clientY - y) / size.height);
  if (mode === 'move') {
    el.style.setProperty('--dx', `${event.clientX - x}px`);
    el.style.setProperty('--dy', `${event.clientY - y}px`);
    view.drag.to = moved(from, cols, rows);
  } else {
    view.drag.to = resized(from, cols, rows, limitsOf(el));
    place(el, view.drag.to);
  }
  showPreview(view, view.drag.to);
}

function endDrag(view) {
  const { el, id, mode, from, to } = view.drag;
  view.drag = null;
  el.removeAttribute('data-drag');
  el.style.removeProperty('--dx');
  el.style.removeProperty('--dy');
  editing(view, false);
  const other = mode === 'move' && to ? coveredMost(view.layout, id, to) : null;
  if (other) {
    // Dropped on another block: the two change places, each keeps its own size.
    view.layout = swapped(view.layout, id, other, from);
    motion(view.blocks, 'swap');
    render(view);
  } else {
    if (to) view.layout[id] = to;
    motion([el], 'drop');
    place(el, view.layout[id]);
  }
  changed(view);
}

function onKey(view, el, event) {
  const step = ARROWS[event.key];
  if (!step || !view.laptop.matches) return;
  event.preventDefault();
  const id = el.dataset.block;
  view.layout[id] = event.shiftKey ? resized(view.layout[id], ...step, limitsOf(el)) : moved(view.layout[id], ...step);
  motion([el], 'key');
  place(el, view.layout[id]);
  editing(view, true);
  showPreview(view, view.layout[id]);
  changed(view);
  clearTimeout(view.keyTimer);
  view.keyTimer = setTimeout(() => editing(view, false), KEY_PREVIEW_MS);
}

function restore(view) {
  view.layout = structuredClone(view.defaults);
  motion(view.blocks, 'restore');
  render(view);
  store(view.layout);
  view.restore.hidden = true;
}

const blockOf = (event) => (event.target instanceof Element ? event.target.closest('[data-js="hero-block"]') : null);

function listen(view, signal) {
  const { hero } = view;
  hero.addEventListener('pointerdown', (event) => {
    const el = blockOf(event);
    if (el && view.laptop.matches && event.button === 0) startDrag(view, el, event);
  }, { signal });
  hero.addEventListener('pointermove', (event) => { if (view.drag) moveDrag(view, event); }, { signal });
  for (const type of ['pointerup', 'pointercancel']) hero.addEventListener(type, () => { if (view.drag) endDrag(view); }, { signal });
  hero.addEventListener('keydown', (event) => {
    const el = blockOf(event);
    if (el && event.target === el) onKey(view, el, event);
  }, { signal });
  hero.addEventListener('focusin', (event) => {
    const el = blockOf(event);
    if (!el || event.target !== el || !view.laptop.matches) return;
    editing(view, true);
    showPreview(view, view.layout[el.dataset.block]);
  }, { signal });
  hero.addEventListener('focusout', (event) => { if (blockOf(event) === event.target) editing(view, false); }, { signal });
  view.restore.addEventListener('click', () => restore(view), { signal });
}

export function init({ signal }) {
  const hero = document.querySelector('[data-js="hero"]');
  if (!hero) return;
  const blocks = [...hero.querySelectorAll('[data-js="hero-block"]')];
  const defaults = readDefaults(blocks);
  const saved = readSaved(defaults);
  const view = {
    hero, blocks, defaults,
    layout: saved || structuredClone(defaults),
    preview: hero.querySelector('[data-js="hero-preview"]'),
    restore: hero.querySelector('[data-js="hero-restore"]'),
    laptop: matchMedia(LAPTOP),
    layer: 10,
    drag: null,
    keyTimer: 0,
  };
  for (const el of blocks) {
    const corner = document.createElement('div');
    corner.className = 'hero-block__resize';
    corner.setAttribute('data-resize', '');
    el.append(corner);
  }
  view.restore.hidden = sameLayout(view.layout, defaults);
  const draw = () => render(view);
  draw();
  addEventListener('resize', draw, { signal });
  view.laptop.addEventListener('change', draw, { signal });
  document.fonts.ready.then(() => { if (!signal.aborted) draw(); });
  signal.addEventListener('abort', () => clearTimeout(view.keyTimer));
  listen(view, signal);
}
