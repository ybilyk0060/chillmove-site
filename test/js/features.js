// What of the new things the store versions of the app already show to everybody (owner 17.12.2026:
// the giving share is there for every child, «grown-up life» from 8; both go into the product and onto
// the home page).
//
// `life` says whether the App Store and Google Play already carry a version that shows both without the
// test flag (the app compiles them in only with CM_LIFE=true until then). While it is false the two blocks
// of the home page and of mission.html wear the «Coming soon» chip and the answer about the age says «in
// one of the next versions»; set it to true when such a version is out in both stores, and the chips and
// that sentence go. Nothing else on the site depends on it. A new file on purpose (see README: new things
// go into new files).
//
// Owner 17.12.2026 (evening): «we publish without "Coming soon", as what we already do; the app is being
// finished, the site shall have it already». So it is true from now on, ahead of the store version with
// both. The sketch of paying on the website (mission.html) keeps its own «Sketch» chip: that is not built.
//
// `giving` (owner 17.12.2026: «turn the Chilliki of the giving share into real help»): whether the exchange is
// out. It needs three things at once: the server function «giving» deployed with monobank's merchant token set
// (payments go through invoices of the owner's terminal, changed 18.12.2026), and the app version with the card
// «Чилики → Доля добра». While it is false publish.sh leaves give.html out, mission.html keeps the sketch of a
// payment, and no page asks the server (no counter of the money collected anywhere). Set it to true only on the
// owner's word.
//
// `lifeInFamily` (owner 22.12.2026: «grown-up life» is part of the Family plan): the answer about the age says so.
// The app has it from version 1.0.10; set it to true when that version is out in both stores.
export const FEATURES = {
  life: true,
  lifeInFamily: false,
  giving: true, // owner 18.12.2026: «Выкладывай» (the function is deployed; the merchant token is the owner's to enter)
};
