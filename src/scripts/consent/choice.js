// The visitor's answer to the consent banner, kept in localStorage under "vf-consent" as
// {"choice":"granted"|"denied","at":"<ISO time>"}. An answer is valid for 183 days; after that there is none and
// the banner asks again. When storage is blocked there is never an answer: Clarity and Google Analytics never
// load, and the banner does not ask a question whose answer could not be kept.

const KEY = 'vf-consent';
const VALID_DAYS = 183;
const DAY = 24 * 60 * 60 * 1000;
const CHOICES = ['granted', 'denied'];

/** 'granted', 'denied', 'none' (no valid answer) or 'blocked' (storage cannot be read). */
export function readChoice(now = Date.now()) {
  let saved;
  try {
    saved = localStorage.getItem(KEY);
  } catch (error) {
    return 'blocked';
  }
  try {
    const { choice, at } = JSON.parse(saved) || {};
    const age = now - Date.parse(at);
    return CHOICES.includes(choice) && age >= -DAY && age < VALID_DAYS * DAY ? choice : 'none';
  } catch (error) {
    return 'none';
  }
}

/** Keeps an answer with its time. Returns false when storage is blocked. */
export function saveChoice(choice, now = new Date()) {
  if (!CHOICES.includes(choice)) return false;
  try {
    localStorage.setItem(KEY, JSON.stringify({ choice, at: now.toISOString() }));
    return true;
  } catch (error) {
    return false;
  }
}
