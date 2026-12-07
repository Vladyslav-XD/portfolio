// The Tverdokhlib story: the features of every story and the emblem on its cover.

import { mount } from '../app.js';
import { storyFeatures } from '../story/story-features.js';
import { init as emblem } from '../story/emblem.js';

export const features = [...storyFeatures, emblem];

mount(features);
