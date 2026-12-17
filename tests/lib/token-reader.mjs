// A second reader of src/styles/tokens.css, for tests/static/design-copy.test.mjs. It shares no code with
// build/design-copy.mjs and reads another way: it walks the text and cuts it at brackets, semicolons and commas, with
// no regular expression, and does its own arithmetic. A mistake in one reader shows as a difference between the two.

const ROUND = 10000;
const round = (value) => Math.round(value * ROUND) / ROUND;
const HEX_DIGITS = '0123456789abcdef';
const twoDigits = (value) => HEX_DIGITS[Math.floor(value / 16)] + HEX_DIGITS[value % 16];
const inside = (value) => value.slice(value.indexOf('(') + 1, value.lastIndexOf(')'));
const isDigits = (value) => value.length > 0 && [...value].every((character) => character >= '0' && character <= '9');

function withoutComments(css) {
  let plain = '';
  for (let at = 0; at < css.length;) {
    const end = css.startsWith('/*', at) ? css.indexOf('*/', at) : -1;
    if (end >= 0) {
      at = end + 2;
    } else {
      plain += css[at];
      at += 1;
    }
  }
  return plain;
}

/** The rules of a style sheet: Map of selector → [[property, value], …], as written. */
export function rules(css) {
  const found = new Map();
  for (const rule of withoutComments(css).split('}')) {
    const open = rule.indexOf('{');
    if (open < 0) continue;
    const lines = rule.slice(open + 1).split(';').map((line) => line.trim()).filter((line) => line !== '');
    found.set(rule.slice(0, open).trim(), lines.map((line) => [line.slice(0, line.indexOf(':')).trim(), line.slice(line.indexOf(':') + 1).trim()]));
  }
  return found;
}

function colourOf(value) {
  if (value.startsWith('var(')) return { ref: inside(value) };
  if (value.startsWith('#') && value.length === 7) return { hex: value.toUpperCase(), alpha: 1 };
  if (!value.startsWith('rgba(')) return null;
  const [red, green, blue, alpha] = inside(value).split(',').map((part) => parseFloat(part));
  return { hex: `#${(twoDigits(red) + twoDigits(green) + twoDigits(blue)).toUpperCase()}`, alpha };
}

function clampOf(value) {
  const [min, vw, max] = inside(value).split(',').map((part) => parseFloat(part));
  const at = (width) => {
    const wanted = (width / 100) * vw;
    if (wanted < min) return min;
    return wanted > max ? max : round(wanted);
  };
  return { min, vw, max, at1440: at(1440), at390: at(390) };
}

function fontOf(value) {
  const stack = value.split(',').map((family) => family.trim().split("'").join(''));
  return { stack, first: stack[0] };
}

/** What a value is, read from its first and last characters: [kind, what the copy adds to the CSS text]. */
function kindOf(value) {
  if (value.startsWith('clamp(')) return ['clamp', clampOf(value)];
  if (value.startsWith('cubic-bezier(')) return ['easing', {}];
  if (value.endsWith('px')) return ['length', { px: parseFloat(value) }];
  if (value.endsWith('em')) return ['em', { em: parseFloat(value), percent: round(parseFloat(value) * 100) }];
  if (value.endsWith('%')) return ['percentage', {}];
  if (value.includes(',')) return ['font', fontOf(value)];
  if (isDigits(value)) return ['layer', {}];
  return value.endsWith('s') ? ['time', {}] : ['unknown', {}];
}

/** Every token of tokens.css in the shape of design/tokens.json, as this reader understands the file. */
export function tokensOf(css) {
  const sheet = rules(css);
  const dark = new Map(sheet.get(':root[data-theme="dark"]'));
  return sheet.get(':root').map(([name, value]) => {
    const light = colourOf(value);
    if (!light) {
      const [kind, more] = kindOf(value);
      return { name, css: value, kind, ...more };
    }
    const other = dark.has(name) ? dark.get(name) : value;
    return { name, css: value, kind: 'colour', light: { css: value, ...light }, dark: { css: other, ...colourOf(other) } };
  });
}
