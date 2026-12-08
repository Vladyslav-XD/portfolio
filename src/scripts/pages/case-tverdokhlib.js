// The Tverdokhlib Running Team case page.

import { mount } from '../app.js';
import { init as theme } from '../features/theme.js';
import { init as menu } from '../features/menu.js';
import { init as music } from '../features/music.js';
import { init as cursorRing } from '../features/cursor-ring.js';
import { init as protect } from '../features/protect.js';
import { anatomy, count, stage, swatches } from '../case/tverdokhlib.js';

export const features = [theme, menu, music, cursorRing, protect, stage, count, anatomy, swatches];

mount(features);
