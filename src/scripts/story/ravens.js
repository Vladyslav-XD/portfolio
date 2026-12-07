// The CHARON story's ravens (design fixes E8 and J14), after the ravens of the CHARON site: one flock of two follows
// the reader through the story, in a layer over the slides (hidden from screen readers; only the ravens take a
// pointer). On every story-change the flock flies to perches on the new slide, from the left edge going on, from
// the right going back. What a raven does by itself after it lands ends within 5 s (WCAG 2.2.2, Vlad 7 Dec 2026):
// it bobs twice (stories/charon.css), and a hop to another free perch starts only when it lands before those 5 s
// are over; after a hop it sits still (data-rest). A tap turns a raven to ash for good and does not turn the slide
// (the ravens are [data-tap], story/gestures.js). On the last slide the flock flies away.
// A perch is a line marked in the slide (data-js="raven-perch", components/story/charon.mjs), skipped when a raven
// there would cover a text or a picture: measured once the fonts have loaded, and again on scroll and resize.
// With reduced motion the ravens sit on their perches at once: no flight, no hop, no ash, none on the last slide.
// The drawing of a raven is a template on the cover (data-js="raven-drawing"). The slide's --ch-raven-ground goes
// to the layer's data-ground (the shadow, stories/charon.css). No sound.

// Where a raven's feet are in its box.
const FEET = { x: 29, y: 52 };
// How long a raven may move by itself after it lands from a flight the visitor started.
const LIVELY_MS = 5000;

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let pen = null;

/** The layer over the slide area, with the two ravens and the bits of their ash. */
function makeFlock(area, drawing) {
  const layer = document.createElement('div');
  layer.className = 'ch-ravens';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = `${drawing.innerHTML.repeat(2)}<div>${'<i class="ch-ravens__bit"></i>'.repeat(24)}</div>`;
  area.append(layer);
  const ravens = [...layer.querySelectorAll('[data-js="raven"]')].map((el, i) => ({ el, i, x: -90, y: 120 + i * 70, face: -1, trip: 0 }));
  return { area, layer, ravens, ash: [...layer.querySelectorAll('i')], round: 0, perches: new WeakMap() };
}

// ---- Perches ----

/** The perches of a slide in the order of the page: one for each x of data-rx, or for each letter of data-char. */
function perchesOf(flock, slide) {
  if (!flock.perches.has(slide)) {
    const marks = [...slide.querySelectorAll('[data-js="raven-perch"]')];
    flock.perches.set(slide, marks.flatMap(({ dataset }, i) => (dataset.char
      ? dataset.char.split(' ').map((char) => ({ el: marks[i], char, rx: 80 }))
      : dataset.rx.split(' ').map((rx) => ({ el: marks[i], rx: Number(rx) })))));
  }
  return flock.perches.get(slide);
}

/** How far an element lies below the top of its slide, as the slide is scrolled (whole pixels, like offsetTop). */
function topIn(el, slide) {
  let y = -slide.scrollTop;
  for (let e = el; e && e !== slide; e = e.offsetParent) y += e.offsetTop;
  return y;
}

/** data-dy: a shift down in pixels, or in % of the element's height. */
function shiftOf(el) {
  const dy = el.dataset.dy || '0';
  return dy.endsWith('%') ? (el.offsetHeight * parseFloat(dy)) / 100 : parseFloat(dy);
}

/** The top of a letter of the element's text (one text node): the box of its line, less the room above the
 *  letter's own outline. */
function letterTop(el, char, origin) {
  const range = document.createRange();
  const at = el.textContent.indexOf(char);
  range.setStart(el.firstChild, at);
  range.setEnd(el.firstChild, at + 1);
  const box = range.getBoundingClientRect();
  const style = getComputedStyle(el);
  pen = pen || document.createElement('canvas').getContext('2d');
  pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const glyph = pen.measureText(char);
  return { x: (box.left + box.right) / 2 - origin.left, y: box.top - origin.top + glyph.fontBoundingBoxAscent - glyph.actualBoundingBoxAscent };
}

/** Where a raven's feet go on a perch, in the layer's pixels: the top of a letter, the top of the bar under the
 *  slide (data-floor), or the element's top (its lower edge with data-edge). */
function feetOf({ el, rx, char }, view) {
  let x = (view.area.clientWidth * rx) / 100;
  let y = view.area.clientHeight;
  if (char) ({ x, y } = letterTop(el, char, view.area.getBoundingClientRect()));
  else if (!el.hasAttribute('data-floor')) y = topIn(el, view.slide) + (el.dataset.edge ? el.offsetHeight : 0);
  return { x, y: y + shiftOf(el) };
}

const spotOf = (feet) => ({ x: feet.x - FEET.x, y: feet.y - FEET.y });

/** A perch is free when a raven there stays inside the slide and covers no text and no picture of it; a raven on a
 *  letter stands on its own word. The raven's body is the box (4, 6) to (54, 50) of its 58 × 56. */
function usable(perch, view) {
  const { x, y } = feetOf(perch, view);
  const body = { l: x - 25, t: y - 46, r: x + 25, b: y - 2 };
  if (body.l < -6 || body.r > view.area.clientWidth + 14 || body.t < 0 || y > view.area.clientHeight + 1) return false;
  const origin = view.area.getBoundingClientRect();
  const covers = (r) => r.width > 0 && r.left - origin.left < body.r && r.right - origin.left > body.l && r.top - origin.top < body.b && r.bottom - origin.top > body.t;
  const walker = document.createTreeWalker(view.slide, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent.trim() || (perch.char && perch.el.contains(node))) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    if ([...range.getClientRects()].some(covers)) return false;
  }
  return ![...view.slide.querySelectorAll('img')].some((picture) => covers(picture.getBoundingClientRect()));
}

// ---- One raven ----

/** Puts a raven where it is, facing its way; and in a new state (perched, flying, ash, away) when one is given. */
function place(raven, state) {
  Object.assign(raven.el.style, { left: `${raven.x}px`, top: `${raven.y}px`, transform: `scaleX(${raven.face})` });
  if (!state) return;
  raven.el.hidden = state === 'away';
  raven.el.setAttribute('data-state', state);
}

function land(raven, perch, view) {
  raven.trip += 1;
  Object.assign(raven, spotOf(feetOf(perch, view)), { perch, face: perch.rx < 50 ? -1 : 1 });
  place(raven, 'perched');
}

/** A raven that landed from the visitor's flight: it bobs, and may hop for LIVELY_MS. */
function liven(raven) {
  raven.until = performance.now() + LIVELY_MS;
  raven.el.removeAttribute('data-rest');
}

/** How long a flight over `distance` pixels takes. */
const flightTime = (distance) => Math.max(1400, Math.min(3600, distance * 5));

/** Flies along a curve over both ends, eased, then calls `done`; a new flight or a landing stops it on its way. */
function fly(raven, to, done) {
  const trip = ++raven.trip;
  const from = { x: raven.x, y: raven.y };
  const distance = Math.hypot(to.x - from.x, to.y - from.y);
  const duration = flightTime(distance);
  const top = { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - Math.min(160, 60 + distance * 0.3) };
  const start = performance.now();
  raven.face = to.x > from.x ? -1 : 1;
  place(raven, 'flying');
  const step = (now) => {
    if (raven.trip !== trip || !raven.el.isConnected) return;
    const t = Math.min(1, (now - start) / duration);
    const e = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
    const u = 1 - e;
    raven.x = u * u * from.x + 2 * u * e * top.x + e * e * to.x;
    raven.y = u * u * from.y + 2 * u * e * top.y + e * e * to.y;
    place(raven);
    if (t < 1) requestAnimationFrame(step);
    else done();
  };
  requestAnimationFrame(step);
}

/** Flies to a perch and lands there, then calls `then`. */
function flyTo(raven, perch, view, then) {
  raven.perch = perch;
  fly(raven, spotOf(feetOf(perch, view)), () => { land(raven, perch, view); then(); });
}

/** A tapped raven turns to ash and stays gone: the bits scatter and fall from where it was. With reduced motion it
 *  is simply gone. */
function turnToAsh(flock, raven) {
  if (raven.dead) return;
  raven.dead = true;
  raven.trip += 1;
  if (calm()) { place(raven, 'away'); return; }
  const at = `translate(${raven.x + 29}px, ${raven.y + 28}px) translate(-50%, -50%)`;
  for (const bit of flock.ash) {
    const to = `${at} translate(${(Math.random() - 0.5) * 130}px, ${50 + Math.random() * 130}px) rotate(${Math.random() * 300 - 150}deg)`;
    bit.animate([{ transform: at, opacity: 1 }, { transform: to, opacity: 0 }], { duration: 950 + Math.random() * 650, easing: 'cubic-bezier(.3, .4, .6, 1)' });
  }
  place(raven, 'ash');
  setTimeout(() => place(raven, 'away'), 480);
}

// ---- The flock ----

const alive = (flock) => flock.ravens.filter((raven) => !raven.dead);
const perched = (flock) => alive(flock).filter((raven) => raven.el.getAttribute('data-state') === 'perched');

/** The slide on screen, and whether it is the last. */
function viewOf(flock, root) {
  const slides = root.querySelectorAll('[data-js="story-slide"]');
  const at = Number(root.getAttribute('data-at')) || 1;
  return { area: flock.area, slide: slides[at - 1], last: at === slides.length };
}

/** The last slide: the flock crosses it and flies off the right edge, one after the other; with reduced motion, or
 *  when it only settles again, it is simply not there. */
function leave(flock, view, round, now) {
  for (const raven of alive(flock)) {
    if (now) place(raven, 'away');
    else setTimeout(() => { if (round === flock.round) fly(raven, { x: view.area.clientWidth + 90, y: 40 + raven.i * 50 }, () => place(raven, 'away')); }, 300 + raven.i * 450);
  }
}

/** A raven stops; unless it only settles again (`from` 0), it waits hidden at the edge it will come in from. */
function wait(raven, view, from) {
  raven.trip += 1;
  raven.perch = null;
  if (from === 0) return;
  Object.assign(raven, { x: from < 0 ? view.area.clientWidth + 30 : -90, y: raven.el.hidden ? 120 + raven.i * 70 : raven.y });
  place(raven, 'away');
}

/** The flock comes to a slide: from the left edge going on (`from` 1), from the right going back (-1), each raven
 *  at the height it flew at. With reduced motion each raven sits on its perch at once; `from` 0 settles the flock
 *  again where it is (the first slide after a language switch, a scroll, a new window size). Each living raven
 *  gets the first free perch of the slide, in the order of the page, or stays away. */
async function arrive(flock, view, from) {
  const round = ++flock.round;
  const now = calm() || from === 0;
  flock.layer.setAttribute('data-ground', getComputedStyle(view.slide).getPropertyValue('--ch-raven-ground').trim() || 'dark');
  for (const raven of alive(flock)) wait(raven, view, from);
  if (view.last) { leave(flock, view, round, now); return; }
  view.area.getBoundingClientRect();
  await document.fonts.ready;
  await new Promise((resolve) => { requestAnimationFrame(resolve); });
  if (round !== flock.round || !flock.layer.isConnected) return;
  const free = perchesOf(flock, view.slide).filter((perch) => usable(perch, view));
  for (const raven of alive(flock)) {
    raven.perch = free.shift() || null;
    if (!raven.perch) place(raven, 'away');
    else if (now) land(raven, raven.perch, view);
    else setTimeout((perch) => { if (round === flock.round) flyTo(raven, perch, view, () => liven(raven)); }, 250 + raven.i * 500, raven.perch);
  }
}

/** About every 4 s one perched raven hops to another free perch of the slide, if it lands there within its
 *  LIVELY_MS; then it sits still. */
function hop(flock, view) {
  const sitting = perched(flock);
  if (!sitting.length || view.last || calm()) return;
  const raven = sitting[Math.floor(Math.random() * sitting.length)];
  const taken = alive(flock).map((other) => other.perch);
  const free = perchesOf(flock, view.slide).filter((perch) => !taken.includes(perch) && usable(perch, view));
  const perch = free[Math.floor(Math.random() * free.length)];
  const to = perch && spotOf(feetOf(perch, view));
  const distance = to ? Math.hypot(to.x - raven.x, to.y - raven.y) : 0;
  if (distance >= 30 && performance.now() + flightTime(distance) <= raven.until) flyTo(raven, perch, view, () => raven.el.setAttribute('data-rest', ''));
}

export function init({ signal }) {
  const root = document.querySelector('[data-js="story"]');
  const area = root && root.querySelector('[data-js="story-area"]');
  const drawing = root && root.querySelector('[data-js="raven-drawing"]');
  if (!area || !drawing) return;
  const flock = makeFlock(area, drawing);
  const view = () => viewOf(flock, root);
  const hops = setInterval(() => hop(flock, view()), 4200);
  signal.addEventListener('abort', () => { flock.round += 1; flock.layer.remove(); clearInterval(hops); });
  for (const raven of flock.ravens) {
    place(raven);
    raven.el.addEventListener('click', (event) => { event.preventDefault(); turnToAsh(flock, raven); }, { signal });
  }
  root.addEventListener('story-change', (event) => arrive(flock, view(), Math.sign(event.detail.to - event.detail.from)), { signal });
  // A scroll of the slide or a new window size: the perched ravens settle again, once a frame at most.
  let waiting = false;
  const settle = () => {
    if (waiting || !perched(flock).length) return;
    waiting = true;
    requestAnimationFrame(() => { waiting = false; if (!signal.aborted) arrive(flock, view(), 0); });
  };
  area.addEventListener('scroll', settle, { capture: true, passive: true, signal });
  addEventListener('resize', settle, { signal });
  arrive(flock, view(), document.documentElement.hasAttribute('data-kept') ? 0 : 1);
}
