// Where to reach Vlad: his addresses on other sites, the CV file and the WhatsApp QR code. The email address lives
// with the letter of the Let’s Talk dialog (enquiry.mjs), which the dialog's script imports.

import { email } from './enquiry.mjs';

export const contact = {
  email,
  whatsapp: 'https://wa.me/353874919855',
  linkedin: 'https://www.linkedin.com/in/vladyslav-filon',
  github: 'https://github.com/Vladyslav-XD?tab=repositories',
  cv: { file: '/assets/documents/cv-vlad-filon.pdf', saveAs: 'Vlad-Filon-CV.pdf' },
  qr: '/assets/images/home/wa-qr.png',
};

/** The email the dialog writes for the visitor: always in English, it is a letter to Vlad. */
