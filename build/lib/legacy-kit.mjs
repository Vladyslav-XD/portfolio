// What the build gives the legacy pages, so they get the analytics, the consent banner, the Privacy control and the
// Privacy panel from the same modules as the rebuilt pages (src/scripts/pages/legacy.js), with no copy of them.
// The legacy pages load assets/js/vf-analytics.js, as they always did; the build writes that file: it adds the
// <meta> settings a rebuilt page carries in its <head>, then imports the hashed entry module.
// Delete this file with the last legacy page (rebuild step 4).

/**
 * The design tokens for elements of the kit only (class "vf-kit"): a legacy page keeps its own colours on its own
 * root element, and nothing of the rebuilt site may change it. Dark: the kit element's own data-theme, or a dark
 * legacy root around it.
 */
export function scopeTokens(css) {
  const light = ':root {';
  const dark = ':root[data-theme="dark"] {';
  if (!css.includes(light) || !css.includes(dark)) throw new Error('tokens.css: the ":root" and dark-theme blocks were not found');
  return css.replace(dark, '.vf-kit[data-theme="dark"], [data-theme="dark"] .vf-kit {').replace(light, '.vf-kit {');
}

/** assets/js/vf-analytics.js: a classic script, run once per page (the legacy runtime may insert it twice). */
export function legacyLoader({ settings, entry }) {
  return `// Written by the build (build/lib/legacy-kit.mjs). Brings the analytics, the consent banner and the Privacy
// panel of the rebuilt pages to this legacy page: the settings a rebuilt page has in its <head>, then its module.
(function () {
  if (window.__vfKit) return;
  window.__vfKit = 1;
  var settings = ${JSON.stringify(settings)};
  Object.keys(settings).forEach(function (name) {
    var meta = document.createElement('meta');
    meta.name = name;
    meta.content = settings[name];
    document.head.appendChild(meta);
  });
  import(${JSON.stringify(entry)});
})();
`;
}
