// The custom events of the legacy pages, as their old analytics script sent them, with the same names and data, so
// the reports continue: theme_toggle, lang_toggle, privacy_open and the link events (cv_download, contact_click,
// outbound_click). Scroll depth, read_complete and engaged_45s come from analytics.js, as on rebuilt pages.
// Delete with the last legacy page (rebuild step 4).

import { reported, tag, theme, track } from '../analytics.js';
import { linkEvent } from '../page-events.js';

// The legacy theme and language switches change the page in their own handler; read the result after it.
const AFTER_SWITCH_MS = 30;
const legacyLang = () => reported(document.documentElement.lang);
// The theme and language switches: selector, tag key, how to read the new value, event name.
const SWITCHES = [['[id$="-theme"]', 'theme', theme, 'theme_toggle'], ['[id$="-lang"]', 'lang', legacyLang, 'lang_toggle']];

function afterSwitch(key, read, name) {
  setTimeout(() => {
    tag(key, read());
    track(name, { to: read() });
  }, AFTER_SWITCH_MS);
}

function onClick(event) {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;
  if (target.closest('[data-js="privacy-open"]')) track('privacy_open', {});
  for (const [selector, key, read, name] of SWITCHES) if (target.closest(selector)) afterSwitch(key, read, name);
  const link = target.closest('a');
  const found = link && linkEvent(link);
  if (found) track(...found);
}

/** Called once. In the capture phase, so an event is counted even when a handler stops it. */
export function init() {
  document.addEventListener('click', onClick, true);
}
