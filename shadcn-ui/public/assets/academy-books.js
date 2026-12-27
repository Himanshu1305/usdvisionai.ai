/* Academy "Recommended read" strip: features AI Unfiltered and links to the full AI books list. */
(function () {
  "use strict";
  var path = location.pathname.replace(/\/index\.html$/, "").replace(/\/+$/, "") || "/";
  var PAGES = ["/academy", "/academy/courses", "/academy/courses/ai-foundations", "/academy/courses/ai-deep-dive", "/academy/courses/ai-builder", "/academy/certificate"];
  if (path.indexOf("/academy") !== 0) return;
  if (/^\/academy\/(ai-books|sign-in|sign-up|login|account|my-certificates|verify|reset-password)(\/|$)/.test(path) || /\/final$/.test(path)) return;
  var FULL = PAGES.indexOf(path) >= 0;
  var URL = "https://www.amazon.in/dp/9375006379?tag=usdvisionai-21";
  var css = ".ac-book{position:relative;z-index:2;box-sizing:border-box;max-width:min(1100px,calc(100% - 2rem));margin:2rem auto;display:flex;gap:22px;align-items:center;background:#fff;border:2px solid #c9a961;border-radius:16px;padding:20px 24px;box-shadow:0 8px 24px rgba(184,146,63,.14);font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#10233f}" +
    ".ac-book .cv{flex:none;width:92px;aspect-ratio:2/3;border-radius:3px 8px 8px 3px;background:linear-gradient(160deg,#10233f,#1d3a63);border-left:8px solid #c9a961;box-shadow:0 6px 16px rgba(16,35,63,.25);display:flex;flex-direction:column;justify-content:space-between;padding:10px 8px 8px 10px}" +
    ".ac-book .cvl{flex:none;line-height:0}.ac-book .cvi{width:104px;height:auto;border-radius:3px;box-shadow:0 8px 18px rgba(16,35,63,.3)}" +
    ".ac-book .cv b{font:800 .95rem/1.1 Georgia,serif;color:#c9a961}.ac-book .cv i{font-style:normal;font-size:.6rem;color:#dfe6f0;font-weight:600}" +
    ".ac-book .tx{flex:1;min-width:0}.ac-book .ey{margin:0;font-size:.75rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#a07a2c}" +
    ".ac-book h2{margin:.15em 0 .25em!important;font-size:1.3rem!important;line-height:1.3!important;color:#10233f!important;letter-spacing:0!important}" +
    ".ac-book p{margin:.2em 0;font-size:.95rem;line-height:1.5;color:#33496b}.ac-book .ac{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;margin-top:.6em}" +
    ".ac-book a.bt{display:inline-block;background:#10233f;color:#fff!important;text-decoration:none!important;font-weight:800;padding:10px 20px;border-radius:999px;font-size:.95rem}.ac-book a.bt:hover{background:#0a6a8b}" +
    ".ac-book a.ln{color:#0a6a8b!important;font-weight:700;font-size:.95rem}.ac-book small{display:block;margin-top:.6em;font-size:.75rem;color:#6a7a92}" +
    "@media(max-width:640px){.ac-book{flex-direction:column;align-items:flex-start}}";
  var IMG = '/assets/books/ai-unfiltered-cover-300.jpg';
  var HTML = '<a href="' + URL + '" target="_blank" rel="sponsored nofollow noopener" class="cvl"><img class="cvi" src="' + IMG + '" width="300" height="463" alt="AI Unfiltered book cover, by Himanshu Dixit" loading="lazy"></a>' +
    '<div class="tx"><p class="ey">Recommended read &middot; Our #1 AI book pick</p>' +
    '<h2>AI Unfiltered: The Straight Truth About Artificial Intelligence You Need to Know Now</h2>' +
    '<p>The big picture behind these courses, in plain English: how AI works, where it genuinely helps, where it fails, and how to use it in your own work. No coding or technical background needed.</p>' +
    '<div class="ac"><a class="bt" href="' + URL + '" target="_blank" rel="sponsored nofollow noopener">Get it on Amazon &rarr;</a><a class="ln" href="/academy/ai-books/">See all 6 AI book picks for 2027</a></div>' +
    '<small>As an Amazon Associate, USD Vision AI earns from qualifying purchases.</small></div>';
  var SLIM_CSS = ".ac-bookline{position:relative;z-index:2;box-sizing:border-box;max-width:min(1100px,calc(100% - 2rem));margin:1.6rem auto;display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;background:#fff;border:1px solid #e2d3a8;border-left:5px solid #c9a961;border-radius:10px;padding:10px 16px;font:15px/1.5 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#10233f}" +
    ".ac-bookline b{color:#10233f}.ac-bookline a{color:#0a6a8b!important;font-weight:700;text-decoration:underline}.ac-bookline small{flex-basis:100%;font-size:.72rem;color:#6a7a92}";
  var SLIM = '<img src="' + IMG + '" width="300" height="463" alt="AI Unfiltered book cover" loading="lazy" style="width:38px;height:auto;border-radius:2px;box-shadow:0 3px 8px rgba(16,35,63,.3)"><span><b>Recommended read:</b> <i>AI Unfiltered</i>, the straight truth about AI in plain English. No coding needed.</span>' +
    '<a href="' + URL + '" target="_blank" rel="sponsored nofollow noopener">Get it on Amazon &rarr;</a><a href="/academy/ai-books/">More AI books we recommend</a>' +
    '<small>As an Amazon Associate, USD Vision AI earns from qualifying purchases.</small>';
  function place() {
    if (document.getElementById("ac-book")) return true;
    var foot = document.querySelector(".academy-footer") || document.querySelector("body > footer") || document.querySelector("footer.foot");
    var host = foot ? foot.parentNode : (path === "/academy/certificate" ? document.querySelector(".wrap") : (document.readyState === "complete" ? (document.querySelector("main") || document.body) : null));
    if (!host) return false;
    if (!document.getElementById("ac-book-css")) { var st = document.createElement("style"); st.id = "ac-book-css"; st.textContent = FULL ? css : SLIM_CSS; document.head.appendChild(st); }
    var s = document.createElement(FULL ? "section" : "aside"); s.id = "ac-book"; s.className = FULL ? "ac-book" : "ac-bookline"; s.setAttribute("aria-label", "Recommended AI book"); s.innerHTML = FULL ? HTML : SLIM;
    if (foot) host.insertBefore(s, foot); else host.appendChild(s);
    return true;
  }
  place();
  new MutationObserver(function () { place(); }).observe(document.documentElement, { childList: true, subtree: true });
})();
