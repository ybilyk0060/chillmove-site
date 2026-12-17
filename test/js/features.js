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
export const FEATURES = {
  life: true,
};
