/* Academy footer: contact, privacy, terms and the company link, kept after the app renders. */
(function () {
  "use strict";
  var HTML = '<span>USD Vision AI Academy</span><span>Free AI judgment training by the team behind USD Vision AI</span><a href="/academy/contact/">Contact</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/">AI automation for business &rarr;</a>';
  function fix() {
    var f = document.querySelector(".academy-footer .academy-container");
    if (f && f.getAttribute("data-x") !== "1") { f.innerHTML = HTML; f.setAttribute("data-x", "1"); }
  }
  fix();
  new MutationObserver(fix).observe(document.documentElement, { childList: true, subtree: true });
})();
