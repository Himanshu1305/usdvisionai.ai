/* USD Vision AI Academy: Foundations 2027 lessons (F1-F5) and the accuracy trap lab.
   Everything runs in the browser. Progress is kept on this device only. */
(function () {
  "use strict";
  var KEY = "usdvision-academy-foundations-plus-v1";
  var LESSONS = [
    { id: "f1", slug: "accuracy-trap", title: "The 98% accuracy trap", min: 9 },
    { id: "f2", slug: "when-ai-agrees", title: "When AI agrees with you", min: 7 },
    { id: "f3", slug: "check-the-document", title: "The document looks right. Is it?", min: 9 },
    { id: "f4", slug: "person-on-the-screen", title: "Can you trust the person on the screen?", min: 8 },
    { id: "f5", slug: "what-you-still-know", title: "What should you still know yourself?", min: 7 }
  ];
  var BASE = "/academy/courses/ai-foundations/2027/";

  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  function setDone(id, extra) {
    var d = load(); d.done = d.done || {}; d.done[id] = new Date().toISOString().slice(0, 10);
    if (extra) { d.quiz = d.quiz || {}; d.quiz[id] = extra; }
    save(d);
  }
  function isDone(id) { var d = load(); return !!(d.done && d.done[id]); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function fmt(n) { return Math.round(n).toLocaleString("en-GB"); }
  function pct(n, d) { if (!d) return "0%"; var v = 100 * n / d; return (v >= 10 || v === 0 ? Math.round(v) : Math.round(v * 10) / 10) + "%"; }

  /* ---------- download a text artefact ---------- */
  function download(name, text) {
    var blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* ---------- accuracy lab ---------- */
  function accuracyLab(root, opts) {
    opts = opts || {};
    var st = { pop: 1000, prev: 1, det: 0, fa: 0 };
    var presets = [
      { k: "everything", label: "Approves everything", det: 0, fa: 0 },
      { k: "real", label: "A decent fraud model", det: 90, fa: 2 },
      { k: "jumpy", label: "A jumpy model", det: 99, fa: 15 }
    ];
    root.innerHTML =
      '<div class="al-guess" data-step="guess"><span><b>Before you play:</b> 1,000 transactions, 10 are fraud. The AI marks every transaction as safe. What is its accuracy?</span>' +
      '<input type="number" min="0" max="100" step="1" aria-label="Your accuracy guess in percent" placeholder="%"> <button class="fp-btn" type="button">Show me</button></div>' +
      '<p class="al-reveal al-hidden fp-feedback show"></p>' +
      '<div class="al-grid al-hidden">' +
      '<div class="al-ctrl"><div class="al-presets" role="group" aria-label="Example systems"></div>' +
      '<label>How common is fraud? <span class="v" data-v="prev"></span></label><input type="range" data-k="prev" min="0.1" max="30" step="0.1">' +
      '<label>Fraud it catches (detection rate) <span class="v" data-v="det"></span></label><input type="range" data-k="det" min="0" max="100" step="1">' +
      '<label>Honest transactions it wrongly flags (false alarms) <span class="v" data-v="fa"></span></label><input type="range" data-k="fa" min="0" max="30" step="0.5">' +
      '<label>Transactions per month <span class="v" data-v="pop"></span></label><input type="range" data-k="pop" min="0" max="3" step="1">' +
      '<p class="fp-small">The dots always show 1,000 transactions. The numbers below scale to your monthly volume.</p></div>' +
      '<div><canvas class="al-canvas" width="800" height="500" aria-hidden="true"></canvas>' +
      '<div class="al-legend"><span><i style="background:#1d6b45"></i>Fraud caught</span><span><i style="background:#d0402a"></i>Fraud missed</span><span><i style="background:#e3a21a"></i>False alarm</span><span><i style="background:#cdd6e2"></i>Honest, passed</span></div>' +
      '<div class="al-stats" aria-live="polite"></div></div></div>';
    var guessBox = root.querySelector("[data-step=guess]"), reveal = root.querySelector(".al-reveal"), grid = root.querySelector(".al-grid");
    var pres = root.querySelector(".al-presets"), stats = root.querySelector(".al-stats"), cv = root.querySelector("canvas");
    var pops = [1000, 10000, 100000, 1000000];
    presets.forEach(function (p) {
      var b = el("button", "", esc(p.label)); b.type = "button"; b.dataset.k = p.k;
      b.onclick = function () { st.det = p.det; st.fa = p.fa; sync(); };
      pres.appendChild(b);
    });
    function showLab() {
      guessBox.classList.add("al-hidden");
      var g = parseFloat(guessBox.querySelector("input").value);
      reveal.innerHTML = (isNaN(g) ? "" : (Math.round(g) === 99 ? '<span class="fp-good">You got it: 99%.</span> ' : "You guessed " + esc(Math.round(g)) + "%. ")) +
        "It scores <b>99% accuracy</b> because 990 of 1,000 answers are right. It catches <b>none</b> of the 10 frauds. Accuracy alone told you nothing about the job it was bought for. Now change the numbers.";
      reveal.classList.remove("al-hidden"); grid.classList.remove("al-hidden");
      sync();
      if (opts.onReveal) opts.onReveal();
    }
    guessBox.querySelector("button").onclick = showLab;
    guessBox.querySelector("input").addEventListener("keydown", function (e) { if (e.key === "Enter") showLab(); });
    root.querySelectorAll("input[type=range]").forEach(function (r) {
      r.addEventListener("input", function () {
        var k = r.dataset.k, v = parseFloat(r.value);
        st[k] = k === "pop" ? pops[v] : v; draw();
      });
    });
    function sync() {
      root.querySelector('[data-k=prev]').value = st.prev;
      root.querySelector('[data-k=det]').value = st.det;
      root.querySelector('[data-k=fa]').value = st.fa;
      root.querySelector('[data-k=pop]').value = pops.indexOf(st.pop);
      draw();
    }
    function draw() {
      var N = st.pop, pos = N * st.prev / 100, neg = N - pos;
      var tp = pos * st.det / 100, fn = pos - tp, fp = neg * st.fa / 100, tn = neg - fp;
      var acc = (tp + tn) / N, flagged = tp + fp;
      root.querySelector('[data-v=prev]').textContent = st.prev + "%";
      root.querySelector('[data-v=det]').textContent = st.det + "%";
      root.querySelector('[data-v=fa]').textContent = st.fa + "%";
      root.querySelector('[data-v=pop]').textContent = fmt(N);
      pres.querySelectorAll("button").forEach(function (b) {
        var p = presets.filter(function (x) { return x.k === b.dataset.k; })[0];
        b.classList.toggle("on", p.det === st.det && p.fa === st.fa);
      });
      // 1,000 dots
      var ctx = cv.getContext("2d"), W = cv.width, H = cv.height, cols = 40, rows = 25, cw = W / cols, ch = H / rows;
      ctx.clearRect(0, 0, W, H);
      var p1 = 1000 * st.prev / 100, t1 = Math.round(p1 * st.det / 100), f1 = Math.round(p1) - t1, fp1 = Math.round((1000 - p1) * st.fa / 100);
      var colors = [];
      for (var i = 0; i < t1; i++) colors.push("#1d6b45");
      for (i = 0; i < f1; i++) colors.push("#d0402a");
      for (i = 0; i < fp1; i++) colors.push("#e3a21a");
      while (colors.length < 1000) colors.push("#cdd6e2");
      for (i = 0; i < 1000; i++) {
        var c = i % cols, r = Math.floor(i / cols);
        ctx.beginPath(); ctx.fillStyle = colors[i];
        ctx.arc(c * cw + cw / 2, r * ch + ch / 2, Math.min(cw, ch) * 0.36, 0, Math.PI * 2); ctx.fill();
      }
      stats.innerHTML =
        '<div class="al-stat hl"><b>' + pct(tp + tn, N) + '</b><span>Accuracy (the number on the brochure)</span></div>' +
        '<div class="al-stat' + (st.det < 50 ? " warn" : "") + '"><b>' + fmt(tp) + " of " + fmt(pos) + '</b><span>Frauds caught (' + st.det + '%)</span></div>' +
        '<div class="al-stat' + (fp > tp ? " warn" : "") + '"><b>' + fmt(fp) + '</b><span>Honest customers wrongly flagged</span></div>' +
        '<div class="al-stat"><b>' + (flagged ? pct(tp, flagged) : "n/a") + '</b><span>Of flagged cases, how many are really fraud</span></div>';
      if (opts.onChange) opts.onChange({ acc: acc, tp: tp, fn: fn, fp: fp, tn: tn, st: st });
    }
    return { reveal: showLab };
  }

  /* ---------- quiz with confidence ---------- */
  var CONF = ["Guessing", "Somewhat sure", "Confident", "Very confident"];
  function quiz(root, qs, onDone) {
    var answers = [];
    qs.forEach(function (q, qi) {
      var box = el("div", "fq-q");
      box.appendChild(el("h3", "", (qi + 1) + ". " + q.q));
      var picked = null, opts = [];
      q.o.forEach(function (t, oi) {
        var b = el("button", "fq-opt", esc(t)); b.type = "button";
        b.onclick = function () {
          if (answers[qi]) return;
          picked = oi; opts.forEach(function (x) { x.classList.remove("sel"); }); b.classList.add("sel"); conf.classList.add("show");
        };
        opts.push(b); box.appendChild(b);
      });
      var conf = el("div", "fq-conf", "<b>How sure are you?</b><br>");
      CONF.forEach(function (c, ci) {
        var cb = el("button", "", c); cb.type = "button";
        cb.onclick = function () {
          if (answers[qi] || picked == null) return;
          var ok = picked === q.a; answers[qi] = { ok: ok, conf: ci };
          opts.forEach(function (x, xi) { x.disabled = true; if (xi === q.a) x.classList.add("right"); else if (xi === picked) x.classList.add("wrong"); });
          conf.innerHTML = "You said: <b>" + c + "</b>";
          fb.innerHTML = (ok ? '<span class="fp-good">Right.</span> ' : '<span class="fp-bad">Not quite.</span> ') + q.why;
          fb.classList.add("show");
          if (answers.filter(Boolean).length === qs.length) finish();
        };
        conf.appendChild(cb);
      });
      box.appendChild(conf);
      var fb = el("div", "fp-feedback"); box.appendChild(fb);
      root.appendChild(box);
    });
    var res = el("div", "fq-result"); root.appendChild(res);
    function finish() {
      var right = answers.filter(function (a) { return a.ok; }).length;
      var cat = { est: 0, reinf: 0, gap: 0, mis: 0 };
      answers.forEach(function (a) {
        var sure = a.conf >= 2;
        if (a.ok && sure) cat.est++; else if (a.ok) cat.reinf++; else if (!sure) cat.gap++; else cat.mis++;
      });
      res.innerHTML = "<h3 style=\"margin-top:0\">You got " + right + " of " + qs.length + "</h3>" +
        '<div class="fq-cat"><div><b>' + cat.est + '</b>Right and sure: solid judgment</div><div><b>' + cat.reinf + '</b>Right but unsure: worth reinforcing</div>' +
        '<div><b>' + cat.gap + '</b>Wrong and unsure: a gap you already sensed</div><div><b>' + cat.mis + '</b>Wrong but sure: review these first</div></div>' +
        '<p class="fp-small">Confidence never changes your score. It shows where you might act on a wrong belief, which is the most expensive kind of mistake with AI.</p>';
      res.classList.add("show");
      if (onDone) onDone({ right: right, of: qs.length, cat: cat });
    }
  }

  /* ---------- mark items (sentences, document lines) ---------- */
  function marker(root, items, labels, onCheck) {
    var picks = [];
    items.forEach(function (it, i) {
      var row = el("div", "fh-item");
      row.innerHTML = '<p>' + it.t + '<span class="fh-why">' + it.why + '</span></p>';
      var btns = el("div", "fh-btns");
      labels.forEach(function (l, li) {
        var b = el("button", "", esc(l)); b.type = "button";
        b.onclick = function () { if (row.dataset.locked) return; picks[i] = li; btns.querySelectorAll("button").forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); };
        btns.appendChild(b);
      });
      row.appendChild(btns); root.appendChild(row);
    });
    var act = el("div", "fp-actions"), chk = el("button", "fp-btn", "Check my answers"); chk.type = "button";
    var out = el("div", "fp-feedback");
    act.appendChild(chk); root.appendChild(act); root.appendChild(out);
    chk.onclick = function () {
      var rows = root.querySelectorAll(".fh-item"), right = 0;
      items.forEach(function (it, i) {
        var ok = picks[i] === it.a; if (ok) right++;
        rows[i].classList.add(ok ? "right" : "wrong"); rows[i].dataset.locked = "1";
      });
      chk.disabled = true;
      out.innerHTML = "<b>" + right + " of " + items.length + " right.</b> " + (onCheck ? onCheck(right, items.length) : "");
      out.classList.add("show");
    };
  }

  /* ---------- page helpers ---------- */
  function lessonNav(id) {
    var i = LESSONS.map(function (l) { return l.id; }).indexOf(id);
    var prev = LESSONS[i - 1], next = LESSONS[i + 1];
    return (prev ? '<a class="fp-btn alt" href="' + BASE + prev.slug + '/">&larr; ' + esc(prev.title) + '</a>' : '<a class="fp-btn alt" href="/academy/courses/ai-foundations/">&larr; Back to AI Foundations</a>') +
      (next ? '<a class="fp-btn" href="' + BASE + next.slug + '/">Next: ' + esc(next.title) + ' &rarr;</a>' : '<a class="fp-btn" href="/academy/courses/ai-foundations/final/">Next: capstone and final assessment &rarr;</a>');
  }
  function lessonList(root) {
    var d = load();
    var done = LESSONS.filter(function (l) { return d.done && d.done[l.id]; }).length;
    root.innerHTML = '<p class="fp-small">' + done + ' of ' + LESSONS.length + ' complete</p><ul class="fp-lessonlist">' +
      LESSONS.map(function (l, i) {
        return '<li><span>F' + (i + 1) + '. <a href="' + BASE + l.slug + '/">' + esc(l.title) + '</a></span><span>' +
          (d.done && d.done[l.id] ? '<span class="ok">&#10003; Done</span>' : l.min + ' min') + '</span></li>';
      }).join("") + "</ul>";
  }


  /* ---------- why it belongs on your CV ---------- */
  function cvBox(root, course) {
    course = course || "AI Foundations";
    root.innerHTML = '<h2 style="margin-top:0">Why this belongs on your CV and LinkedIn</h2>' +
      '<ul style="margin:0 0 10px 18px;padding:0">' +
      '<li><b>It is earned, not clicked through.</b> Every lesson ends in a decision, and the capstone and final test are scored on our server, not in your browser.</li>' +
      '<li><b>Anyone can check it.</b> Each certificate has a unique ID and a public verification link a recruiter or manager can open in one click.</li>' +
      '<li><b>It shows a skill most CVs do not.</b> Plenty of people say they &ldquo;use AI&rdquo;. Far fewer can show they know when to trust it: reading accuracy claims, checking AI output, protecting data and approving with limits.</li>' +
      '<li><b>It gives you real stories for interviews.</b> &ldquo;Tell me about a time you handled AI risk&rdquo; becomes easy: walk them through the capstone decisions you made and why.</li>' +
      '<li><b>It is free and vendor-neutral.</b> No sponsor behind it, so it says something about you, not about a tool.</li></ul>' +
      '<p class="fp-small" style="margin:0">Honest note: a certificate will not replace experience or a degree, and we never promise jobs. It gives you verifiable evidence and concrete examples, which is what makes a CV line believable.</p>';
  }

  window.FPlus = { LESSONS: LESSONS, BASE: BASE, load: load, save: save, setDone: setDone, isDone: isDone, esc: esc, el: el,
    accuracyLab: accuracyLab, quiz: quiz, marker: marker, download: download, lessonNav: lessonNav, lessonList: lessonList, cvBox: cvBox };
})();
