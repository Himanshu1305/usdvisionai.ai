/* USD Vision AI Academy - shared account helper.
   Detects a saved session without loading the auth library, shows a gentle
   "sign up to save your progress" bar to guests, and points the old
   "Sign in" links at the new sign-up and login pages. */
(function () {
  var REF = "rpumhsyepuieqdgbppmh";
  var KEY = "sb-" + REF + "-auth-token";
  var path = location.pathname.replace(/\/+$/, "") + "/";
  var hi = document.documentElement.lang === "hi" || path.indexOf("/hi/") === 0;

  function session() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      return s && (s.refresh_token || s.access_token) ? s : null;
    } catch (e) { return null; }
  }
  window.__acSession = session;
  var signedIn = !!session();

  var T = hi
    ? { msg: "मुफ़्त में साइन अप करें: प्रगति सेव करें और सर्टिफ़िकेट पाएँ।", up: "साइन अप", inn: "लॉग इन", acc: "मेरा खाता", close: "बंद करें" }
    : { msg: "Sign up free to save your progress on any device and earn your certificate.", up: "Sign up", inn: "Log in", acc: "My account", close: "Dismiss" };

  /* pages where the bar would be noise */
  var skip = /^\/(hi\/)?academy\/(login|signup|sign-in|account|admin|verify|certificate|complete-profile)\//.test(path);

  function bar() {
    if (signedIn || skip) return;
    try { if (sessionStorage.getItem("ac_bar_off")) return; } catch (e) {}
    if (document.getElementById("ac-signup-bar")) return;
    var d = document.createElement("div");
    d.id = "ac-signup-bar";
    d.setAttribute("role", "region");
    d.setAttribute("aria-label", "Account");
    d.style.cssText = "background:#0b2a4a;color:#fff;font:500 14px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:8px 16px;display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap;text-align:center;position:relative;z-index:50";
    var base = hi ? "/academy/" : "/academy/";
    d.innerHTML = '<span>' + T.msg + '</span>' +
      '<a href="' + base + 'signup/" style="background:#fff;color:#0b2a4a;padding:4px 12px;border-radius:6px;font-weight:700;text-decoration:none">' + T.up + '</a>' +
      '<a href="' + base + 'login/" style="color:#fff;text-decoration:underline">' + T.inn + '</a>' +
      '<button type="button" aria-label="' + T.close + '" style="background:none;border:0;color:#cfe3f7;font-size:20px;line-height:1;cursor:pointer;padding:0 4px">&times;</button>';
    d.querySelector("button").onclick = function () {
      try { sessionStorage.setItem("ac_bar_off", "1"); } catch (e) {}
      d.remove();
    };
    document.body.insertBefore(d, document.body.firstChild);
  }

  function fixLinks() {
    var as = document.querySelectorAll('a[href="/academy/sign-in"],a[href="/academy/sign-in/"]');
    for (var i = 0; i < as.length; i++) {
      var a = as[i];
      if (signedIn) { a.setAttribute("href", "/academy/account"); if (/sign|account/i.test(a.textContent)) a.textContent = T.acc; }
      else { a.setAttribute("href", "/academy/signup/"); a.setAttribute("data-ac", "1"); }
    }
  }
  /* the old pages use client-side routing; force a normal page load for our new pages */
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest && e.target.closest("a[data-ac]");
    if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      e.preventDefault(); e.stopPropagation(); location.href = a.getAttribute("href");
    }
  }, true);

  function init() { bar(); fixLinks(); if (/^\/academy\/ai-essentials\//.test(location.pathname)) { var ps = document.createElement('script'); ps.src = '/assets/academy-progress.js'; document.head.appendChild(ps); } }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  try { new MutationObserver(fixLinks).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
})();
