/* USD Vision AI Academy - sign up, log in, reset password, admin view.
   Uses the vendored supabase-js library. The anon key below is public by design;
   every table is protected by row-level security in the database. */
(function () {
  var URL_ = "https://rpumhsyepuieqdgbppmh.supabase.co";
  var ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJwdW1oc3llcHVpZXFkZ2JwcG1oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTIyNjYxNzUsImV4cCI6MjEwNzg0MjE3NX0.eF8X0s_5BAmXol7BTkYTrKh0hSFkoTA5VnYptkCaRW4";
  var COUNTRIES = ["Afghanistan","Albania","Algeria","Andorra","Angola","Argentina","Armenia","Australia","Austria","Azerbaijan","Bahamas","Bahrain","Bangladesh","Barbados","Belarus","Belgium","Belize","Benin","Bhutan","Bolivia","Bosnia and Herzegovina","Botswana","Brazil","Brunei","Bulgaria","Burkina Faso","Burundi","Cambodia","Cameroon","Canada","Cape Verde","Chad","Chile","China","Colombia","Congo","Costa Rica","Croatia","Cuba","Cyprus","Czechia","Denmark","Dominican Republic","Ecuador","Egypt","El Salvador","Estonia","Ethiopia","Fiji","Finland","France","Gabon","Georgia","Germany","Ghana","Greece","Guatemala","Guyana","Haiti","Honduras","Hong Kong","Hungary","Iceland","India","Indonesia","Iran","Iraq","Ireland","Israel","Italy","Ivory Coast","Jamaica","Japan","Jordan","Kazakhstan","Kenya","Kuwait","Kyrgyzstan","Laos","Latvia","Lebanon","Libya","Lithuania","Luxembourg","Macao","Madagascar","Malawi","Malaysia","Maldives","Mali","Malta","Mauritius","Mexico","Moldova","Monaco","Mongolia","Montenegro","Morocco","Mozambique","Myanmar","Namibia","Nepal","Netherlands","New Zealand","Nicaragua","Niger","Nigeria","North Macedonia","Norway","Oman","Pakistan","Palestine","Panama","Papua New Guinea","Paraguay","Peru","Philippines","Poland","Portugal","Qatar","Romania","Russia","Rwanda","Saudi Arabia","Senegal","Serbia","Singapore","Slovakia","Slovenia","Somalia","South Africa","South Korea","Spain","Sri Lanka","Sudan","Sweden","Switzerland","Syria","Taiwan","Tajikistan","Tanzania","Thailand","Trinidad and Tobago","Tunisia","Turkey","Turkmenistan","Uganda","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay","Uzbekistan","Venezuela","Vietnam","Yemen","Zambia","Zimbabwe","Other"];
  var STATES = ["Andaman and Nicobar Islands","Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chandigarh","Chhattisgarh","Dadra and Nagar Haveli and Daman and Diu","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Ladakh","Lakshadweep","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Puducherry","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal"];

  var sb = null;
  function client() {
    if (!sb) sb = window.supabase.createClient(URL_, ANON, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
    return sb;
  }
  function $(id) { return document.getElementById(id); }
  var HI = document.documentElement.lang === "hi", P = HI ? "/hi" : "";
  var D = {
    "Select your country": "अपना देश चुनें", "Select your state": "अपना राज्य चुनें", "Please wait…": "कृपया प्रतीक्षा करें…",
    "Create my free account": "मेरा मुफ़्त खाता बनाएँ", "Log in": "लॉग इन करें",
    "Please enter your full name. It appears on your certificate.": "कृपया अपना पूरा नाम लिखें। यही आपके सर्टिफ़िकेट पर दिखेगा।",
    "Your password needs at least 8 characters.": "पासवर्ड में कम से कम 8 अक्षर होने चाहिए।",
    "Please select your country.": "कृपया अपना देश चुनें।", "Please select your state.": "कृपया अपना राज्य चुनें।",
    "Please accept the Privacy Policy and Terms to continue.": "आगे बढ़ने के लिए कृपया प्राइवेसी पॉलिसी और शर्तें स्वीकार करें।",
    "An account with this email already exists. Please log in instead.": "इस ईमेल से खाता पहले से है। कृपया लॉग इन करें।",
    "Email confirmed. You can log in now.": "ईमेल की पुष्टि हो गई। अब आप लॉग इन कर सकते हैं।",
    "That email and password do not match. Check them, or use “Forgot password”.": "ईमेल और पासवर्ड मेल नहीं खाते। जाँचें, या “पासवर्ड भूल गए?” चुनें।",
    "Please confirm your email first. We sent you a link when you signed up.": "पहले अपने ईमेल की पुष्टि करें। साइन अप करते समय हमने लिंक भेजा था।",
    "Too many attempts. Please wait a few minutes and try again.": "बहुत ज़्यादा प्रयास हुए। कुछ मिनट बाद फिर कोशिश करें।",
    "Please choose a stronger password (at least 8 characters).": "कृपया मज़बूत पासवर्ड चुनें (कम से कम 8 अक्षर)।",
    "Something went wrong. Please try again.": "कुछ गड़बड़ हो गई। कृपया फिर कोशिश करें।",
    "Type your email above first, then press “Forgot password”.": "पहले ऊपर अपना ईमेल लिखें, फिर “पासवर्ड भूल गए?” दबाएँ।",
    "Sending…": "भेज रहे हैं…",
    "That password is too common or has appeared in a data breach. Please choose a different one: a long phrase, or a mix of words, numbers and symbols that is unique to you.": "यह पासवर्ड बहुत आम है या डेटा लीक में आ चुका है। कृपया कोई और चुनें: लंबा वाक्य, या शब्द, अंक और चिह्नों का आपका अपना मिश्रण।",
    "That link has expired or was already used. Type your email above and press “Forgot password?” to get a new one.": "वह लिंक खत्म हो चुका है या पहले इस्तेमाल हो चुका है। ऊपर ईमेल लिखें और नया लिंक पाने के लिए “पासवर्ड भूल गए?” दबाएँ।",
    "Password updated. Taking you to your account…": "पासवर्ड बदल गया। आपके खाते पर ले जा रहे हैं…",
    "This page is for Academy administrators only.": "यह पेज केवल Academy एडमिन के लिए है।"
  };
  function t(s) { return HI && D[s] ? D[s] : s; }
  function tAlmost(email) { return HI ? "लगभग हो गया। हमने " + email + " पर पुष्टि का लिंक भेजा है। उसे खोलकर खाता चालू करें, फिर लॉग इन करें। न दिखे तो स्पैम फ़ोल्डर देखें।" : "Almost done. We sent a confirmation link to " + email + ". Open it to activate your account, then log in. Check your spam folder if you do not see it."; }
  function tReset(email) { return HI ? "अगर " + email + " से खाता है, तो हमने पासवर्ड रीसेट का लिंक भेजा है। इनबॉक्स और स्पैम देखें; लिंक एक बार ही चलता है।" : "If an account exists for " + email + ", we sent a password reset link to that address. Check your inbox and spam folder. The link works once, so open it in this same browser."; }
  function msg(kind, text) {
    var el = $("ac-msg"); if (!el) return;
    el.className = "ac-msg " + kind; el.textContent = t(text); el.hidden = !text;
  }
  function busy(btn, on, label) { btn.disabled = on; if (label) btn.textContent = on ? t("Please wait…") : t(label); }
  function opts(sel, list, ph) {
    sel.innerHTML = '<option value="">' + t(ph) + "</option>" + list.map(function (x) { return '<option value="' + x + '">' + x + "</option>"; }).join("");
  }
  function nextUrl() {
    var n = new URLSearchParams(location.search).get("next");
    return n && /^\/academy\//.test(n) ? n : "/academy/account";
  }
  function friendly(err) {
    var m = (err && err.message) || "Something went wrong. Please try again.";
    if (/invalid login/i.test(m)) return t("That email and password do not match. Check them, or use “Forgot password”.");
    if (/email not confirmed/i.test(m)) return t("Please confirm your email first. We sent you a link when you signed up.");
    if (/rate limit|too many/i.test(m)) return t("Too many attempts. Please wait a few minutes and try again.");
    if (/(easy to guess|known|leaked|pwned|breach|weak)/i.test(m) && /password/i.test(m)) return t("That password is too common or has appeared in a data breach. Please choose a different one: a long phrase, or a mix of words, numbers and symbols that is unique to you.");
    if (/password/i.test(m) && /(short|least)/i.test(m)) return t("Please choose a stronger password (at least 8 characters).");
    return t(m);
  }

  /* ---------- sign up ---------- */
  function signup() {
    var f = $("ac-signup"); if (!f) return;
    opts($("country"), COUNTRIES, "Select your country");
    opts($("state"), STATES, "Select your state");
    $("country").addEventListener("change", function () { $("state-row").hidden = this.value !== "India"; $("state").required = this.value === "India"; });
    f.addEventListener("submit", function (e) {
      e.preventDefault(); msg("", "");
      var b = f.querySelector("button[type=submit]");
      var name = $("name").value.trim(), email = $("email").value.trim(), pw = $("password").value, country = $("country").value, state = country === "India" ? $("state").value : "";
      if (name.length < 2) return msg("err", "Please enter your full name. It appears on your certificate.");
      if (pw.length < 8) return msg("err", "Your password needs at least 8 characters.");
      if (!country) return msg("err", "Please select your country.");
      if (country === "India" && !state) return msg("err", "Please select your state.");
      if (!$("terms").checked) return msg("err", "Please accept the Privacy Policy and Terms to continue.");
      busy(b, true, "Create my free account");
      client().auth.signUp({
        email: email, password: pw,
        options: {
          emailRedirectTo: location.origin + P + "/academy/login/?confirmed=1",
          data: { full_name: name, country: country, state: state, terms_accepted_at: new Date().toISOString() }
        }
      }).then(function (r) {
        busy(b, false, "Create my free account");
        if (r.error) return msg("err", friendly(r.error));
        if (r.data && r.data.session) { location.href = nextUrl(); return; }
        if (r.data && r.data.user && r.data.user.identities && r.data.user.identities.length === 0) {
          return msg("err", "An account with this email already exists. Please log in instead.");
        }
        f.hidden = true;
        msg("ok", tAlmost(email));
      }).catch(function (e2) { busy(b, false, "Create my free account"); msg("err", friendly(e2)); });
    });
  }

  /* ---------- log in / reset ---------- */
  function login() {
    var f = $("ac-login"); if (!f) return;
    var q = new URLSearchParams(location.search);
    if (q.get("confirmed")) msg("ok", "Email confirmed. You can log in now.");
    client().auth.onAuthStateChange(function (ev) {
      if (ev === "PASSWORD_RECOVERY") { f.hidden = true; $("ac-forgot-box").hidden = true; $("ac-reset").hidden = false; msg("", ""); }
    });
    function showReset() { f.hidden = true; $("ac-forgot-box").hidden = true; $("ac-reset").hidden = false; msg("", ""); }
    if (/error_code=|error=access_denied/.test(location.hash)) msg("err", "That link has expired or was already used. Type your email above and press “Forgot password?” to get a new one.");
    client().auth.getSession().then(function (r) {
      var has = r.data && r.data.session;
      if (has && q.get("reset")) { showReset(); return; }
      if (has) location.href = nextUrl();
    });
    f.addEventListener("submit", function (e) {
      e.preventDefault(); msg("", "");
      var b = f.querySelector("button[type=submit]");
      busy(b, true, "Log in");
      client().auth.signInWithPassword({ email: $("email").value.trim(), password: $("password").value }).then(function (r) {
        busy(b, false, "Log in");
        if (r.error) return msg("err", friendly(r.error));
        location.href = nextUrl();
      }).catch(function (e2) { busy(b, false, "Log in"); msg("err", friendly(e2)); });
    });
    $("ac-forgot").addEventListener("click", function (e) {
      e.preventDefault();
      var email = $("email").value.trim();
      if (!email) return msg("err", "Type your email above first, then press “Forgot password”.");
      msg("ok", "Sending…");
      client().auth.resetPasswordForEmail(email, { redirectTo: location.origin + P + "/academy/login/?reset=1" }).then(function (r) {
        if (r.error) return msg("err", friendly(r.error));
        msg("ok", tReset(email));
      }).catch(function (e2) { msg("err", friendly(e2)); });
    });
    var rf = $("ac-reset");
    if (rf) rf.addEventListener("submit", function (e) {
      e.preventDefault();
      var pw = $("newpw").value;
      if (pw.length < 8) return msg("err", "Your password needs at least 8 characters.");
      client().auth.updateUser({ password: pw }).then(function (r) {
        if (r.error) return msg("err", friendly(r.error));
        msg("ok", "Password updated. Taking you to your account…");
        setTimeout(function () { location.href = "/academy/account"; }, 1200);
      });
    });
  }

  /* ---------- admin ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function card(n, label) { return '<div class="ac-card"><div class="ac-n">' + esc(n) + '</div><div class="ac-l">' + esc(label) + "</div></div>"; }
  function admin() {
    var root = $("ac-admin"); if (!root) return;
    var c = client();
    c.auth.getSession().then(function (r) {
      if (!r.data || !r.data.session) { location.href = "/academy/login/?next=/academy/admin/"; return; }
      c.rpc("is_admin").then(function (a) {
        if (a.error || a.data !== true) { root.innerHTML = '<p class="ac-msg err">This page is for Academy administrators only.</p>'; return; }
        var tabs = document.getElementById("ac-tabs");
        if (tabs) {
          tabs.hidden = false;
          var dash = root, art = document.getElementById("ac-articles"), loaded = false;
          tabs.querySelectorAll("button").forEach(function (b) { b.onclick = function () {
            var isA = b.dataset.t === "articles"; dash.hidden = isA; art.hidden = !isA;
            tabs.querySelectorAll("button").forEach(function (x) { x.classList.toggle("on", x === b); });
            if (isA && !loaded) { loaded = true; var m = document.createElement("script"); m.src = "/assets/marked-12.0.2.min.js"; document.head.appendChild(m); var a = document.createElement("script"); a.src = "/assets/academy-admin-articles.js"; a.onload = function () { window.acArticles(c); }; document.head.appendChild(a); }
          }; });
        }
        c.rpc("admin_stats").then(function (s) {
          if (s.error) { root.innerHTML = '<p class="ac-msg err">Could not load the numbers: ' + esc(s.error.message) + "</p>"; return; }
          var d = s.data, h = '<div class="ac-cards">' +
            card(d.learners, "Registered learners") + card(d.learners_7d, "New in last 7 days") +
            card(d.in_progress, "Learners with lessons in progress") + card(d.lessons_completed, "Lessons completed") +
            card(d.courses_completed, "Courses completed") + card(d.certificates, "Certificates issued") + "</div>";
          h += "<h2>Learners by country</h2>";
          h += d.by_country && d.by_country.length ? '<table class="ac-table"><thead><tr><th>Country</th><th>Learners</th></tr></thead><tbody>' + d.by_country.map(function (x) { return "<tr><td>" + esc(x.country) + "</td><td>" + esc(x.n) + "</td></tr>"; }).join("") + "</tbody></table>" : "<p>No learners yet.</p>";
          h += "<h2>Latest sign-ups</h2>";
          h += d.recent && d.recent.length ? '<table class="ac-table"><thead><tr><th>Name</th><th>Email</th><th>Country</th><th>State</th><th>Joined</th></tr></thead><tbody>' + d.recent.map(function (x) { return "<tr><td>" + esc(x.name) + "</td><td>" + esc(x.email) + "</td><td>" + esc(x.country) + "</td><td>" + esc(x.state) + "</td><td>" + esc(String(x.created_at || "").slice(0, 10)) + "</td></tr>"; }).join("") + "</tbody></table>" : "<p>No sign-ups yet.</p>";
          root.innerHTML = h;
        });
      });
    });
  }

  function start() { signup(); login(); admin(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
