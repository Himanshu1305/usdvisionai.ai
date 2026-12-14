/* Admin > Articles: draft, review, publish. Runs only after is_admin() passed. */
(function () {
  function $(i) { return document.getElementById(i); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function slugify(t) { return t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 100); }
  function words(t) { var m = (t || "").replace(/[#*_>`\[\]\(\)-]/g, " ").match(/\S+/g); return m ? m.length : 0; }
  var sb, cur = null;
  function analyse(a) {
    var w = words(a.body_md), heads = (a.body_md.match(/^##\s+/gm) || []).length, src = /^##\s+sources/im.test(a.body_md);
    var out = [], bad = [];
    out.push(w + " words, about " + Math.max(1, Math.round(w / 220)) + " min read, " + heads + " section headings");
    if (w < 300) bad.push("Under 300 words.");
    if (!src) bad.push('No "Sources" section (## Sources).');
    if (!/^[a-z0-9-]{3,100}$/.test(a.slug)) bad.push("Slug must be 3-100 lowercase letters, digits or hyphens.");
    if (!a.title) bad.push("Title is empty.");
    if (!a.excerpt) bad.push("Add a short summary.");
    var mt = (a.meta_title || a.title || "").length, md = (a.meta_description || a.excerpt || "").length;
    if (mt > 60) out.push("Meta title is " + mt + " characters (aim for 60 or fewer).");
    if (md > 160) out.push("Meta description is " + md + " characters (aim for 160 or fewer).");
    return { info: out, blockers: bad };
  }
  function linkedin(a) {
    var url = "https://usdvisionai.com/insights/" + a.slug + "/";
    return (a.title + "\n\n" + (a.excerpt || "") + "\n\nRead the full article with sources: " + url + "\n\n#AI #ArtificialIntelligence #AIAdoption").trim();
  }
  function list() {
    var box = $("ac-articles");
    box.innerHTML = "<p>Loading…</p>";
    sb.from("articles").select("id,slug,title,status,updated_at,published_at,body_md").order("updated_at", { ascending: false }).then(function (r) {
      if (r.error) { box.innerHTML = '<p class="ac-msg err">' + esc(r.error.message) + "</p>"; return; }
      var rows = r.data || [], pub = rows.filter(function (x) { return x.status === "published"; }).length;
      var h = '<p><strong>' + rows.length + "</strong> articles · <strong>" + pub + "</strong> published · <strong>" + (rows.length - pub) + '</strong> drafts &nbsp; <button class="ac-btn" id="art-new">New article</button></p>';
      h += rows.length ? '<table class="ac-table"><thead><tr><th>Title</th><th>Status</th><th>Words</th><th>Updated</th><th></th></tr></thead><tbody>' + rows.map(function (x) {
        return "<tr><td>" + esc(x.title) + "</td><td>" + esc(x.status) + "</td><td>" + words(x.body_md) + "</td><td>" + esc(String(x.updated_at).slice(0, 10)) + '</td><td><button class="ac-btn" data-id="' + x.id + '">Open</button></td></tr>';
      }).join("") + "</tbody></table>" : "<p>No articles yet.</p>";
      box.innerHTML = h;
      $("art-new").onclick = function () { edit({ title: "", slug: "", excerpt: "", category: "AI", tags: [], body_md: "", meta_title: "", meta_description: "", status: "draft" }); };
      box.querySelectorAll("button[data-id]").forEach(function (b) { b.onclick = function () { sb.from("articles").select("*").eq("id", b.dataset.id).single().then(function (x) { if (x.data) edit(x.data); }); }; });
    });
  }
  function edit(a) {
    cur = a; var box = $("ac-articles");
    function f(id, label, v, tag) { return '<label>' + label + (tag === "ta" ? '<textarea id="' + id + '" rows="' + (id === "f_body" ? 22 : 3) + '">' + esc(v) + "</textarea>" : '<input id="' + id + '" value="' + esc(v) + '">') + "</label>"; }
    box.innerHTML = '<p><button class="ac-btn" id="art-back">← All articles</button> <strong>' + (a.id ? esc(a.status) : "new draft") + "</strong></p>" +
      f("f_title", "Title", a.title) + f("f_slug", "Slug (web address)", a.slug) + f("f_excerpt", "Short summary", a.excerpt, "ta") + f("f_cat", "Category", a.category) + f("f_tags", "Tags (comma separated)", (a.tags || []).join(", ")) +
      f("f_mt", "Meta title (60 max)", a.meta_title || "") + f("f_md", "Meta description (160 max)", a.meta_description || "", "ta") + f("f_body", "Article body (Markdown; end with ## Sources)", a.body_md, "ta") +
      '<div id="art-an" class="ac-msg"></div><p><button class="ac-btn" id="art-save">Save draft</button> <button class="ac-btn" id="art-prev">Preview</button> ' +
      '<button class="ac-btn" id="art-pub">' + (a.status === "published" ? "Update published" : "Publish") + "</button> " + (a.status === "published" ? '<button class="ac-btn" id="art-unpub">Unpublish</button> <a href="/insights/' + esc(a.slug) + '/" target="_blank">View live</a> ' : "") + (a.id ? '<button class="ac-btn" id="art-del">Delete</button>' : "") + '</p><div id="art-msg"></div><div id="art-pv"></div><div id="art-li"></div>';
    $("art-back").onclick = list;
    ["f_title", "f_slug", "f_excerpt", "f_cat", "f_tags", "f_mt", "f_md", "f_body"].forEach(function (i) { $(i).oninput = refresh; });
    $("f_title").addEventListener("input", function () { if (!a.id && !a.slug_touched) { $("f_slug").value = slugify($("f_title").value); refresh(); } });
    $("f_slug").addEventListener("input", function () { a.slug_touched = true; });
    $("art-save").onclick = function () { save(null); };
    $("art-pub").onclick = function () { var r = collect(), an = analyse(r); if (an.blockers.length) { say("err", "Cannot publish: " + an.blockers.join(" ")); return; } save("published"); };
    if ($("art-unpub")) $("art-unpub").onclick = function () { save("draft"); };
    if ($("art-del")) $("art-del").onclick = function () { if (confirm("Delete this article permanently?")) sb.from("articles").delete().eq("id", a.id).then(function () { list(); }); };
    $("art-prev").onclick = function () { var r = collect(); $("art-pv").innerHTML = '<hr><h2>' + esc(r.title) + "</h2>" + (window.marked ? window.marked.parse(r.body_md) : "<pre>" + esc(r.body_md) + "</pre>"); };
    refresh();
  }
  function say(k, t) { $("art-msg").innerHTML = '<p class="ac-msg ' + k + '">' + esc(t) + "</p>"; }
  function collect() {
    return { title: $("f_title").value.trim(), slug: $("f_slug").value.trim(), excerpt: $("f_excerpt").value.trim(), category: $("f_cat").value.trim() || "AI",
      tags: $("f_tags").value.split(",").map(function (t) { return t.trim(); }).filter(Boolean), meta_title: $("f_mt").value.trim() || null, meta_description: $("f_md").value.trim() || null, body_md: $("f_body").value };
  }
  function refresh() { var r = collect(), an = analyse(r); $("art-an").innerHTML = an.info.map(esc).join("<br>") + (an.blockers.length ? '<br><strong>Before publishing:</strong> ' + an.blockers.map(esc).join(" ") : "<br>Ready to publish."); $("art-li").innerHTML = r.slug ? "<h3>LinkedIn post text (company page)</h3><textarea rows=7 readonly>" + esc(linkedin(r)) + "</textarea>" : ""; }
  function save(status) {
    var r = collect(); if (status) r.status = status; else r.status = cur.status || "draft";
    var q = cur.id ? sb.from("articles").update(r).eq("id", cur.id).select().single() : sb.from("articles").insert(r).select().single();
    q.then(function (x) { if (x.error) { say("err", x.error.message); return; } cur = x.data; edit(cur); say("ok", status === "published" ? "Published." : status === "draft" && x.data.status === "draft" ? "Saved as draft." : "Saved."); });
  }
  window.acArticles = function (client) { sb = client; list(); };
})();
