// 404 page. The language and the theme are set by boot.js before the first paint.

import { mount } from '../app.js';
import { init as restoreBalance } from '../features/restore-balance.js';

export const features = [restoreBalance];

mount(features);
