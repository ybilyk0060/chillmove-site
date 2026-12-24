// What is sold and for how much, as the owner decided on 10.12.2026. One place for every page.
// (A new file on purpose: a browser may hold an older config.js for a few minutes after a release,
// and a page must never break on a field that the older file does not have.)
//
//   month   9.99 a month, 3 days free
//   year    89.99 a year, 3 days free
//   commit  12 months paid monthly: 9.99 a month, 3 days free; cancelling takes effect after the
//           12th payment. An App Store plan (not in the USA and Singapore); Google Play has none.
//
// `inStores` says whether the App Store and Google Play already sell exactly this. publish.sh refuses
// to assemble the site while it is false: the site must never promise a trial or a price the store
// does not give. Check with the consoles (asc-subs.mjs, Play Console), then set it to true.
// Owner 10.12.2026 evening: «бесплатные периоды все только с применением промокодов, а без них триал
// 3 дня только бесплатный». Longer free periods come only with a code: MOVE7 (monthly, 7 days), QUIZ7 (yearly, 7 days),
// FAMILY14 (12 months paid monthly, 14 days, iPhone). Bloggers' codes and the old ones: see config.js.
export const OFFER = {
  decided: '2026-12-10',
  inStores: true, // 10.12.2026: both stores checked with scripts/store/prices-trials.mjs (dry run: nothing left to change); App Store prices start 11.12.2026
  plans: {
    year: { trialDays: 3 },
    month: { trialDays: 3 },
    commit: { trialDays: 3, months: 12, iosOnly: true },
  },
  // Shown next to "the store shows the exact price for your country". Ukraine: the App Store sells in
  // USD there; Google Play sells in UAH, at its own converted price.
  prices: {
    usd: { year: '$89.99', month: '$9.99' },
    eur: { year: '€89.99', month: '€9.99' },
    eurDe: { year: '89,99 €', month: '9,99 €' },
    ua: { year: '$89.99', month: '$9.99' },
  },
  // Free version after the first week (owner 10.12.2026): movement is not limited, one mission a day
  // earns Chilliki; with Family there is no limit.
  free: { paidMissionsPerDay: 1 },
};

// Pages that exist in the code but are switched on by hand.
export const PAGES = {
  // "Family privacy / our principles" with the "no trackers on the child's phone" promise. The page
  // describes the app as it will be after the fix of 10.12.2026 (no ad or analytics SDK on the child's
  // phone whatever the role; one switch on the parent's phone). Switch on only when a store version
  // with that fix is out and the lead has checked every statement of the page against the code.
  principles: { live: false, url: 'principles.html' },
  // A short screen recording for the landing page (mp4, portrait, under ~2 MB), per language.
  // Empty: the page shows the three store frames instead.
  video: { en: '', de: '', uk: '', fr: '', ar: '' },
};

const tz = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { return ''; } };

export function priceFor(lang, zone = tz()) {
  if (lang === 'uk') return OFFER.prices.ua;
  if (/^Europe\//.test(zone)) return lang === 'de' || lang === 'fr' ? OFFER.prices.eurDe : OFFER.prices.eur;
  return OFFER.prices.usd;
}

// The numbers the texts may show: {year} {month} {days} {monthDays} {commitDays} {months} {perDayFree}.
export function offerVars(lang, zone) {
  const p = priceFor(lang, zone);
  return { year: p.year, month: p.month, days: OFFER.plans.year.trialDays, monthDays: OFFER.plans.month.trialDays,
    commitDays: OFFER.plans.commit.trialDays, months: OFFER.plans.commit.months, perDayFree: OFFER.free.paidMissionsPerDay };
}
