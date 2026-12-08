// Every rebuilt page. The build renders each one in every language.

import home from './home.mjs';
import art from './art.mjs';
import notFound from './not-found.mjs';
import { storyPage } from './story.mjs';
import { appPages } from './app-page.mjs';
import { paceTape } from './cases/pace-tape.mjs';
import { mocktailFinder } from './cases/mocktail-finder.mjs';
import { tverdokhlib } from './cases/tverdokhlib.mjs';
import { languageCourse } from './cases/language-course.mjs';
import { smartSchool } from './cases/smart-school.mjs';
import { stories } from '../data/stories.mjs';

export const pages = [home, art, notFound, ...stories.map(storyPage), ...appPages, paceTape, mocktailFinder, tverdokhlib, languageCourse, smartSchool];
