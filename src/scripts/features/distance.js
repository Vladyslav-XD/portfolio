// "You're about ≈1,850 km from my desk": the line under LOCATION in More about me. The visitor's rough place
// comes from their IP address, asked from ipwho.is and, when that fails, from get.geojs.io (both are in the
// Content-Security-Policy and in the Privacy text). When neither answers, the line stays hidden.

import { distanceFrom } from '../about/kilometres.js';

const SOURCES = [
  { url: 'https://ipwho.is/', place: (data) => (data && data.success !== false ? [data.latitude, data.longitude] : null) },
  { url: 'https://get.geojs.io/v1/ip/geo.json', place: (data) => (data ? [parseFloat(data.latitude), parseFloat(data.longitude)] : null) },
];
const LOCALES = { en: 'en-US', uk: 'uk-UA' };
// Asked once: the answer serves every later visit of the page in this tab (the other language, Back).
let asked = null;

async function ask() {
  for (const source of SOURCES) {
    try {
      const response = await fetch(source.url);
      if (!response.ok) continue;
      const distance = distanceFrom(source.place(await response.json()));
      if (distance !== null) return distance;
    } catch (error) { /* blocked or offline: try the next one */ }
  }
  return null;
}

export function init({ signal }) {
  const line = document.querySelector('[data-js="distance"]');
  if (!line) return;
  const lang = document.documentElement.lang;
  asked = asked || ask();
  asked.then((distance) => {
    if (distance === null || signal.aborted) return;
    const value = distance === 'near' ? line.dataset.near : `≈${distance.toLocaleString(LOCALES[lang] || LOCALES.en)} ${line.dataset.unit}`;
    line.querySelector('[data-js="distance-value"]').textContent = value;
    line.hidden = false;
    document.querySelector('[data-js="distance-note"]').hidden = false;
  });
}
