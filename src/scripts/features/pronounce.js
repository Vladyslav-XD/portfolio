// The pronunciation pill: the browser says the short name. Where there is no speech, nothing happens.

export function init({ signal }) {
  const button = document.querySelector('[data-js="pronounce"]');
  if (!button) return;
  button.addEventListener('click', () => {
    if (!('speechSynthesis' in window)) return;
    try {
      const words = new SpeechSynthesisUtterance(button.dataset.say);
      words.lang = 'en-GB';
      words.rate = 0.9;
      speechSynthesis.cancel();
      speechSynthesis.speak(words);
    } catch (error) { /* no voice: stay silent */ }
  }, { signal });
}
