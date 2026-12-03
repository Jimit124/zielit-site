// Central business details: edit here, then run `npm run build`.
export const site = {
  brand: 'Zielit',
  legalName: 'Zielit LLC',
  domain: 'zielit.com',
  url: 'https://zielit.com',
  email: 'info@zielit.com',
  phone: '', // no phone shown anywhere on the site (client request)
  city: 'Dallas',
  state: 'Texas',
  country: 'United States',
  governingLaw: 'Texas',
  legalUpdated: 'December 3, 2026',
  // Web3Forms access key (free at https://web3forms.com). Leave as-is until you have one;
  // forms then fall back to opening the visitor's email app.
  web3formsKey: 'YOUR_WEB3FORMS_ACCESS_KEY',
  // Preview mode: hidden from search engines until launch. Set false when the domain goes live.
  noindex: true,
  credit: { text: 'Website by DataSpark Tech LLC', url: 'https://websites.datasparktech.com' },
};

// All photography is hot-linked from Unsplash (free to use under the Unsplash License).
const u = (id, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
export const img = {
  advertising: u('photo-1533750349088-cd871a92f312'),
  ads: u('photo-1460925895917-afdab827c52f'),
  eddm: u('photo-1526554850534-7c78330d5f90'),
  social: u('photo-1611162617213-7d7a39e9b1d7'),
  email: u('photo-1596526131083-e8c633c948d2'),
  phone: u('photo-1553775282-20af80779df7'),
  whatsapp: u('photo-1611746872915-64382b5c76da'),
  aiPrivacy: u('photo-1677442136019-21780ecad995'),
  pia: u('photo-1633265486064-086b219458ec'),
  team: u('photo-1522071820081-009f0129c71c'),
  strategy: u('photo-1552664730-d307ca884978'),
  office: u('photo-1497366216548-37526070297c'),
  dallas: u('photo-1545194445-dddb8f4487c6'),
  analytics: u('photo-1551288049-bebda4e38f71'),
};
