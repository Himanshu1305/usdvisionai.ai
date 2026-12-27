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


  /* make the beginner course, history and glossary reachable from the menu and the courses page */
  function addPaths() {
    if (hi) return;
    var nav = document.querySelector("header nav, nav[aria-label]");
    var courses = nav && nav.querySelector('a[href="/academy/courses"],a[href="/academy/courses/"]');
    if (courses && !nav.querySelector('a[data-ess],a[href*="ai-essentials"]')) {
      var items = [["/academy/decide/", "Decide"], ["/academy/ai-essentials/", "AI Essentials"], ["/academy/learn/", "Learn"]];
      for (var i = items.length - 1; i >= 0; i--) {
        var c = courses.cloneNode(true); c.setAttribute("href", items[i][0]); c.setAttribute("data-ess", "1"); c.setAttribute("data-ac", "1"); c.removeAttribute("aria-current"); c.className = courses.className.replace(/\b(active|is-active)\b/g, ""); c.textContent = items[i][1];
        courses.insertAdjacentElement("afterend", c);
      }
    }
    if (/^\/academy\/courses\/?$/.test(path)) {
      var grid = document.querySelector(".academy-grid");
      if (grid && grid.querySelector('a[href*="/courses/ai-foundations"]') && !document.getElementById("ac-ess")) {
        /* a separate row placed before React's grid, so the level filters cannot clash with it */
        var wrap = document.createElement("div"); wrap.id = "ac-ess";
        wrap.innerHTML = '<article class="academy-card course-card" style="margin-bottom:20px"><div class="flex items-center justify-between gap-3"><span class="academy-pill level-beginner">Start here</span><span class="academy-coming">Free &middot; Available now</span></div><h3>AI Essentials</h3><p>New to AI? Start from zero. Eight short lessons in plain words: what AI is, how it learns, how chatbots write, what prompts and tokens are, and how to use AI safely at work. Then move on to AI Foundations.</p><p style="margin:.2em 0 .8em;opacity:.85">8 short lessons at your own pace. Read without an account; sign up to save your progress. Also free: <a data-ac="1" href="/academy/history-of-ai/">History of AI</a> &middot; <a data-ac="1" href="/academy/glossary/">AI glossary</a> &middot; <a data-ac="1" href="/academy/learn/">Learn hub</a></p><a class="academy-text-link" data-ac="1" href="/academy/ai-essentials/">Start AI Essentials &rarr;</a></article>';
        grid.insertAdjacentElement("beforebegin", wrap);
        var st = document.createElement("style"); st.id = "ac-ess-css"; st.textContent = ".academy-results{display:none!important}#ac-ess a:not(.academy-text-link){color:#1d4ed8;font-weight:600}"; document.head.appendChild(st);
      }
      var ew = document.getElementById("ac-ess");
      if (ew) {
        var pressed = document.querySelector('button[aria-pressed="true"]'); var lvl = pressed ? pressed.textContent.trim() : "All";
        ew.style.display = (lvl === "All" || lvl === "Beginner") ? "" : "none";
      }
    }
    /* decision exercises: a separate section right after the home page hero */
    var onHome = /^\/academy\/?$/.test(location.pathname);
    var dx = document.getElementById("ac-decide");
    if (!onHome && dx) dx.remove();
    if (onHome && !dx) {
      var hero = document.querySelector("section.academy-hero");
      if (hero) {
        var ex = [["ai-written-code-change", "Would you ship this AI-written change?", "All tests pass and a senior engineer approved it. But a safety check for duplicate payments is gone."],
                  ["staff-stopped-checking", "The pilot worked, then staff stopped checking. What now?", "Replies are faster and managers are happy. But review time per AI draft has fallen to about 8 seconds."],
                  ["cheaper-ai-model", "Would you switch to a cheaper AI model?", "It costs about a third as much and matches on routine tickets. Hard tickets tell a different story."],
                  ["incident-agent", "Would you let an AI agent fix production incidents on its own?", "It has been right most of the time in suggest-only mode. Now the team wants it to act at night."],
                  ["sometimes-wrong-assistant", "Would you release an assistant that is sometimes wrong?", "Most answers are right, every answer shows its sources, and a reviewer wants it held until it is perfect."]];
        var cards = "";
        for (var x = 0; x < ex.length; x++) cards += '<a class="academy-card ac-dx-card" data-ac="1" href="/academy/decide/' + ex[x][0] + '/"><span class="ac-dx-n">Exercise ' + (x + 1) + '</span><h3>' + ex[x][1] + '</h3><p>' + ex[x][2] + '</p><span class="ac-dx-go">Make the call &rarr;</span></a>';
        var sec = document.createElement("section"); sec.id = "ac-decide"; sec.className = "academy-section";
        sec.innerHTML = '<div class="academy-container"><span class="academy-eyebrow">Try a real decision</span><h2>Would you ship it? Five AI calls you’ll face at work.</h2><p class="ac-dx-sub">AI fails differently from the software you’re used to. It can pass the demo and the tests and still be wrong. Make the call on realistic evidence, then see the reasoning. About 5 minutes each, no sign-up.</p><div class="ac-dx-grid">' + cards + '</div><a class="academy-text-link" data-ac="1" href="/academy/decide/">See how the exercises work &rarr;</a></div>';
        hero.insertAdjacentElement("afterend", sec);
        if (!document.getElementById("ac-dx-css")) {
          var st2 = document.createElement("style"); st2.id = "ac-dx-css";
          st2.textContent = "#ac-decide{padding-top:56px;padding-bottom:56px}#ac-decide h2{margin:.3em 0 .3em}.ac-dx-sub{max-width:760px;color:#33496b;margin:0 0 22px}.ac-dx-grid{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));margin-bottom:18px}.ac-dx-card{display:flex;flex-direction:column;text-decoration:none;color:inherit;border-top:4px solid #b8923f}.ac-dx-card:hover{border-color:#1d4ed8;border-top-color:#b8923f}.ac-dx-card h3{font-size:1.05rem;line-height:1.35;margin:.3em 0}.ac-dx-card p{font-size:.93rem;opacity:.85;margin:0 0 10px}.ac-dx-n{font-size:.75rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#0a6a8b}.ac-dx-go{margin-top:auto;font-weight:700;color:#1d4ed8}";
          document.head.appendChild(st2);
        }
      }
    }
    if (/^\/academy\/?$/.test(path)) {
      var as3 = document.querySelectorAll("a");
      for (var k = 0; k < as3.length; k++) { var n = as3[k].firstChild; if (n && n.nodeType === 3 && n.nodeValue.trim() === "See the three courses") n.nodeValue = "See all courses"; }
    }
  }
  function fixLinks() {
    addPaths();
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

;(function(){try{if(!document.querySelector('script[src*="academy-books.js"]')){var s=document.createElement("script");s.src="/assets/academy-books.js?v=2";s.defer=true;document.head.appendChild(s);}}catch(e){}})();
