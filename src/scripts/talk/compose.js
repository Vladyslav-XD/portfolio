// The email of the Let's Talk dialog: no page, no network. The dialog (features/talk.js) fills it in.

import { email, enquiry } from '../../data/enquiry.mjs';

/** A plain check that an address has a name, an @ and a domain with a dot. */
export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

/**
 * fields: { name, email, company, budget, idea }, already trimmed.
 * Returns the mailto: address that opens the visitor's mail app, and the same letter as text to copy.
 */
export function compose(fields) {
  const subject = enquiry.subject + (fields.name || enquiry.unnamed);
  const body = enquiry.body.map((line) => line.replace(/\{(\w+)\}/, (match, key) => fields[key] ?? '')).join('\n');
  return {
    mailto: `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    text: `To: ${email}\nSubject: ${subject}\n\n${body}`,
  };
}
