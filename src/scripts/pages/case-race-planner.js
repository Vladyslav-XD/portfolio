// The Race Planner case page. Its own motion (the floating phone of the hero, the blue band) is CSS only.

import { mount } from '../app.js';
import { init as theme } from '../features/theme.js';
import { init as menu } from '../features/menu.js';
import { init as music } from '../features/music.js';
import { init as cursorRing } from '../features/cursor-ring.js';
import { init as protect } from '../features/protect.js';
import { init as onboarding } from '../case/race-planner-onboarding.js';
import { init as steps } from '../case/race-planner-steps.js';

export const features = [theme, menu, music, cursorRing, protect, onboarding, steps];

mount(features);
