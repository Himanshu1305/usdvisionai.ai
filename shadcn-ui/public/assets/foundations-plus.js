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
  var COURSES = {
    foundations: { key: KEY, lessons: LESSONS, base: BASE, prefix: "F", home: "/academy/courses/ai-foundations/", homeName: "AI Foundations",
      final: "/academy/courses/ai-foundations/final/", finalName: "capstone and final assessment" },
    deepdive: { key: "usdvision-academy-deepdive-plus-v1", prefix: "D", base: "/academy/courses/ai-deep-dive/2027/", home: "/academy/courses/ai-deep-dive/", homeName: "AI Deep Dive", final: "/academy/courses/ai-deep-dive/final/", finalName: "capstone and final assessment",
      lessons: [
        { id: "d1", slug: "competitive-advantage", title: "Where does AI create competitive advantage?", min: 18 },
        { id: "d2", slug: "ai-portfolio", title: "Which AI investments deserve funding?", min: 22 },
        { id: "d3", slug: "measuring-ai-value", title: "Measuring what AI actually contributed", min: 20 },
        { id: "d4", slug: "how-much-evidence", title: "How much evidence is enough?", min: 20 },
        { id: "d5", slug: "regulation-proportionality", title: "AI regulation and proportionality", min: 18 },
        { id: "d6", slug: "trust-the-supplier", title: "Can we trust this AI supplier?", min: 18 },
        { id: "d7", slug: "workforce-after-ai", title: "The workforce after AI adoption", min: 18 },
        { id: "d8", slug: "executive-incident-room", title: "The executive incident room", min: 22 }
      ] },
    builder: { key: "usdvision-academy-builder-plus-v1", prefix: "B", base: "/academy/courses/ai-builder/2027/", home: "/academy/courses/ai-builder/", homeName: "AI Builder", final: "/academy/courses/ai-builder/final/", finalName: "capstone and final assessment",
      lessons: [
        { id: "b1", slug: "choosing-the-architecture", title: "Choosing the right architecture", min: 20 },
        { id: "b2", slug: "explanation-vs-evidence", title: "Can you trust an AI's explanation?", min: 18 },
        { id: "b3", slug: "memory-and-data-lifecycle", title: "Memory, identity and data lifecycle", min: 22 },
        { id: "b4", slug: "why-retrieval-failed", title: "Why did retrieval fail?", min: 22 },
        { id: "b5", slug: "knowing-when-to-abstain", title: "Knowing when to abstain", min: 18 },
        { id: "b6", slug: "passing-for-the-wrong-reason", title: "When the AI passes the test for the wrong reason", min: 22 },
        { id: "b7", slug: "safe-action-taking", title: "Building safe action-taking systems", min: 24 },
        { id: "b8", slug: "when-ai-evaluates-ai", title: "When AI evaluates AI", min: 20 },
        { id: "b9", slug: "multilingual-multimodal", title: "Designing for multilingual and multimodal reality", min: 22 },
        { id: "b10", slug: "operating-through-change", title: "Operating through change and failure", min: 22 }
      ] }
  };
  var CFG = COURSES.foundations;
  function use(name) { if (COURSES[name]) { CFG = COURSES[name]; } return CFG; }

  function order(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); for (var j = n - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[k]; a[k] = t; } return a; }
  function load() { try { return JSON.parse(localStorage.getItem(CFG.key) || "{}") || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(CFG.key, JSON.stringify(d)); } catch (e) {} }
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
      var picked = null, opts = [], disp = order(q.o.length);
      disp.forEach(function (oi) { var t = q.o[oi];
        var b = el("button", "fq-opt", esc(t)); b.type = "button"; b.dataset.oi = oi;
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
          opts.forEach(function (x) { var xi = +x.dataset.oi; x.disabled = true; if (xi === q.a) x.classList.add("right"); else if (xi === picked) x.classList.add("wrong"); });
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
    var L = CFG.lessons, i = L.map(function (l) { return l.id; }).indexOf(id);
    var prev = L[i - 1], next = L[i + 1];
    var back = '<a class="fp-btn alt" href="' + CFG.home + '">&larr; Back to ' + esc(CFG.homeName) + '</a>';
    var fwd = next ? '<a class="fp-btn" href="' + CFG.base + next.slug + '/">Next: ' + esc(next.title) + ' &rarr;</a>'
      : (CFG.final ? '<a class="fp-btn" href="' + CFG.final + '">Next: ' + esc(CFG.finalName) + ' &rarr;</a>' : '<a class="fp-btn" href="' + CFG.home + '">Back to ' + esc(CFG.homeName) + ' &rarr;</a>');
    return (prev ? '<a class="fp-btn alt" href="' + CFG.base + prev.slug + '/">&larr; ' + esc(prev.title) + '</a>' : back) + fwd;
  }
  function lessonList(root) {
    var d = load(), L = CFG.lessons;
    var done = L.filter(function (l) { return d.done && d.done[l.id]; }).length;
    root.innerHTML = '<p class="fp-small">' + done + ' of ' + L.length + ' complete</p><ul class="fp-lessonlist">' +
      L.map(function (l, i) {
        return '<li><span>' + CFG.prefix + (i + 1) + '. <a href="' + CFG.base + l.slug + '/">' + esc(l.title) + '</a></span><span>' +
          (d.done && d.done[l.id] ? '<span class="ok">&#10003; Done</span>' : l.min + ' min') + '</span></li>';
      }).join("") + "</ul>";
  }

  /* ---------- one committed decision with feedback ---------- */
  // opts: [{t, tag:'good'|'mid'|'bad', fb}]  -> calls cb(index) once
  function decide(root, opts, cb) {
    var fb = el("div", "fp-feedback"), locked = false, btns = [];
    order(opts.length).forEach(function (i) { var o = opts[i];
      var b = el("button", "fq-opt", o.t); b.type = "button";
      b.onclick = function () {
        if (locked) return; locked = true;
        btns.forEach(function (x) { x.disabled = true; }); b.classList.add(o.tag === "bad" ? "wrong" : o.tag === "good" ? "right" : "sel");
        var head = o.tag === "good" ? '<span class="fp-good">Strong call.</span> ' : o.tag === "mid" ? '<span class="fp-mid">Defensible, with gaps.</span> ' : '<span class="fp-bad">Risky call.</span> ';
        fb.innerHTML = head + o.fb; fb.classList.add("show");
        if (cb) cb(i, o);
      };
      btns.push(b); root.appendChild(b);
    });
    root.appendChild(fb);
  }

  /* ---------- pick N items (evidence, requests) ---------- */
  // items: [{id, t, detail, pts}] ; returns via cb(selectedItems)
  function pickN(root, items, n, label, cb) {
    var sel = [], box = el("div"), btn = el("button", "fp-btn", label || ("Open these " + n)), out = el("div");
    btn.type = "button"; btn.disabled = true;
    items.forEach(function (it) {
      var b = el("button", "fq-opt", it.t); b.type = "button";
      b.onclick = function () {
        if (btn.dataset.done) return;
        var k = sel.indexOf(it); if (k >= 0) { sel.splice(k, 1); b.classList.remove("sel"); } else if (sel.length < n) { sel.push(it); b.classList.add("sel"); }
        btn.disabled = sel.length !== n;
      };
      box.appendChild(b);
    });
    var act = el("div", "fp-actions"); act.appendChild(btn);
    root.appendChild(box); root.appendChild(act); root.appendChild(out);
    btn.onclick = function () {
      btn.dataset.done = 1; btn.disabled = true; box.querySelectorAll("button").forEach(function (b) { b.disabled = true; });
      out.innerHTML = sel.map(function (it) { return '<div class="fp-doc" style="margin:10px 0"><b>' + it.t + '</b><br>' + it.detail + '</div>'; }).join("");
      if (cb) cb(sel);
    };
  }

  /* ---------- staged scenario with running metrics (incident room, simulations) ---------- */
  // cfg: {metrics:{key:{label, start, fmt?, good:'up'|'down'}}, steps:[{time, html, opts:[{t, pts, fx:{k:delta}, fb}]}], max, onDone(score, log, state)}
  function scenario(root, cfg) {
    var state = {}, score = 0, log = [], i = 0;
    Object.keys(cfg.metrics).forEach(function (k) { state[k] = cfg.metrics[k].start; });
    var bar = el("div", "al-stats"), stage = el("div"), out = el("div");
    root.appendChild(bar); root.appendChild(stage); root.appendChild(out);
    function drawBar() {
      bar.innerHTML = Object.keys(cfg.metrics).map(function (k) {
        var m = cfg.metrics[k], v = state[k];
        return '<div class="al-stat"><b>' + (m.fmt ? m.fmt(v) : v) + '</b><span>' + m.label + '</span></div>';
      }).join("");
    }
    function show() {
      drawBar();
      if (i >= cfg.steps.length) {
        stage.innerHTML = '<h3 style="margin-top:16px">Your decisions</h3><ol style="padding-left:20px">' + log.map(function (l) { return '<li style="margin:8px 0"><b>' + l.time + ':</b> ' + esc(l.choice) + '<br><span class="fp-small">' + esc(l.fb) + '</span></li>'; }).join("") + '</ol>';
        if (cfg.onDone) cfg.onDone(score, log, state);
        return;
      }
      var st = cfg.steps[i];
      stage.innerHTML = '<div class="fp-chat" style="margin-top:14px"><span class="who">' + st.time + '</span><div style="margin-top:4px">' + st.html + '</div></div>';
      var opts = el("div"); stage.appendChild(opts);
      order(st.opts.length).map(function (k) { return st.opts[k]; }).forEach(function (o) {
        var b = el("button", "fq-opt", o.t); b.type = "button";
        b.onclick = function () {
          opts.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
          b.classList.add(o.pts >= (st.best || 10) ? "right" : o.pts <= 0 ? "wrong" : "sel");
          score += o.pts; Object.keys(o.fx || {}).forEach(function (k) { state[k] = Math.max(0, state[k] + o.fx[k]); });
          log.push({ time: st.time, choice: o.t.replace(/<[^>]+>/g, ""), fb: o.fb.replace(/<[^>]+>/g, "") });
          var fb = el("div", "fp-feedback show", o.fb); stage.appendChild(fb);
          var nx = el("button", "fp-btn", i + 1 < cfg.steps.length ? "Continue &rarr;" : "See the outcome"); nx.type = "button"; nx.style.marginTop = "10px";
          nx.onclick = function () { i++; show(); };
          stage.appendChild(nx); drawBar();
        };
        opts.appendChild(b);
      });
    }
    show();
  }

  /* ---------- AI portfolio: flag, then cut the budget ---------- */
  // cfg: {items:[{id,name,cost,owner,benefit,evidence,adoption,dup,note,flag:bool, best:'protect'|'merge'|'pause'|'stop'}], budget, cutTo, flagN, onDone(result)}
  function portfolio(root, cfg) {
    var flagged = [], actions = {};
    var head = el("div"), list = el("div"), act = el("div", "fp-actions"), out = el("div");
    root.appendChild(head); root.appendChild(list); root.appendChild(act); root.appendChild(out);
    head.innerHTML = '<p><b>Round 1.</b> Flag the <b>' + cfg.flagN + '</b> initiatives that most need leadership attention now.</p>';
    function row(it, mode) {
      var r = el("div", "fh-item");
      r.innerHTML = '<p><b>' + it.name + '</b> <span class="fp-small">&middot; ' + it.cost.toLocaleString("en-GB") + ' a year</span><br><span class="fp-small">Owner: ' + it.owner + ' &middot; Benefit: ' + it.benefit + ' &middot; Evidence: ' + it.evidence + ' &middot; Adoption: ' + it.adoption + (it.note ? ' &middot; ' + it.note : '') + '</span><span class="fh-why">' + (it.why || '') + '</span></p>';
      var b = el("div", "fh-btns");
      if (mode === "flag") {
        var f = el("button", "", "Flag"); f.type = "button";
        f.onclick = function () { var k = flagged.indexOf(it.id); if (k >= 0) { flagged.splice(k, 1); f.classList.remove("on"); } else if (flagged.length < cfg.flagN) { flagged.push(it.id); f.classList.add("on"); } go.disabled = flagged.length !== cfg.flagN; };
        b.appendChild(f);
      } else {
        ["protect", "merge", "pause", "stop"].forEach(function (a) {
          var x = el("button", "", a.charAt(0).toUpperCase() + a.slice(1)); x.type = "button";
          x.onclick = function () { actions[it.id] = a; b.querySelectorAll("button").forEach(function (y) { y.classList.remove("on"); }); x.classList.add("on"); spend(); };
          b.appendChild(x);
        });
      }
      r.appendChild(b); return r;
    }
    cfg.items.forEach(function (it) { list.appendChild(row(it, "flag")); });
    var go = el("button", "fp-btn", "Confirm my " + cfg.flagN + " flags"); go.type = "button"; go.disabled = true; act.appendChild(go);
    var meter = el("div", "al-stats");
    function spend() {
      var tot = 0, set = 0;
      cfg.items.forEach(function (it) { var a = actions[it.id]; if (a) set++; if (a === "protect") tot += it.cost; else if (a === "merge") tot += Math.round(it.cost * 0.5); });
      meter.innerHTML = '<div class="al-stat' + (tot > cfg.cutTo ? ' warn' : '') + '"><b>' + tot.toLocaleString("en-GB") + '</b><span>Spend after your decisions (limit ' + cfg.cutTo.toLocaleString("en-GB") + ')</span></div><div class="al-stat"><b>' + set + ' / ' + cfg.items.length + '</b><span>Initiatives decided</span></div>';
      fin.disabled = !(set === cfg.items.length && tot <= cfg.cutTo);
    }
    var fin = el("button", "fp-btn", "Submit to the board"); fin.type = "button"; fin.disabled = true;
    go.onclick = function () {
      go.disabled = true; go.style.display = "none";
      var right = flagged.filter(function (id) { return cfg.items.filter(function (x) { return x.id === id; })[0].flag; }).length;
      head.innerHTML = '<div class="fp-feedback show"><b>Round 1: ' + right + ' of ' + cfg.flagN + ' flags matched our review.</b> ' + cfg.flagDebrief + '</div>' +
        '<p style="margin-top:14px"><b>Round 2.</b> The board cuts the AI budget by 30%, from ' + cfg.budget.toLocaleString("en-GB") + ' to <b>' + cfg.cutTo.toLocaleString("en-GB") + '</b>. Decide each initiative: <b>Protect</b> (keep full budget), <b>Merge</b> (combine with a duplicate, half the cost), <b>Pause</b> or <b>Stop</b>.</p>';
      list.innerHTML = ""; cfg.items.forEach(function (it) { list.appendChild(row(it, "cut")); });
      act.innerHTML = ""; act.appendChild(meter); act.appendChild(fin); spend();
      root.dataset.flags = right;
    };
    fin.onclick = function () {
      fin.disabled = true;
      var pts = 0, max = 0, rows = list.querySelectorAll(".fh-item");
      cfg.items.forEach(function (it, i) {
        var a = actions[it.id], ok = a === it.best || (it.alt && it.alt.indexOf(a) >= 0);
        max += 2; pts += a === it.best ? 2 : ok ? 1 : 0;
        rows[i].classList.add(ok ? "right" : "wrong");
        rows[i].querySelector(".fh-why").innerHTML = '<b>Our call: ' + it.best + (it.alt ? ' (or ' + it.alt.join(", ") + ')' : '') + '.</b> ' + it.why;
        rows[i].querySelectorAll("button").forEach(function (b) { b.disabled = true; });
      });
      var pct = Math.round(100 * pts / max);
      out.innerHTML = '<div class="fp-feedback show"><b>Round 2: ' + pct + '% aligned with our review.</b> ' + cfg.cutDebrief + '</div>';
      if (cfg.onDone) cfg.onDone({ flags: +root.dataset.flags, pct: pct, actions: actions });
    };
  }

  /* ---------- zero failures: what can you claim? ---------- */
  function zeroFail(root) {
    root.innerHTML = '<div class="al-ctrl"><label>Independent tests run, with zero serious errors <span class="v" data-v="n"></span></label><input type="range" min="10" max="5000" step="10" value="100" aria-label="Number of tests">' +
      '<label>Error rate you want to be able to claim <span class="v" data-v="p"></span></label><input type="range" min="0" max="4" step="1" value="1" aria-label="Target error rate"></div><div class="al-stats" aria-live="polite"></div>';
    var targets = [0.05, 0.01, 0.005, 0.001, 0.0001], r = root.querySelectorAll("input"), st = root.querySelector(".al-stats");
    function pctf(x) { return (x * 100 >= 1 ? (Math.round(x * 1000) / 10) : (Math.round(x * 10000) / 100)) + "%"; }
    function draw() {
      var n = +r[0].value, p = targets[+r[1].value];
      var upper = 1 - Math.pow(0.05, 1 / n), need = Math.ceil(Math.log(0.05) / Math.log(1 - p));
      root.querySelector('[data-v=n]').textContent = n.toLocaleString("en-GB");
      root.querySelector('[data-v=p]').textContent = "below " + pctf(p);
      st.innerHTML = '<div class="al-stat hl"><b>' + pctf(upper) + '</b><span>The true error rate could still be as high as this (95% confidence)</span></div>' +
        '<div class="al-stat' + (n >= need ? '' : ' warn') + '"><b>' + need.toLocaleString("en-GB") + '</b><span>Clean tests needed to claim ' + pctf(p) + ' or lower</span></div>';
    }
    r.forEach(function (x) { x.addEventListener("input", draw); }); draw();
  }

  /* ---------- architecture canvas: pick components, run deterministic tests ---------- */
  // cfg: {components:[{id,t,d}], choices:[{id,label,opts:[[value,label]]}], tests:[{t, pass:function(has,choice){return [bool, note]}}], onDone(result)}
  function canvas(root, cfg) {
    var has = {}, choice = {};
    var grid = el("div"), ch = el("div"), act = el("div", "fp-actions"), out = el("div");
    grid.innerHTML = '<p><b>1. Choose components</b> (each adds cost and something to maintain).</p>';
    cfg.components.forEach(function (c) {
      var b = el("button", "fq-opt", '<b>' + c.t + '</b><br><span class="fp-small">' + c.d + '</span>'); b.type = "button";
      b.onclick = function () { has[c.id] = !has[c.id]; b.classList.toggle("sel", !!has[c.id]); };
      grid.appendChild(b);
    });
    ch.innerHTML = '<p style="margin-top:14px"><b>2. Make the key design choices</b></p>';
    cfg.choices.forEach(function (c) {
      var w = el("div", "fq-q"); w.appendChild(el("h3", "", c.label));
      c.opts.forEach(function (o) {
        var b = el("button", "fq-opt", o[1]); b.type = "button";
        b.onclick = function () { choice[c.id] = o[0]; w.querySelectorAll(".fq-opt").forEach(function (x) { x.classList.remove("sel"); }); b.classList.add("sel"); };
        w.appendChild(b);
      });
      ch.appendChild(w);
    });
    var run = el("button", "fp-btn", "Run the test scenarios"); run.type = "button"; act.appendChild(run);
    root.appendChild(grid); root.appendChild(ch); root.appendChild(act); root.appendChild(out);
    run.onclick = function () {
      var missing = cfg.choices.filter(function (c) { return !choice[c.id]; });
      if (missing.length) { out.innerHTML = '<div class="fp-feedback show">Make every design choice first: ' + missing.map(function (c) { return esc(c.label); }).join("; ") + '.</div>'; return; }
      var pass = 0, rows = cfg.tests.map(function (t) { var r = t.pass(has, choice); if (r[0]) pass++; return '<tr><td>' + t.t + '</td><td class="' + (r[0] ? 'fp-good' : 'fp-bad') + '" style="white-space:nowrap">' + (r[0] ? '&#10003; Pass' : '&#10007; Fail') + '</td><td>' + r[1] + '</td></tr>'; });
      var n = Object.keys(has).filter(function (k) { return has[k]; }).length;
      out.innerHTML = '<div class="fp-doc" style="margin-top:14px;overflow-x:auto"><b>' + pass + ' of ' + cfg.tests.length + ' scenarios pass</b> with ' + n + ' components.<table><tr><th>Scenario</th><th>Result</th><th>Why</th></tr>' + rows.join("") + '</table></div>' +
        '<p class="fp-small">Change your design and run the tests again. The best designs pass every scenario without adding components that cost money and fail in new ways.</p>';
      if (cfg.onDone) cfg.onDone({ pass: pass, of: cfg.tests.length, has: has, choice: choice });
    };
  }

  /* ---------- why it belongs on your CV ---------- */
  function cvBox(root, course, skills) {
    course = course || "AI Foundations";
    skills = skills || "reading accuracy claims, checking AI output, protecting data and approving with limits";
    root.innerHTML = '<h2 style="margin-top:0">Why this belongs on your CV and LinkedIn</h2>' +
      '<ul style="margin:0 0 10px 18px;padding:0">' +
      '<li><b>It is earned, not clicked through.</b> Every lesson ends in a decision, and the capstone and final test are scored on our server, not in your browser.</li>' +
      '<li><b>Anyone can check it.</b> Each certificate has a unique ID and a public verification link a recruiter or manager can open in one click.</li>' +
      '<li><b>It shows a skill most CVs do not.</b> Plenty of people say they &ldquo;use AI&rdquo;. Far fewer can show they know when to trust it: ' + skills + '.</li>' +
      '<li><b>It gives you real stories for interviews.</b> &ldquo;Tell me about a time you handled AI risk&rdquo; becomes easy: walk them through the capstone decisions you made and why.</li>' +
      '<li><b>It is free and vendor-neutral.</b> No sponsor behind it, so it says something about you, not about a tool.</li></ul>' +
      '<p class="fp-small" style="margin:0">Honest note: a certificate will not replace experience or a degree, and we never promise jobs. It gives you verifiable evidence and concrete examples, which is what makes a CV line believable.</p>';
  }

  window.FPlus = { LESSONS: LESSONS, BASE: BASE, load: load, save: save, setDone: setDone, isDone: isDone, esc: esc, el: el,
    accuracyLab: accuracyLab, quiz: quiz, marker: marker, download: download, lessonNav: lessonNav, lessonList: lessonList, cvBox: cvBox,
    use: use, COURSES: COURSES, decide: decide, pickN: pickN, scenario: scenario, portfolio: portfolio, zeroFail: zeroFail, canvas: canvas };
})();
