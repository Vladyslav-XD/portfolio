// The email of the Let's Talk dialog: where it goes and how it reads. Imported by the dialog's script
// (src/scripts/talk/compose.js), so it holds nothing else. The letter is in English in both languages, as before.

export const email = 'filon.design.ux@gmail.com';

export const enquiry = {
  subject: 'New project enquiry: ',
  unnamed: 'Website',
  // {name} and the others are the fields of the dialog.
  body: ['Name: {name}', 'Email: {email}', 'Company: {company}', 'Budget: {budget}', '', 'Project idea:', '{idea}', '', 'Sent from vladfilon.com'],
};
