// The client of the «giving» server function (owner 17.12.2026, changed 18.12.2026): a child gives Chilliki
// to one of four causes in the app, a parent turns them into money on the website. The payment is made on
// monobank's page of an invoice the server makes (merchant acquiring); this site never sees a card.
// Scheme: app/docs/plans/2026-12-17-giving-money-scheme.md.
// The contract is the server's own: app/docs/giving/README.md (read 18.12.2026 in the worktree giving-95).
// Every sum of the contract is in US dollars, in cents; the only hryvnia figures are inside `invoice`
// (what monobank's page shows: the National Bank of Ukraine's official rate, kopecks).
//
// One address. The site's calls are POST with JSON and the field `action`; the counter is a plain GET.
//   redeem {code}                      → {token, expiresAt}                 400 bad_code, 429 slow_down
//   open   {token}                     → {ready, rates, minCents, maxCents, invoice: {currency, rate, rateDate},
//                                         causes: [{cause, chiliki, amounts, ready}]}
//   intent {token, cause, amountCents} → {id, code, chiliki, amountCents, payUrl, invoice: {currency, amount, rate, rateDate}}
//                                         409 nothing_to_exchange, 503 not_ready, 503 pay_unavailable, 503 rate
//   status {token, id}                 → {status: pending | paid | expired, cause, chiliki, amountCents, invoice,
//                                         payUrl? (pending), paidCents? (paid), failed?, refunded? (expired)}
//   claim  {token, id, note}           → {ok: true, status}
//   GET ?action=public                 → {updatedAt, causes: [{cause, chiliki, receivedCents, passedCents, reportUrl}]}
// An error is {error: <code>} with an HTTP status. The page needs few of them, so they are folded here
// (ERRORS below): an old or foreign token is «expired», a switched-off function is «off», monobank or the
// rate not answering is «pay_off», anything the parent can only retry is «net».
//
// What the page gets is brought to one shape (`shape`): causes by their id, Chilliki left, sums in cents.
//
// The token and the code go nowhere but to GIVING_URL: no query string, no referrer.
//
// For work on the page without the server: on localhost with ?demo=1 the answers below are used instead
// (demoApi; they are written the way the server answers). Other values of demo= show the other states:
// off, notready, expired, empty, late, lost, aged, failed, refunded, norate, payoff, usd, nocount, net; goals
// answers as 1 and the bars use made-up goals (js/give-bars.js). On any other host demo= does nothing.

export const GIVING_URL = 'https://tecjneifjlyarjdyjgqr.supabase.co/functions/v1/giving';

// The four causes, in the order of the app (app/lib/features/life/domain/life.dart) and of js/mission.js.
export const CAUSES = ['kids', 'animals', 'elderly', 'trees'];
// What the page shows when the server names no limits of its own: the hints are 5, 10 and 25 cents for one
// of the Chilliki, one payment is from 1 to 500 dollars (the server's own numbers, core.js).
export const DEFAULTS = { rates: [5, 10, 25], minCents: 100, maxCents: 50000 };
// The letters and digits of a code from the app (the server's own list: nothing that reads two ways).
export const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
// Where a payment page may live: monobank's own hosts (the documentation's example is pay.mbnk.biz). The
// server passes monobank's `pageUrl` on unchanged; if a real payment shows another host, it is added here.
export const PAY_HOSTS = ['monobank.ua', 'mbnk.biz'];

// The server's codes as the page knows them. Anything not listed is «net»: try again.
const ERRORS = {
  bad_code: 'bad_code',
  slow_down: 'too_many',
  bad_token: 'expired', token_expired: 'expired',
  off: 'off', not_configured: 'off',
  nothing_to_exchange: 'nothing', not_ready: 'not_ready',
  pay_unavailable: 'pay_off', rate: 'pay_off',
  bad_amount: 'bad_amount', amount_too_small: 'bad_amount', amount_too_big: 'bad_amount', bad_cause: 'bad_amount',
  no_intent: 'no_intent', bad_id: 'no_intent',
};
export class GiveError extends Error {
  constructor(code, server = code) { super(code); this.name = 'GiveError'; this.code = code; this.server = server; }
}
const fromServer = (code) => new GiveError(ERRORS[code] || 'net', code);

const int = (v) => (Number.isFinite(Number(v)) && Number(v) > 0 ? Math.floor(Number(v)) : 0);

// The pay link is opened by the parent's tap, so it must be what the page says it is: a monobank page.
export function isPayUrl(url) {
  try {
    const u = new URL(String(url));
    return u.protocol === 'https:' && !u.username && !u.password && PAY_HOSTS.some((h) => u.hostname === h || u.hostname.endsWith('.' + h));
  } catch { return false; }
}
// A report is a link the owner enters; only a web address is shown as a link.
const webUrl = (url) => { try { return new URL(String(url)).protocol === 'https:' ? String(url) : null; } catch { return null; } };
const byCause = (list) => Object.fromEntries((Array.isArray(list) ? list : []).filter((x) => x && CAUSES.includes(x.cause)).map((x) => [x.cause, x]));
// What monobank's page will show: hryvnias at the National Bank's rate (hryvnias for one dollar; null when
// no rate is known at the moment), or dollars. `amount` (minor units of that currency) comes with an intent.
function invoice(v) {
  const x = v && typeof v === 'object' ? v : {};
  const currency = x.currency === 'USD' ? 'USD' : 'UAH';
  const rate = currency === 'UAH' && Number.isFinite(Number(x.rate)) && Number(x.rate) > 0 ? Number(x.rate) : null;
  return { currency, amount: int(x.amount), rate, rateDate: rate && typeof x.rateDate === 'string' ? x.rateDate : null };
}

// Kopecks that [cents] are at [rate] (hryvnias for one dollar), to the nearest kopeck (half a kopeck up): the
// server's own rule (core.js: kopAtRate, 19.12.2026), so the «about N» the page shows before an intent is the sum
// monobank will show, and it is the dollars times the rate the page shows (audit 97, 4.4: «45,23 грн (курс
// 45,2249)» read as a wrong sum while the server rounded up; $1 at 45,2249 is 45,22 now).
export const kopAtRate = (cents, rate) => Math.floor((cents * Math.round(rate * 10000) + 5000) / 10000);

// What the server said, brought to one shape: the page reads these and nothing else.
export const shape = {
  redeem: (d) => { if (typeof d.token !== 'string' || !d.token) throw new GiveError('net'); return { token: d.token }; },
  open: (d) => {
    const minCents = int(d.minCents) || DEFAULTS.minCents, maxCents = int(d.maxCents) || DEFAULTS.maxCents;
    const rates = Array.isArray(d.rates) && d.rates.map(int).filter(Boolean).length ? d.rates.map(int).filter(Boolean).slice(0, 3) : DEFAULTS.rates;
    const got = byCause(d.causes);
    const { currency, rate, rateDate } = invoice(d.invoice);
    return {
      // ready: payments can be taken. A cause can be exchanged when it is ready and has Chilliki.
      ready: d.ready === true, rates, minCents, maxCents, invoice: { currency, rate, rateDate },
      causes: Object.fromEntries(CAUSES.map((c) => {
        const x = got[c] || {};
        const amounts = [...new Set((Array.isArray(x.amounts) ? x.amounts : []).map(int))].filter((a) => a >= minCents && a <= maxCents).slice(0, 3);
        return [c, { left: int(x.chiliki), ready: x.ready === undefined ? d.ready === true : x.ready === true, amounts }];
      })),
    };
  },
  intent: (d) => {
    if (typeof d.id !== 'string' || !d.id || !isPayUrl(d.payUrl)) throw new GiveError('net');
    return { id: d.id, code: String(d.code || d.id), payUrl: String(d.payUrl), chiliki: int(d.chiliki), amountCents: int(d.amountCents), invoice: invoice(d.invoice) };
  },
  // paidCents is the sum that was counted: that one is shown. payUrl comes only while the payment waits (the
  // same payment page again). An ended payment may say why: the bank refused it, or the money went back.
  status: (d) => {
    const status = ['paid', 'expired'].includes(d.status) ? d.status : 'pending';
    return { status, cause: CAUSES.includes(d.cause) ? d.cause : null, chiliki: int(d.chiliki), amountCents: int(d.amountCents),
      paidCents: status === 'paid' ? int(d.paidCents) || int(d.amountCents) : 0,
      payUrl: status === 'pending' && isPayUrl(d.payUrl) ? String(d.payUrl) : null,
      failed: status === 'expired' && d.failed === true, refunded: status === 'expired' && d.refunded === true,
      invoice: invoice(d.invoice) };
  },
  claim: (d) => ({ ok: true, status: ['paid', 'expired'].includes(d.status) ? d.status : 'pending' }),
  // chiliki: Chilliki that became money; receivedCents: the money collected for the cause (every payment
  // monobank confirmed and that was not returned); passedCents and reportUrl: entered by the owner.
  public: (d) => {
    const got = byCause(d.causes);
    return {
      causes: Object.fromEntries(CAUSES.map((c) => {
        const x = got[c] || {};
        return [c, { chiliki: int(x.chiliki), receivedCents: int(x.receivedCents), passedCents: int(x.passedCents), reportUrl: webUrl(x.reportUrl) }];
      })),
      updatedAt: typeof d.updatedAt === 'string' ? d.updatedAt : null,
    };
  },
};

async function ask(fetchFn, url, action, body) {
  let res;
  try {
    // The counter is public and the same for everybody: a plain GET, which a browser may keep for a few minutes.
    res = action === 'public'
      ? await fetchFn(url + '?action=public', { method: 'GET', credentials: 'omit', referrerPolicy: 'no-referrer' })
      : await fetchFn(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action, ...body }),
        credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' });
  } catch { throw new GiveError('net'); }
  let data = null;
  try { data = await res.json(); } catch { /* not JSON: an error below */ }
  const err = data && (typeof data.error === 'string' ? data.error : data.error?.code);
  if (err) throw fromServer(String(err));
  if (!res.ok || !data || typeof data !== 'object') throw new GiveError('net', 'http_' + res.status);
  return shape[action](data);
}

// ---- the stand-in for the server (localhost with ?demo=…): it answers in the server's own words ----
const DEMO_LEFT = { kids: 12, animals: 8, elderly: 0, trees: 4 };
const DEMO_PUBLIC = {
  kids: { chiliki: 1240, amountCents: 18650, receivedCents: 18650, passedCents: 12000, reportUrl: 'https://chill-move.com/mission.html' },
  animals: { chiliki: 860, amountCents: 124050, receivedCents: 124050, passedCents: 0, reportUrl: null },
  elderly: { chiliki: 0, amountCents: 0, receivedCents: 0, passedCents: 0, reportUrl: null },
  trees: { chiliki: 310, amountCents: 4100, receivedCents: 4100, passedCents: 0, reportUrl: null },
};
// The National Bank's rate of 18.12.2026 (hryvnias for one dollar), as the server keeps it.
export const DEMO_RATE = { rate: 45.2542, rateDate: '2026-12-18' };
// The server's hints: 5, 10, 25 cents for one of the Chilliki, held inside the limits of a payment, no repeats.
const hints = (n) => (n ? [...new Set(DEFAULTS.rates.map((r) => Math.min(DEFAULTS.maxCents, Math.max(DEFAULTS.minCents, n * r))))] : []);
// Scenarios: '1' the whole way to «paid»; 'off', 'notready' (payments cannot be taken yet), 'expired', 'empty'
// at the door; 'late' never confirms (the «I have paid» form); 'lost' ends the payment without a confirmation;
// 'failed': the bank refused the payment; 'refunded': the money went back; 'aged': the token grows too old
// while the parent waits; 'norate': no rate is known (no hryvnia sum, the payment cannot start); 'payoff':
// monobank does not answer; 'usd': the invoice is in dollars; 'nocount': the public counter does not answer
// (everything else does); 'net' is a server that cannot be reached.
// Codes: one that starts with BAD is refused (bad_code), one that starts with MANY is slow_down.
// A payment the page remembers from before a reload (its own id, the tab's memory) is known here too.
export function demoApi(scenario = '1', { delay = 0 } = {}) {
  const left = { ...DEMO_LEFT };
  const intents = new Map();
  let n = 0;
  const wait = () => (delay ? new Promise((r) => setTimeout(r, delay)) : Promise.resolve());
  const need = (token) => { if (token !== 'g1.demo.token' || scenario === 'expired') throw fromServer('token_expired'); };
  const ready = scenario !== 'notready';
  const rate = scenario === 'norate' || scenario === 'usd' ? null : DEMO_RATE.rate;
  const inv = (cents) => (scenario === 'usd' ? { currency: 'USD', amount: cents, rate: null, rateDate: null }
    : { currency: 'UAH', amount: kopAtRate(cents, DEMO_RATE.rate), ...DEMO_RATE });
  const payUrl = (id) => 'https://pay.mbnk.biz/DEMO' + id.slice(3);
  const calls = {
    redeem({ code }) {
      if (scenario === 'off') throw fromServer('off');
      const c = String(code || '').toUpperCase().replace(/[\s-]/g, '');
      if (c.startsWith('MANY')) throw fromServer('slow_down');
      if (c.startsWith('BAD') || c.length !== 8 || [...c].some((ch) => !CODE_ALPHABET.includes(ch))) throw fromServer('bad_code');
      return { token: 'g1.demo.token', expiresAt: '2026-12-18T10:40:00.000Z' };
    },
    open({ token }) {
      if (scenario === 'off') throw fromServer('off');
      need(token);
      return { ready, currency: 'USD', ...DEFAULTS, expiresAt: '2026-12-18T10:30:00.000Z',
        invoice: scenario === 'usd' ? { currency: 'USD', rate: null, rateDate: null } : { currency: 'UAH', rate, rateDate: rate ? DEMO_RATE.rateDate : null },
        causes: CAUSES.map((c) => { const chiliki = scenario === 'empty' ? 0 : left[c]; return { cause: c, chiliki, amounts: hints(chiliki), ready }; }) };
    },
    intent({ token, cause, amountCents }) {
      need(token);
      if (!CAUSES.includes(cause)) throw fromServer('bad_cause');
      if (typeof amountCents !== 'number' || !Number.isInteger(amountCents)) throw fromServer('bad_amount');
      if (amountCents < DEFAULTS.minCents) throw fromServer('amount_too_small');
      if (amountCents > DEFAULTS.maxCents) throw fromServer('amount_too_big');
      if (!ready) throw fromServer('not_ready');
      if (!left[cause]) throw fromServer('nothing_to_exchange');
      if (scenario === 'norate') throw fromServer('rate');
      if (scenario === 'payoff') throw fromServer('pay_unavailable');
      const id = 'cm-7k3f2' + 'qrstuvwxyz'[++n % 10];
      intents.set(id, { cause, amountCents, chiliki: left[cause], polls: 0, paid: false });
      return { id, code: id, cause, chiliki: left[cause], amountCents, currency: 'USD', status: 'pending', expiresAt: '2026-12-18T11:00:00.000Z',
        payUrl: payUrl(id), invoice: inv(amountCents) };
    },
    status({ token, id }) {
      need(token);
      if (!intents.has(id) && /^cm-7k3f2[q-z]$/.test(String(id))) intents.set(id, { cause: 'kids', amountCents: 300, chiliki: left.kids, polls: 0, paid: false });
      const it = intents.get(id);
      if (!it) throw fromServer('no_intent');
      it.polls += 1;
      const base = { id, cause: it.cause, chiliki: it.chiliki, amountCents: it.amountCents, currency: 'USD', expiresAt: '2026-12-18T11:00:00.000Z', invoice: inv(it.amountCents) };
      const pending = { ...base, status: 'pending', payUrl: payUrl(id) };
      if (scenario === 'aged' && it.polls > 2) throw fromServer('token_expired');
      if (scenario === 'late' || scenario === 'aged' || it.polls < 3) return pending;
      if (scenario === 'lost') return { ...base, status: 'expired' };
      if (scenario === 'failed') return { ...base, status: 'expired', failed: true };
      if (scenario === 'refunded') return { ...base, status: 'expired', refunded: true };
      if (!it.paid) { it.paid = true; left[it.cause] = 0; }
      return { ...base, status: 'paid', paidCents: it.amountCents, paidAt: '2026-12-18T10:02:00.000Z' };
    },
    claim({ token, id }) { need(token); const it = intents.get(id); if (!it) throw fromServer('no_intent'); return { ok: true, status: it.paid ? 'paid' : 'pending' }; },
    public() {
      if (scenario === 'off') throw fromServer('off');
      if (scenario === 'nocount') throw fromServer('server');
      const zero = { chiliki: 0, amountCents: 0, receivedCents: 0, passedCents: 0, reportUrl: null };
      return { currency: 'USD', updatedAt: '2026-12-18T18:00:00.000Z',
        causes: CAUSES.map((c) => ({ cause: c, ...(scenario === 'empty' ? zero : DEMO_PUBLIC[c]) })) };
    },
  };
  return async (action, body) => { await wait(); if (scenario === 'net') throw new GiveError('net'); return shape[action](calls[action](body || {})); };
}

// The demo answers only on a developer's own machine, and only when asked.
export function demoScenario(loc = globalThis.location) {
  if (!loc || !['localhost', '127.0.0.1', '[::1]'].includes(loc.hostname)) return null;
  const v = new URLSearchParams(loc.search || '').get('demo');
  return v ? v : null;
}
export const DEMO_TOKEN = 'g1.demo.token';

export function createApi({ url = GIVING_URL, fetch: fetchFn, demo = demoScenario() } = {}) {
  const call = demo ? demoApi(demo, { delay: 250 }) : (action, body) => ask(fetchFn || globalThis.fetch, url, action, body);
  return {
    demo: demo || null,
    redeem: (code) => call('redeem', { code }),
    open: (token) => call('open', { token }),
    intent: (token, cause, amountCents) => call('intent', { token, cause, amountCents }),
    status: (token, id) => call('status', { token, id }),
    claim: (token, id, note) => call('claim', { token, id, note }),
    publicStats: () => call('public', {}),
  };
}
