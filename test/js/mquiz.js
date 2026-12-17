// The mission quiz (owner 17.12.2026): a test quiz next to the mission page, at /quiz-mission.html.
// The quiz of the home page (quiz.html, js/land.js) stays as it is; this one adds what the mission page
// adds: the giving share (every child), «grown-up life» from 8 (the week's Chilliki as pay, the room, a tax
// for something the whole family shares), pocket money, saving or spending, «first what has to be paid,
// then the wishes». Each question teaches one thing in one line (the hint under it).
// Here: only shapes and rules. Texts: js/mquiz-text.js. The page: js/mquiz-page.js.
// Answer indexes follow the order of the options in the texts.
import { CHILLIKI } from './quiz.js';

// `from8`: asked only when the child is 8 or older. `soon`: about something that is not in the store
// version of the app yet (the hint carries a «Soon» chip, as the mission page does).
export const QUESTIONS = [
  { id: 'age', icons: ['🧸', '🎒', '🧭', '🎧'] },
  { id: 'device', icons: ['🍏', '🤖', '🏠', '⏳'] },
  { id: 'timesup', icons: ['🙂', '🙏', '🗣️', '🌩️'] },
  { id: 'active', icons: ['⚽', '🚶', '🛋️', '💤'] },
  { id: 'chores', icons: ['✅', '☝️', '🔁', '💬'] },
  { id: 'pocket', icons: ['👛', '🎁', '⏳'] },
  { id: 'spend', icons: ['💨', '🎯', '🔀', '🌱'] },
  { id: 'first', icons: ['📋', '🍦', '🔀'] },
  { id: 'share', icons: ['🫶', '🙏', '🌱'], soon: true },
  { id: 'cause', icons: ['🤸', '🐶', '👵', '🌸'], soon: true },
  { id: 'part', icons: ['🔟', '➕', '🤝'], soon: true },
  { id: 'room', icons: ['🏠', '🏠', '🏠', '⏳'], soon: true, from8: true },
  { id: 'tax', icons: ['🎬', '🚲', '🎁', '🤝'], soon: true, from8: true },
  { id: 'goal', icons: ['🕊️', '🏃', '⏱️', '🌱'] },
];
const BY_ID = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));

// The age answers: 4–6, 7, 8–9, 10 and older. The weekly Chilliki are the app's own (WalletRules: 40 for
// ages 4–6, 60 from 7); «grown-up life» is from 8 (Life.minAge).
export const AGES = [
  { small: true, life: false },
  { small: false, life: false },
  { small: false, life: true },
  { small: false, life: true },
];

// The app's rules for the share, the room and the tax (app/lib/features/life/domain/life.dart).
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
export const LIFE = {
  minAge: 8,
  maxRent: (pay) => Math.floor(pay / 2),
  maxTax: (pay) => Math.floor(pay / 5),
  maxGive: (pay) => Math.floor(pay / 4),
  rentChoices: (pay) => [5, 10, 20].filter((v) => v <= LIFE.maxRent(pay)),
  // A tenth first, then more: a tenth and a fifth of the weekly Chilliki.
  giveChoices: (pay) => [...new Set([10, 5].map((part) => clamp(Math.round(pay / part), 1, Math.max(1, LIFE.maxGive(pay)))))],
  tenth: (pay) => clamp(Math.round(pay / 10), 1, Math.max(1, LIFE.maxGive(pay))),
  defaultTax: (pay) => clamp(Math.round(pay / 10), 1, Math.max(1, LIFE.maxTax(pay))),
  defaultRent: (pay) => clamp(10, 1, Math.max(1, LIFE.maxRent(pay))),
};
// The last answer of «room»: not now.
export const ROOM_LATER = 3;

// Which questions this family is asked, in order. Until the age is known the whole list counts. A child
// under 8 is not asked about the room and the tax; a parent who leaves the mode off is not asked about the tax.
export function flow(ans = {}) {
  const life = ans.age === undefined || AGES[ans.age].life;
  return QUESTIONS.filter((q) => !q.from8 || (life && !(q.id === 'tax' && ans.room === ROOM_LATER))).map((q) => q.id);
}

const ok = (id, v) => Number.isInteger(v) && v >= 0 && v < BY_ID[id].icons.length;

// The question to ask next; null when the quiz is done.
export function next(ans) {
  return flow(ans).find((id) => !ok(id, ans[id])) ?? null;
}
export const isComplete = (ans) => !!ans && typeof ans === 'object' && next(ans) === null;

// The answers without the last one given (the «back» button).
export function back(ans) {
  const given = flow(ans).filter((id) => ok(id, ans[id]));
  const out = {};
  for (const id of given.slice(0, -1)) out[id] = ans[id];
  return out;
}

// Answers travel in the link as one character per question of the whole list: a digit, or «-» for a
// question that was not asked. Anything that does not fit is dropped from the first wrong character on.
export function encode(ans) {
  const asked = flow(ans);
  const s = QUESTIONS.map((q) => (asked.includes(q.id) && ok(q.id, ans[q.id]) ? String(ans[q.id]) : '-')).join('');
  return s.replace(/-+$/, '');
}
export function decode(s) {
  const out = {};
  if (typeof s !== 'string' || s.length > QUESTIONS.length || !/^[\d-]*$/.test(s)) return out;
  for (let i = 0; i < s.length; i++) {
    const id = next(out);
    if (id === null) break;
    const at = QUESTIONS.findIndex((q) => q.id === id);
    // Everything between the last answer and this one must be «-»: questions this family is not asked.
    if (at < i || !/^-*$/.test(s.slice(i, at)) || !ok(id, Number(s[at])) || s[at] === '-') break;
    out[id] = Number(s[at]);
    i = at;
  }
  return out;
}

// The first week, from the answers. Every number is the app's; the week adds up:
// pay − room − tax − share = left.
export function plan(ans) {
  if (!isComplete(ans)) return null;
  const band = AGES[ans.age];
  const pay = band.small ? CHILLIKI.allowanceSmall : CHILLIKI.allowance;
  const more = ans.part === 1;
  const give = more ? LIFE.giveChoices(pay).at(-1) : LIFE.tenth(pay);
  const life = band.life && ans.room !== ROOM_LATER;
  const rent = life ? (LIFE.rentChoices(pay)[ans.room] ?? LIFE.defaultRent(pay)) : 0;
  const tax = life ? LIFE.defaultTax(pay) : 0;
  const left = pay - rent - tax - give;
  const earned = CHILLIKI.exampleMissions * CHILLIKI.perAction;
  return {
    pay, give, more, cause: ans.cause,
    lifeAge: band.life, life, rent, tax, left,
    earned, withMissions: left + earned,
    // For ages 4–6 the app does not swap Chilliki for minutes.
    minutes: !band.small,
    goal: ans.goal,
  };
}
