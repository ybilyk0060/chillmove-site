// Where the page is open: phone type, in-app browser, iOS version.
export function detect(ua = navigator.userAgent, nav = navigator) {
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && nav.maxTouchPoints > 1);
  const android = /Android/.test(ua);
  const m = ua.match(/OS (\d+)[_.]/);
  const iosVersion = ios && m ? Number(m[1]) : null;
  const inApp =
    /Instagram|FBAN|FBAV|FB_IAB|FBIOS|FB4A|Messenger|TikTok|musical_ly|BytedanceWebview|Telegram|Viber/i.test(ua) ||
    (ios && /AppleWebKit/.test(ua) && !/Safari/.test(ua));
  return { ios, android, desktop: !ios && !android, iosVersion, inApp };
}
