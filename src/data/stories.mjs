// The phone stories: a short version of a case, one slide at a time, at /stories/<id>.html and /uk/stories/<id>.html.
// <id> is the id of the case page. The texts of the frame and of the last slide are the canvas boards' ("Story · 01"
// to "Story · 11"); the slides of each story are in src/data/stories/<id>.mjs.
// `stories` lists the stories that are built, in the order of the work list; a work row whose story is not built
// yet keeps its case page behind "Read the story", and "Next story" leads to that case page.

import { paceTape } from './stories/pace-tape.mjs';
import { mocktailFinder } from './stories/mocktail-finder.mjs';
import { charon } from './stories/charon.mjs';
import { drugDozy } from './stories/drug-dozy.mjs';
import { coffeeAudit } from './stories/coffee-audit.mjs';
import { tverdokhlib } from './stories/tverdokhlib.mjs';
import { languageCourse } from './stories/language-course.mjs';
import { racePlanner } from './stories/race-planner.mjs';
import { bookwormCommunity } from './stories/bookworm-community.mjs';
import { smartSchool } from './stories/smart-school.mjs';
import { myEcoPharmacy } from './stories/my-eco-pharmacy.mjs';

// A story without slides is not built yet and gets no page.
export const stories = [paceTape, mocktailFinder, charon, drugDozy, coffeeAudit, tverdokhlib, languageCourse, racePlanner, bookwormCommunity, smartSchool, myEcoPharmacy].filter((story) => story.slides.length > 0);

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
