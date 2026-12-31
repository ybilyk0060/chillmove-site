// The page of the mission quiz (/quiz-mission.html, owner 17.12.2026): a test quiz next to the mission page.
// Rules: js/mquiz.js. Texts: js/mquiz-text.js. Styles: css/land.css and a few lines in the page itself.
// It works like the quiz of the home page (js/land.js) and ends the same way: the store button and the
// store code for more free days. The difference is in the questions and in the result, which is the
// child's first week in Chilliki. Russian only with ?lang=ru (for the owner's reading).
// Its events have names of their own (mquiz_…), so that a look at this test page is not counted as a
// finished quiz of the home page; a tap on a store button is a store_click like everywhere.
import { CONFIG } from './config.js';
import { pickLang } from './lang.js';
import { CHILLIKI, promoUrl } from './quiz.js';
import { detect } from './env.js';
import { initAnalytics, track, needsConsent } from './analytics.js';
import { offerVars } from './offer.js';
import { storeLink, readMarks, passOn, consentGiven } from './storelink.js';
import { QUESTIONS, flow, next, back, encode, decode, plan } from './mquiz.js';
import { TEXT, SHARED_RU } from './mquiz-text.js';
import { FEATURES } from './features.js';

const PAGE = 'quizm';
const ASSETS = new URL('..', import.meta.url); // the folder that holds js/, img/, css/
const img = (name) => new URL('img/' + name, ASSETS).href;
const SAVED_KEY = 'cm_lang2'; // the same key as the other pages; set only by the language switcher
const root = document.getElementById('app');
const params = new URLSearchParams(location.search);
const E = detect();
const marks = readMarks(params);

const ls = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};
// Russian comes only from a device set to Russian (CONFIG.autoLangs); the switcher shows CONFIG.langs.
const picked = pickLang([...CONFIG.langs, ...(CONFIG.autoLangs || [])], params, ls.get(SAVED_KEY));
if (picked.save) ls.set(SAVED_KEY, picked.lang);
const lang = picked.lang;
const T = TEXT[lang] || TEXT.en;
let S; // store buttons, the gift and the cookie line: loaded in start()
let note; // Arabic only, until 1.0.11 is out: the app does not speak it yet
document.documentElement.lang = lang;
document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

const vars = { ...offerVars(lang), v: CONFIG.minIos,
  allowance: CHILLIKI.allowance, small: CHILLIKI.allowanceSmall, perAction: CHILLIKI.perAction };
const fmt = (s, v = vars) => s.replace(/\{(\w+)\}/g, (_, k) => (v[k] ?? ''));
function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') n.className = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) n.setAttribute(k, v);
  }
  for (const c of kids.flat(3)) if (c != null && c !== false) n.append(c);
  return n;
}

let ans = decode(params.get('a') || '');
function keep() {
  const p = new URLSearchParams(location.search);
  const a = encode(ans);
  a ? p.set('a', a) : p.delete('a');
  const qs = p.toString();
  history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
}

// ---- store buttons and the gift: as in js/land.js ----
const ICON = {
  ios: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.2 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.5-3.9zM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z"/></svg>',
  android: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 3.6v16.8c0 .8.9 1.3 1.6.9l13.6-8.4c.6-.4.6-1.4 0-1.8L6.6 2.7C5.9 2.3 5 2.8 5 3.6z"/></svg>',
};
const icon = (s) => { const i = el('span', { class: 'ico', 'aria-hidden': 'true' }); i.innerHTML = ICON[s]; return i; };
// A parent who picked a plan on the mission page comes with ?plan=year|commit and gets that plan's code
// (CONFIG.planCodes); without it or with ?plan=month, the quiz code (CONFIG.quizCode), which is the monthly plan's,
// exactly as in the quiz of the home page.
const PLAN = ['year', 'commit'].includes(params.get('plan')) ? params.get('plan') : '';
const planCode = (s) => { const c = PLAN && CONFIG.planCodes?.[PLAN]; return c && c[s] ? c : null; };
const codeUrl = (s) => { const c = planCode(s); return c ? CONFIG.quizCode[s] + encodeURIComponent(c.code) : promoUrl(s, CONFIG); };
const giftCode = () => (next(ans) === null && codeUrl('android') ? (planCode('android') || CONFIG.quizCode).code : '');
const link = (s) => storeLink(s, CONFIG, { ...marks, page: PAGE, consent: consentGiven(needsConsent, lang), code: giftCode() });
function storeBtn(s, via, cls, label) {
  const url = link(s);
  if (!url) return null;
  const a = el('a', { class: cls, href: url, rel: 'noopener', onclick: () => { a.href = link(s); track('store_click', { store: s, via }); } },
    cls.includes('btn') && icon(s), label || (s === 'ios' ? S.ios : S.android));
  return a;
}
const mine = E.ios ? 'ios' : E.android ? 'android' : null;
function buttons(via) {
  const said = note && el('p', { class: 'under' }, note);
  if (mine) {
    const other = mine === 'ios' ? 'android' : 'ios';
    return [storeBtn(mine, via, 'btn'), el('p', { class: 'under' }, storeBtn(other, via + '_other', 'plain', other === 'ios' ? S.otherIos : S.otherAndroid)), said];
  }
  return [el('div', { class: 'two' }, storeBtn('ios', via, 'btn'), storeBtn('android', via, 'btn')), el('p', { class: 'under' }, S.desktop), said];
}
function gift() {
  let which = (mine ? [mine] : ['ios', 'android']).filter((s) => codeUrl(s));
  if (which.some(planCode)) which = which.filter(planCode);
  if (!which.length) return null;
  const C = S.quiz.code, c = planCode(which[0]) || CONFIG.quizCode, v = { ...vars, code: c.code, codeDays: c.days };
  const copy = el('button', { class: 'copy', type: 'button', onclick: async () => {
    try { await navigator.clipboard.writeText(c.code); copy.textContent = C.copied; } catch { /* the code stays visible */ }
    track('promo_copy', { via: PAGE });
  } }, C.copy);
  return el('div', { class: 'gift', id: 'gift' },
    el('h3', {}, fmt(C.h, v)),
    el('div', { class: 'code' }, el('b', {}, c.code), copy),
    el('p', { class: 'fine' }, fmt(planCode(which[0]) ? C.bodyPlan[PLAN] : C.body, v), ' ', fmt(C.plain, v)),
    el('p', { class: 'under' }, which.map((s, n) => [n > 0 && ' · ', el('a', { class: 'plain', href: codeUrl(s), rel: 'noopener',
      onclick: () => track('promo_click', { store: s, via: PAGE + (PLAN ? '_' + PLAN : '') }) }, s === 'ios' ? C.ios : C.android)])));
}
function dock(main) {
  if (!mine || !('IntersectionObserver' in window)) return null;
  const d = el('div', { class: 'dock' }, storeBtn(mine, 'dock', 'btn'));
  const seen = new Set();
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
    d.classList.toggle('on', seen.size === 0);
  });
  main.querySelectorAll('.acts').forEach((n) => io.observe(n));
  return d;
}

// ---- pieces ----
const here = (file, extra = {}) => { const q = passOn(marks, { lang, ...extra }); return file + (q ? '?' + q : ''); };
const brand = () => el('header', { class: 'top' },
  // The logo is the way back to the home page of the site (owner 17.12.2026).
  el('a', { class: 'brand', href: here('./'), onclick: () => track('mquiz_home_click') }, el('img', { src: img('icon.png'), alt: '', width: 28, height: 28 }), CONFIG.name),
  el('nav', {}, CONFIG.langs.filter((x) => x !== lang).map((x) =>
    el('a', { href: '?' + passOn(marks, { lang: x, pick: '1' }), lang: x }, x === 'ar' ? CONFIG.langNames.ar : x === 'uk' ? 'UA' : x.toUpperCase()))));
const check = () => { const i = el('i', { 'aria-hidden': 'true' }); i.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>'; return i; };
// «Soon» only while the stores do not carry the share and «grown-up life» (js/features.js; owner
// 18.12.2026: «we have built all of it, remove the word»).
const soon = !FEATURES.life;
const chip = () => soon && el('span', { class: 'chip' }, T.soon);

function question(id) {
  const Q = QUESTIONS.find((q) => q.id === id), t = T.q[id];
  const asked = flow(ans), i = asked.indexOf(id);
  let locked = false;
  const main = el('main', { class: 'lp quiz' }, brand(),
    el('p', { class: 'eyebrow' }, fmt(T.label, { i: i + 1, n: asked.length })),
    el('div', { class: 'bar', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': asked.length, 'aria-valuenow': i }, el('i', { style: `width:${((i + 1) / asked.length) * 100}%` })),
    el('h1', { class: 'q' }, t.t),
    // One line on how the app does it: the quiz explains the new things on the way.
    t.h && el('p', { class: 'hint' }, Q.soon && chip(), fmt(t.h)),
    el('div', { class: 'opts' }, t.a.map((text, n) => {
      const b = el('button', { class: 'opt', type: 'button', onclick: () => {
        if (locked) return; locked = true;
        b.classList.add('on');
        if (i === 0) track('mquiz_start', {}, { once: true });
        ans = { ...ans, [id]: n }; keep();
        track('mquiz_answer', { q: i + 1, qid: id, a: n + 1 });
        setTimeout(show, 160);
      } }, el('span', { 'aria-hidden': 'true' }, Q.icons[n]), text);
      return b;
    })),
    i > 0 && el('button', { class: 'back', type: 'button', onclick: () => { ans = back(ans); keep(); show(); } }, S.quiz.back),
    el('p', { class: 'fine center' }, S.quiz.disclaimer));
  root.replaceChildren(main);
  window.scrollTo(0, 0);
}

// The child's week as the app counts it: the allowance (the pay, with «grown-up life»), the room, the tax,
// the share, what is left for wishes.
function week(P) {
  const W = T.week;
  const row = (e, t, n, plus) => el('div', { class: 'wk-row' },
    el('span', { 'aria-hidden': 'true' }, e), el('div', {}, t), el('em', { class: plus ? 'plus' : '', dir: 'ltr' }, (plus ? '+' : '−') + n));
  return el('div', { class: 'wk' },
    el('b', {}, W.title),
    row('💰', P.life ? W.salary : W.pay, P.pay, true),
    P.life && row('🏠', W.room, P.rent),
    P.life && row('🤝', W.tax, P.tax),
    row(QUESTIONS.find((q) => q.id === 'cause').icons[P.cause], W.share + ' · ' + T.causes[P.cause], P.give),
    el('div', { class: 'wk-left' }, el('span', {}, W.left), el('span', {}, String(P.left))),
    el('p', { class: 'fine' }, fmt(W.missions, { earned: P.earned })));
}

function result() {
  const P = plan(ans);
  const lines = [T.rStop[ans.timesup], T.rSpend[ans.spend], T.rPocket[ans.pocket], T.part[ans.part],
    P.life ? T.life.on : P.lifeAge ? T.life.later : T.life.under8];
  const main = el('main', { class: 'lp' }, brand(),
    el('section', { class: 'res' },
      el('h1', {}, T.head[P.goal]),
      week(P),
      el('ul', { class: 'list' }, lines.map((t) => el('li', {}, check(), t))),
      el('p', { class: 'fine' }, soon && [chip(), T.soonNote, ' '], T.noPay),
      el('p', { class: 'fine' }, T.change, !P.minutes && [' ', T.small])),
    el('section', { class: 'hero' },
      el('div', { class: 'acts', id: 'acts' }, buttons('result')),
      gift(),
      el('p', { class: 'terms' }, fmt(S.terms), ' ', S.freeLine)),
    el('p', { class: 'under' }, el('a', { class: 'plain', href: here('mission.html'), onclick: () => track('mquiz_mission_click') }, T.mission)),
    el('button', { class: 'back', type: 'button', onclick: () => { ans = back(ans); keep(); show(); } }, S.quiz.back),
    el('footer', { class: 'links' },
      el('a', { href: CONFIG.legal.privacy + '?lang=' + lang }, S.foot.privacy), ' · ', el('a', { href: CONFIG.legal.terms + '?lang=' + lang }, S.foot.terms),
      CONFIG.legal.impressum && [' · ', el('a', { href: CONFIG.legal.impressum }, S.foot.impressum)],
      el('br'), el('a', { href: 'mailto:' + CONFIG.supportEmail }, CONFIG.supportEmail)));
  root.replaceChildren(...[main, dock(main)].filter(Boolean));
  window.scrollTo(0, 0);
}

function show() {
  const id = next(ans);
  if (id) return question(id);
  track('mquiz_complete', { answers: encode(ans) }, { once: true });
  // The home page leads here since 18.12.2026: the same Lead for the ads as the old quiz gave.
  track('quiz_complete', { answers: encode(ans), quiz: 'mission' }, { once: true });
  result();
  track('mquiz_result', {}, { once: true });
}

function askConsent(done) {
  const bar = el('div', { class: 'cookie' }, el('p', {}, S.cookie.text),
    el('button', { type: 'button', onclick: () => { bar.remove(); done(true); } }, S.cookie.yes),
    el('button', { type: 'button', class: 'ghost', onclick: () => { bar.remove(); done(false); } }, S.cookie.no));
  document.body.append(bar); // shown above the page by CSS (order:-1): nothing is covered
}

async function start() {
  const D = lang === 'ru' ? { default: SHARED_RU } : await import(`./i18n/land-${lang}.js`);
  S = D.default;
  note = FEATURES.v1011 !== true && !E.android && D.APP_NOTE; // Google Play has Arabic since 112
  document.title = T.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', T.desc);
  const device = E.ios ? 'ios' : E.android ? 'android' : 'desktop';
  initAnalytics({ site: 'chill-move-' + PAGE, ...marks.utm, lang, device, in_app: E.inApp }, lang, askConsent);
  track('open', {}, { once: true });
  show();
}
start();
