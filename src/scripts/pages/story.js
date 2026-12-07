// A phone story (/stories/<id>.html).

import { mount } from '../app.js';
import { init as theme } from '../features/theme.js';
import { init as menu } from '../features/menu.js';
import { init as music } from '../features/music.js';
import { init as story } from '../features/story-slides.js';

export const features = [theme, menu, music, story];

mount(features);
