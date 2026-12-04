// The arithmetic of the laptop hero: blocks on a grid of 12 columns and 8 rows. A block is { col, row, w, h }.
// No DOM here, so the unit tests can run it.

export const COLS = 12;
export const ROWS = 8;
const FIELDS = ['col', 'row', 'w', 'h'];

export const clamp = (value, low, high) => Math.max(low, Math.min(high, value));

function inGrid(block) {
  if (!FIELDS.every((field) => Number.isFinite(block[field]))) return false;
  return block.w >= 1 && block.h >= 1 && block.col >= 0 && block.row >= 0 && block.col + block.w <= COLS && block.row + block.h <= ROWS;
}

/** How many cells two blocks share. */
export function sharedCells(a, b) {
  const across = Math.max(0, Math.min(a.col + a.w, b.col + b.w) - Math.max(a.col, b.col));
  const down = Math.max(0, Math.min(a.row + a.h, b.row + b.h) - Math.max(a.row, b.row));
  return across * down;
}

/**
 * A saved arrangement laid over the defaults (a block the saved one does not know keeps its default place).
 * Null when it is no longer a clean composition: a block outside the grid, or two blocks on the same cell.
 */
export function savedLayout(saved, defaults) {
  if (saved === null || typeof saved !== 'object') return null;
  const ids = Object.keys(defaults);
  const layout = Object.fromEntries(ids.map((id) => [id, { ...defaults[id], ...pickFields(saved[id]) }]));
  const clean = ids.every((id) => inGrid(layout[id]) && ids.every((other) => other === id || sharedCells(layout[id], layout[other]) === 0));
  return clean ? layout : null;
}

function pickFields(block) {
  if (block === null || typeof block !== 'object') return {};
  return Object.fromEntries(FIELDS.filter((field) => field in block).map((field) => [field, block[field]]));
}

export function sameLayout(a, b) {
  return Object.keys(a).every((id) => FIELDS.every((field) => a[id][field] === b[id][field]));
}

/** A block moved by whole cells, kept inside the grid. */
export function moved(block, cols, rows) {
  return { ...block, col: clamp(block.col + cols, 0, COLS - block.w), row: clamp(block.row + rows, 0, ROWS - block.h) };
}

/** A block resized by whole cells, within its limits { minW, maxW, minH, maxH } and the grid. */
export function resized(block, cols, rows, limits) {
  const w = clamp(block.w + cols, limits.minW, Math.min(limits.maxW, COLS - block.col));
  const h = clamp(block.h + rows, limits.minH, Math.min(limits.maxH, ROWS - block.row));
  return { ...block, w, h };
}

/** The block that `dropped` (the place block `id` was let go at) covers most, or null when it covers none. */
export function coveredMost(layout, id, dropped) {
  let best = null;
  let most = 0;
  for (const other of Object.keys(layout)) {
    const cells = other === id ? 0 : sharedCells(dropped, layout[other]);
    if (cells > most) { most = cells; best = other; }
  }
  return best;
}

/** Two blocks change places; each keeps its size and stays inside the grid. `from` is where `id` came from. */
export function swapped(layout, id, other, from) {
  const mine = layout[id];
  const theirs = layout[other];
  return {
    ...layout,
    [id]: { ...mine, col: clamp(theirs.col, 0, COLS - mine.w), row: clamp(theirs.row, 0, ROWS - mine.h) },
    [other]: { ...theirs, col: clamp(from.col, 0, COLS - theirs.w), row: clamp(from.row, 0, ROWS - theirs.h) },
  };
}
