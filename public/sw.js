/* عامل الخدمة: يفتح الموقع دون إنترنت بعد أول زيارة، ولا يخزن إلا أصول الموقع نفسه */
var CACHE = "az-v8";
var CORE = ["/", "/index.html", "/styles.css", "/data.js", "/i18n.js", "/symbols.js", "/firebase-config.js", "/config.js", "/app.js", "/legal.html", "/icon-192.png", "/manifest.webmanifest", "/images/logo.jpg", "/images/government-group.jpg"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) { if (k !== CACHE) return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  /* الصور: الشبكة أولا حتى تظهر الصور الجديدة أو المعدلة فورا، ثم الذاكرة عند انقطاع الإنترنت */
  if (req.destination === "image" || /\.(jpe?g|png|webp|gif|avif|svg|ico)$/i.test(url.pathname)) {
    e.respondWith(fetch(req).then(function (res) {
      if (res && res.status === 200) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) { return hit || new Response("", { status: 504 }); });
    }));
    return;
  }
  e.respondWith(caches.match(req).then(function (hit) {
    var net = fetch(req).then(function (res) {
      if (res && res.status === 200) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return hit || (req.mode === "navigate" ? caches.match("/index.html") : new Response("", { status: 504 }));
    });
    return hit || net;
  }));
});
