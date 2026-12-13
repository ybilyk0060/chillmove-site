// Short links for profiles and posts (owner 13.12.2026: the long ?utm_… address looks like spam).
// chill-move.com/ig opens the home page with the same UTM tags the long link had, so PostHog and the
// store links still see where the visitor came from. publish.sh writes one tiny page per code.
export const SHORT = {
  ig: { utm_source: 'instagram', utm_campaign: 'bio' },
  th: { utm_source: 'threads', utm_campaign: 'bio' },
  fb: { utm_source: 'facebook', utm_campaign: 'bio' },
  yt: { utm_source: 'youtube', utm_campaign: 'bio' },
  tt: { utm_source: 'tiktok', utm_campaign: 'bio' },
  igs: { utm_source: 'instagram', utm_campaign: 'story' },
  thp: { utm_source: 'threads', utm_campaign: 'post' },
  fbp: { utm_source: 'facebook', utm_campaign: 'post' },
  ytv: { utm_source: 'youtube', utm_campaign: 'post' },
  ttp: { utm_source: 'tiktok', utm_campaign: 'post' },
};

// Where a short code leads. Tags already on the short link (e.g. ?utm_content=reel3) are kept.
export function target(code, search = '') {
  const s = SHORT[code];
  if (!s) return '/';
  const p = new URLSearchParams({ utm_source: s.utm_source, utm_medium: 'social', utm_campaign: s.utm_campaign });
  for (const [k, v] of new URLSearchParams(search)) if (!p.has(k) || k === 'utm_content') p.set(k, v);
  return '/?' + p.toString();
}

// The page publish.sh writes at /<code>/index.html: no tracking of its own, it only hands on.
export function page(code) {
  const fallback = target(code);
  // A plain inline script runs before the refresh; extra tags on the short link (?utm_content=…) ride along.
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="robots" content="noindex">
<title>Chill Move</title>
<script>var t=${JSON.stringify(fallback)},q=location.search.slice(1);location.replace(q?t+'&'+q:t);</script>
<meta http-equiv="refresh" content="0;url=${fallback}">
</head><body><a href="${fallback}">Chill Move</a></body></html>
`;
}
