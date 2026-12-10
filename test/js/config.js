// Every switch and outside value of the funnel lives here.
export const CONFIG = {
  name: 'Chill Move',
  supportEmail: 'support@chill-move.com', // forwards to the owner (mail redirect of the domain at the registrar)
  minIos: 16,
  stores: {
    // providerToken: the pt= number of an App Store campaign link; without it Apple does not count
    // campaigns (ct is ignored). Taken 10.12.2026 from App Store Connect → the app → Analytics →
    // Acquisition → Campaigns → "+" (the generated link shows pt=<number>). Not a secret. See js/storelink.js.
    // Apple shows a campaign only after it brought installs from at least 5 Apple accounts.
    ios: { url: 'https://apps.apple.com/app/id6835860395', live: true, providerToken: '122165152' }, // live in the App Store since 02.12.2026
    android: { url: 'https://play.google.com/store/apps/details?id=com.chillmove.app', live: true }, // live in Google Play since 02.12.2026
  },
  // Owner 10.12.2026: the yearly plan has 14 free days (monthly 7, "12 months paid monthly" 30). All the
  // numbers of the offer live in js/offer.js; `days` here is the yearly plan's trial, kept for the old quiz.
  // Change only together with the stores (see OFFER.inStores).
  trial: { days: 14, trialConfirmed: true },
  // Owner 04.12.2026: whoever finished the test gets 7 free days instead of 3, by a store code on the yearly plan.
  // App Store: offer code "Quiz 7 days free" (custom code QUIZ7, till 31.12.2027). Google Play: promotion
  // "QUIZ7 7 days free (yearly)", live 04.12.2026 12:00 Kyiv till 03.12.2027. Outside these dates the block is hidden.
  // 10.12.2026: switched OFF. The yearly plan now gives 14 free days by itself, so a code for 7 days would
  // be a worse offer presented as a gift. Switch on again only with a code that gives more than the plan.
  quizCode: { code: 'QUIZ7', days: 7, live: false, from: { ios: '2026-12-04T00:00:00Z', android: '2026-12-04T10:00:00Z' }, until: '2027-12-02T22:00:00Z',
    ios: 'https://apps.apple.com/redeem?ctx=offercodes&id=6835860395&code=', android: 'https://play.google.com/redeem?code=' },
  // Owner 10.12.2026: 9.99 a month, 89.99 a year. The pages read js/offer.js; these stay for the old quiz.
  prices: {
    usd: { year: '$89.99', month: '$9.99' },
    eur: { year: '€89.99', month: '€9.99' },
    ua: { year: '$89.99', month: '$9.99' }, // the App Store sells in USD in Ukraine; shown with the Ukrainian texts
  },
  // Privacy: the site's own page (it links to the app's policy). Terms: the app's page, the one the stores link to.
  // Impressum: empty until impressum.html has the postal address; then 'https://chill-move.com/test/impressum.html'.
  legal: { privacy: 'https://chill-move.com/test/privacy.html', terms: 'https://chill-move.com/terms.html', impressum: 'https://chill-move.com/test/impressum.html',
    pricing: 'https://chill-move.com/pricing.html', refund: 'https://chill-move.com/refund.html' },
  // The yearly plan sold on the website (RevenueCat web purchase link, paid through Paddle). The buyer pays
  // without an account and gets a one-time link that the app opens. Switch `live` on only when Paddle has
  // approved pay.rev.cat AND a store version of the app that understands the link is out (build 52 or later).
  // 10.12.2026 (audit): frozen until the stores have their first payments. While `live` is false nothing on
  // the site mentions paying on the website: the offer blocks, the "Pricing" and "Refunds" links of the
  // home page and the Paddle sections of pricing.html / terms.html / refund.html stay hidden. `year` and
  // `trialDays` must repeat what the Paddle price really is before this is switched on.
  webPay: { url: 'https://pay.rev.cat/rwpbfjavmebtwwqg/', live: false, year: '$79.00', trialDays: 3 },
  camera: false,
  langs: ['en', 'de', 'uk'],
  langNames: { en: 'English', de: 'Deutsch', uk: 'Українська' },
  analytics: { posthogKey: 'phc_AfhhsP7znm7dZiNtsycEcsq8R6qhMcqjdUaLb9vY72yn', posthogHost: 'https://eu.i.posthog.com', pixelId: '2160352391354705', capiUrl: 'https://tecjneifjlyarjdyjgqr.supabase.co/functions/v1/meta-capi' },
};
