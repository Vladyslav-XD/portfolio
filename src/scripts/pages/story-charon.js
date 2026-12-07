// The CHARON story: the features of every story and its ravens.

import { mount } from '../app.js';
import { storyFeatures } from '../story/story-features.js';
import { init as ravens } from '../story/ravens.js';

export const features = [...storyFeatures, ravens];

mount(features);
