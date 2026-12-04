// Puts a fetched page into the current document: <html> attributes, the head tags that describe the page,
// the style sheet and the body. Elements marked data-persist (the route announcer, the consent banner, the Privacy
// panel and their style sheet) stay.

const DESCRIBES_PAGE = 'title, meta[name="description"], meta[name="robots"], meta[property^="og:"], meta[name^="twitter:"], link[rel="canonical"], link[rel="alternate"][hreflang], script[type="application/ld+json"]';
// Attributes of <html> that scripts own; a swap leaves them alone.
const KEPT_ON_ROOT = ['class', 'data-theme', 'data-navigation'];

/** Loads the next page's style sheet without applying it yet. Resolves to the <link>, or null when it is the current one. */
function loadSheet(next) {
  const href = next.querySelector('link[rel="stylesheet"]').getAttribute('href');
  const current = document.querySelector('link[rel="stylesheet"]:not([data-pending]):not([data-persist])');
  if (current && current.getAttribute('href') === href) return Promise.resolve(null);
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.media = 'not all';
    link.setAttribute('data-pending', '');
    link.onload = () => resolve(link);
    link.onerror = () => { link.remove(); reject(new Error(`Style sheet ${href} did not load`)); };
    document.head.append(link);
  });
}

/**
 * Everything the next page needs before it can be shown: its style sheet and its entry module.
 * Resolves to { sheet, features }.
 */
export async function prepare(next) {
  const entry = next.querySelector('script[type="module"]').getAttribute('src');
  const [sheet, module] = await Promise.all([loadSheet(next), import(entry)]);
  return { sheet, features: module.features || [] };
}

/** Drops a prepared page that will not be shown after all. */
export function discard(ready) {
  if (ready.sheet) ready.sheet.remove();
}

function syncAttributes(from, to, kept = []) {
  for (const { name } of [...to.attributes]) if (!kept.includes(name) && !from.hasAttribute(name)) to.removeAttribute(name);
  for (const { name, value } of from.attributes) if (!kept.includes(name)) to.setAttribute(name, value);
}

function syncHead(next) {
  for (const old of document.head.querySelectorAll(DESCRIBES_PAGE)) old.remove();
  const anchor = document.head.querySelector('meta[name="viewport"]');
  const fresh = [...next.head.querySelectorAll(DESCRIBES_PAGE)].map((node) => document.importNode(node, true));
  anchor.after(...fresh);
}

function syncSheet(sheet) {
  if (!sheet) return;
  for (const old of document.head.querySelectorAll('link[rel="stylesheet"]:not([data-pending]):not([data-persist])')) old.remove();
  sheet.media = 'all';
  sheet.removeAttribute('data-pending');
}

function syncBody(next) {
  syncAttributes(next.body, document.body);
  const kept = [...document.body.children].filter((element) => element.hasAttribute('data-persist'));
  const fresh = [...next.body.childNodes].map((node) => document.importNode(node, true));
  document.body.replaceChildren(...fresh, ...kept);
}

/** Shows the next page. Its style sheet becomes active in the same step as its content. */
export function swap(next, ready) {
  syncAttributes(next.documentElement, document.documentElement, KEPT_ON_ROOT);
  document.documentElement.setAttribute('data-navigation', 'soft');
  syncHead(next);
  syncSheet(ready.sheet);
  syncBody(next);
}
