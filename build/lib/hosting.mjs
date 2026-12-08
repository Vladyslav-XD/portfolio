// The part of vercel.json that depends on what the build copies.
// A finished app in public/ is copied into dist/ unchanged. The Pace Tape Widgetbook, a Flutter web build, compiles
// WebAssembly, which the site's "script-src 'self'" refuses. So its folder is outside the rule that carries the site's
// Content-Security-Policy and has a narrow policy of its own: its own files, and WebAssembly compiled from them.

/** Folders of dist/ that are finished apps, not pages of this site. */
export const APPS = ['pace-tape/widgetbook'];

/**
 * The policy of a copied app: 'self' and 'wasm-unsafe-eval', nothing more (Vlad, 8 Dec 2026). No other host, no inline
 * script or style. Flutter's engine adds one <style> element, which this refuses: eight rules for its hidden native
 * controls. All 124 use cases draw the same without it (compared in Chrome on 8 Dec 2026).
 */
export const APP_POLICY = "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'";

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const folders = (apps) => `(?:${apps.map(escape).join('|')})`;

/**
 * The "source" of the rule that carries the site's Content-Security-Policy: every address except the copied apps.
 * With no app it is every address. "(?:/|$)": an app's files and its folder's own address, with the slash or
 * without it, since vercel.json has no "trailingSlash" rule and the folder answers with the app at both.
 */
export function cspSource(apps = APPS) {
  if (!apps.length) return '/(.*)';
  return `/((?!${folders(apps)}(?:/|$)).*)`;
}

/** The "source" of the rule that carries the apps' policy: an app's folder, with the slash or without it, and its files. */
export function appSource(apps = APPS) {
  return `/(${folders(apps)}(?:/.*)?)`;
}
