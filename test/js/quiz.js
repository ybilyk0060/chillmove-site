// Questions and scoring. Texts live in js/i18n; here only shapes and rules.
// Answer indexes follow the order of the options in the i18n files.
export const QUESTIONS = [
  { id: 'age', icons: ['🧸', '🎒', '🎧', '🧑'] },
  { id: 'hours', icons: ['🙂', '📱', '⏳', '🌙'] },
  { id: 'argue', icons: ['🕊️', '🗓️', '☀️', '🔁'] },
  { id: 'timesup', icons: ['🙂', '🙏', '💬', '🌩️'] },
  { id: 'rules', icons: ['✅', '📄', '❔'] },
  { id: 'ask', icons: ['🙂', '🙏', '🤝', '🌩️'] },
  { id: 'chores', icons: ['✅', '☝️', '🔁', '💬'] },
  { id: 'save', icons: ['💨', '🗓️', '🎯', '❔'] },
  { id: 'move', icons: ['🏃', '🚲', '🚶', '🛋️'] },
  { id: 'likes', icons: ['📱', '🍦', '🫶', '🎯'] },
  { id: 'goal', icons: ['🕊️', '🏃', '⏱️', '🌱'] },
];

// Screens between questions, by the number of answers given before them.
export const MID_AFTER = 6; // "what we see so far"
export const HOW_AFTER = 9; // how Chilliki work

// Main time offered first for the age group, minutes. Same numbers as the app
// (lib/core/age_groups.dart, defaultDailyLimitMinutes).
export const MAIN_TIME = [30, 60, 90, 120];

// Chilliki, as the app has them (lib/features/wallet/domain/wallet.dart).
export const CHILLIKI = {
  allowance: 60,         // WalletRules.weeklyBudget
  allowanceSmall: 40,    // WalletRules.preschool, ages 4–6
  perAction: 10,         // coinsPerAction: a mission of the day or a task
  perDay: 3,             // paidActionsPerDay
  block: 15,             // timeBlockMinutes; 1 Chilliki = 1 minute
  earnCap: 150,          // weeklyEarnCap: the most that can be earned in a week
  earnCapSmall: 100,     // WalletRules.preschool, ages 4–6
  harvestDays: 3,        // Harvest.keepDays: ripe Chilliki wait this long
  swapWeekday: 30,       // blocksPerWeekday: 2 blocks, minutes for Chilliki on a weekday (the most; a parent may set less)
  swapWeekend: 60,       // blocksPerWeekendDay: 4 blocks
  // Ready-made rewards and their prices (Reward.templates).
  rewards: { ice: 40, movie: 60, cinema: 100 },
  exampleMissions: 5,    // the week example in the result: five days with one mission
};
const REWARD_BY_LIKES = ['movie', 'ice', 'cinema', 'cinema'];

export function isComplete(a) {
  return Array.isArray(a) && a.length === QUESTIONS.length &&
    a.every((v, i) => Number.isInteger(v) && v >= 0 && v < QUESTIONS[i].icons.length);
}

export function score(a) {
  if (!isComplete(a)) return null;
  const [age, hours, argue, timesup, rules, ask, chores, save, move, likes] = a;
  const conflict = argue + timesup + (ask === 3 ? 1 : 0); // 0..7

  let profile;
  if (rules === 2 && (hours >= 2 || conflict >= 2)) profile = 'norules';
  else if (conflict <= 1) profile = 'calm';
  else if (conflict <= 3) profile = 'five';
  else profile = 'tug';

  // Strengths: each tied to one answer. "likes" and one of accepts/asks are always there, so at least two.
  const strengths = [];
  if (ask === 0) strengths.push('accepts');
  if (timesup === 0) strengths.push('stops');
  if (chores <= 1) strengths.push('selfstart');
  if (move <= 1) strengths.push('moves');
  if (save === 1 || save === 2) strengths.push('saver');
  strengths.push('likes' + likes);
  if (ask !== 0) strengths.push('asks');

  const growth = [];
  if (conflict >= 2) growth.push('ending');
  if (chores >= 2) growth.push('chores');
  if (move >= 2) growth.push('daily');
  if (rules >= 1) growth.push('rules');
  if (save === 0) growth.push('waiting');
  if (!growth.length) growth.push('keep');

  const allowance = age === 0 ? CHILLIKI.allowanceSmall : CHILLIKI.allowance;
  const reward = REWARD_BY_LIKES[likes];
  const price = CHILLIKI.rewards[reward];
  const earned = CHILLIKI.exampleMissions * CHILLIKI.perAction;
  return {
    profile,
    strengths: strengths.slice(0, 3),
    growth: growth.slice(0, 2),
    plan: {
      mainMin: MAIN_TIME[age],
      allowance,
      // For ages 4–6 the app does not sell minutes for Chilliki.
      minutes: age > 0,
      task: chores,
      reward,
      price,
      familyGoal: likes === 3,
      week: { earned, total: allowance + earned, left: allowance + earned - price },
    },
  };
}

// Answers travel in the URL as one digit per question ("2013…").
export const encode = (a) => a.join('');
export function decode(s) {
  if (typeof s !== 'string' || !/^\d{0,11}$/.test(s)) return [];
  const a = [...s].map(Number);
  for (let i = 0; i < a.length; i++) if (a[i] >= QUESTIONS[i].icons.length) return a.slice(0, i);
  return a;
}

// Store link with campaign marks, so installs show per campaign in the consoles.
export function storeUrl(store, cfg, campaign, medium = 'web-test', source = 'meta') {
  const s = cfg.stores[store];
  if (!s || !s.live || !s.url) return null;
  const ct = (campaign || 'web-test').replace(/[^\w.-]/g, '').slice(0, 40) || 'web-test';
  const u = new URL(s.url);
  if (store === 'ios') {
    if (s.providerToken) u.searchParams.set('pt', s.providerToken);
    u.searchParams.set('ct', ct);
    u.searchParams.set('mt', '8');
  } else {
    u.searchParams.set('referrer', `utm_source=${source}&utm_medium=${medium}&utm_campaign=${ct}`);
  }
  return u.toString();
}

// The link that opens the store's own "redeem a code" sheet with the test's code filled in (owner 04.12.2026).
// Null when the code is off or outside its dates, so the page falls back to the plain store buttons.
export function promoUrl(store, cfg, now = Date.now()) {
  const c = cfg.quizCode;
  if (!c || !c.live || !c[store] || !cfg.stores[store]?.live) return null;
  if (now < Date.parse(c.from[store]) || now >= Date.parse(c.until)) return null;
  return c[store] + encodeURIComponent(c.code);
}
