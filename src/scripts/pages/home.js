// Home page.

import { mount } from '../app.js';
import { init as theme } from '../features/theme.js';
import { init as menu } from '../features/menu.js';
import { init as music } from '../features/music.js';
import { init as cursorRing } from '../features/cursor-ring.js';
import { init as heroArrange } from '../features/hero-arrange.js';
import { init as heroHint } from '../features/hero-hint.js';
import { init as heroPortrait } from '../features/hero-portrait.js';
import { init as heroSheet } from '../features/hero-sheet.js';
import { init as heroTilt } from '../features/hero-tilt.js';
import { init as workList } from '../features/work-list.js';
import { init as about } from '../features/about.js';
import { init as album } from '../features/album.js';
import { init as habits } from '../features/habits.js';
import { init as pronounce } from '../features/pronounce.js';
import { init as cat } from '../features/cat.js';
import { init as distance } from '../features/distance.js';
import { init as faq } from '../features/faq.js';
import { init as recommendations } from '../features/recommendations.js';
import { init as talk } from '../features/talk.js';

export const features = [theme, menu, music, cursorRing, heroArrange, heroHint, heroPortrait, heroSheet, heroTilt, workList, about, album, habits, pronounce, cat, distance, faq, recommendations, talk];

mount(features);
