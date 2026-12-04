// Phones: the grid of tiles leans with the phone (or with the mouse, in a narrow laptop window). Leaning changes
// only how the grid splits its two columns and its rows 2 and 4, and only as far as the content allows
// (docs/architecture.md, "The phone hero of the home page"):
// - the portrait tile (column 2, rows 2 and 3) is never wider than the photo fills (the files are 1000 × 1182, drawn
//   with object-fit: contain), so the tile colour never shows beside the shoulders;
// - no service tile is lower or narrower than its text needs, so no text is cut. The photo rule wins.
// The chip under the grid shows the state and switches the tilt; its five texts are in its data attributes.
// An iPhone asks for the motion sensor once, on the first tap in the hero.

const PHONE = '(max-width: 899.98px)';
const PHOTO = 1000 / 1182;
const ROW_LEAN = 0.28;
const COLUMN_LEAN = 0.24;
const EASE = 0.08;
const AT_REST = 0.002;
/** A phone that sends no reading within a second of "Allow" has no sensor to offer. */
const NO_SENSOR_MS = 1000;

const px = (value) => parseFloat(value) || 0;
const unit = (value) => Math.max(-1, Math.min(1, value));
const share = (value) => Math.round(value * 1000) / 1000;

/** What a tile's text needs. A title breaks only at its <br>, so this does not change with the tile's width. */
function textNeeds(tile) {
  const style = getComputedStyle(tile);
  const [number, title, plus] = ['number', 'title', 'plus'].map((part) => tile.querySelector(`[data-js="hero-service-${part}"]`));
  const range = document.createRange();
  range.selectNodeContents(title);
  const line = Math.max(0, ...[...range.getClientRects()].map((box) => box.width));
  const marks = number.getBoundingClientRect().width + plus.getBoundingClientRect().width;
  return {
    row: Number(style.gridRowStart),
    col: Number(style.gridColumnStart),
    wide: px(style.paddingLeft) + px(style.paddingRight) + Math.max(line, marks),
    high: px(style.paddingTop) + px(style.paddingBottom) + px(style.rowGap) + number.getBoundingClientRect().height + title.getBoundingClientRect().height,
  };
}

/** The parts of the grid that the tilt does not change, measured when they change. */
function measure(tilt) {
  const { stage, intro } = tilt;
  const style = getComputedStyle(stage);
  const box = stage.getBoundingClientRect();
  const cols = box.width - px(style.paddingLeft) - px(style.paddingRight) - px(style.columnGap);
  const rows = box.height - px(style.paddingTop) - px(style.paddingBottom) - intro.getBoundingClientRect().height - 3 * px(style.rowGap);
  tilt.box = tilt.phone.matches && cols > 0 && rows > 0 ? { cols, rows, gap: px(style.rowGap), high: {}, wide: {} } : null;
  for (const need of tilt.box ? tilt.tiles.map(textNeeds) : []) {
    tilt.box.high[need.row] = Math.max(tilt.box.high[need.row] || 0, need.high);
    tilt.box.wide[need.col] = Math.max(tilt.box.wide[need.col] || 0, need.wide);
  }
  apply(tilt);
}

/** Rows 2 and 4 get (1 − lean) and (1 + lean) of three shares; neither goes lower than its text. */
function rowLean(tilt) {
  const lean = tilt.now.y * ROW_LEAN;
  const { box } = tilt;
  if (!box) return lean;
  // A grid already too low at rest keeps its rest split.
  const most = Math.max(0, 1 - 3 * (box.high[2] || 0) / box.rows);
  const least = Math.min(0, 3 * (box.high[4] || 0) / box.rows - 1);
  return Math.trunc(Math.min(most, Math.max(least, lean)) * 1000) / 1000;
}

/** Column 2's share of two: between what the texts of both columns need, and never more than the photo fills. */
function columnShare(tilt, row2, row4) {
  const { box } = tilt;
  let column = 1 - tilt.now.x * COLUMN_LEAN;
  if (box) {
    column = Math.min(Math.max(column, 2 * (box.wide[2] || 0) / box.cols), 2 - 2 * (box.wide[1] || 0) / box.cols);
    // The tile height these rows give: computed, not measured, because the grid may still be moving to them.
    column = Math.min(column, 2 * PHOTO * (box.rows * (row2 + 1) / (row2 + 1 + row4) + box.gap) / box.cols);
  }
  return Math.floor(column * 1000 + 1e-6) / 1000;
}

function apply(tilt) {
  const { stage } = tilt;
  if (!tilt.phone.matches) {
    stage.style.removeProperty('grid-template-columns');
    stage.style.removeProperty('grid-template-rows');
    return;
  }
  const lean = rowLean(tilt);
  const row2 = share(1 - lean);
  const row4 = share(1 + lean);
  const column = columnShare(tilt, row2, row4);
  stage.style.gridTemplateColumns = `minmax(0,${(2 - column).toFixed(3)}fr) minmax(0,${column.toFixed(3)}fr)`;
  stage.style.gridTemplateRows = `auto minmax(0,${row2.toFixed(3)}fr) minmax(0,1fr) minmax(0,${row4.toFixed(3)}fr)`;
}

function paintChip(tilt) {
  const { chip, state } = tilt;
  chip.textContent = chip.dataset[state];
  chip.disabled = state === 'reduced' || state === 'unavailable' || (state === 'off' && tilt.refused);
  chip.setAttribute('aria-pressed', String(state === 'on'));
}

function setState(tilt, state) {
  tilt.state = state;
  paintChip(tilt);
}

/** Moves the grid towards where the phone points, a little each frame, until it is there. */
function kick(tilt) {
  if (tilt.running || tilt.still.matches) return;
  tilt.running = true;
  const frame = () => {
    if (tilt.signal.aborted) return;
    tilt.now.x += (tilt.aim.x - tilt.now.x) * EASE;
    tilt.now.y += (tilt.aim.y - tilt.now.y) * EASE;
    apply(tilt);
    if (Math.abs(tilt.aim.x - tilt.now.x) > AT_REST || Math.abs(tilt.aim.y - tilt.now.y) > AT_REST) requestAnimationFrame(frame);
    else tilt.running = false;
  };
  requestAnimationFrame(frame);
}

function aimAt(tilt, x, y) {
  tilt.aim = { x: unit(x), y: unit(y) };
  kick(tilt);
}

function onOrientation(tilt, event) {
  if (event.gamma === null || event.beta === null || tilt.state === 'reduced' || tilt.state === 'off') return;
  if (!tilt.gotEvent) {
    tilt.gotEvent = true;
    if (tilt.state === 'wait') setState(tilt, 'on');
  }
  aimAt(tilt, event.gamma / 25, (event.beta - 40) / 25);
}

function listen(tilt) {
  if (tilt.listening) return;
  tilt.listening = true;
  addEventListener('deviceorientation', tilt.onOrientation, { signal: tilt.signal });
}

function unlisten(tilt) {
  tilt.listening = false;
  removeEventListener('deviceorientation', tilt.onOrientation);
  aimAt(tilt, 0, 0);
}

/** fromTap: called inside a real tap, so iOS may show its question; on load it can only pick up an earlier "Allow". */
async function start(tilt, fromTap) {
  if (tilt.still.matches || tilt.refused) return;
  const sensor = window.DeviceOrientationEvent;
  if (!sensor) {
    if (fromTap) setState(tilt, 'unavailable');
    return;
  }
  if (typeof sensor.requestPermission === 'function') {
    const answer = await sensor.requestPermission().catch(() => null);
    if (answer === null) return;
    if (answer !== 'granted') {
      if (fromTap) { tilt.refused = true; setState(tilt, 'off'); }
      return;
    }
  }
  listen(tilt);
  if (!fromTap) return;
  setTimeout(() => {
    if (tilt.gotEvent || tilt.state !== 'wait' || tilt.signal.aborted) return;
    unlisten(tilt);
    setState(tilt, 'unavailable');
  }, NO_SENSOR_MS);
}

function onChip(tilt) {
  if (tilt.state === 'on') {
    unlisten(tilt);
    setState(tilt, 'off');
  } else if (tilt.state === 'off' && !tilt.refused) {
    listen(tilt);
    setState(tilt, tilt.gotEvent ? 'on' : 'wait');
  } else if (tilt.state === 'wait') {
    tilt.asked = true;
    start(tilt, true);
  }
}

function onMotionSetting(tilt) {
  if (tilt.still.matches) {
    unlisten(tilt);
    tilt.now = { x: 0, y: 0 };
    apply(tilt);
    setState(tilt, 'reduced');
    return;
  }
  setState(tilt, tilt.gotEvent ? 'on' : 'wait');
  start(tilt, false);
}

/** A mouse leans the grid too: towards the pointer while it is over the hero. */
function followMouse(tilt, hero) {
  const { signal, stage } = tilt;
  hero.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || tilt.still.matches || !tilt.phone.matches) return;
    const box = stage.getBoundingClientRect();
    aimAt(tilt, ((event.clientX - box.left) / box.width - 0.5) * 2, ((event.clientY - box.top) / box.height - 0.5) * 2);
  }, { signal });
  hero.addEventListener('pointerleave', () => aimAt(tilt, 0, 0), { signal });
}

/** A resize, a rotation or a late font changes what was measured; at rest and with reduced motion too. */
function watchSizes(tilt, hero) {
  const { signal } = tilt;
  const header = document.querySelector('.page > header');
  const menu = document.querySelector('[data-js="phone-menu"]');
  // The header's bar alone: the phone menu opens under it, and the tiles keep their size then.
  const barHeight = () => header.getBoundingClientRect().height - (menu ? menu.getBoundingClientRect().height : 0);
  const again = () => {
    if (header) hero.style.setProperty('--hero-header', `${barHeight()}px`);
    measure(tilt);
  };
  const sizes = new ResizeObserver(again);
  sizes.observe(tilt.stage);
  sizes.observe(tilt.intro);
  signal.addEventListener('abort', () => sizes.disconnect());
  addEventListener('resize', again, { signal, passive: true });
  document.fonts.addEventListener('loadingdone', again, { signal });
  again();
}

export function init({ signal }) {
  const hero = document.querySelector('[data-js="hero"]');
  const chip = hero ? hero.querySelector('[data-js="hero-tilt"]') : null;
  if (!chip) return;
  const stage = hero.querySelector('[data-js="hero-stage"]');
  const tilt = {
    stage, chip, signal,
    intro: stage.querySelector('[data-block="name"]'),
    tiles: [...stage.querySelectorAll('[data-js="hero-block"]')].filter((tile) => tile.querySelector('[data-js="hero-service"]')),
    phone: matchMedia(PHONE),
    still: matchMedia('(prefers-reduced-motion: reduce)'),
    box: null,
    aim: { x: 0, y: 0 },
    now: { x: 0, y: 0 },
    running: false, listening: false, gotEvent: false, asked: false, refused: false,
    state: 'wait',
  };
  tilt.onOrientation = (event) => onOrientation(tilt, event);
  setState(tilt, tilt.still.matches ? 'reduced' : 'wait');
  watchSizes(tilt, hero);
  followMouse(tilt, hero);
  if (!tilt.still.matches) start(tilt, false);
  // The first tap on a tile, the portrait or the name also asks; the tap still does its own job.
  stage.addEventListener('click', () => {
    if (tilt.state !== 'wait' || tilt.gotEvent || tilt.asked) return;
    tilt.asked = true;
    start(tilt, true);
  }, { signal, capture: true });
  chip.addEventListener('click', () => onChip(tilt), { signal });
  tilt.still.addEventListener('change', () => onMotionSetting(tilt), { signal });
}
