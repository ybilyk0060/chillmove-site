// The link to the store, carrying what the ad gave us, so that installs can be counted per campaign.
//
// App Store: Apple reads only three campaign parameters.
//   pt  provider token: the number of the developer account (CONFIG.stores.ios.providerToken).
//       Without it Apple ignores ct. Where the owner gets it: App Store Connect → Analytics →
//       Acquisition → Campaigns → "Generate campaign link": the generated link holds pt=<number>.
//       It is not a secret (it is visible in every campaign link).
//   ct  campaign token, at most 40 characters: "<utm_campaign>-<page>", e.g. "test2-go".
//   mt  8 (an app).
// Google Play: referrer= with the UTM tags; the Play Console shows installs by utm_source and
//   utm_campaign, and the app can read the whole string through the Install Referrer API.
//
// Click identifiers of the ad networks (fbclid, gclid, ttclid …) go into the Play referrer only when
// the visitor has agreed to cookies (or is outside the countries where we ask). UTM tags name a
// campaign, not a person, and travel always. Nothing else leaves the page through this link.
export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
export const CLICK_KEYS = ['fbclid', 'gclid', 'gbraid', 'wbraid', 'ttclid', 'msclkid'];

const tok = (s, n = 40) => String(s ?? '').replace(/[^\w.-]/g, '').slice(0, n);

// What came with the page address: UTM tags (cut to 80) and the first click identifier (cut to 255).
export function readMarks(params) {
  const utm = {}, click = {};
  for (const k of UTM_KEYS) if (params.get(k)) utm[k] = params.get(k).slice(0, 80);
  for (const k of CLICK_KEYS) if (params.get(k) && !Object.keys(click).length) click[k] = params.get(k).slice(0, 255);
  return { utm, click };
}

// The same marks as a query string, to hand them on to another page of the site.
export function passOn(marks, extra = {}) {
  const p = new URLSearchParams(extra);
  for (const [k, v] of Object.entries({ ...marks.utm, ...marks.click })) p.set(k, v);
  return p.toString();
}

export function storeLink(store, cfg, { utm = {}, click = {}, page = 'site', consent = false, code = '' } = {}) {
  const s = cfg.stores[store];
  if (!s || !s.live || !s.url) return null;
  const u = new URL(s.url);
  const pg = tok(page, 12) || 'site';
  const campaign = tok(utm.utm_campaign, 60);
  if (store === 'ios') {
    if (s.providerToken) u.searchParams.set('pt', s.providerToken);
    u.searchParams.set('ct', campaign ? `${campaign.slice(0, 39 - pg.length)}-${pg}` : pg);
    u.searchParams.set('mt', '8');
  } else {
    const r = new URLSearchParams();
    r.set('utm_source', tok(utm.utm_source) || 'site');
    r.set('utm_medium', tok(utm.utm_medium) || pg);
    r.set('utm_campaign', campaign || pg);
    if (utm.utm_content) r.set('utm_content', tok(utm.utm_content, 60));
    if (utm.utm_term) r.set('utm_term', tok(utm.utm_term, 60));
    r.set('cm_page', pg);
    // The quiz's store code (e.g. MOVE7): the app reads it through the Install Referrer API and puts it into
    // the paywall itself. A code names an offer, not a person, so it travels without consent too.
    if (code) r.set('cm_code', tok(code, 20));
    if (consent) for (const k of CLICK_KEYS) if (click[k]) r.set(k, tok(click[k], 255));
    u.searchParams.set('referrer', r.toString());
  }
  return u.toString();
}

// Has this visitor agreed to cookies? The same rule and the same stored answer as js/analytics.js
// (key cm_consent); kept here so that pages need nothing new from that file.
export function consentGiven(needsConsent, lang) {
  if (!needsConsent(undefined, lang)) return true;
  try { return localStorage.getItem('cm_consent') === '1'; } catch { return false; }
}
