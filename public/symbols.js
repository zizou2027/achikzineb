/* لوحة السيمبول: أكثر من 100 سيمبول مرسوم بالكود SVG بأسلوب الموقع. تُحمَّل فقط عند فتح اللوحة. */
(function () {
  function starPts(cx, cy, R, r, n) {
    var p = [];
    for (var i = 0; i < n * 2; i++) {
      var a = -Math.PI / 2 + (i * Math.PI) / n;
      var rad = i % 2 ? r : R;
      p.push((cx + Math.cos(a) * rad).toFixed(1) + "," + (cy + Math.sin(a) * rad).toFixed(1));
    }
    return p.join(" ");
  }
  function arc(cx, cy, r, col, w) {
    return '<path d="M' + (cx - r) + " " + cy + "A" + r + " " + r + " 0 0 1 " + (cx + r) + " " + cy + '" fill="none" stroke="' + col + '" stroke-width="' + (w || 2.7) + '"/>';
  }
  function txt(x, y, s, size, fill, weight) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-weight="' + (weight || 800) + '" font-size="' + size + '" fill="' + fill + '">' + s + "</text>";
  }

  /* الرسمات الأساسية */
  var D = {};

  D.rainbow = function (full) {
    var cols = full
      ? ["#ff4d4d", "#ff9f1c", "#ffd60a", "#2ec4b6", "#3a86ff", "#8338ec"]
      : ["#ff4d4d", "#ffd60a", "#2ec4b6", "#3a86ff"];
    var out = "";
    var r = full ? 25 : 22;
    for (var i = 0; i < cols.length; i++) out += arc(24, 43, r - i * (full ? 3.6 : 5), cols[i], full ? 3.2 : 4);
    if (full) out += '<circle cx="9" cy="43" r="3" fill="#fff" opacity=".9"/><circle cx="39" cy="43" r="3" fill="#fff" opacity=".9"/>';
    return out;
  };
  D.qe = function () {
    return '<circle cx="16" cy="24" r="12.5" fill="#ffd166"/>' + txt(16, 30.5, "?", 20, "#1b2430") +
      '<circle cx="33" cy="24" r="11" fill="#ef476f"/>' + txt(33, 30, "!", 19, "#fff");
  };
  D.lantern = function () {
    return '<circle cx="24" cy="25" r="19" fill="#4cc9f0" opacity=".22"/>' +
      '<path d="M24 7c5 4 8.4 10 8.4 16.4 0 5-2.8 9.4-8.4 12.6-5.6-3.2-8.4-7.6-8.4-12.6C15.6 17 19 11 24 7z" fill="#56cbf9"/>' +
      '<path d="M24 9.5c3.2 3.4 5.4 7.6 5.4 12.2 0 3.8-1.8 7.2-5.4 9.8z" fill="#bde9ff" opacity=".85"/>' +
      '<ellipse cx="24" cy="31" rx="3.2" ry="4.6" fill="#ffd166"/><ellipse cx="24" cy="32" rx="1.5" ry="2.4" fill="#fff3bf"/>' +
      '<path d="M16 40h16" stroke="#1b6fa8" stroke-width="2" stroke-linecap="round"/>';
  };
  D.turntable = function () {
    return '<rect x="5" y="11" width="38" height="27" rx="5" fill="#14141a"/>' +
      '<rect x="5" y="11" width="38" height="6" rx="3" fill="#d90429"/>' +
      '<circle cx="20" cy="26" r="10.4" fill="#26262f" stroke="#4a4a55" stroke-width="1.6"/>' +
      '<circle cx="20" cy="26" r="6.4" fill="none" stroke="#3a3a44" stroke-width="1"/><circle cx="20" cy="26" r="3.6" fill="#d90429"/><circle cx="20" cy="26" r="1" fill="#fff"/>' +
      '<path d="M35 14l-5 13" stroke="#cfd3d8" stroke-width="2.4" stroke-linecap="round"/><circle cx="29.6" cy="28.4" r="2.6" fill="#d90429"/>';
  };
  D.dove = function () {
    return '<path d="M9 27c5-1 8-4 11-8 4-5 12-6 15-1l8-4-3 7c-1 6-6 11-13 12-6 1-11-1-14-4z" fill="#ffffff" stroke="#9fb3c8" stroke-width="1.5"/>' +
      '<path d="M18 20c4 1 7 4 8 8" fill="none" stroke="#c3d3e2" stroke-width="1.6"/>' +
      '<circle cx="32" cy="21" r="1.3" fill="#1b2430"/><path d="M40 22l4-1-3 3z" fill="#e09f3e"/>' +
      '<path d="M12 35c4 3 10 4 15 2" fill="none" stroke="#2a9d8f" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M14 34c1 2 2 3 3 4M18 37c1 2 2 3 2 4" fill="none" stroke="#2a9d8f" stroke-width="1.8" stroke-linecap="round"/>';
  };

  var RAW = [];
  function add(id, name, group, body, badge) { RAW.push({ id: id, name: name, group: group, svg: body, _badge: badge }); }

  /* ===== أحزاب: سيمبولات الأحزاب الخاصة بالموقع (مرقمة كما في المنشور) ===== */
  add("rainbow-0", "قوس قزح خاص بالموقع", "ahzab", D.rainbow(true));
  for (var i = 1; i <= 16; i++) add("rainbow-" + i, "قوس قزح " + i, "ahzab", D.rainbow(true), i);
  add("qe", "علامة الاستفهام والتعجب", "ahzab", D.qe());
  for (i = 1; i <= 11; i++) add("qe-" + i, "استفهام وتعجب " + i, "ahzab", D.qe(), i);
  for (i = 1; i <= 11; i++) add("lantern-" + i, "الفانوس السحري " + i, "ahzab", D.lantern(), i);
  for (i = 1; i <= 8; i++) add("turntable-" + i, "قارئ الأسطوانات " + i, "ahzab", D.turntable(), i);
  add("dove", "حمامة السلام", "ahzab", D.dove());
  for (i = 7; i <= 8; i++) {
    add("combo-" + i, "الفانوس السحري وقارئ الأسطوانات " + i, "ahzab",
      '<g transform="translate(0 2) scale(.66)">' + D.lantern() + '</g><g transform="translate(22 22) scale(.6)">' + D.turntable() + "</g>", i);
  }

  /* ===== نجاح ===== */
  add("success", "سيمبول النجاح خاص بالموقع", "najah",
    '<circle cx="24" cy="22" r="18" fill="#ffd166" opacity=".18"/>' +
    '<polygon points="' + starPts(24, 21, 15, 6.6, 5) + '" fill="#f4b400" stroke="#b98700" stroke-width="1.2"/>' +
    '<polygon points="' + starPts(24, 21, 8.4, 3.8, 5) + '" fill="#fff3bf"/>' +
    '<path d="M8 30c2 6 7 10 13 12M40 30c-2 6-7 10-13 12" fill="none" stroke="#2a9d8f" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M30 8l1.6 3.4 3.6.4-2.6 2.4.7 3.6-3.3-1.8-3.3 1.8.7-3.6-2.6-2.4 3.6-.4z" fill="#fff"/>');
  add("trophy", "كأس الفوز", "najah",
    '<path d="M15 9h18v9a9 9 0 0 1-18 0z" fill="#f4b400"/><path d="M15 11H9c0 6 2 9 7 10M33 11h6c0 6-2 9-7 10" fill="none" stroke="#f4b400" stroke-width="2.6"/>' +
    '<rect x="21" y="26" width="6" height="7" fill="#d99a00"/><rect x="15" y="33" width="18" height="5" rx="2.4" fill="#b98700"/>' +
    '<polygon points="' + starPts(24, 14, 5, 2.2, 5) + '" fill="#fff8dc"/>');
  add("medal", "وسام", "najah",
    '<path d="M16 7l8 15-5 3L11 10z" fill="#3a86ff"/><path d="M32 7l-8 15 5 3 8-15z" fill="#ef476f"/>' +
    '<circle cx="24" cy="29" r="11" fill="#f4b400" stroke="#b98700" stroke-width="1.6"/><polygon points="' + starPts(24, 29, 6.6, 3, 5) + '" fill="#fff8dc"/>');

  /* ===== سياسة ===== */
  add("ballot", "صندوق الاقتراع", "siyasa",
    '<rect x="9" y="20" width="30" height="20" rx="3" fill="#0e2f55"/><rect x="19" y="23" width="10" height="3" rx="1.5" fill="#0a2240"/>' +
    '<rect x="18" y="7" width="12" height="14" rx="1.5" fill="#fff" stroke="#9fb3c8" stroke-width="1.5"/><path d="M21 11h6M21 15h6" stroke="#9fb3c8" stroke-width="1.6"/>' +
    '<path d="M24 29v8M20 37h8" stroke="#c8a233" stroke-width="2.4" stroke-linecap="round"/>');
  add("flag", "علم", "siyasa",
    '<path d="M12 8v32" stroke="#6b7280" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path d="M14 10h24l-6 8 6 8H14z" fill="#c8102e"/><path d="M14 10h8v16h-8z" fill="#0e2f55"/>');

  /* ===== تاج ===== */
  add("crown", "تاج ملكي", "taj",
    '<path d="M8 34l-2-18 10 7 8-12 8 12 10-7-2 18z" fill="#f4b400" stroke="#b98700" stroke-width="1.4" stroke-linejoin="round"/>' +
    '<rect x="8" y="34" width="32" height="5" rx="2" fill="#d99a00"/><circle cx="8" cy="15" r="2.6" fill="#ef476f"/><circle cx="24" cy="9" r="2.8" fill="#3a86ff"/><circle cx="40" cy="15" r="2.6" fill="#2a9d8f"/>' +
    '<circle cx="18" cy="37" r="1.6" fill="#fff3bf"/><circle cx="24" cy="37" r="1.6" fill="#fff3bf"/><circle cx="30" cy="37" r="1.6" fill="#fff3bf"/>');
  add("tiara", "تاج ألماس", "taj",
    '<path d="M8 34c4-10 8-16 16-20 8 4 12 10 16 20z" fill="#cfe8ff" stroke="#7fb3e0" stroke-width="1.4"/>' +
    '<circle cx="24" cy="17" r="3.4" fill="#fff"/><circle cx="16" cy="28" r="2.2" fill="#7fb3e0"/><circle cx="32" cy="28" r="2.2" fill="#7fb3e0"/><circle cx="24" cy="27" r="2.6" fill="#bde0fe"/>' +
    '<rect x="8" y="34" width="32" height="5" rx="2.4" fill="#9ec9ec"/>');

  /* ===== طبيعة & طقس ===== */
  add("sun", "شمس", "tabia",
    '<circle cx="24" cy="24" r="9" fill="#ffd166"/><g stroke="#ffb703" stroke-width="3" stroke-linecap="round"><path d="M24 6v5M24 37v5M6 24h5M37 24h5M11 11l3.6 3.6M33.4 33.4L37 37M37 11l-3.6 3.6M14.6 33.4L11 37"/></g>');
  add("mountain", "جبل", "tabia",
    '<path d="M4 38l12-20 8 11 6-8 14 17z" fill="#2a9d8f"/><path d="M16 18l5 8-5 3-4-3z" fill="#fff"/><path d="M30 21l4 6-4 2-3-3z" fill="#e9f5f3"/>' +
    '<circle cx="37" cy="12" r="5" fill="#ffd166"/>');
  add("wave", "موجة", "tabia",
    '<path d="M4 20c5-6 10-6 15 0s10 6 15 0 6-4 10-1" fill="none" stroke="#3a86ff" stroke-width="3.4" stroke-linecap="round"/>' +
    '<path d="M4 30c5-6 10-6 15 0s10 6 15 0 6-4 10-1" fill="none" stroke="#56cbf9" stroke-width="3.4" stroke-linecap="round"/>' +
    '<path d="M4 40c5-6 10-6 15 0s10 6 15 0 6-4 10-1" fill="none" stroke="#bde0fe" stroke-width="3.4" stroke-linecap="round"/>');
  add("rain", "مطر", "taqs",
    '<path d="M13 29a7 7 0 0 1 1-14 9.4 9.4 0 0 1 18-2 7.4 7.4 0 0 1 2 14.4z" fill="#9fb3c8"/>' +
    '<g stroke="#3a86ff" stroke-width="2.8" stroke-linecap="round"><path d="M16 34l-2 6M24 34l-2 6M32 34l-2 6"/></g>');
  add("snow", "ثلج", "taqs", '<g stroke="#56cbf9" stroke-width="2.6" stroke-linecap="round"><path d="M24 6v36M8 15l32 18M40 15L8 33"/><path d="M19 9l5 4 5-4M19 39l5-4 5 4"/></g><circle cx="24" cy="24" r="3.4" fill="#bde0fe"/>');
  add("bolt", "برق", "taqs", '<path d="M28 5L12 26h9l-3 17 20-24h-9z" fill="#ffd166" stroke="#f4a900" stroke-width="1.4"/><path d="M20 27h9l-4 8z" fill="#fff3bf" opacity=".7"/>');

  /* ===== دين ===== */
  add("crescent", "هلال ونجمة", "din",
    '<path d="M30 8a17 17 0 1 0 0 32 13.6 13.6 0 1 1 0-32z" fill="#f4b400"/><polygon points="' + starPts(33, 24, 7.6, 3.2, 5) + '" fill="#f4b400"/>');
  add("dome", "قبة", "din",
    '<path d="M10 34c0-9 6-15 14-19 8 4 14 10 14 19z" fill="#2a9d8f"/><rect x="10" y="34" width="28" height="7" rx="1.6" fill="#1f7a70"/>' +
    '<path d="M24 15V8" stroke="#c8a233" stroke-width="2.2"/><circle cx="24" cy="6.4" r="2" fill="#c8a233"/><path d="M20 41v-6a4 4 0 0 1 8 0v6z" fill="#0e2f55"/>');
  add("tasbih", "مسبحة", "din",
    '<g fill="#2a9d8f"><circle cx="12" cy="20" r="3"/><circle cx="16" cy="14" r="3"/><circle cx="22" cy="11" r="3"/><circle cx="28" cy="12" r="3"/><circle cx="34" cy="16" r="3"/><circle cx="37" cy="22" r="3"/><circle cx="33" cy="28" r="3"/><circle cx="27" cy="30" r="3"/><circle cx="21" cy="29" r="3"/><circle cx="16" cy="26" r="3"/></g>' +
    '<path d="M27 30l3 8" stroke="#c8a233" stroke-width="2.2" stroke-linecap="round"/><circle cx="31" cy="40" r="4" fill="#c8a233"/>');

  /* ===== ثقافة & كتب ===== */
  add("palette", "لوحة فنان", "thaqafa",
    '<path d="M24 8c-9 0-16 6-16 15 0 9 7 15 15 15 3 0 4-2 3.4-4-.8-3 1-5 4-5h3c4 0 6.6-2.6 6.6-7C40 14 33 8 24 8z" fill="#f2e2c4" stroke="#b98700" stroke-width="1.4"/>' +
    '<circle cx="16" cy="18" r="3" fill="#ef476f"/><circle cx="25" cy="14" r="3" fill="#3a86ff"/><circle cx="33" cy="19" r="3" fill="#2a9d8f"/><circle cx="14" cy="27" r="3" fill="#f4b400"/>');
  add("theatre", "قناع مسرح", "thaqafa",
    '<path d="M8 12h15v12a7.5 7.5 0 0 1-15 0z" fill="#3a86ff"/><path d="M25 22h15v12a7.5 7.5 0 0 1-15 0z" fill="#f4b400"/>' +
    '<circle cx="13" cy="19" r="1.8" fill="#fff"/><circle cx="18" cy="19" r="1.8" fill="#fff"/><path d="M12 26c2 2.4 5 2.4 7 0" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>' +
    '<circle cx="29" cy="29" r="1.8" fill="#7a4b00"/><circle cx="34" cy="29" r="1.8" fill="#7a4b00"/><path d="M28 35c2 1.6 5 1.6 7 0" fill="none" stroke="#7a4b00" stroke-width="1.8" stroke-linecap="round"/>');
  add("bookopen", "كتاب مفتوح", "kutub",
    '<path d="M24 13c-5-3-11-3-17-2v25c6-1 12-1 17 2 5-3 11-3 17-2V11c-6-1-12-1-17 2z" fill="#fff" stroke="#0e2f55" stroke-width="2"/>' +
    '<path d="M24 13v25" stroke="#0e2f55" stroke-width="1.8"/><path d="M11 18c3-.4 6-.3 9 .6M11 23c3-.4 6-.3 9 .6M11 28c3-.4 6-.3 9 .6M28 18.6c3-.9 6-1 9-.6M28 23.6c3-.9 6-1 9-.6M28 28.6c3-.9 6-1 9-.6" fill="none" stroke="#9fb3c8" stroke-width="1.4"/>');
  add("bookshelf", "رف كتب", "kutub",
    '<rect x="8" y="34" width="32" height="4" rx="1.4" fill="#8d6e63"/><rect x="10" y="12" width="6" height="22" rx="1.4" fill="#ef476f"/><rect x="17" y="9" width="5" height="25" rx="1.4" fill="#3a86ff"/><rect x="23" y="14" width="6" height="20" rx="1.4" fill="#f4b400"/><rect x="30" y="11" width="5" height="23" rx="1.4" fill="#2a9d8f"/><path d="M37 13l4 20" stroke="#8d6e63" stroke-width="4" stroke-linecap="round"/>');

  /* ===== مهن & أدوات ===== */
  add("briefcase", "حقيبة عمل", "mihan",
    '<rect x="7" y="15" width="34" height="23" rx="4" fill="#0e2f55"/><path d="M18 15v-3a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3" fill="none" stroke="#0e2f55" stroke-width="3"/>' +
    '<rect x="7" y="24" width="34" height="3" fill="#c8a233"/><rect x="21" y="22.6" width="6" height="6" rx="1.4" fill="#c8a233"/>');
  add("helmet", "خوذة مهندس", "mihan",
    '<path d="M9 30c0-9 7-15 15-15s15 6 15 15z" fill="#f4b400"/><rect x="6" y="30" width="36" height="5" rx="2.4" fill="#e09f00"/>' +
    '<path d="M24 15v15" stroke="#e09f00" stroke-width="2"/><path d="M18 19c2-2 5-2.6 8-2.2" fill="none" stroke="#fff8dc" stroke-width="2" stroke-linecap="round"/>');
  add("wrench", "مفتاح ربط", "adawat",
    '<path d="M33 8a8 8 0 0 0-7 12L11 35a4 4 0 1 0 6 6l15-15a8 8 0 0 0 9-11l-5 5-5-1-1-5z" fill="#9ca3af" stroke="#6b7280" stroke-width="1.4"/>');
  add("gear", "ترس", "adawat",
    '<g fill="#0e2f55"><circle cx="24" cy="24" r="11"/><rect x="21.6" y="6" width="4.8" height="9" rx="1.6"/><rect x="21.6" y="33" width="4.8" height="9" rx="1.6"/><rect x="6" y="21.6" width="9" height="4.8" rx="1.6"/><rect x="33" y="21.6" width="9" height="4.8" rx="1.6"/></g>' +
    '<circle cx="24" cy="24" r="5" fill="#c8a233"/>');

  /* ===== تغذية & صحة ===== */
  add("apple", "تفاحة", "taghdiya",
    '<path d="M24 15c4-3 11-2 12 6 1 8-4 18-9 18-2 0-2-1-3-1s-1 1-3 1c-5 0-10-10-9-18 1-8 8-9 12-6z" fill="#e63946"/>' +
    '<path d="M24 15c0-4 2-7 6-8-1 4-2 6-6 8z" fill="#2a9d8f"/><path d="M20 19c-2 2-3 5-2 8" fill="none" stroke="#ffb3b8" stroke-width="2" stroke-linecap="round"/>');
  add("carrot", "جزر", "taghdiya",
    '<path d="M14 30c6-12 14-17 24-19-1 10-6 18-18 24-2 1-4-1-6-5z" fill="#f77f00"/><path d="M34 10c1-4 4-6 8-6-1 4-3 7-8 8zM32 11c-3-2-4-4-4-7 3 1 5 3 6 6z" fill="#2a9d8f"/>' +
    '<path d="M22 27l4 4M26 22l3 3M19 32l3 3" stroke="#c95f00" stroke-width="1.6"/>');
  add("honey", "جرة عسل", "taghdiya",
    '<rect x="13" y="16" width="22" height="24" rx="6" fill="#ffb703"/><rect x="15" y="11" width="18" height="6" rx="2.4" fill="#8d6e63"/><path d="M13 26c6 2 16 2 22 0v4H13z" fill="#e09f00"/>' +
    '<path d="M24 28c2 3 3 5 3 6.4a3 3 0 0 1-6 0c0-1.4 1-3.4 3-6.4z" fill="#fff3bf"/>');
  add("pulse", "نبض القلب", "sihha",
    '<path d="M24 39S8 29.6 8 19.6C8 14 12 10 17 10c3 0 5.4 1.6 7 4 1.6-2.4 4-4 7-4 5 0 9 4 9 9.6C40 29.6 24 39 24 39z" fill="#ef476f"/>' +
    '<path d="M12 24h6l2.4-5 3.4 9 2.6-4H36" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>');
  add("pill", "كبسولة", "sihha",
    '<g transform="rotate(-40 24 24)"><rect x="8" y="17" width="32" height="14" rx="7" fill="#f8f9fa" stroke="#9fb3c8" stroke-width="1.6"/><path d="M24 17h9a7 7 0 0 1 0 14h-9z" fill="#3a86ff"/></g>');

  /* ===== رياضة & موسيقى ===== */
  add("football", "كرة قدم", "riyada",
    '<circle cx="24" cy="24" r="16" fill="#fff" stroke="#1b2430" stroke-width="2"/><polygon points="' + starPts(24, 24, 7, 3.4, 5) + '" fill="#1b2430"/><path d="M24 8v9M9 19l7 2M39 19l-7 2M14 36l5-7M34 36l-5-7" stroke="#1b2430" stroke-width="1.8"/>');
  add("dumbbell", "دمبل", "riyada",
    '<g fill="#0e2f55"><rect x="18" y="21" width="12" height="6" rx="2"/><rect x="11" y="14" width="7" height="20" rx="3"/><rect x="30" y="14" width="7" height="20" rx="3"/><rect x="5" y="18" width="5" height="12" rx="2.4"/><rect x="38" y="18" width="5" height="12" rx="2.4"/></g>');
  add("musicnote", "نوتة", "musiqa",
    '<path d="M20 10l18-4v6l-18 4z" fill="#8338ec"/><rect x="16" y="12" width="4" height="26" rx="2" fill="#8338ec"/><rect x="34" y="8" width="4" height="26" rx="2" fill="#8338ec"/>' +
    '<ellipse cx="13" cy="38" rx="6" ry="4.6" fill="#8338ec"/><ellipse cx="31" cy="34" rx="6" ry="4.6" fill="#8338ec"/>');
  add("headphones", "سماعات", "musiqa",
    '<path d="M10 30v-6a14 14 0 0 1 28 0v6" fill="none" stroke="#0e2f55" stroke-width="4"/><rect x="6" y="27" width="9" height="14" rx="4" fill="#ef476f"/><rect x="33" y="27" width="9" height="14" rx="4" fill="#ef476f"/>');

  /* ===== سينما & مسلسلات ===== */
  add("clapper", "كلاكيت", "cinema",
    '<rect x="7" y="20" width="34" height="20" rx="3" fill="#1b2430"/><path d="M8 12l33 5-1.4 6L7 18z" fill="#fff" stroke="#1b2430" stroke-width="1.6"/>' +
    '<path d="M14 13l4 7M22 14l4 7M30 16l4 7" stroke="#1b2430" stroke-width="3"/><path d="M14 28h20M14 33h12" stroke="#c8a233" stroke-width="2.4" stroke-linecap="round"/>');
  add("filmreel", "بكرة فيلم", "cinema",
    '<circle cx="24" cy="24" r="16" fill="#1b2430"/><circle cx="24" cy="24" r="4" fill="#c8a233"/><g fill="#e9ecef"><circle cx="24" cy="13" r="4"/><circle cx="33" cy="29" r="4"/><circle cx="15" cy="29" r="4"/></g>');
  add("tv", "تلفاز", "musalsalat",
    '<rect x="6" y="12" width="36" height="24" rx="4" fill="#0e2f55"/><rect x="10" y="16" width="28" height="16" rx="2" fill="#56cbf9"/><path d="M21 20l8 4-8 4z" fill="#fff"/><path d="M16 40h16" stroke="#0e2f55" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M18 9l6 4 6-4" fill="none" stroke="#0e2f55" stroke-width="2.4"/>');
  add("remote", "جهاز تحكم", "musalsalat",
    '<rect x="15" y="6" width="18" height="36" rx="7" fill="#1b2430"/><circle cx="24" cy="16" r="4" fill="#ef476f"/><g fill="#9fb3c8"><circle cx="20" cy="26" r="1.8"/><circle cx="28" cy="26" r="1.8"/><circle cx="20" cy="31" r="1.8"/><circle cx="28" cy="31" r="1.8"/><circle cx="24" cy="36" r="1.8"/></g>');

  /* ===== لغات & مشاعر & وجوه ===== */
  add("lang-a", "حرف A", "lughat",
    '<circle cx="24" cy="24" r="16" fill="#3a86ff"/>' + txt(24, 32, "A", 22, "#fff") + '<path d="M8 34c6 3 14 3 20 0" fill="none" stroke="#bde0fe" stroke-width="2"/>');
  add("lang-dad", "حرف الضاد", "lughat",
    '<circle cx="24" cy="24" r="16" fill="#2a9d8f"/>' + txt(24, 32, "ض", 24, "#fff"));
  add("joy", "فرح", "mashair",
    '<circle cx="24" cy="24" r="16" fill="#ffd166"/>' + '<circle cx="18" cy="20" r="2.2" fill="#1b2430"/><circle cx="30" cy="20" r="2.2" fill="#1b2430"/><path d="M14 27c3 7 17 7 20 0z" fill="#1b2430"/><path d="M15 28c3 4 15 4 18 0z" fill="#fff"/>');
  add("sad", "حزن", "mashair",
    '<circle cx="24" cy="24" r="16" fill="#9fb3c8"/><circle cx="18" cy="20" r="2.2" fill="#1b2430"/><circle cx="30" cy="20" r="2.2" fill="#1b2430"/><path d="M15 33c3-6 15-6 18 0" fill="none" stroke="#1b2430" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path d="M31 24c1.6 2.4 2.6 4 2.6 5.4a2.6 2.6 0 0 1-5.2 0c0-1.4 1-3 2.6-5.4z" fill="#3a86ff"/>');
  add("smile", "وجه مبتسم", "wujuh",
    '<circle cx="24" cy="24" r="17" fill="#ffe066"/><circle cx="18" cy="20" r="2.4" fill="#5c4300"/><circle cx="30" cy="20" r="2.4" fill="#5c4300"/><path d="M15 28c3 5 15 5 18 0" fill="none" stroke="#5c4300" stroke-width="2.8" stroke-linecap="round"/>');
  add("surprised", "وجه متفاجئ", "wujuh",
    '<circle cx="24" cy="24" r="17" fill="#ffe066"/><circle cx="18" cy="19" r="3" fill="#fff" stroke="#5c4300" stroke-width="1.6"/><circle cx="30" cy="19" r="3" fill="#fff" stroke="#5c4300" stroke-width="1.6"/><circle cx="18" cy="19" r="1.2" fill="#5c4300"/><circle cx="30" cy="19" r="1.2" fill="#5c4300"/><ellipse cx="24" cy="31" rx="4" ry="5" fill="#5c4300"/><ellipse cx="24" cy="32.4" rx="2" ry="2.6" fill="#ef476f"/>');
  add("wink", "وجه غامز", "wujuh",
    '<circle cx="24" cy="24" r="17" fill="#ffe066"/><circle cx="18" cy="20" r="2.4" fill="#5c4300"/><path d="M26 20h7" stroke="#5c4300" stroke-width="2.6" stroke-linecap="round"/><path d="M15 28c3 6 15 6 18 0" fill="none" stroke="#5c4300" stroke-width="2.8" stroke-linecap="round"/><path d="M9 14c3-3 6-3 8-1" fill="none" stroke="#5c4300" stroke-width="2" stroke-linecap="round"/>');

  /* ===== قلب & حب ===== */
  add("heart", "قلب أحمر", "qalb",
    '<path d="M24 40S7 30 7 19.6C7 13.6 11.4 9 17 9c3 0 5.4 1.6 7 4 1.6-2.4 4-4 7-4 5.6 0 10 4.6 10 10.6C41 30 24 40 24 40z" fill="#e63946"/><path d="M13 19c0-3 2-5.4 5-6" fill="none" stroke="#ffb3b8" stroke-width="2.4" stroke-linecap="round"/>');
  add("heartbroken", "قلب مكسور", "qalb",
    '<path d="M24 40S7 30 7 19.6C7 13.6 11.4 9 17 9c3 0 5.4 1.6 7 4 1.6-2.4 4-4 7-4 5.6 0 10 4.6 10 10.6C41 30 24 40 24 40z" fill="#8d99ae"/>' +
    '<path d="M24 13l-4 8 7 4-5 7 2 6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/>');
  add("loveletter", "رسالة حب", "hob",
    '<rect x="8" y="14" width="32" height="22" rx="3" fill="#fff" stroke="#e63946" stroke-width="2"/><path d="M8 16l16 12 16-12" fill="none" stroke="#e63946" stroke-width="2.2"/>' +
    '<path d="M24 28s-5-3-5-6a2.8 2.8 0 0 1 5-1.6A2.8 2.8 0 0 1 29 22c0 3-5 6-5 6z" fill="#e63946"/>');
  add("rose", "وردة", "hob",
    '<path d="M24 34V16" stroke="#2a9d8f" stroke-width="2.6" stroke-linecap="round"/><path d="M24 26c-5 0-8-2-9-6 4 0 8 2 9 6zM24 22c5 0 8-2 9-6-4 0-8 2-9 6z" fill="#2a9d8f"/>' +
    '<circle cx="24" cy="13" r="7.4" fill="#e63946"/><path d="M20 12c2-3 6-3 8 0-2 4-6 4-8 0z" fill="#ff758f"/><path d="M18 11c2 5 10 5 12 0" fill="none" stroke="#b3122b" stroke-width="1.6"/>');
  add("cupid", "سهم كيوبيد", "hob",
    '<path d="M10 38L38 10" stroke="#8d6e63" stroke-width="3" stroke-linecap="round"/><path d="M31 10h7v7" fill="none" stroke="#c8a233" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M24 24s-5.6-3.2-5.6-6.6A3.2 3.2 0 0 1 24 15.4a3.2 3.2 0 0 1 5.6 2c0 3.4-5.6 6.6-5.6 6.6z" fill="#e63946" transform="rotate(42 24 20)"/>' +
    '<path d="M10 38l4-1.4-2.6-2.6z" fill="#e63946"/>');

  /* ===== حيوانات & نبات ===== */
  add("cat", "قطة", "hayawanat",
    '<path d="M12 28l-3-12 9 5h12l9-5-3 12c2 8-3 14-12 14s-14-6-12-14z" fill="#f4a261"/><circle cx="19" cy="26" r="2" fill="#1b2430"/><circle cx="29" cy="26" r="2" fill="#1b2430"/><path d="M22 31h4l-2 2.6z" fill="#e76f51"/>' +
    '<path d="M13 17l3 5-5-2zM35 17l-3 5 5-2z" fill="#e76f51"/><path d="M8 28h5M35 28h5" stroke="#8d6e63" stroke-width="1.6"/>');
  add("butterfly", "فراشة", "hayawanat",
    '<path d="M24 26c-6-8-16-10-17-3-1 6 8 9 12 6-3 3-7 8-2 9 4 1 6-5 7-8 1 3 3 9 7 8 5-1 1-6-2-9 4 3 13 0 12-6-1-7-11-5-17 3z" fill="#8338ec"/>' +
    '<circle cx="19" cy="22" r="2.6" fill="#ffd166"/><circle cx="29" cy="22" r="2.6" fill="#ffd166"/><path d="M24 22v18" stroke="#1b2430" stroke-width="2"/><path d="M24 22l-4-8M24 22l4-8" stroke="#1b2430" stroke-width="1.6"/>');
  add("horse", "حصان", "hayawanat",
    '<path d="M14 40c0-10 3-15 8-19l-3-9 7 5 4-1 9-8-2 9c4 3 5 7 5 11l-4 12h-6l1-9-7 3-3 6z" fill="#fff" stroke="#9fb3c8" stroke-width="1.6"/>' +
    '<circle cx="32" cy="15.4" r="1.6" fill="#1b2430"/><path d="M22 22c4-2 8-2 12 0" fill="none" stroke="#c8a233" stroke-width="2"/>');
  add("flower", "زهرة", "nabat",
    '<g fill="#ef476f"><ellipse cx="24" cy="12" rx="5" ry="7"/><ellipse cx="24" cy="34" rx="5" ry="7"/><ellipse cx="13" cy="23" rx="7" ry="5"/><ellipse cx="35" cy="23" rx="7" ry="5"/></g>' +
    '<circle cx="24" cy="23" r="5.4" fill="#ffd166"/><path d="M24 28v13" stroke="#2a9d8f" stroke-width="2.6"/><path d="M24 34c-4 0-6-2-7-4 4 0 6 1 7 4z" fill="#2a9d8f"/>');
  add("cactus", "صبار", "nabat",
    '<rect x="17" y="14" width="14" height="28" rx="7" fill="#2a9d8f"/><path d="M17 26h-5a4 4 0 0 1-4-4v-4" fill="none" stroke="#2a9d8f" stroke-width="4.6" stroke-linecap="round"/><path d="M31 22h5a4 4 0 0 0 4-4v-3" fill="none" stroke="#2a9d8f" stroke-width="4.6" stroke-linecap="round"/>' +
    '<circle cx="24" cy="12" r="4" fill="#ef476f"/>');

  /* ===== سفر & أماكن ===== */
  add("plane", "طائرة", "safar",
    '<path d="M6 26l36-16-9 34-11-11-7 6 1-9z" fill="#3a86ff"/><path d="M42 10L22 33" stroke="#bde0fe" stroke-width="1.6"/>');
  add("suitcase", "حقيبة سفر", "safar",
    '<rect x="8" y="16" width="32" height="24" rx="4" fill="#f77f00"/><path d="M18 16v-4a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4" fill="none" stroke="#c95f00" stroke-width="2.8"/>' +
    '<path d="M18 16v24M30 16v24" stroke="#c95f00" stroke-width="1.8"/><rect x="12" y="40" width="4" height="3" rx="1.6" fill="#1b2430"/><rect x="32" y="40" width="4" height="3" rx="1.6" fill="#1b2430"/>');
  add("compass", "بوصلة", "safar",
    '<circle cx="24" cy="24" r="17" fill="#fff" stroke="#0e2f55" stroke-width="3"/><polygon points="' + starPts(24, 24, 12, 3.6, 4) + '" fill="#ef476f"/><polygon points="24,16 27.6,24 24,24" fill="#0e2f55"/><circle cx="24" cy="24" r="2" fill="#0e2f55"/>');
  add("house", "بيت", "amakin",
    '<path d="M6 24L24 9l18 15" fill="none" stroke="#b3122b" stroke-width="3.4" stroke-linejoin="round"/><rect x="11" y="24" width="26" height="17" rx="2" fill="#f4f1ea" stroke="#0e2f55" stroke-width="2"/><rect x="21" y="30" width="6" height="11" fill="#0e2f55"/><rect x="14" y="28" width="5" height="5" fill="#56cbf9"/>');
  add("city", "مدينة", "amakin",
    '<g fill="#0e2f55"><rect x="6" y="24" width="9" height="17"/><rect x="17" y="14" width="10" height="27"/><rect x="29" y="20" width="8" height="21"/><rect x="39" y="10" width="5" height="31"/></g>' +
    '<g fill="#ffd166"><rect x="8" y="27" width="2.6" height="3"/><rect x="11" y="32" width="2.6" height="3"/><rect x="19" y="17" width="2.6" height="3"/><rect x="23" y="23" width="2.6" height="3"/><rect x="19" y="29" width="2.6" height="3"/><rect x="31" y="23" width="2.6" height="3"/><rect x="33" y="30" width="2.6" height="3"/><rect x="40.6" y="13" width="2.6" height="3"/><rect x="40.6" y="21" width="2.6" height="3"/></g>');

  /* ===== تكنولوجيا & مال & أسهم ===== */
  add("robot", "روبوت", "tech",
    '<rect x="11" y="15" width="26" height="22" rx="6" fill="#9fb3c8"/><circle cx="19" cy="25" r="3" fill="#0e2f55"/><circle cx="29" cy="25" r="3" fill="#0e2f55"/><circle cx="19" cy="24.2" r="1" fill="#56cbf9"/><circle cx="29" cy="24.2" r="1" fill="#56cbf9"/>' +
    '<path d="M19 32h10" stroke="#0e2f55" stroke-width="2.4" stroke-linecap="round"/><path d="M24 15V9" stroke="#0e2f55" stroke-width="2.4"/><circle cx="24" cy="7.4" r="2.8" fill="#ef476f"/><rect x="6" y="21" width="4" height="9" rx="2" fill="#0e2f55"/><rect x="38" y="21" width="4" height="9" rx="2" fill="#0e2f55"/>');
  add("wifi", "واي فاي", "tech",
    '<g fill="none" stroke="#3a86ff" stroke-width="4" stroke-linecap="round"><path d="M9 21c8-8 22-8 30 0"/><path d="M15 27c5-5 13-5 18 0"/><path d="M20 33c2.4-2.4 5.6-2.4 8 0"/></g><circle cx="24" cy="39" r="2.8" fill="#3a86ff"/>');
  add("moneybag", "كيس نقود", "mal",
    '<path d="M17 18c-5 3-8 8-8 13 0 7 6 11 15 11s15-4 15-11c0-5-3-10-8-13z" fill="#c8a233"/><path d="M18 18c-2-4-2-7 1-8l4 3h2l4-3c3 1 3 4 1 8z" fill="#a4821f"/>' +
    txt(24, 36, "$", 18, "#fff8dc"));
  add("piggy", "حصالة", "mal",
    '<ellipse cx="23" cy="27" rx="14" ry="11" fill="#ffb3c6"/><path d="M13 20l-3-4 5 1zM30 17c3-2 5-3 8-3-1 3-3 5-5 6z" fill="#ff8fab"/><rect x="14" y="16" width="9" height="2.6" rx="1.3" fill="#8d3b4e"/>' +
    '<circle cx="32" cy="25" r="1.8" fill="#1b2430"/><rect x="15" y="36" width="5" height="5" rx="2" fill="#ff8fab"/><rect x="27" y="36" width="5" height="5" rx="2" fill="#ff8fab"/><ellipse cx="37" cy="28" rx="3" ry="2.4" fill="#ff8fab"/>');
  add("arrowup", "سهم صاعد", "ashum",
    '<path d="M8 36l9-12 7 5 14-17" fill="none" stroke="#2a9d8f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M30 12h9v9" fill="none" stroke="#2a9d8f" stroke-width="4" stroke-linecap="round"/><path d="M8 41h32" stroke="#9fb3c8" stroke-width="2"/>');
  add("piechart", "مخطط دائري", "ashum",
    '<circle cx="24" cy="24" r="16" fill="#e9ecef"/><path d="M24 24V8a16 16 0 0 1 14 8z" fill="#ef476f"/><path d="M24 24l14-8a16 16 0 0 1-6 22z" fill="#3a86ff"/><path d="M24 24l8 14a16 16 0 0 1-14-3z" fill="#f4b400"/>');

  /* ===== أشكال & أرقام & حروف ===== */
  add("star", "نجمة", "ashkal", '<polygon points="' + starPts(24, 24, 18, 7.6, 5) + '" fill="#f4b400" stroke="#b98700" stroke-width="1.6"/>');
  add("check", "علامة صح", "ashkal", '<circle cx="24" cy="24" r="17" fill="#2a9d8f"/><path d="M15 24.6l6 6 12-13" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>');
  add("circle", "دائرة", "ashkal", '<circle cx="24" cy="24" r="16" fill="none" stroke="#3a86ff" stroke-width="5"/><circle cx="24" cy="24" r="6" fill="#3a86ff"/>');
  add("diamond", "معين", "ashkal", '<polygon points="24,6 42,24 24,42 6,24" fill="#8338ec"/><polygon points="24,14 34,24 24,34 14,24" fill="#e0c3fc"/>');
  add("sparkle", "بريق", "ashkal", '<path d="M24 6l4 12 12 4-12 4-4 12-4-12-12-4 12-4z" fill="#ffd166"/><path d="M38 30l1.6 5 5 1.6-5 1.6-1.6 5-1.6-5-5-1.6 5-1.6z" fill="#fff3bf"/>');
  for (var n = 1; n <= 5; n++) {
    add("num-" + n, "رقم " + n, "arqam", '<circle cx="24" cy="24" r="17" fill="#0e2f55"/><circle cx="24" cy="24" r="13.4" fill="none" stroke="#c8a233" stroke-width="1.6"/>' + txt(24, 32, String(n), 24, "#fff"));
  }
  add("ar-dad", "ض مزخرفة", "huruf", '<circle cx="24" cy="24" r="17" fill="#b3122b"/>' + txt(24, 32, "ض", 23, "#ffd166"));
  add("ar-ain", "ع مزخرفة", "huruf", '<circle cx="24" cy="24" r="17" fill="#0e2f55"/>' + txt(24, 32, "ع", 23, "#ffd166"));
  add("ar-qaf", "ق مزخرفة", "huruf", '<circle cx="24" cy="24" r="17" fill="#2a9d8f"/>' + txt(24, 32, "ق", 23, "#fff3bf"));
  add("ar-kaf", "ك مزخرفة", "huruf", '<circle cx="24" cy="24" r="17" fill="#8338ec"/>' + txt(24, 32, "ك", 23, "#fff3bf"));
  add("ar-mim", "م مزخرفة", "huruf", '<circle cx="24" cy="24" r="17" fill="#c8a233"/>' + txt(24, 32, "م", 23, "#1b2430"));
  add("ar-nun", "ن مزخرفة", "huruf", '<circle cx="24" cy="24" r="17" fill="#ef476f"/>' + txt(24, 32, "ن", 23, "#fff"));

  var GROUPS = [
    ["ahzab", "أحزاب"], ["siyasa", "سياسة"], ["najah", "نجاح"], ["taj", "تاج"], ["tabia", "طبيعة"],
    ["taqs", "طقس"], ["din", "دين"], ["thaqafa", "ثقافة"], ["kutub", "كتب"], ["mihan", "مهن"],
    ["adawat", "أدوات"], ["taghdiya", "تغذية"], ["sihha", "صحة"], ["riyada", "رياضة"], ["musiqa", "موسيقى"],
    ["cinema", "سينما"], ["musalsalat", "مسلسلات"], ["lughat", "لغات"], ["mashair", "مشاعر"], ["wujuh", "وجوه"],
    ["qalb", "قلب"], ["hob", "حب"], ["hayawanat", "حيوانات"], ["nabat", "نبات"], ["safar", "سفر"],
    ["amakin", "أماكن"], ["tech", "تكنولوجيا"], ["mal", "مال"], ["ashum", "أسهم"], ["ashkal", "أشكال"],
    ["arqam", "أرقام"], ["huruf", "حروف مزخرفة"]
  ];

  var list = RAW.map(function (s) {
    var svg = s.svg;
    if (s._badge) {
      var t = String(s._badge);
      svg += '<circle cx="37" cy="37" r="10" fill="#0e2f55" stroke="#fff" stroke-width="1.6"/>' +
        txt(37, t.length > 1 ? 40.4 : 41.4, t, t.length > 1 ? 9.6 : 12, "#fff");
    }
    return { id: s.id, name: s.name, group: s.group, svg: svg };
  });

  window.AZ = window.AZ || {};
  window.AZ.SYM_GROUPS = GROUPS.map(function (g) { return { id: g[0], name: g[1] }; });
  window.AZ.SYMBOLS = list;
  window.AZ.symSvg = function (id, cls) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) {
      return '<svg class="' + (cls || "sym") + '" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' + list[i].svg + "</svg>";
    }
    return "";
  };
})();
