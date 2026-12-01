// The one escaping helper. Templates are functions that return html`…`.
// Every interpolated value is escaped, unless it is itself the result of html`…`.

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Markup that is already safe to print. Only html`…` and attrs() create it. */
export class SafeHtml {
  constructor(value) { this.value = value; }
  toString() { return this.value; }
}

export function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => ESCAPES[char]);
}

function print(value) {
  if (value === null || value === undefined || value === false) return '';
  if (value instanceof SafeHtml) return value.value;
  if (Array.isArray(value)) return value.map(print).join('');
  return esc(value);
}

/** Tagged template: html`<p>${text}</p>`. */
export function html(strings, ...values) {
  let out = strings[0];
  values.forEach((value, i) => { out += print(value) + strings[i + 1]; });
  return new SafeHtml(out);
}

/**
 * Attributes from an object: attrs({ hidden: true, id: 'x', title: null }) → ' hidden id="x"'.
 * true prints the bare name, false / null / undefined print nothing.
 */
export function attrs(map) {
  const parts = [];
  for (const [name, value] of Object.entries(map)) {
    if (value === false || value === null || value === undefined) continue;
    if (!/^[a-zA-Z][\w:.-]*$/.test(name)) throw new Error(`attrs(): bad attribute name "${name}"`);
    parts.push(value === true ? ` ${name}` : ` ${name}="${esc(value)}"`);
  }
  return new SafeHtml(parts.join(''));
}

/** Lines of a heading joined with <br>. */
export function lines(list) {
  return new SafeHtml(list.map(esc).join('<br>'));
}
