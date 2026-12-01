// 404 page. The language and the theme are set by boot.js before the first paint.

import { init as restoreBalance } from '../features/restore-balance.js';
import { init as legacyHistory } from '../features/legacy-history.js';

restoreBalance();
legacyHistory();
