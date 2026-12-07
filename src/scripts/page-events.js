// The custom events of the rebuilt pages, with the names and data the old analytics script sent, so the reports
// continue: art_open, work_open, work_hover, work_show_all, hero_arrange, hero_restore, talk_open, talk_step2,
// talk_send, privacy_open, theme_toggle, lang_toggle, cv_download, contact_click, outbound_click, and the stories'
// story_full_case and story_next. Each is sent once per action. Scroll depth, read_complete and engaged_45s come
// from analytics.js; story_open, story_slide and story_end from features/story-slides.js.
// When a control is added or rebuilt, add its event to CLICKS.

import { currentPage, reported, tag, theme, track } from './analytics.js';

const HOVER_MS = 600;
const MAX_URL = 120;
const LAPTOP = '(min-width: 900px)';
const CHANNELS = [[/^mailto:/i, 'email'], [/wa\.me|whatsapp/i, 'whatsapp'], [/linkedin\.com/i, 'linkedin'], [/github\.com/i, 'github']];

/** The event of a link, by where it leads: [name, data], or null. The legacy pages use it too. */
export function linkEvent(link) {
  const href = link.getAttribute('href') || '';
  // The file is named as the old pages named it: without the leading slash.
  if (link.hasAttribute('download') || /\.pdf($|\?)/i.test(href)) return ['cv_download', { file: href.replace(/^\//, '') }];
  const channel = CHANNELS.find(([pattern]) => pattern.test(href));
  if (channel) return ['contact_click', { channel: channel[1] }];
  if (/^https?:/i.test(href) && !href.includes(location.hostname)) return ['outbound_click', { url: href.slice(0, MAX_URL) }];
  return null;
}

const laptop = () => matchMedia(LAPTOP).matches;
/** A click in a project row on laptops; on phones only "Read the story" counts, named by its address. */
function workOpen(hit) {
  if (hit.matches('[data-js="work-story"]')) return laptop() ? null : { project: hit.dataset.project, clickable: 1 };
  return laptop() ? { project: hit.dataset.project, clickable: hit.hasAttribute('data-clickable') ? 1 : 0 } : null;
}
/** Let's Talk buttons, and the links to #cta of the page that has the dialog. */
function talkOpen(hit) {
  if (hit.matches('a') && (new URL(hit.href, location.href).pathname !== location.pathname || !document.querySelector('[data-js="talk"]'))) return null;
  return { page: currentPage() };
}

// Elements whose click is one event: selector, event name, its data read from the element (null: no event).
const CLICKS = [
  ['[data-js="painting"]', 'art_open', (hit) => ({ painting: hit.getAttribute('data-title-en') })],
  ['[data-js="language-switch"]', 'lang_toggle', (hit) => ({ to: reported(hit.hreflang) })],
  ['[data-js="work-story"]', 'work_open', workOpen],
  ['[data-js="work-row"]', 'work_open', workOpen],
  ['[data-js="work-show-all"]', 'work_show_all', () => ({})],
  ['[data-js="hero-restore"]', 'hero_restore', () => ({})],
  ['[data-js="talk-open"], a[href$="#cta"]', 'talk_open', talkOpen],
  ['[data-js="talk-next"]', 'talk_step2', () => ({})],
  ['[data-js="talk-send"]', 'talk_send', () => ({})],
  ['[data-js="privacy-open"]', 'privacy_open', () => ({})],
  ['[data-js="story-full-case"]', 'story_full_case', (hit) => ({ story: hit.dataset.story })],
  ['[data-js="story-next-story"]', 'story_next', (hit) => ({ story: hit.dataset.story, to: hit.dataset.to })],
];

function onClick(event) {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;
  for (const [selector, name, read] of CLICKS) {
    const hit = target.closest(selector);
    const data = hit && read(hit);
    if (data) track(name, data);
  }
  // The theme changes in the button's own click handler, which runs after this one.
  if (target.closest('[data-js="theme-toggle"]')) setTimeout(() => { tag('theme', theme()); track('theme_toggle', { to: theme() }); });
  const link = target.closest('a');
  const found = link && linkEvent(link);
  if (found) track(...found);
}

/** work_hover: on laptops the pointer rests on a project row for 600 ms; once per project. A tap on a phone is no hover. */
function watchHover(signal) {
  const seen = new Set();
  let timer = 0;
  const rowOf = (event) => (event.target instanceof Element ? event.target.closest('[data-js="work-row"]') : null);
  document.addEventListener('mouseover', (event) => {
    const row = rowOf(event);
    if (!row || !laptop()) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      const { project } = row.dataset;
      if (signal.aborted || seen.has(project)) return;
      seen.add(project);
      track('work_hover', { project });
    }, HOVER_MS);
  }, { capture: true, signal });
  document.addEventListener('mouseout', (event) => { if (rowOf(event)) clearTimeout(timer); }, { capture: true, signal });
}

/** hero_arrange: the visitor let go of a block of the home page's composition on a laptop; once per page view. */
function watchArrange(signal) {
  let sent = false;
  document.addEventListener('pointerup', (event) => {
    if (sent || !laptop() || !(event.target instanceof Element) || !event.target.closest('[data-js="hero-block"]')) return;
    sent = true;
    track('hero_arrange', { page: currentPage() });
  }, { capture: true, signal });
}

/**
 * Called for every page that starts (app.js), with the signal that ends with the page.
 * In the capture phase, so an event is counted even when a handler stops it.
 */
export function watchEvents(signal) {
  document.addEventListener('click', onClick, { capture: true, signal });
  watchHover(signal);
  watchArrange(signal);
}
