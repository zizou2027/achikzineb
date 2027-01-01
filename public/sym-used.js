/* تعريفات الرموز المستعملة في المنشورات والقائمة فقط (5 رموز) حتى تظهر دون تحميل لوحة السيمبول كاملة. */
(function () {
  var USED = [
  {
    "id": "rainbow-0",
    "name": "قوس قزح كامل بألوانه",
    "group": "ahzab",
    "svg": "<path d=\"M-1 43A25 25 0 0 1 49 43\" fill=\"none\" stroke=\"#ff4d4d\" stroke-width=\"3.2\"/><path d=\"M2.6000000000000014 43A21.4 21.4 0 0 1 45.4 43\" fill=\"none\" stroke=\"#ff9f1c\" stroke-width=\"3.2\"/><path d=\"M6.199999999999999 43A17.8 17.8 0 0 1 41.8 43\" fill=\"none\" stroke=\"#ffd60a\" stroke-width=\"3.2\"/><path d=\"M9.8 43A14.2 14.2 0 0 1 38.2 43\" fill=\"none\" stroke=\"#2ec4b6\" stroke-width=\"3.2\"/><path d=\"M13.4 43A10.6 10.6 0 0 1 34.6 43\" fill=\"none\" stroke=\"#3a86ff\" stroke-width=\"3.2\"/><path d=\"M17 43A7 7 0 0 1 31 43\" fill=\"none\" stroke=\"#8338ec\" stroke-width=\"3.2\"/><circle cx=\"9\" cy=\"43\" r=\"3\" fill=\"#fff\" opacity=\".9\"/><circle cx=\"39\" cy=\"43\" r=\"3\" fill=\"#fff\" opacity=\".9\"/>"
  },
  {
    "id": "qe",
    "name": "علامة الاستفهام والتعجب معا",
    "group": "ahzab",
    "svg": "<circle cx=\"16\" cy=\"24\" r=\"12.5\" fill=\"#ffd166\"/><text x=\"16\" y=\"30.5\" text-anchor=\"middle\" font-family=\"Segoe UI,Arial,sans-serif\" font-weight=\"800\" font-size=\"20\" fill=\"#1b2430\">?</text><circle cx=\"33\" cy=\"24\" r=\"11\" fill=\"#ef476f\"/><text x=\"33\" y=\"30\" text-anchor=\"middle\" font-family=\"Segoe UI,Arial,sans-serif\" font-weight=\"800\" font-size=\"19\" fill=\"#fff\">!</text>"
  },
  {
    "id": "lantern-1",
    "name": "فانوس سحري أزرق سماوي",
    "group": "ahzab",
    "svg": "<circle cx=\"24\" cy=\"25\" r=\"19\" fill=\"#4cc9f0\" opacity=\".22\"/><path d=\"M24 7c5 4 8.4 10 8.4 16.4 0 5-2.8 9.4-8.4 12.6-5.6-3.2-8.4-7.6-8.4-12.6C15.6 17 19 11 24 7z\" fill=\"#56cbf9\"/><path d=\"M24 9.5c3.2 3.4 5.4 7.6 5.4 12.2 0 3.8-1.8 7.2-5.4 9.8z\" fill=\"#bde9ff\" opacity=\".85\"/><ellipse cx=\"24\" cy=\"31\" rx=\"3.2\" ry=\"4.6\" fill=\"#ffd166\"/><ellipse cx=\"24\" cy=\"32\" rx=\"1.5\" ry=\"2.4\" fill=\"#fff3bf\"/><path d=\"M16 40h16\" stroke=\"#1b6fa8\" stroke-width=\"2\" stroke-linecap=\"round\"/>"
  },
  {
    "id": "turntable-1",
    "name": "قارئ أقراص تورنو ديسك أحمر وأسود",
    "group": "ahzab",
    "svg": "<rect x=\"5\" y=\"11\" width=\"38\" height=\"27\" rx=\"5\" fill=\"#14141a\"/><rect x=\"5\" y=\"11\" width=\"38\" height=\"6\" rx=\"3\" fill=\"#d90429\"/><circle cx=\"20\" cy=\"26\" r=\"10.4\" fill=\"#26262f\" stroke=\"#4a4a55\" stroke-width=\"1.6\"/><circle cx=\"20\" cy=\"26\" r=\"6.4\" fill=\"none\" stroke=\"#3a3a44\" stroke-width=\"1\"/><circle cx=\"20\" cy=\"26\" r=\"3.6\" fill=\"#d90429\"/><circle cx=\"20\" cy=\"26\" r=\"1\" fill=\"#fff\"/><path d=\"M35 14l-5 13\" stroke=\"#cfd3d8\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><circle cx=\"29.6\" cy=\"28.4\" r=\"2.6\" fill=\"#d90429\"/>"
  },
  {
    "id": "success",
    "name": "سيمبول النجاح خاص بالموقع",
    "group": "najah",
    "svg": "<circle cx=\"24\" cy=\"22\" r=\"18\" fill=\"#ffd166\" opacity=\".18\"/><polygon points=\"24.0,6.0 27.9,15.7 38.3,16.4 30.3,23.0 32.8,33.1 24.0,27.6 15.2,33.1 17.7,23.0 9.7,16.4 20.1,15.7\" fill=\"#f4b400\" stroke=\"#b98700\" stroke-width=\"1.2\"/><polygon points=\"24.0,12.6 26.2,17.9 32.0,18.4 27.6,22.2 28.9,27.8 24.0,24.8 19.1,27.8 20.4,22.2 16.0,18.4 21.8,17.9\" fill=\"#fff3bf\"/><path d=\"M8 30c2 6 7 10 13 12M40 30c-2 6-7 10-13 12\" fill=\"none\" stroke=\"#2a9d8f\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M30 8l1.6 3.4 3.6.4-2.6 2.4.7 3.6-3.3-1.8-3.3 1.8.7-3.6-2.6-2.4 3.6-.4z\" fill=\"#fff\"/>"
  }
];
  window.AZ = window.AZ || {};
  window.AZ.SYM_USED = USED;
  if (!window.AZ.symSvg) {
    window.AZ.symSvg = function (id, cls) {
      var all = (window.AZ.SYMBOLS || []).concat(USED);
      for (var i = 0; i < all.length; i++) if (all[i].id === id) {
        return '<svg class="' + (cls || "sym") + '" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' + all[i].svg + "</svg>";
      }
      return "";
    };
  }
})();
