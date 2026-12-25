// Funnel events. In our own events only whitelisted fields leave the page: step numbers, device, store,
// language, UTM. With the visitor's consent (asked in Europe, given by default elsewhere) PostHog also
// records the session (what was on the screen and where it was tapped), heatmaps and clicks: the owner's
// decision of 02.12.2026, to see where visitors drop off. With no keys in CONFIG nothing is loaded.
import { CONFIG } from './config.js';

export const SAFE = ['site', 'q', 'n', 'qid', 'a', 'answers', 'profile', 'store', 'via', 'lang', 'device', 'in_app', 'live',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
// store_click is the event the ads are optimised for: the last thing the site sees before the store.
const META = { open: 'PageView', quiz_start: 'ViewContent', quiz_complete: 'Lead', store_click: 'InitiateCheckout' };
const CAPI = ['quiz_complete', 'store_click'];

// Quiz answers go to PostHog only, never to Meta.
const PRIVATE = ['qid', 'a', 'answers', 'profile'];
export function forMeta(p) {
  const out = { ...p };
  for (const k of PRIVATE) delete out[k];
  return out;
}

export function clean(props = {}) {
  const out = {};
  for (const k of SAFE) if (props[k] !== undefined && props[k] !== null) out[k] = props[k];
  return out;
}

const A = CONFIG.analytics;
const debug = typeof location !== 'undefined' && /[?&]debug=1/.test(location.search);
const sid = Math.random().toString(36).slice(2, 12);
let base = {};
let consent = false;
let queue = [];
const sentOnce = new Set();

export const getSid = () => sid;

// The EU, the EEA, the UK and the rest of Europe by the clock, with the places that belong to them and lie
// elsewhere: Cyprus, Ceuta and Melilla, Svalbard, the overseas parts of France.
const ASK_ZONES = new RegExp('^(Europe/|Arctic/Longyearbyen$|Atlantic/(Reykjavik|Canary|Madeira|Azores|Faroe|Faeroe)$'
  + '|Asia/(Nicosia|Famagusta)$|Africa/Ceuta$|Indian/(Reunion|Mayotte)$'
  + '|America/(Martinique|Guadeloupe|Cayenne|Marigot|St_Barthelemy)$)');

export function needsConsent(tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '', lang = '') {
  return ASK_ZONES.test(tz) || lang === 'de';
}

function store(k, v) {
  try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { /* private mode */ }
  return null;
}

const BARE = { persistence: 'memory', person_profiles: 'never', autocapture: false, capture_dead_clicks: false,
  capture_exceptions: false, enable_heatmaps: false, disable_session_recording: true };
// With consent: the session recording (typed text is masked), heatmaps, clicks, dead clicks and page errors.
// The id is kept in the browser so that the home page and the test are one session.
const FULL = { persistence: 'localStorage+cookie', person_profiles: 'identified_only', autocapture: true, capture_dead_clicks: true,
  capture_exceptions: true, enable_heatmaps: true, disable_session_recording: false,
  session_recording: { maskAllInputs: true } };

function fullPosthog() {
  const ph = window.posthog;
  if (!ph || !ph.set_config) return; // not loaded yet: init() will read `consent`
  ph.set_config(FULL);
  if (ph.startSessionRecording) ph.startSessionRecording();
}

function cookie(name) {
  try { const m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)')); return m ? m[1] : undefined; } catch { return undefined; }
}

function loadPosthog() {
  if (!A.posthogKey || window.posthog) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = A.posthogHost.replace('.i.posthog.com', '-assets.i.posthog.com') + '/static/array.js';
  s.onload = () => {
    // Without consent nothing is kept in the browser: the visitor id lives in page memory and is gone
    // with the tab, and only our own funnel events are sent. (PostHog's own cookieless mode lost about
    // half of the events sent close together in the check of 01.12.2026, so it is not used.)
    window.posthog.init(A.posthogKey, {
      api_host: A.posthogHost,
      capture_pageview: false,
      capture_pageleave: false,
      capture_performance: false,
      disable_surveys: true,
      ...(consent ? FULL : BARE),
    });
    queue.forEach(([n, p]) => window.posthog.capture(n, p));
    queue = [];
  };
  document.head.appendChild(s);
}

function loadPixel() {
  if (!A.pixelId || window.fbq || !consent) return;
  const n = (window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); });
  if (!window._fbq) window._fbq = n; // as in Meta's own snippet; without it the library reports a version conflict
  n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
  const s = document.createElement('script');
  s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(s);
  window.fbq('set', 'autoConfig', false, A.pixelId);
  window.fbq('init', A.pixelId);
  window.fbq('track', 'PageView');
}

export function initAnalytics(props, lang, askConsent) {
  base = clean({ site: 'chill-move-test', ...props }); // the PostHog project is shared with the owner's other sites
  if (!A.posthogKey && !A.pixelId) return;
  if (!needsConsent(undefined, lang)) consent = true;
  else if (store('cm_consent') === '1') consent = true;
  else if (store('cm_consent') !== '0' && askConsent) {
    askConsent((yes) => { store('cm_consent', yes ? '1' : '0'); if (yes) { consent = true; fullPosthog(); loadPixel(); } });
  }
  loadPosthog();
  loadPixel();
}

export function track(name, props = {}, { once = false } = {}) {
  if (once) { if (sentOnce.has(name)) return; sentOnce.add(name); }
  const p = { ...base, ...clean(props) };
  if (debug) console.log('[cm]', name, p);
  if (A.posthogKey) (window.posthog && window.posthog.capture ? window.posthog.capture(name, p) : queue.push([name, p]));
  const eventID = (name === 'quiz_complete' ? 'lead-' : name + '-') + sid;
  if (window.fbq) {
    if (META[name]) window.fbq('track', META[name], {}, { eventID });
    if (name === 'store_click') window.fbq('trackCustom', 'cm_store_click', { store: p.store }, { eventID: 'c' + eventID });
  }
  if (A.capiUrl && consent && CAPI.includes(name)) {
    try {
      fetch(A.capiUrl, { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ event: META[name], event_id: eventID, url: location.origin + location.pathname, fbp: cookie('_fbp'), fbc: cookie('_fbc'), ...forMeta(p) }) });
    } catch { /* never block the page */ }
  }
}
