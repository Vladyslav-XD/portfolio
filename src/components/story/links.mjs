// Where the links to a story lead: "Read the story" in a work row and "Next story" on a story's last slide.
// A story that is not built yet is replaced by its case page.

import { stories } from '../../data/stories.mjs';
import { work } from '../../data/work.mjs';

/** The id of a story's page among the pages of the site (src/pages/index.mjs). */
export const storyPageId = (id) => `story-${id}`;

export const hasStory = (id) => stories.some((story) => story.id === id);

/** The address of a project's story, or of its case page while the story is not built. */
export const storyHref = (ctx, id) => ctx.href(hasStory(id) ? storyPageId(id) : id);

/** The work rows that have a story (a case page), in the order of the list. */
const storyRows = () => work.rows.filter((row) => row.page);

/** The work row of a story: its project name, lead line and description. */
export const rowOf = (id) => storyRows().find((row) => row.page === id);

/** The story after this one in the work list (after the last: the first), with its number in the list of stories. */
export function nextOf(id) {
  const rows = storyRows();
  const at = (rows.findIndex((row) => row.page === id) + 1) % rows.length;
  return { row: rows[at], number: String(at + 1).padStart(2, '0') };
}
