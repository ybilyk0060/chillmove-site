// Draws the approved picture around the child: the words, the count, the panda. The video itself is never turned,
// cut or rounded by CSS: on a TV it may lie on a layer of its own that ignores that. The round corners and the cover
// lie over it.

import { COLOR, CORNER, countLayout, counts, goalWords, pane, stateOf } from './layout.js';

export class TvView {
  constructor(root) {
    this.$ = (id) => root.getElementById(id);
    this.win = root.defaultView;
    this.state = stateOf({});
    this.words = '';
    this.panda = null;
    this.win.addEventListener('resize', () => this.place());
    this.place();
  }

  place() {
    // Always 16:9, in the middle: a TV with another shape gets edges, not a stretched child.
    const w = Math.min(this.win.innerWidth, (this.win.innerHeight * 16) / 9);
    const h = (w * 9) / 16;
    this.w = w;
    this.h = h;
    const stage = this.$('stage').style;
    Object.assign(stage, {
      width: w + 'px', height: h + 'px',
      left: (this.win.innerWidth - w) / 2 + 'px', top: (this.win.innerHeight - h) / 2 + 'px',
    });
    for (const name of ['child', 'panda']) {
      const at = pane(name, w, h);
      Object.assign(this.$(name).style, {
        left: at.left + 'px', top: at.top + 'px', width: at.width + 'px', height: at.height + 'px',
      });
      this.$(name).style.setProperty('--corner', h * CORNER + 'px');
    }
    this.words = '';
    this._words();
    this._count(false);
  }

  show(state, painted) {
    const counted = state.count !== this.state.count && state.count > 0;
    this.state = state;
    this.$('stage').classList.remove('rest');
    this._words();
    this._count(counted);
    this._panda();
    // Really on the glass: after the next picture.
    const raf = this.win.requestAnimationFrame.bind(this.win);
    raf(() => raf(painted));
  }

  child(on) {
    this.$('cover').classList.toggle('open', on);
  }

  /** No exercise on the phone: a dark room, the page waits for the next one. */
  rest() {
    this.$('stage').classList.add('rest');
  }

  clear() {
    this.child(false);
    this.rest();
    this.state = stateOf({});
  }

  _panda() {
    const { clip, ex } = this.state;
    const img = this.$('pandaPicture');
    const want = clip ? `p/${clip}.webp` : ex ? `t/${ex}.webp` : '';
    if (want === this.panda) return;
    this.panda = want;
    this.$('panda').classList.toggle('empty', !want);
    if (!want) return;
    // The new panda first, then the old one goes: no hole between two exercises.
    const next = new Image();
    next.onload = () => {
      if (this.panda !== want) return;
      img.src = next.src;
      img.classList.toggle('still', !clip);
    };
    next.onerror = () => {
      // A panda newer than this page: the still picture of the exercise, else the empty gym.
      if (this.panda !== want) return;
      if (clip && ex) {
        img.onerror = () => { img.onerror = null; this.$('panda').classList.add('empty'); };
        img.src = `t/${ex}.webp`;
        img.classList.add('still');
      } else this.$('panda').classList.add('empty');
    };
    next.src = want;
  }

  _words() {
    const { title, step, note, rtl } = this.state;
    const key = JSON.stringify([title, step, note, rtl]);
    if (key === this.words) return;
    this.words = key;
    this.$('stage').dir = rtl ? 'rtl' : 'ltr';
    const at = pane('title', this.w, this.h);
    const taken = this._block('step', step, at, 0.048, 1);
    this._block('title', title, { ...at, top: at.top + taken, height: at.height - taken }, 0.06, 2);
    this._block('note', note, pane('note', this.w, this.h), 0.052, 2, true);
  }

  /** Smaller when it does not fit, cut only in the last resort. Returns the height taken. */
  _block(id, words, at, part, lines, toBottom = false) {
    const el = this.$(id);
    el.textContent = words;
    if (!words) return 0;
    Object.assign(el.style, { left: at.left + 'px', width: at.width + 'px', maxHeight: 'none', top: at.top + 'px' });
    let px = this.h * part;
    const least = px * 0.55;
    const tall = () => px * 1.2;
    for (;;) {
      el.style.fontSize = px + 'px';
      el.style.lineHeight = tall() + 'px';
      const fits = el.scrollHeight <= tall() * lines + 1 && el.scrollHeight <= at.height + 1 && el.scrollWidth <= at.width + 1;
      if (fits || px < least) break;
      px *= 0.93;
    }
    const height = Math.min(el.scrollHeight, tall() * lines);
    el.style.maxHeight = height + 'px';
    if (toBottom) el.style.top = Math.max(at.top, at.top + at.height - height) + 'px';
    return height;
  }

  _count(jump) {
    const s = this.state;
    const zone = pane('count', this.w, this.h);
    const ratio = this.win.devicePixelRatio || 1;
    // Room around it: the number grows when it jumps.
    const more = zone.width * 0.25;
    const draw = {};
    for (const id of ['number', 'under']) {
      const c = this.$(id);
      const box = { left: zone.left - more, top: zone.top, width: zone.width + 2 * more, height: zone.height };
      Object.assign(c.style, { left: box.left + 'px', top: box.top + 'px', width: box.width + 'px', height: box.height + 'px' });
      c.width = Math.round(box.width * ratio);
      c.height = Math.round(box.height * ratio);
      const g = c.getContext('2d');
      g.setTransform(ratio, 0, 0, ratio, -box.left * ratio, -box.top * ratio);
      Object.assign(g, { textAlign: 'center', textBaseline: 'alphabetic', lineJoin: 'round', lineCap: 'round' });
      draw[id] = g;
      draw[id + 'Box'] = box;
    }
    if (!counts(s)) return;
    const g = draw.under;
    const font = (px) => `700 ${px}px Fixel, sans-serif`;
    const measure = (t, px) => { g.font = font(px); return g.measureText(t).width; };
    const tall = (px) => { g.font = font(px); return g.measureText('8').actualBoundingBoxAscent; };
    const at = countLayout(s, this.h, zone, measure, tall);
    const outlined = (c, words, x, y, px, color, line) => {
      c.font = font(px);
      c.lineWidth = px * line;
      c.strokeStyle = COLOR.outline;
      c.strokeText(words, x, y);
      c.fillStyle = color;
      c.fillText(words, x, y);
    };
    outlined(draw.number, String(s.count), at.centerX, at.base, at.size, COLOR.count, 0.11);

    const small = at.small;
    if (s.done) {
      const x = at.centerX;
      const y = at.line - small * 0.4;
      g.strokeStyle = COLOR.count;
      g.lineWidth = small * 0.18;
      g.beginPath();
      g.moveTo(x - small * 0.42, y);
      g.lineTo(x - small * 0.1, y + small * 0.32);
      g.lineTo(x + small * 0.45, y - small * 0.34);
      g.stroke();
    } else if (s.goal > 0) {
      const words = goalWords(s);
      const clock = s.seconds ? small * 0.95 : 0;
      const wide = measure(words, small);
      const left = at.centerX - (clock + wide) / 2;
      if (clock) {
        const r = small * 0.33;
        const x = left + small * 0.35;
        const y = at.line - small * 0.36;
        g.strokeStyle = COLOR.white;
        g.lineWidth = r * 0.24;
        g.beginPath();
        g.arc(x, y, r, 0, 2 * Math.PI);
        g.moveTo(x, y - r * 0.55);
        g.lineTo(x, y);
        g.lineTo(x + r * 0.4, y + r * 0.25);
        g.stroke();
      }
      outlined(g, words, left + clock + wide / 2, at.line, small, COLOR.white, 0.12);
    }

    if (jump) {
      const n = this.$('number');
      const box = draw.numberBox;
      n.style.transformOrigin = `${at.centerX - box.left}px ${at.base - at.number / 2 - box.top}px`;
      n.classList.remove('jump');
      void n.offsetWidth; // from the beginning again
      n.classList.add('jump');
    }
  }
}
