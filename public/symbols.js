/* لوحة السيمبول: 100 سيمبول بالضبط، 25 نوعا × 4 أشكال مختلفة لكل نوع.
   كل شكل مرسوم بالكود SVG بأسلوب الموقع، ولكل سيمبول اسم عربي واضح للبحث.
   تُحمَّل فقط عند فتح اللوحة. */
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
  function morocStar(cx, cy, R, r, col, stroke) {
    return '<polygon points="' + starPts(cx, cy, R, r, 6) + '" fill="' + col + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.2"' : "") + "/>";
  }

  var RAW = [];
  function add(id, name, group, body) {
    var badge = null;
    var m = /-([1-9]\d*)$/.exec(id);
    if (m) badge = Number(m[1]);
    RAW.push({ id: id, name: name, group: group, svg: body, _badge: badge });
  }

  /* ===== 1. قوس قزح ===== */
  (function () {
    var g = "rainbow", n = "قوس قزح";
    var cols6 = ["#ff4d4d", "#ff9f1c", "#ffd60a", "#2ec4b6", "#3a86ff", "#8338ec"];
    var s = "";
    for (var i = 0; i < 6; i++) s += arc(24, 43, 25 - i * 3.6, cols6[i], 3.2);
    s += '<circle cx="9" cy="43" r="3" fill="#fff" opacity=".9"/><circle cx="39" cy="43" r="3" fill="#fff" opacity=".9"/>';
    add("rainbow-0", n + " كامل بألوانه", g, s);

    s = "";
    for (i = 0; i < 6; i++) s += arc(24, 42, 24 - i * 2.6, cols6[i], 2.4);
    for (i = 0; i < 6; i++) s += arc(24, 42, 15 - i * 2.2, cols6[5 - i], 2.2);
    s += '<path d="M4 42c4-4 9-4 13 0 4-4 9-4 13 0 4-4 9-4 14 0v3H4z" fill="#e9f1f8" stroke="#b8c7d9" stroke-width="1"/>';
    add("rainbow-1", n + " مزدوج فوق السحاب", g, s);

    s = "";
    for (i = 0; i < 5; i++) s += arc(20, 41, 22 - i * 3.4, cols6[i], 3.6);
    s += '<circle cx="37" cy="12" r="7" fill="#ffb703"/><g stroke="#ffb703" stroke-width="2" stroke-linecap="round"><path d="M37 2v3M37 19v3M27 12h3M44 12h3M30 5l2 2M42 17l2 2M44 5l-2 2M32 17l-2 2"/></g>';
    s += '<path d="M26 41c3-4 9-4 13 0 2-2 5-2 7 0v4H26z" fill="#eef5fb" stroke="#b8c7d9" stroke-width="1"/>';
    add("rainbow-2", n + " مع الشمس والغيم", g, s);

    s = "";
    for (i = 0; i < 4; i++) s += arc(24, 40, 20 - i * 3.6, cols6[4 - i], 3.2);
    s += '<path d="M12 40h24l-3 6H15z" fill="#4b5563"/><ellipse cx="24" cy="38" rx="12" ry="3.4" fill="#f4b400"/><circle cx="18" cy="35" r="2" fill="#ffe066"/><circle cx="24" cy="33" r="2" fill="#ffe066"/><circle cx="30" cy="35" r="2" fill="#ffe066"/>';
    s += '<path d="M6 41c0-2 2-3 4-3 1-3 7-3 8 0 3-1 5 1 5 3z" fill="#fff" stroke="#c9d6e3"/>';
    add("rainbow-3", n + " مع قدر الذهب", g, s);
  })();

  /* ===== 2. الفانوس السحري علي بابا ===== */
  (function () {
    var g = "lantern", n = "الفانوس السحري علي بابا";
    add("lantern-1", n + " الأزرق الكلاسيكي", g,
      '<circle cx="24" cy="20" r="18" fill="#4cc9f0" opacity=".2"/>' +
      '<path d="M20 10c0-3 2-5 4-5s4 2 4 5" fill="none" stroke="#c8a233" stroke-width="2"/>' +
      '<path d="M15 14h18l3 6-3 14H15l-3-14z" fill="#d9a400" stroke="#8a5e00" stroke-width="1.4"/>' +
      '<path d="M18 18h12l2 4-2 9H18l-2-9z" fill="#ffe066"/>' +
      '<path d="M24 31c2 3 3 5 3 6.4a3 3 0 0 1-6 0c0-1.4 1-3.4 3-6.4z" fill="#ff9f1c"/>' +
      '<path d="M14 40h20l-2 4H16z" fill="#b98700"/>');

    add("lantern-2", n + " الذهبي", g,
      '<ellipse cx="24" cy="24" rx="19" ry="14" fill="#ffb703" opacity=".18"/>' +
      '<path d="M7 30c6 4 11 5 17 5s11-1 17-5l-3 6H10z" fill="#f4b400" stroke="#8a5e00" stroke-width="1.3"/>' +
      '<path d="M12 30c2-8 7-12 12-12s10 4 12 12z" fill="#ffd166" stroke="#b98700" stroke-width="1.3"/>' +
      '<circle cx="24" cy="20" r="5" fill="#ff9f1c"/><circle cx="24" cy="20" r="2" fill="#fff3bf"/>' +
      '<path d="M34 27l8-4-2 5 3 2-9 1z" fill="#e09f00" stroke="#8a5e00" stroke-width="1.2"/>' +
      '<path d="M24 18l1.4 3 3.2.4-2.4 2.2.6 3.2-2.8-1.6-2.8 1.6.6-3.2-2.4-2.2 3.2-.4z" fill="#fff3bf"/>');

    add("lantern-3", n + " المزخرف بالنجمة", g,
      '<path d="M24 4v6" stroke="#c8a233" stroke-width="2"/><circle cx="24" cy="4" r="2" fill="#c8a233"/>' +
      '<path d="M14 12h20l4 7-4 18H14l-4-18z" fill="#0e2f55" stroke="#c8a233" stroke-width="1.6"/>' +
      '<path d="M17 17h14l2 5-2 11H17l-2-11z" fill="#56cbf9" opacity=".85"/>' +
      '<polygon points="' + starPts(24, 24, 6.2, 2.6, 5) + '" fill="#fff3bf"/>' +
      '<path d="M15 38h18l-2 5H17z" fill="#c8a233"/>' +
      '<path d="M10 22l-3 3M38 22l3 3" stroke="#c8a233" stroke-width="2" stroke-linecap="round"/>');

    add("lantern-4", n + " مع دخان السحر", g,
      '<path d="M8 16c2-6 6-8 10-6-2 4-1 7 2 9-4 0-7-1-9-3-1 2-2 4-3 0z" fill="#bde0fe" opacity=".75"/>' +
      '<path d="M16 30c2-9 6-14 12-14s10 5 12 14z" fill="#ffd166" stroke="#b98700" stroke-width="1.4"/>' +
      '<ellipse cx="24" cy="32" rx="16" ry="4" fill="#c8a233"/>' +
      '<path d="M20 38c0 3 8 3 8 0" fill="none" stroke="#8a5e00" stroke-width="2"/>' +
      '<circle cx="24" cy="26" r="4.6" fill="#ff9f1c"/><circle cx="22" cy="25" r="1.2" fill="#fff3bf"/>' +
      '<path d="M34 30l7 3-7 3z" fill="#e09f00"/>' +
      '<circle cx="14" cy="36" r="1.6" fill="#c8a233"/><circle cx="34" cy="37" r="1.6" fill="#c8a233"/>');
  })();

  /* ===== 3. قارئ الأسطوانات الكلاسيكي ===== */
  (function () {
    var g = "turntable", n = "قارئ الأسطوانات الكلاسيكي";
    add("turntable-1", n + " الكلاسيكي", g,
      '<rect x="5" y="11" width="38" height="27" rx="5" fill="#14141a"/>' +
      '<rect x="5" y="11" width="38" height="6" rx="3" fill="#d90429"/>' +
      '<circle cx="20" cy="26" r="10.4" fill="#26262f" stroke="#4a4a55" stroke-width="1.6"/>' +
      '<circle cx="20" cy="26" r="6.4" fill="none" stroke="#3a3a44" stroke-width="1"/><circle cx="20" cy="26" r="3.6" fill="#d90429"/><circle cx="20" cy="26" r="1" fill="#fff"/>' +
      '<path d="M35 14l-5 13" stroke="#cfd3d8" stroke-width="2.4" stroke-linecap="round"/><circle cx="29.6" cy="28.4" r="2.6" fill="#d90429"/>');

    add("turntable-2", n + " الحقيبة المحمولة", g,
      '<rect x="4" y="14" width="40" height="26" rx="3" fill="#8d6e63" stroke="#5d4037" stroke-width="1.6"/>' +
      '<rect x="8" y="18" width="32" height="18" rx="2" fill="#1b2430"/>' +
      '<path d="M19 14v-3h10v3" fill="none" stroke="#5d4037" stroke-width="2.2"/>' +
      '<circle cx="19" cy="27" r="8.4" fill="#26262f" stroke="#4a4a55"/><circle cx="19" cy="27" r="3" fill="#f4b400"/>' +
      '<path d="M32 20l-3 9" stroke="#cfd3d8" stroke-width="2" stroke-linecap="round"/><circle cx="28.6" cy="30" r="2" fill="#d90429"/>' +
      '<circle cx="8" cy="18" r="1.4" fill="#c8a233"/><circle cx="40" cy="18" r="1.4" fill="#c8a233"/>');

    add("turntable-3", n + " الفاخر بأذرع متعددة", g,
      '<rect x="6" y="10" width="36" height="30" rx="4" fill="#2b2d42"/>' +
      '<rect x="6" y="10" width="36" height="5" rx="2.5" fill="#c8a233"/>' +
      '<circle cx="20" cy="26" r="11" fill="#11131a" stroke="#5c677d" stroke-width="1.8"/>' +
      '<circle cx="20" cy="26" r="7.4" fill="none" stroke="#3a3f55" stroke-width="1.2"/>' +
      '<circle cx="20" cy="26" r="4.4" fill="#ef476f"/><circle cx="20" cy="26" r="1.4" fill="#fff"/>' +
      '<path d="M36 15l-7 14M39 20l-8 10" stroke="#e0e1dd" stroke-width="2.2" stroke-linecap="round"/>' +
      '<circle cx="29" cy="29" r="2.2" fill="#c8a233"/><rect x="37" y="33" width="5" height="5" rx="1" fill="#56cbf9"/>');

    add("turntable-4", n + " مع سماعات", g,
      '<rect x="5" y="14" width="38" height="24" rx="4" fill="#14141a"/>' +
      '<circle cx="22" cy="27" r="9" fill="#26262f" stroke="#4a4a55" stroke-width="1.4"/>' +
      '<circle cx="22" cy="27" r="5.4" fill="none" stroke="#3a3a44"/><circle cx="22" cy="27" r="2.8" fill="#3a86ff"/><circle cx="22" cy="27" r=".9" fill="#fff"/>' +
      '<path d="M35 17l-5 11" stroke="#cfd3d8" stroke-width="2.2" stroke-linecap="round"/><circle cx="30" cy="28.6" r="2.2" fill="#d90429"/>' +
      '<path d="M4 22c0-9 6-15 14-15s14 6 14 15" fill="none" stroke="#3a86ff" stroke-width="3"/>' +
      '<rect x="1.6" y="21" width="6" height="10" rx="3" fill="#3a86ff"/><rect x="28.4" y="21" width="6" height="10" rx="3" fill="#3a86ff"/>');
  })();

  /* ===== 4. علامات الاستفهام والتعجب ===== */
  (function () {
    var g = "qe", n = "علامات الاستفهام والتعجب";
    add("qe", n + " الكلاسيكية", g,
      '<circle cx="16" cy="24" r="12.5" fill="#ffd166"/>' + txt(16, 30.5, "?", 20, "#1b2430") +
      '<circle cx="33" cy="24" r="11" fill="#ef476f"/>' + txt(33, 30, "!", 19, "#fff"));

    add("qe-1", n + " سؤالان", g,
      '<circle cx="15" cy="20" r="10.5" fill="#3a86ff"/>' + txt(15, 26, "?", 18, "#fff") +
      '<circle cx="32" cy="29" r="11" fill="#ffd166"/>' + txt(32, 35.5, "?", 19, "#1b2430") +
      '<path d="M7 35c2 4 6 7 11 8" fill="none" stroke="#bde0fe" stroke-width="2" stroke-linecap="round"/>');

    add("qe-2", n + " تعجبان", g,
      '<circle cx="16" cy="20" r="10.5" fill="#ef476f"/>' + txt(16, 26, "!", 18, "#fff") +
      '<circle cx="32" cy="29" r="11" fill="#0e2f55"/>' + txt(32, 35.5, "!", 19, "#ffd166") +
      '<path d="M38 6l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffd166"/>');

    add("qe-3", n + " في فقاعتي حوار", g,
      '<path d="M4 8h25a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H15l-6 6v-6H4a0 0 0 0 1 0 0 6 6 0 0 1-0-0V14a6 6 0 0 1 0-6z" fill="#fff" stroke="#3a86ff" stroke-width="2"/>' +
      txt(18, 23, "?!", 15, "#3a86ff") +
      '<path d="M22 30h19a5 5 0 0 1 5 5v7a5 5 0 0 1-5 5h-4v5l-5-5h-10a5 5 0 0 1-5-5v-7a5 5 0 0 1 5-5z" fill="#ffd166"/>' +
      txt(37, 41, "!", 14, "#1b2430"));
  })();

  /* ===== 5. التاج والمطرقتان ===== */
  (function () {
    var g = "crown", n = "التاج والمطرقتان";
    function hammers(a, b, cx) {
      return '<g transform="translate(' + cx + ' 34)"><g transform="rotate(35)"><rect x="-12" y="-2" width="24" height="4" rx="1.5" fill="' + a + '"/><rect x="10" y="-5" width="7" height="10" rx="1.5" fill="' + b + '"/></g>' +
        '<g transform="rotate(-35)"><rect x="-12" y="-2" width="24" height="4" rx="1.5" fill="' + a + '"/><rect x="10" y="-5" width="7" height="10" rx="1.5" fill="' + b + '"/></g></g>';
    }
    add("crown-1", n + " الذهبي", g,
      '<path d="M9 20l-2-12 9 6 8-10 8 10 9-6-2 12z" fill="#f4b400" stroke="#b98700" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<rect x="9" y="20" width="30" height="5" rx="2" fill="#d99a00"/>' +
      '<circle cx="9" cy="8" r="2.2" fill="#ef476f"/><circle cx="24" cy="4" r="2.4" fill="#3a86ff"/><circle cx="39" cy="8" r="2.2" fill="#2a9d8f"/>' +
      hammers("#9ca3af", "#6b7280", 24));

    add("crown-2", n + " الفضي", g,
      '<path d="M8 20l-1-12 9 5 8-9 8 9 9-5-1 12z" fill="#cfd8e3" stroke="#7f8da3" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<rect x="8" y="20" width="32" height="5" rx="2" fill="#9fb0c6"/>' +
      '<path d="M15 22v-4M24 22v-5M33 22v-4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>' +
      hammers("#c8a233", "#8a5e00", 24));

    add("crown-3", n + " الملكي بالأحجار", g,
      '<path d="M10 21c0-8 5-13 14-15 9 2 14 7 14 15z" fill="#7c1229" stroke="#c8a233" stroke-width="1.6"/>' +
      '<path d="M10 21h28v4H10z" fill="#c8a233"/>' +
      '<circle cx="17" cy="14" r="2.4" fill="#56cbf9"/><circle cx="24" cy="10" r="2.6" fill="#fff3bf"/><circle cx="31" cy="14" r="2.4" fill="#56cbf9"/>' +
      '<path d="M24 6V2" stroke="#c8a233" stroke-width="2"/><circle cx="24" cy="2" r="1.8" fill="#c8a233"/>' +
      hammers("#e0e1dd", "#9ca3af", 24));

    add("crown-4", n + " مع مطرقة ونجمة", g,
      '<path d="M8 20l1-10 8 4 7-8 7 8 8-4 1 10z" fill="#8338ec" stroke="#4c1d95" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<rect x="8" y="20" width="32" height="4" rx="2" fill="#c8a233"/>' +
      '<polygon points="' + starPts(24, 15, 5, 2.2, 5) + '" fill="#ffd166"/>' +
      hammers("#ffd166", "#b98700", 24));
  })();

  /* ===== 6. الختم الأحمر ===== */
  (function () {
    var g = "stamp", n = "الختم الأحمر";
    add("stamp-1", n + " الدائري", g,
      '<circle cx="24" cy="24" r="19" fill="none" stroke="#b3221d" stroke-width="3.4"/>' +
      '<circle cx="24" cy="24" r="14.4" fill="none" stroke="#b3221d" stroke-width="1.4"/>' +
      '<polygon points="' + starPts(24, 24, 8, 3.4, 5) + '" fill="#b3221d"/>' +
      '<path d="M11 24h5M32 24h5" stroke="#b3221d" stroke-width="1.8"/>');

    add("stamp-2", n + " المستطيل معتمد", g,
      '<g transform="rotate(-10 24 24)"><rect x="4" y="11" width="40" height="26" rx="3" fill="none" stroke="#b3221d" stroke-width="3.4"/>' +
      '<rect x="8" y="15" width="32" height="18" rx="1.5" fill="none" stroke="#b3221d" stroke-width="1.2"/>' +
      txt(24, 28.5, "معتمد", 11, "#b3221d") + "</g>" +
      '<path d="M8 40l3-3M36 42l3-3" stroke="#b3221d" stroke-width="2" stroke-linecap="round"/>');

    add("stamp-3", n + " الدائري مع علامة صح", g,
      '<circle cx="24" cy="24" r="18" fill="#b3221d" opacity=".12"/>' +
      '<circle cx="24" cy="24" r="18" fill="none" stroke="#b3221d" stroke-width="3" stroke-dasharray="4 2"/>' +
      '<path d="M15 24.5l6 6 12-13" fill="none" stroke="#b3221d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M24 2v4M24 42v4M2 24h4M42 24h4" stroke="#b3221d" stroke-width="2" stroke-linecap="round"/>');

    add("stamp-4", n + " الوردي المشرشف", g,
      '<g transform="rotate(-14 24 24)"><polygon points="' + starPts(24, 24, 20, 15, 12) + '" fill="#b3221d" opacity=".18" stroke="#b3221d" stroke-width="2"/>' +
      '<circle cx="24" cy="24" r="13" fill="none" stroke="#b3221d" stroke-width="2.4"/>' +
      '<circle cx="24" cy="24" r="8.4" fill="none" stroke="#b3221d" stroke-width="1.2"/>' +
      txt(24, 27.5, "✓", 12, "#b3221d") + "</g>");
  })();

  /* ===== 7. حمامة السلام ===== */
  (function () {
    var g = "dove", n = "حمامة السلام";
    add("dove", n + " البيضاء بغصن الزيتون", g,
      '<path d="M9 27c5-1 8-4 11-8 4-5 12-6 15-1l8-4-3 7c-1 6-6 11-13 12-6 1-11-1-14-4z" fill="#ffffff" stroke="#9fb3c8" stroke-width="1.5"/>' +
      '<path d="M18 20c4 1 7 4 8 8" fill="none" stroke="#c3d3e2" stroke-width="1.6"/>' +
      '<circle cx="32" cy="21" r="1.3" fill="#1b2430"/><path d="M40 22l4-1-3 3z" fill="#e09f3e"/>' +
      '<path d="M12 35c4 3 10 4 15 2" fill="none" stroke="#2a9d8f" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M14 34c1 2 2 3 3 4M18 37c1 2 2 3 2 4" fill="none" stroke="#2a9d8f" stroke-width="1.8" stroke-linecap="round"/>');

    add("dove-1", n + " الطائرة في السماء", g,
      '<circle cx="24" cy="24" r="20" fill="#dff3ff"/>' +
      '<path d="M6 26c6-1 10-5 14-9 4-4 10-5 13-1l7-4-2 6c0 5-5 10-12 11-6 1-12 0-15-2z" fill="#fff" stroke="#7fb3e0" stroke-width="1.4"/>' +
      '<path d="M16 22c4 4 10 5 15 3" fill="none" stroke="#b8d8f0" stroke-width="2"/>' +
      '<path d="M22 33l-5 8M27 34l1 8" stroke="#9fb3c8" stroke-width="1.6" stroke-linecap="round"/>' +
      '<circle cx="31" cy="19" r="1.2" fill="#1b2430"/><path d="M37 19l4-1-3 3z" fill="#e09f3e"/>');

    add("dove-2", n + " الحاملة للقلب", g,
      '<path d="M7 28c5-2 8-5 11-9 4-5 12-6 15-1l7-4-2 7c-1 6-6 11-13 12-6 1-11-1-14-4z" fill="#fff" stroke="#9fb3c8" stroke-width="1.5"/>' +
      '<circle cx="31" cy="22" r="1.3" fill="#1b2430"/><path d="M38 23l4-1-3 3z" fill="#e09f3e"/>' +
      '<path d="M11 36c-3-2-5-4-5-6.4 0-1.8 1.2-3 2.8-3 1 0 1.8.6 2.2 1.4.4-.8 1.2-1.4 2.2-1.4 1.6 0 2.8 1.2 2.8 3 0 2.4-2 4.4-5 6.4z" fill="#ef476f"/>' +
      '<path d="M8 37c4 2 9 2 13 0" fill="none" stroke="#2a9d8f" stroke-width="1.8" stroke-linecap="round"/>');

    add("dove-3", n + " حمامتان متقابلتان", g,
      '<path d="M3 24c4-1 6-4 9-7 3-3 8-4 10-1l5-3-1 5c-1 4-4 8-9 9-4 1-8 0-10-2z" fill="#fff" stroke="#9fb3c8" stroke-width="1.3"/>' +
      '<path d="M45 24c-4-1-6-4-9-7-3-3-8-4-10-1l-5-3 1 5c1 4 4 8 9 9 4 1 8 0 10-2z" fill="#f3f6fa" stroke="#9fb3c8" stroke-width="1.3"/>' +
      '<circle cx="20" cy="19" r="1" fill="#1b2430"/><circle cx="28" cy="19" r="1" fill="#1b2430"/>' +
      '<path d="M20 31c1 4 3 7 4 11M28 31c-1 4-3 7-4 11" fill="none" stroke="#2a9d8f" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M17 32l3 2M31 32l-3 2" stroke="#2a9d8f" stroke-width="1.6"/>');
  })();

  /* ===== 8. القلب ===== */
  (function () {
    var g = "heart", n = "القلب";
    add("heart-1", n + " الأحمر", g,
      '<path d="M24 40S7 30 7 19.6C7 13.6 11.4 9 17 9c3 0 5.4 1.6 7 4 1.6-2.4 4-4 7-4 5.6 0 10 4.6 10 10.6C41 30 24 40 24 40z" fill="#e63946"/>' +
      '<path d="M13 19c0-3 2-5.4 5-6" fill="none" stroke="#ffb3b8" stroke-width="2.4" stroke-linecap="round"/>');

    add("heart-2", n + " مع نبض الحياة", g,
      '<path d="M24 39S8 30 8 20C8 14.4 12 10 17 10c3 0 5.4 1.6 7 4 1.6-2.4 4-4 7-4 5 0 9 4.4 9 10 0 10-16 19-16 19z" fill="#0e2f55"/>' +
      '<path d="M11 23h6l2.2-5 3.4 10 2.4-5H37" fill="none" stroke="#ffd166" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>');

    add("heart-3", n + " المخترق بالسهم", g,
      '<path d="M24 39S9 30 9 20.4C9 14.8 13 10.6 18 10.6c2.8 0 5 1.6 6 3.6 1-2 3.2-3.6 6-3.6 5 0 9 4.2 9 9.8C39 30 24 39 24 39z" fill="#ef476f"/>' +
      '<path d="M7 38L40 9" stroke="#c8a233" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M34 9h6v6" fill="none" stroke="#c8a233" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M7 38l5-1.6-3-3z" fill="#e63946"/>');

    add("heart-4", n + " المجنح بالريش", g,
      '<path d="M7 20c3-6 8-8 11-4-2 2-3 5-2 8-3 0-6-1-9-4z" fill="#bde0fe" stroke="#7fb3e0" stroke-width="1.2"/>' +
      '<path d="M41 20c-3-6-8-8-11-4 2 2 3 5 2 8 3 0 6-1 9-4z" fill="#bde0fe" stroke="#7fb3e0" stroke-width="1.2"/>' +
      '<path d="M24 39S11 31 11 22c0-4.6 3.4-8 7.4-8 2.2 0 4.2 1.2 5.6 3 1.4-1.8 3.4-3 5.6-3 4 0 7.4 3.4 7.4 8 0 9-13 17-13 17z" fill="#e63946"/>' +
      '<path d="M17 21c0-2.4 1.4-4.4 3.6-5" fill="none" stroke="#ffb3b8" stroke-width="2" stroke-linecap="round"/>');
  })();

  /* ===== 9. الورد ===== */
  (function () {
    var g = "rose", n = "الورد";
    add("rose-1", n + " الأحمر", g,
      '<path d="M24 35V17" stroke="#2a9d8f" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M24 26c-5 0-8-2-9-6 4 0 8 2 9 6zM24 22c5 0 8-2 9-6-4 0-8 2-9 6z" fill="#2a9d8f"/>' +
      '<circle cx="24" cy="13" r="7.4" fill="#e63946"/><path d="M20 12c2-3 6-3 8 0-2 4-6 4-8 0z" fill="#ff758f"/><path d="M18 11c2 5 10 5 12 0" fill="none" stroke="#b3122b" stroke-width="1.6"/>');

    add("rose-2", n + " الوردي المتفتح", g,
      '<path d="M22 41V22" stroke="#2a9d8f" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M22 31c4 0 7-2 8-5-4 0-7 2-8 5z" fill="#2a9d8f"/>' +
      '<ellipse cx="16" cy="13" rx="5.6" ry="7.4" fill="#ff8fab"/><ellipse cx="32" cy="13" rx="5.6" ry="7.4" fill="#ff8fab"/>' +
      '<ellipse cx="24" cy="9" rx="5.4" ry="6.6" fill="#ffb3c6"/><ellipse cx="24" cy="17" rx="6.6" ry="5.2" fill="#ff758f"/>' +
      '<circle cx="24" cy="14" r="3" fill="#ffd166"/>');

    add("rose-3", n + " البرعم مع الأوراق", g,
      '<path d="M24 42V20" stroke="#2a9d8f" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M24 31c-6 0-10-2-12-7 5 0 10 2 12 7zM24 27c6 0 10-2 12-7-5 0-10 2-12 7z" fill="#2a9d8f"/>' +
      '<path d="M17 20c0-7 3-12 7-14 4 2 7 7 7 14-2 3-4 4-7 4s-5-1-7-4z" fill="#e63946"/>' +
      '<path d="M20 18c1-5 3-8 4-9 1 1 3 4 4 9-2 2-6 2-8 0z" fill="#ff758f"/>' +
      '<path d="M18 22c2 4 10 4 12 0" fill="none" stroke="#2a9d8f" stroke-width="2"/>');

    add("rose-4", n + " باقة ورد", g,
      '<path d="M13 41l6-17M24 42V21M35 41l-6-17" stroke="#2a9d8f" stroke-width="2.2" stroke-linecap="round"/>' +
      '<circle cx="14" cy="18" r="6" fill="#e63946"/><circle cx="14" cy="18" r="2.4" fill="#ffb3b8"/>' +
      '<circle cx="24" cy="13" r="7" fill="#ff8fab"/><circle cx="24" cy="13" r="2.8" fill="#ffe066"/>' +
      '<circle cx="34" cy="18" r="6" fill="#c9184a"/><circle cx="34" cy="18" r="2.4" fill="#ffb3b8"/>' +
      '<path d="M19 36h10l-2 5h-6z" fill="#c8a233"/>');
  })();

  /* ===== 10. الشمس ===== */
  (function () {
    var g = "sun", n = "الشمس";
    add("sun-1", n + " الساطعة", g,
      '<circle cx="24" cy="24" r="9" fill="#ffd166"/><g stroke="#ffb703" stroke-width="3" stroke-linecap="round"><path d="M24 6v5M24 37v5M6 24h5M37 24h5M11 11l3.6 3.6M33.4 33.4L37 37M37 11l-3.6 3.6M14.6 33.4L11 37"/></g>');

    add("sun-2", n + " الشروق فوق البحر", g,
      '<path d="M4 34h40" stroke="#3a86ff" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M10 34a14 14 0 0 1 28 0z" fill="#ffb703"/>' +
      '<g stroke="#ff9f1c" stroke-width="2.4" stroke-linecap="round"><path d="M24 8v5M10 14l3 3M38 14l-3 3M4 24h4M40 24h4"/></g>' +
      '<path d="M8 39c4-2 8-2 12 0s8 2 12 0 6-1 8 0" fill="none" stroke="#56cbf9" stroke-width="2" stroke-linecap="round"/>');

    add("sun-3", n + " خلف الغيوم", g,
      '<circle cx="19" cy="18" r="10" fill="#ffd166"/><g stroke="#ffb703" stroke-width="2.6" stroke-linecap="round"><path d="M19 3v4M6 18h4M9 8l3 3M29 8l-3 3M4 28h4"/></g>' +
      '<path d="M13 34a7 7 0 0 1 2-13 9.4 9.4 0 0 1 18-2 7 7 0 0 1 6 10 7 7 0 0 1-5 5z" fill="#eef5fb" stroke="#9fb3c8" stroke-width="1.4"/>');

    add("sun-4", n + " الحلزونية", g,
      '<circle cx="24" cy="24" r="7" fill="#ff9f1c"/><circle cx="24" cy="24" r="3.4" fill="#fff3bf"/>' +
      '<g fill="none" stroke="#ffb703" stroke-width="2.6" stroke-linecap="round"><path d="M24 24c0-11 6-18 14-18 0 6-4 11-9 13"/><path d="M24 24c11 0 18 6 18 14-6 0-11-4-13-9"/><path d="M24 24c0 11-6 18-14 18 0-6 4-11 9-13"/><path d="M24 24c-11 0-18-6-18-14 6 0 11 4 13 9"/></g>');
  })();

  /* ===== 11. القمر والنجوم ===== */
  (function () {
    var g = "moon", n = "القمر والنجوم";
    add("moon-1", n + " الهلال والنجمة", g,
      '<path d="M30 8a17 17 0 1 0 0 32 13.6 13.6 0 1 1 0-32z" fill="#f4b400"/><polygon points="' + starPts(33, 24, 7.6, 3.2, 5) + '" fill="#f4b400"/>');

    add("moon-2", n + " البدر بالفوهات", g,
      '<circle cx="22" cy="24" r="16" fill="#ffe8a3" stroke="#e0b84a" stroke-width="1.6"/>' +
      '<circle cx="17" cy="18" r="3.4" fill="#f0cf7a"/><circle cx="29" cy="27" r="4.4" fill="#f0cf7a"/><circle cx="18" cy="31" r="2.4" fill="#f0cf7a"/>' +
      '<path d="M37 10l1.4 3.4 3.6.4-2.6 2.4.7 3.6-3.1-1.8-3.1 1.8.7-3.6-2.6-2.4 3.6-.4z" fill="#ffd166"/>' +
      '<circle cx="42" cy="34" r="1.6" fill="#ffd166"/><circle cx="36" cy="41" r="1.2" fill="#ffd166"/>');

    add("moon-3", n + " الهلال وثلاث نجوم", g,
      '<path d="M27 6a18 18 0 1 0 0 36 14.4 14.4 0 1 1 0-36z" fill="#ffd166"/>' +
      '<polygon points="' + starPts(34, 16, 5.6, 2.4, 5) + '" fill="#fff3bf"/>' +
      '<polygon points="' + starPts(40, 27, 4.6, 2, 5) + '" fill="#fff3bf"/>' +
      '<polygon points="' + starPts(30, 38, 4.2, 1.8, 5) + '" fill="#fff3bf"/>' +
      '<circle cx="38" cy="9" r="1.4" fill="#fff3bf"/>');

    add("moon-4", n + " نصف القمر فوق الغيم", g,
      '<path d="M8 27a16 16 0 0 1 32 0z" fill="#ffe8a3" stroke="#e0b84a" stroke-width="1.6"/>' +
      '<circle cx="17" cy="22" r="2.6" fill="#f0cf7a"/><circle cx="28" cy="20" r="3.2" fill="#f0cf7a"/>' +
      '<path d="M7 34a6 6 0 0 1 2-11 8 8 0 0 1 15-2 6 6 0 0 1 8 8 6 6 0 0 1-5 5z" fill="#eef5fb" stroke="#9fb3c8" stroke-width="1.3"/>' +
      '<circle cx="39" cy="10" r="1.6" fill="#ffd166"/><circle cx="43" cy="18" r="1.2" fill="#ffd166"/>');
  })();

  /* ===== 12. الكتاب والقلم ===== */
  (function () {
    var g = "book", n = "الكتاب والقلم";
    add("book-1", n + " المفتوح مع ريشة", g,
      '<path d="M24 15c-5-3-11-3-17-2v25c6-1 12-1 17 2 5-3 11-3 17-2V13c-6-1-12-1-17 2z" fill="#fff" stroke="#0e2f55" stroke-width="2"/>' +
      '<path d="M24 15v25" stroke="#0e2f55" stroke-width="1.8"/>' +
      '<path d="M34 8l8-4-2 8-7 10-4-3z" fill="#c8a233" stroke="#8a5e00" stroke-width="1.2"/>' +
      '<path d="M35 12l5 2M33 17l4 2" stroke="#8a5e00" stroke-width="1.4"/>' +
      '<path d="M26 37l7-7" stroke="#0e2f55" stroke-width="1.8" stroke-linecap="round"/>');

    add("book-2", n + " المغلق مع قلم رصاص", g,
      '<rect x="10" y="9" width="24" height="32" rx="2.4" fill="#0e2f55"/><rect x="14" y="9" width="4" height="32" fill="#16406f"/>' +
      '<rect x="20" y="14" width="10" height="2.4" rx="1.2" fill="#ffd166"/><rect x="20" y="20" width="10" height="2.4" rx="1.2" fill="#ffd166"/>' +
      '<g transform="rotate(22 36 26)"><rect x="33" y="8" width="6" height="30" rx="1" fill="#ffd166"/><path d="M33 38h6l-3 6z" fill="#f4a261"/><path d="M33 43l3 1 3-1-3 3z" fill="#1b2430"/></g>');

    add("book-3", n + " كومة كتب مع قلم", g,
      '<rect x="6" y="33" width="30" height="7" rx="1.6" fill="#2a9d8f"/><rect x="9" y="26" width="32" height="7" rx="1.6" fill="#ef476f"/><rect x="5" y="19" width="28" height="7" rx="1.6" fill="#3a86ff"/>' +
      '<rect x="10" y="24" width="22" height="1.8" fill="#fff" opacity=".7"/><rect x="12" y="17" width="18" height="1.8" fill="#fff" opacity=".7"/>' +
      '<rect x="8" y="36" width="24" height="1.8" fill="#fff" opacity=".7"/>' +
      '<g transform="rotate(-20 38 20)"><rect x="36" y="5" width="4" height="26" rx="1" fill="#c8a233"/><path d="M36 31h4l-2 5z" fill="#1b2430"/></g>');

    add("book-4", n + " الدفتر مع محبرة", g,
      '<rect x="7" y="10" width="26" height="30" rx="2" fill="#fff" stroke="#8d6e63" stroke-width="2"/>' +
      '<path d="M12 10v30" stroke="#ef476f" stroke-width="2"/>' +
      '<path d="M16 16h12M16 21h12M16 26h8" stroke="#9fb3c8" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M36 6c3 2 5 6 5 10l-6 8-4-3z" fill="#0e2f55"/>' +
      '<rect x="31" y="29" width="12" height="10" rx="2" fill="#1b2430"/><rect x="33" y="34" width="8" height="2" fill="#c8a233"/>' +
      '<path d="M32 22l-3 7 5-3z" fill="#c8a233"/>');
  })();

  /* ===== 13. البحر والمركب ===== */
  (function () {
    var g = "sea", n = "البحر والمركب";
    add("sea-1", n + " الشراعي مع الأمواج", g,
      '<path d="M23 6v25" stroke="#8a5e00" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M25 10c7 3 11 8 12 15H25z" fill="#fff" stroke="#9fb3c8" stroke-width="1.4"/>' +
      '<path d="M21 13c-5 3-8 8-9 12h9z" fill="#ffd166" stroke="#b98700" stroke-width="1.2"/>' +
      '<path d="M7 30h34l-5 8H12z" fill="#7c1229"/>' +
      '<path d="M4 41c4-3 8-3 12 0s8 3 12 0 8-3 12 0" fill="none" stroke="#3a86ff" stroke-width="2.4" stroke-linecap="round"/>');

    add("sea-2", n + " السفينة الكبيرة", g,
      '<rect x="8" y="24" width="32" height="9" rx="2" fill="#0e2f55"/><rect x="14" y="16" width="8" height="8" fill="#fff" stroke="#9fb3c8" stroke-width="1.2"/><rect x="24" y="12" width="5" height="12" fill="#c8a233"/><rect x="31" y="18" width="6" height="6" fill="#fff" stroke="#9fb3c8" stroke-width="1.2"/>' +
      '<circle cx="18" cy="20" r="1.1" fill="#3a86ff"/><circle cx="27" cy="20" r="1" fill="#3a86ff"/><circle cx="34" cy="21" r="1" fill="#3a86ff"/>' +
      '<path d="M12 21h1M24 21h1" stroke="#8a5e00"/>' +
      '<path d="M4 38c4-3 8-3 12 0s8 3 12 0 8-3 12 0" fill="none" stroke="#56cbf9" stroke-width="2.8" stroke-linecap="round"/>' +
      '<path d="M8 43c4-2 8-2 12 0s8 2 12 0" fill="none" stroke="#3a86ff" stroke-width="2" stroke-linecap="round"/>');

    add("sea-3", n + " المرساة مع الأمواج", g,
      '<circle cx="24" cy="8" r="4" fill="none" stroke="#4b5563" stroke-width="2.4"/><path d="M24 12v25" stroke="#4b5563" stroke-width="3"/>' +
      '<path d="M16 18h16" stroke="#4b5563" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M10 29c0 7 6 11 14 11s14-4 14-11" fill="none" stroke="#4b5563" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M10 29l-3 4M38 29l3 4" stroke="#4b5563" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M4 42c4-2 8-2 12 0s8 2 12 0 8-2 12 0" fill="none" stroke="#3a86ff" stroke-width="2.2" stroke-linecap="round"/>');

    add("sea-4", n + " الفنار والقارب", g,
      '<path d="M6 40c4-3 8-3 12 0s8 3 12 0 8-3 9 0" fill="none" stroke="#56cbf9" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M12 40l3-22h8l3 22z" fill="#fff" stroke="#0e2f55" stroke-width="1.6"/><path d="M14 29h8l1.4 5h-10.8z" fill="#b3221d"/><path d="M15 20h8l1 4H14z" fill="#b3221d"/>' +
      '<rect x="16" y="10" width="6" height="8" rx="1" fill="#ffd166" stroke="#0e2f55" stroke-width="1.4"/><path d="M12 10h14l-3-4H15z" fill="#0e2f55"/>' +
      '<path d="M32 32h10l-2 5h-6z" fill="#c8a233"/><path d="M37 27v5" stroke="#8a5e00" stroke-width="1.6"/><path d="M38 27l4 3h-4z" fill="#fff"/>');
  })();

  /* ===== 14. الجبل والطبيعة ===== */
  (function () {
    var g = "mountain", n = "الجبل والطبيعة";
    add("mountain-1", n + " القمم والشمس", g,
      '<path d="M4 38l12-20 8 11 6-8 14 17z" fill="#2a9d8f"/><path d="M16 18l5 8-5 3-4-3z" fill="#fff"/><path d="M30 21l4 6-4 2-3-3z" fill="#e9f5f3"/>' +
      '<circle cx="37" cy="12" r="5" fill="#ffd166"/>');

    add("mountain-2", n + " الجبل مع أشجار الصنوبر", g,
      '<path d="M4 38L18 16l8 12 6-7 12 17z" fill="#4b5563"/><path d="M18 16l4 6-4 2-3-2z" fill="#fff"/>' +
      '<path d="M8 39l4-10 4 10zM12 29l3 7 3-7z" fill="#2a9d8f"/><path d="M34 39l4-11 4 11zM38 28l3 8 3-8z" fill="#0f6b4f"/>' +
      '<rect x="11" y="38" width="2" height="4" fill="#6b4f2a"/><rect x="37" y="38" width="2" height="4" fill="#6b4f2a"/>');

    add("mountain-3", n + " التلال والورقة الخضراء", g,
      '<path d="M4 36c6-12 13-14 20-6 5-5 11-4 20 6z" fill="#6abf69"/><path d="M4 36h40v5H4z" fill="#8fd18e"/>' +
      '<path d="M30 12c8 0 12 5 12 12-7 0-12-4-12-12z" fill="#2a9d8f"/><path d="M30 12c5 3 8 8 10 13" fill="none" stroke="#0f6b4f" stroke-width="1.4"/>' +
      '<circle cx="12" cy="12" r="4" fill="#ffd166"/>');

    add("mountain-4", n + " الجبل والنهر", g,
      '<path d="M3 34L17 10l9 14 5-6 14 16z" fill="#5c7a99"/><path d="M17 10l4 7-4 2-3-3z" fill="#fff"/>' +
      '<path d="M23 34c-3 4 3 6 0 11h-6c3-5-3-7 0-11z" fill="#56cbf9"/>' +
      '<path d="M4 39h40v4H4z" fill="#2a9d8f"/>' +
      '<circle cx="38" cy="9" r="4" fill="#ffd166"/>');
  })();

  /* ===== 15. علم المغرب ===== */
  (function () {
    var g = "morocco", n = "علم المغرب";
    add("morocco-1", n + " المستقيم", g,
      '<rect x="7" y="12" width="34" height="24" rx="2" fill="#c1272d"/>' +
      '<polygon points="' + starPts(24, 24, 8.6, 3.4, 5) + '" fill="none" stroke="#006233" stroke-width="2.2"/>' +
      '<path d="M7 12v-4" stroke="#8a5e00" stroke-width="2.4"/>');

    add("morocco-2", n + " المرفرف", g,
      '<path d="M9 8v34" stroke="#8a5e00" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M11 11c10 4 18-3 30 2v19c-12-5-20 2-30-2z" fill="#c1272d" stroke="#8a1020" stroke-width="1.2"/>' +
      '<polygon points="' + starPts(27, 23, 7.4, 3, 5) + '" fill="none" stroke="#006233" stroke-width="1.8"/>');

    add("morocco-3", n + " الدائري", g,
      '<circle cx="24" cy="24" r="18" fill="#c1272d"/><circle cx="24" cy="24" r="18" fill="none" stroke="#8a1020" stroke-width="2"/>' +
      '<polygon points="' + starPts(24, 24, 10, 4, 5) + '" fill="none" stroke="#006233" stroke-width="2.4"/>' +
      '<circle cx="24" cy="24" r="14.4" fill="none" stroke="#ffd166" stroke-width="1" opacity=".6"/>');

    add("morocco-4", n + " الدرع", g,
      '<path d="M24 4l17 5v13c0 10-7 17-17 22-10-5-17-12-17-22V9z" fill="#c1272d" stroke="#8a1020" stroke-width="2"/>' +
      '<polygon points="' + starPts(24, 22, 8.4, 3.4, 5) + '" fill="none" stroke="#006233" stroke-width="2.2"/>' +
      '<path d="M24 4v6" stroke="#ffd166" stroke-width="2"/>');
  })();

  /* ===== 16. مبنى الحكومة ===== */
  (function () {
    var g = "gov", n = "مبنى الحكومة";
    add("gov-1", n + " الكلاسيكي بالقبة", g,
      '<path d="M24 6c6 3 10 8 10 14H14c0-6 4-11 10-14z" fill="#c8a233"/><path d="M24 4v4" stroke="#c8a233" stroke-width="2"/>' +
      '<rect x="8" y="20" width="32" height="4" fill="#0e2f55"/>' +
      '<g fill="#e9eef4" stroke="#0e2f55" stroke-width="1.2"><rect x="11" y="24" width="4" height="14"/><rect x="18" y="24" width="4" height="14"/><rect x="26" y="24" width="4" height="14"/><rect x="33" y="24" width="4" height="14"/></g>' +
      '<rect x="5" y="38" width="38" height="5" rx="1.4" fill="#0e2f55"/>');

    add("gov-2", n + " البرلمان مع العلم", g,
      '<rect x="6" y="22" width="36" height="16" rx="2" fill="#e9eef4" stroke="#0e2f55" stroke-width="1.6"/>' +
      '<path d="M6 26h36M6 33h36" stroke="#9fb3c8" stroke-width="1.2"/>' +
      '<rect x="10" y="16" width="28" height="6" rx="1.4" fill="#0e2f55"/>' +
      '<path d="M24 4v12" stroke="#8a5e00" stroke-width="2"/><path d="M25 5h9l-3 3 3 3h-9z" fill="#c1272d"/>' +
      '<path d="M14 28v5M20 28v5M28 28v5M34 28v5" stroke="#0e2f55" stroke-width="2.6" stroke-linecap="round"/>' +
      '<rect x="4" y="38" width="40" height="4" rx="1.4" fill="#0e2f55"/>');

    add("gov-3", n + " البرج الحديث", g,
      '<rect x="15" y="8" width="18" height="34" rx="2" fill="#16406f"/>' +
      '<rect x="10" y="22" width="10" height="20" fill="#3a86ff"/><rect x="28" y="16" width="12" height="26" fill="#0e2f55"/>' +
      '<g fill="#ffd166"><rect x="19" y="12" width="3" height="3"/><rect x="26" y="12" width="3" height="3"/><rect x="19" y="19" width="3" height="3"/><rect x="26" y="19" width="3" height="3"/><rect x="19" y="26" width="3" height="3"/><rect x="26" y="26" width="3" height="3"/><rect x="31" y="20" width="3" height="3"/><rect x="31" y="28" width="3" height="3"/><rect x="13" y="26" width="3" height="3"/></g>' +
      '<path d="M24 8V3" stroke="#c8a233" stroke-width="2"/><circle cx="24" cy="2.4" r="1.6" fill="#c8a233"/>');

    add("gov-4", n + " الوزارة بالبوابة", g,
      '<path d="M5 20h38v-4l-19-9-19 9z" fill="#7c1229"/>' +
      '<rect x="7" y="20" width="34" height="19" fill="#f4f1ea" stroke="#0e2f55" stroke-width="1.6"/>' +
      '<path d="M24 39V27a5 5 0 0 1 10 0v12z" fill="#0e2f55"/>' +
      '<rect x="11" y="25" width="4" height="6" fill="#56cbf9"/><rect x="17" y="25" width="4" height="6" fill="#56cbf9"/>' +
      '<rect x="3" y="38" width="42" height="5" rx="1.4" fill="#0e2f55"/>');
  })();

  /* ===== 17. ميزان العدالة ===== */
  (function () {
    var g = "scales", n = "ميزان العدالة";
    add("scales-1", n + " الكلاسيكي", g,
      '<path d="M24 7v32M10 39h28" stroke="#c8a233" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M8 14h32" stroke="#c8a233" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M8 14l-5 10h10zM40 14l-5 10h10z" fill="none" stroke="#8a5e00" stroke-width="1.6"/>' +
      '<path d="M3 24h10c0 3-2 5-5 5s-5-2-5-5zM35 24h10c0 3-2 5-5 5s-5-2-5-5z" fill="#f4b400"/>' +
      '<circle cx="24" cy="7" r="3.4" fill="#c8a233"/>');

    add("scales-2", n + " الذهبي المزخرف", g,
      '<path d="M24 8v31" stroke="#b98700" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path d="M7 15c10-3 24-3 34 0" fill="none" stroke="#b98700" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="7" cy="15" r="2.4" fill="#f4b400"/><circle cx="41" cy="15" r="2.4" fill="#f4b400"/>' +
      '<path d="M7 15L2 26h10zM41 15l-5 11h10z" fill="none" stroke="#8a5e00" stroke-width="1.6"/>' +
      '<path d="M2 26h10c0 4-2 6-5 6s-5-2-5-6zM36 26h10c0 4-2 6-5 6s-5-2-5-6z" fill="#c8a233"/>' +
      '<path d="M15 39h18l-3 4H18z" fill="#b98700"/>');

    add("scales-3", n + " المائل مع المطرقة", g,
      '<path d="M24 10v28M11 38h26" stroke="#4b5563" stroke-width="2.8" stroke-linecap="round"/>' +
      '<path d="M7 13l34 5" stroke="#4b5563" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M7 13L3 23h8zM41 18l-4 10h8z" fill="none" stroke="#4b5563" stroke-width="1.4"/>' +
      '<path d="M3 23h8c0 3-1.6 4.6-4 4.6S3 26 3 23zM37 28h8c0 3-1.6 4.6-4 4.6S37 31 37 28z" fill="#c8a233"/>' +
      '<g transform="rotate(35 34 34)"><rect x="29" y="30" width="12" height="6" rx="1.6" fill="#8a5e00"/><path d="M31 36h4v7h-4z" fill="#c8a233"/></g>');

    add("scales-4", n + " في إطار دائري", g,
      '<circle cx="24" cy="24" r="19" fill="#fff8e6" stroke="#c8a233" stroke-width="2.4"/>' +
      '<path d="M24 10v24M13 34h22" stroke="#8a5e00" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M12 17h24" stroke="#8a5e00" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M12 17l-4 8h8zM36 17l-4 8h8z" fill="none" stroke="#8a5e00" stroke-width="1.4"/>' +
      '<path d="M8 25h8c0 3-1.6 4.6-4 4.6S8 28 8 25zM32 25h8c0 3-1.6 4.6-4 4.6S32 28 32 25z" fill="#f4b400"/>' +
      '<circle cx="24" cy="10" r="2.2" fill="#c8a233"/>');
  })();

  /* ===== 18. المفتاح والباب ===== */
  (function () {
    var g = "keydoor", n = "المفتاح والباب";
    add("keydoor-1", n + " المفتاح الكلاسيكي", g,
      '<circle cx="14" cy="17" r="8" fill="none" stroke="#c8a233" stroke-width="4"/>' +
      '<path d="M20 21l18 18M31 32l5-5M36 37l4-4" stroke="#c8a233" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="11" cy="15" r="2.4" fill="#8a5e00"/>' +
      '<path d="M37 8l5 5-5 5" fill="none" stroke="#9fb3c8" stroke-width="2" stroke-linecap="round"/>');

    add("keydoor-2", n + " الباب المغلق بالقفل", g,
      '<rect x="13" y="6" width="22" height="36" rx="2" fill="#8d6e63" stroke="#5d4037" stroke-width="2"/>' +
      '<rect x="17" y="10" width="14" height="12" rx="1" fill="#a1887f"/><rect x="17" y="26" width="14" height="12" rx="1" fill="#a1887f"/>' +
      '<circle cx="31" cy="25" r="2" fill="#ffd166"/>' +
      '<path d="M5 24h6M11 20v8" stroke="#c8a233" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="6" cy="24" r="3" fill="none" stroke="#c8a233" stroke-width="2"/>');

    add("keydoor-3", n + " حلقة مفاتيح", g,
      '<circle cx="21" cy="15" r="12" fill="none" stroke="#9ca3af" stroke-width="2.6"/>' +
      '<g transform="rotate(30 21 24)"><circle cx="15" cy="24" r="4.4" fill="none" stroke="#c8a233" stroke-width="2.4"/><path d="M19 24h20v4h-4v-4M31 24v5" stroke="#c8a233" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>' +
      '<g transform="rotate(-25 26 24)"><circle cx="28" cy="28" r="3.6" fill="none" stroke="#3a86ff" stroke-width="2.2"/><path d="M31 28h10v3.4h-3v-3.4" stroke="#3a86ff" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>' +
      '<circle cx="21" cy="4" r="2" fill="#9ca3af"/>');

    add("keydoor-4", n + " الباب المفتوح مع المفتاح", g,
      '<path d="M10 42V10l20-6v38z" fill="#c8a233" stroke="#8a5e00" stroke-width="2"/>' +
      '<path d="M14 12l12-4v30l-12-4z" fill="#ffd166"/>' +
      '<circle cx="25" cy="24" r="2" fill="#8a5e00"/>' +
      '<path d="M36 12v30" stroke="#9fb3c8" stroke-width="2" stroke-dasharray="3 3"/>' +
      '<circle cx="35" cy="27" r="3.6" fill="none" stroke="#4b5563" stroke-width="2"/><path d="M38 27h7v2.6h-2.4V27" fill="none" stroke="#4b5563" stroke-width="2" stroke-linecap="round"/>');
  })();

  /* ===== 19. الساعة ===== */
  (function () {
    var g = "clock", n = "الساعة";
    add("clock-1", n + " المستديرة", g,
      '<circle cx="24" cy="24" r="18" fill="#fff" stroke="#0e2f55" stroke-width="3"/>' +
      '<circle cx="24" cy="24" r="15" fill="none" stroke="#c8a233" stroke-width="1"/>' +
      '<g stroke="#0e2f55" stroke-width="1.8" stroke-linecap="round"><path d="M24 7v3M24 38v3M7 24h3M38 24h3"/></g>' +
      '<path d="M24 24V13M24 24l8 5" stroke="#0e2f55" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="24" cy="24" r="2.4" fill="#b3221d"/>');

    add("clock-2", n + " المنبه", g,
      '<circle cx="24" cy="26" r="15" fill="#ef476f" stroke="#b3122b" stroke-width="2"/>' +
      '<circle cx="24" cy="26" r="11" fill="#fff"/><path d="M24 26v-7M24 26l5 3" stroke="#1b2430" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="24" cy="26" r="1.6" fill="#1b2430"/>' +
      '<path d="M10 12l6 4M38 12l-6 4" stroke="#6b7280" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="9" cy="14" r="4.4" fill="#c8a233"/><circle cx="39" cy="14" r="4.4" fill="#c8a233"/>' +
      '<path d="M13 41l-3 4M35 41l3 4" stroke="#6b7280" stroke-width="3" stroke-linecap="round"/>');

    add("clock-3", n + " المنزلية بالبندول", g,
      '<path d="M12 8h24v22H12z" fill="#7c1229" stroke="#c8a233" stroke-width="2"/>' +
      '<circle cx="24" cy="19" r="8" fill="#fff8e6" stroke="#c8a233" stroke-width="1.6"/><path d="M24 19v-5M24 19l4 2" stroke="#1b2430" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M20 30l4 7 4-7" fill="none" stroke="#c8a233" stroke-width="2"/><circle cx="24" cy="39" r="4" fill="#c8a233"/>' +
      '<path d="M12 8l6-4h12l6 4" fill="none" stroke="#c8a233" stroke-width="2"/>');

    add("clock-4", n + " الرملية", g,
      '<path d="M12 6h24M12 42h24" stroke="#5d4037" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path d="M14 8c0 8 7 12 10 15-3 3-10 7-10 15h20c0-8-7-12-10-15 3-3 10-7 10-15z" fill="#e8f4fb" stroke="#8fb3c9" stroke-width="1.8"/>' +
      '<path d="M17 39c1-5 4-8 7-10 3 2 6 5 7 10z" fill="#ffd166"/>' +
      '<path d="M24 24v7" stroke="#ffd166" stroke-width="2"/>');
  })();

  /* ===== 20. الطقس ===== */
  (function () {
    var g = "weather", n = "الطقس";
    add("weather-1", n + " الشمس والغيم", g,
      '<circle cx="17" cy="18" r="9" fill="#ffd166"/><g stroke="#ffb703" stroke-width="2.4" stroke-linecap="round"><path d="M17 4v4M4 18h4M8 9l3 3M26 9l-3 3"/></g>' +
      '<path d="M14 35a7 7 0 0 1 2-13 9.4 9.4 0 0 1 18-2 7 7 0 0 1 6 10 7 7 0 0 1-5 5z" fill="#eef5fb" stroke="#9fb3c8" stroke-width="1.4"/>');

    add("weather-2", n + " المطر", g,
      '<path d="M13 28a7 7 0 0 1 1-14 9.4 9.4 0 0 1 18-2 7.4 7.4 0 0 1 2 14.4z" fill="#9fb3c8"/>' +
      '<g stroke="#3a86ff" stroke-width="2.8" stroke-linecap="round"><path d="M16 33l-2 6M24 33l-2 6M32 33l-2 6"/></g>' +
      '<circle cx="12" cy="41" r="1.4" fill="#56cbf9"/><circle cx="36" cy="41" r="1.4" fill="#56cbf9"/>');

    add("weather-3", n + " الثلج", g,
      '<g stroke="#56cbf9" stroke-width="2.6" stroke-linecap="round"><path d="M24 6v36M8 15l32 18M40 15L8 33"/><path d="M19 9l5 4 5-4M19 39l5-4 5 4"/></g>' +
      '<circle cx="24" cy="24" r="3.4" fill="#bde0fe"/>' +
      '<circle cx="6" cy="38" r="2" fill="#bde0fe"/><circle cx="42" cy="8" r="2" fill="#bde0fe"/>');

    add("weather-4", n + " العاصفة الرعدية", g,
      '<path d="M12 27a7 7 0 0 1 1-14 9.4 9.4 0 0 1 18-2 7.4 7.4 0 0 1 2 14.4z" fill="#4b5563"/>' +
      '<path d="M26 27L14 40h7l-2 7 13-13h-7z" fill="#ffd166" stroke="#f4a900" stroke-width="1.2"/>' +
      '<path d="M10 34l-2 5M14 34l-2 5M38 34l-2 5" stroke="#3a86ff" stroke-width="2.2" stroke-linecap="round"/>');
  })();

  /* ===== 21. الموسيقى ===== */
  (function () {
    var g = "music", n = "الموسيقى";
    add("music-1", n + " النوتة المزدوجة", g,
      '<path d="M20 10l18-4v6l-18 4z" fill="#8338ec"/><rect x="16" y="12" width="4" height="26" rx="2" fill="#8338ec"/><rect x="34" y="8" width="4" height="26" rx="2" fill="#8338ec"/>' +
      '<ellipse cx="13" cy="38" rx="6" ry="4.6" fill="#8338ec"/><ellipse cx="31" cy="34" rx="6" ry="4.6" fill="#8338ec"/>' +
      '<circle cx="41" cy="8" r="2" fill="#ffd166"/>');

    add("music-2", n + " السماعات", g,
      '<path d="M10 30v-6a14 14 0 0 1 28 0v6" fill="none" stroke="#0e2f55" stroke-width="4"/><rect x="6" y="27" width="9" height="14" rx="4" fill="#ef476f"/><rect x="33" y="27" width="9" height="14" rx="4" fill="#ef476f"/>' +
      '<path d="M11 32v5M37 32v5" stroke="#ffb3c1" stroke-width="1.6" stroke-linecap="round"/>');

    add("music-3", n + " الجيتار", g,
      '<circle cx="20" cy="31" r="10" fill="#c8a233" stroke="#8a5e00" stroke-width="1.6"/><circle cx="20" cy="31" r="4" fill="#5d4037"/>' +
      '<path d="M26 25l14-16 4 4-14 16z" fill="#6b4226"/><rect x="37" y="5" width="7" height="5" rx="1.4" transform="rotate(42 40 8)" fill="#3d2b1f"/>' +
      '<path d="M14 28l12 6M16 36l8-10" stroke="#fff3bf" stroke-width="1"/>' +
      '<circle cx="30" cy="22" r="1.6" fill="#1b2430"/>');

    add("music-4", n + " مفتاح الكنترباص", g,
      '<path d="M24 8c6 0 10 4 10 9 0 7-7 11-12 15-3 3-4 6-4 9" fill="none" stroke="#0e2f55" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M22 30c4-2 9 0 10 4 1 4-2 7-6 7-3 0-5-2-5-5 0-4 4-7 8-6" fill="none" stroke="#0e2f55" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="34" cy="12" r="2.4" fill="#ef476f"/>' +
      '<path d="M8 38c4-2 8-2 12 0s8 2 12 0" fill="none" stroke="#8338ec" stroke-width="2" stroke-linecap="round"/>');
  })();

  /* ===== 22. السينما ===== */
  (function () {
    var g = "cinema", n = "السينما";
    add("cinema-1", n + " الكلاكيت", g,
      '<rect x="7" y="20" width="34" height="20" rx="3" fill="#1b2430"/><path d="M8 12l33 5-1.4 6L7 18z" fill="#fff" stroke="#1b2430" stroke-width="1.6"/>' +
      '<path d="M14 13l4 7M22 14l4 7M30 16l4 7" stroke="#1b2430" stroke-width="3"/><path d="M14 28h20M14 33h12" stroke="#c8a233" stroke-width="2.4" stroke-linecap="round"/>');

    add("cinema-2", n + " بكرة الفيلم", g,
      '<circle cx="24" cy="24" r="16" fill="#1b2430"/><circle cx="24" cy="24" r="4" fill="#c8a233"/><g fill="#e9ecef"><circle cx="24" cy="13" r="4"/><circle cx="33" cy="29" r="4"/><circle cx="15" cy="29" r="4"/></g>' +
      '<path d="M39 35c5 2 6 6 2 9" fill="none" stroke="#1b2430" stroke-width="2.4" stroke-linecap="round"/>');

    add("cinema-3", n + " جهاز العرض", g,
      '<rect x="6" y="18" width="26" height="16" rx="3" fill="#4b5563"/><circle cx="16" cy="26" r="6" fill="#1b2430"/><circle cx="16" cy="26" r="2.6" fill="#56cbf9"/>' +
      '<path d="M32 22l12-6v20l-12-6z" fill="#c8a233"/>' +
      '<circle cx="10" cy="21" r="1.4" fill="#ef476f"/><circle cx="22" cy="21" r="1.4" fill="#ffd166"/>' +
      '<path d="M12 34v6M26 34v6M8 40h22" stroke="#1b2430" stroke-width="2.4" stroke-linecap="round"/>');

    add("cinema-4", n + " تذكرة الفيلم", g,
      '<path d="M6 14h36v8a4 4 0 0 0 0 8v8H6v-8a4 4 0 0 0 0-8z" fill="#ffd166" stroke="#b98700" stroke-width="1.8"/>' +
      '<path d="M16 14v8M16 28v10" stroke="#b98700" stroke-width="1.6" stroke-dasharray="2 2"/>' +
      '<path d="M23 22l6 4-6 4z" fill="#7c1229"/>' +
      '<path d="M34 20h4M34 25h4M34 30h4" stroke="#b98700" stroke-width="1.6" stroke-linecap="round"/>');
  })();

  /* ===== 23. الشاي المغربي ===== */
  (function () {
    var g = "tea", n = "الشاي المغربي";
    add("tea-1", n + " البراد الفضي", g,
      '<path d="M13 22c0-7 5-11 11-11s11 4 11 11l2 14H11z" fill="#c0c7d1" stroke="#7f8da3" stroke-width="1.8"/>' +
      '<path d="M15 22h18" stroke="#fff" stroke-width="1.6" opacity=".7"/>' +
      '<path d="M33 24c5 0 8 3 8 7l-4 9" fill="none" stroke="#7f8da3" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M12 21c-4 0-7 2-7 5l5 2" fill="none" stroke="#7f8da3" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M24 5c0-2 2-3 3-1" fill="none" stroke="#7f8da3" stroke-width="2"/><circle cx="24" cy="8" r="2.4" fill="#c8a233"/>');

    add("tea-2", n + " الكأس بالنعناع", g,
      '<path d="M12 10h24l-3 28H15z" fill="#e8f4fb" stroke="#7fb3e0" stroke-width="2"/>' +
      '<path d="M14 20h20l-2 16H16z" fill="#c8791a" opacity=".85"/>' +
      '<path d="M20 10c0-4 2-6 4-6s4 2 4 6M18 8c1-3 3-4 4-3" fill="none" stroke="#2a9d8f" stroke-width="2" stroke-linecap="round"/>' +
      '<ellipse cx="24" cy="11" rx="11" ry="2.4" fill="#f4f9fc" stroke="#7fb3e0" stroke-width="1.4"/>' +
      '<path d="M15 41h18" stroke="#7fb3e0" stroke-width="2.4" stroke-linecap="round"/>');

    add("tea-3", n + " البراد يصب الشاي", g,
      '<path d="M8 18c0-6 4-9 9-9s9 3 9 9l2 12H6z" fill="#c0c7d1" stroke="#7f8da3" stroke-width="1.6"/>' +
      '<path d="M25 19c5 1 7 4 6 8l-4-1" fill="none" stroke="#7f8da3" stroke-width="2.8" stroke-linecap="round"/>' +
      '<path d="M8 18c-3 0-5 2-5 4l4 2" fill="none" stroke="#7f8da3" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M30 25c1 5 1 9 0 14" fill="none" stroke="#c8791a" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="2 3"/>' +
      '<path d="M24 27h12l-2 15H26z" fill="#e8f4fb" stroke="#7fb3e0" stroke-width="1.8"/><path d="M26 35h9l-1 6h-7z" fill="#c8791a"/>' +
      '<circle cx="17" cy="7" r="1.8" fill="#c8a233"/>');

    add("tea-4", n + " الصينية المغربية", g,
      '<ellipse cx="24" cy="34" rx="20" ry="7" fill="#c8a233" stroke="#8a5e00" stroke-width="1.8"/>' +
      '<ellipse cx="24" cy="33" rx="15" ry="4.6" fill="#e8c25a"/>' +
      '<path d="M11 30c0-5 3-8 7-8s7 3 7 8z" fill="#c0c7d1" stroke="#7f8da3" stroke-width="1.4"/><path d="M22 27c3 1 5 3 4 6" fill="none" stroke="#7f8da3" stroke-width="2"/>' +
      '<path d="M29 28h6l-1 8h-4z" fill="#e8f4fb" stroke="#7fb3e0" stroke-width="1.4"/><path d="M30 32h4l-.6 3h-2.8z" fill="#c8791a"/>' +
      '<circle cx="24" cy="12" r="5" fill="#ff8fab"/><circle cx="24" cy="12" r="2" fill="#ffd166"/>');
  })();

  /* ===== 24. الزخرفة المغربية ===== */
  (function () {
    var g = "ornament", n = "الزخرفة المغربية";
    add("ornament-1", n + " نجمة الزليج", g,
      '<rect x="5" y="5" width="38" height="38" rx="3" fill="#0e2f55"/>' +
      morocStar(24, 24, 16, 7, "#2a9d8f", "#ffd166") +
      morocStar(24, 24, 9, 4, "#c1272d", "#fff3bf") +
      '<circle cx="24" cy="24" r="2.4" fill="#ffd166"/>');

    add("ornament-2", n + " القوس العربي", g,
      '<path d="M10 41V21c0-8 6-14 14-14s14 6 14 14v20h-7V21c0-4-3-7-7-7s-7 3-7 7v20z" fill="#7c1229" stroke="#c8a233" stroke-width="1.8"/>' +
      '<path d="M17 41V22c0-4 3-7 7-7s7 3 7 7v19" fill="none" stroke="#ffd166" stroke-width="1.6"/>' +
      '<circle cx="24" cy="28" r="3" fill="#c8a233"/>' +
      '<path d="M13 37h22" stroke="#c8a233" stroke-width="2"/>');

    add("ornament-3", n + " الفسيفساء الهندسية", g,
      '<rect x="4" y="4" width="40" height="40" rx="3" fill="#f4f1ea" stroke="#0e2f55" stroke-width="2"/>' +
      '<g fill="none" stroke="#0e2f55" stroke-width="1.8"><path d="M4 24h40M24 4v40M4 4l40 40M44 4L4 44"/></g>' +
      '<g fill="#2a9d8f"><polygon points="24,4 30,10 24,16 18,10"/><polygon points="24,32 30,38 24,44 18,38"/><polygon points="4,24 10,18 16,24 10,30"/><polygon points="32,24 38,18 44,24 38,30"/></g>' +
      '<g fill="#c1272d"><polygon points="24,17 31,24 24,31 17,24"/></g>' +
      '<circle cx="24" cy="24" r="3" fill="#ffd166"/>');

    add("ornament-4", n + " الميدالية المزخرفة", g,
      '<circle cx="24" cy="24" r="19" fill="#0e2f55" stroke="#c8a233" stroke-width="2"/>' +
      '<circle cx="24" cy="24" r="15" fill="none" stroke="#ffd166" stroke-width="1.6" stroke-dasharray="3 2"/>' +
      morocStar(24, 24, 11, 5, "#2a9d8f", "#ffd166") +
      '<circle cx="24" cy="24" r="3.4" fill="#c1272d"/>' +
      '<g fill="#c8a233"><circle cx="24" cy="5.4" r="1.6"/><circle cx="24" cy="42.6" r="1.6"/><circle cx="5.4" cy="24" r="1.6"/><circle cx="42.6" cy="24" r="1.6"/></g>');
  })();

  /* ===== 25. الفراشة ===== */
  (function () {
    var g = "butterfly", n = "الفراشة";
    add("butterfly-1", n + " البنفسجية", g,
      '<path d="M24 26c-6-8-16-10-17-3-1 6 8 9 12 6-3 3-7 8-2 9 4 1 6-5 7-8 1 3 3 9 7 8 5-1 1-6-2-9 4 3 13 0 12-6-1-7-11-5-17 3z" fill="#8338ec"/>' +
      '<circle cx="19" cy="22" r="2.6" fill="#ffd166"/><circle cx="29" cy="22" r="2.6" fill="#ffd166"/><path d="M24 22v18" stroke="#1b2430" stroke-width="2"/><path d="M24 22l-4-8M24 22l4-8" stroke="#1b2430" stroke-width="1.6"/>');

    add("butterfly-2", n + " البرتقالية الملكية", g,
      '<path d="M24 27c-5-7-14-9-16-2-1 5 6 8 10 6-4 3-7 8-2 9 4 1 7-5 8-8 1 3 4 9 8 8 5-1 2-6-2-9 4 2 11-1 10-6-2-7-11-5-16 2z" fill="#f77f00" stroke="#1b2430" stroke-width="1.6"/>' +
      '<g fill="#fff"><circle cx="13" cy="23" r="1.8"/><circle cx="35" cy="23" r="1.8"/><circle cx="15" cy="34" r="1.4"/><circle cx="33" cy="34" r="1.4"/></g>' +
      '<path d="M24 23v17" stroke="#1b2430" stroke-width="2"/><path d="M24 23l-3-7M24 23l3-7" stroke="#1b2430" stroke-width="1.4"/>');

    add("butterfly-3", n + " الزرقاء الجانبية", g,
      '<path d="M24 24c-8-10-16-8-15 0 1 5 8 6 11 4-4 2-8 6-4 8 4 2 7-3 8-6 1 3 4 8 8 6 4-2 0-6-4-8 3 2 10 1 11-4 1-8-7-10-15 0z" fill="#3a86ff"/>' +
      '<path d="M24 24c-3 4-4 9-3 15" fill="none" stroke="#1b2430" stroke-width="2.2" stroke-linecap="round"/>' +
      '<circle cx="18" cy="21" r="2" fill="#bde0fe"/><circle cx="30" cy="21" r="2" fill="#bde0fe"/>' +
      '<path d="M24 18l-2-6M24 18l4-5" stroke="#1b2430" stroke-width="1.4" stroke-linecap="round"/>');

    add("butterfly-4", n + " الوردية المنقطة", g,
      '<path d="M24 26c-7-8-17-8-17-1 0 4 5 7 10 5-4 3-6 7-1 8 4 1 6-3 8-6 2 3 4 7 8 6 5-1 3-5-1-8 5 2 10-1 10-5 0-7-10-7-17 1z" fill="#ff8fab"/>' +
      '<g fill="#fff"><circle cx="13" cy="24" r="2"/><circle cx="35" cy="24" r="2"/><circle cx="16" cy="33" r="1.5"/><circle cx="32" cy="33" r="1.5"/><circle cx="24" cy="30" r="1.4"/></g>' +
      '<path d="M24 22v17" stroke="#7c1229" stroke-width="2"/><path d="M24 22l-4-8M24 22l4-8" stroke="#7c1229" stroke-width="1.6"/><circle cx="20" cy="14" r="1.4" fill="#7c1229"/><circle cx="28" cy="14" r="1.4" fill="#7c1229"/>');
  })();

  /* ===== تعريف قديم محفوظ للمنشور الأول (لا يظهر في اللوحة، لكنه يبقى مرسوما) ===== */
  var LEGACY = [{
    id: "success",
    name: "سيمبول النجاح خاص بالموقع",
    group: "legacy",
    svg: '<circle cx="24" cy="22" r="18" fill="#ffd166" opacity=".18"/>' +
      '<polygon points="' + starPts(24, 21, 15, 6.6, 5) + '" fill="#f4b400" stroke="#b98700" stroke-width="1.2"/>' +
      '<polygon points="' + starPts(24, 21, 8.4, 3.8, 5) + '" fill="#fff3bf"/>' +
      '<path d="M8 30c2 6 7 10 13 12M40 30c-2 6-7 10-13 12" fill="none" stroke="#2a9d8f" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M30 8l1.6 3.4 3.6.4-2.6 2.4.7 3.6-3.3-1.8-3.3 1.8.7-3.6-2.6-2.4 3.6-.4z" fill="#fff"/>'
  }];

  var GROUPS = [
    ["rainbow", "قوس قزح"],
    ["lantern", "الفانوس السحري علي بابا"],
    ["turntable", "قارئ الأسطوانات الكلاسيكي"],
    ["qe", "علامات الاستفهام والتعجب"],
    ["crown", "التاج والمطرقتان"],
    ["stamp", "الختم الأحمر"],
    ["dove", "حمامة السلام"],
    ["heart", "القلب"],
    ["rose", "الورد"],
    ["sun", "الشمس"],
    ["moon", "القمر والنجوم"],
    ["book", "الكتاب والقلم"],
    ["sea", "البحر والمركب"],
    ["mountain", "الجبل والطبيعة"],
    ["morocco", "علم المغرب"],
    ["gov", "مبنى الحكومة"],
    ["scales", "ميزان العدالة"],
    ["keydoor", "المفتاح والباب"],
    ["clock", "الساعة"],
    ["weather", "الطقس"],
    ["music", "الموسيقى"],
    ["cinema", "السينما"],
    ["tea", "الشاي المغربي"],
    ["ornament", "الزخرفة المغربية"],
    ["butterfly", "الفراشة"]
  ];

  function render(s) {
    var svg = s.svg;
    if (s._badge) {
      var t = String(s._badge);
      svg += '<circle cx="37" cy="37" r="10" fill="#0e2f55" stroke="#fff" stroke-width="1.6"/>' +
        txt(37, t.length > 1 ? 40.4 : 41.4, t, t.length > 1 ? 9.6 : 12, "#fff");
    }
    return { id: s.id, name: s.name, group: s.group, svg: svg };
  }

  var list = RAW.map(render);
  var legacy = LEGACY.map(render);

  window.AZ = window.AZ || {};
  window.AZ.SYM_GROUPS = GROUPS.map(function (g) { return { id: g[0], name: g[1] }; });
  window.AZ.SYMBOLS = list;
  window.AZ.SYM_LEGACY = legacy;
  window.AZ.symSvg = function (id, cls) {
    var all = list.concat(legacy);
    for (var i = 0; i < all.length; i++) if (all[i].id === id) {
      return '<svg class="' + (cls || "sym") + '" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' + all[i].svg + "</svg>";
    }
    return "";
  };
})();
