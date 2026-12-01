// Funnel events. Only whitelisted fields leave the page: step numbers, device, store, language, UTM.
// Never answers about the child. With no keys in CONFIG nothing is loaded and nothing is sent.
import { CONFIG } from './config.js';

export const SAFE = ['site', 'q', 'n', 'store', 'via', 'lang', 'device', 'in_app', 'live',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
const META = { open: 'PageView', quiz_start: 'ViewContent', quiz_complete: 'Lead' };
const CAPI = ['quiz_complete', 'store_click'];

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

export function needsConsent(tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '', lang = '') {
  return /^(Europe|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe))/.test(tz) || lang === 'de';
}

function store(k, v) {
  try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { /* private mode */ }
  return null;
}

function loadPosthog() {
  if (!A.posthogKey || window.posthog) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = A.posthogHost.replace('.i.posthog.com', '-assets.i.posthog.com') + '/static/array.js';
  s.onload = () => {
    // Nothing is kept in the browser: the visitor id lives in page memory and is gone with the tab,
    // so PostHog needs no consent banner. (PostHog's own cookieless mode lost about half of the events
    // sent close together in the check of 01.12.2026, so it is not used.)
    window.posthog.init(A.posthogKey, {
      api_host: A.posthogHost,
      persistence: 'memory',
      person_profiles: 'never',
      autocapture: false,
      capture_pageview: false,
      capture_pageleave: false,
      capture_dead_clicks: false,
      capture_exceptions: false,
      capture_performance: false,
      disable_session_recording: true,
      disable_surveys: true,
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
    askConsent((yes) => { store('cm_consent', yes ? '1' : '0'); if (yes) { consent = true; loadPixel(); } });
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
    else if (name === 'store_click') window.fbq('trackCustom', 'cm_store_click', { store: p.store }, { eventID });
  }
  if (A.capiUrl && consent && CAPI.includes(name)) {
    try {
      fetch(A.capiUrl, { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ event: name === 'quiz_complete' ? 'Lead' : 'cm_store_click', event_id: eventID, url: location.origin + location.pathname, ...p }) });
    } catch { /* never block the page */ }
  }
}
