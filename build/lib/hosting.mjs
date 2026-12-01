// The part of vercel.json that depends on build/legacy.json.
// Legacy pages need inline scripts and styles, so they are left out of the Content-Security-Policy rule.

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Start of a legacy address, as a regular expression fragment. A space may arrive as " " or "%20". */
function prefixOf(name) {
  return escape(name).replace(/ /g, '.{1,3}');
}

/**
 * The "source" of the rule that carries the Content-Security-Policy:
 * every address except the legacy pages and folders. With an empty legacy list it is every address.
 */
export function cspSource(legacy) {
  const prefixes = [...legacy.pages.map((page) => page.file), ...legacy.paths.map((dir) => `${dir}/`)];
  if (!prefixes.length) return '/(.*)';
  // ".+" leaves "/" itself (the legacy home page) out while index.html is on the list.
  const rest = legacy.pages.some((page) => page.file === 'index.html') ? '.+' : '.*';
  return `/((?!${prefixes.map(prefixOf).join('|')})${rest})`;
}
