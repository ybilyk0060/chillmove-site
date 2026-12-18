// The first thing give.html runs (a plain script in the head, before anything is drawn or fetched): the
// one-time token of the link from the app sits after '#'. It is taken into this tab's memory and the
// address bar is cleaned at once, so the token is in no history entry, no screenshot and no shared link.
// The same for «?back=<code>», with which monobank's payment page sends the parent back here: the code is
// taken and leaves the address bar, so a reload or a shared link does not carry it.
// js/give-page.js reads window.__cmGiveHash and window.__cmGiveBack and removes them.
(function () {
  var h = location.hash || '', q = location.search || '';
  var back = /[?&]back=([^&#]*)/.exec(q);
  window.__cmGiveHash = h;
  window.__cmGiveBack = back ? back[1] : '';
  if (back) q = q.replace(/([?&])back=[^&#]*(&|$)/, '$1').replace(/[?&]$/, '');
  if (h || back) { try { history.replaceState(null, '', location.pathname + q); } catch (e) { /* an old browser: the page still works */ } }
})();
