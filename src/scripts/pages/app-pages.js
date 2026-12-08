// The app pages (privacy and support of the iOS apps): the header's theme, menu and music, as on every page.

import { mount } from '../app.js';
import { init as theme } from '../features/theme.js';
import { init as menu } from '../features/menu.js';
import { init as music } from '../features/music.js';

export const features = [theme, menu, music];

mount(features);
