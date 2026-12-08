// The part of vercel.json that depends on what the build copies.
// A finished app in public/ is copied into dist/ unchanged. One that cannot run under the site's
// Content-Security-Policy stays outside the rule that carries it: the Pace Tape Widgetbook, a Flutter web build,
// compiles WebAssembly, which "script-src 'self'" refuses. Every other address gets the policy.

/** Folders of dist/ that are finished apps, not pages of this site. */
export const APPS = ['pace-tape/widgetbook'];

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * The "source" of the rule that carries the Content-Security-Policy: every address except the copied apps.
 * With no app it is every address. "(?:/|$)": an app's files and its folder's own address, with the slash or
 * without it, since vercel.json has no "trailingSlash" rule and the folder answers with the app at both.
 */
export function cspSource(apps = APPS) {
  if (!apps.length) return '/(.*)';
  return `/((?!(?:${apps.map(escape).join('|')})(?:/|$)).*)`;
}
