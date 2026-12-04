// Languages of the site and the check that every text has all of them.

/** code = <html lang>, prefix = URL folder ('' for the default language). */
export const LANGS = [
  { code: 'en', prefix: '' },
  { code: 'uk', prefix: '/uk' },
];

export const DEFAULT_LANG = LANGS[0].code;
const CODES = LANGS.map((lang) => lang.code);

/** Picks the language from a { en, uk } value. */
export function pick(value, lang) {
  if (value === null || typeof value !== 'object' || !(lang in value)) {
    throw new Error(`pick(): no "${lang}" in ${JSON.stringify(value)}`);
  }
  return value[lang];
}

function isText(value) {
  if (typeof value === 'string') return value.trim() !== '';
  return Array.isArray(value) && value.length > 0 && value.every((line) => typeof line === 'string' && line.trim() !== '');
}

function isTranslated(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value) && CODES.some((code) => code in value);
}

/**
 * Walks a data object. Every value that has one language key must have all of them, non-empty.
 * Returns a list of problems ('art.lead: no "uk"'); empty when the data is complete.
 */
export function missingLanguages(data, path = 'data') {
  if (data === null || typeof data !== 'object') return [];
  if (isTranslated(data)) {
    return CODES.filter((code) => !isText(data[code])).map((code) => `${path}: no "${code}"`);
  }
  const children = Array.isArray(data) ? data.map((value, i) => [`[${i}]`, value]) : Object.entries(data).map(([key, value]) => [`.${key}`, value]);
  return children.flatMap(([key, value]) => missingLanguages(value, path + key));
}

/** Where a page is written inside dist/: 'art.html', 'uk/art.html', 'index.html', 'uk/index.html'. */
export function pageFile(file, lang) {
  const { prefix } = LANGS.find((entry) => entry.code === lang);
  return `${prefix}/${file}`.slice(1);
}

/** '/art.html' in English, '/uk/art.html' in Ukrainian; 'index.html' becomes the folder itself. */
export function pagePath(file, lang) {
  const { prefix } = LANGS.find((entry) => entry.code === lang);
  return `${prefix}/${file === 'index.html' ? '' : file}`;
}
