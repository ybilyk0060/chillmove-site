// The words and the small rules of give.html (owner 17.12.2026, changed 18.12.2026): a child gave Chilliki to a
// good cause, a parent adds real help of their own. Six languages; Russian is in no list and comes only
// from a device set to Russian (js/lang.js). The names of the four causes are those of js/mission.js
// (TEXT[lang].give.causes).
//
// Chilliki are game points, never money (27.12.2026; the app's terms, §7): no line here exchanges them, prices
// them or says they became dollars. The child gives, the parent adds. Only the app's own button keeps its name.
//
// House rules of these lines: few words, calm, no pressure (no countdowns, no «only N left», nothing about
// a child waiting); no percentages; nothing about anybody's money but the parent's own payment. Who takes
// the payment is NOT named on the page (owner 18.12.2026; monobank's own page shows its merchant); what is
// collected Chill Move directs itself, first of all in Ukraine: no organisation in between is named
// or promised, and nothing is said as already handed over. Sums are in US dollars; monobank's page shows
// hryvnias at the National Bank of Ukraine's official rate, and the page says so before the pay button.
// German: without the word the owner banned from visible texts. French: a narrow no-break space before
// : ; ! ? and inside « », the typographic apostrophe. Arabic (24.12.2026; docs/l10n/ar-rules.md of the app): the
// parent is «you» in the plural, buttons are verbal nouns, digits are 0–9, and Chilliki is تشيليكي, which never
// changes; so no sentence here needs a plural form. The way in the app is written with ←.

const NB = '\u202f'; // French
const SP = '\u00a0'; // between a number and its unit
// Arabic runs right to left: without this unseen mark «$3» after an Arabic word is drawn as «3$».
const LRM = '\u200e';
const ltr = (s, lang) => (lang === 'ar' ? LRM + s : s);

// How often the page asks the server about a payment, when the «I have paid» link appears, when it stops asking.
export const POLL_MS = 5000;
export const LATE_MS = 2 * 60 * 1000;
export const MAX_MS = 15 * 60 * 1000;

// The signs of the causes are the app's own (app/lib/features/life/domain/life.dart), as in js/mission.js.
export const ICONS = { kids: '🤸', animals: '🐶', elderly: '👵', trees: '🌸' };
export const LANG_LABEL = { en: 'EN', de: 'DE', uk: 'UA', fr: 'FR', ar: 'العربية' };

// ---- numbers ----
const SEP = { en: ',', de: '.', uk: SP, ru: SP, fr: NB, ar: ',' };
const DEC = { en: '.', de: ',', uk: ',', ru: ',', fr: ',', ar: '.' };
const UNIT = { en: 'UAH', de: 'UAH', fr: 'UAH', ar: 'UAH', uk: 'грн', ru: 'грн' };
export const fmtInt = (n, lang) => String(Math.floor(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, SEP[lang] ?? SEP.en);
// A sum from its hundredths; the hundredths are shown only when there are some: «120», «120,50».
const parts = (minor, lang) => {
  const k = Math.max(0, Math.round(Number(minor) || 0)), rest = k % 100;
  return fmtInt((k - rest) / 100, lang) + (rest ? (DEC[lang] ?? DEC.en) + String(rest).padStart(2, '0') : '');
};
// Dollars from cents: “$3”, “$3.50”, «$1 240»; German and French put the sign after the number: „3,50 $“.
// Nothing collected yet reads «$0».
export const usd = (cents, lang) => (lang === 'de' || lang === 'fr' ? parts(cents, lang) + SP + '$' : ltr('$' + parts(cents, lang), lang));
// Hryvnias from kopecks, with the unit: «135,77 грн», “135.77 UAH”.
export const uahText = (kop, lang) => ltr(parts(kop, lang) + SP + (UNIT[lang] || UNIT.en), lang);
// The National Bank's rate as it publishes it, four digits after the point
// (audit 97: «45,23 грн (rate 45,22)» looked like a wrong sum). The sum is
// the dollars times this rate, to the nearest kopeck (give-api.js kopAtRate,
// the server's rule): «45,22 грн (курс 45,2249 грн за $1)».
export const rateText = (rate, lang) => {
  const r = Math.max(0, Math.round((Number(rate) || 0) * 10000));
  const whole = Math.floor(r / 10000);
  return ltr(fmtInt(whole, lang) + (DEC[lang] ?? DEC.en) + String(r % 10000).padStart(4, '0') + SP + (UNIT[lang] || UNIT.en), lang);
};
const slav = (n, one, few, many) => (n % 10 === 1 && n % 100 !== 11 ? one : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? few : many);

// ---- the small rules ----
// A code from the app: 8 letters or digits; case, spaces and dashes typed along do not matter.
// An Arabic keyboard may type ٠–٩ or ۰–۹, and «٫» or «،» before the cents: read as 0–9 and a point.
const latin = (s) => String(s ?? '').replace(/[\u0660-\u0669\u06f0-\u06f9]/g, (d) => String(d.charCodeAt(0) & 15)).replace(/[\u066b\u060c]/g, '.').replaceAll(LRM, '');
export function normCode(raw) {
  const c = latin(raw).toUpperCase().replace(/[\s\-–—_.]/g, '');
  return /^[A-Z0-9]{8}$/.test(c) ? c : null;
}
// The one-time token of the link from the app: give.html#t=<token>. Only from the part after '#'.
export function tokenFromHash(hash) {
  const m = /(?:^|[#&])t=([^&]+)/.exec(String(hash || ''));
  if (!m) return null;
  let t; try { t = decodeURIComponent(m[1]); } catch { return null; }
  return /^[A-Za-z0-9._~+/=-]{8,2048}$/.test(t) ? t : null;
}
// The parent's own amount, in dollars, to the cent («3», «3.5», «3,50»); the answer is in cents.
export function parseAmount(raw) {
  const m = /^(\d{1,5})(?:[.,](\d{1,2}))?$/.exec(latin(raw).replace(/[\s\u00a0\u202f$]/g, ''));
  return m ? Number(m[1]) * 100 + (m[2] ? Number(m[2].padEnd(2, '0')) : 0) : null;
}
export const amountOk = (n, min, max) => Number.isInteger(n) && n >= min && n <= max;
// The hints come from the server as sums in cents (5, 10, 25 cents for one of the Chilliki, held inside the
// limits of a payment). Each gets the rate it stands for; a sum that was held at a limit stands for no rate
// and says so.
export const hintRates = (left, amounts, rates, min, max) => amounts.map((sum) => {
  const rate = rates.find((r) => left * r === sum);
  return { sum, rate: rate ?? null, edge: rate != null ? null : sum <= min ? 'least' : sum >= max ? 'most' : null };
});
// What goes to the server with «I have paid, but there is no confirmation»: plain words for a person to read.
export function claimNote({ time, amount, comment }) {
  const clean = (s, n) => String(s ?? '').replaceAll(LRM, '').replace(/\s+/g, ' ').trim().slice(0, n);
  // The server keeps 300 characters of a note: the time and the sum come first and always fit.
  return [`time: ${clean(time, 20) || '?'}`, `amount: ${clean(amount, 30) || '?'}`, clean(comment, 230)].filter(Boolean).join('; ');
}

// ---- the words ----
// Arabic comes to the app with version 1.0.11 (js/features.js: FEATURES.v1011). Until it is out, a reader of the
// Arabic page meets English names in the app: this line gives them under the way in the app.
export const AR_APP_IN_ENGLISH = 'على Android يتوفر التطبيق بالعربية من الآن. وعلى iPhone تصل العربية مع الإصدار 1.0.11، والأسماء فيه حتى ذلك الحين بالإنجليزية: «Chilliki → Good deeds → Turn into real help».';

export const TEXT = {
  en: {
    title: 'Chill Move: turn the giving share into real help',
    h: 'Turn the giving share into real help',
    chiliki: (n) => `${n} Chilliki`,
    forCause: { kids: 'for children’s sport', animals: 'for helping animals', elderly: 'for helping older people', trees: 'for planting sakura trees' },
    enter: {
      lead: 'In the app your child gives Chilliki to a good cause. Here you can support that cause with your own money.',
      where: 'It is easiest to open this page from the app: “Chilliki → Good deeds → Turn into real help”. You need a code only if the page did not open by itself: the app then shows 8 characters that work for 30 minutes.',
      label: 'Code from the app', btn: 'Continue',
      short: 'The code has 8 characters.',
      bad: 'This code did not work. Check it in the app and type it again.',
      many: 'Too many attempts. Please wait a minute and try again.',
      lost: 'If you have paid, the payment will be counted: a line will appear in the history in the app. To continue here, open the link from the app again or type a new code.',
    },
    list: {
      h: 'Chilliki your child gave',
      lead: 'Choose one cause: one payment goes to one cause.',
      none: 'There is nothing here right now. When your child gives Chilliki to a good cause, you will see them on this page.',
      collected: (sum) => `Collected: ${sum}`,
    },
    pick: {
      h: 'How much to send',
      rate: (r) => `you add ${r} per Chilliki`,
      help: 'your help',
      least: 'the smallest sum', most: 'the largest sum',
      own: 'Your own amount, $',
      range: (min, max) => `From ${min} to ${max}.`,
      about: (uah) => `On monobank’s page this is about ${uah}.`,
      mono: 'You pay on a monobank page: a card from any country, Apple Pay or Google Pay.',
      where: 'What is collected we direct to this cause ourselves, first of all in Ukraine.',
      stats: 'How much has been collected',
      btn: 'Pay',
    },
    pay: {
      h: 'Payment',
      uah: (sum, rate, one) => `monobank’s page shows the sum in hryvnias: ${sum} (rate of the National Bank of Ukraine: ${rate} for ${one}).`,
      uahPlain: 'monobank’s page shows the sum in hryvnias, at the official rate of the National Bank of Ukraine.',
      usd: 'monobank’s page shows the sum in US dollars.',
      card: 'Your card’s bank converts it into your currency, so the charge may differ slightly.',
      btn: 'Go to payment',
      sameTab: 'After paying you return here.',
      wait: 'Waiting for the bank’s confirmation',
      waitNote: 'This page updates by itself.',
      resume: 'Return to the payment page',
      late: 'I have paid, but there is no confirmation',
      stopped: 'No confirmation has come yet.',
      again: 'Check again',
      gone: 'No confirmation came, and this payment is no longer active. The Chilliki are still here.',
      failed: 'The bank reports that the payment did not go through. The Chilliki are still here: you can try again.',
      returned: 'The bank reports that the payment was returned to the card. The Chilliki are still here.',
      back: 'Back to the causes',
    },
    claim: {
      h: 'We will check by hand',
      lead: 'Tell us when you paid and how much.',
      time: 'Time of payment', sum: 'Amount', note: 'Note (optional)', btn: 'Send',
      ok: 'Thank you. We will check by hand within 2 working days.',
      okNote: 'If the payment went through, it will be counted, and a line will appear in the history in the app.',
    },
    done: {
      text: (n, sum, cause) => `Your child gave ${n} Chilliki, and you added ${sum} ${cause}. Thank you!`,
      hist: 'A line will appear in the history in the app.',
      more: 'Help again',
      close: 'You can close this page.',
    },
    err: {
      expiredH: 'This link has expired',
      expired: 'In the app, open “Chilliki → Good deeds” and tap “Turn into real help” again. If the app shows a code, type it here: it works for 30 minutes.',
      expiredPaid: 'If you have already paid, there is no need to pay again.',
      offH: 'This page is switched off for now',
      off: 'The Chilliki stay where they are. Please look in later.',
      notReady: 'Payments are not open yet. The Chilliki stay where they are.',
      payOff: 'The payment page is not available right now. Please try again a little later. The Chilliki stay where they are.',
      net: 'We could not reach the server. Check your connection and try again.',
      intent: 'The payment could not be started. Please try again.',
      slow: 'Too many attempts. Please try again later.',
      retry: 'Try again',
    },
    loading: 'One moment…',
    contact: 'Questions',
    foot: { privacy: 'Privacy', terms: 'Terms', impressum: 'Legal notice', refund: 'Refunds' },
    noDemoPay: 'Demo: the bank’s page is not opened.',
  },
  de: {
    title: 'Chill Move: Aus dem Anteil fürs Gute wird echte Hilfe',
    h: 'Aus dem Anteil fürs Gute wird echte Hilfe',
    chiliki: (n) => `${n} Chilliki`,
    forCause: { kids: 'für den Kindersport', animals: 'für Tiere', elderly: 'für ältere Menschen', trees: 'für Sakura-Bäume' },
    enter: {
      lead: 'Ihr Kind gibt in der App Chilliki für einen guten Zweck. Hier können Sie diesen Zweck mit eigenem Geld unterstützen.',
      where: 'Am einfachsten öffnen Sie diese Seite aus der App: „Chilliki → Gute Taten → In echte Hilfe verwandeln“. Einen Code brauchen Sie nur, wenn sich die Seite nicht von selbst geöffnet hat: Dann zeigt die App 8 Zeichen, sie gelten 30 Minuten.',
      label: 'Code aus der App', btn: 'Weiter',
      short: 'Der Code hat 8 Zeichen.',
      bad: 'Der Code passt nicht. Bitte prüfen Sie ihn in der App und geben Sie ihn noch einmal ein.',
      many: 'Zu viele Versuche. Bitte warten Sie eine Minute und versuchen Sie es noch einmal.',
      lost: 'Wenn Sie bezahlt haben, wird die Zahlung berücksichtigt: Im Verlauf in der App erscheint ein Eintrag. Um hier weiterzumachen, öffnen Sie den Link aus der App noch einmal oder geben Sie einen neuen Code ein.',
    },
    list: {
      h: 'Chilliki, die Ihr Kind gegeben hat',
      lead: 'Wählen Sie einen Zweck: Eine Zahlung geht an einen Zweck.',
      none: 'Im Moment ist hier nichts. Wenn Ihr Kind Chilliki für einen guten Zweck gibt, sehen Sie sie auf dieser Seite.',
      collected: (sum) => `Gesammelt: ${sum}`,
    },
    pick: {
      h: 'Wie viel überweisen',
      rate: (r) => `Sie geben ${r} pro Chilliki`,
      help: 'Ihre Hilfe',
      least: 'kleinster Betrag', most: 'größter Betrag',
      own: 'Eigener Betrag, $',
      range: (min, max) => `Von ${min} bis ${max}.`,
      about: (uah) => `Auf der Seite von monobank sind das etwa ${uah}.`,
      mono: 'Sie zahlen auf einer Seite von monobank: Karte aus jedem Land, Apple Pay oder Google Pay.',
      where: 'Was zusammenkommt, leiten wir selbst an diesen Zweck weiter, in erster Linie in der Ukraine.',
      stats: 'Wie viel schon gesammelt wurde',
      btn: 'Bezahlen',
    },
    pay: {
      h: 'Zahlung',
      uah: (sum, rate, one) => `Die Seite von monobank zeigt den Betrag in Hrywnja: ${sum} (Kurs der Nationalbank der Ukraine: ${rate} für ${one}).`,
      uahPlain: 'Die Seite von monobank zeigt den Betrag in Hrywnja, zum offiziellen Kurs der Nationalbank der Ukraine.',
      usd: 'Die Seite von monobank zeigt den Betrag in US-Dollar.',
      card: 'Die Bank Ihrer Karte rechnet ihn in Ihre Währung um, die Abbuchung kann etwas abweichen.',
      btn: 'Zur Zahlung',
      sameTab: 'Nach der Zahlung kommen Sie hierher zurück.',
      wait: 'Wir warten auf die Bestätigung der Bank',
      waitNote: 'Diese Seite aktualisiert sich von selbst.',
      resume: 'Zurück zur Zahlungsseite',
      late: 'Ich habe bezahlt, aber es kommt keine Bestätigung',
      stopped: 'Die Bestätigung ist noch nicht da.',
      again: 'Noch einmal prüfen',
      gone: 'Es kam keine Bestätigung, und diese Zahlung gilt nicht mehr. Die Chilliki sind noch da.',
      failed: 'Die Bank meldet, dass die Zahlung nicht durchgegangen ist. Die Chilliki sind noch da: Sie können es noch einmal versuchen.',
      returned: 'Die Bank meldet, dass die Zahlung auf die Karte zurückgebucht wurde. Die Chilliki sind noch da.',
      back: 'Zurück zur Auswahl',
    },
    claim: {
      h: 'Wir prüfen von Hand',
      lead: 'Schreiben Sie uns, wann und wie viel Sie bezahlt haben.',
      time: 'Uhrzeit der Zahlung', sum: 'Betrag', note: 'Anmerkung (optional)', btn: 'Senden',
      ok: 'Danke. Wir prüfen von Hand innerhalb von 2 Werktagen.',
      okNote: 'Wenn die Zahlung durchgegangen ist, wird sie berücksichtigt, und im Verlauf in der App erscheint ein Eintrag.',
    },
    done: {
      text: (n, sum, cause) => `Ihr Kind hat ${n} Chilliki gegeben, Sie haben ${sum} ${cause} dazugegeben. Danke!`,
      hist: 'Der Eintrag erscheint im Verlauf in der App.',
      more: 'Noch einmal helfen',
      close: 'Sie können diese Seite schließen.',
    },
    err: {
      expiredH: 'Der Link ist abgelaufen',
      expired: 'Öffnen Sie in der App „Chilliki → Gute Taten“ und tippen Sie noch einmal auf „In echte Hilfe verwandeln“. Zeigt die App einen Code, geben Sie ihn hier ein: Er gilt 30 Minuten.',
      expiredPaid: 'Wenn Sie schon bezahlt haben, müssen Sie nicht noch einmal zahlen.',
      offH: 'Diese Seite ist gerade ausgeschaltet',
      off: 'Die Chilliki bleiben erhalten. Schauen Sie später noch einmal vorbei.',
      notReady: 'Zahlungen sind noch nicht freigeschaltet. Die Chilliki bleiben erhalten.',
      payOff: 'Die Zahlungsseite ist gerade nicht erreichbar. Bitte versuchen Sie es etwas später noch einmal. Die Chilliki bleiben erhalten.',
      net: 'Der Server ist nicht erreichbar. Bitte prüfen Sie die Verbindung und versuchen Sie es noch einmal.',
      intent: 'Die Zahlung ließ sich nicht starten. Bitte versuchen Sie es noch einmal.',
      slow: 'Zu viele Versuche. Bitte versuchen Sie es später noch einmal.',
      retry: 'Noch einmal versuchen',
    },
    loading: 'Einen Moment…',
    contact: 'Fragen',
    foot: { privacy: 'Datenschutz', terms: 'Nutzungsbedingungen', impressum: 'Impressum', refund: 'Rückerstattung' },
    noDemoPay: 'Demo: Die Seite der Bank wird nicht geöffnet.',
  },
  uk: {
    title: 'Chill Move: чіліки добра стають справжньою допомогою',
    h: 'Перетворити чіліки добра на справжню допомогу',
    chiliki: (n) => `${n} ${slav(n, 'чілік', 'чіліки', 'чіліків')}`,
    forCause: { kids: 'для дитячого спорту', animals: 'для допомоги тваринам', elderly: 'для допомоги літнім людям', trees: 'для висаджування сакур' },
    enter: {
      lead: 'Дитина віддає чіліки на добру справу в застосунку. Тут ви можете підтримати цю справу своїми грошима.',
      where: 'Найпростіше відкрити цю сторінку із застосунку: «Чіліки → Добрі справи → Перетворити на справжню допомогу». Код потрібен, лише якщо сторінка не відкрилася сама: тоді застосунок покаже 8 знаків, вони діють 30 хвилин.',
      label: 'Код із застосунку', btn: 'Продовжити',
      short: 'У коді 8 знаків.',
      bad: 'Код не підійшов. Перевірте його в застосунку й введіть ще раз.',
      many: 'Забагато спроб. Зачекайте хвилину і спробуйте ще раз.',
      lost: 'Якщо ви оплатили, платіж буде зараховано: в історії в застосунку з’явиться рядок. Щоб продовжити тут, відкрийте посилання із застосунку ще раз або введіть новий код.',
    },
    list: {
      h: 'Чіліки, які віддала дитина',
      lead: 'Оберіть одну справу: одна оплата йде на одну справу.',
      none: 'Зараз тут нічого немає. Коли дитина віддасть чіліки на добру справу, ви побачите їх на цій сторінці.',
      collected: (sum) => `Зібрано: ${sum}`,
    },
    pick: {
      h: 'Скільки переказати',
      rate: (r) => `ви додаєте ${r} за чілік`,
      help: 'ваша допомога',
      least: 'найменша сума', most: 'найбільша сума',
      own: 'Своя сума, $',
      range: (min, max) => `Від ${min} до ${max}.`,
      about: (uah) => `На сторінці monobank це приблизно ${uah}.`,
      mono: 'Оплата на сторінці monobank: картка будь-якої країни, Apple Pay або Google Pay.',
      where: 'Зібране ми самі спрямовуємо на цю добру справу, насамперед в Україні.',
      stats: 'Скільки вже зібрано',
      btn: 'Оплатити',
    },
    pay: {
      h: 'Оплата',
      uah: (sum, rate, one) => `На сторінці monobank сума буде в гривнях: ${sum} (курс Національного банку України: ${rate} за ${one}).`,
      uahPlain: 'На сторінці monobank сума буде в гривнях, за офіційним курсом Національного банку України.',
      usd: 'На сторінці monobank сума буде в доларах США.',
      card: 'Банк картки перерахує її у вашу валюту, списання може трохи відрізнятися.',
      btn: 'Перейти до оплати',
      sameTab: 'Після оплати ви повернетеся сюди.',
      wait: 'Чекаємо підтвердження від банку',
      waitNote: 'Сторінка оновиться сама.',
      resume: 'Повернутися до оплати',
      late: 'Я оплатив(ла), але підтвердження немає',
      stopped: 'Підтвердження поки не надійшло.',
      again: 'Перевірити ще раз',
      gone: 'Підтвердження не надійшло, і ця оплата більше не діє. Чіліки лишилися на місці.',
      failed: 'Банк повідомляє, що оплата не пройшла. Чіліки лишилися на місці: можна спробувати ще раз.',
      returned: 'Банк повідомляє, що оплату повернено на картку. Чіліки лишилися на місці.',
      back: 'Назад до справ',
    },
    claim: {
      h: 'Перевіримо вручну',
      lead: 'Напишіть, коли і скільки ви оплатили.',
      time: 'Час оплати', sum: 'Сума', note: 'Примітка (необов’язково)', btn: 'Надіслати',
      ok: 'Дякуємо. Перевіримо вручну протягом 2 робочих днів.',
      okNote: 'Якщо оплата пройшла, її буде зараховано, і в історії в застосунку з’явиться рядок.',
    },
    done: {
      text: (n, sum, cause) => `Дитина віддала ${n} ${slav(n, 'чілік', 'чіліки', 'чіліків')}, ви додали ${sum} ${cause}. Дякуємо!`,
      hist: 'Рядок з’явиться в історії в застосунку.',
      more: 'Допомогти ще',
      close: 'Сторінку можна закрити.',
    },
    err: {
      expiredH: 'Посилання застаріло',
      expired: 'Відкрийте в застосунку «Чіліки → Добрі справи» і натисніть «Перетворити на справжню допомогу» ще раз. Якщо застосунок покаже код, введіть його тут: він діє 30 хвилин.',
      expiredPaid: 'Якщо ви вже оплатили, платити вдруге не потрібно.',
      offH: 'Цю сторінку поки вимкнено',
      off: 'Чіліки лишаються на місці. Зазирніть пізніше.',
      notReady: 'Оплату ще не підключено. Чіліки лишаються на місці.',
      payOff: 'Сторінка оплати зараз недоступна. Спробуйте трохи пізніше. Чіліки лишаються на місці.',
      net: 'Не вдалося зв’язатися із сервером. Перевірте інтернет і спробуйте ще раз.',
      intent: 'Не вдалося почати оплату. Спробуйте ще раз.',
      slow: 'Забагато спроб. Спробуйте пізніше.',
      retry: 'Спробувати ще раз',
    },
    loading: 'Хвилинку…',
    contact: 'Запитання',
    foot: { privacy: 'Конфіденційність', terms: 'Умови', impressum: 'Реквізити', refund: 'Повернення коштів' },
    noDemoPay: 'Демо: сторінка банку не відкривається.',
  },
  fr: {
    title: `Chill Move${NB}: la part solidaire devient une aide réelle`,
    h: 'Transformer la part solidaire en aide réelle',
    chiliki: (n) => `${n} Chilliki`,
    forCause: { kids: 'pour le sport des enfants', animals: 'pour l’aide aux animaux', elderly: 'pour l’aide aux personnes âgées', trees: 'pour planter des sakuras' },
    enter: {
      lead: 'Votre enfant donne des Chilliki à une bonne cause dans l’appli. Ici, vous pouvez soutenir cette cause avec votre propre argent.',
      where: `Le plus simple est d’ouvrir cette page depuis l’appli${NB}: «${NB}Chilliki → Bonnes actions → Transformer en vraie aide${NB}». Un code n’est nécessaire que si la page ne s’est pas ouverte toute seule${NB}: l’appli affiche alors 8 caractères, valables 30 minutes.`,
      label: 'Code de l’appli', btn: 'Continuer',
      short: 'Le code compte 8 caractères.',
      bad: 'Ce code ne convient pas. Vérifiez-le dans l’appli et saisissez-le de nouveau.',
      many: 'Trop de tentatives. Patientez une minute, puis réessayez.',
      lost: `Si vous avez payé, le paiement sera pris en compte${NB}: une ligne apparaîtra dans l’historique de l’appli. Pour continuer ici, ouvrez de nouveau le lien depuis l’appli ou saisissez un nouveau code.`,
    },
    list: {
      h: 'Les Chilliki donnés par votre enfant',
      lead: `Choisissez une cause${NB}: un paiement va à une seule cause.`,
      none: 'Il n’y a rien ici pour le moment. Quand votre enfant donnera des Chilliki à une bonne cause, vous les verrez sur cette page.',
      collected: (sum) => `Collecté${NB}: ${sum}`,
    },
    pick: {
      h: 'Combien envoyer',
      rate: (r) => `vous ajoutez ${r} par Chilliki`,
      help: 'votre aide',
      least: 'montant minimum', most: 'montant maximum',
      own: 'Votre montant, $',
      range: (min, max) => `De ${min} à ${max}.`,
      about: (uah) => `Sur la page de monobank, cela fait environ ${uah}.`,
      mono: `Vous payez sur une page de monobank${NB}: carte de n’importe quel pays, Apple Pay ou Google Pay.`,
      where: 'Ce qui est collecté, nous le dirigeons nous-mêmes vers cette cause, en premier lieu en Ukraine.',
      stats: 'Combien a déjà été collecté',
      btn: 'Payer',
    },
    pay: {
      h: 'Paiement',
      uah: (sum, rate, one) => `La page de monobank affiche le montant en hryvnias${NB}: ${sum} (cours de la Banque nationale d’Ukraine${NB}: ${rate} pour ${one}).`,
      uahPlain: 'La page de monobank affiche le montant en hryvnias, au cours officiel de la Banque nationale d’Ukraine.',
      usd: 'La page de monobank affiche le montant en dollars américains.',
      card: 'La banque de votre carte le convertit dans votre devise, le montant débité peut légèrement différer.',
      btn: 'Aller au paiement',
      sameTab: 'Après le paiement, vous revenez ici.',
      wait: 'Nous attendons la confirmation de la banque',
      waitNote: 'Cette page se met à jour toute seule.',
      resume: 'Revenir à la page de paiement',
      late: 'J’ai payé, mais aucune confirmation n’arrive',
      stopped: 'La confirmation n’est pas encore arrivée.',
      again: 'Vérifier à nouveau',
      gone: 'Aucune confirmation n’est arrivée, et ce paiement n’est plus valable. Les Chilliki sont toujours là.',
      failed: `La banque indique que le paiement n’a pas abouti. Les Chilliki sont toujours là${NB}: vous pouvez réessayer.`,
      returned: 'La banque indique que le paiement a été reversé sur la carte. Les Chilliki sont toujours là.',
      back: 'Retour aux causes',
    },
    claim: {
      h: 'Nous vérifierons à la main',
      lead: 'Indiquez quand et combien vous avez payé.',
      time: 'Heure du paiement', sum: 'Montant', note: 'Remarque (facultatif)', btn: 'Envoyer',
      ok: 'Merci. Nous vérifierons à la main sous 2 jours ouvrés.',
      okNote: 'Si le paiement est passé, il sera pris en compte et une ligne apparaîtra dans l’historique de l’appli.',
    },
    done: {
      text: (n, sum, cause) => `Votre enfant a donné ${n} Chilliki, vous avez ajouté ${sum} ${cause}. Merci${NB}!`,
      hist: 'Une ligne apparaîtra dans l’historique de l’appli.',
      more: 'Aider encore',
      close: 'Vous pouvez fermer cette page.',
    },
    err: {
      expiredH: 'Ce lien a expiré',
      expired: `Dans l’appli, ouvrez «${NB}Chilliki → Bonnes actions${NB}» et touchez de nouveau «${NB}Transformer en vraie aide${NB}». Si l’appli affiche un code, saisissez-le ici${NB}: il est valable 30 minutes.`,
      expiredPaid: 'Si vous avez déjà payé, inutile de payer une seconde fois.',
      offH: 'Cette page est désactivée pour le moment',
      off: 'Les Chilliki restent en place. Revenez plus tard.',
      notReady: 'Les paiements ne sont pas encore ouverts. Les Chilliki restent en place.',
      payOff: 'La page de paiement n’est pas disponible pour le moment. Réessayez un peu plus tard. Les Chilliki restent en place.',
      net: 'Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.',
      intent: 'Le paiement n’a pas pu démarrer. Réessayez.',
      slow: 'Trop de tentatives. Réessayez plus tard.',
      retry: 'Réessayer',
    },
    loading: 'Un instant…',
    contact: 'Questions',
    foot: { privacy: 'Confidentialité', terms: 'Conditions d’utilisation', impressum: 'Mentions légales', refund: 'Remboursements' },
    noDemoPay: `Démo${NB}: la page de la banque ne s’ouvre pas.`,
  },
  ar: {
    title: 'Chill Move: حصة الخير تصبح مساعدة حقيقية',
    h: 'تحويل حصة الخير إلى مساعدة حقيقية',
    chiliki: (n) => `${n} تشيليكي`,
    forCause: { kids: 'لرياضة الأطفال', animals: 'لمساعدة الحيوانات', elderly: 'لمساعدة كبار السن', trees: 'لزراعة أشجار الساكورا' },
    enter: {
      lead: 'يعطي طفلكم تشيليكي لعمل خير في التطبيق. وهنا يمكنكم دعم هذا العمل من مالكم.',
      where: 'الأسهل أن تفتحوا هذه الصفحة من التطبيق: «تشيليكي ← أعمال الخير ← تحويل إلى مساعدة حقيقية». لا تحتاجون إلى الرمز إلا إذا لم تُفتح الصفحة تلقائيًا: عندها يعرض التطبيق رمزًا من 8 خانات، وهو صالح لمدة 30 دقيقة.',
      label: 'الرمز من التطبيق', btn: 'متابعة',
      short: 'يتكوّن الرمز من 8 خانات.',
      bad: 'لم يُقبل هذا الرمز. تحققوا منه في التطبيق واكتبوه مرة أخرى.',
      many: 'محاولات أكثر من اللازم. انتظروا دقيقة من فضلكم، ثم حاولوا مرة أخرى.',
      lost: 'إذا كنتم قد دفعتم، فستُحتسب الدفعة: سيظهر سطر في السجل في التطبيق. للمتابعة هنا، افتحوا الرابط من التطبيق مرة أخرى أو اكتبوا رمزًا جديدًا.',
    },
    list: {
      h: 'تشيليكي التي أعطاها طفلكم',
      lead: 'اختاروا عمل خير واحدًا: كل دفعة تذهب إلى عمل خير واحد.',
      none: 'لا يوجد شيء هنا الآن. عندما يعطي طفلكم تشيليكي لعمل خير، ستظهر على هذه الصفحة.',
      collected: (sum) => `تم جمع ${sum}`,
    },
    pick: {
      h: 'كم تودون أن ترسلوا؟',
      rate: (r) => `تضيفون ${r} عن كل تشيليكي`,
      help: 'مساعدتكم',
      least: 'أصغر مبلغ', most: 'أكبر مبلغ',
      own: 'مبلغ من اختياركم، $',
      range: (min, max) => `من ${min} إلى ${max}.`,
      about: (uah) => `على صفحة monobank يساوي هذا نحو ${uah}.`,
      mono: 'الدفع على صفحة monobank: بطاقة من أي بلد أو Apple Pay أو Google Pay.',
      where: 'ما يُجمع نوجّهه بأنفسنا إلى عمل الخير هذا، وفي المقام الأول في أوكرانيا.',
      stats: 'كم تم جمعه حتى الآن',
      btn: 'دفع',
    },
    pay: {
      h: 'الدفع',
      uah: (sum, rate, one) => `تعرض صفحة monobank المبلغ بالهريفنيا: ${sum} (سعر الصرف لدى البنك الوطني الأوكراني: ${rate} مقابل ${one}).`,
      uahPlain: 'تعرض صفحة monobank المبلغ بالهريفنيا، بسعر الصرف الرسمي للبنك الوطني الأوكراني.',
      usd: 'تعرض صفحة monobank المبلغ بالدولار الأمريكي.',
      card: 'البنك الذي أصدر بطاقتكم يحوّل المبلغ إلى عملتكم، لذلك قد يختلف المبلغ المخصوم قليلًا.',
      btn: 'الانتقال إلى الدفع',
      sameTab: 'بعد الدفع تعودون إلى هنا.',
      wait: 'في انتظار تأكيد البنك',
      waitNote: 'يتم تحديث هذه الصفحة تلقائيًا.',
      resume: 'العودة إلى صفحة الدفع',
      late: 'دفعتُ، لكن التأكيد لم يصل',
      stopped: 'لم يصل التأكيد بعد.',
      again: 'التحقق مرة أخرى',
      gone: 'لم يصل التأكيد، ولم تعد هذه الدفعة سارية. تشيليكي ما زالت في مكانها.',
      failed: 'يفيد البنك بأن الدفع لم يتم. تشيليكي ما زالت في مكانها: يمكنكم المحاولة مرة أخرى.',
      returned: 'يفيد البنك بأن المبلغ أُعيد إلى البطاقة. تشيليكي ما زالت في مكانها.',
      back: 'العودة إلى أعمال الخير',
    },
    claim: {
      h: 'سنتحقق يدويًا',
      lead: 'اكتبوا لنا متى دفعتم وكم دفعتم.',
      time: 'وقت الدفع', sum: 'المبلغ', note: 'ملاحظة (اختياري)', btn: 'إرسال',
      ok: 'شكرًا لكم. سنتحقق يدويًا خلال يومَي عمل.',
      okNote: 'إذا تم الدفع، فستُحتسب الدفعة، وسيظهر سطر في السجل في التطبيق.',
    },
    done: {
      text: (n, sum, cause) => `أعطى طفلكم ${n} تشيليكي، وأضفتم ${sum} ${cause}. شكرًا لكم!`,
      hist: 'سيظهر سطر في السجل في التطبيق.',
      more: 'تقديم مساعدة أخرى',
      close: 'يمكنكم إغلاق هذه الصفحة.',
    },
    err: {
      expiredH: 'انتهت صلاحية هذا الرابط',
      expired: 'افتحوا في التطبيق «تشيليكي ← أعمال الخير» واضغطوا على «تحويل إلى مساعدة حقيقية» مرة أخرى. وإذا عرض التطبيق رمزًا، فاكتبوه هنا: إنه صالح لمدة 30 دقيقة.',
      expiredPaid: 'إذا كنتم قد دفعتم بالفعل، فلا حاجة إلى الدفع مرة أخرى.',
      offH: 'هذه الصفحة متوقفة الآن',
      off: 'تشيليكي تبقى في مكانها. عودوا لاحقًا من فضلكم.',
      notReady: 'الدفع غير متاح بعد. تشيليكي تبقى في مكانها.',
      payOff: 'صفحة الدفع غير متاحة الآن. حاولوا مرة أخرى بعد قليل. تشيليكي تبقى في مكانها.',
      net: 'تعذّر الاتصال بالخادم. تحققوا من الإنترنت وحاولوا مرة أخرى.',
      intent: 'تعذّر بدء الدفع. حاولوا مرة أخرى.',
      slow: 'محاولات أكثر من اللازم. حاولوا مرة أخرى لاحقًا.',
      retry: 'المحاولة مرة أخرى',
    },
    loading: 'لحظة…',
    contact: 'للأسئلة',
    foot: { privacy: 'الخصوصية', terms: 'الشروط', impressum: 'البيانات القانونية', refund: 'استرداد الأموال' },
    noDemoPay: 'عرض تجريبي: صفحة البنك لا تُفتح.',
  },
  ru: {
    title: 'Chill Move: чилики добра становятся настоящей помощью',
    h: 'Превратить чилики добра в настоящую помощь',
    chiliki: (n) => `${n} ${slav(n, 'чилик', 'чилика', 'чиликов')}`,
    forCause: { kids: 'для детского спорта', animals: 'для помощи животным', elderly: 'для помощи пожилым людям', trees: 'для посадки сакур' },
    enter: {
      lead: 'Ребёнок отдаёт чилики на доброе дело в приложении. Здесь вы можете поддержать это дело своими деньгами.',
      where: 'Проще всего открыть эту страницу из приложения: «Чилики → Добрые дела → Превратить в настоящую помощь». Код нужен, только если страница не открылась сама: тогда приложение покажет 8 знаков, они действуют 30 минут.',
      label: 'Код из приложения', btn: 'Продолжить',
      short: 'В коде 8 знаков.',
      bad: 'Код не подошёл. Проверьте его в приложении и введите ещё раз.',
      many: 'Слишком много попыток. Подождите минуту и попробуйте ещё раз.',
      lost: 'Если вы оплатили, платёж будет учтён: в истории в приложении появится строка. Чтобы продолжить здесь, откройте ссылку из приложения ещё раз или введите новый код.',
    },
    list: {
      h: 'Чилики, которые отдал ребёнок',
      lead: 'Выберите одно дело: одна оплата идёт на одно дело.',
      none: 'Сейчас здесь ничего нет. Когда ребёнок отдаст чилики на доброе дело, вы увидите их на этой странице.',
      collected: (sum) => `Собрано: ${sum}`,
    },
    pick: {
      h: 'Сколько перевести',
      rate: (r) => `вы добавляете ${r} за чилик`,
      help: 'ваша помощь',
      least: 'наименьшая сумма', most: 'наибольшая сумма',
      own: 'Своя сумма, $',
      range: (min, max) => `От ${min} до ${max}.`,
      about: (uah) => `На странице monobank это примерно ${uah}.`,
      mono: 'Оплата на странице monobank: карта любой страны, Apple Pay или Google Pay.',
      where: 'Собранное мы сами направляем на это доброе дело, в первую очередь в Украине.',
      stats: 'Сколько уже собрано',
      btn: 'Оплатить',
    },
    pay: {
      h: 'Оплата',
      uah: (sum, rate, one) => `На странице monobank сумма будет в гривнах: ${sum} (курс Национального банка Украины: ${rate} за ${one}).`,
      uahPlain: 'На странице monobank сумма будет в гривнах, по официальному курсу Национального банка Украины.',
      usd: 'На странице monobank сумма будет в долларах США.',
      card: 'Банк карты пересчитает её в вашу валюту, списание может немного отличаться.',
      btn: 'Перейти к оплате',
      sameTab: 'После оплаты вы вернётесь сюда.',
      wait: 'Ждём подтверждение от банка',
      waitNote: 'Страница обновится сама.',
      resume: 'Вернуться к оплате',
      late: 'Я оплатил(а), но подтверждения нет',
      stopped: 'Подтверждение пока не пришло.',
      again: 'Проверить ещё раз',
      gone: 'Подтверждение не пришло, и эта оплата больше не действует. Чилики остались на месте.',
      failed: 'Банк сообщает, что оплата не прошла. Чилики остались на месте: можно попробовать ещё раз.',
      returned: 'Банк сообщает, что оплата возвращена на карту. Чилики остались на месте.',
      back: 'Назад к делам',
    },
    claim: {
      h: 'Проверим вручную',
      lead: 'Напишите, когда и сколько вы оплатили.',
      time: 'Время оплаты', sum: 'Сумма', note: 'Примечание (необязательно)', btn: 'Отправить',
      ok: 'Спасибо. Проверим вручную в течение 2 рабочих дней.',
      okNote: 'Если оплата прошла, она будет учтена, и в истории в приложении появится строка.',
    },
    done: {
      text: (n, sum, cause) => `Ребёнок отдал ${n} ${slav(n, 'чилик', 'чилика', 'чиликов')}, вы добавили ${sum} ${cause}. Спасибо!`,
      hist: 'Строка появится в истории в приложении.',
      more: 'Помочь ещё',
      close: 'Страницу можно закрыть.',
    },
    err: {
      expiredH: 'Ссылка устарела',
      expired: 'Откройте в приложении «Чилики → Добрые дела» и нажмите «Превратить в настоящую помощь» ещё раз. Если приложение покажет код, введите его здесь: он действует 30 минут.',
      expiredPaid: 'Если вы уже оплатили, платить второй раз не нужно.',
      offH: 'Эта страница пока выключена',
      off: 'Чилики остаются на месте. Загляните позже.',
      notReady: 'Оплата ещё не подключена. Чилики остаются на месте.',
      payOff: 'Страница оплаты сейчас недоступна. Попробуйте немного позже. Чилики остаются на месте.',
      net: 'Не получилось связаться с сервером. Проверьте интернет и попробуйте ещё раз.',
      intent: 'Не получилось начать оплату. Попробуйте ещё раз.',
      slow: 'Слишком много попыток. Попробуйте позже.',
      retry: 'Попробовать ещё раз',
    },
    loading: 'Секунду…',
    contact: 'Вопросы',
    foot: { privacy: 'Конфиденциальность', terms: 'Условия', impressum: 'Реквизиты', refund: 'Возврат средств' },
    noDemoPay: 'Демо: страница банка не открывается.',
  },
};
