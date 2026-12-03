// The legacy pages' share of the rebuilt site, loaded by assets/js/vf-analytics.js (which the build writes, see
// build/lib/legacy-kit.mjs): the analytics with the legacy events, the consent banner, the Privacy panel and a
// Privacy control in the footer. The legacy runtime swaps pages in place (assets/js/vf-nav.js) and announces it
// with a "vf:navigate" event: a page change, as a soft navigation is on the rebuilt pages.
// Delete with the last legacy page (rebuild step 4).

import { pageView, start } from '../analytics.js';
import { showChoice } from '../consent/answer.js';
import { pageChanged, watchConsent } from '../consent/consent.js';
import { loadStyles } from '../consent/kit.js';
import { init as legacyEvents } from '../legacy/events.js';
import { addPrivacyControls } from '../legacy/footer.js';

start();
legacyEvents();
watchConsent();
pageView();
showChoice();
// The controls come with or without their style sheet (a failure to load it is reported when a dialog opens).
loadStyles().catch(() => {}).then(addPrivacyControls);
document.addEventListener('vf:navigate', () => {
  pageView();
  showChoice();
  pageChanged();
});
// The home page's own Privacy panel (#vf-privacy) marks the current answer as it opens.
document.addEventListener('click', (event) => {
  if (event.target instanceof Element && event.target.closest('#vf-privacy-open')) showChoice();
}, true);
