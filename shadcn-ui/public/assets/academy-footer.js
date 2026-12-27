/* Academy footer: contact, privacy, terms and the company link, kept after the app renders. */
(function () {
  "use strict";
  var HTML = '<span>USD Vision AI Academy</span><span>Free AI judgment training by the team behind USD Vision AI</span><a href="/academy/ai-books/">Best AI books 2027</a><a href="/academy/contact/">Contact</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/">AI automation for business &rarr;</a><a href="https://www.linkedin.com/company/usdvisionai/" rel="noopener">LinkedIn</a><a href="https://www.youtube.com/@usdvisionaiacademy?sub_confirmation=1" rel="noopener">YouTube</a>';
  // From 31 Dec 2026, 09:00 IST, the footer links to the 2027 predictions page.
  if (Date.now() >= Date.parse("2026-12-31T03:30:00Z")) HTML = HTML.replace('<a href="/academy/contact/">', '<a href="/academy/predictions-2027/">Your 2027 AI predictions</a><a href="/academy/contact/">');
  function fix() {
    var f = document.querySelector(".academy-footer .academy-container");
    if (f && f.getAttribute("data-x") !== "1") { f.innerHTML = HTML; f.setAttribute("data-x", "1"); }
  }
  var MAP = {
    "agent-permissions": ["/services/ai-automation", "workflow automation"],
    "prompt-injection-boundary": ["/services/ai-consulting", "AI consulting"],
    "release-gate": ["/services/ai-consulting", "AI consulting"],
    "evaluation-coverage": ["/services/ai-consulting", "AI consulting"],
    "ai-economics": ["/services/ai-consulting", "AI consulting"],
    "retrieval-source-trust": ["/services/ai-software-development", "AI software development"],
    "structured-output-validation": ["/services/ai-software-development", "AI software development"],
    "judge": ["/services/ai-consulting", "AI consulting"]
  };
  function bridge() {
    if (document.getElementById("ac-bridge")) return;
    var m = location.pathname.match(/^\/academy\/(?:labs\/([^\/]+)|(judge))/);
    var key = m && (m[1] || m[2]);
    var foot = document.querySelector(".academy-footer");
    if (!key || !MAP[key] || !foot) return;
    var d = document.createElement("div");
    d.id = "ac-bridge";
    d.style.cssText = "max-width:min(1760px,calc(100% - 3rem));margin:1.2rem auto;padding:.9rem 1.2rem;border:1px solid #cfe0f5;border-radius:12px;background:#f0f5ff;color:#10233f;font-size:.95rem";
    d.innerHTML = 'Putting AI to work in your own business? USD Vision AI, the team behind this Academy, offers <a href="' + MAP[key][0] + '" style="color:#1d4ed8;font-weight:600;text-decoration:underline">' + MAP[key][1] + '</a>. <a href="/contact" style="color:#1d4ed8;text-decoration:underline">Talk to us</a>.';
    foot.parentNode.insertBefore(d, foot);
  }
  function all() { fix(); bridge(); }
  all();
  new MutationObserver(all).observe(document.documentElement, { childList: true, subtree: true });
})();
;(function(){try{if(!document.querySelector('script[src*="academy-account.js"]')){var s=document.createElement("script");s.src="/assets/academy-account.js?v=2";s.defer=true;document.head.appendChild(s);}}catch(e){}})();
;(function(){try{if(!document.querySelector('script[src*="academy-books.js"]')){var s=document.createElement("script");s.src="/assets/academy-books.js?v=3";s.defer=true;document.head.appendChild(s);}}catch(e){}})();
