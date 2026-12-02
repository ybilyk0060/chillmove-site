// Every switch and outside value of the funnel lives here.
export const CONFIG = {
  name: 'Chill Move',
  supportEmail: 'support@chill-move.com', // forwards to the owner (mail redirect of the domain at the registrar)
  minIos: 16,
  stores: {
    ios: { url: 'https://apps.apple.com/app/id6835860395', live: true, providerToken: '' }, // live in the App Store since 02.12.2026
    android: { url: 'https://play.google.com/store/apps/details?id=com.chillmove.app', live: true }, // live in Google Play since 02.12.2026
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
  // The yearly plan sold on the website (RevenueCat web purchase link, paid through Paddle). The buyer pays
  // without an account and gets a one-time link that the app opens. Switch `live` on only when Paddle has
  // approved pay.rev.cat AND a store version of the app that understands the link is out (build 52 or later).
  webPay: { url: 'https://pay.rev.cat/rwpbfjavmebtwwqg/', live: false, year: '$79.00' },
  camera: false,
  langs: ['en', 'de', 'uk'],
  langNames: { en: 'English', de: 'Deutsch', uk: 'Українська' },
  analytics: { posthogKey: 'phc_AfhhsP7znm7dZiNtsycEcsq8R6qhMcqjdUaLb9vY72yn', posthogHost: 'https://eu.i.posthog.com', pixelId: '2160352391354705', capiUrl: 'https://tecjneifjlyarjdyjgqr.supabase.co/functions/v1/meta-capi' },
};
