// The coach's voice from the TV. The phone sends each recording once, in the family's language, and then only says
// «this one, now». Web Audio, not a media element: a Cast device has one of those, and it shows the child.

const KEEP = 80; // recordings
const PARTS = 64;
const WAKE = 1000; // ms: a browser that will not play without a touch leaves resume() open for ever

export class TvVoice {
  constructor({ context = () => new AudioContext({ latencyHint: 'interactive' }), said = () => {}, need = () => {}, log = () => {} } = {}) {
    Object.assign(this, { _context: context, said, need, log });
    this.clips = new Map(); // id -> bytes
    this.coming = new Map(); // id -> parts
    this.now = null;
    this.turn = 0;
  }

  /** Part [i] of [of] of the recording [id], as base64: a Cast message holds 64 KB. */
  clip(id, i, of, data) {
    if (typeof id !== 'string' || typeof data !== 'string' || !(of >= 1 && of <= PARTS) || !(i >= 0 && i < of)) return;
    const parts = this.coming.get(id) ?? new Array(of).fill(null);
    if (parts.length !== of) return;
    parts[i] = data;
    if (parts.some((p) => p === null)) { this.coming.set(id, parts); return; }
    this.coming.delete(id);
    try {
      const raw = parts.map((p) => atob(p)).join('');
      const bytes = new Uint8Array(raw.length);
      for (let k = 0; k < raw.length; k++) bytes[k] = raw.charCodeAt(k);
      this.clips.delete(id);
      this.clips.set(id, bytes);
      if (this.clips.size > KEEP) this.clips.delete(this.clips.keys().next().value);
    } catch (err) {
      this.log('clip: ' + err.name);
    }
  }

  /**
   * One voice at a time: a new phrase ends the one before it. [at] comes back with the answer, and how late the TV's own
   * output is: ms, null where the browser can not tell (before Chrome 102), -1 when nothing is heard.
   */
  async say(id, at) {
    const bytes = this.clips.get(id);
    if (!bytes) return this.need(id);
    // The ones in use stay, the ones not heard for longest go first.
    this.clips.delete(id);
    this.clips.set(id, bytes);
    const turn = ++this.turn;
    try {
      this.ctx ??= this._context();
      if (this.ctx.state === 'suspended') {
        const awake = await Promise.race([this.ctx.resume().then(() => true), new Promise((no) => setTimeout(no, WAKE, false))]);
        if (turn !== this.turn) return;
        if (!awake) throw Object.assign(new Error(), { name: 'silent' });
      }
      // decodeAudioData takes its bytes away: it gets a copy.
      const sound = await this.ctx.decodeAudioData(bytes.slice().buffer);
      if (turn !== this.turn) return;
      this._stop();
      const source = this.ctx.createBufferSource();
      source.buffer = sound;
      source.connect(this.ctx.destination);
      source.onended = () => { if (this.now === source) this.now = null; };
      source.start();
      this.now = source;
      const { outputLatency: out, baseLatency: base } = this.ctx;
      this.said(id, at, out === undefined ? null : Math.round(1000 * (out + (base || 0))));
    } catch (err) {
      this.log('say: ' + err.name);
      if (turn === this.turn) this.said(id, at, -1);
    }
  }

  _stop() {
    try { this.now?.stop(); } catch { /* ended by itself */ }
    this.now = null;
  }

  hush() {
    this.turn++;
    this._stop();
  }

  clear() {
    this.hush();
    this.clips.clear();
    this.coming.clear();
  }
}
