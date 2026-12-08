// A case page with the shared features only: what moves on it is CSS (Mocktail Finder's launch screen, CHARON's candle).
// A page with behaviour of its own has its own entry, case-<id>.js.

import { mount } from '../app.js';
import { init as theme } from '../features/theme.js';
import { init as menu } from '../features/menu.js';
import { init as music } from '../features/music.js';
import { init as cursorRing } from '../features/cursor-ring.js';
import { init as protect } from '../features/protect.js';

export const features = [theme, menu, music, cursorRing, protect];

mount(features);
