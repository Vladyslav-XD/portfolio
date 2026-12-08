// The Bookworm Community case page. Its own behaviour: the hero's homepage leans towards the mouse, the persona cards
// fill their bars when they come into view, the journey map outlines the stage under the mouse. The flows that fade
// and the bands that wipe in are CSS only.

import { mount } from '../app.js';
import { init as theme } from '../features/theme.js';
import { init as menu } from '../features/menu.js';
import { init as music } from '../features/music.js';
import { init as cursorRing } from '../features/cursor-ring.js';
import { init as protect } from '../features/protect.js';
import { init as tilt } from '../case/bookworm-tilt.js';
import { init as personas } from '../case/bookworm-personas.js';
import { init as journeyMap } from '../case/bookworm-map.js';

export const features = [theme, menu, music, cursorRing, protect, tilt, personas, journeyMap];

mount(features);
