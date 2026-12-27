// The child's live picture, straight from the phone to this TV inside the home network: no server of ours or of
// anybody else is asked (iceServers is empty), nothing is recorded.

/** Pictures decoded so far. The first way is right on every browser we know, the second one is for the rest. */
async function decoded(pc, video) {
  let n = 0;
  try {
    for (const r of (await pc.getStats()).values()) {
      if (r.type === 'inbound-rtp' && (r.kind || r.mediaType) === 'video') n = Math.max(n, r.framesDecoded || 0);
    }
  } catch { /* closed meanwhile */ }
  if (!n && video.getVideoPlaybackQuality) n = video.getVideoPlaybackQuality().totalVideoFrames || 0;
  return n;
}

export function makePeer(video, log = () => {}) {
  return (n, sdp, { answer, frames, fail }) => {
    const pc = new RTCPeerConnection({ iceServers: [] });
    let open = true;
    let first = null;
    let looking = null;

    pc.ontrack = (e) => {
      if (!open || e.track.kind !== 'video') return;
      // As soon as it is there: a mirror that lags is no mirror.
      try { e.receiver.jitterBufferTarget = 0; } catch { /* older */ }
      try { e.receiver.playoutDelayHint = 0; } catch { /* newer */ }
      video.srcObject = new MediaStream([e.track]);
      video.play().catch((err) => log('play: ' + err.name));
    };
    pc.oniceconnectionstatechange = () => {
      log('ice: ' + pc.iceConnectionState);
      if (open && pc.iceConnectionState === 'failed') fail('ice');
    };

    (async () => {
      try {
        await pc.setRemoteDescription({ type: 'offer', sdp });
        await pc.setLocalDescription(await pc.createAnswer());
        // The whole answer at once: without other servers the addresses are there in no time.
        await new Promise((done) => {
          if (pc.iceGatheringState === 'complete') return done();
          const late = setTimeout(done, 1000);
          pc.onicegatheringstatechange = () => {
            if (pc.iceGatheringState === 'complete') { clearTimeout(late); done(); }
          };
        });
        if (!open) return;
        answer(pc.localDescription.sdp);
      } catch (err) {
        log('offer: ' + err.name + ' ' + err.message);
        if (open) fail('offer');
        return;
      }
      let busy = false;
      looking = setInterval(async () => {
        if (busy) return;
        busy = true;
        const now = await decoded(pc, video);
        busy = false;
        if (!open || !now) return;
        // The second way counts from the video element, which outlives one connection.
        first ??= Math.max(0, now - 1);
        frames(now - first, video.videoWidth, video.videoHeight);
      }, 200);
    })();

    return {
      pc,
      close() {
        if (!open) return;
        open = false;
        clearInterval(looking);
        pc.close();
        video.srcObject = null;
      },
    };
  };
}
