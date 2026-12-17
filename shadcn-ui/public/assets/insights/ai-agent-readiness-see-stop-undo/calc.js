/* AI agent error economics calculator (illustrative model). USD Vision AI Insights. */
(function () {
  var root = document.getElementById("agent-cost-calc");
  if (!root) return;
  var css = ".calc{border:1px solid #c7d8ef;border-radius:14px;padding:20px;margin:24px 0;background:#f7faff}" +
    ".calc h3{margin:0 0 4px;font-size:1.15rem}.calc .sub{margin:0 0 16px;color:#556;font-size:.9rem}" +
    ".calc .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px 22px}" +
    ".calc label{display:block;font-size:.88rem;font-weight:600}.calc label span{float:right;font-weight:700;color:#0a6a8b}" +
    ".calc input[type=range]{width:100%;accent-color:#0a6a8b}" +
    ".calc .out{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:18px 0 10px}" +
    ".calc .tile{background:#fff;border:1px solid #dbe6f5;border-radius:10px;padding:10px 12px}.calc .tile b{display:block;font-size:1.35rem;line-height:1.2}.calc .tile small{color:#556;font-size:.8rem}" +
    ".calc .bar{height:22px;border-radius:6px;background:#0a1f3d;margin:4px 0 10px;transition:width .2s}.calc .bar.gd{background:#c9a961}.calc .bl{font-size:.85rem}" +
    ".calc .verdict{font-weight:600;margin:8px 0 4px}.calc .fine{font-size:.78rem;color:#667;margin:8px 0 0}" +
    ".calc button{background:none;border:1px solid #0a6a8b;color:#0a6a8b;border-radius:8px;padding:5px 10px;font:inherit;font-size:.82rem;cursor:pointer;margin-top:8px}" +
    "@media(prefers-color-scheme:dark){.calc{background:#16233a;border-color:#2c3f60}.calc .tile{background:#0e1726;border-color:#2c3f60}.calc .sub,.calc .tile small,.calc .fine{color:#9fb0c8}.calc label span{color:#7cc4e0}.calc .bar{background:#7cc4e0}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var F = [
    ["n", "Monthly agent actions", 1000, 200000, 1000, 20000, function (v) { return v.toLocaleString("en-IN"); }],
    ["acc", "Action accuracy", 90, 99.9, 0.1, 98, function (v) { return v.toFixed(1) + "%"; }],
    ["irr", "Errors that can't be reversed", 0, 100, 5, 20, function (v) { return v + "%"; }],
    ["loss", "Loss per irreversible error (₹)", 0, 50000, 500, 2500, function (v) { return "₹" + v.toLocaleString("en-IN"); }],
    ["appr", "Actions sent for approval", 0, 50, 1, 10, function (v) { return v + "%"; }],
    ["cov", "Irreversible errors the rule routes to review", 0, 100, 5, 75, function (v) { return v + "%"; }],
    ["det", "Reviewer catch rate", 0, 100, 5, 90, function (v) { return v + "%"; }],
    ["min", "Minutes per review", 0.5, 10, 0.5, 2, function (v) { return v + " min"; }],
    ["rate", "Loaded labour cost per hour (₹)", 200, 5000, 100, 1200, function (v) { return "₹" + v.toLocaleString("en-IN"); }]
  ];
  var h = '<h3>AI agent error economics calculator</h3><p class="sub">Illustrative model. Defaults match the worked example above. Recovery takes 15 minutes per reversible error and 30 minutes per irreversible one.</p><div class="grid">';
  F.forEach(function (f) {
    h += '<label for="c-' + f[0] + '">' + f[1] + ' <span id="v-' + f[0] + '"></span><input type="range" id="c-' + f[0] + '" min="' + f[2] + '" max="' + f[3] + '" step="' + f[4] + '" value="' + f[5] + '"></label>';
  });
  h += '</div><div class="out"><div class="tile"><b id="o-err"></b><small>wrong actions a month</small></div><div class="tile"><b id="o-prev"></b><small>irreversible errors prevented</small></div><div class="tile"><b id="o-net"></b><small>monthly change from approval</small></div><div class="tile"><b id="o-be"></b><small>catch rate needed to break even</small></div></div>' +
    '<div class="bl">Without approval: <strong id="o-wo"></strong></div><div class="bar" id="b-wo"></div><div class="bl">With targeted approval: <strong id="o-wi"></strong></div><div class="bar gd" id="b-wi"></div>' +
    '<p class="verdict" id="o-v" aria-live="polite"></p><p class="fine">Leaves out build and inference costs, approval delays, wrongly rejected valid actions and reviewer mistakes. A teaching model, not a forecast.</p><button type="button" id="c-reset">Reset to article example</button>';
  root.innerHTML = h;

  function g(k) { return parseFloat(document.getElementById("c-" + k).value); }
  function rs(v) { return "₹" + Math.round(v).toLocaleString("en-IN"); }
  function calc() {
    F.forEach(function (f) { document.getElementById("v-" + f[0]).textContent = f[6](g(f[0])); });
    var n = g("n"), acc = g("acc") / 100, irrS = g("irr") / 100, L = g("loss"), appr = g("appr") / 100, cov = g("cov") / 100, det = g("det") / 100, mins = g("min"), H = g("rate");
    var err = n * (1 - acc), irr = err * irrS, rev = err - irr;
    var perIrr = 0.5 * H + L;
    var wo = rev * 0.25 * H + irr * perIrr;
    var prev = irr * cov * det;
    var review = n * appr * mins / 60 * H;
    var wi = rev * 0.25 * H + (irr - prev) * perIrr + review;
    var net = wo - wi;
    document.getElementById("o-err").textContent = Math.round(err).toLocaleString("en-IN");
    document.getElementById("o-prev").textContent = Math.round(prev).toLocaleString("en-IN");
    document.getElementById("o-net").textContent = (net >= 0 ? "−" : "+") + rs(Math.abs(net));
    var reach = irr * cov * perIrr, be = reach > 0 ? review / reach : Infinity;
    document.getElementById("o-be").textContent = be > 1 ? "not reachable" : Math.round(be * 100) + "%";
    document.getElementById("o-wo").textContent = rs(wo);
    document.getElementById("o-wi").textContent = rs(wi);
    var mx = Math.max(wo, wi, 1);
    document.getElementById("b-wo").style.width = (wo / mx * 100) + "%";
    document.getElementById("b-wi").style.width = (wi / mx * 100) + "%";
    var v = document.getElementById("o-v");
    if (net > 0) v.textContent = "Targeted approval saves " + rs(net) + " a month (" + (net / wo * 100).toFixed(1) + "%). Same model, better control system.";
    else if (net < 0) v.textContent = "Here the approval step costs " + rs(-net) + " a month more than the errors it prevents. Make reviews faster or more effective, or target them better.";
    else v.textContent = "The approval step breaks even.";
  }
  root.addEventListener("input", calc);
  document.getElementById("c-reset").addEventListener("click", function () { F.forEach(function (f) { document.getElementById("c-" + f[0]).value = f[5]; }); calc(); });
  calc();
})();
