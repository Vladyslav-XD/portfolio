// Every rebuilt page. The build renders each one in every language.

import home from './home.mjs';
import art from './art.mjs';
import notFound from './not-found.mjs';
import { storyPage } from './story.mjs';
import { stories } from '../data/stories.mjs';

export const pages = [home, art, notFound, ...stories.map(storyPage)];
