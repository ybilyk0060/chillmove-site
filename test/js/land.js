// Two short ways from an ad to the store (owner 10.12.2026, after the test ad: 173 clicks into the
// 11-question quiz gave 3 store clicks):
//   go.html    one screen: the promise, three frames (or a short video), the store button, trust;
//              below it how it works, the plans, what is free, questions.
//   quiz.html  six questions, then a short result with the store button; the rest behind 'more'.
// The page says which one it is with <html data-page="go|quiz">. No libraries, system font, one
// dictionary loaded for the visitor's language. Events go through js/analytics.js, so Meta gets
// them only after the cookie banner's "yes", exactly as in the old quiz.
import { CONFIG } from './config.js';
import { pickLang } from './lang.js';
import { MAIN_TIME, CHILLIKI, promoUrl } from './quiz.js';
import { detect } from './env.js';
import { initAnalytics, track, needsConsent } from './analytics.js';
import { PAGES, offerVars } from './offer.js';
import { storeLink, readMarks, passOn, consentGiven } from './storelink.js';
import { FEATURES } from './features.js';

const PAGE = document.documentElement.dataset.page === 'quiz' ? 'quiz3' : 'go';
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
let T; // the dictionary of this language, loaded in start() (no top-level await: older in-app browsers)
let note; // Arabic only, until 1.0.11 is out: the app does not speak it yet
const shot = (CONFIG.shotLangs || ['en', 'de', 'uk']).includes(lang) ? lang : 'en'; // store screenshots exist in these

const vars = { ...offerVars(lang), v: CONFIG.minIos, allowance: CHILLIKI.allowance, perAction: CHILLIKI.perAction };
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

// ---- store buttons ----
const ICON = {
  ios: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.2 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.5-3.9zM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z"/></svg>',
  android: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 3.6v16.8c0 .8.9 1.3 1.6.9l13.6-8.4c.6-.4.6-1.4 0-1.8L6.6 2.7C5.9 2.3 5 2.8 5 3.6z"/></svg>',
};
const icon = (s) => { const i = el('span', { class: 'ico', 'aria-hidden': 'true' }); i.innerHTML = ICON[s]; return i; };
// UTM tags always travel to the store; the ad network's click identifier only after consent.
// The link is built again at the tap, because the cookie banner may have been answered meanwhile.
// After the 3-question quiz the Play link also carries the quiz's code (cm_code), so that the app can put it
// into the paywall by itself (Install Referrer). Apple passes nothing to the app: there the code goes by its
// own redeem sheet (gift() below).
// Owner 13.12.2026: the 7- and 14-day codes are given only after the quiz. A parent who picked a plan on the home
// page comes with ?plan=year|commit and gets that plan's code (CONFIG.planCodes); without it or with ?plan=month, the
// quiz code (MOVE7), which is the monthly plan's.
const PLAN = ['year', 'commit'].includes(params.get('plan')) ? params.get('plan') : '';
const planCode = (s) => { const c = PLAN && CONFIG.planCodes?.[PLAN]; return c && c[s] ? c : null; };
const codeUrl = (s) => { const c = planCode(s); return c ? CONFIG.quizCode[s] + encodeURIComponent(c.code) : promoUrl(s, CONFIG); };
const giftCode = () => (PAGE === 'quiz3' && answers.length === QUIZ.length && codeUrl('android') ? (planCode('android') || CONFIG.quizCode).code : '');
const link = (s) => storeLink(s, CONFIG, { ...marks, page: PAGE, consent: consentGiven(needsConsent, lang), code: giftCode() });
function storeBtn(s, via, cls, label) {
  const url = link(s);
  if (!url) return null;
  const a = el('a', { class: cls, href: url, rel: 'noopener', onclick: () => { a.href = link(s); track('store_click', { store: s, via }); } },
    cls.includes('btn') && icon(s), label || (s === 'ios' ? T.ios : T.android));
  return a;
}
const mine = E.ios ? 'ios' : E.android ? 'android' : null;
function buttons(via) {
  const said = note && via !== 'end' && el('p', { class: 'under' }, note); // once on the page
  if (mine) {
    const other = mine === 'ios' ? 'android' : 'ios';
    return [storeBtn(mine, via, 'btn'), el('p', { class: 'under' }, storeBtn(other, via + '_other', 'plain', other === 'ios' ? T.otherIos : T.otherAndroid)), said];
  }
  // A computer: both stores, and a hint to open the page on the phone.
  return [el('div', { class: 'two' }, storeBtn('ios', via, 'btn'), storeBtn('android', via, 'btn')), el('p', { class: 'under' }, T.desktop), said];
}

// ---- pieces ----
const here = (file, extra = {}) => { const q = passOn(marks, { lang, ...extra }); return file + (q ? '?' + q : ''); };
// Away from the home page the logo is the way back to it (owner 17.12.2026).
const brand = (home = false) => el('header', { class: 'top' },
  el(home ? 'a' : 'div', { class: 'brand', ...(home ? { href: here('./') } : {}) }, el('img', { src: img('icon.png'), alt: '', width: 28, height: 28 }), CONFIG.name),
  el('nav', {}, CONFIG.langs.filter((x) => x !== lang).map((x) =>
    el('a', { href: '?' + passOn(marks, { lang: x, pick: '1' }), lang: x }, x === 'ar' ? CONFIG.langNames.ar : x === 'uk' ? 'UA' : x.toUpperCase()))));

// Three frames from the store page; a short video takes the first place when there is one.
function frames() {
  const shots = ['v4-1-choice', 'v4-2-move', 'v4-3-limit'].map((n, i) =>
    el('img', { src: img(`store-${shot}-${n}.jpg`), alt: T.frames[i], width: 414, height: 900, loading: i ? 'lazy' : 'eager', decoding: 'async' }));
  const src = PAGES.video?.[lang];
  const video = src && el('video', { src, poster: img(`store-${shot}-v4-1-choice.jpg`), controls: '', playsinline: '', muted: '', preload: 'none',
    'aria-label': T.video, width: 414, height: 900, onplay: () => track('video_play', {}, { once: true }) });
  return el('div', { class: 'frames', 'aria-label': T.framesH }, video, shots);
}

const check = () => { const i = el('i', { 'aria-hidden': 'true' }); i.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>'; return i; };
const chips = (items) => el('ul', { class: 'chips' }, items.map((t) => el('li', {}, check(), t)));

function hero() {
  const kid = PAGES.principles?.live;
  return el('section', { class: 'hero' },
    el('p', { class: 'eyebrow' }, T.tag),
    el('h1', {}, T.h1),
    el('p', { class: 'lead' }, T.lead),
    el('p', { class: 'lead two-nd' }, T.lead2),
    frames(),
    el('div', { class: 'acts', id: 'acts' }, buttons('hero')),
    el('p', { class: 'terms' }, fmt(T.terms), ' ', T.freeLine),
    chips(kid ? [T.trustKid, ...T.trust] : T.trust),
    PAGE === 'go' && el('p', { class: 'under' }, el('a', { class: 'plain', href: here('quiz.html'), onclick: () => track('go_quiz_click') }, T.quizLink)));
}

// What Family gives: the same list as on the home page (js/full.js). Loaded after the page is shown: it is under
// the first screen, and the file has every language.
function family() {
  const box = el('div', {});
  import('./full.js').then(({ familyList }) => { const { h, list } = familyList(lang); box.append(el('h3', {}, h), el('ul', { class: 'list' }, list.map((t) => el('li', {}, check(), t)))); }).catch(() => {});
  return box;
}

function below() {
  const plan = (k, main) => { const [name, price, trial] = T.plans[k].map((s) => fmt(s)); return el('div', { class: 'plan' + (main ? ' main' : '') }, el('span', {}, name), el('b', {}, price), el('em', {}, trial)); };
  const principles = PAGES.principles?.live && el('p', { class: 'under left' }, el('a', { class: 'plain', href: here(PAGES.principles.url) }, T.principles));
  return [
    el('section', { class: 'sec', id: 'how' }, el('h2', {}, T.howH),
      el('ol', { class: 'steps' }, T.how.map(([t, d], i) => el('li', {}, el('i', { 'aria-hidden': 'true' }, String(i + 1)), el('div', {}, el('b', {}, t), el('p', {}, fmt(d))))))),
    el('section', { class: 'sec' }, el('h2', {}, T.seesH), el('p', { class: 'body' }, T.sees), chips(T.nos), principles),
    el('section', { class: 'sec' }, el('h2', {}, T.plansH),
      el('div', { class: 'plans' }, plan('year', true), plan('commit'), plan('month')),
      el('p', { class: 'fine' }, T.plansNote), family(),
      el('h3', {}, T.freeH), el('ul', { class: 'list' }, T.free.map((t) => el('li', {}, check(), fmt(t))))),
    el('section', { class: 'sec' }, el('h2', {}, T.faqH),
      T.faq.map((f, i) => el('details', { class: 'faq', ontoggle: (e) => e.target.open && track('faq_open', { n: i + 1 }) }, el('summary', {}, f.q), el('p', {}, fmt(f.a))))),
    el('section', { class: 'sec end' }, el('h2', {}, T.endH), el('p', { class: 'body' }, T.endSub), el('div', { class: 'acts' }, buttons('end'))),
    el('footer', { class: 'links' },
      el('a', { href: CONFIG.legal.privacy + '?lang=' + lang }, T.foot.privacy), ' · ', el('a', { href: CONFIG.legal.terms + '?lang=' + lang }, T.foot.terms),
      CONFIG.legal.impressum && [' · ', el('a', { href: CONFIG.legal.impressum }, T.foot.impressum)],
      ' · ', el('a', { href: here('./') }, T.home), ' · ', el('a', { href: here('test/') }, T.longQuiz),
      el('br'), el('a', { href: 'mailto:' + CONFIG.supportEmail }, CONFIG.supportEmail)),
  ];
}

// The store button follows on the phone while neither of the page's own buttons is on the screen.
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

function landing(top) {
  const main = el('main', { class: 'lp' }, brand(), top, hero(), below());
  // dock() is null on a computer; replaceChildren(null) would print the word "null" under the page.
  root.replaceChildren(...[main, dock(main)].filter(Boolean));
  window.scrollTo(0, 0);
  // How far people get: one event when the part under the first screen is reached.
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { track('how_shown', {}, { once: true }); io.disconnect(); } });
    io.observe(document.getElementById('how'));
  }
}

// ---- the short quiz: 11 questions (owner 11.12.2026: 10–12 questions that tell us who buys: the child's
// device, screen hours, what takes the time, the hard moment, what was tried, movement, children, how soon).
// The answers go to analytics with their names. ----
const QUIZ = [
  { id: 'age', icons: ['🧸', '🎒', '🎧', '🧑'] },
  { id: 'device', icons: ['🍏', '🤖', '🏠', '⏳'] },
  { id: 'hours', icons: ['🕐', '🕑', '🕓', '🕗'] },
  { id: 'content', icons: ['▶️', '🎮', '💬', '🔀'] },
  { id: 'hard', icons: ['🌅', '🏫', '🌙', '📅'] },
  { id: 'timesup', icons: ['🙂', '🙏', '🗣️', '🌩️'] },
  { id: 'tried', icons: ['🆕', '⚙️', '📲', '📝'] },
  { id: 'active', icons: ['⚽', '🚶', '🛋️', '💤'] },
  { id: 'kids', icons: ['1️⃣', '2️⃣', '3️⃣'] },
  { id: 'goal', icons: ['🕊️', '🏃', '⏱️', '🌱'] },
  { id: 'when', icons: ['🔥', '📆', '👀'] },
];
const valid = (a) => a.every((v, i) => i < QUIZ.length && Number.isInteger(v) && v >= 0 && v < QUIZ[i].icons.length);
let answers = /^\d{0,11}$/.test(params.get('a') || '') ? [...(params.get('a') || '')].map(Number) : [];
if (!valid(answers)) answers = [];

function keep() {
  const p = new URLSearchParams(location.search);
  answers.length ? p.set('a', answers.join('')) : p.delete('a');
  const qs = p.toString();
  history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
}

function question(i) {
  const t = T.quiz.q[i];
  let locked = false;
  const main = el('main', { class: 'lp quiz' }, brand(true),
    el('p', { class: 'eyebrow' }, T.quiz.label),
    el('div', { class: 'bar', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': QUIZ.length, 'aria-valuenow': i }, el('i', { style: `width:${((i + 1) / QUIZ.length) * 100}%` })),
    el('h1', { class: 'q' }, t.t),
    el('div', { class: 'opts' }, t.a.map((text, n) => {
      const b = el('button', { class: 'opt', type: 'button', onclick: () => {
        if (locked) return; locked = true;
        b.classList.add('on');
        if (i === 0) track('quiz_start', {}, { once: true });
        answers = answers.slice(0, i); answers.push(n); keep();
        track('quiz_answer', { q: i + 1, qid: QUIZ[i].id, a: n + 1 });
        setTimeout(show, 160);
      } }, el('span', { 'aria-hidden': 'true' }, QUIZ[i].icons[n]), text);
      return b;
    })),
    i > 0 && el('button', { class: 'back', type: 'button', onclick: () => { answers = answers.slice(0, i - 1); keep(); show(); } }, T.quiz.back),
    el('p', { class: 'fine center' }, T.quiz.disclaimer));
  root.replaceChildren(main);
  window.scrollTo(0, 0);
}

function mainTime(min) {
  const h = Math.floor(min / 60), m = min % 60, Q = T.quiz;
  return h === 0 ? fmt(Q.min, { m }) : m === 0 ? fmt(Q.hours, { h }) : fmt(Q.hoursMin, { h, m });
}

// The result (owner 11.12.2026: it was the whole landing page under a long plan, too much text): a headline
// for the family's goal, three numbers from the app (js/quiz.js: MAIN_TIME, CHILLIKI), at most four short
// lines from the answers, the store button and the gift. How it works, the plans and the questions wait
// behind one "more" line.
function result() {
  const [age, device, , content, hard, timesup, tried, active, kids, goal] = answers, Q = T.quiz;
  const tile = (big, text) => el('div', { class: 'tile' }, el('b', {}, big), el('span', {}, text));
  // Five short lines, the hard moment second; the device line is small print under them, the children's stands with the price.
  const lines = [Q.rStop[timesup], hard === 0 && FEATURES.v1011 === true ? Q.rMorning : Q.rHard[hard], Q.rContent[content], Q.rActive[active], Q.rTried[tried]];
  const rest = below(); // how, sees, plans, faq, end, footer
  const main = el('main', { class: 'lp' }, brand(true),
    el('section', { class: 'res' },
      el('h1', {}, Q.head[goal]),
      el('div', { class: 'tiles' },
        tile(mainTime(MAIN_TIME[age]), Q.tMain),
        tile(String(age === 0 ? CHILLIKI.allowanceSmall : CHILLIKI.allowance), Q.tAllow),
        tile((lang === 'ar' ? '\u200e' : '') + '+' + CHILLIKI.perAction, Q.tEarn)),
      el('ul', { class: 'list' }, lines.map((t) => el('li', {}, check(), t))),
      el('p', { class: 'fine' }, fmt(device === 3 && FEATURES.v1011 === true ? Q.rVisit : Q.rDevice[device]), ' ', Q.note, age === 0 && [' ', Q.small])),
    el('section', { class: 'hero' },
      el('div', { class: 'acts', id: 'acts' }, buttons('result')),
      gift(),
      el('p', { class: 'terms' }, fmt(T.terms), ' ', T.freeLine, kids > 0 && [' ', Q.rKids])),
    el('details', { class: 'more', ontoggle: (e) => e.target.open && track('more_open') }, el('summary', {}, Q.more), rest.slice(0, 4)),
    rest[5]);
  root.replaceChildren(...[main, dock(main)].filter(Boolean));
  window.scrollTo(0, 0);
}

// The quiz's gift, as in the long quiz (owner 11.12.2026): the store code for more free days on the monthly
// plan (CONFIG.quizCode, MOVE7). The button opens the store's own redeem sheet with the code filled in;
// the code is also shown to copy. Hidden outside the code's dates.
function gift() {
  let which = (mine ? [mine] : ['ios', 'android']).filter((s) => codeUrl(s));
  // A plan's code and the quiz code are never shown side by side under one title.
  if (which.some(planCode)) which = which.filter(planCode);
  if (!which.length) return null;
  const C = T.quiz.code, c = planCode(which[0]) || CONFIG.quizCode, v = { ...vars, code: c.code, codeDays: c.days };
  const copy = el('button', { class: 'copy', type: 'button', onclick: async () => {
    try { await navigator.clipboard.writeText(c.code); copy.textContent = C.copied; } catch { /* the code stays visible */ }
    track('promo_copy', { via: 'quiz3' });
  } }, C.copy);
  return el('div', { class: 'gift', id: 'gift' },
    el('h3', {}, fmt(C.h, v)),
    el('div', { class: 'code' }, el('b', {}, c.code), copy),
    el('p', { class: 'fine' }, fmt(planCode(which[0]) ? C.bodyPlan[PLAN] : C.body, v), ' ', fmt(C.plain, v)),
    el('p', { class: 'under' }, which.map((s, n) => [n > 0 && ' · ', el('a', { class: 'plain', href: codeUrl(s), rel: 'noopener',
      onclick: () => track('promo_click', { store: s, via: 'quiz3' + (PLAN ? '_' + PLAN : '') }) }, s === 'ios' ? C.ios : C.android)])));
}

function show() {
  if (PAGE === 'go') return landing();
  if (answers.length < QUIZ.length) return question(answers.length);
  const named = Object.fromEntries(QUIZ.map((q, i) => [q.id, answers[i] + 1]));
  track('quiz_complete', { answers: answers.join(''), ...named }, { once: true });
  result();
  track('result_shown', {}, { once: true });
}

function askConsent(done) {
  const bar = el('div', { class: 'cookie' }, el('p', {}, T.cookie.text),
    el('button', { type: 'button', onclick: () => { bar.remove(); done(true); } }, T.cookie.yes),
    el('button', { type: 'button', class: 'ghost', onclick: () => { bar.remove(); done(false); } }, T.cookie.no));
  document.body.append(bar); // shown above the page by CSS (order:-1): nothing is covered
}

async function start() {
  const D = await import(`./i18n/land-${lang}.js`);
  T = D.default;
  note = FEATURES.v1011 !== true && !E.android && D.APP_NOTE; // Google Play has Arabic since 112
  // Only now: go.html shows its English lines until this moment, and they must not turn round before they are replaced.
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = PAGE === 'quiz3' ? T.quiz.title : T.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', T.desc);
  const device = E.ios ? 'ios' : E.android ? 'android' : 'desktop';
  initAnalytics({ site: 'chill-move-' + PAGE, ...marks.utm, lang, device, in_app: E.inApp }, lang, askConsent);
  track('open', {}, { once: true });
  show();
}
start();
