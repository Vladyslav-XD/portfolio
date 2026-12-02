// Finds the functions in a file's tokens (from js-tokens.mjs, comments left out) and measures each one: its lines,
// its parameters, its branch points and how deeply its control statements nest. A function's branches and nesting
// are its own: the code of a function inside it is measured as that function.

const OPENERS = new Set(['(', '[', '{']);
const CLOSERS = new Set([')', ']', '}']);
/** Statements that nest: one level each. `else if` continues its `if` and adds no level. */
const STATEMENTS = new Set(['if', 'for', 'while', 'do', 'switch', 'try']);
/** Parts of a statement with a body of their own, at the level of their statement. */
const CLAUSES = new Set(['else', 'catch', 'finally']);
/** Words followed by "(…)" before their body. */
const HEADERS = new Set(['if', 'for', 'while', 'switch', 'with', 'catch']);
/** Branch points: each adds a way through the function. */
const BRANCH_WORDS = new Set(['if', 'for', 'while', 'case', 'catch']);
const BRANCH_PUNCT = new Set(['?', '&&', '||', '??', '&&=', '||=', '??=']);
/** Words that can stand before "(…) {" without being a method name. */
const NOT_A_METHOD = new Set([...HEADERS, 'function', 'return', 'typeof', 'await', 'new', 'yield', 'void', 'delete', 'throw', 'super', 'import']);
/** What can stand right before a method name in a class body or an object literal. */
const BEFORE_METHOD = new Set(['{', ',', ';', '}', '*', 'async', 'get', 'set', 'static']);
/** Words that start a new statement: an arrow's expression body ends before one on a new line. */
const STATEMENT_START = new Set(['const', 'let', 'var', 'function', 'class', 'export', 'import', 'return', 'throw', ...STATEMENTS]);

const isPunct = (token, value) => token?.type === 'punct' && token.value === value;
const isWord = (token, value) => token?.type === 'name' && token.value === value;
const isOpener = (token) => (token.type === 'punct' ? OPENERS.has(token.value) : token.type === 'template' && token.opens);
const isCloser = (token) => (token.type === 'punct' ? CLOSERS.has(token.value) : token.type === 'template' && token.closes);
/** A name used as a property (after "." or "?.") or as an object key (before ":") is not a keyword. */
const isKeyword = (code, k) => code[k].type === 'name' && !isPunct(code[k - 1], '.') && !isPunct(code[k - 1], '?.') && !isPunct(code[k + 1], ':');

/** A statement or a clause with a body: the code in its body is one level deeper. */
const nests = (code, k) => (STATEMENTS.has(code[k].value) || CLAUSES.has(code[k].value)) && isKeyword(code, k);
const isElseIf =(code, k) => isWord(code[k], 'else') && isWord(code[k + 1], 'if');

/** For every bracket, the index of its partner. The pieces of a template literal around a ${…} pair up the same way. */
function partners(code) {
  const match = new Array(code.length).fill(-1);
  const open = [];
  code.forEach((token, i) => {
    if (isCloser(token) && open.length) {
      const j = open.pop();
      match[i] = j;
      match[j] = i;
    }
    if (isOpener(token)) open.push(i);
  });
  return match;
}

/** From an opening bracket, the index of the bracket that closes it (past every ${…} of a template literal). */
function skip(scan, k) {
  let at = k;
  while (isOpener(scan.code[at]) && scan.match[at] > at) at = scan.match[at];
  return at;
}

function countParams(scan, open) {
  let count = 0;
  let empty = true;
  for (let k = open + 1; k < scan.match[open]; k = skip(scan, k) + 1) {
    const comma = isPunct(scan.code[k], ',');
    if (comma && !empty) count += 1;
    empty = comma;
  }
  return count + (empty ? 0 : 1);
}

/** `x = function …`, `x = (…) => …` and `x: …` take the name x. */
function nameFromContext(code, start) {
  const sign = code[start - 1];
  const name = code[start - 2];
  return (isPunct(sign, '=') || isPunct(sign, ':')) && name?.type === 'name' ? name.value : null;
}

function expressionEnd(scan, from) {
  const { code } = scan;
  for (let k = from; k < code.length; k = skip(scan, k) + 1) {
    const token = code[k];
    if (isCloser(token) || isPunct(token, ',') || isPunct(token, ';')) return k - 1;
    if (k > from && token.line > code[k - 1].endLine && token.type === 'name' && STATEMENT_START.has(token.value)) return k - 1;
  }
  return code.length - 1;
}

function describe(scan, fn) {
  const first = scan.code[fn.start];
  const last = scan.code[fn.end];
  const params = fn.paren === null ? 1 : countParams(scan, fn.paren);
  return { ...fn, line: first.line, endLine: last.endLine, lines: last.endLine - first.line + 1, params };
}

function functionKeyword(scan, i) {
  const { code, match } = scan;
  if (!isWord(code[i], 'function') || !isKeyword(code, i)) return null;
  let k = isPunct(code[i + 1], '*') ? i + 2 : i + 1;
  const name = code[k].type === 'name' ? code[k].value : null;
  if (name) k += 1;
  if (!isPunct(code[k], '(') || !isPunct(code[match[k] + 1], '{')) return null;
  const start = isWord(code[i - 1], 'async') ? i - 1 : i;
  const body = match[k] + 1;
  return describe(scan, { name: name || nameFromContext(code, start), start, paren: k, body, end: match[body], block: true });
}

function arrow(scan, i) {
  const { code, match } = scan;
  if (!isPunct(code[i], '=>')) return null;
  const paren = isPunct(code[i - 1], ')') ? match[i - 1] : null;
  const start = isWord(code[(paren ?? i - 1) - 1], 'async') ? (paren ?? i - 1) - 1 : paren ?? i - 1;
  const block = isPunct(code[i + 1], '{');
  const end = block ? match[i + 1] : expressionEnd(scan, i + 1);
  return describe(scan, { name: nameFromContext(code, start), start, paren, body: i + 1, end, block });
}

function method(scan, i) {
  const { code, match } = scan;
  const token = code[i];
  const before = code[i - 1];
  if (!['name', 'string', 'number'].includes(token.type) || NOT_A_METHOD.has(token.value)) return null;
  if (!before || !['punct', 'name'].includes(before.type) || !BEFORE_METHOD.has(before.value)) return null;
  if (!isPunct(code[i + 1], '(') || !isPunct(code[match[i + 1] + 1], '{')) return null;
  const body = match[i + 1] + 1;
  return describe(scan, { name: token.value, start: i, paren: i + 1, body, end: match[body], block: true });
}

/** The indexes of the tokens from `from` to `to` that belong to no function starting in between. */
function ownIndexes(scan, from, to) {
  const indexes = [];
  for (let k = from; k <= to; k++) {
    const inner = scan.startsAt.get(k);
    if (inner) k = inner.end;
    else indexes.push(k);
  }
  return indexes;
}

function countBranches(code, indexes) {
  return indexes.filter((k) => {
    const token = code[k];
    if (token.type === 'punct') return BRANCH_PUNCT.has(token.value);
    return BRANCH_WORDS.has(token.value) && isKeyword(code, k);
  }).length;
}

function bodyStart(scan, k) {
  const { code, match } = scan;
  const paren = isWord(code[k + 1], 'await') ? k + 2 : k + 1;
  return HEADERS.has(code[k].value) && isPunct(code[paren], '(') ? match[paren] + 1 : k + 1;
}

/** The deepest control statement among `indexes`: { depth, line }. A body without braces nests like one with them. */
function deepest(scan, indexes) {
  const { code } = scan;
  const levels = [0];
  const bodyAt = new Map();
  let worst = { depth: 0, line: 0 };
  for (const k of indexes) {
    const token = code[k];
    const pending = bodyAt.get(k);
    if (isPunct(token, '{')) levels.push(pending ?? levels.at(-1));
    else if (isPunct(token, '}') && levels.length > 1) levels.pop();
    if (!nests(code, k)) continue;
    const level = (pending ?? levels.at(-1)) + 1;
    if (STATEMENTS.has(token.value) && level > worst.depth) worst = { depth: level, line: token.line };
    if (!isElseIf(code, k)) bodyAt.set(bodyStart(scan, k), level);
  }
  return worst;
}

/** Every function of the file with its measures, and the nesting of the code outside all functions. */
export function measureFunctions(code) {
  const scan = { code, match: partners(code), startsAt: new Map() };
  const functions = [];
  code.forEach((token, i) => {
    const found = functionKeyword(scan, i) || arrow(scan, i) || method(scan, i);
    if (found && found.end > found.start) functions.push(found);
  });
  for (const fn of functions) scan.startsAt.set(fn.start, fn);
  for (const fn of functions) {
    const own = fn.block ? ownIndexes(scan, fn.body + 1, fn.end - 1) : ownIndexes(scan, fn.body, fn.end);
    fn.branches = countBranches(code, own);
    fn.nesting = deepest(scan, own);
  }
  return { functions, topNesting: deepest(scan, ownIndexes(scan, 0, code.length - 1)) };
}
