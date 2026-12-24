// The pages of the small print: pricing.html, terms.html, refund.html and privacy.html (25.12.2026, with the Arabic
// texts). Each page holds its texts one under another, a <section lang> per language; this shows one of them. A
// page without the reader's language shows English. Without JavaScript the English text shows (privacy.html: German
// and Ukrainian under it), the Arabic one stays hidden.
import { CONFIG } from './config.js';
import { pickLang, SAVED_KEY } from './lang.js';

const all = (sel) => [...document.querySelectorAll(sel)];
const sections = all('section[lang]');

// Paying on the website is frozen (10.12.2026). Its texts stay in the pages, hidden, until CONFIG.webPay.live.
// A language whose section does not have them (Arabic) would then be an incomplete text: it is not shown.
const webPay = CONFIG.webPay.live && all('[data-webpay]').length > 0;
if (webPay) {
  all('[data-webpay]').forEach((n) => { n.hidden = false; });
  all('[data-nowebpay]').forEach((n) => { n.hidden = true; });
  all('[data-v]').forEach((n) => { n.textContent = CONFIG.webPay[n.dataset.v] ?? ''; });
}
const own = sections.filter((s) => !webPay || s.querySelector('[data-webpay]')).map((s) => s.lang);

const params = new URLSearchParams(location.search);
const known = (l) => (CONFIG.langs.includes(l) ? l : '');
let saved = null; try { saved = localStorage.getItem(SAVED_KEY); } catch { /* private mode */ }
const asked = known(params.get('lang'));
// The link or the reader's own choice names a language of the site that this page does not have: English, not a guess.
const want = asked || known(saved);
const picked = want && !own.includes(want) ? { lang: 'en', save: false } : pickLang(own, params, saved);
if (picked.save) try { localStorage.setItem(SAVED_KEY, picked.lang); } catch { /* private mode */ }
const lang = picked.lang;
document.documentElement.lang = lang;
document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
for (const s of sections) s.hidden = s.lang !== lang;
if (lang !== 'en') document.title = sections.find((s) => s.lang === lang).querySelector('h1').textContent + ' · ' + CONFIG.name;

// The menu on top is written once, in English. (Refunds are in it only with paying on the website: no Arabic then.)
const MENU = {
  ar: { 'pricing.html': 'الأسعار', 'terms.html': 'الشروط', 'privacy.html': 'الخصوصية', 'impressum.html': 'البيانات القانونية' },
};
for (const a of all('.legal>p a')) {
  const text = MENU[lang]?.[a.getAttribute('href').split('/').pop()];
  if (text) a.textContent = text;
}

// The language that came with the link goes on with the reader, to the other pages and home. It is the one asked for,
// not the one shown: a German reader of the English terms comes back to the German home page. The legal notice has
// both its languages on one page.
if (asked) for (const a of all('.legal a[href]')) {
  const href = a.getAttribute('href');
  if (/^(\.\/|(test\/)?(pricing|terms|refund|privacy)\.html)$/.test(href)) a.setAttribute('href', href + '?lang=' + asked);
}

// The other languages of this page, as in the switcher of the home page (pick=1: the reader's own choice, remembered).
const line = document.createElement('p');
line.className = 'small left';
own.filter((l) => l !== lang).forEach((l, i) => {
  const a = document.createElement('a');
  a.setAttribute('href', '?lang=' + l + '&pick=1');
  a.setAttribute('lang', l);
  a.textContent = CONFIG.langNames[l];
  if (i) line.append(' · ');
  line.append(a);
});
if (own.length > 1) sections[0].before(line);
