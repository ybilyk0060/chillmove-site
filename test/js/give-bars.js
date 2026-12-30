// The bars beside the money collected for every cause (owner 18.12.2026: «какая-то полоса возле этих добрых
// дел, возле каждого доброго дела»): on mission.html (the counter, #collected) and under every cause on
// give.html. One place for both pages: the goals, the colours, how long a bar is and what it says.
//   Without a goal: a bar is the cause's part of all the money collected for the four causes, so the
//   four bars together make the whole. When nothing is collected every bar is an empty track: no made-up
//   minimum, no «0%».
//   With a goal (owner 30.12.2026: «эту линию, которая уменьшается… с каждым донатом»): the bar is what is
//   LEFT to the goal. It starts full, gets shorter with every payment and is empty when the goal is reached;
//   a short line goes with it: «до цели осталось $999». Money already passed on belongs to the goal before, so
//   the next goal starts from a full bar again.
// No percentage is written anywhere: what a screen reader says for a bar is the cause and the sum.
import { CAUSES } from './give-api.js';
import { TEXT as GIVE, usd } from './give-text.js';

// The goals, in cents of a US dollar (100000 is $1,000); null is no goal. Owner 30.12.2026: $1,000 for every
// cause; when it is reached, the money is passed on.
export const GOALS = Object.freeze({ kids: 100000, animals: 100000, elderly: 100000, trees: 100000 });
// Only for ?demo=goals on a developer's machine: how the bars look once there are goals.
export const DEMO_GOALS = Object.freeze({ kids: 50000, animals: 100000, elderly: 30000, trees: 20000 });
export const goalsFor = (demo) => (demo === 'goals' ? DEMO_GOALS : GOALS);

// Every cause has its own soft colour on the dark pages: sport green, animals amber, elderly people lavender,
// the sakura pink.
export const BAR_COLORS = Object.freeze({ kids: '#6FD49A', animals: '#F2C46D', elderly: '#A99BFF', trees: '#FF9FC7' });

// «до цели осталось $999»: what is left to the goal, in the page's language.
const LEFT = {
  en: (s) => `${s} to go`, de: (s) => `noch ${s} bis zum Ziel`, uk: (s) => `до цілі залишилося ${s}`,
  fr: (s) => `encore ${s} à réunir`, ar: (s) => `يتبقى ${s} لبلوغ الهدف`, ru: (s) => `до цели осталось ${s}`,
};
export const leftText = (cents, lang) => (LEFT[lang] || LEFT.en)(usd(cents, lang));

const money = (v) => (Number.isFinite(v) && v > 0 ? Math.round(v) : 0);
const isGoal = (g) => Number.isInteger(g) && g > 0;

// collected: the money of every cause in cents ({kids: 18650, …}); title(cause): the cause's name; passed: what
// has been passed on already, in cents.
// For every cause: pct (how full the bar is, 0–100), goal (cents, or null), left (cents to the goal, or null),
// sum (the money collected), togo («до цели осталось $999», '' without a goal), text (both together), label (the cause and the
// text, for a screen reader).
export function bars(collected, lang, title, goals = GOALS, passed = {}) {
  const got = Object.fromEntries(CAUSES.map((c) => [c, money(collected?.[c])]));
  const total = CAUSES.reduce((s, c) => s + got[c], 0);
  const t = GIVE[lang] || GIVE.en;
  return Object.fromEntries(CAUSES.map((c) => {
    const goal = isGoal(goals?.[c]) ? goals[c] : null;
    const left = goal ? Math.max(0, goal - Math.max(0, got[c] - money(passed?.[c]))) : null;
    const part = goal ? left / goal : total ? got[c] / total : 0;
    const sum = usd(got[c], lang);
    const togo = goal ? leftText(left, lang) : '';
    const text = goal ? sum + ' · ' + togo : sum;
    return [c, { pct: Math.round(part * 1000) / 10, goal, left, sum, togo, text, label: title(c) + '. ' + t.list.collected(text), color: BAR_COLORS[c] }];
  }));
}

// What the bar element carries: a progress bar from 0 to 100 whose spoken value is the sum, not a number of
// per cent. `hidden`: inside a button, whose name already says the cause and the sum, the bar is only drawn.
export const barAttrs = (b, hidden = false) => (hidden ? { 'aria-hidden': 'true' } : {
  role: 'progressbar', 'aria-label': b.label, 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(b.pct), 'aria-valuetext': b.text,
});
// The filled part: its length and the cause's colour.
export const fillStyle = (b) => 'width:' + b.pct + '%;background:' + b.color;
