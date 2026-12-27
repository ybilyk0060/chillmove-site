// Only on the trial's address (?trial): what the page measures, written over the picture. Never loaded for a family.
import { read } from './stamp.js';

export function start({ link, line, video, view }) {
  const box = document.createElement('pre');
  Object.assign(box.style, {
    position: 'fixed', left: '0', bottom: '0', margin: '0', padding: '6px 10px', zIndex: 9,
    font: '15px/1.35 monospace', color: '#fff', background: 'rgba(0,0,0,.7)', whiteSpace: 'pre-wrap', maxWidth: '48vw',
  });
  document.body.append(box);
  const lines = [];
  const add = (text) => { lines.push(text); while (lines.length > 6) lines.shift(); };
  addEventListener('tv-log', (e) => add(e.detail));
  addEventListener('error', (e) => add('ERROR ' + e.message));
  addEventListener('unhandledrejection', (e) => add('ERROR ' + (e.reason && e.reason.message)));

  let offset = 0;
  let second = null;
  let awake = null;
  const usual = link.message.bind(link);
  link.message = (from, m) => {
    if (m && m.t === 'clock') offset = m.offset;
    else if (m && m.t === 'trial') command(m);
    else usual(from, m);
  };

  function command(m) {
    if (m.panel !== undefined) box.hidden = !m.panel;
    if (m.second) {
      // Does this TV show another video beside the live one? Google says: one media element only.
      second = second || document.createElement('video');
      // This page's own address: the sender's is «localhost», which on a TV is the TV itself.
      Object.assign(second, { muted: true, loop: true, src: new URL('./trial/second.mp4', location.href).href });
      Object.assign(second.style, { position: 'fixed', right: '5%', bottom: '5%', width: '14%', zIndex: 8 });
      document.body.append(second);
      second.play().then(() => add('second video plays'), (e) => add('second video: ' + e.name));
    }
    if (m.awake !== undefined) keepAwake(m.awake);
  }

  // Google TV starts its screensaver after ten minutes without the remote. Two ways to hold it off, tried in turn.
  function keepAwake(on) {
    clearInterval(awake);
    awake = null;
    if (!on) { add('awake: off'); return; }
    const once = async () => {
      if (!window.isSecureContext) add('awake: wake lock can be tried only over https');
      else try { await navigator.wakeLock.request('screen'); add('awake: wake lock'); } catch (e) { add('awake: no wake lock (' + e.name + ')'); }
      try {
        const { messages } = window.cast.framework;
        const load = new messages.LoadRequestData();
        load.media = new messages.MediaInformation();
        Object.assign(load.media, { contentId: new URL('./gym.jpg', location.href).href, contentType: 'image/jpeg', streamType: messages.StreamType.NONE });
        await line.context.getPlayerManager().load(load);
        add('awake: still picture loaded');
      } catch (e) { add('awake: no load (' + e.message + ')'); }
    };
    once();
    awake = setInterval(once, 9 * 60000);
  }

  const canvas = document.createElement('canvas');
  const g = canvas.getContext('2d', { willReadFrequently: true });
  const lates = [];
  setInterval(() => {
    if (!video.videoWidth || !link.playing) return;
    try {
      canvas.width = video.videoWidth;
      canvas.height = Math.round(video.videoHeight * 0.06);
      g.drawImage(video, 0, 0, video.videoWidth, canvas.height, 0, 0, canvas.width, canvas.height);
      const late = read(g, 0, 0, canvas.width, canvas.height, Date.now() - offset);
      if (late !== null && late < 20000) { lates.push(late); while (lates.length > 40) lates.shift(); }
    } catch (e) { add('stamp: ' + e.name); }
  }, 250);

  const began = Date.now();
  let before = { at: Date.now(), n: 0, pc: null };
  setInterval(async () => {
    const pc = link.pc && link.pc.pc;
    const r = { fps: 0 };
    if (pc) {
      const stats = await pc.getStats();
      const codecs = {};
      stats.forEach((x) => { if (x.type === 'codec') codecs[x.id] = x.mimeType + ' ' + (x.sdpFmtpLine || ''); });
      stats.forEach((x) => {
        if (x.type !== 'inbound-rtp' || x.kind !== 'video') return;
        const at = Date.now();
        // A new connection counts from nothing: its first two seconds have no number.
        if (before.pc === pc) r.fps = Math.round((1000 * (x.framesDecoded - before.n)) / (at - before.at));
        before = { at, n: x.framesDecoded, pc };
        r.size = x.frameWidth + 'x' + x.frameHeight;
        r.dropped = x.framesDropped;
        r.lost = x.packetsLost;
        r.freezes = x.freezeCount;
        r.codec = codecs[x.codecId];
      });
    }
    const sorted = [...lates].sort((a, b) => a - b);
    if (sorted.length) { r.late = sorted[sorted.length >> 1]; r.latest = sorted[sorted.length - 1]; }
    link.report = r;
    window.trialReport = r;
    const minutes = ((Date.now() - began) / 60000).toFixed(1);
    box.textContent = `${minutes} min  Chrome ${link.about.chrome}  ${innerWidth}x${innerHeight}\n`
      + `${r.fps} pictures/s  ${r.size || '-'}  dropped ${r.dropped ?? '-'}  lost ${r.lost ?? '-'}  freezes ${r.freezes ?? '-'}\n`
      + `${r.codec || '-'}\nLATE ${r.late ?? '?'} ms (worst ${r.latest ?? '?'})\n` + lines.join('\n');
  }, 2000);
  add('trial panel is on');
  void view;
}
