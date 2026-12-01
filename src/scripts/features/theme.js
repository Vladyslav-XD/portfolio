// Theme switch: light or dark, remembered in localStorage (key vf-theme, shared with the legacy pages).
// boot.js applies the saved theme before the first paint; this module handles the buttons.

const KEY = 'vf-theme';

function current() {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function apply(theme) {
  if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
  else document.documentElement.removeAttribute('data-theme');
  try { localStorage.setItem(KEY, theme); } catch (error) { /* storage is blocked: the choice lasts for this page */ }
}

export function init({ signal }) {
  for (const button of document.querySelectorAll('[data-js="theme-toggle"]')) {
    button.addEventListener('click', () => apply(current() === 'dark' ? 'light' : 'dark'), { signal });
  }
}
