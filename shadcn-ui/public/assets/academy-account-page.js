/* Academy account page: profile, progress, certificates, sign out. */
(function () {
  function $(i) { return document.getElementById(i); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var sb = window.supabase.createClient("https://rpumhsyepuieqdgbppmh.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJwdW1oc3llcHVpZXFkZ2JwcG1oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTIyNjYxNzUsImV4cCI6MjEwNzg0MjE3NX0.eF8X0s_5BAmXol7BTkYTrKh0hSFkoTA5VnYptkCaRW4", { auth: { persistSession: true, autoRefreshToken: true } });
  var NAMES = { "ai-essentials": ["AI Essentials", 8], "ai-foundations": ["AI Foundations", 12], "ai-deep-dive": ["AI Deep Dive", 12], "ai-builder": ["AI Builder", 12] };
  var root = $("ac-account");
  sb.auth.getSession().then(function (r) {
    var s = r.data && r.data.session;
    if (!s) { location.replace("/academy/login/?next=/academy/account"); return; }
    var uid = s.user.id, email = s.user.email;
    Promise.all([
      sb.from("academy_profiles").select("display_name,country,state,role").eq("id", uid).maybeSingle(),
      sb.from("academy_lesson_progress").select("course_slug,status"),
      sb.from("academy_certificates").select("id").eq("status", "issued"),
      sb.rpc("is_admin")
    ]).then(function (x) {
      var p = (x[0].data || {}), prog = x[1].data || [], certs = (x[2].data || []).length, adm = x[3].data === true;
      var meta = s.user.user_metadata || {};
      var name = p.display_name || meta.full_name || "", country = p.country || meta.country || "", state = p.state || meta.state || "";
      $("ac-hello").textContent = name ? "Welcome, " + name : "Your Academy account";
      var done = {}; prog.forEach(function (q) { if (q.status === "completed") done[q.course_slug] = (done[q.course_slug] || 0) + 1; });
      var rows = Object.keys(NAMES).map(function (k) { var d = done[k] || 0; return "<tr><td>" + esc(NAMES[k][0]) + "</td><td>" + d + " of " + NAMES[k][1] + " lessons</td></tr>"; }).join("");
      var h = '<h2>My progress</h2><table class="ac-table"><thead><tr><th>Course</th><th>Completed</th></tr></thead><tbody>' + rows + "</tbody></table>" +
        '<p><a href="/academy/courses/">Continue learning</a> &middot; <a href="/academy/ai-essentials/">AI Essentials</a></p>' +
        '<h2>My certificates</h2><p>' + certs + ' issued. <a href="/academy/my-certificates/">View my certificates</a> &middot; <a href="/academy/certificate/">Get a certificate</a></p>' +
        '<h2>My details</h2><form id="ac-prof" class="ac-prof" novalidate><label for="pn">Full name (shown on certificates)</label><input id="pn" type="text" value="' + esc(name) + '">' +
        '<label for="pc">Country</label><input id="pc" type="text" value="' + esc(country) + '"><label for="ps">State</label><input id="ps" type="text" value="' + esc(state) + '">' +
        '<p class="ac-small">Email: ' + esc(email) + '</p><button class="ac-btn" type="submit" style="width:auto;padding:10px 22px">Save details</button></form><p id="ac-msg" class="ac-msg" hidden role="status"></p>' +
        (adm ? '<h2>Admin</h2><p><a href="/academy/admin/">Open the admin dashboard</a></p>' : "") +
        '<h2>Your data</h2><p>To get a copy of your data or have your account deleted, email <a href="mailto:academy@usdvisionai.com?subject=Academy%20account%20request">academy@usdvisionai.com</a> from this address (' + esc(email) + '). See <a href="/academy/data-use/">Academy data use</a>.</p>' +
        '<p><button class="ac-btn" id="ac-out" type="button" style="width:auto;padding:10px 22px;background:#e6eef8;color:#0b2a4a">Sign out</button></p>';
      root.innerHTML = h;
      $("ac-out").onclick = function () { sb.auth.signOut().then(function () { location.href = "/academy/"; }); };
      $("ac-prof").onsubmit = function (e) {
        e.preventDefault();
        var m = $("ac-msg"), nm = $("pn").value.trim();
        if (nm.length < 2) { m.className = "ac-msg err"; m.textContent = "Please enter your full name."; m.hidden = false; return; }
        sb.from("academy_profiles").update({ display_name: nm, country: $("pc").value.trim() || null, state: $("ps").value.trim() || null }).eq("id", uid).then(function (u) {
          m.className = "ac-msg " + (u.error ? "err" : "ok"); m.textContent = u.error ? u.error.message : "Saved."; m.hidden = false;
          if (!u.error) $("ac-hello").textContent = "Welcome, " + nm;
        });
      };
    });
  });
})();
