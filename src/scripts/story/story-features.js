// The features of every story page; a story with motion of its own adds its feature (pages/story-<id>.js).

import { init as theme } from '../features/theme.js';
import { init as menu } from '../features/menu.js';
import { init as music } from '../features/music.js';
import { init as story } from '../features/story-slides.js';

export const storyFeatures = [theme, menu, music, story];
