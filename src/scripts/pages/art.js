// Paintings page.

import { init as theme } from '../features/theme.js';
import { init as menu } from '../features/menu.js';
import { init as music } from '../features/music.js';
import { init as viewer } from '../features/viewer.js';
import { init as cursorRing } from '../features/cursor-ring.js';
import { init as protect } from '../features/protect.js';
import { init as legacyHistory } from '../features/legacy-history.js';

theme();
menu();
music();
viewer();
cursorRing();
protect();
legacyHistory();
