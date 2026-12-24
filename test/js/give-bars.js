// The bars beside the money collected for every cause (owner 18.12.2026: «какая-то полоса возле этих добрых
// дел, возле каждого доброго дела»): on mission.html (the counter, #collected) and under every cause on
// give.html. One place for both pages: the goals, the colours, how long a bar is and what it says.
//   Without a goal (now): a bar is the cause's part of all the money collected for the four causes, so the
//   four bars together make the whole. When nothing is collected every bar is an empty track: no made-up
//   minimum, no «0%».
//   With a goal: the bar is how much of the goal is reached (never more than full), and a short line goes
//   with it: «$186.50 из $500».
// No percentage is written anywhere: what a screen reader says for a bar is the cause and the sum.
import { CAUSES } from './give-api.js';
import { TEXT as GIVE, usd } from './give-text.js';

// The goals, in cents of a US dollar (50000 is $500); null is no goal. The owner sets them; until then none.
export const GOALS = Object.freeze({ kids: null, animals: null, elderly: null, trees: null });
// Only for ?demo=goals on a developer's machine: how the bars look once there are goals.
export const DEMO_GOALS = Object.freeze({ kids: 50000, animals: 100000, elderly: 30000, trees: 20000 });
export const goalsFor = (demo) => (demo === 'goals' ? DEMO_GOALS : GOALS);

// Every cause has its own soft colour on the dark pages: sport green, animals amber, elderly people lavender,
// the sakura pink.
export const BAR_COLORS = Object.freeze({ kids: '#6FD49A', animals: '#F2C46D', elderly: '#A99BFF', trees: '#FF9FC7' });

// «$186.50 из $500»: the money collected and the goal, in the page's language.
const OF = { en: 'of', de: 'von', uk: 'з', fr: 'sur', ar: 'من', ru: 'из' };
export const goalText = (cents, goal, lang) => usd(cents, lang) + ' ' + (OF[lang] || OF.en) + ' ' + usd(goal, lang);

const money = (v) => (Number.isFinite(v) && v > 0 ? Math.round(v) : 0);
const isGoal = (g) => Number.isInteger(g) && g > 0;

// collected: the money of every cause in cents ({kids: 18650, …}); title(cause): the cause's name.
// For every cause: pct (how full the bar is, 0–100), goal (cents, or null), text (the sum, with the goal when
// there is one), label (the cause and the sum, for a screen reader).
export function bars(collected, lang, title, goals = GOALS) {
  const got = Object.fromEntries(CAUSES.map((c) => [c, money(collected?.[c])]));
  const total = CAUSES.reduce((s, c) => s + got[c], 0);
  const t = GIVE[lang] || GIVE.en;
  return Object.fromEntries(CAUSES.map((c) => {
    const goal = isGoal(goals?.[c]) ? goals[c] : null;
    const part = goal ? Math.min(1, got[c] / goal) : total ? got[c] / total : 0;
    const text = goal ? goalText(got[c], goal, lang) : usd(got[c], lang);
    return [c, { pct: Math.round(part * 1000) / 10, goal, text, label: title(c) + '. ' + t.list.collected(text), color: BAR_COLORS[c] }];
  }));
}

// What the bar element carries: a progress bar from 0 to 100 whose spoken value is the sum, not a number of
// per cent. `hidden`: inside a button, whose name already says the cause and the sum, the bar is only drawn.
export const barAttrs = (b, hidden = false) => (hidden ? { 'aria-hidden': 'true' } : {
  role: 'progressbar', 'aria-label': b.label, 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(b.pct), 'aria-valuetext': b.text,
});
// The filled part: its length and the cause's colour.
export const fillStyle = (b) => 'width:' + b.pct + '%;background:' + b.color;
