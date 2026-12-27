// The talk between one phone and this page. No DOM and no network here, so it is tested without a TV (test/tv.test.js).
// The page protects the child by itself: a phone that went silent, a TV that nobody looks at or a picture that stands
// still hides the child, whatever the phone does.

import { stateOf } from './layout.js';

export const VERSIONS = [1];
export const QUIET_HIDE = 12000; // no word from the phone: the child is hidden
export const QUIET_CLOSE = 60000; // … and the page closes
export const HIDDEN_CLOSE = 10000; // «Home» was pressed, or the TV sleeps
export const REST_CLOSE = 10 * 60000; // no exercise for so long (the phone says bye after 5 minutes)
export const STILL = 2000; // no new picture for so long: a child's last picture never stays
export const NO_FRAME = 6000; // connected, but nothing to see
export const FRAMES = 3; // so many decoded pictures are «it plays»

export class TvLink {
  /**
   * send(to, message); view: show(state), child(on), rest(), clear(); peer(n, sdp, events) → {close()};
   * voice: clip(id, part, parts, data), say(id, stamp), hush(), clear(); close(): the page ends; now(): ms.
   */
  constructor({ send, view, peer, voice, close, now, about = {} }) {
    Object.assign(this, { _send: send, view, makePeer: peer, voice, _close: close, now, about });
    this.phone = null;
    this.s = null;
    this.ended = false;
    this.startedAt = now();
    this.hiddenAt = null;
    this.unseen = new Set();
    this._fresh();
  }

  _fresh() {
    this.q = 0;
    this.n = 0;
    this.live = false;
    this.goneAt = null;
    this.restAt = this.now();
    this.pc = null;
    this._noPicture();
  }

  _noPicture() {
    this.offeredAt = null;
    this.playing = false;
    this.failed = false;
    this.frozen = false;
    this.stale = true;
    this.frames = 0;
    this.grewAt = null;
  }

  say(t, more = {}) {
    if (this.phone !== null) this._send(this.phone, { t, s: this.s, ...more });
  }

  /** The child is seen only when everything is right at once. */
  _child() {
    const quiet = this.now() - this.heardAt >= QUIET_HIDE;
    this.view.child(this.live && this.playing && !this.frozen && !this.stale && this.restAt === null && !quiet
      && this.goneAt === null && this.hiddenAt === null);
  }

  message(from, m) {
    if (this.ended || !m || typeof m !== 'object' || typeof m.s !== 'string' || !m.s) return;
    if (m.t === 'hello') return this._hello(from, m);
    if (m.s !== this.s || from !== this.phone) return;
    this.heardAt = this.now();
    this.goneAt = null; // it speaks: the channel is back, with or without a new hello
    switch (m.t) {
      case 'state': {
        if (!(m.q > this.q)) return;
        this.q = m.q;
        this.restAt = null;
        const q = m.q;
        const s = this.s;
        this.view.show(stateOf(m), () => { if (this.s === s) this.say('shown', { q }); });
        break;
      }
      case 'offer':
        this._offer(m);
        break;
      case 'live':
        // What the video still holds is from before the camera was off, minutes ago perhaps: only a new picture opens it,
        // and the time without a picture counts from now on.
        if (m.on === true && !this.live) { this.stale = true; this.grewAt = this.now(); }
        this.live = m.on === true;
        break;
      case 'idle':
        this.live = false;
        this.restAt ??= this.now();
        this.voice.hush();
        this.view.rest();
        break;
      case 'clip': this.voice.clip(m.id, m.i, m.of, m.data); break;
      // Another app may be on the TV now: the coach does not talk over it (the phone, told «hidden», speaks itself).
      case 'say': if (this.hiddenAt === null) this.voice.say(m.id, m.at); break;
      case 'hush': this.voice.hush(); break;
      case 'ping': this.say('pong', { at: m.at, here: this.now(), ...this.report }); break;
      case 'bye': return this.end();
      default: return;
    }
    this._child();
  }

  _hello(from, m) {
    if (!VERSIONS.includes(m.v)) {
      // An app this page no longer (or not yet) understands: it takes its other way.
      this._send(from, { t: 'ready', s: m.s, v: VERSIONS });
      return;
    }
    if (m.s !== this.s) {
      if (this.phone !== null) this.say('taken');
      this.pc?.close();
      this.voice.clear();
      this.view.clear();
      this._fresh();
      this.s = m.s;
    }
    this.phone = from;
    this.heardAt = this.now();
    this.goneAt = null;
    this._send(from, { t: 'ready', s: m.s, v: VERSIONS, hidden: this.hiddenAt !== null, ...this.about });
    this._child();
  }

  _offer(m) {
    if (!(m.n > this.n) || typeof m.sdp !== 'string') return;
    this.n = m.n;
    this.pc?.close();
    this._noPicture();
    this.offeredAt = this.now();
    const mine = (f) => (...a) => { if (this.n === m.n && !this.ended && this.pc) f(...a); };
    this.pc = this.makePeer(m.n, m.sdp, {
      answer: mine((sdp) => this.say('answer', { n: m.n, sdp })),
      frames: mine((count, w, h) => this._frames(count, w, h)),
      fail: mine((why) => this._trouble(why)),
    });
  }

  /** [count]: decoded pictures since this connection began. */
  _frames(count, w, h) {
    if (count <= this.frames) return;
    this.frames = count;
    this.grewAt = this.now();
    this.frozen = false;
    this.stale = false;
    if (!this.playing && count >= FRAMES) {
      this.playing = true;
      this.failed = false;
      this.say('playing', { n: this.n, w, h });
    }
    this._child();
  }

  _trouble(why) {
    if (this.failed) return;
    this.failed = true;
    this.playing = false;
    this.say('trouble', { n: this.n, why });
    this._child();
  }

  /** The phone's end of the Cast channel is gone. */
  gone(from) {
    if (from !== this.phone || this.ended) return;
    this.goneAt ??= this.now();
    this._child();
  }

  /**
   * Nobody sees the page: «Home» or another input ('away'), the TV asleep ('asleep'). Two things that come and go on their
   * own: some TVs tell only one of them, and one that says «visible» may only mean «not known».
   */
  hidden(is, why = 'away') {
    if (is) this.unseen.add(why); else this.unseen.delete(why);
    const on = this.unseen.size > 0;
    if (this.ended || on === (this.hiddenAt !== null)) return;
    this.hiddenAt = on ? this.now() : null;
    // A TV that slept may have stopped the clock and the picture: the old one does not come back.
    if (on) { this.stale = true; this.voice.hush(); }
    this.say('hidden', { on });
    this._child();
  }

  /** Twice a second. */
  tick() {
    if (this.ended) return;
    const now = this.now();
    const over = (since, ms) => since !== null && since !== undefined && now - since >= ms;
    if (this.phone === null) {
      if (over(this.startedAt, QUIET_CLOSE)) this.end();
      return;
    }
    if (over(this.hiddenAt, HIDDEN_CLOSE)) return this.end('home');
    if (over(this.heardAt, QUIET_CLOSE) || over(this.goneAt, QUIET_CLOSE)) return this.end('quiet');
    if (over(this.restAt, REST_CLOSE)) return this.end('rest');
    if (this.pc && !this.playing && !this.failed && over(this.offeredAt, NO_FRAME)) this._trouble('noframe');
    if (this.playing && this.live && !this.frozen && over(this.grewAt, STILL)) {
      this.frozen = true;
      this.say('trouble', { n: this.n, why: 'frozen' });
    }
    this._child();
  }

  end(why) {
    if (this.ended) return;
    if (why) this.say('bye', { why });
    this.ended = true;
    this.pc?.close();
    this.voice.clear();
    this.view.clear();
    this._close();
  }
}
