// Every switch and outside value of the funnel lives here.
export const CONFIG = {
  name: 'Chill Move',
  supportEmail: 'support@chill-move.com', // forwards to the owner (mail redirect of the domain at the registrar)
  minIos: 16,
  stores: {
    ios: { url: '', live: false, providerToken: '' }, // fill after Apple approves
    android: { url: '', live: false }, // fill after Google approves
  },
  // 3 days: the stores' trial on 01.12.2026 (owner's decision). Change only together with the stores.
  trial: { days: 3, trialConfirmed: true },
  prices: {
    usd: { year: '$89.00', month: '$9.99' },
    eur: { year: '€99.00', month: '€9.99' },
    ua: { year: '$99.00', month: '$9.99' }, // the App Store prices for Ukraine; shown with the Ukrainian texts
  },
  // Privacy: the site's own page (it links to the app's policy). Terms: the app's page, the one the stores link to.
  // Impressum: empty until impressum.html has the postal address; then 'https://chill-move.com/test/impressum.html'.
  legal: { privacy: 'https://chill-move.com/test/privacy.html', terms: 'https://chill-move.com/terms.html', impressum: 'https://chill-move.com/test/impressum.html',
    pricing: 'https://chill-move.com/pricing.html', refund: 'https://chill-move.com/refund.html' },
  camera: false,
  langs: ['en', 'de', 'uk'],
  langNames: { en: 'English', de: 'Deutsch', uk: 'Українська' },
  analytics: { posthogKey: 'phc_AfhhsP7znm7dZiNtsycEcsq8R6qhMcqjdUaLb9vY72yn', posthogHost: 'https://eu.i.posthog.com', pixelId: '3030902453936918', capiUrl: '' },
};
