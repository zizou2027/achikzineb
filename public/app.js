/* عاشق زينب - النبيلة & البروفسورة: منطق الواجهة. بلا مكتبات خارجية. */
(function () {
  "use strict";
  var AZ = window.AZ || {};
  var I18N = window.AZ_I18N || {};
  var CFG = window.AZ_CONFIG || {};
  var html = document.documentElement;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var S = {
    get: function (k, d) {
      try { var v = localStorage.getItem("az:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; }
    },
    set: function (k, v) {
      try { localStorage.setItem("az:" + k, JSON.stringify(v)); return true; } catch (e) { return false; }
    }
  };

  var LOCALE = { ar: "ar-MA", fr: "fr-MA", en: "en-GB" };
  var LANGS = AZ.LANGS || [];
  function langObj(id) {
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].id === id) return LANGS[i];
    return null;
  }
  function localeFor() { return LOCALE[state.lang] || state.lang || "ar-MA"; }
  var state = {
    lang: S.get("lang", "ar"),
    theme: S.get("theme", "sultani"),
    bg: S.get("bg", "none"),
    consent: S.get("consent", null),
    view: "home",
    owner: false,
    arcCat: "all",
    arcQuery: "",
    myReacts: S.get("react", {}),
    shares: S.get("shares", {}),
    counts: {},
    pending: S.get("pending", {}),
    dbPosts: [],
    dbCourses: [],
    approved: [],
    pubImage: null,
    pubVideo: null,
    lastField: null,
    symGroup: "all",
    symQuery: "",
    symFavOnly: false
  };
  if (!langObj(state.lang)) state.lang = "ar";

  function deviceId() {
    var d = S.get("device", "");
    if (!d) { d = "d" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36); S.set("device", d); }
    return d;
  }

  function t(key) {
    var dict = I18N[state.lang] || I18N.ar || {};
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    return (I18N.ar && I18N.ar[key]) || key;
  }

  /* ================= الترجمة الآلية (لغات العالم) ================= */
  /* ar: عربية أصلية. fr/en: واجهة محلية + ترجمة آلية لما تبقى بالعربية. باقي اللغات: واجهة عربية ثم ترجمة آلية.
     الاسم الأصلي «عاشق زينب» و«Achik Zineb» محميان دائما. */
  var TR_SEP = "\n|||\n";
  var trCaches = {};
  var trTimer = 0, trRunning = false, trAgain = false, trPendingToast = false;
  function trActive() { return state.lang !== "ar"; }
  function trCache(lang) {
    if (!trCaches[lang]) trCaches[lang] = S.get("tr:" + lang, {}) || {};
    return trCaches[lang];
  }
  function trKeep(s) {
    return String(s).replace(/عاشق زينب/g, "AZKEEPNAME").replace(/Achik Zineb/g, "AZKEEPNAME2").replace(/travaux pratiques/gi, "AZKEEPLOGO");
  }
  function trRestore(s) {
    return String(s).replace(/AZKEEPNAME2/g, "Achik Zineb").replace(/AZKEEPNAME/g, "عاشق زينب").replace(/AZKEEPLOGO/gi, "travaux pratiques");
  }
  function trHasAr(s) { return /[\u0600-\u06FF]/.test(s); }
  function trSkip(el) {
    if (!el) return true;
    var tag = el.nodeName ? el.nodeName.toUpperCase() : "";
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "TEXTAREA" || tag === "SVG" || tag === "CODE" || tag === "PRE") return true;
    if (el.closest && el.closest("[data-notranslate],.notranslate,[data-sym],svg")) return true;
    return false;
  }
  function trSave(lang) {
    var c = trCache(lang), keys = Object.keys(c);
    if (keys.length > 1200) keys.slice(0, keys.length - 1200).forEach(function (k) { delete c[k]; });
    S.set("tr:" + lang, c);
  }
  function trFetchGoogle(keys, lang) {
    var q = keys.map(trKeep).join(TR_SEP);
    var url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=ar&tl=" + encodeURIComponent(lang) + "&dt=t&q=" + encodeURIComponent(q);
    return fetch(url).then(function (r) { if (!r.ok) throw new Error("TR_HTTP"); return r.json(); }).then(function (d) {
      var out = (d && d[0]) ? d[0].map(function (x) { return (x && x[0]) || ""; }).join("") : "";
      var parts = out.split(TR_SEP);
      if (parts.length !== keys.length) parts = out.split(/\s*\|\|\|\s*/);
      if (parts.length !== keys.length) throw new Error("TR_SPLIT");
      var res = {};
      keys.forEach(function (k, i) { res[k] = trRestore(parts[i]); });
      return res;
    });
  }
  function trFetchBatch(keys, lang) {
    return fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lang: lang, texts: keys.map(trKeep) })
    }).then(function (r) {
      if (!r.ok) throw new Error("TR_API");
      return r.json();
    }).then(function (d) {
      if (!d || !Array.isArray(d.texts) || d.texts.length !== keys.length) throw new Error("TR_API_BAD");
      var res = {};
      keys.forEach(function (k, i) { res[k] = trRestore(String(d.texts[i] || "")); });
      return res;
    }).catch(function () { return trFetchGoogle(keys, lang); });
  }
  function restoreTranslated(root) {
    var scope = root || document.body;
    if (!scope) return;
    var w = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, null, false), n;
    while ((n = w.nextNode())) {
      if (n._azLang && n._azOrig != null) { n.nodeValue = n._azOrig; n._azLang = ""; }
    }
    $$("[data-az-attrs]", scope).forEach(function (el) {
      var o = el._azAttrs;
      if (o) Object.keys(o).forEach(function (a) { el.setAttribute(a, o[a]); });
      el._azAttrs = null;
      el.removeAttribute("data-az-attrs");
    });
  }
  function translateDom(root) {
    if (!trActive()) return;
    if (trRunning) { trAgain = true; return; }
    var lang = state.lang, cache = trCache(lang), scope = root || document.body;
    if (!scope) return;
    var jobs = [], missing = {}, missingList = [];
    function addJob(kind, el, attr, src) {
      var m = String(src).match(/^(\s*)([\s\S]*?)(\s*)$/);
      if (!m || !m[2] || !trHasAr(m[2])) return;
      var key = m[2];
      var job = { kind: kind, el: el, attr: attr, lead: m[1], trail: m[3], key: key, orig: src };
      jobs.push(job);
      if (!Object.prototype.hasOwnProperty.call(cache, key) && !missing[key]) { missing[key] = 1; missingList.push(key); }
    }
    var w = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, null, false), n;
    while ((n = w.nextNode())) {
      if (!n.nodeValue || !trHasAr(n.nodeValue)) continue;
      if (n._azLang === lang) continue;
      if (trSkip(n.parentNode)) continue;
      addJob("text", n, null, n.nodeValue);
    }
    $$("[placeholder],[aria-label],[alt],[title]", scope).forEach(function (el) {
      if (trSkip(el)) return;
      ["placeholder", "aria-label", "alt", "title"].forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        var v = el.getAttribute(a);
        if (!v || !trHasAr(v)) return;
        if (el._azAttrs && el._azAttrs[a] && el._azLang === lang) return;
        addJob("attr", el, a, v);
      });
    });
    if (!jobs.length && !missingList.length) { if (trPendingToast) { trPendingToast = false; toast(t("lang_done")); } return; }
    function applyAll() {
      jobs.forEach(function (j) {
        var has = Object.prototype.hasOwnProperty.call(cache, j.key);
        var val = has ? cache[j.key] : j.key;
        if (j.kind === "text") {
          if (!j.el._azOrig) j.el._azOrig = j.orig;
          j.el.nodeValue = has ? (j.lead + val + j.trail) : j.orig;
          j.el._azLang = has ? lang : "";
        } else {
          if (!j.el._azAttrs) j.el._azAttrs = {};
          if (!Object.prototype.hasOwnProperty.call(j.el._azAttrs, j.attr)) j.el._azAttrs[j.attr] = j.orig;
          if (has) j.el.setAttribute(j.attr, val);
          j.el._azLang = has ? lang : "";
          j.el.setAttribute("data-az-attrs", "1");
        }
      });
      scheduleTranslate(30);
      if (trPendingToast) { trPendingToast = false; toast(t("lang_done")); }
    }
    if (!missingList.length) { applyAll(); return; }
    trRunning = true;
    var batches = [], cur = [], curLen = 0;
    missingList.forEach(function (k) {
      var add = k.length + TR_SEP.length;
      if (cur.length && curLen + add > 1200) { batches.push(cur); cur = []; curLen = 0; }
      cur.push(k); curLen += add;
    });
    if (cur.length) batches.push(cur);
    var chain = Promise.resolve(), failed = false;
    batches.forEach(function (batchKeys) {
      chain = chain.then(function () {
        if (failed) return null;
        return trFetchBatch(batchKeys, lang).then(function (res) {
          Object.keys(res).forEach(function (k) { cache[k] = res[k]; });
        }).catch(function () { failed = true; });
      });
    });
    chain.then(function () {
      trRunning = false;
      if (failed) {
        if (trPendingToast) { trPendingToast = false; toast(t("lang_fail")); }
      } else {
        trSave(lang);
        applyAll();
      }
      if (trAgain) { trAgain = false; scheduleTranslate(30); }
    });
  }
  function scheduleTranslate(delay) {
    if (!trActive()) return;
    clearTimeout(trTimer);
    trTimer = setTimeout(function () { translateDom(document.body); }, delay == null ? 40 : delay);
  }

  function toast(msg) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toast._tm);
    toast._tm = setTimeout(function () { el.hidden = true; }, 2800);
  }

  /* ================= Firebase REST: Auth + Firestore + Storage ================= */
  var FB = {
    cfg: CFG.firebase || {},
    token: null,
    refreshToken: null,
    tokenExp: 0,
    uid: null,
    email: null,
    real: function (v) { return typeof v === "string" && v.length > 0 && v.indexOf("ضع") === -1; },
    isReady: function () { return this.real(this.cfg.apiKey) && this.real(this.cfg.projectId); },
    hasStorage: function () { return this.isReady() && this.real(this.cfg.storageBucket); },
    origin: function (key, fallback) {
      return (this.cfg.endpoints && this.cfg.endpoints[key]) || fallback;
    },
    base: function () {
      return this.origin("firestore", "https://firestore.googleapis.com") + "/v1/projects/" +
        encodeURIComponent(this.cfg.projectId) + "/databases/(default)/documents";
    },
    storageBase: function () {
      return this.origin("storage", "https://firebasestorage.googleapis.com") + "/v0/b/" +
        encodeURIComponent(this.cfg.storageBucket) + "/o";
    },
    enc: function (v) {
      if (v === null || typeof v === "undefined") return { nullValue: null };
      if (typeof v === "string") return { stringValue: v };
      if (typeof v === "boolean") return { booleanValue: v };
      if (typeof v === "number") return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
      if (Array.isArray(v)) return { arrayValue: { values: v.map(FB.enc) } };
      return { nullValue: null };
    },
    dec: function (f) {
      if (!f) return null;
      if ("stringValue" in f) return f.stringValue;
      if ("integerValue" in f) return Number(f.integerValue);
      if ("doubleValue" in f) return Number(f.doubleValue);
      if ("booleanValue" in f) return f.booleanValue;
      if ("nullValue" in f) return null;
      if ("arrayValue" in f) return (f.arrayValue.values || []).map(FB.dec);
      if ("mapValue" in f) {
        var m = {}, mf = f.mapValue.fields || {};
        Object.keys(mf).forEach(function (k) { m[k] = FB.dec(mf[k]); });
        return m;
      }
      return null;
    },
    doc: function (d) {
      var id = d.name ? String(d.name).split("/").pop() : "";
      var out = { _id: id, id: id };
      var f = d.fields || {};
      Object.keys(f).forEach(function (k) { out[k] = FB.dec(f[k]); });
      return out;
    },
    parse: function (res) {
      return res.text().then(function (txt) {
        var data = null;
        if (txt) { try { data = JSON.parse(txt); } catch (e) { throw new Error("FB_BAD_JSON"); } }
        if (!res.ok || (data && data.error)) {
          var src = (data && data.error) || {};
          var err = new Error(src.message || ("HTTP " + res.status));
          err.status = res.status;
          err.code = src.status || "";
          throw err;
        }
        return data;
      });
    },
    tokenRefresh: function () {
      if (!this.refreshToken) return Promise.reject(new Error("AUTH_REQUIRED"));
      return fetch(this.origin("token", "https://securetoken.googleapis.com") + "/v1/token?key=" + encodeURIComponent(this.cfg.apiKey), {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(this.refreshToken)
      }).then(FB.parse).then(function (d) {
        FB.token = d.id_token;
        if (d.refresh_token) FB.refreshToken = d.refresh_token;
        FB.uid = d.user_id || FB.uid;
        FB.tokenExp = Date.now() + (Number(d.expires_in) || 3600) * 1000;
        return FB.token;
      });
    },
    ensureToken: function () {
      if (this.token && Date.now() < this.tokenExp - 30000) return Promise.resolve(this.token);
      if (this.refreshToken) return this.tokenRefresh();
      return Promise.reject(new Error("AUTH_REQUIRED"));
    },
    req: function (method, url, body, withAuth) {
      function run(tok) {
        var headers = {};
        if (body != null) headers["Content-Type"] = "application/json";
        if (tok) headers.Authorization = "Bearer " + tok;
        return fetch(url, { method: method, headers: headers, body: body != null ? JSON.stringify(body) : undefined });
      }
      function attempt(retried) {
        return (withAuth ? FB.ensureToken() : Promise.resolve(null)).then(run).then(function (r) {
          if (withAuth && r.status === 401 && !retried && FB.refreshToken) {
            return FB.tokenRefresh().then(function () { return attempt(true); });
          }
          return FB.parse(r);
        });
      }
      return attempt(false);
    },
    add: function (col, data, id, withAuth) {
      var fields = {};
      Object.keys(data).forEach(function (k) { fields[k] = FB.enc(data[k]); });
      var url = FB.base() + "/" + col + (id ? "?documentId=" + encodeURIComponent(id) : "");
      return this.req("POST", url, { fields: fields }, withAuth);
    },
    patch: function (path, data, withAuth) {
      var fields = {}, names = Object.keys(data);
      names.forEach(function (k) { fields[k] = FB.enc(data[k]); });
      var qs = names.map(function (k) { return "updateMask.fieldPaths=" + encodeURIComponent(k); }).join("&");
      return this.req("PATCH", FB.base() + "/" + path + (qs ? "?" + qs : ""), { fields: fields }, withAuth);
    },
    del: function (path, withAuth) { return this.req("DELETE", FB.base() + "/" + path, null, withAuth); },
    get: function (path, withAuth) { return this.req("GET", FB.base() + "/" + path, null, withAuth); },
    list: function (col, withAuth) {
      var all = [];
      function page(token) {
        var url = FB.base() + "/" + col + "?pageSize=200" + (token ? "&pageToken=" + encodeURIComponent(token) : "");
        return FB.req("GET", url, null, withAuth).then(function (d) {
          (d.documents || []).forEach(function (x) { all.push(FB.doc(x)); });
          if (d.nextPageToken) return page(d.nextPageToken);
          return all;
        });
      }
      return page("");
    },
    whereOf: function (filters) {
      var list = (filters || []).map(function (f) {
        return { fieldFilter: { field: { fieldPath: f.field }, op: "EQUAL", value: FB.enc(f.value) } };
      });
      if (!list.length) return null;
      if (list.length === 1) return list[0];
      return { compositeFilter: { op: "AND", filters: list } };
    },
    queryWhere: function (col, filters, withAuth) {
      var sq = { from: [{ collectionId: col }], limit: 300 };
      var w = FB.whereOf(filters);
      if (w) sq.where = w;
      return this.req("POST", FB.base() + ":runQuery", { structuredQuery: sq }, !!withAuth).then(function (rows) {
        return (rows || []).filter(function (r) { return r && r.document; }).map(function (r) { return FB.doc(r.document); });
      });
    },
    query: function (col, field, value, withAuth) {
      return this.queryWhere(col, [{ field: field, value: value }], withAuth);
    },
    countWhere: function (col, filters) {
      var sq = { from: [{ collectionId: col }] };
      var w = FB.whereOf(filters);
      if (w) sq.where = w;
      return this.req("POST", FB.base() + ":runAggregationQuery", {
        structuredAggregationQuery: { structuredQuery: sq, aggregations: [{ alias: "total", count: {} }] }
      }, false)
        .then(function (d) {
          var row = Array.isArray(d) ? (d.filter(function (x) { return x && x.result; })[0] || d[0]) : d;
          var ag = row && row.result && row.result.aggregateFields;
          if (!ag) return 0;
          var t = ag.total || ag.count || ag[Object.keys(ag)[0]];
          return Number((t && (t.integerValue || t.doubleValue)) || 0);
        });
    },
    count: function (col, field, value) { return this.countWhere(col, [{ field: field, value: value }]); },
    signIn: function (email, pass) {
      if (!this.isReady()) return Promise.reject(new Error("FB_NOT_CONFIGURED"));
      return fetch(this.origin("auth", "https://identitytoolkit.googleapis.com") + "/v1/accounts:signInWithPassword?key=" + encodeURIComponent(this.cfg.apiKey), {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, password: pass, returnSecureToken: true })
      }).then(FB.parse).then(function (d) {
        FB.token = d.idToken;
        FB.refreshToken = d.refreshToken;
        FB.uid = d.localId;
        FB.email = d.email;
        FB.tokenExp = Date.now() + (Number(d.expiresIn) || 3600) * 1000;
        return d;
      });
    },
    signOut: function () {
      this.token = null; this.refreshToken = null; this.tokenExp = 0; this.uid = null; this.email = null;
    },
    upload: function (file, folder) {
      if (!this.hasStorage()) return Promise.reject(new Error("STORAGE_NOT_CONFIGURED"));
      if (!file) return Promise.reject(new Error("NO_FILE"));
      if (file.size > 10 * 1024 * 1024) return Promise.reject(new Error("FILE_TOO_LARGE"));
      if (file.type && !/^(image|video)\//.test(file.type)) return Promise.reject(new Error("BAD_FILE_TYPE"));
      return this.ensureToken().then(function (tok) {
        var safe = String(file.name || "media").replace(/[^a-zA-Z0-9._-]/g, "_").slice(-80);
        var path = "site/" + (folder || "posts") + "/" + Date.now() + "-" + Math.random().toString(36).slice(2, 7) + "-" + safe;
        var url = FB.storageBase() + "?uploadType=media&name=" + encodeURIComponent(path);
        return fetch(url, {
          method: "POST",
          headers: { "Authorization": "Bearer " + tok, "Content-Type": file.type || "application/octet-stream" },
          body: file
        }).then(FB.parse).then(function (d) {
          var token = d && d.downloadTokens ? String(d.downloadTokens).split(",")[0] : "";
          if (!token) throw new Error("STORAGE_NO_TOKEN");
          return FB.storageBase() + "/" + encodeURIComponent(path) + "?alt=media&token=" + encodeURIComponent(token);
        });
      });
    }
  };

  /* طابور الإرسال دون إنترنت */
  function queued(op) {
    var q = S.get("queue", []);
    q.push(op);
    S.set("queue", q);
  }
  function flushQueue() {
    if (!FB.isReady() || !navigator.onLine) return Promise.resolve();
    var q = S.get("queue", []);
    if (!q.length) return Promise.resolve();
    S.set("queue", []);
    return q.reduce(function (chain, op) {
      return chain.then(function () {
        if (op.t === "add") return FB.add(op.col, op.data, op.id || null, false);
        return null;
      }).catch(function () { queued(op); });
    }, Promise.resolve()).then(function () {
      if (!S.get("queue", []).length) toast(t("synced"));
    });
  }
  /* إرسال قياسي: مرر إلى الطابور إذا كنا دون إنترنت أو Firebase غير مهيأ */
  function send(col, data, id) {
    if (!FB.isReady()) { return Promise.reject(new Error("nocfg")); }
    if (!navigator.onLine) { queued({ t: "add", col: col, data: data, id: id || null }); return Promise.resolve("queued"); }
    return FB.add(col, data, id || null, false);
  }

  /* ================= اللغة والسمة والخلفية ================= */
  function applyLang() {
    restoreTranslated();
    html.lang = state.lang;
    var lo = langObj(state.lang);
    html.dir = (lo && lo.dir) || (state.lang === "ar" ? "rtl" : "ltr");
    $$("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      var txt = t(k);
      if (k === "footer_rights") txt = txt.replace("{y}", String(new Date().getFullYear()));
      el.textContent = txt;
    });
    $$("[data-i18n-ph]").forEach(function (el) { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))); });
    $$("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    $$("[data-i18n-alt]").forEach(function (el) { el.setAttribute("alt", t(el.getAttribute("data-i18n-alt"))); });
    renderPortrait();
    renderHeroWoman();
    var sel = $("#pub-cat");
    if (sel) {
      var cur = sel.value;
      sel.innerHTML = (AZ.CATS || []).map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(catName(c.id)) + "</option>"; }).join("");
      if (cur) sel.value = cur;
    }
    renderNetBanners();
    renderFeed();
    renderArchive();
    renderCourses();
    renderAbout();
    renderHero();
    renderAds();
    scheduleTranslate(40);
  }
  function applyTheme() {
    html.dataset.theme = state.theme;
    S.set("theme", state.theme);
  }
  function applyBg() {
    html.dataset.bg = state.bg;
    S.set("bg", state.bg);
    var custom = S.get("bgCustom", "");
    if (state.bg === "phone-1" && custom) {
      document.body.style.backgroundColor = "";
      document.body.style.backgroundImage = "url(" + custom + ")";
      document.body.style.backgroundSize = "cover";
      document.body.style.backgroundPosition = "center";
      document.body.style.backgroundRepeat = "no-repeat";
      html.classList.add("has-custom-bg");
    } else {
      document.body.style.backgroundImage = "";
      document.body.style.backgroundSize = "";
      document.body.style.backgroundPosition = "";
      html.classList.remove("has-custom-bg");
    }
  }

  /* ================= الصورة الشخصية وصورة البنر ================= */
  function portraitSrc() {
    var custom = S.get("portrait", "");
    if (custom) return String(custom).trim();
    return (AZ.SITE && AZ.SITE.portrait) ? String(AZ.SITE.portrait).trim() : "";
  }
  function portraitPlaceholder() {
    return '<span data-i18n="portrait_ph">' + esc(t("portrait_ph")) + "</span>";
  }
  function renderPortrait() {
    var box = $("#portrait");
    if (!box) return;
    var src = portraitSrc();
    if (!src) { box.innerHTML = portraitPlaceholder(); return; }
    var probe = new Image();
    probe.onload = function () {
      box.innerHTML = '<img src="' + esc(src) + '" alt="' + esc(t("portrait_alt")) + '">';
    };
    probe.onerror = function () { box.innerHTML = portraitPlaceholder(); };
    probe.src = src;
  }
  function heroWomanSrc() {
    return (AZ.SITE && AZ.SITE.heroWoman) ? String(AZ.SITE.heroWoman).trim() : "";
  }
  function renderHeroWoman() {
    var img = $("#hero-woman");
    if (!img) return;
    var src = heroWomanSrc();
    img.alt = t("hero_woman_alt");
    if (!src) { img.hidden = true; img.removeAttribute("src"); return; }
    var probe = new Image();
    probe.onload = function () { img.src = src; img.hidden = false; };
    probe.onerror = function () { img.hidden = true; img.removeAttribute("src"); };
    probe.src = src;
  }

  /* ================= البنر الجانبي ================= */
  function renderNetBanners() {
    var box = $("#net-banners");
    if (!box) return;
    box.innerHTML = (AZ.NETS || []).map(function (n) {
      return '<div class="net-banner" style="background:linear-gradient(135deg,' + n.color + ',' + n.color2 + ');color:' + n.fg + '">' +
        '<b lang="en" dir="ltr">' + esc(n.name) + "</b>" +
        '<small><span class="net-tag">' + esc(t("ad_label")) + "</span> · " + esc(adPlaceholder(n.id)) + "</small></div>";
    }).join("");
  }
  function adPlaceholder(net) {
    var slot = (AZ.AD_SLOTS || []).filter(function (s) { return s.net === net; })[0];
    return slot ? slot.placeholder : "";
  }

  /* ================= مربع المئة موقع ================= */
  var sitesLoaded = false, siteIO = null, sitesList = [];
  function injectScript(src, cb) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = function () { cb && cb(); };
    s.onerror = function () { cb && cb(new Error("load")); };
    document.head.appendChild(s);
  }
  function loadSites() {
    if (sitesLoaded) return;
    sitesLoaded = true;
    injectScript("/sites.js", function () {
      sitesList = (window.AZ && window.AZ.SITES) || [];
      var ws = $("#sites-search");
      filterSites(ws ? ws.value : "");
    });
  }
  function renderSites(list) {
    var grid = $("#sites-grid");
    if (!grid) return;
    if (siteIO) { siteIO.disconnect(); siteIO = null; }
    grid.innerHTML = "";
    var none = $("#sites-none");
    if (none) none.hidden = list.length > 0;
    if (!list.length) return;
    var i = 0;
    var sentinel = document.createElement("div");
    sentinel.style.cssText = "grid-column:1/-1;height:1px;width:100%";
    function chunk() {
      if (sentinel.parentNode) sentinel.parentNode.removeChild(sentinel);
      var frag = document.createDocumentFragment();
      var end = Math.min(i + 24, list.length);
      for (; i < end; i++) {
        var d = document.createElement("div");
        d.className = "site";
        d.setAttribute("role", "listitem");
        d.innerHTML = list[i].svg + '<span class="site-name" lang="en" dir="ltr">' + esc(list[i].name) + "</span>";
        frag.appendChild(d);
      }
      grid.appendChild(frag);
      if (i >= list.length) return;
      grid.appendChild(sentinel);
      if ("IntersectionObserver" in window) {
        if (!siteIO) {
          siteIO = new IntersectionObserver(function (ents) {
            if (ents[0] && ents[0].isIntersecting) { siteIO.unobserve(sentinel); chunk(); }
          }, { root: grid, rootMargin: "140px" });
        }
        siteIO.observe(sentinel);
      } else { chunk(); }
    }
    chunk();
  }
  function filterSites(q) {
    q = String(q || "").trim().toLowerCase();
    if (!q) return renderSites(sitesList);
    renderSites(sitesList.filter(function (s) { return s.name.toLowerCase().indexOf(q) !== -1; }));
  }

  /* ================= لوحة السيمبول ================= */
  var symsLoading = false, symWait = [];
  function symbolsReady() { return !!(window.AZ && (window.AZ.SYMBOLS || []).length); }
  function loadSymbols(cb) {
    if (symbolsReady()) { cb && cb(); return; }
    if (cb) symWait.push(cb);
    if (symsLoading) return;
    symsLoading = true;
    injectScript("/symbols.js", function () {
      symsLoading = false;
      var w = symWait; symWait = [];
      w.forEach(function (f) { f && f(); });
    });
  }
  function hydrateSyms(root) {
    if (!window.AZ || !window.AZ.symSvg) return;
    $$("[data-sym]", root || document).forEach(function (el) {
      if (el.getAttribute("data-sym-done")) return;
      el.innerHTML = window.AZ.symSvg(el.getAttribute("data-sym"));
      el.setAttribute("data-sym-done", "1");
    });
  }
  function symWrap(id) { return '<span class="sym-wrap" data-sym="' + esc(id) + '" aria-hidden="true"></span>'; }
  function symCard(s, favs) {
    var fav = favs.indexOf(s.id) !== -1;
    var fl = fav ? t("sym_fav_remove") : t("sym_fav_add");
    return '<div class="sym-card">' +
      '<button type="button" class="sym-btn" data-symins="' + esc(s.id) + '" title="' + esc(s.name) + '" aria-label="' + esc(s.name) + '">' + window.AZ.symSvg(s.id, "sym") + "</button>" +
      '<button type="button" class="sym-fav' + (fav ? " is-on" : "") + '" data-symfav="' + esc(s.id) + '" aria-label="' + esc(fl) + '" title="' + esc(fl) + '">' + (fav ? "★" : "☆") + "</button>" +
      '<span class="sym-name">' + esc(s.name) + "</span></div>";
  }
  function renderSymbolsPanel() {
    var grid = $("#sym-grid");
    var groupsBox = $("#sym-groups");
    if (!grid || !groupsBox) return;
    var none = $("#sym-none");
    if (!symbolsReady()) {
      grid.innerHTML = '<p class="hint">' + esc(t("sym_loading")) + "</p>";
      if (none) none.hidden = true;
      return;
    }
    var all = window.AZ.SYMBOLS || [];
    var favs = S.get("symFav", []) || [];
    var recent = S.get("symRecent", []) || [];
    if (groupsBox.getAttribute("data-lang") !== state.lang || !groupsBox.childNodes.length) {
      var g = [
        { id: "all", name: t("sym_all") },
        { id: "__basic", name: t("sym_basic") },
        { id: "__fav", name: t("sym_fav") },
        { id: "__recent", name: t("sym_recent") }
      ].concat((window.AZ.SYM_GROUPS || []).map(function (x) { return { id: x.id, name: x.name }; }));
      groupsBox.innerHTML = g.map(function (x) {
        return '<button type="button" class="chip" data-symgroup="' + esc(x.id) + '">' + esc(x.name) + "</button>";
      }).join("");
      groupsBox.setAttribute("data-lang", state.lang);
    }
    $$("[data-symgroup]", groupsBox).forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-symgroup") === state.symGroup); });
    var byId = {};
    all.forEach(function (s) { byId[s.id] = s; });
    var basicIds = window.AZ.SYM_BASIC || ["rainbow-0", "qe", "lantern-1", "turntable-1", "success"];
    var basicList = basicIds.map(function (id) { return byId[id]; }).filter(Boolean);
    var q = state.symQuery.trim().toLowerCase();
    function matches(s) { return !q || s.name.toLowerCase().indexOf(q) !== -1 || s.id.toLowerCase().indexOf(q) !== -1; }
    function setNone(msg) { if (none) { none.textContent = msg || t("sym_none"); none.hidden = !msg; } }
    function cardHtml(s) { return symCard(s, favs); }
    var list;
    if (q) {
      list = all.filter(matches);
      setNone(list.length ? "" : t("sym_none"));
      chunkGrid(grid, list, 24, cardHtml);
    } else if (state.symGroup === "__fav") {
      list = all.filter(function (s) { return favs.indexOf(s.id) !== -1; });
      setNone(list.length ? "" : t("sym_empty_fav"));
      chunkGrid(grid, list, 24, cardHtml);
    } else if (state.symGroup === "__recent") {
      list = recent.map(function (id) { return byId[id]; }).filter(Boolean);
      setNone(list.length ? "" : t("sym_empty_recent"));
      chunkGrid(grid, list, 24, cardHtml);
    } else if (state.symGroup === "__basic") {
      setNone(basicList.length ? "" : t("sym_none"));
      chunkGrid(grid, basicList, 24, cardHtml);
    } else if (state.symGroup !== "all") {
      list = all.filter(function (s) { return s.group === state.symGroup; });
      setNone(list.length ? "" : t("sym_none"));
      chunkGrid(grid, list, 24, cardHtml);
    } else {
      setNone("");
      var sections = [{ id: "__basic", name: t("sym_basic"), list: basicList }];
      (window.AZ.SYM_GROUPS || []).forEach(function (gr) {
        sections.push({ id: gr.id, name: gr.name, list: all.filter(function (s) { return s.group === gr.id; }) });
      });
      renderGrouped(grid, sections, cardHtml);
    }
    scheduleTranslate(40);
  }
  function chunkGrid(grid, list, size, htmlOf) {
    if (grid._io) { grid._io.disconnect(); grid._io = null; }
    grid.innerHTML = "";
    if (!list.length) return;
    var i = 0, sentinel = document.createElement("div"), io = null;
    sentinel.style.cssText = "grid-column:1/-1;height:1px;width:100%";
    function more() {
      if (sentinel.parentNode) sentinel.parentNode.removeChild(sentinel);
      var frag = document.createDocumentFragment();
      var end = Math.min(i + size, list.length);
      for (; i < end; i++) {
        var d = document.createElement("div");
        d.innerHTML = htmlOf(list[i]);
        frag.appendChild(d.firstChild);
      }
      grid.appendChild(frag);
      if (i >= list.length) return;
      grid.appendChild(sentinel);
      if ("IntersectionObserver" in window) {
        if (!io) io = new IntersectionObserver(function (ents) {
          if (ents[0] && ents[0].isIntersecting) { io.unobserve(sentinel); more(); }
        }, { root: grid.closest(".sheet") || null, rootMargin: "220px" });
        io.observe(sentinel);
      } else { more(); }
    }
    more();
  }
  function renderGrouped(grid, sections, htmlOf) {
    if (grid._io) { grid._io.disconnect(); grid._io = null; }
    grid.innerHTML = "";
    if (!sections.length) return;
    var i = 0, sentinel = document.createElement("div");
    sentinel.style.cssText = "grid-column:1/-1;height:1px;width:100%";
    function more() {
      if (sentinel.parentNode) sentinel.parentNode.removeChild(sentinel);
      if (i >= sections.length) return;
      var sec = sections[i++];
      var el = document.createElement("section");
      el.className = "sym-section";
      el.innerHTML = '<h3 class="sym-group-title">' + esc(sec.name) + '</h3><div class="sym-grid-inner">' + sec.list.map(htmlOf).join("") + "</div>";
      grid.appendChild(el);
      if (i >= sections.length) return;
      grid.appendChild(sentinel);
      if ("IntersectionObserver" in window) {
        if (!grid._io) grid._io = new IntersectionObserver(function (ents) {
          if (ents[0] && ents[0].isIntersecting) { grid._io.unobserve(sentinel); more(); }
        }, { root: grid.closest(".sheet") || null, rootMargin: "260px" });
        grid._io.observe(sentinel);
      } else { more(); }
    }
    more();
  }
  function openSymbols() {
    var wasOpen = !$("#modal-symbols").hidden;
    openModal("modal-symbols");
    if (!wasOpen) {
      state.symGroup = "all";
      state.symQuery = "";
      var ss = $("#sym-search");
      if (ss) ss.value = "";
    }
    var grid = $("#sym-grid");
    if (grid && !symbolsReady()) grid.innerHTML = '<p class="hint">' + esc(t("sym_loading")) + "</p>";
    loadSymbols(function () { renderSymbolsPanel(); scheduleTranslate(40); });
  }
  function insertSymbol(id) {
    var field = state.lastField;
    if (!field || !document.body.contains(field)) { toast(t("sym_need")); return; }
    var rec = S.get("symRecent", []) || [];
    rec = [id].concat(rec.filter(function (x) { return x !== id; })).slice(0, 30);
    S.set("symRecent", rec);
    var tok = "[[sym:" + id + "]]";
    var start = field.selectionStart;
    if (start == null) start = state.lastSel ? state.lastSel.start : field.value.length;
    var end = field.selectionEnd;
    if (end == null) end = state.lastSel ? state.lastSel.end : start;
    if (start > field.value.length) start = field.value.length;
    if (end > field.value.length) end = field.value.length;
    field.value = field.value.slice(0, start) + tok + field.value.slice(end);
    field.selectionStart = field.selectionEnd = start + tok.length;
    state.lastSel = { start: start + tok.length, end: start + tok.length };
    field.focus();
    if (field.id === "pub-body") saveDraft();
  }
  function rememberField(field) {
    if (!field) return;
    state.lastField = field;
    state.lastSel = { start: field.selectionStart == null ? field.value.length : field.selectionStart, end: field.selectionEnd == null ? field.value.length : field.selectionEnd };
  }

  /* ================= منشورات ================= */
  var EXTRA_CATS = [];
  function postSig(p) {
    return String(p.title || "").replace(/\s+/g, " ").trim() + "|" +
      String(p.body || "").replace(/\[\[sym:[a-z0-9-]+\]\]/g, "").replace(/\s+/g, " ").trim().slice(0, 300);
  }
  function postRank(p) {
    if (p.id === "pol-1") return 1;
    if (p.id === "pol-2") return 2;
    if (p.id === "noble-2027") return 3;
    return 100;
  }
  function allPosts() {
    var seeds = (AZ.POSTS_SEED || []).map(function (p) { return Object.assign({}, p); });
    var ids = {}, sigs = {};
    seeds.forEach(function (p) { ids[p.id] = 1; sigs[postSig(p)] = 1; });
    if (AZ.SERIES && (AZ.SERIES.items || []).length) {
      seeds.push({
        id: "noble-2027",
        cat: "musalsalat",
        kind: "series",
        pin: 3,
        ts: Date.UTC(2026, 11, 31, 9, 10),
        title: AZ.SERIES.title || "",
        body: ""
      });
    }
    var extra = [];
    (state.dbPosts || []).forEach(function (p) {
      if (!p) return;
      var id = p.id || p._id;
      if (!id || ids[id]) return;
      if (p.status && p.status !== "published") return;
      if (String(id).indexOf("loc-") === 0 || id === "noble-2027") return;
      var sig = postSig(p);
      if (sigs[sig]) return;
      ids[id] = 1;
      sigs[sig] = 1;
      p.id = id;
      extra.push(p);
    });
    return seeds.concat(extra).sort(function (a, b) {
      var ra = postRank(a), rb = postRank(b);
      if (ra !== rb) return ra - rb;
      return (b.ts || 0) - (a.ts || 0);
    });
  }
  function catName(id) { return t("cat_" + id) !== "cat_" + id ? t("cat_" + id) : id; }
  function fmtDate(ts) {
    try { return new Intl.DateTimeFormat(localeFor(), { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(ts)); }
    catch (e) { return new Date(ts).toLocaleString(); }
  }
  function bodyHtml(text) {
    var raw = String(text || "");
    var imgs = [];
    raw = raw.replace(/\[\[img:(data:image\/[a-z]+;base64,[A-Za-z0-9+/=]+)\]\]/g, function (_, data) {
      imgs.push(data);
      return "\u0000IMG" + (imgs.length - 1) + "\u0000";
    });
    var out = esc(raw).replace(/\[\[sym:([a-z0-9-]+)\]\]/g, function (_, id) { return symWrap(id); });
    out = out.replace(/\u0000IMG(\d+)\u0000/g, function (_, i) {
      return '</p><figure class="post-figure"><img loading="lazy" alt="" src="' + imgs[Number(i)] + '"></figure><p class="post-body">';
    });
    return out.replace(/\n/g, "<br>");
  }
  function reactionsOf(id) {
    var r = state.myReacts[id] || {};
    return r;
  }
  function countsOf(id) {
    var c = state.counts[id] || (state.counts[id] = { like: 0, star: 0, share: 0, comment: 0 });
    if (!c._init) {
      var r = reactionsOf(id);
      c.like = r.like ? 1 : 0;
      c.star = r.star ? 1 : 0;
      c.share = state.shares[id] || 0;
      c.comment = (state.pending[id] || []).length;
      c._init = 1;
    }
    return c;
  }
  function renderFeed() {
    var feed = $("#feed");
    if (!feed) return;
    var posts = allPosts();
    if (!posts.length) { feed.innerHTML = '<p class="empty">' + esc(t("feed_empty")) + "</p>"; return; }
    feed.innerHTML = posts.map(renderPost).join("");
    watchImages(feed);
    hydrateSyms(feed);
    initSeriesAutoplay();
    posts.forEach(function (p) { loadCounts(p.id); });
  }
  function renderPost(p) {
    var c = countsOf(p.id);
    var r = reactionsOf(p.id);
    var parts = [];
    var header = p.header || (p.cat === "siyasa" ? (AZ.POLICY_HEADER || "") : "");
    if (header) parts.push('<p class="post-policy">' + esc(header) + "</p>");
    parts.push('<div class="post-head"><span class="post-cat">' + esc(catName(p.cat)) + '</span><span class="post-date">' + esc(fmtDate(p.ts)) + "</span></div>");
    if (p.title) parts.push('<h3 class="post-title">' + esc(p.title) + "</h3>");
    if (p.body) parts.push('<div class="post-body">' + bodyHtml(p.body) + "</div>");
    if (p.kind === "gov") parts.push(renderGov());
    if (p.kind === "series") parts.push(renderSeries());
    if (p.url) parts.push('<a class="post-url" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">' + esc(p.url) + "</a>");
    if (p.image && p.image.src) {
      parts.push('<figure class="post-figure"><img loading="lazy" decoding="async" width="1104" height="528" alt="' + esc(p.image.alt || "") + '" data-src="' + esc(p.image.src) + '">' +
        (p.image.caption ? '<figcaption class="post-caption">' + esc(p.image.caption) + "</figcaption>" : "") + "</figure>");
    } else if (p.imageUrl) {
      parts.push('<figure class="post-figure"><img loading="lazy" decoding="async" alt="' + esc(p.title || "") + '" data-src="' + esc(p.imageUrl) + '"></figure>');
    }
    if (p.videoUrl) parts.push('<figure class="post-figure"><video controls preload="none" src="' + esc(p.videoUrl) + '"></video></figure>');
    parts.push(
      '<div class="post-actions">' +
      actBtn(p.id, "like", t("act_like"), c.like, r.like) +
      actBtn(p.id, "star", t("act_star"), c.star, r.star) +
      actBtn(p.id, "share", t("act_share"), c.share, false) +
      actBtn(p.id, "report", t("act_report"), 0, false) +
      actBtn(p.id, "comment", t("act_comment"), c.comment, false) +
      "</div>" +
      '<div class="comments" data-comments="' + esc(p.id) + '" hidden>' +
      '<div class="comment-list" data-list="' + esc(p.id) + '"></div>' +
      '<form class="comment-form" data-form="' + esc(p.id) + '">' +
      '<label class="sr-only" for="c-' + esc(p.id) + '">' + esc(t("act_comment")) + "</label>" +
      '<textarea id="c-' + esc(p.id) + '" maxlength="500" placeholder="' + esc(t("comment_ph")) + '"></textarea>' +
      '<div class="pub-row"><button type="submit" class="btn btn-primary">' + esc(t("act_send")) + "</button>" +
      '<button type="button" class="btn" data-opensym>' + esc(t("pub_sym")) + "</button>" +
      '<span class="hint">' + esc(t("comment_moderated")) + "</span>" +
      (!FB.isReady() ? '<span class="hint">' + esc(t("fb_missing")) + "</span>" : "") + "</div></form></div>"
    );
    return '<article class="post" id="post-' + esc(p.id) + '" data-postid="' + esc(p.id) + '">' + parts.join("") + "</article>";
  }
  function actBtn(id, act, label, n, on) {
    return '<button type="button" class="act' + (on ? " is-on" : "") + '" data-act="' + act + '" data-id="' + esc(id) + '">' +
      "<span>" + esc(label) + "</span>" + (act === "report" ? "" : '<span class="n">' + (n || 0) + "</span>") + "</button>";
  }
  function renderGov() {
    var members = AZ.MEMBERS || [];
    return '<p class="gov-legend">' + bodyHtml(AZ.PARTY_LEGEND || "") + "</p>" +
      '<div class="gov-grid">' + members.map(function (m, i) {
        var img = m.photo
          ? '<img class="member-photo" loading="lazy" decoding="async" width="150" height="188" alt="' + esc(m.name) + '" data-src="' + esc(m.photo) + '">'
          : '<div class="member-ph" role="img" aria-label="' + esc(t("member_ph")) + '">' + esc(t("member_ph")) + "</div>";
        var syms = (m.sym && m.sym.length) ? '<span class="member-syms">' + m.sym.map(symWrap).join("") + "</span>" : "";
        return '<article class="member" data-member="' + i + '">' +
          '<div class="member-name">' + syms + "<span>" + esc(m.name) + "</span></div>" +
          '<div class="member-pos">' + esc(m.pos) + "</div>" + img +
          (m.photo ? '<div class="member-note">' + esc(t("gov_note")) + "</div>" : "") +
          "</article>";
      }).join("") + "</div>";
  }
  function seriesCutoffPassed() {
    var c = (AZ.SERIES && AZ.SERIES.cutoff) || "2027-01-14T23:59:00+01:00";
    var tm = new Date(c).getTime();
    return isFinite(tm) && Date.now() > tm;
  }
  function seriesAutoAllowed() {
    if (seriesCutoffPassed()) return false;
    var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (c && (c.saveData || /^(slow-2g|2g)$/.test(String(c.effectiveType || "")))) return false;
    return true;
  }
  var seriesIO = null;
  function initSeriesAutoplay() {
    if (seriesIO) { seriesIO.disconnect(); seriesIO = null; }
    var vids = $$("video[data-series-video]");
    if (!vids.length) return;
    vids.forEach(function (v) {
      v.muted = true;
      v.playsInline = true;
      v.setAttribute("muted", "");
      v.setAttribute("playsinline", "");
    });
    if (seriesCutoffPassed()) return;
    function tryPlay(v) {
      if (!seriesAutoAllowed()) { try { v.pause(); } catch (e) {} return; }
      v.muted = true;
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    }
    if (!("IntersectionObserver" in window)) { vids.forEach(tryPlay); return; }
    seriesIO = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) tryPlay(v);
        else { try { v.pause(); } catch (e) {} }
      });
    }, { rootMargin: "80px 0px", threshold: 0.35 });
    vids.forEach(function (v) { seriesIO.observe(v); });
  }
  function renderSeries() {
    var s = AZ.SERIES || { items: [] };
    return '<section class="series"><p class="series-note">' + esc(t("series_note")) + " " + esc(t("series_cutoff")) + "</p>" +
      '<div class="series-list">' + (s.items || []).map(function (it) {
        var src = (it.video && String(it.video).trim()) || "";
        var media = src
          ? '<video controls muted playsinline preload="metadata" data-series-video="' + esc(it.id) + '" src="' + esc(src) + '"></video>'
          : '<div class="series-empty"><span>' + esc(t("series_missing")) + "</span></div>";
        return '<div class="series-item" id="' + esc(it.id) + '"><h4>' + esc(it.ord) + " — " + esc(it.title) + '</h4><div class="series-video">' + media + "</div>" +
          '<p><strong>' + esc(t("series_look")) + ":</strong> " + esc(it.desc) + "</p></div>";
      }).join("") + "</div></section>";
  }

  /* صور بالتأخير */
  var imgIO = ("IntersectionObserver" in window) ? new IntersectionObserver(function (ents) {
    ents.forEach(function (e) {
      if (!e.isIntersecting) return;
      var im = e.target;
      if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; }
      imgIO.unobserve(im);
    });
  }, { rootMargin: "120px 0px" }) : null;
  function watchImages(root) {
    $$("img[data-src]", root || document).forEach(function (im) {
      if (imgIO) imgIO.observe(im);
      else { im.src = im.dataset.src; delete im.dataset.src; }
    });
  }

  /* العدادات من Firebase عند تفعيله */
  function loadCounts(postId) {
    if (!FB.isReady()) return;
    var c = countsOf(postId);
    if (c._fb) return;
    c._fb = 1;
    FB.count("likes", "postId", postId).then(function (n) { c.like = n; updateCount(postId, "like", n); }).catch(function () {});
    FB.count("stars", "postId", postId).then(function (n) { c.star = n; updateCount(postId, "star", n); }).catch(function () {});
    FB.count("shares", "postId", postId).then(function (n) { c.share = n; updateCount(postId, "share", n); }).catch(function () {});
    FB.countWhere("comments", [{ field: "postId", value: postId }, { field: "status", value: "approved" }])
      .then(function (n) { c.comment = n; updateCount(postId, "comment", n); }).catch(function () {});
  }
  function updateCount(postId, act, n) {
    var b = $('.act[data-act="' + act + '"][data-id="' + postId + '"] .n');
    if (b) b.textContent = String(n);
    var cb = $('.post[data-postid="' + postId + '"] .act[data-act="comment"] .n');
    if (cb && act === "comment") cb.textContent = String(n);
  }

  /* الأفعال */
  function handleAct(btn) {
    var act = btn.getAttribute("data-act");
    var id = btn.getAttribute("data-id");
    var c = countsOf(id);
    if (act === "like" || act === "star") {
      var r = state.myReacts[id] || (state.myReacts[id] = {});
      r[act] = !r[act];
      S.set("react", state.myReacts);
      var col = act === "like" ? "likes" : "stars";
      c[act] = c._fb ? Math.max(0, (c[act] || 0) + (r[act] ? 1 : -1)) : (r[act] ? 1 : 0);
      btn.classList.toggle("is-on", !!r[act]);
      updateCount(id, act, c[act]);
      if (FB.isReady()) {
        var docId = id + "__" + deviceId();
        if (r[act]) send(col, { postId: id, device: deviceId(), ts: Date.now() }, docId).catch(function () {});
        else FB.del(col + "/" + docId, false).catch(function () {});
      }
    } else if (act === "share") {
      var url = location.origin + location.pathname + "#post-" + id;
      var done = function () {
        state.shares[id] = (state.shares[id] || 0) + 1;
        S.set("shares", state.shares);
        c.share = (c._fb ? (c.share || 0) : 0) + 1;
        updateCount(id, "share", c.share);
        toast(t("share_ok"));
        if (FB.isReady()) send("shares", { postId: id, ts: Date.now() }, id + "__" + deviceId() + "__" + Date.now()).catch(function () {});
      };
      if (navigator.share) {
        navigator.share({ title: document.title, url: url }).then(done).catch(function () {});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done).catch(function () { toast(t("share_fail")); });
      } else { toast(t("share_fail")); }
    } else if (act === "report") {
      var text = window.prompt(t("rep_prompt"));
      if (text == null) return;
      text = text.trim();
      if (!text || text.length > 500) { toast(t("rep_bad")); return; }
      var payload = { postId: id, text: text, ts: Date.now(), device: deviceId() };
      if (FB.isReady()) send("reports", payload, null).then(function () { toast(t("rep_ok")); }).catch(function () { toast(t("rep_ok")); });
      else { var reps = S.get("reports", []); reps.push(payload); S.set("reports", reps); toast(t("rep_ok")); }
    } else if (act === "comment") {
      var box = $('.comments[data-comments="' + id + '"]');
      if (!box) return;
      box.hidden = !box.hidden;
      if (!box.hidden) renderComments(id);
    }
  }
  function renderComments(postId) {
    var list = $('.comment-list[data-list="' + postId + '"]');
    if (!list) return;
    var items = (state.approved || []).filter(function (c) { return c.postId === postId; });
    var pend = (state.pending[postId] || []);
    var htmlOut = items.map(function (c) {
      return '<div class="comment">' + bodyHtml(c.text) + "<br><small>" + esc(fmtDate(c.ts)) + "</small></div>";
    }).join("");
    if (pend.length) htmlOut += '<p class="hint">' + esc(t("comment_pending")) + "</p>";
    if (!htmlOut) htmlOut = '<p class="hint">' + esc(t("comment_moderated")) + "</p>";
    list.innerHTML = htmlOut;
    hydrateSyms(list);
  }
  function submitComment(form) {
    var id = form.getAttribute("data-form");
    var ta = $("textarea", form);
    var text = ta.value.trim();
    if (!text || text.length > 500) return;
    var payload = { postId: id, text: text, ts: Date.now(), status: "pending", device: deviceId() };
    if (FB.isReady() && navigator.onLine) {
      FB.add("comments", payload, null, false).then(function () {
        ta.value = "";
        toast(t("comment_pending"));
      }).catch(function () { toast(t("comment_pending")); queueComment(id, text); });
    } else {
      queueComment(id, text);
      ta.value = "";
      toast(t("comment_pending"));
    }
  }
  function queueComment(id, text) {
    var p = state.pending[id] || (state.pending[id] = []);
    p.push({ text: text, ts: Date.now() });
    S.set("pending", state.pending);
    if (FB.isReady()) queued({ t: "add", col: "comments", data: { postId: id, text: text, ts: Date.now(), status: "pending", device: deviceId() } });
    countsOf(id).comment = (countsOf(id).comment || 0) + 1;
    updateCount(id, "comment", countsOf(id).comment);
    renderComments(id);
  }

  /* ================= الأرشيف والكورسات وحول ================= */
  function renderArchive() {
    var cats = $("#arc-cats");
    if (cats) {
      cats.innerHTML = '<button type="button" class="chip" data-arccat="all">' + esc(t("arc_all")) + "</button>" +
        (AZ.CATS || []).map(function (c) { return '<button type="button" class="chip" data-arccat="' + esc(c.id) + '">' + esc(catName(c.id)) + "</button>"; }).join("");
    }
    $$("[data-arccat]").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-arccat") === state.arcCat); });
    var box = $("#archive-list");
    if (!box) return;
    var q = state.arcQuery.trim().toLowerCase();
    var posts = allPosts().filter(function (p) {
      if (state.arcCat !== "all" && p.cat !== state.arcCat) return false;
      if (q && (String(p.title || "") + " " + String(p.body || "")).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    if (!posts.length) { box.innerHTML = '<p class="empty">' + esc(t("arc_none")) + "</p>"; return; }
    var groups = {}, order = [];
    posts.forEach(function (p) {
      var key = String(new Date(p.ts).getFullYear()) + "-" + String(new Date(p.ts).getMonth());
      if (!groups[key]) { groups[key] = { label: monthLabel(p.ts), items: [] }; order.push(key); }
      groups[key].items.push(p);
    });
    box.innerHTML = order.map(function (k) {
      return '<h3 class="archive-month">' + esc(groups[k].label) + "</h3>" + groups[k].items.map(function (p) {
        var title = p.title || String(p.body || "").replace(/\[\[sym:[a-z0-9-]+\]\]/g, "").slice(0, 60);
        return '<div class="archive-item"><a href="#post-' + esc(p.id) + '" data-goto="' + esc(p.id) + '">' + esc(title || p.id) + "</a>" +
          '<span>' + esc(catName(p.cat)) + " · " + esc(fmtDate(p.ts)) + "</span></div>";
      }).join("");
    }).join("");
  }
  function monthLabel(ts) {
    try { return new Intl.DateTimeFormat(localeFor(), { month: "long", year: "numeric" }).format(new Date(ts)); }
    catch (e) { return String(new Date(ts).getFullYear()); }
  }
  function renderCourses() {
    var box = $("#courses-list");
    if (!box) return;
    var list = (AZ.COURSES || []).concat(state.dbCourses || []);
    if (!list.length) { box.innerHTML = '<p class="empty">' + esc(t("crs_none")) + "</p>"; return; }
    var stopped = isSalesStopped();
    box.innerHTML = list.map(function (c) {
      var img = c.image ? '<img loading="lazy" alt="' + esc(c.title) + '" data-src="' + esc(c.image) + '">' : esc(t("crs_img_ph"));
      var link = (c.link || "").trim();
      var btn = link
        ? '<a class="btn btn-gold" href="' + esc(link) + '" target="_blank" rel="noopener noreferrer">' + esc(t("crs_done")) + "</a>"
        : '<button type="button" class="btn btn-gold" data-nolink>' + esc(t("crs_done")) + "</button>";
      return '<article class="course"><div class="course-img">' + img + '</div><div class="course-body"><h3>' + esc(c.title) + "</h3>" +
        "<p>" + esc(c.desc || "") + "</p>" +
        '<div class="course-meta">' + esc(t("crs_lessons")) + ": " + esc(String(c.lessons || 0)) + " · " + esc(t("crs_price")) + ": " + esc(c.price || esc(t("crs_nolink"))) + "</div>" +
        '<div class="course-terms">' + esc(t("crs_terms")) + ": " + esc(c.terms || "—") + "</div>" +
        (stopped ? '<p class="adm-stop">' + esc(t("rev_stopped")) + "</p>" : btn) + "</div></article>";
    }).join("");
    watchImages(box);
  }
  function renderAbout() {
    var box = $("#about-body");
    if (!box) return;
    var out = "";
    for (var i = 1; i <= 8; i++) out += "<p>" + esc(t("ab_" + i)) + "</p>";
    box.innerHTML = out;
  }

  /* ================= البنر ================= */
  function updateClock() {
    var now = new Date(), loc = localeFor();
    try {
      $("#hero-date").textContent = new Intl.DateTimeFormat(loc, { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now);
      $("#hero-time").textContent = new Intl.DateTimeFormat(loc, { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(now);
    } catch (e) {}
  }
  var weatherText = {};
  function wText(code) {
    var c = Number(code);
    if (c === 0) return { ar: "صافٍ", fr: "Dégagé", en: "Clear" };
    if (c <= 2) return { ar: "غائم قليلا", fr: "Peu nuageux", en: "Partly cloudy" };
    if (c === 3) return { ar: "غائم", fr: "Couvert", en: "Overcast" };
    if (c === 45 || c === 48) return { ar: "ضباب", fr: "Brouillard", en: "Fog" };
    if (c >= 51 && c <= 67) return { ar: "مطر خفيف", fr: "Pluie faible", en: "Light rain" };
    if (c >= 71 && c <= 77) return { ar: "ثلج", fr: "Neige", en: "Snow" };
    if (c >= 80 && c <= 82) return { ar: "زخات مطر", fr: "Averses", en: "Showers" };
    if (c >= 95) return { ar: "عاصفة رعدية", fr: "Orage", en: "Thunderstorm" };
    return { ar: "متغير", fr: "Variable", en: "Variable" };
  }
  function regionFromTz() {
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      var city = tz.split("/").pop().replace(/_/g, " ");
      return city || "—";
    } catch (e) { return "—"; }
  }
  function renderHero() {
    updateClock();
    if (!state.lang) return;
    var r = $("#hero-region");
    if (r && !r.getAttribute("data-geo")) r.textContent = t("w_region") + ": " + regionFromTz();
    var w = $("#hero-weather");
    if (w && weatherText[state.lang] && w.getAttribute("data-code")) {
      w.textContent = weatherText[state.lang] + " · " + w.getAttribute("data-temp") + "°C";
    }
  }
  function showWeather(cur) {
    var w = $("#hero-weather");
    if (!w) return false;
    if (!cur || typeof cur.temperature_2m !== "number" || !isFinite(cur.temperature_2m) || typeof cur.weather_code !== "number") return false;
    var tx = wText(cur.weather_code);
    weatherText = tx;
    w.setAttribute("data-code", String(cur.weather_code));
    w.setAttribute("data-temp", String(Math.round(cur.temperature_2m)));
    w.textContent = tx[state.lang] + " · " + Math.round(cur.temperature_2m) + "°C";
    return true;
  }
  function fetchWeather(lat, lon) {
    var w = $("#hero-weather");
    if (!w) return;
    w.textContent = t("w_loading");
    var apiUrl = "/api/weather?lat=" + encodeURIComponent(lat.toFixed(2)) + "&lon=" + encodeURIComponent(lon.toFixed(2));
    var openUrl = "https://api.open-meteo.com/v1/forecast?latitude=" + lat.toFixed(2) + "&longitude=" + lon.toFixed(2) + "&current=temperature_2m,weather_code";
    function direct() {
      return fetch(openUrl).then(function (r) { return r.json(); }).then(function (d) {
        if (!showWeather(d && d.current)) throw new Error("bad weather");
      });
    }
    fetch(apiUrl).then(function (r) { if (!r.ok) throw new Error("api"); return r.json(); }).then(function (d) {
      if (!showWeather(d)) throw new Error("bad weather");
    }).catch(function () {
      return direct().catch(function () { w.textContent = t("w_fail"); });
    });
  }
  function geocodeAndWeather(city) {
    if (!navigator.onLine) { $("#hero-weather").textContent = t("w_fail"); return; }
    var u = "https://geocoding-api.open-meteo.com/v1/search?count=1&language=en&name=" + encodeURIComponent(city);
    var w = $("#hero-weather");
    w.textContent = t("w_loading");
    fetch(u).then(function (r) { return r.json(); }).then(function (d) {
      var g = d && d.results && d.results[0];
      if (!g) throw new Error("nogeo");
      fetchWeather(g.latitude, g.longitude);
    }).catch(function () { w.textContent = t("w_fail"); });
  }
  function initWeather() {
    var tzCity = regionFromTz();
    geocodeAndWeather(tzCity);
  }
  function askGeo() {
    if (!navigator.geolocation) { $("#hero-weather").textContent = t("w_fail"); return; }
    navigator.geolocation.getCurrentPosition(function (pos) {
      var lat = pos.coords.latitude, lon = pos.coords.longitude;
      var r = $("#hero-region");
      r.setAttribute("data-geo", "1");
      r.textContent = t("w_region") + ": " + lat.toFixed(1) + ", " + lon.toFixed(1);
      fetchWeather(lat, lon);
    }, function () { toast(t("w_deny")); }, { enableHighAccuracy: false, timeout: 8000, maximumAge: 600000 });
  }

  /* ================= الإعلانات والموافقة ================= */
  function revenueInfo() {
    var rev = S.get("revenue", { entries: [] });
    var now = new Date();
    var key = now.getFullYear() + "-" + (now.getMonth() + 1);
    var usd = 0;
    (rev.entries || []).forEach(function (e) {
      var d = new Date(e.ts);
      if (d.getFullYear() + "-" + (d.getMonth() + 1) === key) usd += Number(e.usd) || 0;
    });
    var rate = Number(rev.rate) || (AZ.LIMITS && AZ.LIMITS.defaultRate) || 10;
    var mad = usd * rate;
    return { key: key, usd: usd, mad: mad, rate: rate, stopped: rev.stopped === key, cap: (AZ.LIMITS && AZ.LIMITS.capMonth) || 500 };
  }
  function isSalesStopped() { return revenueInfo().stopped; }
  function renderAds() {
    var stopped = isSalesStopped();
    $$("[data-slot]").forEach(function (slot) {
      var id = slot.getAttribute("data-slot");
      var meta = (AZ.AD_SLOTS || []).filter(function (s) { return s.id === id; })[0] || {};
      var ph = $(".ad-ph", slot);
      if (ph) ph.textContent = meta.placeholder || "";
      if (slot.getAttribute("data-loaded")) return;
      var code = CFG.ads && CFG.ads[meta.net];
      if (state.consent === "yes" && !stopped && code) {
        // يُحمّل كود الإعلان فقط بعد الموافقة وحسب الشبكة
        slot.setAttribute("data-loaded", "1");
        var box = document.createElement("div");
        box.className = "ad-live";
        box.innerHTML = code;
        $$("script", box).forEach(function (old) {
          var s = document.createElement("script");
          s.text = old.textContent;
          if (old.src) s.src = old.src;
          old.parentNode.replaceChild(s, old);
        });
        slot.appendChild(box);
      }
    });
    var side = $("#ad-side-box");
    if (side) side.style.display = stopped ? "none" : "";
    $$("[data-slot]").forEach(function (s) { s.style.display = stopped ? "none" : ""; });
    $$(".nets").forEach(function (n) { n.hidden = stopped; });
    var cookie = $("#cookie-bar");
    if (cookie) cookie.hidden = state.consent !== null;
  }

  /* ================= النوافذ ================= */
  function openModal(id) {
    var m = document.getElementById(id);
    if (!m) return;
    m.hidden = false;
    var f = $("input, button, textarea", m);
    if (f) f.focus({ preventScroll: true });
  }
  function closeModal(id) {
    var m = document.getElementById(id);
    if (m) m.hidden = true;
  }
  function openPanel(titleKey, htmlOut) {
    $("#panel-title").textContent = t(titleKey);
    $("#panel-body").innerHTML = htmlOut;
    openModal("modal-panel");
  }
  var THEME_SWATCH = { sultani: "#0e2f55", zomorrod: "#0f4d33", malaki: "#5a1022", dhahabi: "#3d2f0f", layli: "#131c2b" };
  function openColorPanel() {
    var htmlOut = '<div class="theme-list">' + (AZ.THEMES || []).map(function (th) {
      return '<button type="button" class="theme-item' + (state.theme === th.id ? " is-on" : "") + '" data-settheme="' + esc(th.id) + '">' +
        '<span class="swatch" style="background:' + (THEME_SWATCH[th.id] || "#0e2f55") + '"></span>' +
        "<span>" + esc(state.lang === "ar" ? th.name : (th.nameLat || th.name)) + ' <small lang="en" dir="ltr">' + esc(th.nameLat || "") + "</small></span></button>";
    }).join("") + "</div>";
    openPanel("btn_color", htmlOut);
  }
  function bgThumb(id) {
    return '<span class="bg-thumb" data-bgthumb="' + esc(id) + '" aria-hidden="true"></span>';
  }
  function openBgPanel() {
    var out = '<p class="hint">' + esc(t("bg_pick")) + "</p>";
    out += '<div class="bg-sec bg-reset-sec"><button type="button" class="bg-item bg-reset-item' + (state.bg === "none" ? " is-on" : "") + '" data-setbg="none"><span class="bg-thumb bg-thumb-orig" aria-hidden="true"></span><span>' + esc(t("bg_reset")) + "</span></button></div>";
    (AZ.BGS || []).forEach(function (g) {
      out += '<section class="bg-sec"><h3>' + esc(g.name) + "</h3>";
      if (g.id === "phone") {
        var custom = S.get("bgCustom", "");
        var thumbStyle = (state.bg === "phone-1" && custom) ? ' style="background-image:url(' + custom.replace(/"/g, "%22") + ')"' : "";
        if (state.owner) {
          out += '<div class="bg-grid"><label class="bg-item bg-upload-item' + (state.bg === "phone-1" ? " is-on" : "") + '"><span class="bg-thumb bg-thumb-phone"' + thumbStyle + '></span><span>' + esc(g.types[0] || "") + '</span><input type="file" accept="image/*" id="bg-upload" hidden></label></div>';
        } else {
          out += '<div class="bg-grid"><div class="bg-item is-locked"><span class="bg-thumb bg-thumb-phone"' + thumbStyle + '></span><span>' + esc(g.types[0] || "") + '</span><small>' + esc(t("bg_owner_only")) + "</small></div></div>";
        }
        out += '<p class="hint">' + esc(t("bg_phone_hint")) + "</p>";
      } else {
        out += '<div class="bg-grid">' + (g.types || []).map(function (ty, i) {
          var id = g.id + "-" + (i + 1);
          return '<button type="button" class="bg-item' + (state.bg === id ? " is-on" : "") + '" data-setbg="' + esc(id) + '">' + bgThumb(id) + "<span>" + esc(ty) + "</span></button>";
        }).join("") + "</div>";
      }
      out += "</section>";
    });
    openPanel("btn_bg", out);
    scheduleTranslate(40);
  }
  function openLangPanel() {
    var out = '<div class="lang-list">' + (AZ.LANGS || []).map(function (l) {
      var tag = l.ui ? "" : '<small>' + esc(t("lang_auto")) + "</small>";
      return '<button type="button" class="lang-item' + (state.lang === l.id ? " is-on" : "") + '" data-setlang="' + esc(l.id) + '" lang="' + esc(l.id) + '" dir="' + esc(l.dir) + '">' +
        "<span>" + esc(l.name) + "</span>" + tag + "</button>";
    }).join("") + '</div><p class="hint">' + esc(t("lang_note")) + "</p>";
    openPanel("btn_lang", out);
    scheduleTranslate(40);
  }
  function setLang(id) {
    if (!langObj(id)) return;
    state.lang = id;
    S.set("lang", id);
    closeModal("modal-panel");
    applyLang();
    if (trActive()) { trPendingToast = true; toast(t("lang_translating")); scheduleTranslate(0); }
    if (symbolsReady()) renderSymbolsPanel();
  }
  function compressImage(file, maxW, quality) {
    return new Promise(function (resolve, reject) {
      var fr = new FileReader();
      fr.onload = function () {
        var img = new Image();
        img.onload = function () {
          var scale = Math.min(1, maxW / img.width);
          var c = document.createElement("canvas");
          c.width = Math.round(img.width * scale);
          c.height = Math.round(img.height * scale);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL("image/jpeg", quality));
        };
        img.onerror = reject;
        img.src = fr.result;
      };
      fr.onerror = reject;
      fr.readAsDataURL(file);
    });
  }
  function setBg(id) {
    state.bg = id;
    applyBg();
    closeModal("modal-panel");
    toast(t("bg_saved"));
  }

  /* ================= مربع النشر ================= */
  function saveDraft() {
    S.set("draft", { body: $("#pub-body").value, cat: $("#pub-cat").value });
  }
  function publishPost() {
    if (!state.owner) return;
    if (!FB.isReady()) { toast(t("fb_missing")); return; }
    var body = $("#pub-body").value.trim();
    var cat = $("#pub-cat").value;
    if (!body) { toast(t("pub_need")); return; }
    var btn = $("#pub-send");
    if (btn) btn.disabled = true;
    var imageUrl = "", videoUrl = "";
    var chain = Promise.resolve();
    if (state.pubImage) {
      chain = chain.then(function () { return FB.upload(state.pubImage, "posts").then(function (u) { imageUrl = u; }); });
    }
    if (state.pubVideo) {
      chain = chain.then(function () { return FB.upload(state.pubVideo, "posts").then(function (u) { videoUrl = u; }); });
    }
    chain.then(function () {
      var post = { cat: cat, title: "", body: body.slice(0, 4000), ts: Date.now(), status: "published", kind: "text" };
      if (cat === "siyasa") post.header = AZ.POLICY_HEADER || "";
      if (imageUrl) post.imageUrl = imageUrl;
      if (videoUrl) post.videoUrl = videoUrl;
      var u = $("#pub-url");
      if (u && u.value.trim()) post.url = u.value.trim();
      return FB.add("posts", post, null, true);
    }).then(function () {
      $("#pub-body").value = "";
      state.pubImage = null; state.pubVideo = null;
      S.set("draft", null);
      ["#pub-img", "#pub-vid", "#pub-url"].forEach(function (s) { var el = $(s); if (el) el.value = ""; });
      toast(t("publish_ok"));
      loadRemote();
    }).catch(function (e) {
      toast(e && e.message ? e.message : t("fb_missing"));
    }).then(function () { if (btn) btn.disabled = false; });
  }

  /* ================= التبويبات ================= */
  function showView(name) {
    state.view = name;
    ["home", "archive", "courses", "about"].forEach(function (v) {
      var el = document.getElementById("view-" + v);
      if (el) el.hidden = v !== name;
    });
    $$(".tab").forEach(function (b) {
      var on = b.getAttribute("data-tab") === name;
      b.classList.toggle("is-on", on);
      if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    if (name === "archive") renderArchive();
    if (name === "courses") renderCourses();
    if (name === "about") renderAbout();
    if (location.hash && location.hash !== "#" + name) {
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    }
  }
  function gotoPost(id) {
    showView("home");
    var el = document.getElementById("post-" + id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ================= الأحداث ================= */
  function bind() {
    document.addEventListener("click", function (e) {
      var el = e.target.closest ? e.target.closest("[data-action],[data-tab],[data-close],[data-settheme],[data-setbg],[data-setlang],[data-act],[data-symins],[data-symfav],[data-symgroup],[data-arccat],[data-goto],[data-opensym],[data-nolink]") : null;
      if (!el) return;
      if (el.hasAttribute("data-action")) {
        var a = el.getAttribute("data-action");
        if (a === "open-color") openColorPanel();
        else if (a === "open-bg") openBgPanel();
        else if (a === "open-lang") openLangPanel();
        return;
      }
      if (el.hasAttribute("data-tab")) { showView(el.getAttribute("data-tab")); return; }
      if (el.hasAttribute("data-close")) { closeModal(el.getAttribute("data-close")); return; }
      if (el.hasAttribute("data-settheme")) {
        state.theme = el.getAttribute("data-settheme"); applyTheme(); closeModal("modal-panel"); html.dataset.theme = state.theme; return;
      }
      if (el.hasAttribute("data-setbg")) { setBg(el.getAttribute("data-setbg")); return; }
      if (el.hasAttribute("data-setlang")) { setLang(el.getAttribute("data-setlang")); return; }
      if (el.hasAttribute("data-act")) { handleAct(el); return; }
      if (el.hasAttribute("data-symins")) { insertSymbol(el.getAttribute("data-symins")); return; }
      if (el.hasAttribute("data-symfav")) {
        var fid = el.getAttribute("data-symfav");
        var favs = S.get("symFav", []) || [];
        var ix = favs.indexOf(fid);
        if (ix === -1) favs.push(fid); else favs.splice(ix, 1);
        S.set("symFav", favs);
        renderSymbolsPanel();
        return;
      }
      if (el.hasAttribute("data-symgroup")) { state.symGroup = el.getAttribute("data-symgroup"); renderSymbolsPanel(); return; }
      if (el.hasAttribute("data-arccat")) { state.arcCat = el.getAttribute("data-arccat"); renderArchive(); return; }
      if (el.hasAttribute("data-opensym")) {
        var target = el.getAttribute("data-symtarget");
        var field = target ? $(target) : null;
        var form = el.closest(".comment-form");
        if (!field && form) field = $("textarea", form);
        if (!field && state.lastField && document.body.contains(state.lastField)) field = state.lastField;
        rememberField(field);
        openSymbols(); return;
      }
      if (el.hasAttribute("data-goto")) { e.preventDefault(); gotoPost(el.getAttribute("data-goto")); return; }
      if (el.hasAttribute("data-nolink")) { toast(t("crs_nolink")); return; }
    });
    document.addEventListener("click", function (e) {
      if (e.target.classList && e.target.classList.contains("modal")) closeModal(e.target.id);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { $$(".modal").forEach(function (m) { m.hidden = true; }); }
    });
    document.addEventListener("focusin", function (e) {
      var el = e.target;
      if (el && el.id !== "sym-search" && (el.tagName === "TEXTAREA" || (el.tagName === "INPUT" && /^(text|search)$/.test(el.type)))) {
        if (el.closest(".publish, .comment-form") || el.id === "arc-search" || el.id === "sites-search") rememberField(el);
      }
    });
    document.addEventListener("submit", function (e) {
      if (e.target.classList && e.target.classList.contains("comment-form")) { e.preventDefault(); submitComment(e.target); }
    });
    document.addEventListener("change", function (e) {
      var el = e.target;
      if (el.id === "bg-upload" && el.files && el.files[0]) {
        if (!state.owner) { toast(t("bg_owner_only")); return; }
        compressImage(el.files[0], 1400, 0.7).then(function (data) {
          if (!S.set("bgCustom", data)) { toast(t("bg_storage_full")); return; }
          state.bg = "phone-1"; applyBg(); closeModal("modal-panel"); toast(t("bg_phone_saved"));
        }).catch(function () { toast(t("bg_phone_bad")); });
      }
      if (el.id === "portrait-file" && el.files && el.files[0]) {
        if (!state.owner) { toast(t("portrait_owner")); return; }
        compressImage(el.files[0], 1200, 0.82).then(function (data) {
          if (!S.set("portrait", data)) { toast(t("bg_storage_full")); return; }
          renderPortrait(); renderHeroWoman(); toast(t("portrait_saved"));
        }).catch(function () { toast(t("portrait_bad")); });
      }
      if (el.id === "pub-img") {
        state.pubImage = (el.files && el.files[0]) || null;
        if (state.pubImage && state.pubImage.size > 10 * 1024 * 1024) { state.pubImage = null; el.value = ""; toast(t("file_big")); }
      }
      if (el.id === "pub-vid") {
        state.pubVideo = (el.files && el.files[0]) || null;
        if (state.pubVideo && state.pubVideo.size > 10 * 1024 * 1024) { state.pubVideo = null; el.value = ""; toast(t("file_big")); }
      }
    });
    var ws = $("#sites-search");
    if (ws) ws.addEventListener("input", function () { if (sitesLoaded) filterSites(ws.value); });
    var ss = $("#sym-search");
    if (ss) ss.addEventListener("input", function () { state.symQuery = ss.value; renderSymbolsPanel(); });
    var as = $("#arc-search");
    if (as) as.addEventListener("input", function () { state.arcQuery = as.value; renderArchive(); });
    var geo = $("#btn-geo");
    if (geo) geo.addEventListener("click", askGeo);
    var pubSend = $("#pub-send");
    if (pubSend) pubSend.addEventListener("click", publishPost);
    var pubDraft = $("#pub-draft");
    if (pubDraft) pubDraft.addEventListener("click", function () { saveDraft(); toast(t("draft_saved")); });
    var pubSym = $("#pub-sym");
    if (pubSym) pubSym.addEventListener("click", function () { rememberField($("#pub-body")); openSymbols(); });
    var pEdit = $("#portrait-edit");
    if (pEdit) pEdit.addEventListener("click", function () {
      if (!state.owner) { toast(t("portrait_owner")); return; }
      var f = $("#portrait-file");
      if (f) f.click();
    });
    var cookieOk = $("#cookie-ok");
    if (cookieOk) cookieOk.addEventListener("click", function () { state.consent = "yes"; S.set("consent", "yes"); renderAds(); });
    var cookieNo = $("#cookie-no");
    if (cookieNo) cookieNo.addEventListener("click", function () { state.consent = "no"; S.set("consent", "no"); renderAds(); });
    var admBtn = $("#open-admin");
    if (admBtn) admBtn.addEventListener("click", function () {
      if (!window.AZ_ADMIN) {
        injectScript("/admin.js", function () { if (window.AZ_ADMIN) window.AZ_ADMIN.open(); });
      } else window.AZ_ADMIN.open();
    });
    window.addEventListener("online", function () {
      $("#offline-bar").hidden = true;
      toast(t("online_back"));
      flushQueue();
      setTimeout(initSeriesAutoplay, 300);
    });
    window.addEventListener("offline", function () { $("#offline-bar").hidden = false; });
  }

  /* ================= الإقلاع ================= */
  function logVisit() {
    var v = S.get("visits", []);
    var today = new Date().toISOString().slice(0, 10);
    var lang = state.lang;
    var found = v.filter(function (x) { return x.d === today; })[0];
    if (found) { found.n = (found.n || 1) + 1; }
    else v.push({ d: today, n: 1, lang: lang, ref: (document.referrer ? document.referrer.split("/")[2] : "") || "direct" });
    var cut = Date.now() - 90 * 864e5;
    v = v.filter(function (x) { return new Date(x.d).getTime() > cut; }).slice(-400);
    S.set("visits", v);
  }
  function loadRemote() {
    if (!FB.isReady()) return;
    state.counts = {};
    FB.query("posts", "status", "published").then(function (rows) {
      state.dbPosts = rows.filter(function (p) { return p && p.status === "published"; })
        .sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
      renderFeed(); renderArchive(); scheduleTranslate(40);
    }).catch(function () {});
    FB.query("courses", "status", "published").then(function (rows) {
      state.dbCourses = rows;
      renderCourses(); scheduleTranslate(40);
    }).catch(function () {});
    FB.query("comments", "status", "approved").then(function (rows) {
      state.approved = rows;
      renderFeed(); scheduleTranslate(40);
    }).catch(function () {});
  }
  function idle(fn) {
    if ("requestIdleCallback" in window) requestIdleCallback(fn, { timeout: 2500 });
    else setTimeout(fn, 1400);
  }
  function init() {
    try { localStorage.removeItem("az:postsCache"); localStorage.removeItem("az:coursesCache"); } catch (e) {}
    applyTheme();
    applyBg();
    var sel = $("#pub-cat");
    if (sel) sel.innerHTML = (AZ.CATS || []).map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(catName(c.id)) + "</option>"; }).join("");
    var draft = S.get("draft", null);
    if (draft && $("#pub-body")) { $("#pub-body").value = draft.body || ""; if (draft.cat) $("#pub-cat").value = draft.cat; }
    renderNetBanners();
    bind();
    applyLang();
    renderAds();
    logVisit();
    if (!navigator.onLine) $("#offline-bar").hidden = false;
    loadRemote();
    flushQueue();
    idle(function () { loadSites(); initWeather(); });
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
      navigator.serviceWorker.register("/sw.js").catch(function () {});
    }
    setInterval(updateClock, 1000);
  }

  window.AZ_UI = {
    t: t, toast: toast, S: S, state: state, fb: FB, esc: esc,
    setOwner: function (v) {
      state.owner = !!v;
      var box = $("#publish-box");
      if (box) box.hidden = !state.owner;
    },
    refresh: function () { renderFeed(); renderArchive(); renderCourses(); renderAds(); loadRemote(); },
    loadRemote: loadRemote,
    renderFeed: renderFeed, renderCourses: renderCourses, renderArchive: renderArchive,
    applyLang: applyLang, fmtDate: fmtDate, catName: catName, revenueInfo: revenueInfo, isSalesStopped: isSalesStopped
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
