// The custom events of the legacy pages, as their old analytics script sent them, with the same names and data, so
// the reports continue (scroll depth, read_complete and engaged_45s come from analytics.js, as on rebuilt pages).
// Delete with the last legacy page (rebuild step 4).

import { currentPage, reported, tag, theme, track } from '../analytics.js';

const HOVER_MS = 600;
// The legacy theme and language switches change the page in their own handler; read the result after it.
const AFTER_SWITCH_MS = 30;
const MAX_LABEL = 60;
const MAX_URL = 120;

const sent = new Set();
/** True the first time a key is seen: the event behind it goes out once. */
function first(key) {
  if (sent.has(key)) return false;
  sent.add(key);
  return true;
}

/** The text a visitor sees on an element, for the reports. */
function label(element) {
  const text = element ? element.getAttribute('data-en') || element.textContent || '' : '';
  return text.trim().replace(/\s+/g, ' ').slice(0, MAX_LABEL);
}
const projectOf = (row) => label(row.querySelector('div div') || row.querySelector('div'));
const legacyLang = () => reported(document.documentElement.lang);

// Elements whose click is one event: selector, event name, its data (read from the element clicked).
const CLICKS = [
  ['[data-work]', 'work_open', (row) => ({ project: projectOf(row) || row.getAttribute('href') || '?', clickable: row.hasAttribute('data-clickable') ? 1 : 0 })],
  ['[data-art]', 'art_open', (art) => ({ painting: art.getAttribute('data-title-en') || art.getAttribute('data-art') })],
  ['[data-open-talk]', 'talk_open', () => ({ page: currentPage() })],
  ['#vf-next', 'talk_step2', () => ({})],
  ['#vf-send', 'talk_send', () => ({})],
  ['#vf-privacy-open', 'privacy_open', () => ({})],
  ['#vf-reset', 'hero_restore', () => ({})],
  ['#vf-showall', 'work_show_all', () => ({})],
];
// The theme and language switches: selector, tag key, how to read the new value, event name.
const SWITCHES = [['[id$="-theme"]', 'theme', theme, 'theme_toggle'], ['[id$="-lang"]', 'lang', legacyLang, 'lang_toggle']];
const CHANNELS = [[/^mailto:/i, 'email'], [/wa\.me|whatsapp/i, 'whatsapp'], [/linkedin\.com/i, 'linkedin'], [/github\.com/i, 'github']];

/** The event of a link, by where it leads: [name, data], or null. */
function linkEvent(link) {
  const href = link.getAttribute('href') || '';
  if (link.hasAttribute('download') || /\.pdf($|\?)/i.test(href)) return ['cv_download', { file: href }];
  const channel = CHANNELS.find(([pattern]) => pattern.test(href));
  if (channel) return ['contact_click', { channel: channel[1] }];
  if (/^https?:/i.test(href) && !href.includes(location.hostname)) return ['outbound_click', { url: href.slice(0, MAX_URL) }];
  return null;
}

function afterSwitch(key, read, name) {
  setTimeout(() => {
    tag(key, read());
    track(name, { to: read() });
  }, AFTER_SWITCH_MS);
}

function onClick(event) {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;
  for (const [selector, name, data] of CLICKS) {
    const element = target.closest(selector);
    if (element) track(name, data(element));
  }
  for (const [selector, key, read, name] of SWITCHES) if (target.closest(selector)) afterSwitch(key, read, name);
  const link = target.closest('a');
  const found = link && linkEvent(link);
  if (found) track(...found);
}

/** work_hover: the pointer rests on a project row for 600 ms; once per project. */
function watchHover() {
  let timer = null;
  const rowOf = (event) => (event.target instanceof Element ? event.target.closest('[data-work]') : null);
  document.addEventListener('mouseover', (event) => {
    const row = rowOf(event);
    if (!row) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      const project = projectOf(row) || '?';
      if (first(`hover:${project}`)) track('work_hover', { project });
    }, HOVER_MS);
  }, true);
  document.addEventListener('mouseout', (event) => { if (rowOf(event)) clearTimeout(timer); }, true);
}

/** hero_arrange: the visitor moved a block of the home page's composition; once per page. */
function watchArrange() {
  document.addEventListener('pointerup', (event) => {
    const block = event.target instanceof Element && event.target.closest('[data-block]');
    if (block && first(`arrange:${currentPage()}`)) track('hero_arrange', { page: currentPage() });
  }, true);
}

/** Called once. In the capture phase, so an event is counted even when a handler stops it. */
export function init() {
  document.addEventListener('click', onClick, true);
  watchHover();
  watchArrange();
}
