// The family's TV: starts the page on a Cast device and ties its parts together.

import { TvLink, VERSIONS } from './link.js';
import { makePeer } from './peer.js';
import { TvView } from './view.js';
import { TvVoice } from './voice.js';

const NAMESPACE = 'urn:x-cast:com.chillmove.tv';
const SDK = 'https://www.gstatic.com/cast/sdk/libs/caf_receiver/v3/cast_receiver_framework.js';
const query = new URLSearchParams(location.search);
// Only for a look in a computer's browser and for the trial on a real TV: never set by the app.
const local = query.has('local');
const trial = query.has('trial');
const log = trial ? (line) => dispatchEvent(new CustomEvent('tv-log', { detail: line })) : () => {};

function script(src) {
  return new Promise((ok, no) => {
    const el = document.createElement('script');
    Object.assign(el, { src, onload: ok, onerror: () => no(new Error('no ' + src)) });
    document.head.append(el);
  });
}

/** {send, listen(message, gone, hidden), start, close}: the Cast channel, or a stand-in inside one browser. */
async function wire() {
  if (local) {
    const channel = new BroadcastChannel('chillmove-tv');
    return {
      send: (to, m) => channel.postMessage({ to, m }),
      listen(message, gone) {
        channel.onmessage = ({ data }) => {
          if (data.from && data.gone) gone(data.from);
          else if (data.from) message(data.from, data.m);
        };
      },
      start() {},
      close: () => { document.body.dataset.closed = '1'; },
    };
  }
  await script(SDK);
  const context = cast.framework.CastReceiverContext.getInstance();
  const { EventType } = cast.framework.system;
  return {
    context,
    send: (to, m) => { try { context.sendCustomMessage(NAMESPACE, to, m); } catch (e) { log('send: ' + e.message); } },
    listen(message, gone, hidden) {
      context.addCustomMessageListener(NAMESPACE, (e) => message(e.senderId, e.data));
      context.addEventListener(EventType.SENDER_DISCONNECTED, (e) => gone(e.senderId));
      context.addEventListener(EventType.VISIBILITY_CHANGED, (e) => hidden(e.isVisible === false, 'away'));
      context.addEventListener(EventType.STANDBY_CHANGED, (e) => hidden(e.isStandby === true, 'asleep'));
    },
    start() {
      const options = new cast.framework.CastReceiverOptions();
      // The page looks after itself (link.js): Google's own timer would end a live picture after five minutes.
      options.disableIdleTimeout = true;
      options.skipPlayersLoad = true;
      options.maxInactivity = 12;
      options.statusText = 'Chill Move';
      options.customNamespaces = { [NAMESPACE]: cast.framework.system.MessageType.JSON };
      context.start(options);
    },
    close: () => context.stop(),
  };
}

const video = document.getElementById('video');
const view = new TvView(document);
const chrome = Number((navigator.userAgent.match(/Chrome\/(\d+)/) || [])[1]) || 0;

// No «await» at the top: a TV's browser may be years old.
(async () => {
  const line = await wire();
  let link;
  const voice = new TvVoice({
    said: (id, at, late) => link.say('said', { id, at, late, here: Date.now() }),
    need: (id) => link.say('need', { id }),
    log,
  });
  link = new TvLink({
    send: line.send,
    view,
    voice,
    peer: makePeer(video, log),
    close: line.close,
    now: () => Date.now(),
    about: { chrome, lines: screen.height >= 1080 ? 1080 : 720 },
  });
  line.listen((from, m) => link.message(from, m), (from) => link.gone(from), (on, why) => link.hidden(on, why));
  line.start();
  setInterval(() => link.tick(), 500);
  if (local) document.addEventListener('visibilitychange', () => { if (query.has('hide')) link.hidden(document.hidden); });

  // The first count must not be drawn in another font.
  document.fonts?.ready.then(() => view.place());
  await Promise.all(['700 40px Fixel', '600 40px Fixel'].map((f) => document.fonts.load(f, '8'))).catch(() => {});
  view.place();

  if (trial) (await import('./trial/trial.js')).start({ link, line, video, view, voice, VERSIONS });
})();
