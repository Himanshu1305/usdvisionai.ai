/* Academy launch copy layer: re-applies promise chips and two content blocks after the app renders. */
(function () {
  "use strict";
  var path = location.pathname.replace(/\/+$/, "");
  if (path === "/academy" || path === "" || /\/(certificate|verify)(\/index\.html)?$/.test(path)) return;

  var css = [
    ".ac-promise{display:flex;flex-wrap:wrap;gap:.6rem;margin:1.4rem 0 0;padding:0}",
    ".ac-promise span{display:inline-flex;align-items:center;gap:.4rem;padding:.4rem .85rem;border-radius:999px;background:#eaf6ee;color:#14532d;font-weight:700;font-size:.85rem;border:1px solid #bfe3cb}",
    ".ac-promise span::before{content:'\\2713';font-weight:800;color:#15803d}",
    "main .ac-tagline{font-size:1.3rem!important;line-height:1.35!important;font-weight:800!important;color:#0a6a8b!important;margin:.6rem 0 .4rem!important;max-width:46rem}",
    ".ac-why{margin:1.4rem 0 0;padding:1.1rem 1.3rem;background:#fff;border:1px solid #c7d8ef;border-left:4px solid #0a6a8b;border-radius:0 12px 12px 0;max-width:46rem}",
    "main .ac-why h2{font-size:1.1rem!important;line-height:1.3!important;margin:0 0 .6rem!important;color:#10233f!important;letter-spacing:0!important}",
    ".ac-why ul{margin:0;padding:0;list-style:none;display:grid;gap:.45rem}",
    ".ac-why li{padding-left:1.3rem;position:relative;font-size:.95rem;line-height:1.5;color:#234}",
    ".ac-why li::before{content:'\\2192';position:absolute;left:0;color:#0a6a8b;font-weight:800}",
    ".academy-who-benefits{margin:0 auto;max-width:56rem;padding:2rem 2.4rem;background:#f0f5ff;border-left:4px solid #3b6fd4;border-radius:0 12px 12px 0}",
    ".academy-who-benefits h3{font-size:1.15rem;font-weight:700;color:#10233f;margin:0 0 1rem}",
    ".academy-who-benefits ul{margin:0;padding:0;list-style:none;display:grid;gap:.7rem}",
    ".academy-who-benefits li{padding-left:1.4rem;position:relative;font-size:.97rem;color:#234;line-height:1.55}",
    ".academy-who-benefits li::before{content:'\\2192';position:absolute;left:0;color:#3b6fd4;font-weight:700}",
    ".academy-what-you-produce{margin:0 auto;max-width:720px;padding:2rem 2.4rem;background:#10233f;border-radius:14px;color:#fff}",
    ".academy-what-you-produce h3{font-size:1.15rem;font-weight:700;color:#6ee7a0;margin:0 0 1rem}",
    ".academy-what-you-produce ul{margin:0;padding:0;list-style:none;display:grid;gap:.75rem}",
    ".academy-what-you-produce li{padding-left:1.5rem;position:relative;font-size:.95rem;line-height:1.6;color:#c8daf0}",
    ".academy-what-you-produce li::before{content:'\\2713';position:absolute;left:0;color:#6ee7a0;font-weight:700}"
  ].join("");
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var CHIPS = '<div class="ac-promise" aria-label="What you get"><span>Free to start</span><span>No account. No API key.</span><span>Works with any AI vendor</span><span>Leave with a decision you can defend</span></div>';
  var WHO = '<section class="academy-section"><div class="academy-container"><div class="academy-who-benefits"><h3>Who benefits most</h3><ul>' +
    '<li><strong>IT managers and department heads</strong> who must approve AI tools before they reach their teams</li>' +
    '<li><strong>Digital transformation leads</strong> responsible for evaluating vendor proposals and AI rollouts</li>' +
    '<li><strong>Procurement and compliance professionals</strong> who sign off on AI systems without technical backgrounds</li>' +
    '<li><strong>Tech-aware decision-makers</strong> who understand technology but want a principled framework for AI specifically</li>' +
    '<li><strong>Product builders and founders</strong> who must ship AI systems responsibly and know where the real risks are</li>' +
    '</ul></div></div></section>';
  var PRODUCE = '<section class="academy-section academy-soft"><div class="academy-container"><div class="academy-what-you-produce"><h3>What you produce by the end</h3><ul>' +
    '<li>A clear framework for evaluating whether a specific AI use case is ready, with the evidence and controls it needs</li>' +
    '<li>The language to ask the right questions in a vendor demo, a team proposal, or a board presentation</li>' +
    '<li>A local AI Launch Readiness Brief: a structured decision document you keep, not a badge you display</li>' +
    '<li>Portable judgment that works across tools, vendors, and use cases, not tied to any single platform</li>' +
    '</ul></div></div></section>';

  var TAGLINE = '<p class="ac-tagline">Build judgment on real AI cases. Put the proof on your CV.</p>';
  var COURSE_LEN = { "/academy/courses/ai-foundations": "17 lessons, about 2&ndash;2.5 hours", "/academy/courses/ai-deep-dive": "20 lessons, about 4 hours", "/academy/courses/ai-builder": "22 lessons, about 4.5&ndash;5 hours" };
  function why() {
    var len = COURSE_LEN[path];
    return '<div class="ac-why" role="note"><h2>' + (len ? 'Why ' + len + '? Because you practise, not just watch' : 'Why these courses take hours, not minutes') + '</h2><ul>' +
      '<li><strong>You make the decisions.</strong> Every lesson puts you in a work decision, and every course ends with a capstone.</li>' +
      '<li><strong>Real cases, with sources.</strong> An airline held responsible for what its chatbot said. A regulator acting against an unsupported 98% accuracy claim. A ChatGPT update rolled back in 2025.</li>' +
      '<li><strong>Short lessons, each useful on its own.</strong> Most take 7 to 25 minutes and end with a document you can take back to work.</li>' +
      '<li><strong>A certificate you earn.</strong> The capstone and final test are scored on our server, and every certificate has a public verification link.</li>' +
      '</ul></div>';
  }
  var IS_COURSE = path === "/academy/courses" || !!COURSE_LEN[path];
  function ensure() {
    var main = document.getElementById("academy-main") || document.querySelector("main");
    if (!main) return;
    var h1 = main.querySelector("h1");
    if (h1 && !main.querySelector(".ac-promise")) {
      var lead = h1.nextElementSibling;
      while (lead && lead.tagName !== "P") lead = lead.nextElementSibling;
      (lead || h1).insertAdjacentHTML("afterend", CHIPS);
    }
    if (IS_COURSE && h1 && !main.querySelector(".ac-tagline")) h1.insertAdjacentHTML("afterend", TAGLINE);
    if (IS_COURSE && h1 && !main.querySelector(".ac-why")) {
      var chips = main.querySelector(".ac-promise");
      if (chips) chips.insertAdjacentHTML("afterend", why());
    }
    if (path === "/academy/why-this-academy" && !main.querySelector(".academy-who-benefits")) {
      var head = main.querySelector(".academy-page-head");
      if (head) head.insertAdjacentHTML("afterend", WHO);
    }
    if (path === "/academy/how-it-works" && !main.querySelector(".academy-what-you-produce")) {
      main.insertAdjacentHTML("beforeend", PRODUCE);
    }
  }
  var queued = false;
  function schedule() { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; ensure(); }); }
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  ensure();
})();
