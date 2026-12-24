// Which language to show (owner 04.12.2026): the device's languages first,
// then the country the person is in (by the time zone), English last.
// Russian (owner 17.12.2026, as in the app): it is in no list and nobody can
// pick it by hand; a device set to Russian gets it by itself on the pages that
// have Russian texts (they pass CONFIG.langs plus CONFIG.autoLangs). A page
// without Russian passes its own languages: there a Russian-language phone in
// Ukraine gets Ukrainian, elsewhere English.
// Arabic (24.12.2026) comes from the device's languages or from the switcher, never from the country: many
// families in the Gulf keep the phone in English on purpose, so no Arabic time zone stands in the list below.

const ZONES = {
  uk: ['Europe/Kyiv', 'Europe/Kiev', 'Europe/Uzhgorod', 'Europe/Zaporozhye', 'Europe/Simferopol'],
  fr: ['Europe/Paris', 'Europe/Monaco'],
  de: ['Europe/Berlin', 'Europe/Vienna', 'Europe/Zurich', 'Europe/Busingen', 'Europe/Vaduz', 'Europe/Luxembourg'],
};

function zone() {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { return ''; }
}

// Owner 08.12.2026: an English phone in Ukraine must get Ukrainian. Many people
// keep the phone in English, so English from the device does not beat the
// country; German or Ukrainian from the device still does.
export function deviceLang(langs, { languages = navigator.languages || [navigator.language], timeZone = zone() } = {}) {
  let country = null;
  for (const [code, zones] of Object.entries(ZONES)) if (langs.includes(code) && zones.includes(timeZone)) country = code;
  for (const l of languages || []) {
    const code = String(l || '').toLowerCase().slice(0, 2);
    if (langs.includes(code)) return code === 'en' && country ? country : code;
  }
  if (country) return country;
  return langs.includes('en') ? 'en' : langs[0];
}

// Key under which the person's own choice is kept. Renamed 08.12.2026: the old
// key also caught the language of the home page's quiz link, so a wrongly
// detected English stuck for good; everybody starts fresh once.
export const SAVED_KEY = 'cm_lang2';

// A lang= that came with an ad (utm_ tags) is only a hint: the device and the
// country win when they give one of our languages. A lang= without utm_ is
// shown as asked; it is remembered only when it comes from the language
// switcher (pick=1), not from our own links such as the home page's quiz link.
// The switcher's link carries the ad's utm_ tags along: pick=1 says it is the person's own choice, so it wins.
export function pickLang(langs, params, saved, env) {
  // Russian cannot be asked for by a link either: «lang=ru» counts only on a device set to Russian.
  const asked = params.get('lang');
  const q = asked === 'ru' && deviceLang(langs, env) !== 'ru' ? null : asked;
  const fromAd = [...params.keys()].some((k) => k.startsWith('utm_'));
  // Russian is never remembered: it is not a choice of the switcher.
  const byHand = params.get('pick') === '1';
  if (langs.includes(q) && (!fromAd || byHand)) return { lang: q, save: byHand && q !== 'ru' };
  if (langs.includes(saved) && saved !== 'ru') return { lang: saved, save: false };
  const dev = deviceLang(langs, env);
  if (langs.includes(q) && fromAd && dev === 'en' && !matchesDevice('en', env)) return { lang: q, save: false };
  return { lang: dev, save: false };
}

function matchesDevice(code, { languages = navigator.languages || [navigator.language] } = {}) {
  return (languages || []).some((l) => String(l || '').toLowerCase().startsWith(code));
}
