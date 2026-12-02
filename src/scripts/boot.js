// The only classic script. It runs in <head>, before the first paint, so nothing flashes:
// 1. marks the document as scripted (class "js"),
// 2. applies the saved theme,
// 3. on a page that carries a second language (the 404 page), picks the language to show and its title.
(function () {
  const root = document.documentElement;
  root.classList.add('js');

  try {
    if (localStorage.getItem('vf-theme') === 'dark') root.setAttribute('data-theme', 'dark');
  } catch (error) { /* storage is blocked: stay light */ }

  function prefers(lang) {
    if (location.pathname.indexOf('/' + lang + '/') === 0) return true;
    const first = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    return first.toLowerCase().split('-')[0] === lang;
  }
  const others = (root.getAttribute('data-alternate-lang') || '').split(' ');
  for (let i = 0; i < others.length; i++) {
    if (others[i] && prefers(others[i])) {
      root.setAttribute('lang', others[i]);
      document.title = root.getAttribute('data-title-' + others[i]) || document.title;
      break;
    }
  }
})();
