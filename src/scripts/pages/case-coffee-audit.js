// The E-commerce UX Audit case page.

import { mount } from '../app.js';
import { init as theme } from '../features/theme.js';
import { init as menu } from '../features/menu.js';
import { init as music } from '../features/music.js';
import { init as cursorRing } from '../features/cursor-ring.js';
import { init as protect } from '../features/protect.js';
import { init as filter } from '../case/coffee-audit-filter.js';
import { init as views } from '../case/coffee-audit-views.js';

export const features = [theme, menu, music, cursorRing, protect, filter, views];

mount(features);
