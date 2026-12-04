// The photo album of More about me: twelve entries, some with several frames (photos and two short videos).
// The arrows, a tap, a swipe and the arrow keys step through frames and entries; the squares under the photo and
// the rows of the charts jump to an entry. The file of a frame is fetched when its entry is the one on show or
// next to it. A video plays only while it is on show, the album is on screen and motion is allowed.

const SWIPE_PX = 40;
const TAP_PX = 10;

const mark = (element, on) => element.toggleAttribute('data-on', on);
const two = (number) => String(number).padStart(2, '0');
const all = (root, name) => [...root.querySelectorAll(`[data-js="${name}"]`)];

/** Gives the frames of an entry their files: a photo its src, a video its poster. */
function load(slot) {
  for (const frame of slot.frames) {
    const { src, poster } = frame.dataset;
    if (frame.tagName === 'VIDEO') { if (poster && frame.getAttribute('poster') !== poster) frame.setAttribute('poster', poster); }
    else if (src && frame.getAttribute('src') !== src) frame.setAttribute('src', src);
  }
}

function playOrPause(video, play) {
  if (!play) { if (!video.paused) video.pause(); return; }
  if (video.getAttribute('src') !== video.dataset.src) video.setAttribute('src', video.dataset.src);
  video.muted = true;
  video.loop = true;
  const started = video.play();
  if (started && started.catch) started.catch(() => {});
}

/** The caption of an entry that belongs to a frame: the one that lists the frame, else the one for all frames. */
function captionFor(captions, id, frame) {
  const mine = captions.filter((caption) => caption.dataset.slot === id);
  return mine.find((caption) => (caption.dataset.frames || '').split(',').includes(String(frame))) || mine.find((caption) => !caption.dataset.frames) || mine[0];
}

function createAlbum(root) {
  const slots = all(root, 'album-slot').map((element) => ({ element, id: element.dataset.slot, frames: all(element, 'album-frame'), dots: all(element, 'album-dot') }));
  const parts = { events: all(root, 'album-event'), gos: all(root, 'album-go'), captions: all(root, 'album-caption'), count: root.querySelector('[data-js="album-count"]'), videos: all(root, 'album-frame').filter((frame) => frame.tagName === 'VIDEO') };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const state = { slot: 0, frame: 0, seen: false };
  const near = (index) => slots[(index + slots.length) % slots.length];

  const videos = () => {
    for (const video of parts.videos) playOrPause(video, video.hasAttribute('data-on') && state.seen && !still && !document.hidden);
  };
  const render = () => {
    const current = slots[state.slot];
    if (state.frame > current.frames.length - 1) state.frame = 0;
    [0, 1, -1].forEach((offset) => load(near(state.slot + offset)));
    for (const slot of slots) {
      mark(slot.element, slot === current);
      slot.frames.forEach((frame, index) => mark(frame, slot === current && index === state.frame));
      slot.dots.forEach((dot, index) => mark(dot, index === state.frame));
    }
    const shown = captionFor(parts.captions, current.id, state.frame);
    for (const caption of parts.captions) mark(caption, caption === shown);
    for (const element of parts.events) mark(element, element.dataset.event === current.id);
    for (const button of parts.gos) { mark(button, button.dataset.slot === current.id); button.setAttribute('aria-current', String(button.dataset.slot === current.id)); }
    parts.count.textContent = `${two(state.slot + 1)} / ${two(slots.length)}`;
    videos();
  };
  const go = (id) => {
    const index = slots.findIndex((slot) => slot.id === id);
    if (index < 0) return;
    state.slot = index;
    state.frame = 0;
    render();
  };
  /** One frame on or back; past the last frame of an entry comes the next entry. */
  const step = (direction) => {
    const last = slots[state.slot].frames.length - 1;
    if (direction > 0 && state.frame < last) state.frame += 1;
    else if (direction > 0) { state.slot = (state.slot + 1) % slots.length; state.frame = 0; }
    else if (state.frame > 0) state.frame -= 1;
    else { state.slot = (state.slot - 1 + slots.length) % slots.length; state.frame = slots[state.slot].frames.length - 1; }
    render();
  };
  const nextFrame = () => {
    const count = slots[state.slot].frames.length;
    if (count > 1) { state.frame = (state.frame + 1) % count; render(); }
  };
  const isShown = (id) => slots[state.slot].id === id;
  const setSeen = (seen) => { state.seen = seen; videos(); };
  return { parts, render, go, step, nextFrame, isShown, setSeen, videos };
}

/** A chart row or a major that has an entry: a button that shows it. Under the pointer again, it shows its next frame. */
function wireEvents(album, signal) {
  for (const element of album.parts.events) {
    const id = element.dataset.event;
    element.tabIndex = 0;
    element.setAttribute('role', 'button');
    const show = () => { if (!album.isShown(id)) album.go(id); };
    element.addEventListener('pointerenter', () => { if (album.isShown(id)) album.nextFrame(); else album.go(id); }, { signal });
    element.addEventListener('click', show, { signal });
    element.addEventListener('focus', show, { signal });
    element.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      album.go(id);
    }, { signal });
  }
}

/** The photo: a tap goes on, a swipe goes on or back; the arrow keys work in the whole album. */
function wireStage(root, album, signal) {
  const stage = root.querySelector('[data-js="album-stage"]');
  let from = null;
  stage.tabIndex = 0;
  stage.addEventListener('pointerdown', (event) => { if (event.button === 0) from = { x: event.clientX, y: event.clientY }; }, { signal });
  stage.addEventListener('pointercancel', () => { from = null; }, { signal });
  stage.addEventListener('pointerup', (event) => {
    if (!from) return;
    const dx = event.clientX - from.x;
    const dy = event.clientY - from.y;
    from = null;
    if (event.target instanceof Element && event.target.closest('a')) return;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy)) album.step(dx < 0 ? 1 : -1);
    else if (Math.abs(dx) < TAP_PX && Math.abs(dy) < TAP_PX) album.step(1);
  }, { signal });
  root.querySelector('[data-js="album"]').addEventListener('keydown', (event) => {
    const forward = event.key === 'ArrowRight' || ((event.key === 'Enter' || event.key === ' ') && event.target === stage);
    if (!forward && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    album.step(forward ? 1 : -1);
  }, { signal });
  const watcher = new IntersectionObserver((entries) => album.setSeen(entries[0].isIntersecting), { threshold: 0.2 });
  watcher.observe(stage);
  signal.addEventListener('abort', () => watcher.disconnect());
}

export function init({ signal }) {
  const root = document.querySelector('[data-js="endurance"]');
  if (!root) return;
  const album = createAlbum(root);
  wireEvents(album, signal);
  wireStage(root, album, signal);
  for (const button of album.parts.gos) button.addEventListener('click', () => album.go(button.dataset.slot), { signal });
  root.querySelector('[data-js="album-previous"]').addEventListener('click', () => album.step(-1), { signal });
  root.querySelector('[data-js="album-next"]').addEventListener('click', () => album.step(1), { signal });
  document.addEventListener('visibilitychange', album.videos, { signal });
  album.render();
}
