// The page give.html (owner 17.12.2026, changed 18.12.2026): a child gave Chilliki to a good cause, a parent adds
// real help of their own. The way: the door (a link from the app with a one-time token after '#', or an
// 8-character code) → the Chilliki by cause → one cause and a sum in dollars → monobank's payment page of
// the invoice, in this same tab → back here («?back=<code>») → «paid» from the server.
// Server calls: js/give-api.js (one address). Words and small rules: js/give-text.js. Styles: css/land.css
// and the page's own lines.
//
// What this page must never do: load anything from another site, count visits, put anything about the
// family into the address bar, keep the code from the app anywhere. The token lives in this tab's memory;
// from the tap on «Go to payment» until the payment ends it is also kept for this tab alone (`kept` below),
// because the payment page takes the tab and sends the parent back to a freshly loaded page. The token and
// the return code leave the address bar in js/give-hash.js, before this script is even fetched.
import { CONFIG } from './config.js';
import { pickLang } from './lang.js';
import { FEATURES } from './features.js';
import { TEXT as MISSION } from './mission.js';
import { createApi, CAUSES, CODE_ALPHABET, kopAtRate } from './give-api.js';
import { TEXT, AR_APP_IN_ENGLISH, ICONS, LANG_LABEL, POLL_MS, LATE_MS, MAX_MS, normCode, tokenFromHash, parseAmount, amountOk, hintRates, usd, uahText, rateText, fmtInt, claimNote } from './give-text.js';
import { bars, barAttrs, fillStyle, goalsFor } from './give-bars.js';

const SAVED_KEY = 'cm_lang2'; // the same key as the other pages; set only by the language switcher
const ASSETS = new URL('..', import.meta.url); // the folder that holds js/, img/, css/
const img = (name) => new URL('img/' + name, ASSETS).href;
const root = document.getElementById('app');
const params = new URLSearchParams(location.search);
const api = createApi();
// Only with the demo answers: ?speed=40 makes the two minutes of waiting three seconds.
const speed = api.demo ? Math.max(1, Number(params.get('speed')) || 1) : 1;

// The token came with the link and is already gone from the address bar (js/give-hash.js). So is the code
// with which monobank's page sent the parent back.
const token0 = tokenFromHash(window.__cmGiveHash || '');
const back0 = /^cm-[a-z0-9]{6}$/.test(window.__cmGiveBack || '');
try { delete window.__cmGiveHash; delete window.__cmGiveBack; } catch { window.__cmGiveHash = ''; window.__cmGiveBack = ''; }

// A payment started in this tab: the token, the payment's id and the page's language, for this tab alone
// (sessionStorage: gone with the tab, sent nowhere). Written on the tap on «Go to payment», read when the
// page is loaded again (monobank's page sent the parent back, or the tab was reloaded), removed when the
// payment ends or the parent leaves it. Older than two hours it is not read: the server no longer answers
// for that token then.
const PAY_KEY = 'cm_give_pay';
const KEEP_MS = 2 * 60 * 60 * 1000;
const kept = {
  get() {
    try {
      const v = JSON.parse(sessionStorage.getItem(PAY_KEY) || 'null');
      return v && typeof v.token === 'string' && typeof v.id === 'string' && Date.now() - v.at < KEEP_MS ? v : null;
    } catch { return null; }
  },
  set(v) { try { sessionStorage.setItem(PAY_KEY, JSON.stringify({ ...v, at: Date.now() })); } catch { /* private mode: the page works, only the way back is lost */ } },
  clear() { try { sessionStorage.removeItem(PAY_KEY); } catch { /* nothing was kept */ } },
};

const ls = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};
// Russian comes only from a device set to Russian (CONFIG.autoLangs); the switcher shows CONFIG.langs.
const picked = pickLang([...CONFIG.langs, ...(CONFIG.autoLangs || [])], params, ls.get(SAVED_KEY));
if (picked.save) ls.set(SAVED_KEY, picked.lang);
let lang = picked.lang;
// Back from the payment page the address names no language: the page speaks the one the payment was started in.
const keptLang = kept.get()?.lang;
if (keptLang && TEXT[keptLang] && !params.get('lang')) lang = keptLang;
let T = TEXT[lang] || TEXT.en;

function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') n.className = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) n.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat(3)) if (c != null && c !== false) n.append(c);
  return n;
}
const coin = () => el('img', { class: 'c', src: img('coin-2.webp'), alt: '', width: 20, height: 20 });
const causeTitle = (c) => (MISSION[lang] || MISSION.en).give.causes[CAUSES.indexOf(c)][0];

// Everything the page knows. Sums are in cents. `fam` is the server's answer to «open»: the family's Chilliki
// by cause, the limits and the rate. `gone` says how a payment ended without «paid»: 'gone', 'failed', 'returned'.
const S = {
  view: 'load',
  token: null, fam: null,
  code: '', codeErr: '', busy: false, lost: false,
  cause: null, hint: null, own: '', err: '',
  intent: null, sum: 0, chiliki: 0, went: false, returned: false, waiting: false, late: false, stopped: false, gone: false, demoNote: false,
  claim: null, done: null, retry: null, paidBefore: false,
};
let run = 0; // grows when a payment is left: answers of an older one are dropped
const FRESH = { cause: null, hint: null, own: '', err: '', intent: null, claim: null, went: false, returned: false, waiting: false, late: false, stopped: false, gone: false, demoNote: false };

// How much has been collected for each cause (the public counter, the same numbers as on mission.html): asked
// once, quietly, and only when the exchange is out. When the answer does not come the causes show no sum.
let collected = null;
let drawn = false; // the bars grow once, on the first view with them; later views of the list show them still
if (FEATURES.giving === true || api.demo) {
  api.publicStats().then((d) => { collected = d.causes; if (S.view === 'causes') render(); }).catch(() => { /* no counter */ });
}

function show(view, more = {}) {
  Object.assign(S, more, { view, busy: false });
  render();
  window.scrollTo(0, 0);
}

// ---- the door ----
async function load(token) {
  show('load');
  try {
    const fam = await api.open(token);
    // Owner 18.12.2026: payment in a couple of taps. A child gives to one cause, so most often only one cause
    // can be paid: it is chosen already, with the sum the app counts for its Chilliki, and one tap on «Pay»
    // goes to monobank's page. With several causes the parent picks one first.
    const ready = CAUSES.filter((c) => fam.causes[c].ready && fam.causes[c].left > 0);
    const one = ready.length === 1 ? ready[0] : null;
    show('causes', { token, fam, ...FRESH, cause: one, hint: one ? firstSum(fam, one) : null });
  } catch (e) { fail(e, () => load(token)); }
}
function fail(e, retry) {
  if (e?.code === 'expired') return show('expired', { token: null, fam: null, code: '', codeErr: '' });
  if (e?.code === 'off') return show('off');
  return show('net', { retry });
}
async function submitCode() {
  const code = normCode(S.code);
  if (!code) { S.codeErr = 'short'; return render(); }
  // A sign the app never uses: no need to spend one of the few tries the server allows in a minute.
  if ([...code].some((ch) => !CODE_ALPHABET.includes(ch))) { S.codeErr = 'bad'; return render(); }
  S.busy = true; S.codeErr = ''; render();
  try {
    const { token } = await api.redeem(code);
    S.code = ''; S.paidBefore = false; S.lost = false;
    await load(token);
  } catch (e) {
    if (e?.code === 'off') return show('off');
    S.busy = false;
    S.codeErr = e?.code === 'bad_code' ? 'bad' : e?.code === 'too_many' ? 'many' : 'net';
    render();
  }
}
const codeMsg = () => ({ short: T.enter.short, bad: T.enter.bad, many: T.enter.many, net: T.err.net }[S.codeErr] || '');

// `way`: how to get here from the app; left out where the page has just said it.
function codeForm(way = true) {
  const input = el('input', { class: 'inp code', id: 'code', type: 'text', dir: 'ltr', inputmode: 'text', autocomplete: 'off', autocapitalize: 'characters', autocorrect: 'off',
    spellcheck: 'false', maxlength: '12', value: S.code, 'aria-describedby': 'code-msg', oninput: (e) => { S.code = e.target.value; } });
  return el('form', { class: 'card', novalidate: true, onsubmit: (e) => { e.preventDefault(); submitCode(); } },
    way && el('p', { class: 'fine' }, T.enter.where),
    lang === 'ar' && FEATURES.v1011 !== true && el('p', { class: 'fine' }, AR_APP_IN_ENGLISH),
    el('label', { class: 'lab', for: 'code' }, T.enter.label),
    input,
    el('p', { class: 'msg', id: 'code-msg', role: 'alert' }, codeMsg()),
    el('button', { class: 'btn', type: 'submit', disabled: S.busy }, T.enter.btn));
}

// ---- the Chilliki by cause, then one cause and a sum ----
// The sum offered first: the one that matches the app's rate for these Chilliki, else the first one.
function firstSum(fam, c) {
  const h = hintRates(fam.causes[c].left, fam.causes[c].amounts, fam.rates, fam.minCents, fam.maxCents);
  return (h.find((x) => x.rate != null) || h[0])?.sum ?? null;
}
const left = (c) => S.fam.causes[c].left;
const open = (c) => S.fam.causes[c].ready && left(c) > 0;
const amount = () => (S.hint != null ? S.hint : parseAmount(S.own));
// «12 чиликов → ваша помощь $3 · Детям: спорт»: the child's part, then the parent's own.
const sumLine = (n, sum, c) => [el('span', { class: 'n' }, coin(), T.chiliki(n)), lang === 'ar' ? ' ← ' : ' → ', T.pick.help, ' ', el('b', {}, sum), ' · ', causeTitle(c)];

function causesView() {
  const any = CAUSES.some((c) => left(c) > 0);
  const can = CAUSES.some(open);
  // The bars (js/give-bars.js): what is left to each cause's goal (owner 30.12.2026).
  const by = (k) => Object.fromEntries(CAUSES.map((c) => [c, collected[c][k]]));
  const bs = collected && bars(by('receivedCents'), lang, causeTitle, goalsFor(api.demo), by('passedCents'));
  // Once a sum has been passed on it stands in the row too: what is left belongs to the next goal, and without it
  // «$1,300 collected, $700 to go» would not add up.
  const handed = (c) => (collected[c].passedCents > 0 ? ' · ' + (MISSION[lang] || MISSION.en).stats.passed + ' ' + usd(collected[c].passedCents, lang) : '');
  const still = drawn;
  drawn ||= !!bs;
  const list = el('div', { class: 'causes' }, CAUSES.map((c) => {
    const n = left(c);
    // Under the name: how much has been collected for this cause by everybody («$0» while it is nothing; with a
    // goal «$1 · до цели осталось $999»), and the bar. Inside a button the bar is only drawn: the button's name already
    // says the cause and the sum.
    const bar = bs && el('span', { class: 'bar' + (bs[c].goal ? ' to-goal' : '') + (still ? ' still' : ''), ...barAttrs(bs[c], can) }, el('i', { style: fillStyle(bs[c]) }));
    const inside = [el('span', { class: 'ico', 'aria-hidden': 'true' }, ICONS[c]),
      el('b', {}, causeTitle(c), bs && el('small', {}, T.list.collected(bs[c].text) + handed(c)), bar),
      el('span', { class: 'n', 'aria-label': T.chiliki(n) }, coin(), fmtInt(n, lang))];
    return can
      ? el('button', { class: 'cause', type: 'button', disabled: !open(c), 'aria-pressed': String(S.cause === c), onclick: () => choose(c) }, inside)
      : el('div', { class: 'cause' + (n === 0 ? ' zero' : '') }, inside);
  }));
  // In small print: the goal, and that the money is passed on when it is reached (every goal is the same sum).
  const goal = bs && bs[CAUSES[0]].goal;
  const each = (MISSION[lang] || MISSION.en).stats.goalEach; // not there while a browser still holds an older mission.js
  const note = goal && each && CAUSES.every((c) => bs[c].goal === goal) && el('p', { class: 'fine', id: 'goal' }, each.replace('{g}', usd(goal, lang)));
  const pick = can && S.cause && open(S.cause) && pickView();
  const single = CAUSES.filter(open).length === 1;
  if (pick && single) return [pick, el('h2', {}, T.list.h), list, note];
  return [
    el('h2', {}, T.list.h),
    !any ? el('p', { class: 'lead' }, T.list.none) : can ? el('p', { class: 'lead' }, T.list.lead) : null,
    list,
    note,
    any && !can && el('p', { class: 'note' }, T.err.notReady),
    pick,
  ];
}
function choose(c) {
  if (S.cause === c) return;
  Object.assign(S, { cause: c, hint: null, own: '', err: '' });
  render();
  document.getElementById('pick')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
}
function pickView() {
  const { minCents, maxCents, rates, invoice } = S.fam;
  const n = left(S.cause);
  const total = el('p', { class: 'total', 'aria-live': 'polite' });
  // What monobank's page will show for this sum: hryvnias at the National Bank's rate (when the rate is known).
  const about = el('p', { class: 'fine' });
  const range = el('p', { class: 'fine', id: 'own-msg' }, T.pick.range(usd(minCents, lang), usd(maxCents, lang)));
  const go = el('button', { class: 'btn', type: 'button', onclick: start }, T.pick.btn);
  const own = el('input', { class: 'inp', id: 'own', type: 'text', inputmode: 'decimal', autocomplete: 'off', maxlength: '8', value: S.own, 'aria-describedby': 'own-msg',
    oninput: (e) => { S.own = e.target.value; S.hint = null; S.err = ''; fresh(); } });
  const hints = hintRates(n, S.fam.causes[S.cause].amounts, rates, minCents, maxCents).map(({ sum, rate, edge }) =>
    el('button', { class: 'rate', type: 'button', 'data-sum': sum, onclick: () => { S.hint = sum; S.own = ''; own.value = ''; S.err = ''; fresh(); } },
      el('b', {}, usd(sum, lang)), el('span', {}, rate != null ? T.pick.rate(usd(rate, lang)) : edge ? T.pick[edge] : '')));
  const msg = el('p', { class: 'msg', role: 'alert' });
  // The sum, the pressed hint and the button follow the choice without drawing the page again (the field keeps its focus).
  function fresh() {
    const a = amount(), ok = amountOk(a, minCents, maxCents);
    for (const b of hints) b.setAttribute('aria-pressed', String(Number(b.dataset.sum) === S.hint));
    total.replaceChildren(...(ok ? sumLine(n, usd(a, lang), S.cause) : []));
    about.textContent = ok && invoice.rate ? T.pick.about(uahText(kopAtRate(a, invoice.rate), lang)) : '';
    range.classList.toggle('bad', S.own.trim() !== '' && !ok);
    go.disabled = !ok || S.busy;
    msg.textContent = S.err ? ({ net: T.err.net, slow: T.err.slow, pay: T.err.payOff }[S.err] || T.err.intent) : '';
  }
  fresh();
  return el('section', { id: 'pick', class: 'pick' },
    el('h2', {}, T.pick.h),
    hints.length ? el('div', { class: 'rates' }, hints) : null,
    el('label', { class: 'lab own', for: 'own' }, T.pick.own),
    own, range,
    total, about,
    el('p', { class: 'fine' }, T.pick.mono),
    el('p', { class: 'fine' }, T.pick.where, ' ', el('a', { class: 'in', href: 'mission.html?lang=' + lang + '#give', target: '_blank', rel: 'noopener' }, T.pick.stats)),
    msg, go);
}
async function start() {
  const a = amount();
  if (!amountOk(a, S.fam.minCents, S.fam.maxCents) || S.busy) return;
  S.busy = true; S.err = ''; render();
  try {
    const intent = await api.intent(S.token, S.cause, a);
    run += 1;
    // Straight to monobank's page (Apple Pay, Google Pay, a card): no second «Go to payment» (owner 18.12.2026).
    if (intent.payUrl && !api.demo) {
      Object.assign(S, { ...FRESH, cause: S.cause, intent, sum: intent.amountCents || a, chiliki: intent.chiliki || left(S.cause), went: true });
      kept.set({ token: S.token, id: intent.id, lang });
      location.assign(intent.payUrl);
      return;
    }
    show('pay', { ...FRESH, cause: S.cause, intent, sum: intent.amountCents || a, chiliki: intent.chiliki || left(S.cause) });
  } catch (e) {
    if (e?.code === 'expired' || e?.code === 'off') return fail(e);
    // The Chilliki were exchanged meanwhile, or payments were closed: the page shows what is true now.
    if (e?.code === 'nothing' || e?.code === 'not_ready') return load(S.token);
    S.busy = false; S.err = e?.code === 'net' ? 'net' : e?.code === 'too_many' ? 'slow' : e?.code === 'pay_off' ? 'pay' : 'intent';
    render();
  }
}

// ---- the payment: monobank's page takes this tab; back here the page waits for the server's word ----
const poll = { timer: 0, since: 0, busy: false };
function stopPolling() { clearTimeout(poll.timer); poll.timer = 0; poll.since = 0; run += 1; }
function wait() {
  if (S.waiting) return;
  S.waiting = true; poll.since = Date.now();
  const mine = run;
  setTimeout(() => { if (mine === run && S.view === 'pay' && !S.late) { S.late = true; if (!S.claim) render(); } }, LATE_MS / speed);
  ask();
  render();
}
// «Paid»: the thanks, with the sum that was counted and the Chilliki this payment exchanged.
async function finish(st) {
  const done = { chiliki: st.chiliki || S.chiliki, cents: st.paidCents || S.sum, cause: st.cause || S.cause, more: false };
  run += 1;
  kept.clear();
  show('done', { done });
  // Whether other causes still have Chilliki: asked quietly, the button comes when the answer does.
  try { const fam = await api.open(S.token); S.fam = fam; done.more = CAUSES.some((c) => fam.causes[c].ready && fam.causes[c].left > 0); if (S.view === 'done') render(); } catch { /* the thanks stay */ }
}
// The payment ended without «paid»: the bank refused it, the money went back, or its hour passed.
function ended(st) {
  kept.clear();
  Object.assign(S, { gone: st.failed ? 'failed' : st.refunded ? 'returned' : 'gone', waiting: false, late: true });
  if (!S.claim) render();
}
async function ask(once = false) {
  if (poll.busy || S.view !== 'pay') return;
  const mine = run;
  clearTimeout(poll.timer);
  poll.busy = true;
  let st = null, err = null;
  try { st = await api.status(S.token, S.intent.id); } catch (e) { err = e; }
  poll.busy = false;
  if (mine !== run || S.view !== 'pay') return;
  // The link's token lives 30 minutes, the status of its own payment is readable for 90 more, a claim is taken
  // for 24 hours. So a parent who waits here is never thrown to «the link has expired»: when the server stops
  // answering for this token (or is switched off), the page stops asking and keeps the «I have paid» link.
  if (err?.code === 'expired' || err?.code === 'off') { S.stopped = true; S.late = true; if (!S.claim) render(); return; }
  if (err?.code === 'no_intent') st = { status: 'expired' };
  if (st?.status === 'paid') return finish(st);
  if (st?.status === 'expired') return ended(st);
  if (st?.payUrl) S.intent.payUrl = st.payUrl;
  if (once) return;
  // Still waiting (or the network blinked): ask again in five seconds, for fifteen minutes at most.
  if (Date.now() - poll.since >= MAX_MS / speed) { S.stopped = true; S.late = true; if (!S.claim) render(); return; }
  poll.timer = setTimeout(ask, POLL_MS / speed);
}
// The page was loaded again with a payment of this tab still open: monobank's page sent the parent back
// (coming back says nothing about the payment by itself), or the tab was reloaded. The server says where
// the payment stands. A fresh link from the app (`token`) is used when there is one: it reads the same payment.
async function resume(keep, token) {
  show('load');
  const t = token || keep.token;
  const away = () => { kept.clear(); return token ? load(token) : show('enter', { lost: true }); };
  let st;
  try { st = await api.status(t, keep.id); } catch (e) {
    if (e?.code === 'no_intent') return away();
    if (e?.code === 'expired') { kept.clear(); S.paidBefore = true; return fail(e); }
    if (e?.code === 'off') return show('off');
    return show('net', { retry: () => resume(keep, token) });
  }
  if (!st.cause) return away();
  run += 1;
  Object.assign(S, { ...FRESH, token: t, cause: st.cause, sum: st.amountCents, chiliki: st.chiliki, returned: true,
    intent: { id: keep.id, code: keep.id, payUrl: st.payUrl, invoice: st.invoice } });
  if (st.status === 'paid') return finish(st);
  if (st.status === 'expired') {
    // With a fresh link the parent is shown the Chilliki as they are now; without one, how the payment ended.
    if (token) { kept.clear(); return load(token); }
    show('pay');
    return ended(st);
  }
  show('pay');
  wait();
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible' || S.view !== 'pay' || S.gone || !S.went) return;
  // The parent looks at the page again after the tap on «Go to payment».
  if (!S.waiting && !S.stopped) wait(); else if (!S.stopped) ask();
});
// «Back» from monobank's page may bring this page out of the browser's memory exactly as it was left.
window.addEventListener('pageshow', (e) => {
  if (!e.persisted || S.view !== 'pay' || S.gone || !S.went) return;
  S.returned = true;
  if (!S.waiting && !S.stopped) wait(); else render();
});
// Back to the Chilliki. If the link has grown old meanwhile, the page that says so adds: no need to pay twice.
function leave() { stopPolling(); kept.clear(); S.paidBefore = S.waiting || S.stopped || S.late || S.returned; load(S.token); }

// The honest line before the pay button: monobank's page shows hryvnias at the National Bank of Ukraine's
// official rate (the exact sum and the rate are the invoice's own), and the card's bank converts once more.
function payNote() {
  const inv = S.intent.invoice;
  if (inv.currency === 'USD') return T.pay.usd;
  const first = inv.amount && inv.rate ? T.pay.uah(uahText(inv.amount, lang), rateText(inv.rate, lang), usd(100, lang)) : T.pay.uahPlain;
  return first + ' ' + T.pay.card;
}
function payView() {
  const it = S.intent;
  // A plain link the parent taps: the payment page opens in this tab and learns nothing about this page.
  const go = it.payUrl && el('a', { class: 'btn' + (S.returned ? ' ghost' : ''), href: it.payUrl, rel: 'noreferrer',
    onclick: (e) => {
      S.went = true;
      kept.set({ token: S.token, id: it.id, lang });
      if (api.demo) { e.preventDefault(); S.demoNote = true; wait(); }
    } }, S.returned ? T.pay.resume : T.pay.btn);
  const lateLink = (S.late || S.stopped) && !S.claim && S.gone !== 'failed' && S.gone !== 'returned' && el('button', { class: 'link', type: 'button', onclick: openClaim }, T.pay.late);
  return [
    el('h2', {}, T.pay.h),
    el('p', { class: 'total' }, sumLine(S.chiliki, usd(S.sum, lang), S.cause)),
    S.gone
      ? [el('p', { class: 'note', role: 'status' }, T.pay[S.gone])]
      : [!S.returned && el('p', { class: 'fine' }, payNote()),
        S.waiting && !S.stopped && el('div', { class: 'wait', role: 'status' }, el('i', { class: 'spin', 'aria-hidden': 'true' }), el('div', {}, el('b', {}, T.pay.wait), el('p', { class: 'fine' }, T.pay.waitNote))),
        S.stopped && el('div', { class: 'note', role: 'status' }, T.pay.stopped),
        S.stopped && el('button', { class: 'btn ghost', type: 'button', onclick: () => ask(true) }, T.pay.again),
        go,
        !S.returned && el('p', { class: 'fine center' }, S.demoNote ? T.noDemoPay : T.pay.sameTab)],
    S.claim ? claimView() : lateLink,
    el('button', { class: 'link quiet', type: 'button', onclick: leave }, T.pay.back),
  ];
}

// ---- «I have paid, but there is no confirmation» ----
function openClaim() {
  const d = new Date(), two = (x) => String(x).padStart(2, '0');
  // The sum as the parent saw it on monobank's page (hryvnias) when the invoice said it, else the dollars chosen.
  const inv = S.intent.invoice;
  const paid = inv?.currency === 'UAH' && inv.amount ? uahText(inv.amount, lang) : usd(S.sum, lang);
  S.claim = { time: two(d.getHours()) + ':' + two(d.getMinutes()), amount: paid, note: '', busy: false, sent: false, err: false };
  render();
  document.getElementById('claim')?.scrollIntoView({ block: 'start' });
}
async function sendClaim() {
  const c = S.claim;
  if (c.busy) return;
  c.busy = true; c.err = false; render();
  try {
    const res = await api.claim(S.token, S.intent.id, claimNote({ time: c.time, amount: c.amount, comment: c.note }));
    c.sent = true;
    // The payment was found while the form was being filled in: the thanks come instead.
    if (res.status === 'paid') { c.busy = false; return ask(true); }
  } catch (e) {
    if (e?.code === 'expired') { S.paidBefore = true; return fail(e); }
    c.err = e?.code === 'too_many' ? 'slow' : 'net';
  }
  c.busy = false;
  if (S.view === 'pay') render();
}
function claimView() {
  const c = S.claim;
  if (c.sent) return el('div', { class: 'card', id: 'claim', role: 'status' }, el('b', {}, T.claim.ok), el('p', { class: 'fine' }, T.claim.okNote));
  return el('form', { class: 'card', id: 'claim', novalidate: true, onsubmit: (e) => { e.preventDefault(); sendClaim(); } },
    el('h3', {}, T.claim.h),
    el('p', { class: 'fine' }, T.claim.lead),
    el('div', { class: 'two-f' },
      el('div', {}, el('label', { class: 'lab', for: 'c-time' }, T.claim.time),
        el('input', { class: 'inp', id: 'c-time', type: 'time', value: c.time, oninput: (e) => { c.time = e.target.value; } })),
      el('div', {}, el('label', { class: 'lab', for: 'c-sum' }, T.claim.sum),
        el('input', { class: 'inp', id: 'c-sum', type: 'text', autocomplete: 'off', maxlength: '24', value: c.amount, oninput: (e) => { c.amount = e.target.value; } }))),
    el('label', { class: 'lab', for: 'c-note' }, T.claim.note),
    (() => { const t = el('textarea', { class: 'inp', id: 'c-note', rows: '3', maxlength: '300', oninput: (e) => { c.note = e.target.value; } }); t.value = c.note; return t; })(),
    el('p', { class: 'msg', role: 'alert' }, c.err ? (c.err === 'slow' ? T.err.slow : T.err.net) : ''),
    el('button', { class: 'btn', type: 'submit', disabled: c.busy }, T.claim.btn));
}

// ---- the page ----
// The small print, as on the other pages (the legal notice only when it is published: CONFIG.legal), and the
// refunds, since a parent pays from here. In a new tab: the token lives in this one's memory.
const smallPrint = () => ['privacy', 'terms', 'impressum', 'refund'].filter((k) => CONFIG.legal[k]).map((k) =>
  [el('a', { href: CONFIG.legal[k] + (k === 'impressum' ? '' : '?lang=' + lang), target: '_blank', rel: 'noopener' }, T.foot[k]), ' · ']);
function setLang(x) {
  lang = x; T = TEXT[x] || TEXT.en;
  ls.set(SAVED_KEY, x);
  render();
}
function body() {
  switch (S.view) {
    case 'load': return [el('p', { class: 'lead center pad', role: 'status' }, T.loading)];
    case 'enter': return [S.lost && el('p', { class: 'note' }, T.enter.lost), el('p', { class: 'lead' }, T.enter.lead), codeForm()];
    case 'causes': return causesView();
    case 'pay': return payView();
    case 'done': return [
      el('div', { class: 'done', role: 'status' },
        el('div', { class: 'big', 'aria-hidden': 'true' }, ICONS[S.done.cause]),
        el('p', { class: 'thanks' }, T.done.text(S.done.chiliki, usd(S.done.cents, lang), T.forCause[S.done.cause])),
        el('p', { class: 'fine center' }, T.done.hist)),
      S.done.more ? el('button', { class: 'btn', type: 'button', onclick: () => load(S.token) }, T.done.more) : el('p', { class: 'fine center' }, T.done.close)];
    case 'expired': return [el('h2', {}, T.err.expiredH), el('p', { class: 'lead' }, T.err.expired), S.paidBefore && el('p', { class: 'note' }, T.err.expiredPaid), codeForm(false)];
    case 'off': return [el('h2', {}, T.err.offH), el('p', { class: 'lead' }, T.err.off)];
    default: return [el('p', { class: 'lead', role: 'alert' }, T.err.net), el('button', { class: 'btn', type: 'button', onclick: () => (S.retry ? S.retry() : boot()) }, T.err.retry)];
  }
}
function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = T.title;
  // What is typed stays where the cursor is: the field with the focus is found again after the page is drawn.
  const at = document.activeElement?.id;
  root.replaceChildren(el('main', { class: 'lp gv', 'data-view': S.view },
    el('header', { class: 'top' },
      el('div', { class: 'brand' }, el('img', { src: img('icon.png'), alt: '', width: 28, height: 28 }), CONFIG.name),
      el('nav', {}, CONFIG.langs.filter((x) => x !== lang).map((x) => el('button', { type: 'button', lang: x, onclick: () => setLang(x) }, LANG_LABEL[x])))),
    el('h1', {}, T.h),
    body(),
    el('footer', { class: 'foot' }, smallPrint(), el('a', { href: 'mailto:' + CONFIG.supportEmail }, T.contact + (lang === 'fr' ? '\u202f: ' : ': ') + CONFIG.supportEmail))));
  if (at) document.getElementById(at)?.focus({ preventScroll: true });
}
// The door. A payment of this tab that is still open comes first (the way back from monobank's page); then
// the link from the app; then the form for a code. Back from a payment with nothing kept (another browser
// took over, or a private tab): a calm line that the payment is counted all the same.
function boot() {
  const keep = kept.get();
  if (keep) return resume(keep, S.token || token0);
  if (S.token || token0) return load(S.token || token0);
  return show('enter', { lost: back0 });
}

boot();
