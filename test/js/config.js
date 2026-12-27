// Every switch and outside value of the funnel lives here.

// When the code MOVE7 works in each store (see quizCode below).
const MOVE7_FROM = { ios: '2026-12-10T21:00:00Z', android: '2026-12-10T22:00:00Z' }, MOVE7_UNTIL = '2027-12-09T22:00:00Z';
const move7 = (store) => Date.now() >= Date.parse(MOVE7_FROM[store]) && Date.now() < Date.parse(MOVE7_UNTIL);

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
  // 3 free days on every plan without a code (owner 10.12.2026, evening). All the numbers of the offer live in
  // js/offer.js; `days` here is the yearly plan's trial, kept for the old quiz.
  // Change only together with the stores (see OFFER.inStores).
  trial: { days: 3, trialConfirmed: true },
  // The free days (owner 24.12.2026): 3 without a code; longer only by a store code, and the number at the end of a
  // code is its days.
  //   The site gives: MOVE7 = the monthly plan, 7 days (here and planCodes.month); QUIZ7 = yearly, 7 days; FAMILY14 = the 12 months
  //   paid monthly, 14 days, App Store only (planCodes below).
  // The other codes are in README.md (it is not published).
  // MOVE7 in the App Store: a custom code on the offer "Sport 7 days free" (monthly), till 31.12.2027. In Google
  // Play: the promotion "MOVE7 7 days free (monthly)", 11.12.2026 00:00 Kyiv till 10.12.2027 00:00 Kyiv. Outside
  // these dates the block is hidden.
  quizCode: { code: 'MOVE7', days: 7, plan: 'month', live: true, from: MOVE7_FROM, until: MOVE7_UNTIL,
    ios: 'https://apps.apple.com/redeem?ctx=offercodes&id=6835860395&code=', android: 'https://play.google.com/redeem?code=' },
  // Owner 13.12.2026: on the home page a parent picks a plan and gets that plan's code after the quiz. Without a
  // code the store gives 3 days. App Store: QUIZ7 = offer "Quiz 7 days free" (yearly, UPFRONT), FAMILY14 = offer
  // "Commitment 14 days free" (12 months paid monthly, App Store only), both till 31.12.2027.
  // Google Play: the yearly promotion is typed QU1Z7; Play treats QUIZ7 as the same code (13.12.2026).
  planCodes: {
    year: { code: 'QUIZ7', days: 7, ios: true, android: true }, // Play: promotion QU1Z7 (04.12–03.12.2027); Play refused a second one «QUIZ7» as «already used», so it reads I = 1, O = 0
    commit: { code: 'FAMILY14', days: 14, ios: true, android: false },
    // The monthly plan has the quiz code itself. Outside its dates neither store has it, and the plan shows its own trial.
    month: { code: 'MOVE7', days: 7, from: MOVE7_FROM, until: MOVE7_UNTIL, get ios() { return move7('ios'); }, get android() { return move7('android'); } },
  },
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
  // French since 11.12.2026 (owner). The store screenshots exist in en, de, uk only: French pages show the English ones.
  // Arabic since 24.12.2026 (owner), right to left: the script that sets <html lang> also sets <html dir>.
  // It too shows the English screenshots.
  langs: ['en', 'de', 'uk', 'fr', 'ar'],
  // Owner 17.12.2026, as in the app: Russian is in no list and cannot be picked by hand; a device set to
  // Russian gets it by itself (js/lang.js). Pages without Russian texts (the legal ones) show their own languages.
  autoLangs: ['ru'],
  langNames: { en: 'English', de: 'Deutsch', uk: 'Українська', fr: 'Français', ar: 'العربية' },
  // Set v4 of the store frames (27.12.2026): the child's choice, moving, the parent's screen rules. Arabic pages show the English ones.
  shotLangs: ['en', 'de', 'uk', 'fr', 'ru'],
  analytics: { posthogKey: 'phc_AfhhsP7znm7dZiNtsycEcsq8R6qhMcqjdUaLb9vY72yn', posthogHost: 'https://eu.i.posthog.com', pixelId: '2160352391354705', capiUrl: 'https://tecjneifjlyarjdyjgqr.supabase.co/functions/v1/meta-capi' },
};
