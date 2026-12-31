import { CONFIG } from './config.js';
import { pickLang as detectLang } from './lang.js';
// Not imported: a browser may still hold an older lang.js for a few minutes.
const SAVED_KEY = 'cm_lang2';
import { QUESTIONS, MID_AFTER, HOW_AFTER, CHILLIKI, score, isComplete, encode, decode, promoUrl } from './quiz.js';
import { detect } from './env.js';
import { initAnalytics, track, needsConsent } from './analytics.js';
import { offerVars } from './offer.js';
import { storeLink, readMarks, consentGiven } from './storelink.js';
import { FEATURES } from './features.js';
import { familyList } from './full.js';
import en from './i18n/en.js';
import de from './i18n/de.js';
import uk from './i18n/uk.js';
import ru from './i18n/ru.js';
import fr from './i18n/fr.js';
import ar from './i18n/ar.js';
import { APP_NOTE } from './i18n/land-ar.js';

const DICT = { en, de, uk, ru, fr, ar };
// Russian (owner 17.12.2026, as in the app): not in the switcher, never saved; a device set to Russian gets it.
const root = document.getElementById('app');
const params = new URLSearchParams(location.search);
const E = detect();

const ls = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};

function pickLang() {
  const r = detectLang([...CONFIG.langs, ...(CONFIG.autoLangs || [])], params, ls.get(SAVED_KEY));
  if (r.save) ls.set(SAVED_KEY, r.lang);
  return r.lang;
}
const lang = pickLang();
const T = DICT[lang];
const pubLang = (CONFIG.shotLangs || ['en', 'de', 'uk']).includes(lang) ? lang : 'en'; // store screenshots exist only in public languages
document.documentElement.lang = lang;
document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
// The unseen left-to-right mark keeps a sign on its side of the number in a right-to-left line (+10, not 10+).
const LRM = lang === 'ar' ? '\u200e' : '';
document.title = T.title;

const fmt = (s, v = {}) => s.replace(/\{(\w+)\}/g, (_, k) => (v[k] ?? ''));
function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') n.className = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) n.setAttribute(k, v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) n.append(c);
  return n;
}

// ---- state ----
let answers = decode(params.get('s') ?? ls.get('cm_answers2') ?? '');
let started = answers.length > 0;
const seen = { [MID_AFTER]: answers.length > MID_AFTER, [HOW_AFTER]: answers.length > HOW_AFTER }; // screens between questions
let loaded = isComplete(answers); // a full link opens the result at once

function save() {
  ls.set('cm_answers2', encode(answers));
  const p = new URLSearchParams(location.search);
  answers.length ? p.set('s', encode(answers)) : p.delete('s');
  const qs = p.toString();
  history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
}

const marks = readMarks(params); // UTM tags and the ad network's click identifier, for the store link
const utm = marks.utm;
const device = E.ios ? 'ios' : E.android ? 'android' : 'desktop';
// Prices and trial days: js/offer.js (owner 10.12.2026).
const trialVars = { ...offerVars(lang), v: CONFIG.minIos, webYear: CONFIG.webPay.year, webDays: CONFIG.webPay.trialDays ?? '',
  code: CONFIG.quizCode.code, codeDays: CONFIG.quizCode.days };

// ---- shared pieces ----
const brand = () => el('div', { class: 'brand' }, el('img', { src: 'img/icon.png', alt: '', width: 32, height: 32 }), CONFIG.name);
function footer() {
  const l = (href, text) => el('a', { href, rel: 'noopener' }, text);
  // The other public languages; the page keeps its place in the test.
  const others = CONFIG.langs.filter((x) => x !== lang).map((x) => {
    const p = new URLSearchParams(location.search); p.set('lang', x); p.set('pick', '1');
    return [' · ', el('a', { href: '?' + p.toString(), lang: x }, CONFIG.langNames[x])];
  });
  return el('footer', { class: 'links' },
    l(CONFIG.legal.privacy + '?lang=' + lang, T.foot.privacy), ' · ', l(CONFIG.legal.terms + '?lang=' + lang, T.foot.terms),
    CONFIG.legal.impressum && [' · ', l(CONFIG.legal.impressum, T.foot.impressum)],
    ...others.flat());
}
function screen(cls, body, foot) {
  root.replaceChildren(el('main', { class: 'screen ' + cls }, el('div', { class: 'pad' }, body), foot && el('div', { class: 'foot' }, foot)));
  window.scrollTo(0, 0);
}

// ---- screens ----
let heroTimer;
// The first screen shows the idea in one glance: what the child says, and the calm answer with Chilliki.
function hero() {
  const kid = el('p', { class: 'bub kid' }), app = el('p', { class: 'bub app' });
  const box = el('div', { class: 'bubs', 'aria-live': 'off' }, kid, app);
  let i = 0;
  const put = () => {
    const x = T.land.says[i % T.land.says.length];
    kid.textContent = x.kid; app.textContent = x.app;
    box.classList.remove('go'); void box.offsetWidth; box.classList.add('go');
    i++;
  };
  put();
  clearInterval(heroTimer);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) heroTimer = setInterval(put, 3400);
  return el('div', { class: 'hero' }, box, el('div', { class: 'mascot', 'aria-hidden': 'true' }));
}

function landing() {
  const old = E.iosVersion && E.iosVersion < CONFIG.minIos;
  const icons = ['🧭', '📋', '💬'];
  screen('land', [
    brand(), hero(),
    el('h1', {}, T.land.h),
    el('p', { class: 'body' }, fmt(T.land.sub, { n: QUESTIONS.length })),
    el('ul', { class: 'gets' }, T.land.gets.map((t, n) => el('li', {}, el('span', { 'aria-hidden': 'true' }, icons[n]), t))),
    old && el('p', { class: 'note' }, fmt(T.land.oldIos, trialVars)),
  ], [
    el('button', { class: 'btn', onclick: () => { started = true; track('quiz_start', {}, { once: true }); show(); } }, T.land.cta + ' · ' + T.land.time),
    el('p', { class: 'small' }, T.land.under),
    el('p', { class: 'tiny' }, T.land.trust),
    footer(),
  ]);
}

function progress(i) {
  return el('div', { class: 'bar', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': QUESTIONS.length, 'aria-valuenow': i },
    el('i', { style: `width:${Math.max(4, (i / QUESTIONS.length) * 100)}%` }));
}

function back() {
  if (answers.length === 0) started = false;
  else { answers.pop(); for (const k of [MID_AFTER, HOW_AFTER]) if (answers.length < k) seen[k] = false; }
  save(); show();
}

function question(i) {
  clearInterval(heroTimer);
  const q = QUESTIONS[i];
  const t = T.q[i];
  let locked = false;
  screen('quiz', [
    brand(), progress(i),
    el('h2', {}, t.t),
    el('div', { class: 'opts' }, t.a.map((text, n) => {
      const b = el('button', { class: 'opt', onclick: () => {
        if (locked) return; locked = true;
        b.classList.add('on');
        answers = answers.slice(0, i); answers.push(n); save();
        track('quiz_answer', { q: i + 1, qid: q.id, a: n + 1 });
        setTimeout(show, 180);
      } }, el('span', { 'aria-hidden': 'true' }, q.icons[n]), text);
      return b;
    })),
  ], el('button', { class: 'back', onclick: back }, T.back));
}

function between(k, body, cls = '') {
  screen('quiz ' + cls, [brand(), progress(k), ...body], [
    el('button', { class: 'btn', onclick: () => { seen[k] = true; show(); } }, T.next),
    el('button', { class: 'back', onclick: back }, T.back),
  ]);
}

function mid() {
  const row = (k, qi) => el('div', { class: 'rule' }, el('span', {}, T.mid[k]), el('b', {}, T.q[qi].a[answers[qi]]));
  between(MID_AFTER, [
    el('h2', {}, T.mid.h),
    el('div', { class: 'card' }, row('screen', 1), row('argue', 2), row('ask', 5)),
    el('p', { class: 'body' }, T.mid.text),
  ]);
}

const steps = (items) => el('ol', { class: 'steps' }, items.map((x, i) =>
  el('li', {}, el('i', { 'aria-hidden': 'true' }, String(i + 1)), el('div', {}, el('b', {}, x.t), el('p', {}, x.d)))));

// How Chilliki work, with the numbers for the child's age.
function how() {
  const small = answers[0] === 0;
  const v = { allowance: small ? CHILLIKI.allowanceSmall : CHILLIKI.allowance, perAction: CHILLIKI.perAction, perDay: CHILLIKI.perDay, block: CHILLIKI.block };
  const items = T.how.steps.map((x, i) => ({ t: x.t, d: fmt(i === 2 && small ? T.how.spendSmall : x.d, v) }));
  between(HOW_AFTER, [
    el('h2', {}, T.how.h),
    el('p', { class: 'body' }, T.how.sub),
    steps(items),
    el('p', { class: 'note' }, T.how.note),
  ], 'how');
  track('how_shown', {}, { once: true });
}

function loading() {
  screen('load', [el('div', { class: 'spinner', role: 'status' }), el('p', { class: 'body center' }, T.load)]);
  setTimeout(() => { loaded = true; show(); }, 3000);
}

function mainTime(min) {
  const h = Math.floor(min / 60), m = min % 60;
  return h === 0 ? fmt(T.res.min, { m }) : m === 0 ? fmt(T.res.hours, { h }) : fmt(T.res.hoursMin, { h, m });
}

const STORE_ICON = {
  ios: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.2 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.5-3.9zM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z"/></svg>',
  android: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 3.6v16.8c0 .8.9 1.3 1.6.9l13.6-8.4c.6-.4.6-1.4 0-1.8L6.6 2.7C5.9 2.3 5 2.8 5 3.6z"/></svg>',
};
const storeIcon = (s) => { const i = el('span', { class: 'ico', 'aria-hidden': 'true' }); i.innerHTML = STORE_ICON[s]; return i; };

function storeButtons() {
  const which = E.ios ? ['ios'] : E.android ? ['android'] : ['ios', 'android'];
  return which.map((s) => {
    // The link is built again at the tap: by then the visitor may have answered the cookie banner.
    const link = () => storeLink(s, CONFIG, { ...marks, page: 'quiz', consent: consentGiven(needsConsent, lang) });
    const url = CONFIG.trial.trialConfirmed ? link() : null;
    if (!url) {
      return el('button', { class: 'btn soon store', onclick: () => track('store_soon_click', { store: s }) }, storeIcon(s), s === 'ios' ? T.fin.soonIos : T.fin.soonAndroid);
    }
    const a = el('a', { class: 'btn store', href: url, rel: 'noopener', onclick: () => {
      a.href = link();
      a.classList.add('busy');
      track('store_click', { store: s, via: params.get('from') === 'qr' ? 'qr' : 'button' });
      setTimeout(() => a.classList.remove('busy'), 4000);
    } }, storeIcon(s), s === 'ios' ? T.fin.ios : T.fin.android);
    return a;
  });
}

// The test's gift (owner 04.12.2026): a store code for 7 free days instead of 3. The button opens the
// store's own redeem sheet with the code filled in; the code is also shown to copy by hand.
function codeBlock() {
  const which = (E.ios ? ['ios'] : E.android ? ['android'] : ['ios', 'android']).filter((s) => promoUrl(s, CONFIG));
  if (!which.length) return null;
  const C = T.fin.code;
  const copy = el('button', { class: 'copy', onclick: async () => {
    try { await navigator.clipboard.writeText(CONFIG.quizCode.code); copy.textContent = C.copied; } catch { /* the code stays visible */ }
    track('promo_copy', { via: 'result' });
  } }, C.copy);
  return el('div', { class: 'card promo' },
    el('h3', {}, fmt(C.h, trialVars)),
    el('div', { class: 'code' }, el('b', {}, CONFIG.quizCode.code), copy),
    el('p', { class: 'body' }, fmt(C.body, trialVars)),
    which.map((s) => el('a', { class: 'btn store', href: promoUrl(s, CONFIG), rel: 'noopener',
      onclick: () => track('promo_click', { store: s, via: 'result' }) }, storeIcon(s), s === 'ios' ? C.ios : C.android)));
}

function result() {
  clearInterval(heroTimer);
  const r = score(answers);
  const P = T.res.profiles[r.profile];
  const p = r.plan;
  const reward = T.res.rewards[p.reward];
  const task = T.res.tasks[p.task];
  const n = CHILLIKI.perAction;

  // The plan as four tiles: a number and a few words each.
  const tile = (icon, big, text) => el('div', { class: 'tile' }, icon === '🪙' ? el('img', { class: 'coin', src: 'img/coin-2.webp', alt: '', width: 24, height: 24 }) : el('span', { 'aria-hidden': 'true' }, icon), el('b', big.length > 8 ? { class: 'long' } : {}, big), el('p', {}, text));
  const plan = el('div', { class: 'tiles' },
    tile('⏱️', mainTime(p.mainMin), T.res.tMain),
    tile('🪙', String(p.allowance), T.res.tAllow),
    tile('🏃', LRM + '+' + n, T.res.tEarn),
    tile('🎁', String(p.price), fmt(T.res.tReward, { name: reward })));

  const part = (num, label) => el('div', {}, el('b', {}, String(num)), el('span', {}, label));
  const week = el('div', { class: 'card' }, el('h3', {}, T.res.weekH),
    el('div', { class: 'sum' },
      part(p.allowance, T.res.weekA), el('em', {}, '+'),
      part(p.week.earned, fmt(T.res.weekE, { m: CHILLIKI.exampleMissions })), el('em', {}, '='),
      part(p.week.total, T.res.weekT)),
    el('p', { class: 'body' }, fmt(p.week.left >= 0 ? T.res.weekEnough : T.res.weekShort, { name: reward, left: Math.abs(p.week.left) })));

  const say = (x) => el('div', { class: 'talk' },
    el('p', { class: 'was' }, el('span', {}, T.res.talkBefore), x.b),
    el('p', { class: 'now' }, el('span', {}, T.res.talkAfter), fmt(x.a, { n: x === T.res.talk.chore ? n : CHILLIKI.block, name: reward, p: p.price, task })));
  const talk = el('div', { class: 'card' }, el('h3', {}, T.res.talkH),
    say(p.minutes ? T.res.talk.time : T.res.talk.timeSmall),
    el('details', { class: 'more' }, el('summary', {}, T.res.moreTalk), say(T.res.talk.want), say(T.res.talk.chore)));

  const about = el('details', { class: 'card faq' }, el('summary', {}, T.res.aboutChild),
    el('h3', { class: 'sub' }, T.res.strengthsH), el('ul', { class: 'checks' }, r.strengths.map((k) => el('li', {}, T.res.strengths[k]))),
    el('h3', { class: 'sub' }, T.res.growthH), el('ul', {}, r.growth.map((k) => el('li', {}, T.res.growth[k]))));
  const start = el('details', { class: 'card faq' }, el('summary', {}, T.res.startH), steps(T.res.start));

  const rate = el('div', { class: 'rate' }, [1, 2, 3, 4, 5].map((v) => el('button', { 'aria-label': String(v), onclick: () => {
    rate.querySelectorAll('button').forEach((b, i) => b.classList.toggle('on', i < v));
    rateNote.textContent = T.res.rateThanks;
    track('result_rating', { n: v });
  } }, String(v))));
  const rateNote = el('p', { class: 'tiny' }, `1 — ${T.res.rateLow} · 5 — ${T.res.rateHigh}`);

  // The download block: one headline, three points, the price line, the button. The rest is folded.
  const promo = codeBlock();
  const inside = familyList(lang); // the same list as on the home page
  const final = el('section', { class: 'final', id: 'final' },
    el('h2', {}, T.fin.h),
    el('p', { class: 'trial' }, el('span', { class: 'chip' }, fmt(promo ? T.fin.code.chip : T.fin.chip, trialVars)), ' ', T.fin.family),
    el('ul', { class: 'checks plain' }, T.fin.points.map((t) => el('li', {}, t))),
    promo,
    storeButtons(),
    // The App Store version has no Arabic until 1.0.11.
    lang === 'ar' && FEATURES.v1011 !== true && !E.android && el('p', { class: 'small' }, APP_NOTE),
    el('p', { class: 'terms' }, fmt(promo ? T.fin.code.terms : T.fin.terms, trialVars)),
    // With the code the line above is the monthly plan with its {codeDays} days: here both plans without the code.
    el('p', { class: 'small' }, fmt((promo ? T.fin.code.plain : T.fin.monthly) + ' ' + T.fin.small, trialVars)),
    el('details', { class: 'card faq' }, el('summary', {}, inside.h), el('ul', { class: 'checks plain' }, inside.list.map((t) => el('li', {}, t)))),
    // The same plan paid on the website, cheaper than in the stores.
    CONFIG.webPay.live && el('div', { class: 'card web' },
      el('h3', {}, fmt(T.fin.web.title, trialVars)),
      el('a', { class: 'btn', href: CONFIG.webPay.url, rel: 'noopener', onclick: () => track('web_pay_click', { via: 'result' }) }, T.fin.web.cta),
      el('p', { class: 'small' }, fmt(T.fin.web.note, trialVars))),
    E.desktop && el('p', { class: 'small' }, T.fin.desktop),
    el('h3', { class: 'faqh' }, T.fin.faqH),
    T.fin.faq.map((f) => el('details', { class: 'card faq' }, el('summary', {}, f.q), el('p', { class: 'body' }, fmt(f.a, trialVars)))),
  );

  const sticky = el('div', { class: 'sticky' }, el('button', { class: 'btn', onclick: () => final.scrollIntoView({ behavior: 'smooth' }) }, T.res.sticky));

  root.replaceChildren(el('main', { class: 'screen result' }, el('div', { class: 'pad' },
    brand(),
    el('p', { class: 'label' }, T.res.label),
    el('h1', {}, P.name),
    el('p', { class: 'body' }, P.d),
    // The rating sits right under the profile: at the bottom nobody reached it (owner 02.12.2026).
    el('div', { class: 'card center ratebox' }, el('h3', {}, T.res.rateH), rate, rateNote),
    el('h3', { class: 'faqh' }, T.res.planH),
    plan,
    el('p', { class: 'tiny left' }, T.res.planNote),
    week, talk, about, start,
    el('div', { class: 'shots' }, ['v4-1-choice', 'v4-2-move', 'v4-3-limit'].map((v) => el('img', { src: `img/store-${pubLang}-${v}.jpg`, alt: '', loading: 'lazy', width: 414, height: 900 }))),
    final,
    el('p', { class: 'tiny' }, T.res.disclaimer),
    footer(),
  ), sticky));
  window.scrollTo(0, 0);
  track('result_shown', {}, { once: true });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => {
      const on = es[0].isIntersecting;
      sticky.classList.toggle('hide', on);
      if (on) track('trial_shown', {}, { once: true });
    }, { threshold: 0.05 }).observe(final);
  }
}

function show() {
  if (!started) return landing();
  if (!isComplete(answers)) {
    if (answers.length === MID_AFTER && !seen[MID_AFTER]) return mid();
    if (answers.length === HOW_AFTER && !seen[HOW_AFTER]) return how();
    return question(answers.length);
  }
  if (!loaded) { track('quiz_complete', { answers: encode(answers), profile: score(answers).profile }, { once: true }); return loading(); }
  result();
}

function askConsent(done) {
  const bar = el('div', { class: 'cookie' }, el('p', {}, T.cookie.text),
    el('button', { onclick: () => { bar.remove(); done(true); } }, T.cookie.yes),
    el('button', { class: 'ghost', onclick: () => { bar.remove(); done(false); } }, T.cookie.no));
  document.body.append(bar);
}

initAnalytics({ ...utm, lang, device, in_app: E.inApp }, lang, askConsent);
track('open', {}, { once: true });
show();
