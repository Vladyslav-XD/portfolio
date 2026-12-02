// A small JavaScript tokenizer for the code quality checks. It tells code from what is not code (strings, the text
// of template literals, regular expressions, comments), so that a rule about code never looks inside them. Code in
// a template literal's ${…} is code. When it meets something it cannot read, it reports that instead of guessing.
//
// A token is { type, value, line, endLine }; type is 'name' (identifiers and keywords), 'number', 'string',
// 'template', 'regex', 'comment' or 'punct'. A piece of a template literal that ends with "${" has `opens`; a piece
// that starts after the closing "}" has `closes`.

/** After these words a "/" starts a regular expression, not a division. */
const BEFORE_EXPRESSION = new Set(['return', 'typeof', 'instanceof', 'in', 'of', 'new', 'delete', 'void', 'throw', 'case', 'do', 'else', 'yield', 'await', 'extends']);
/** After these, a "/" is a division. */
const AFTER_VALUE = new Set([')', ']', '}', '++', '--']);
const PUNCTUATORS = [
  '>>>=', '...', '===', '!==', '**=', '<<=', '>>=', '>>>', '&&=', '||=', '??=',
  '=>', '==', '!=', '<=', '>=', '&&', '||', '??', '?.', '++', '--', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '**', '<<', '>>',
  ...'{}()[];,<>+-*/%&|^!~?:=.@',
];
/** Each closing bracket and the opening one it needs. */
const PAIRS = new Map([[')', '('], [']', '['], ['}', '{']]);
const NAME = /[\p{ID_Start}$_#][\p{ID_Continue}$\u200c\u200d]*/uy;
const NUMBER = /(?:0[xXoObB][\da-fA-F_]+|(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:[eE][+-]?\d+)?)n?/y;
const SPACE = /\s+/y;

function matchAt(state, pattern) {
  pattern.lastIndex = state.at;
  const found = pattern.exec(state.source);
  return found ? found[0] : null;
}

function push(state, type, value, extra = {}) {
  const lines = value.split('\n').length - 1;
  state.tokens.push({ type, value, line: state.line, endLine: state.line + lines, ...extra });
  state.at += value.length;
  state.line += lines;
  if (type !== 'comment') state.last = state.tokens[state.tokens.length - 1];
}

/** Reads up to `end` (a string), or to the end of the line when `end` is '\n'. Null when it never comes. */
function readUntil(state, from, end) {
  const stop = state.source.indexOf(end, from);
  if (stop === -1) return end === '\n' ? state.source.slice(state.at) : null;
  return state.source.slice(state.at, end === '\n' ? stop : stop + end.length);
}

function readComment(state) {
  const start = state.source.slice(state.at, state.at + 2);
  const shebang = state.at === 0 && start === '#!';
  if (start !== '//' && start !== '/*' && !shebang) return false;
  const text = readUntil(state, state.at + 2, start === '/*' ? '*/' : '\n');
  if (text === null) return fail(state, 'a comment that never ends');
  push(state, 'comment', text);
  return true;
}

function readString(state) {
  const quote = state.source[state.at];
  if (quote !== '"' && quote !== "'") return false;
  let at = state.at + 1;
  while (at < state.source.length && state.source[at] !== quote) {
    if (state.source[at] === '\n') return fail(state, 'a string that never ends');
    at += state.source[at] === '\\' ? 2 : 1;
  }
  if (at >= state.source.length) return fail(state, 'a string that never ends');
  push(state, 'string', state.source.slice(state.at, at + 1));
  return true;
}

/** Reads template text from a backtick or from the "}" that closes a ${…}, up to the closing backtick or "${". */
function readTemplate(state) {
  const first = state.source[state.at];
  const closes = first === '}' && state.braces[state.braces.length - 1] === 'template';
  if (first !== '`' && !closes) return false;
  let at = state.at + 1;
  while (at < state.source.length && state.source[at] !== '`' && !state.source.startsWith('${', at)) at += state.source[at] === '\\' ? 2 : 1;
  if (at >= state.source.length) return fail(state, 'a template literal that never ends');
  const opens = state.source[at] !== '`';
  if (closes) state.braces.pop();
  if (opens) state.braces.push('template');
  push(state, 'template', state.source.slice(state.at, at + (opens ? 2 : 1)), { opens, closes });
  return true;
}

function regexAllowed(last) {
  if (!last) return true;
  if (last.type === 'name') return BEFORE_EXPRESSION.has(last.value);
  if (last.type === 'template') return last.opens;
  return last.type === 'punct' && !AFTER_VALUE.has(last.value);
}

/** The length of a regular expression literal at `at` (flags included), or 0 when there is none. */
function regexLength(source, at) {
  let inClass = false;
  for (let i = at + 1; i < source.length; i++) {
    const char = source[i];
    if (char === '\n') return 0;
    if (char === '\\') i += 1;
    else if (char === '[') inClass = true;
    else if (char === ']') inClass = false;
    else if (char === '/' && !inClass) return i + 1 - at + (/^[a-z]*/.exec(source.slice(i + 1))[0].length);
  }
  return 0;
}

function readRegex(state) {
  if (state.source[state.at] !== '/' || !regexAllowed(state.last)) return false;
  const length = regexLength(state.source, state.at);
  if (!length) return false;
  push(state, 'regex', state.source.slice(state.at, state.at + length));
  return true;
}

function readWord(state) {
  const number = matchAt(state, NUMBER);
  if (number) { push(state, 'number', number); return true; }
  const name = matchAt(state, NAME);
  if (name) { push(state, 'name', name); return true; }
  return false;
}

function readPunct(state) {
  const rest = state.source.slice(state.at, state.at + 4);
  let value = PUNCTUATORS.find((candidate) => rest.startsWith(candidate));
  if (!value) return fail(state, `a character it does not know: ${JSON.stringify(rest[0])}`);
  if (value === '?.' && /\d/.test(rest[2] || '')) value = '?';
  if (['(', '[', '{'].includes(value)) state.braces.push(value);
  if (PAIRS.has(value) && state.braces.pop() !== PAIRS.get(value)) return fail(state, `a "${value}" without its "${PAIRS.get(value)}"`);
  push(state, 'punct', value);
  return true;
}

function fail(state, what) {
  state.error = `line ${state.line}: ${what}`;
  return true;
}

const READERS = [readComment, readString, readTemplate, readRegex, readWord, readPunct];

/** Splits JavaScript source into tokens. Returns { tokens, error }; error is null when all of it was read. */
export function tokenize(source) {
  const state = { source, at: 0, line: 1, tokens: [], braces: [], last: null, error: null };
  while (state.at < source.length && !state.error) {
    const space = matchAt(state, SPACE);
    if (space) {
      state.line += space.split('\n').length - 1;
      state.at += space.length;
      continue;
    }
    READERS.find((reader) => reader(state));
  }
  if (!state.error && state.braces.length) state.error = 'a bracket or a template literal that is never closed';
  return { tokens: state.tokens, error: state.error };
}
