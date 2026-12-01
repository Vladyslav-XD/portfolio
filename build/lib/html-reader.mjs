// A small HTML reader for the tests: turns a page into a tree of elements and text.
// It reads well-formed HTML as this site writes it and is forgiving with the legacy pages.

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const RAW_TEXT = new Set(['script', 'style']);
const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

export function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, body) => {
    if (body[0] !== '#') return body.toLowerCase() in NAMED ? NAMED[body.toLowerCase()] : whole;
    const code = body[1].toLowerCase() === 'x' ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
    return String.fromCodePoint(code);
  });
}

const ATTR = /\s*([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/y;

function readAttributes(source, from) {
  const attrs = {};
  let at = from;
  for (;;) {
    ATTR.lastIndex = at;
    const match = ATTR.exec(source);
    if (!match) break;
    attrs[match[1].toLowerCase()] = decodeEntities(match[2] ?? match[3] ?? match[4] ?? '');
    at = ATTR.lastIndex;
  }
  const end = source.indexOf('>', at);
  return { attrs, end: end === -1 ? source.length : end + 1 };
}

function addText(parent, text) {
  if (text) parent.children.push({ type: 'text', text: decodeEntities(text), parent });
}

function closeElement(stack, tag) {
  const index = stack.map((node) => node.tag).lastIndexOf(tag);
  if (index > 0) stack.length = index;
}

function openElement(source, at, stack) {
  const name = /^<([a-zA-Z][^\s/>]*)/.exec(source.slice(at, at + 80));
  const tag = name[1].toLowerCase();
  const { attrs, end } = readAttributes(source, at + name[0].length);
  const parent = stack[stack.length - 1];
  const node = { type: 'element', tag, attrs, children: [], parent };
  parent.children.push(node);
  if (VOID.has(tag)) return end;
  if (!RAW_TEXT.has(tag)) { stack.push(node); return end; }
  const close = source.toLowerCase().indexOf(`</${tag}`, end);
  const stop = close === -1 ? source.length : close;
  if (stop > end) node.children.push({ type: 'text', text: source.slice(end, stop), parent: node });
  return stop;
}

/** Parses HTML into { type: 'root', children }. Elements are { type, tag, attrs, children, parent }. */
export function parseHtml(source) {
  const root = { type: 'root', tag: '#root', attrs: {}, children: [], parent: null };
  const stack = [root];
  let at = 0;
  while (at < source.length) {
    const lt = source.indexOf('<', at);
    if (lt === -1) { addText(stack[stack.length - 1], source.slice(at)); break; }
    addText(stack[stack.length - 1], source.slice(at, lt));
    if (source.startsWith('<!--', lt)) {
      const end = source.indexOf('-->', lt + 4);
      at = end === -1 ? source.length : end + 3;
    } else if (/^<[!?]/.test(source.slice(lt, lt + 2))) {
      const end = source.indexOf('>', lt);
      at = end === -1 ? source.length : end + 1;
    } else if (source[lt + 1] === '/') {
      const end = source.indexOf('>', lt);
      closeElement(stack, source.slice(lt + 2, end === -1 ? source.length : end).trim().toLowerCase());
      at = end === -1 ? source.length : end + 1;
    } else if (/^<[a-zA-Z]/.test(source.slice(lt, lt + 2))) {
      at = openElement(source, lt, stack);
    } else {
      addText(stack[stack.length - 1], '<');
      at = lt + 1;
    }
  }
  return root;
}

/** Every element under a node, in document order. */
export function elements(node) {
  const out = [];
  const visit = (current) => {
    for (const child of current.children) {
      if (child.type !== 'element') continue;
      out.push(child);
      visit(child);
    }
  };
  visit(node);
  return out;
}

export function find(node, test) { return elements(node).find(test); }
export function findAll(node, test) { return elements(node).filter(test); }

export function hasClass(node, name) {
  return (node.attrs.class || '').split(/\s+/).includes(name);
}

function isHidden(node, { forReaders, skip }) {
  if ('hidden' in node.attrs) return true;
  if (skip && skip(node)) return true;
  return forReaders && node.attrs['aria-hidden'] === 'true';
}

/**
 * Text of a node with white space collapsed.
 * skipHidden: leave out [hidden] and whatever `skip(node)` says; forReaders: also leave out aria-hidden="true";
 * visibleOnly: also leave out text that is only for screen readers (.u-sr-only).
 */
export function textOf(node, options = {}) {
  const parts = [];
  const visit = (current) => {
    for (const child of current.children) {
      if (child.type === 'text') { parts.push(child.text); continue; }
      if (RAW_TEXT.has(child.tag)) continue;
      if (options.skipHidden && isHidden(child, options)) continue;
      if (options.visibleOnly && hasClass(child, 'u-sr-only')) continue;
      if (child.tag === 'br') parts.push(' ');
      visit(child);
    }
  };
  visit(node);
  return parts.join('').replace(/\s+/g, ' ').trim();
}

/** true when the node or one of its ancestors passes the test. */
export function closest(node, test) {
  for (let current = node; current && current.type === 'element'; current = current.parent) {
    if (test(current)) return current;
  }
  return null;
}
