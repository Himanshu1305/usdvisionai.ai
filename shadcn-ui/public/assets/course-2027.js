/* USD Vision AI Academy: adds the 2027 lessons to the AI Deep Dive and AI Builder course pages. */
(function () {
  "use strict";
  var COURSES = {
    "ai-deep-dive": {
      anchor: "deep-dive-path", final: "/academy/courses/ai-deep-dive/final/", finalKey: "usdvision-academy-deepdive-final-v1", finalWhat: "an investment-committee case at a fictional insurer, then 15 questions", key: "usdvision-academy-deepdive-plus-v1", prefix: "D", base: "/academy/courses/ai-deep-dive/2027/",
      title: "Eight lessons on leading AI decisions: D1 to D8", mins: "about 2.5 hours",
      intro: "Hands-on management cases built on real evidence: competitive advantage, an AI portfolio review with a budget cut, measuring real value, evidence thresholds, regulation, vendor due diligence, workforce design and a timed executive incident room.",
      lessons: [
        ["competitive-advantage", "Where does AI create competitive advantage?", 18],
        ["ai-portfolio", "Which AI investments deserve funding?", 22],
        ["measuring-ai-value", "Measuring what AI actually contributed", 20],
        ["how-much-evidence", "How much evidence is enough?", 20],
        ["regulation-proportionality", "AI regulation and proportionality", 18],
        ["trust-the-supplier", "Can we trust this AI supplier?", 18],
        ["workforce-after-ai", "The workforce after AI adoption", 18],
        ["executive-incident-room", "The executive incident room", 22]
      ]
    },
    "ai-builder": {
      anchor: "builder-path", final: "/academy/courses/ai-builder/final/", finalKey: "usdvision-academy-builder-final-v1", finalWhat: "design an AI assistant tested against nine real-world scenarios, then 15 questions", key: "usdvision-academy-builder-plus-v1", prefix: "B", base: "/academy/courses/ai-builder/2027/",
      title: "Ten lessons on building AI you can defend: B1 to B10", mins: "about 3.5 hours",
      intro: "No-code, browser-based system design: architecture choices, explanations versus evidence, memory and data lifecycle, retrieval diagnosis, abstention, evaluation integrity, safe actions, AI judges, multilingual reality and operating through change, ending in a capstone on the architecture canvas.",
      lessons: [
        ["choosing-the-architecture", "Choosing the right architecture", 20],
        ["explanation-vs-evidence", "Can you trust an AI's explanation?", 18],
        ["memory-and-data-lifecycle", "Memory, identity and data lifecycle", 22],
        ["why-retrieval-failed", "Why did retrieval fail?", 22],
        ["knowing-when-to-abstain", "Knowing when to abstain", 18],
        ["passing-for-the-wrong-reason", "When the AI passes the test for the wrong reason", 22],
        ["safe-action-taking", "Building safe action-taking systems", 24],
        ["when-ai-evaluates-ai", "When AI evaluates AI", 20],
        ["multilingual-multimodal", "Designing for multilingual and multimodal reality", 22],
        ["operating-through-change", "Operating through change and failure", 22]
      ]
    }
  };
  var m = location.pathname.match(/\/academy\/courses\/(ai-deep-dive|ai-builder)\/?$/);
  if (!m) return;
  var C = COURSES[m[1]];
  if (!C.lessons.length) return;
  function add() {
    if (document.getElementById("course-2027")) return;
    var anchor = document.getElementById(C.anchor);
    if (!anchor) return;
    var done = {};
    try { done = (JSON.parse(localStorage.getItem(C.key) || "{}").done) || {}; } catch (_) {}
    var count = C.lessons.filter(function (l, i) { return done[C.prefix.toLowerCase() + (i + 1)]; }).length;
    var sec = document.createElement("section");
    sec.id = "course-2027";
    sec.setAttribute("aria-label", "New lessons for 2027");
    sec.style.cssText = "margin:28px 0;padding:22px 24px;border:1px solid #c7d8ef;border-radius:16px;background:#f4f8fd";
    sec.innerHTML = '<span style="font-size:.8rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#0a6a8b">New for 2027 &middot; part of the core path</span>' +
      '<h2 style="margin:6px 0 6px">' + C.title + '</h2>' +
      '<p style="margin:0 0 10px">' + C.intro + ' ' + C.mins + ' in total. ' + count + ' of ' + C.lessons.length + ' complete.</p>' +
      '<ol style="list-style:none;padding:0;margin:0">' + C.lessons.map(function (l, i) {
        var d = done[C.prefix.toLowerCase() + (i + 1)];
        return '<li style="display:flex;justify-content:space-between;gap:12px;background:#fff;border:1px solid #dbe4f0;border-radius:10px;padding:10px 14px;margin:8px 0"><span><b>' + C.prefix + (i + 1) + '. <a href="' + C.base + l[0] + '/">' + l[1] + '</a></b></span><span style="white-space:nowrap;font-weight:700;' + (d ? 'color:#1d6b45">&#10003; Done' : 'color:#4a5a70">' + l[2] + ' min') + '</span></li>';
      }).join("") + '</ol>' +
      (function () { var p = null; try { p = JSON.parse(localStorage.getItem(C.finalKey) || "null"); } catch (_) {}
        return '<div style="margin:12px 0 0;background:#fff;border:2px solid #0a6a8b;border-radius:12px;padding:14px 16px"><b>Capstone and final assessment</b> &middot; about 35 min' +
          (p && p.pass ? ' <span style="color:#1d6b45;font-weight:700">&#10003; Passed</span>' : '') +
          '<p style="margin:6px 0 10px">' + C.finalWhat.charAt(0).toUpperCase() + C.finalWhat.slice(1) + '. Scored on our server and required for the certificate, so it means something on your CV.</p>' +
          '<a href="' + C.final + '" style="display:inline-block;background:#0a6a8b;color:#fff;font-weight:700;padding:8px 14px;border-radius:999px;text-decoration:none">' + (p && p.pass ? 'Review the assessment' : 'Take the assessment') + ' &rarr;</a></div>'; })() +
      '<p style="margin:12px 0 0;font-size:.92rem">Each lesson ends with a downloadable work document you can use in your job. Leading an AI programme at work? See the <a href="/services/ai-readiness-review">AI Readiness Review</a>.</p>';
    anchor.insertAdjacentElement("afterend", sec);
  }
  add();
  setInterval(add, 800);
})();
