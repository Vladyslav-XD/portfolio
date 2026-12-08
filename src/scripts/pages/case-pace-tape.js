// The Pace Tape case page.

import { mount } from '../app.js';
import { init as theme } from '../features/theme.js';
import { init as menu } from '../features/menu.js';
import { init as music } from '../features/music.js';
import { init as cursorRing } from '../features/cursor-ring.js';
import { init as protect } from '../features/protect.js';
import { init as demos } from '../case/pace-tape-demos.js';
import { init as scrub } from '../case/pace-tape-scrub.js';

export const features = [theme, menu, music, cursorRing, protect, demos, scrub];

mount(features);
