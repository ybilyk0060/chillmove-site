// Where everything is on the family's TV, in parts of its picture: the picture the owner approved on 27.12.2026.
// The same numbers as TvLayout.kt, TvLook.kt and TvWords.kt of the app (test/tv.test.js compares them).

export const SAFE = 0.05; // free on every side: some TVs cut the edges off
export const CORNER = 0.027; // of the TV's height
export const PANDA_MARGIN = 0.06;
export const PANDA_FLOOR = 0.875;

export const COLOR = {
  back: '#0E1524',
  white: '#FFFFFF',
  soft: 'rgba(255,255,255,0.85)',
  count: '#4BE283',
  outline: '#06210F',
  note: '#FBCD43',
};

const END = 1 - SAFE;
/** [left, top, right, bottom] */
export const PANES = {
  child: [SAFE, SAFE, 0.5, END],
  title: [0.53, SAFE, END, 0.21],
  count: [0.515, 0.23, 0.695, 0.79],
  panda: [0.7, 0.23, END, 0.79],
  note: [0.53, 0.81, END, END],
};

export function pane(name, w, h) {
  const [l, t, r, b] = PANES[name];
  return { left: l * w, top: t * h, width: (r - l) * w, height: (b - t) * h };
}

/** A screen between two exercises (a rest) counts nothing: no big 0 there. */
export const counts = (s) => s.count > 0 || s.goal > 0 || s.done;

/** Under the number, read after it: in Arabic from the right, as on the phone. */
export const goalWords = (s) => (s.rtl ? `${s.goal} /` : `/ ${s.goal}`);

/** How many digits the number is measured for: the same size from the first repetition to the last. */
export const digits = (s) => Math.max(String(s.count).length, String(s.goal).length, 2);

/**
 * Sizes and places of the count inside its pane. [measure](text, px) gives the width of a text, [tall](px) the
 * height of a digit.
 */
export function countLayout(s, h, zone, measure, tall) {
  let size = h * 0.25;
  const wide = measure('8'.repeat(digits(s)), size) * 1.08;
  if (wide > zone.width) size *= zone.width / wide;
  const number = tall(size);
  const small = size * 0.4;
  const under = s.goal > 0 || s.done ? small * 0.75 + size * 0.24 : 0;
  const centerY = zone.top + zone.height / 2;
  const base = centerY - (number + under) / 2 + number;
  return { size, number, small, base, line: base + under, centerX: zone.left + zone.width / 2 };
}

/** What the phone sent, never trusted: what is missing or of another type is left out. */
export function stateOf(m) {
  const text = (v) => (typeof v === 'string' ? v.trim().slice(0, 300) : '');
  const number = (v) => (Number.isFinite(v) ? Math.min(9999, Math.max(0, Math.trunc(v))) : 0);
  const name = (v) => (typeof v === 'string' && /^[a-z0-9_-]{1,80}$/i.test(v) ? v : '');
  const o = m && typeof m === 'object' ? m : {};
  return {
    title: text(o.title), step: text(o.step), note: text(o.note),
    count: number(o.count), goal: number(o.goal),
    seconds: o.seconds === true, done: o.done === true, rtl: o.rtl === true,
    ex: name(o.ex), clip: name(o.clip),
  };
}
