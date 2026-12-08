// The code quality rules for the style sheets. A small reader splits a file into rules (selector, the at-rules around
// it, declarations with their lines); comments and strings are skipped. Nested style rules are not read: a file with
// one fails the check "every style sheet can be read" instead of being half understood.

/** At-rules that hold rules; every other block holds declarations. */
const GROUPS = /^@(?:media|supports|container|layer|keyframes|-webkit-keyframes|document)\b/i;

/** `!important` is allowed only here: file, selector and property, with the reason. */
/** The sheets that hold colour values: the site's tokens.css and each project's src/styles/tokens/<id>.css. */
const isTokenSheet = (file) => file.endsWith('/tokens.css') || /\/styles\/tokens\/[\w-]+\.css$/.test(file);

export const IMPORTANT = [
  { file: 'src/styles/base.css', selector: '[hidden]', property: 'display', reason: 'the hidden attribute must hide whatever display a component sets' },
  { file: 'src/styles/base.css', selector: 'html:not(.js) .u-js-only', property: 'display', reason: 'controls that need JavaScript stay hidden without it, whatever display a component sets' },
  { file: 'src/styles/base.css', selector: ':root:not([data-theme="dark"]) [data-theme-only="dark"], :root[data-theme="dark"] [data-theme-only="light"]', property: 'display', reason: 'the part of the other theme stays hidden, whatever display a component sets' },
  { file: 'src/styles/base.css', selector: '.page *, .page *::before, .page *::after', property: 'transition-duration', reason: 'reduced motion wins over every component' },
  { file: 'src/styles/base.css', selector: '.page *, .page *::before, .page *::after', property: 'animation-duration', reason: 'reduced motion wins over every component' },
  { file: 'src/styles/components/music-toggle.css', selector: '.music-toggle, .music-toggle *', property: 'transition-duration', reason: 'reduced motion; the music button sits outside .page' },
  { file: 'src/styles/pages/not-found.css', selector: '.balance__block', property: 'animation', reason: 'reduced motion: the blocks of the 404 game do not fall' },
  { file: 'src/styles/pages/not-found.css', selector: '.balance__block', property: 'transition', reason: 'reduced motion: the blocks of the 404 game do not slide' },
];

/** The named colours of CSS (transparent and currentcolor are not colours of the palette and are allowed). */
const NAMED_COLOURS = new Set(`aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown
  burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray
  darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue
  darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite
  forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory
  khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen
  lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime
  limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue
  mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive
  olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum
  powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue
  slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke
  yellow yellowgreen`.split(/\s+/));
/** Properties whose values are names (fonts, animations, grid areas…), where a colour word is not a colour. */
const NAME_PROPERTIES = /^(?:font|animation|transition|grid|counter|will-change|content|src|list-style|view-transition|container)/;
const COLOUR_FUNCTION = /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/i;
const HEX = /#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})\b/i;

/** Comments become spaces (line breaks kept), so positions and line numbers stay as they were. */
const blankComments = (text) => text.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' '));
const squeeze = (text) => text.replace(/\s+/g, ' ').trim();
const withoutStrings = (text) => text.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""');

/** The index of the quote that closes the string opening at `at`. */
function stringEnd(text, at) {
  let i = at + 1;
  while (i < text.length && text[i] !== text[at]) i += text[i] === '\\' ? 2 : 1;
  return i;
}

/** Splits `text` at `separator` where it is outside strings and brackets: [{ text, at }]. */
function splitOutside(text, separator, offset = 0) {
  const parts = [];
  let depth = 0;
  let from = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '"' || text[i] === "'") i = stringEnd(text, i);
    else if ('([{'.includes(text[i])) depth += 1;
    else if (')]}'.includes(text[i])) depth -= 1;
    else if (text[i] === separator && depth === 0) {
      parts.push({ text: text.slice(from, i), at: offset + from });
      from = i + 1;
    }
  }
  return [...parts, { text: text.slice(from), at: offset + from }];
}

function declarations(text, from, to, lineAt) {
  return splitOutside(text.slice(from, to), ';', from)
    .filter((part) => part.text.trim())
    .map((part) => {
      const colon = part.text.indexOf(':');
      const value = squeeze(part.text.slice(colon + 1));
      const important = /!\s*important$/i.test(value);
      const start = part.at + part.text.search(/\S/);
      return { property: squeeze(part.text.slice(0, colon)).toLowerCase(), value: important ? squeeze(value.replace(/!\s*important$/i, '')) : value, important, line: lineAt(start) };
    });
}

/** Reads a style sheet: { file, rules: [{ context, selector, line, declarations }], error }. */
export function readStyles(file, source) {
  const text = blankComments(source);
  const lineAt = (at) => text.slice(0, at).split('\n').length;
  const state = { rules: [], contexts: [], open: null, from: 0, error: null };
  for (let i = 0; i < text.length && !state.error; i++) {
    if (text[i] === '"' || text[i] === "'") i = stringEnd(text, i);
    else if (text[i] === '{') openBlock(state, text, i, lineAt);
    else if (text[i] === '}') closeBlock(state, text, i, lineAt);
    else if (text[i] === ';' && !state.open) state.from = i + 1;
  }
  if (!state.error && (state.open || state.contexts.length)) state.error = 'a block that is never closed';
  return { file, rules: state.rules, error: state.error };
}

function openBlock(state, text, i, lineAt) {
  const prelude = squeeze(text.slice(state.from, i));
  const line = lineAt(state.from + text.slice(state.from, i).search(/\S/));
  if (state.open) state.error = `line ${line}: a rule inside a rule, which this reader does not read`;
  else if (GROUPS.test(prelude)) state.contexts.push(prelude);
  else state.open = { context: [...state.contexts], selector: prelude, line, from: i + 1 };
  state.from = i + 1;
}

function closeBlock(state, text, i, lineAt) {
  if (state.open) state.rules.push({ ...state.open, declarations: declarations(text, state.open.from, i, lineAt) });
  else if (state.contexts.length) state.contexts.pop();
  else state.error = `line ${lineAt(i)}: a "}" that closes nothing`;
  state.open = null;
  state.from = i + 1;
}

/** The raw colour in a declaration's value, or null. */
function rawColour(declaration) {
  const value = withoutStrings(declaration.value).replace(/url\([^)]*\)/gi, 'url()');
  const found = value.match(HEX) || value.match(COLOUR_FUNCTION);
  if (found) return found[0].replace(/\($/, '(…)');
  if (NAME_PROPERTIES.test(declaration.property)) return null;
  const words = value.match(/(?<![\w-])[a-z]+(?![\w(-])/gi) || [];
  return words.find((word) => NAMED_COLOURS.has(word.toLowerCase())) || null;
}

const isKeyframe = (rule) => rule.context.some((prelude) => /^@(?:-webkit-)?keyframes\b/i.test(prelude));
const ruleText = (rule) => [...rule.context, rule.selector, ...rule.declarations.map((d) => `${d.property}: ${d.value}${d.important ? ' !important' : ''}`)].join(' | ');

export const RULES = [
  {
    id: 'readable',
    title: 'every style sheet can be read',
    check: (sheet) => (sheet.error ? [`${sheet.file}: could not be read (${sheet.error})`] : []),
  },
  {
    id: 'colours',
    title: 'colours only through tokens (no raw colour values outside tokens.css and the projects\' tokens/<id>.css)',
    check: (sheet) => (isTokenSheet(sheet.file) ? [] : sheet.rules.flatMap((rule) => rule.declarations
      .map((declaration) => ({ declaration, colour: rawColour(declaration) }))
      .filter(({ colour }) => colour)
      .map(({ declaration, colour }) => `${sheet.file}:${declaration.line} \`${declaration.property}\` has the colour ${colour}; use a token from tokens.css or the project's tokens/<id>.css`))),
  },
  {
    id: 'important',
    title: '!important only where it is listed',
    check: (sheet) => sheet.rules.flatMap((rule) => rule.declarations
      .filter((d) => d.important && !IMPORTANT.some((a) => a.file === sheet.file && a.selector === rule.selector && a.property === d.property))
      .map((d) => `${sheet.file}:${d.line} \`${d.property}\` in "${rule.selector}" uses !important; it is not on the list in tests/lib/css-rules.mjs`)),
  },
  {
    id: 'ids',
    title: 'no id selectors',
    check: (sheet) => sheet.rules
      .filter((rule) => !rule.selector.startsWith('@') && !isKeyframe(rule) && withoutStrings(rule.selector).replace(/\[[^\]]*\]/g, '').includes('#'))
      .map((rule) => `${sheet.file}:${rule.line} "${rule.selector}" selects by id; use a class`),
  },
];

/** Rules that appear twice word for word: the same at-rules around them, selector and declarations. */
export function repeatedRules(sheets) {
  const seen = new Map();
  const found = [];
  for (const sheet of sheets) {
    for (const rule of sheet.rules) {
      const key = ruleText(rule);
      const first = seen.get(key);
      if (first) found.push(`${first.file}:${first.line} and ${sheet.file}:${rule.line} are the same rule ("${rule.selector}")`);
      else seen.set(key, { file: sheet.file, line: rule.line });
    }
  }
  return found;
}
