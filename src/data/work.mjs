// Selected Work on the home page. The rows are in work-first.mjs (the list opens with them) and work-more.mjs (shown
// after "All 14 projects", marked `extra` here), one entry per project, in the order of the list.
// A row: `page` is the id of its case page (a row without one has no public case); `nda` marks work under a
// non-disclosure agreement; `colour` is the colour the row takes when it opens (black follows the theme);
// `columns` are the three columns of the detail a laptop shows on hover or focus. A phone shows the same groups in
// one column: role and tools, then the lists, then the other texts.

import { firstRows } from './work-first.mjs';
import { moreRows } from './work-more.mjs';

export const work = {
  heading: { en: 'Selected Work', uk: 'Вибрані роботи' },
  kicker: { en: 'PORTFOLIO', uk: 'ПОРТФОЛІО' },
  read: { en: 'READ', uk: 'ЧИТАТИ' },
  readStory: { en: 'Read the story', uk: 'Читати історію' },
  readStoryName: { en: 'Read the story: ', uk: 'Читати історію: ' },
  nda: { en: 'UNDER NDA', uk: 'ПІД NDA' },
  noCase: { en: 'UNDER NDA · NO PUBLIC CASE', uk: 'ПІД NDA · БЕЗ ПУБЛІЧНОГО КЕЙСУ' },
  showAll: { en: 'All 14 projects', uk: 'Усі 14 проєктів' },
  collapse: { en: 'Collapse project list', uk: 'Згорнути список проєктів' },
  labels: {
    role: { en: 'ROLE', uk: 'РОЛЬ' },
    tools: { en: 'TOOLS', uk: 'ІНСТРУМЕНТИ' },
    afterLaunch: { en: 'AFTER LAUNCH', uk: 'ПІСЛЯ ЗАПУСКУ' },
    languages: { en: 'LANGUAGES', uk: 'МОВИ' },
    features: { en: 'KEY FEATURES', uk: 'КЛЮЧОВІ ОСОБЛИВОСТІ' },
    made: { en: 'WHAT I MADE', uk: 'ЩО Я ЗРОБИВ' },
    checked: { en: 'WHAT I CHECKED', uk: 'ЩО ПЕРЕВІРЯВ' },
    value: { en: 'VALUE FOR THE BUSINESS', uk: 'ЦІННІСТЬ ДЛЯ БІЗНЕСУ' },
  },
  rows: [...firstRows, ...moreRows.map((row) => ({ ...row, extra: true }))],
};
