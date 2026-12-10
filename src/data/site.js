// Public details about CodeTemar, shown in the footer and on the privacy, terms and contact pages.
// Fill in at least one contact before launch: people need a way to reach you, especially once they pay.
// Empty values are simply left out of the pages.
export const SITE = {
  name: 'CodeTemar',
  url: 'https://stepcode-blue.vercel.app',
  contactEmail: '', // e.g. 'hello@yourdomain.com'
  contactTelegram: '', // e.g. 'stepcode_help' (without the @)
  updated: '7 December 2026', // date shown on the privacy and terms pages
};

export const hasContact = () => !!(SITE.contactEmail || SITE.contactTelegram);
