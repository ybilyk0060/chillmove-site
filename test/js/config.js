// Every switch and outside value of the funnel lives here.
export const CONFIG = {
  name: 'Chill Move',
  supportEmail: '', // [SUPPORT_EMAIL] — owner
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
  },
  // The app's own legal pages (the same ones the stores link to). Impressum: empty until the owner gives the data.
  legal: { privacy: 'https://chillmove-f6de7.web.app/privacy/', terms: 'https://chillmove-f6de7.web.app/terms/', impressum: '' },
  camera: false,
  langs: ['en', 'de'],
  analytics: { posthogKey: '', posthogHost: 'https://eu.i.posthog.com', pixelId: '', capiUrl: '' },
};
