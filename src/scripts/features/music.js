// Header music button. States: off, on, resume (the browser wants a tap before it plays).
// The player (audio, state, the wave of the bars) is started once and outlives every page: soft navigation
// swaps the buttons, never the audio, so the track plays on. On a real page load the choice is read from
// localStorage (vf-music) and the position from sessionStorage (vf-music-pos), so the track carries on.
// Labels come from the button's data attributes.

const VOLUME = 0.4;
const REST = 0.57;
const PERIOD = [0.9, 1.15, 0.75];
const PHASE = [0, 1.9, 3.7];
const FROZEN = [0.55, 1, 0.75];
const TAU = Math.PI * 2;

const stillMotion = matchMedia('(prefers-reduced-motion: reduce)');
const narrow = matchMedia('(max-width: 639.98px)');

let buttons = [];
let state = 'off';
let audio = null;
let level = 0;
let lastFrame = 0;
let fadeFrame = 0;
let playerStarted = false;

function remember(value) {
  try { localStorage.setItem('vf-music', value); } catch (error) { /* storage is blocked */ }
}

function stateLabel(button) {
  return button.dataset[`label${state[0].toUpperCase()}${state.slice(1)}`];
}

/** The label a button shows now. The phone button on a narrow screen shows the bars only. */
function visibleLabel(button) {
  const compact = button.hasAttribute('data-compact') && narrow.matches;
  if (!compact) return stateLabel(button);
  return state === 'resume' ? button.dataset.labelPlay : '';
}

function render(instant) {
  for (const button of buttons) {
    const box = button.querySelector('[data-js="music-label"]');
    const text = button.querySelector('[data-js="music-text"]');
    const label = visibleLabel(button);
    if (text.textContent !== label) text.textContent = label;
    button.setAttribute('data-ready', '');
    box.toggleAttribute('data-instant', instant);
    box.style.width = `${label ? text.offsetWidth : 0}px`;
    if (instant) { void box.offsetWidth; box.removeAttribute('data-instant'); }
    button.setAttribute('aria-pressed', String(state !== 'off'));
    if (label) button.removeAttribute('aria-label');
    else button.setAttribute('aria-label', stateLabel(button));
  }
}

function wave(i, seconds) {
  return 0.30 * Math.sin(TAU * seconds / PERIOD[i] + PHASE[i]) + 0.13 * Math.sin(TAU * seconds / (0.53 * PERIOD[i]) + 1.7 * PHASE[i]);
}

function barScale(i, seconds, still) {
  if (still) return state === 'on' ? FROZEN[i] : REST;
  return REST + level * wave(i, seconds);
}

function frame(now) {
  requestAnimationFrame(frame);
  const elapsed = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  const still = stillMotion.matches;
  const target = state === 'on' && !still ? 1 : 0;
  level = still ? target : target + (level - target) * Math.exp(-elapsed / 0.12);
  for (const button of buttons) {
    button.querySelectorAll('[data-js="music-bar"]').forEach((bar, i) => {
      const scale = `scaleY(${barScale(i, now / 1000, still).toFixed(3)})`;
      if (bar.style.transform !== scale) bar.style.transform = scale;
    });
  }
}

function fade(to, duration, done) {
  cancelAnimationFrame(fadeFrame);
  const from = audio.volume;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.max(0, Math.min(1, (now - start) / duration));
    audio.volume = from + (to - from) * progress;
    if (progress < 1) fadeFrame = requestAnimationFrame(step);
    else if (done) done();
  };
  step(start);
}

function createAudio(track) {
  const player = new Audio(track);
  player.loop = true;
  player.preload = 'none';
  try {
    const position = parseFloat(sessionStorage.getItem('vf-music-pos'));
    if (position > 0) player.currentTime = position;
  } catch (error) { /* no saved position */ }
  return player;
}

function play() {
  state = 'on';
  remember('on');
  render(false);
  if (!audio) audio = createAudio(buttons[0].dataset.track);
  audio.volume = 0;
  audio.play().then(
    () => fade(VOLUME, stillMotion.matches ? 1 : 400),
    () => { state = 'resume'; render(false); },
  );
}

function stop() {
  state = 'off';
  remember('off');
  render(false);
  if (audio) fade(0, stillMotion.matches ? 1 : 300, () => audio.pause());
}

function savePosition() {
  if (!audio) return;
  try { sessionStorage.setItem('vf-music-pos', String(audio.currentTime)); } catch (error) { /* storage is blocked */ }
}

/** Once per real page load: the saved choice, the listeners that outlive a page, and the wave. */
function startPlayer() {
  playerStarted = true;
  let saved = 'off';
  try { saved = localStorage.getItem('vf-music') || 'off'; } catch (error) { /* storage is blocked */ }
  if (saved === 'on') play();
  narrow.addEventListener('change', () => render(true));
  // The label is measured again whenever fonts finish loading: a swapped-in page may bring another script's font.
  if (document.fonts) {
    document.fonts.ready.then(() => render(true));
    document.fonts.addEventListener('loadingdone', () => render(true));
  }
  addEventListener('pagehide', savePosition);
  lastFrame = performance.now();
  requestAnimationFrame(frame);
}

/** Binds the music buttons of the page that is in the document now. */
export function init({ signal }) {
  buttons = [...document.querySelectorAll('[data-js="music-toggle"]')];
  signal.addEventListener('abort', () => { buttons = []; });
  if (!buttons.length) return;
  for (const button of buttons) button.addEventListener('click', () => (state === 'on' ? stop() : play()), { signal });
  render(true);
  if (!playerStarted) startPlayer();
}
