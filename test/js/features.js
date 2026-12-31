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
// `lifeInFamily` (owner 22.12.2026: «grown-up life» is part of the Family plan): while it is false the block
// «Grown-up life» and the Family list (js/full.js) say «from version 1.0.10»; true drops that. Set it to true when
// 1.0.10 is out in both stores.
//
// `v1011` (27.12.2026): whether 1.0.11 is out in both stores, in Google Play as build 116 or newer (30.12.2026: the
// morning texts name the bed and the parent's «yes», which 112 and 115 do not have). Then the home page also shows the morning routine, the
// three push-ups, entering as the child for 10 minutes, and Arabic among the languages (js/full.js); the quiz answer
// about mornings names the routine (js/land.js); the Arabic line «the app has no Arabic yet» goes (js/land.js,
// js/app.js, js/mquiz-page.js, js/give-page.js). Switch `var V1011` in home/pair.html and home/get.html with it.
export const FEATURES = {
  life: true,
  lifeInFamily: true, // 30.12.2026: 1.0.10 is out in the App Store, Google Play sells 1.0.11
  v1011: false,
  giving: true, // owner 18.12.2026: «Выкладывай» (the function is deployed; the merchant token is the owner's to enter)
};
