// The code quality rules for JavaScript. Each rule reads one file at a time (except the one about repeated lines,
// which compares all of them) and returns its findings as messages "file:line what is wrong". The rules look only at
// code: strings, the text of template literals, regular expressions and comments are told apart by js-tokens.mjs.

import { tokenize } from './js-tokens.mjs';
import { measureFunctions } from './js-functions.mjs';

export const LIMITS = { fileLines: 300, functionLines: 50, parameters: 4, nesting: 4, branches: 12, repeatedLines: 8 };

/** Reads a file for the rules. `file` is its path from the repository root, `source` its text. */
export function readScript(file, source) {
  const { tokens, error } = tokenize(source);
  const code = tokens.filter((token) => token.type !== 'comment');
  const lines = source.split('\n');
  if (lines.at(-1) === '') lines.pop();
  return { file, lines, tokens, code, error, ...(error ? { functions: [], topNesting: { depth: 0 } } : measureFunctions(code)) };
}

const isPunct = (token, value) => token?.type === 'punct' && token.value === value;
const isWord = (token, value) => token?.type === 'name' && token.value === value;
const afterDot = (code, k) => isPunct(code[k - 1], '.') || isPunct(code[k - 1], '?.');
const fnName = (fn) => (fn.name ? `\`${fn.name}\`` : 'a function without a name');

/** Indexes of the code tokens that are the word `word` used as a word of the language, not as a property. */
function wordsAt(script, word) {
  return script.code.flatMap((token, k) => (token.type === 'name' && token.value === word && !afterDot(script.code, k) ? [k] : []));
}

/** The names that `import` statements bind, with their line, and the indexes of the tokens of those statements. */
function imports(code) {
  const bound = [];
  const inside = new Set();
  code.forEach((token, k) => {
    if (token.type !== 'name' || token.value !== 'import' || afterDot(code, k) || ['(', '.'].includes(code[k + 1]?.value)) return;
    let at = k + 1;
    for (; at < code.length && code[at].type !== 'string'; at++) {
      const name = code[at];
      inside.add(at);
      if (name.type === 'name' && !['as', 'from'].includes(name.value) && !isWord(code[at + 1], 'as')) bound.push(name);
    }
    inside.add(k).add(at);
  });
  return { bound, inside };
}

/** A rule about one measure of every function: `measure` reads it, `words` says it. */
function functionRule({ id, title, limit, measure, words }) {
  return {
    id,
    title,
    check: (script) => script.functions
      .filter((fn) => measure(fn) > limit)
      .map((fn) => `${script.file}:${fn.line} ${fnName(fn)} ${words(measure(fn))}, at most ${limit}`),
  };
}

export const RULES = [
  {
    id: 'readable',
    title: 'every file can be read',
    check: (script) => (script.error ? [`${script.file}: could not be read (${script.error})`] : []),
  },
  {
    id: 'file-lines',
    title: `files of at most ${LIMITS.fileLines} lines`,
    check: (script) => (script.lines.length > LIMITS.fileLines ? [`${script.file} has ${script.lines.length} lines, at most ${LIMITS.fileLines}`] : []),
  },
  functionRule({
    id: 'function-lines',
    title: `functions of at most ${LIMITS.functionLines} lines`,
    limit: LIMITS.functionLines,
    measure: (fn) => fn.lines,
    words: (n) => `is ${n} lines long`,
  }),
  functionRule({
    id: 'parameters',
    title: `at most ${LIMITS.parameters} parameters`,
    limit: LIMITS.parameters,
    measure: (fn) => fn.params,
    words: (n) => `takes ${n} parameters`,
  }),
  functionRule({
    id: 'branches',
    title: `at most ${LIMITS.branches} branch points in a function`,
    limit: LIMITS.branches,
    measure: (fn) => fn.branches,
    words: (n) => `has ${n} branch points (if, for, while, case, catch, ?, &&, ||, ??)`,
  }),
  {
    id: 'nesting',
    title: `control statements nested at most ${LIMITS.nesting} deep`,
    check: (script) => [...script.functions.map((fn) => fn.nesting), script.topNesting]
      .filter((nesting) => nesting.depth > LIMITS.nesting)
      .map((nesting) => `${script.file}:${nesting.line} a control statement nested ${nesting.depth} deep, at most ${LIMITS.nesting}`),
  },
  {
    id: 'var',
    title: 'no var',
    check: (script) => wordsAt(script, 'var').map((k) => `${script.file}:${script.code[k].line} uses \`var\`; use const or let`),
  },
  {
    id: 'loose-equality',
    title: 'no == or !=',
    check: (script) => script.code
      .filter((token) => token.type === 'punct' && (token.value === '==' || token.value === '!='))
      .map((token) => `${script.file}:${token.line} uses \`${token.value}\`; use \`${token.value}=\``),
  },
  {
    id: 'console-log',
    title: 'no console.log in site scripts',
    check: (script) => (script.file.startsWith('src/scripts/') ? wordsAt(script, 'console') : [])
      .filter((k) => isPunct(script.code[k + 1], '.') && script.code[k + 2]?.value === 'log')
      .map((k) => `${script.file}:${script.code[k].line} calls console.log`),
  },
  {
    id: 'eval',
    title: 'no eval or new Function',
    check: (script) => [...wordsAt(script, 'eval'), ...wordsAt(script, 'Function').filter((k) => isPunct(script.code[k + 1], '(') || script.code[k - 1]?.value === 'new')]
      .map((k) => `${script.file}:${script.code[k].line} runs code from a string (\`${script.code[k].value}\`)`),
  },
  {
    id: 'notes',
    title: 'no leftover to-do notes',
    check: (script) => script.tokens
      .filter((token) => token.type === 'comment' && /\b(?:TODO|FIXME)\b/.test(token.value))
      .map((token) => `${script.file}:${token.line} has a ${/\bTODO\b/.test(token.value) ? 'TODO' : 'FIXME'} note`),
  },
  {
    id: 'unused-imports',
    title: 'no unused imports',
    check: (script) => {
      const { bound, inside } = imports(script.code);
      const used = new Set(script.code.filter((token, k) => token.type === 'name' && !inside.has(k) && !afterDot(script.code, k)).map((token) => token.value));
      return bound.filter((name) => !used.has(name.value)).map((name) => `${script.file}:${name.line} imports \`${name.value}\` and never uses it`);
    },
  },
];

/** The non-blank lines of a file, trimmed, with their line numbers. */
const textLines = (script) => script.lines.map((text, i) => ({ text: text.trim(), line: i + 1 })).filter((entry) => entry.text);

/** Blocks of `size` or more identical lines (blank lines and indentation ignored) found in two places. */
export function repeatedLines(scripts, size = LIMITS.repeatedLines) {
  const seen = new Map();
  const pairs = [];
  for (const script of scripts) {
    const lines = textLines(script);
    for (let i = 0; i + size <= lines.length; i++) {
      const block = lines.slice(i, i + size);
      // A run of closing brackets says nothing: at least half of the lines must have more to them.
      if (block.filter((entry) => entry.text.length > 3).length < size / 2) continue;
      const key = block.map((entry) => entry.text).join('\n');
      const here = { file: script.file, from: block[0].line, to: block.at(-1).line };
      const first = seen.get(key);
      if (!first) seen.set(key, here);
      else if (first.file !== here.file || first.to < here.from) pairs.push([first, here]);
    }
  }
  return mergePairs(pairs).map(([a, b]) => `${a.file}:${a.from}-${a.to} and ${b.file}:${b.from}-${b.to} are the same lines`);
}

/** Windows that follow each other in both places become one block. */
function mergePairs(pairs) {
  const merged = [];
  for (const [a, b] of pairs) {
    const last = merged.at(-1);
    const continues = last && last[0].file === a.file && last[1].file === b.file && a.from <= last[0].to && b.from <= last[1].to;
    if (continues) merged[merged.length - 1] = [{ ...last[0], to: a.to }, { ...last[1], to: b.to }];
    else merged.push([a, b]);
  }
  return merged;
}
