// The consent banner: a modal dialog at the bottom of the window. The page behind is dimmed, inert and does not
// scroll (consent-banner.css); Escape does not close it. Focus starts on its heading, so the question is read
// first; Tab goes round the Privacy link and the two answers only. An answer here or in the Privacy panel closes it.
// Its link opens the Privacy panel on top of it, at the "Your choice" row; closing the panel returns focus to it.

import { consentBanner } from '../../components/consent-banner.mjs';
import { answer } from './answer.js';
import { keepTabIn, loadStyles, matchTheme, render, textPicker } from './kit.js';
import { lazy } from '../lazy.js';

const openPrivacy = (opener, options) => lazy(() => import('./privacy-dialog.js').then((panel) => panel.open(opener, options)), 'privacy').catch(() => {}); // reported by lazy()

export async function open() {
  await loadStyles();
  const dialog = render(consentBanner({ t: textPicker() }));
  const part = (name) => dialog.querySelector(`[data-js="consent-${name}"]`);
  const heading = part('heading');
  const link = part('privacy');
  const answers = [...dialog.querySelectorAll('[data-js="consent-answer"]')];
  const before = document.activeElement;
  let answered = false;

  const show = () => {
    matchTheme(dialog);
    dialog.showModal();
    heading.focus();
  };
  const finish = () => {
    answered = true;
    document.removeEventListener('vf:consent', finish);
    if (dialog.open) dialog.close();
    dialog.remove();
    if (before instanceof HTMLElement && before.isConnected && before !== document.body) before.focus({ preventScroll: true });
  };

  document.body.append(dialog);
  document.addEventListener('vf:consent', finish);
  for (const button of answers) button.addEventListener('click', () => answer(button.dataset.choice));
  link.addEventListener('click', () => openPrivacy(link, { at: 'choice', fallback: () => before }));
  keepTabIn(dialog, () => [link, ...answers]);
  dialog.addEventListener('cancel', (event) => event.preventDefault());
  dialog.addEventListener('keydown', (event) => { if (event.key === 'Escape') event.preventDefault(); });
  // Only an answer closes it: anything else that closes it (a soft navigation closes every dialog) opens it again.
  dialog.addEventListener('close', () => { if (!answered) show(); });
  show();
}
