// The phone stories: a short version of a case, one slide at a time, at /stories/<id>.html and /uk/stories/<id>.html.
// <id> is the id of the case page. The texts of the frame and of the last slide are the canvas boards' ("Story · 01"
// to "Story · 11"); the slides of each story are in src/data/stories/<id>.mjs.
// `stories` lists the stories that are built, in the order of the work list; a work row whose story is not built
// yet keeps its case page behind "Read the story", and "Next story" leads to that case page.

import { paceTape } from './stories/pace-tape.mjs';

export const stories = [paceTape];

export const storyTexts = {
  // "<Project> · Story · Vlad Filon".
  title: { en: 'Story', uk: 'Історія' },
  author: { en: 'Vlad Filon', uk: 'Влад Філон' },
  // The header's back link: "← All work", to Selected Work on the home page.
  back: { en: 'All work', uk: 'Усі роботи' },
  area: { en: 'Story. Use the arrow keys or the Previous and Next buttons.', uk: 'Історія. Гортай стрілками на клавіатурі або кнопками Назад і Далі.' },
  previous: { en: 'Previous', uk: 'Назад' },
  next: { en: 'Next', uk: 'Далі' },
  // The last slide.
  inFullCase: { en: 'In the full case', uk: 'У повному кейсі' },
  readFullCase: { en: 'Read the full case', uk: 'Читати повний кейс' },
  likeIt: { en: 'Like what you see?', uk: 'Сподобалось?' },
  nextStory: { en: 'Next story', uk: 'Наступна історія' },
};
