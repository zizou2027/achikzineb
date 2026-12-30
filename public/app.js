(function () {
  "use strict";

  // Placeholders only. Never commit real keys here.
  var CONFIG = {
    firebase: "ضع الكود هنا",
    analytics: "ضع الكود هنا",
    ads: "ضع الكود هنا"
  };
  window.AZ_CONFIG = CONFIG;

  var I18N = window.AZ_I18N || {};
  var LANGS = ["ar", "fr", "en"];
  var THEMES = ["emerald", "majorelle", "saffron", "rose"];
  var BGS = ["plain", "zellige", "dots", "night"];
  var root = document.documentElement;

  var store = {
    get: function (key, fallback) {
      try {
        var raw = localStorage.getItem("az:" + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) {
        return fallback;
      }
    },
    set: function (key, value) {
      try {
        localStorage.setItem("az:" + key, JSON.stringify(value));
      } catch (e) {}
    }
  };

  var state = {
    lang: store.get("lang", "ar"),
    theme: store.get("theme", "emerald"),
    bg: store.get("bg", "plain"),
    likes: store.get("likes", {}),
    stars: store.get("stars", {}),
    comments: store.get("comments", {}),
    posts: store.get("posts", [])
  };
  if (LANGS.indexOf(state.lang) < 0) state.lang = "ar";
  if (THEMES.indexOf(state.theme) < 0) state.theme = "emerald";
  if (BGS.indexOf(state.bg) < 0) state.bg = "plain";
  if (!Array.isArray(state.posts)) state.posts = [];

  function t(key) {
    var dict = I18N[state.lang] || {};
    if (dict[key] != null) return dict[key];
    if (I18N.ar && I18N.ar[key] != null) return I18N.ar[key];
    return key;
  }

  function translate(scope) {
    scope.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    scope.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));
    });
    scope.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
  }

  var toastEl = document.getElementById("toast");
  var toastTimer;
  function toast(key) {
    if (!toastEl) return;
    toastEl.textContent = t(key);
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2200);
  }

  function applyLang() {
    root.lang = state.lang;
    root.dir = state.lang === "ar" ? "rtl" : "ltr";
    translate(document);
    document.querySelectorAll('[data-action="lang"]').forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === state.lang));
    });
    document.querySelectorAll("time[data-ts]").forEach(function (el) {
      el.textContent = formatDate(Number(el.getAttribute("data-ts")));
    });
  }

  function applyLook() {
    root.dataset.theme = state.theme;
    root.dataset.bg = state.bg;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      var color = getComputedStyle(root).getPropertyValue("--brand").trim();
      if (color) meta.setAttribute("content", color);
    }
  }

  function formatDate(ts) {
    var locale = state.lang === "ar" ? "ar-MA" : state.lang === "fr" ? "fr-MA" : "en-GB";
    try {
      return new Date(ts).toLocaleDateString(locale, { year: "numeric", month: "short", day: "numeric" });
    } catch (e) {
      return new Date(ts).toISOString().slice(0, 10);
    }
  }

  function cycle(list, current) {
    return list[(list.indexOf(current) + 1) % list.length];
  }

  /* Posts */
  function syncPost(card) {
    var id = card.getAttribute("data-post");
    var base = Number(card.getAttribute("data-likes")) || 0;
    var liked = !!state.likes[id];
    var starred = !!state.stars[id];
    var likeBtn = card.querySelector('[data-action="like"]');
    var starBtn = card.querySelector('[data-action="star"]');
    if (likeBtn) {
      likeBtn.setAttribute("aria-pressed", String(liked));
      likeBtn.firstElementChild.textContent = liked ? "\u2665" : "\u2661";
      likeBtn.querySelector(".count").textContent = String(base + (liked ? 1 : 0));
    }
    if (starBtn) {
      starBtn.setAttribute("aria-pressed", String(starred));
      starBtn.firstElementChild.textContent = starred ? "\u2605" : "\u2606";
    }
    renderComments(card);
  }

  function renderComments(card) {
    var id = card.getAttribute("data-post");
    var list = card.querySelector(".comments");
    var items = state.comments[id] || [];
    var counter = card.querySelector(".ccount");
    if (counter) counter.textContent = items.length ? String(items.length) : "";
    if (!list) return;
    list.replaceChildren();
    items.forEach(function (c) {
      var li = document.createElement("li");
      var p = document.createElement("p");
      p.textContent = c.text;
      var time = document.createElement("time");
      time.setAttribute("data-ts", String(c.ts));
      time.dateTime = new Date(c.ts).toISOString();
      time.textContent = formatDate(c.ts);
      li.append(p, time);
      list.append(li);
    });
  }

  var myWrap = document.getElementById("my-posts-wrap");
  var myList = document.getElementById("my-posts");
  var tpl = document.getElementById("post-tpl");

  function renderMyPosts() {
    if (!myList || !tpl) return;
    myList.replaceChildren();
    state.posts.forEach(function (post) {
      var node = tpl.content.firstElementChild.cloneNode(true);
      node.id = post.id;
      node.setAttribute("data-post", post.id);
      node.setAttribute("data-likes", "0");
      var time = node.querySelector("time");
      time.setAttribute("data-ts", String(post.ts));
      time.dateTime = new Date(post.ts).toISOString();
      node.querySelector(".post-body").textContent = post.text;
      var ta = node.querySelector(".comment-form textarea");
      var label = node.querySelector(".comment-form label");
      ta.id = "c-" + post.id;
      label.setAttribute("for", ta.id);
      translate(node);
      myList.append(node);
      syncPost(node);
    });
    myWrap.hidden = state.posts.length === 0;
    applyLang();
  }

  function shareUrl(id) {
    return location.origin + location.pathname + "#" + id;
  }

  function share(card) {
    var id = card.getAttribute("data-post");
    var titleEl = card.querySelector("h3, .post-body");
    var title = titleEl ? titleEl.textContent.slice(0, 80) : document.title;
    var url = shareUrl(id);
    if (navigator.share) {
      navigator.share({ title: title, url: url }).catch(function () {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        toast("t_copied");
      }, function () {
        window.prompt(t("share"), url);
      });
      return;
    }
    window.prompt(t("share"), url);
  }

  /* Publish box */
  var draft = document.getElementById("draft");
  var draftCount = document.getElementById("draft-count");
  var draftTimer;

  function updateCount() {
    if (draft && draftCount) draftCount.textContent = draft.value.length + " / " + draft.maxLength;
  }

  if (draft) {
    draft.value = store.get("draft", "");
    updateCount();
    draft.addEventListener("input", function () {
      updateCount();
      clearTimeout(draftTimer);
      draftTimer = setTimeout(function () {
        store.set("draft", draft.value);
      }, 300);
    });
  }

  function insertEmoji(char) {
    if (!draft) return;
    if (draft.value.length + char.length > draft.maxLength) return;
    var start = draft.selectionStart != null ? draft.selectionStart : draft.value.length;
    var end = draft.selectionEnd != null ? draft.selectionEnd : draft.value.length;
    draft.setRangeText(char, start, end, "end");
    draft.focus();
    draft.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function publish() {
    var text = draft ? draft.value.trim() : "";
    if (!text) {
      toast("t_empty");
      if (draft) draft.focus();
      return;
    }
    var post = { id: "local-" + Date.now().toString(36), text: text.slice(0, 1000), ts: Date.now() };
    state.posts.unshift(post);
    store.set("posts", state.posts);
    draft.value = "";
    store.set("draft", "");
    updateCount();
    renderMyPosts();
    toast("t_published");
  }

  function deletePost(card) {
    var id = card.getAttribute("data-post");
    state.posts = state.posts.filter(function (p) { return p.id !== id; });
    delete state.likes[id];
    delete state.stars[id];
    delete state.comments[id];
    store.set("posts", state.posts);
    store.set("likes", state.likes);
    store.set("stars", state.stars);
    store.set("comments", state.comments);
    renderMyPosts();
    toast("t_deleted");
  }

  /* Menu */
  var menuBtn = document.querySelector('[data-action="menu"]');
  var nav = document.getElementById("site-nav");
  function setMenu(open) {
    if (!menuBtn || !nav) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  }
  if (nav) {
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
  }

  /* Events */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-action]");
    if (!btn) return;
    var action = btn.getAttribute("data-action");
    var card = btn.closest("[data-post]");
    if (!card && ["like", "star", "share", "comment", "delete"].indexOf(action) >= 0) return;

    switch (action) {
      case "lang":
        state.lang = btn.getAttribute("data-lang");
        store.set("lang", state.lang);
        applyLang();
        toast("t_lang");
        break;
      case "theme":
        state.theme = cycle(THEMES, state.theme);
        store.set("theme", state.theme);
        applyLook();
        toast("t_theme");
        break;
      case "bg":
        state.bg = cycle(BGS, state.bg);
        store.set("bg", state.bg);
        applyLook();
        toast("t_bg");
        break;
      case "menu":
        setMenu(btn.getAttribute("aria-expanded") !== "true");
        break;
      case "like":
      case "star": {
        var bucket = action === "like" ? state.likes : state.stars;
        var id = card.getAttribute("data-post");
        if (bucket[id]) delete bucket[id];
        else bucket[id] = true;
        store.set(action === "like" ? "likes" : "stars", bucket);
        syncPost(card);
        break;
      }
      case "share":
        share(card);
        break;
      case "comment": {
        var form = card.querySelector(".comment-form");
        var open = form.hidden;
        form.hidden = !open;
        btn.setAttribute("aria-expanded", String(open));
        if (open) form.querySelector("textarea").focus();
        break;
      }
      case "delete":
        deletePost(card);
        break;
      case "emoji":
        insertEmoji(btn.textContent.trim());
        break;
      case "save-draft":
        if (draft) store.set("draft", draft.value);
        toast("t_saved");
        break;
      case "clear-draft":
        if (draft) {
          draft.value = "";
          store.set("draft", "");
          updateCount();
          draft.focus();
        }
        toast("t_cleared");
        break;
      case "publish":
        publish();
        break;
    }
  });

  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (form.classList.contains("comment-form")) {
      e.preventDefault();
      var card = form.closest("[data-post]");
      var ta = form.querySelector("textarea");
      var text = ta.value.trim().slice(0, 500);
      if (!text) return;
      var id = card.getAttribute("data-post");
      (state.comments[id] = state.comments[id] || []).push({ text: text, ts: Date.now() });
      store.set("comments", state.comments);
      ta.value = "";
      renderComments(card);
      toast("t_comment");
    } else if (form.id === "report-form") {
      e.preventDefault();
      var field = form.querySelector("textarea");
      var value = field.value.trim().slice(0, 1000);
      if (!value) return;
      var reports = store.get("reports", []);
      reports.push({ text: value, page: location.href, ts: Date.now() });
      store.set("reports", reports);
      field.value = "";
      toast("t_report");
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  /* Init */
  document.querySelectorAll(".year").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
  applyLook();
  document.querySelectorAll("[data-post]").forEach(syncPost);
  renderMyPosts();
  applyLang();

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("/sw.js").catch(function () {});
    });
  }
})();
