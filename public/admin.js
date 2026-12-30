/* لوحة المديرة: لصاحبة الموقع وحدها بحساب Firebase Auth موثق، وحماية البيانات في firestore.rules */
(function () {
  "use strict";
  var UI = window.AZ_UI;
  var t = UI.t, S = UI.S, FB = UI.fb, esc = UI.esc, toast = UI.toast;
  var AZ = window.AZ || {};
  var adm = { tab: "post", authed: false, msg: "" };
  var root = function () { return document.getElementById("admin-body"); };

  function open() {
    document.getElementById("modal-admin").hidden = false;
    render();
  }
  function msgBox(text, bad) { return '<p class="msg' + (bad ? " msg-bad" : "") + '">' + esc(text) + "</p>"; }

  function render() {
    if (!FB.isReady()) { root().innerHTML = msgBox(t("adm_nocfg")) + help(); return; }
    if (!adm.authed || !FB.token) { root().innerHTML = login() + help(); return; }
    var tabs = [
      ["post", "adm_tab_post"], ["course", "adm_tab_course"], ["comments", "adm_tab_comments"],
      ["reports", "adm_tab_reports"], ["revenue", "adm_tab_revenue"], ["visits", "adm_tab_visits"], ["archive", "adm_tab_archive"]
    ];
    root().innerHTML = '<p class="hint">' + esc(t("adm_note")) + ' · <span lang="en" dir="ltr">' + esc(FB.email || "") + '</span> ' +
      '<button type="button" class="link-btn" id="adm-logout">' + esc(t("adm_logout")) + "</button></p>" +
      '<div class="adm-tabs">' + tabs.map(function (x) {
        return '<button type="button" class="chip' + (adm.tab === x[0] ? " is-on" : "") + '" data-admtab="' + x[0] + '">' + esc(t(x[1])) + "</button>";
      }).join("") + '</div><div id="adm-pane"></div>';
    pane();
  }
  function login() {
    return '<p class="hint">' + esc(t("adm_note")) + "</p>" +
      '<label for="adm-email">' + esc(t("adm_email")) + '</label><input id="adm-email" type="email" dir="ltr" autocomplete="username">' +
      '<label for="adm-pass">' + esc(t("adm_pass")) + '</label><input id="adm-pass" type="password" dir="ltr" autocomplete="current-password">' +
      '<button type="button" class="btn btn-gold" id="adm-login">' + esc(t("adm_login")) + "</button>" +
      (adm.msg ? msgBox(adm.msg, true) : "");
  }
  function help() {
    return '<div class="bg-group"><h3>تشغيل Firebase خطوة بخطوة</h3><ol class="hint" style="padding-inline-start:18px;margin:0">' +
      "<li>أنشئ مشروع Firebase مجاني، وفعل <b>Authentication → Email/Password</b> وأنشئ حساب صاحبة الموقع.</li>" +
      "<li>أنشئ قاعدة <b>Firestore</b> وانشر القواعد من الملف <code>firestore.rules</code> الموجود في المستودع.</li>" +
      "<li>من إعدادات المشروع انسخ قيم الويب إلى <code>public/config.js</code> بدل «ضع الكود هنا».</li>" +
      "<li>من Firestore أضف الوثيقة <code>admins/UID</code> بحيث UID هو رمز حساب صاحبة الموقع (يوضع فيه حقل <code>email</code>).</li>" +
      "<li>لا تضع أي مفتاح سري في الكود؛ قواعد Firestore هي الحماية الحقيقية.</li></ol></div>";
  }

  /* ================= الصفحات ================= */
  function pane() {
    var p = document.getElementById("adm-pane");
    if (!p) return;
    p.innerHTML = "";
    if (adm.tab === "post") panePost(p);
    else if (adm.tab === "course") paneCourse(p);
    else if (adm.tab === "comments") paneComments(p);
    else if (adm.tab === "reports") paneReports(p);
    else if (adm.tab === "revenue") paneRevenue(p);
    else if (adm.tab === "visits") paneVisits(p);
    else if (adm.tab === "archive") paneArchive(p);
  }
  function catSelect(id) {
    return '<select id="' + id + '">' + (AZ.CATS || []).map(function (c) {
      return '<option value="' + esc(c.id) + '">' + esc(UI.catName(c.id)) + "</option>";
    }).join("") + "</select>";
  }
  function panePost(p) {
    p.innerHTML =
      '<label for="ap-title">' + esc(t("adm_p_title")) + '</label><input id="ap-title" type="text" maxlength="200">' +
      '<label for="ap-cat">' + esc(t("adm_p_cat")) + "</label>" + catSelect("ap-cat") +
      '<label for="ap-body">' + esc(t("adm_p_body")) + '</label><textarea id="ap-body" maxlength="4000"></textarea>' +
      '<label for="ap-img">' + esc(t("adm_p_img")) + '</label><input id="ap-img" type="url" dir="ltr" placeholder="https://…">' +
      '<label for="ap-vid">' + esc(t("adm_p_vid")) + '</label><input id="ap-vid" type="url" dir="ltr" placeholder="https://…">' +
      '<label for="ap-url">' + esc(t("adm_p_url")) + '</label><input id="ap-url" type="url" dir="ltr" placeholder="https://…">' +
      '<button type="button" class="btn btn-gold" id="ap-send">' + esc(t("adm_p_send")) + "</button>";
    document.getElementById("ap-send").addEventListener("click", function () {
      var body = document.getElementById("ap-body").value.trim();
      if (!body) { toast(t("adm_need_post")); return; }
      var data = {
        cat: document.getElementById("ap-cat").value,
        title: document.getElementById("ap-title").value.trim().slice(0, 200),
        body: body, ts: Date.now(), status: "published", kind: "text",
        imageUrl: document.getElementById("ap-img").value.trim(),
        videoUrl: document.getElementById("ap-vid").value.trim(),
        url: document.getElementById("ap-url").value.trim()
      };
      document.getElementById("ap-send").disabled = true;
      FB.add("posts", data, null, true).then(function () {
        toast(t("publish_ok"));
        UI.refresh();
      }).catch(function (e) { msgBox(e.message, true); }).then(function () {
        var b = document.getElementById("ap-send"); if (b) b.disabled = false;
      });
    });
  }
  function paneCourse(p) {
    p.innerHTML =
      '<label for="ac-title">' + esc(t("adm_c_title")) + '</label><input id="ac-title" type="text" maxlength="200">' +
      '<label for="ac-desc">' + esc(t("adm_c_desc")) + '</label><textarea id="ac-desc" maxlength="1000"></textarea>' +
      '<label for="ac-lessons">' + esc(t("adm_c_lessons")) + '</label><input id="ac-lessons" type="number" min="1" max="200" value="5">' +
      '<label for="ac-link">' + esc(t("adm_c_link")) + '</label><input id="ac-link" type="url" dir="ltr">' +
      '<label for="ac-price">' + esc(t("crs_price")) + '</label><input id="ac-price" type="text" maxlength="80">' +
      '<label for="ac-terms">' + esc(t("crs_terms")) + '</label><input id="ac-terms" type="text" maxlength="300">' +
      '<label for="ac-course-cat">' + esc(t("adm_p_cat")) + "</label>" + catSelect("ac-course-cat") +
      '<button type="button" class="btn btn-gold" id="ac-add">' + esc(t("adm_c_add")) + "</button>";
    document.getElementById("ac-add").addEventListener("click", function () {
      var title = document.getElementById("ac-title").value.trim();
      if (!title) return;
      FB.add("courses", {
        title: title,
        desc: document.getElementById("ac-desc").value.trim(),
        lessons: Number(document.getElementById("ac-lessons").value) || 0,
        link: document.getElementById("ac-link").value.trim(),
        price: document.getElementById("ac-price").value.trim(),
        terms: document.getElementById("ac-terms").value.trim(),
        cat: document.getElementById("ac-course-cat").value,
        status: "published", ts: Date.now()
      }, null, true).then(function () {
        toast(t("publish_ok"));
        UI.refresh();
      }).catch(function (e) { toast(e.message); });
    });
  }
  function table(head, rows) {
    if (!rows.length) return '<p class="empty">' + esc(t("adm_empty")) + "</p>";
    return '<table class="adm-table"><thead><tr>' + head.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") +
      "</tr></thead><tbody>" + rows.join("") + "</tbody></table>";
  }
  function paneComments(p) {
    p.innerHTML = '<p class="hint">' + esc(t("comment_moderated")) + "</p>" + '<p class="empty">…</p>';
    Promise.all([
      FB.query("comments", "status", "pending", true),
      FB.query("comments", "status", "approved", true)
    ]).then(function (parts) {
      var rows = parts[0].concat(parts[1]);
      rows.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
      p.innerHTML = table(["", t("adm_p_body"), "post", "date"], rows.map(function (c) {
        var isPending = c.status !== "approved";
        return '<tr data-cid="' + esc(c._id) + '"><td>' + (isPending
          ? '<button type="button" class="btn btn-gold" data-approve="' + esc(c._id) + '">' + esc(t("adm_approve")) + "</button>"
          : "<span>" + esc(t("adm_approved")) + "</span>") +
          '<br><button type="button" class="link-btn" data-delc="' + esc(c._id) + '">' + esc(t("adm_del")) + "</button>" +
          '<br><button type="button" class="link-btn" data-blockc="' + esc(c._id) + '" data-device="' + esc(c.device || "") + '">' + esc(t("adm_block")) + "</button></td>" +
          "<td>" + esc(c.text || "") + "</td><td>" + esc(c.postId || "") + "</td><td>" + esc(UI.fmtDate(c.ts || Date.now())) + "</td></tr>";
      }).join(""));
    }).catch(function (e) { p.innerHTML = msgBox(e.message, true); });
  }
  function paneReports(p) {
    p.innerHTML = '<p class="empty">…</p>';
    FB.list("reports", true).then(function (rows) {
      rows.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
      p.innerHTML = table(["post", t("adm_p_body"), "device", "date"], rows.map(function (r) {
        return '<tr data-rid="' + esc(r._id) + '"><td>' + esc(r.postId || "") +
          '<br><button type="button" class="link-btn" data-delr="' + esc(r._id) + '">' + esc(t("adm_del")) + "</button></td>" +
          "<td>" + esc(r.text || "") + "</td><td>" + esc(r.device || "") + "</td><td>" + esc(UI.fmtDate(r.ts || Date.now())) + "</td></tr>";
      }).join(""));
    }).catch(function (e) { p.innerHTML = msgBox(e.message, true); });
  }
  /* ================= الأرباح وسقف 500 درهم ================= */
  function revData() {
    var d = S.get("revenue", null) || { entries: [], rate: (AZ.LIMITS && AZ.LIMITS.defaultRate) || 10, rateDate: "", stopped: "" };
    d.entries = d.entries || [];
    return d;
  }
  function monthKey(ts) { var x = new Date(ts); return x.getFullYear() + "-" + (x.getMonth() + 1); }
  function paneRevenue(p) {
    var d = revData();
    var lim = AZ.LIMITS || { capMonth: 500, warn: 450 };
    var nowKey = monthKey(Date.now());
    var usd = 0;
    d.entries.forEach(function (e) { if (monthKey(e.ts) === nowKey) usd += Number(e.usd) || 0; });
    var rate = Number(d.rate) || lim.defaultRate || 10;
    var mad = usd * rate;
    var stopped = d.stopped === nowKey;
    var warn = mad >= (lim.warn || 450) && !stopped;
    if (mad >= (lim.capMonth || 500) && !stopped) { d.stopped = nowKey; S.set("revenue", d); stopped = true; }
    var months = {};
    d.entries.forEach(function (e) {
      var k = monthKey(e.ts);
      months[k] = months[k] || { usd: 0, rate: Number(e.rate) || rate };
      months[k].usd += Number(e.usd) || 0;
    });
    p.innerHTML =
      '<div class="adm-kpi"><div>' + esc(t("rev_month")) + " (" + esc(t("rev_usd")) + ")<b lang=\"en\" dir=\"ltr\">" + usd.toFixed(2) + "$</b></div>" +
      '<div>' + esc(t("rev_month")) + " (" + esc(t("rev_mad")) + ')<b>' + mad.toFixed(2) + " درهم</b></div>" +
      '<div>' + esc(t("rev_rate")) + '<b lang="en" dir="ltr">' + rate + "</b></div>" +
      '<div>' + esc(t("rev_cap")) + "<b>" + (lim.capMonth || 500) + " درهم</b></div></div>" +
      (stopped ? '<p class="adm-stop">' + esc(t("rev_stopped")) + "</p>" : "") +
      (warn ? '<p class="adm-warn">' + esc(t("rev_warn")) + "</p>" : "") +
      '<div class="adm-row"><select id="rev-net">' + (AZ.NETS || []).map(function (n) { return '<option value="' + esc(n.id) + '">' + esc(n.name) + "</option>"; }).join("") + "</select>" +
      '<input id="rev-usd" type="number" step="0.01" min="0" placeholder="' + esc(t("rev_amount")) + ' ($)">' +
      '<input id="rev-rate" type="number" step="0.01" min="1" value="' + rate + '" placeholder="' + esc(t("rev_rate")) + '">' +
      '<input id="rev-date" type="date" value="' + new Date().toISOString().slice(0, 10) + '"></div>' +
      '<div class="adm-row"><button type="button" class="btn btn-gold" id="rev-add">' + esc(t("rev_add")) + "</button>" +
      '<button type="button" class="btn" id="rev-toggle">' + esc(stopped ? t("rev_resume_btn") : t("rev_stop_btn")) + "</button>" +
      '<button type="button" class="btn" id="rev-export">' + esc(t("adm_export")) + "</button></div>" +
      '<p class="hint">' + esc(t("rev_note")) + "</p>" +
      "<h3>" + esc(t("rev_history")) + "</h3>" +
      table([t("rev_history"), t("rev_usd"), t("rev_mad")], Object.keys(months).sort().reverse().map(function (k) {
        return "<tr><td>" + esc(k) + '</td><td lang="en" dir="ltr">' + months[k].usd.toFixed(2) + "$</td><td>" + (months[k].usd * months[k].rate).toFixed(2) + " درهم</td></tr>";
      }));
    document.getElementById("rev-add").addEventListener("click", function () {
      var val = Number(document.getElementById("rev-usd").value);
      if (!(val > 0)) return;
      var dt = document.getElementById("rev-date").value;
      d.rate = Number(document.getElementById("rev-rate").value) || rate;
      d.entries.push({ ts: dt ? new Date(dt).getTime() : Date.now(), net: document.getElementById("rev-net").value, usd: val, rate: d.rate });
      S.set("revenue", d);
      UI.refresh();
      paneRevenue(p);
    });
    document.getElementById("rev-toggle").addEventListener("click", function () {
      var dd = revData();
      dd.stopped = dd.stopped === nowKey ? "" : nowKey;
      S.set("revenue", dd);
      UI.refresh();
      paneRevenue(p);
    });
    document.getElementById("rev-export").addEventListener("click", function () {
      var dd = revData();
      var csv = "date,net,usd,rate,mad\n" + dd.entries.map(function (e) {
        return [new Date(e.ts).toISOString().slice(0, 10), e.net, e.usd, e.rate, (e.usd * e.rate).toFixed(2)].join(",");
      }).join("\n");
      var blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "achikzineb-revenue.csv";
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    });
  }
  function paneVisits(p) {
    var v = S.get("visits", []).slice().reverse();
    p.innerHTML = '<p class="hint">' + esc(t("vis_note")) + "</p>" + table(["date", "n", "lang", "ref"], v.map(function (x) {
      return "<tr><td>" + esc(x.d) + "</td><td>" + esc(String(x.n || 1)) + "</td><td>" + esc(x.lang || "") + "</td><td>" + esc(x.ref || "") + "</td></tr>";
    }));
  }
  function paneArchive(p) {
    (function () {
      var posts = UI.state.dbPosts || [];
      var byCat = {};
      posts.forEach(function (x) { byCat[x.cat] = (byCat[x.cat] || 0) + 1; });
      var htmlOut = "<h3>منشورات Firebase</h3>" + table(["date", "cat", "title", ""], posts.map(function (x) {
        return "<tr><td>" + esc(UI.fmtDate(x.ts || Date.now())) + "</td><td>" + esc(UI.catName(x.cat || "")) + "</td><td>" +
          esc(x.title || String(x.body || "").slice(0, 40)) + '</td><td><button type="button" class="link-btn" data-delp="' + esc(x.id) + '">' + esc(t("adm_del")) + "</button></td></tr>";
      }).join(""));
      htmlOut += "<h3>العد حسب التصنيف</h3>" + table(["cat", "n"], Object.keys(byCat).map(function (k) {
        return "<tr><td>" + esc(UI.catName(k)) + "</td><td>" + byCat[k] + "</td></tr>";
      }));
      p.innerHTML = htmlOut;
    })();
  }

  /* ================= الأحداث ================= */
  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-admtab],[id=adm-login],[id=adm-logout],[data-approve],[data-delc],[data-blockc],[data-delr],[data-delp]") : null;
    if (!el) return;
    if (el.getAttribute("data-admtab")) { adm.tab = el.getAttribute("data-admtab"); render(); return; }
    if (el.id === "adm-login") {
      var em = document.getElementById("adm-email").value.trim();
      var pw = document.getElementById("adm-pass").value;
      adm.msg = "";
      FB.signIn(em, pw).then(function () {
        return FB.get("admins/" + FB.uid, true).then(function () {
          adm.authed = true; adm.msg = ""; render();
          UI.setOwner(true);
        }).catch(function () {
          FB.signOut(); adm.authed = false;
          adm.msg = "هذا الحساب ليس حساب المديرة. أضف الوثيقة admins/UID في Firestore.";
          render();
        });
      }).catch(function () { adm.msg = "بيانات الدخول غير صحيحة أو الحساب غير موجود."; render(); });
      return;
    }
    if (el.id === "adm-logout") { FB.signOut(); adm.authed = false; UI.setOwner(false); render(); return; }
    if (el.hasAttribute("data-approve")) {
      FB.patch("comments/" + el.getAttribute("data-approve"), { status: "approved" }, true).then(function () {
        UI.refresh(); pane();
      }).catch(function (x) { toast(x.message); });
      return;
    }
    if (el.hasAttribute("data-delc")) { FB.del("comments/" + el.getAttribute("data-delc"), true).then(function () { UI.refresh(); pane(); }).catch(function (x) { toast(x.message); }); return; }
    if (el.hasAttribute("data-blockc")) {
      var dev = el.getAttribute("data-device");
      if (!dev) return;
      FB.add("blocks", { device: dev, ts: Date.now() }, dev, true).then(function () { toast(t("adm_block")); }).catch(function (x) { toast(x.message); });
      FB.del("comments/" + el.getAttribute("data-delc"), true).catch(function () {});
      return;
    }
    if (el.hasAttribute("data-delr")) { FB.del("reports/" + el.getAttribute("data-delr"), true).then(function () { pane(); }).catch(function (x) { toast(x.message); }); return; }
    if (el.hasAttribute("data-delp")) {
      FB.del("posts/" + el.getAttribute("data-delp"), true).then(function () {
        UI.state.dbPosts = (UI.state.dbPosts || []).filter(function (x) { return x.id !== el.getAttribute("data-delp"); });
        UI.refresh(); pane();
      }).catch(function (x) { toast(x.message); });
      return;
    }
  });

  window.AZ_ADMIN = { open: open };
})();
