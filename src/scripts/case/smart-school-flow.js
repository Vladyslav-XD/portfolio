// The user flow of the IT Smart School case page (src/components/case/smart-school/flow.mjs): three roles behind
// three tabs, and in a role a row of steps of which one shows its detail. data-open on a role and on a step says
// which show (src/styles/case/smart-school-flow.css); a language switch hands them over (data-keep), so the start
// reads them. As on the legacy page, a role opens at its first step and one step of a role is always open.
// The tabs take the arrow keys, Home and End, and only the selected one is in the Tab order.

const STEP = '[data-js="ss-step"]';

/** Opens one step of a role and closes its others. */
function openStep(role, step) {
  for (const other of role.querySelectorAll(STEP)) {
    other.toggleAttribute('data-open', other === step);
    other.setAttribute('aria-expanded', String(other === step));
  }
}

/** Shows one role: its tab is the selected one. */
function showRole(tabs, roles, at) {
  tabs.forEach((tab, index) => {
    tab.setAttribute('aria-selected', String(index === at));
    tab.tabIndex = index === at ? 0 : -1;
    roles[index].toggleAttribute('data-open', index === at);
  });
}

/** The tab a key leads to from the tab at `at`, or null for any other key. */
function tabFor(key, at, count) {
  if (key === 'ArrowRight') return (at + 1) % count;
  if (key === 'ArrowLeft') return (at - 1 + count) % count;
  if (key === 'Home') return 0;
  if (key === 'End') return count - 1;
  return null;
}

export function init({ signal }) {
  const flow = document.querySelector('[data-js="ss-flow"]');
  if (!flow) return;
  const tabs = [...flow.querySelectorAll('[data-js="ss-tab"]')];
  const roles = [...flow.querySelectorAll('[data-js="ss-role"]')];
  const choose = (at) => {
    showRole(tabs, roles, at);
    openStep(roles[at], roles[at].querySelector(STEP));
  };
  // What the page came with: the first role and each role's first step, or what a language switch handed over.
  showRole(tabs, roles, Math.max(0, roles.findIndex((role) => role.hasAttribute('data-open'))));
  for (const role of roles) {
    const steps = [...role.querySelectorAll(STEP)];
    openStep(role, steps.find((step) => step.hasAttribute('data-open')) || steps[0]);
    for (const step of steps) step.addEventListener('click', () => openStep(role, step), { signal });
  }
  tabs.forEach((tab, at) => {
    tab.addEventListener('click', () => choose(at), { signal });
    tab.addEventListener('keydown', (event) => {
      const to = tabFor(event.key, at, tabs.length);
      if (to === null) return;
      event.preventDefault();
      choose(to);
      tabs[to].focus();
    }, { signal });
  });
}
