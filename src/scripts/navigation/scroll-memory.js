// Remembers how far each history entry was scrolled, so Back and Forward return to the same place.
// The browser's own restoring is switched off: it would jump before the old page has been swapped out.
// Positions are kept in sessionStorage too, for the times Back is a real page load.

const KEY = 'vf-scroll';

function readSaved() {
  try { return new Map(Object.entries(JSON.parse(sessionStorage.getItem(KEY) || '{}'))); } catch (error) { return new Map(); }
}

function newId() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

export function createScrollMemory() {
  const positions = readSaved();
  let id = (history.state && history.state.softId) || newId();
  history.scrollRestoration = 'manual';
  history.replaceState({ ...history.state, softId: id }, '');

  const arrivedByHistory = performance.getEntriesByType('navigation').some((entry) => entry.type === 'back_forward');
  if (arrivedByHistory && positions.has(id)) scrollTo(0, positions.get(id));

  addEventListener('pagehide', () => {
    positions.set(id, scrollY);
    try { sessionStorage.setItem(KEY, JSON.stringify(Object.fromEntries([...positions].slice(-50)))); } catch (error) { /* storage is blocked */ }
  });

  return {
    /** A new entry for a new address: the old one keeps its position. */
    push(url) {
      positions.set(id, scrollY);
      id = newId();
      history.pushState({ softId: id }, '', url.href);
    },
    /** Back or Forward has moved to another entry: note where the old one was, adopt the new one. */
    traverse() {
      positions.set(id, scrollY);
      id = (history.state && history.state.softId) || newId();
    },
    /** Where the current entry was scrolled when it was left. */
    position() {
      return positions.get(id) || 0;
    },
    /** The id of the current entry. */
    entry() {
      return id;
    },
  };
}
