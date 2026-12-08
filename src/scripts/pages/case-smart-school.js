// The IT Smart School case page. Its blue band is CSS only; the user flow is its one part with a script.

import { mount } from '../app.js';
import { init as theme } from '../features/theme.js';
import { init as menu } from '../features/menu.js';
import { init as music } from '../features/music.js';
import { init as cursorRing } from '../features/cursor-ring.js';
import { init as protect } from '../features/protect.js';
import { init as flow } from '../case/smart-school-flow.js';

export const features = [theme, menu, music, cursorRing, protect, flow];

mount(features);
