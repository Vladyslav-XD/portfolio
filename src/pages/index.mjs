// Every rebuilt page. The build renders each one in every language.

import home from './home.mjs';
import art from './art.mjs';
import notFound from './not-found.mjs';
import { storyPage } from './story.mjs';
import { appPages } from './app-page.mjs';
import { paceTape } from './cases/pace-tape.mjs';
import { mocktailFinder } from './cases/mocktail-finder.mjs';
import { charon } from './cases/charon.mjs';
import { drugDozy } from './cases/drug-dozy.mjs';
import { coffeeAudit } from './cases/coffee-audit.mjs';
import { tverdokhlib } from './cases/tverdokhlib.mjs';
import { languageCourse } from './cases/language-course.mjs';
import { racePlanner } from './cases/race-planner.mjs';
import { bookwormCommunity } from './cases/bookworm-community.mjs';
import { smartSchool } from './cases/smart-school.mjs';
import { myEcoPharmacy } from './cases/my-eco-pharmacy.mjs';
import { stories } from '../data/stories.mjs';

export const pages = [home, art, notFound, ...stories.map(storyPage), ...appPages, paceTape, mocktailFinder, charon, drugDozy, coffeeAudit, tverdokhlib, languageCourse, racePlanner, bookwormCommunity, smartSchool, myEcoPharmacy];
