// Accessibility helpers for the static tests: what a control shows, and what a screen reader calls it.

import { closest, find, textOf } from '../../build/lib/html-reader.mjs';

/**
 * Parts that the default state of a page does not show: the dark-theme half of the theme switch
 * and the copy in the other language on the 404 page.
 */
export function offByDefault(node) {
  return node.attrs['data-theme-only'] === 'dark' || 'data-alternate' in node.attrs;
}

export function isShown(node) {
  return !closest(node, (current) => 'hidden' in current.attrs || offByDefault(current));
}

/** The text a sighted visitor reads on a control. */
export function visibleLabel(node) {
  return textOf(node, { skipHidden: true, forReaders: true, visibleOnly: true, skip: offByDefault });
}

/** The name a screen reader announces: aria-labelledby, then aria-label, then the content. */
export function accessibleName(node, root) {
  const ids = (node.attrs['aria-labelledby'] || '').split(/\s+/).filter(Boolean);
  if (ids.length) return ids.map((id) => { const target = find(root, (el) => el.attrs.id === id); return target ? textOf(target) : ''; }).join(' ').trim();
  if (node.attrs['aria-label']) return node.attrs['aria-label'].trim();
  const text = textOf(node, { skipHidden: true, forReaders: true, skip: offByDefault });
  if (text) return text;
  const image = find(node, (el) => el.tag === 'img' && el.attrs.alt);
  return image ? image.attrs.alt.trim() : '';
}

const simplify = (text) => text.toLowerCase().replace(/\s+/g, ' ').trim();

/** WCAG 2.5.3: the spoken name contains the visible label. */
export function nameContainsLabel(node, root) {
  return simplify(accessibleName(node, root)).includes(simplify(visibleLabel(node)));
}
