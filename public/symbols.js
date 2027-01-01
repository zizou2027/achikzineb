/* لوحة السيمبول: 120 سيمبولا بالضبط، 30 مجموعة × 4 أشكال مختلفة لكل مجموعة.
   كل شكل مرسوم بالكود SVG بأسلوب الموقع، ولكل سيمبول اسم عربي واضح للبحث.
   هذا الملف لا يُحمَّل إلا عند فتح اللوحة، وتُعرض المجموعات على دفعات. */
(function () {
  var GROUPS = [
  [
    "siyasa",
    "سياسة"
  ],
  [
    "ahzab",
    "أحزاب"
  ],
  [
    "najah",
    "نجاح"
  ],
  [
    "taj",
    "تاج"
  ],
  [
    "tabia",
    "طبيعة"
  ],
  [
    "taqs",
    "طقس"
  ],
  [
    "din",
    "دين"
  ],
  [
    "thaqafa",
    "ثقافة"
  ],
  [
    "kutub",
    "كتب"
  ],
  [
    "mihan",
    "مهن"
  ],
  [
    "adawat",
    "أدوات"
  ],
  [
    "taghdiya",
    "تغذية"
  ],
  [
    "sihha",
    "صحة"
  ],
  [
    "riyada",
    "رياضة"
  ],
  [
    "musiqa",
    "موسيقى"
  ],
  [
    "cinema",
    "سينما"
  ],
  [
    "musalsalat",
    "مسلسلات"
  ],
  [
    "lughat",
    "لغات"
  ],
  [
    "mashair",
    "مشاعر"
  ],
  [
    "wujuh",
    "وجوه"
  ],
  [
    "qalbhob",
    "قلب وحب"
  ],
  [
    "hayawanat",
    "حيوانات"
  ],
  [
    "nabat",
    "نبات"
  ],
  [
    "safar",
    "سفر"
  ],
  [
    "amakin",
    "أماكن"
  ],
  [
    "tech",
    "تكنولوجيا"
  ],
  [
    "malashum",
    "مال وأسهم"
  ],
  [
    "ashkal",
    "أشكال"
  ],
  [
    "arqam",
    "أرقام"
  ],
  [
    "huruf",
    "حروف مزخرفة"
  ]
];
  var SYMBOLS = [
  {
    "id": "ballot",
    "name": "صندوق الاقتراع",
    "group": "siyasa",
    "svg": "<rect x=\"9\" y=\"20\" width=\"30\" height=\"20\" rx=\"3\" fill=\"#0e2f55\"/><rect x=\"19\" y=\"23\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#0a2240\"/><rect x=\"18\" y=\"7\" width=\"12\" height=\"14\" rx=\"1.5\" fill=\"#fff\" stroke=\"#9fb3c8\" stroke-width=\"1.5\"/><path d=\"M21 11h6M21 15h6\" stroke=\"#9fb3c8\" stroke-width=\"1.6\"/><path d=\"M24 29v8M20 37h8\" stroke=\"#c8a233\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>"
  },
  {
    "id": "flag",
    "name": "علم",
    "group": "siyasa",
    "svg": "<path d=\"M12 8v32\" stroke=\"#6b7280\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M14 10h24l-6 8 6 8H14z\" fill=\"#c8102e\"/><path d=\"M14 10h8v16h-8z\" fill=\"#0e2f55\"/>"
  },
  {
    "id": "parliament",
    "name": "مبنى البرلمان",
    "group": "siyasa",
    "svg": "<rect x=\"7\" y=\"22\" width=\"34\" height=\"18\" fill=\"#f4f1ea\" stroke=\"#0e2f55\" stroke-width=\"2\"/><path d=\"M6 22L24 10l18 12z\" fill=\"#0e2f55\"/><rect x=\"20\" y=\"25\" width=\"8\" height=\"15\" fill=\"#7c1229\"/><g fill=\"#0e2f55\"><rect x=\"10\" y=\"25\" width=\"3\" height=\"15\"/><rect x=\"15\" y=\"25\" width=\"3\" height=\"15\"/><rect x=\"30\" y=\"25\" width=\"3\" height=\"15\"/><rect x=\"35\" y=\"25\" width=\"3\" height=\"15\"/></g><path d=\"M19 10c2-4 8-4 10 0\" fill=\"none\" stroke=\"#c8a233\" stroke-width=\"2\"/>"
  },
  {
    "id": "podium",
    "name": "منصة الخطاب",
    "group": "siyasa",
    "svg": "<rect x=\"14\" y=\"26\" width=\"20\" height=\"12\" rx=\"2\" fill=\"#0e2f55\"/><rect x=\"18\" y=\"29\" width=\"12\" height=\"2\" fill=\"#c8a233\"/><ellipse cx=\"24\" cy=\"14\" rx=\"5\" ry=\"7\" fill=\"#1b2430\"/><path d=\"M19 15h10\" stroke=\"#c8a233\" stroke-width=\"2\"/><path d=\"M24 21v5\" stroke=\"#1b2430\" stroke-width=\"2.4\"/><path d=\"M10 40h28\" stroke=\"#7c1229\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>"
  },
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
  },
  {
    "id": "trophy",
    "name": "كأس الفوز",
    "group": "najah",
    "svg": "<path d=\"M15 9h18v9a9 9 0 0 1-18 0z\" fill=\"#f4b400\"/><path d=\"M15 11H9c0 6 2 9 7 10M33 11h6c0 6-2 9-7 10\" fill=\"none\" stroke=\"#f4b400\" stroke-width=\"2.6\"/><rect x=\"21\" y=\"26\" width=\"6\" height=\"7\" fill=\"#d99a00\"/><rect x=\"15\" y=\"33\" width=\"18\" height=\"5\" rx=\"2.4\" fill=\"#b98700\"/><polygon points=\"24.0,9.0 25.3,12.2 28.8,12.5 26.1,14.7 26.9,18.0 24.0,16.2 21.1,18.0 21.9,14.7 19.2,12.5 22.7,12.2\" fill=\"#fff8dc\"/>"
  },
  {
    "id": "medal",
    "name": "وسام",
    "group": "najah",
    "svg": "<path d=\"M16 7l8 15-5 3L11 10z\" fill=\"#3a86ff\"/><path d=\"M32 7l-8 15 5 3 8-15z\" fill=\"#ef476f\"/><circle cx=\"24\" cy=\"29\" r=\"11\" fill=\"#f4b400\" stroke=\"#b98700\" stroke-width=\"1.6\"/><polygon points=\"24.0,22.4 25.8,26.6 30.3,27.0 26.9,29.9 27.9,34.3 24.0,32.0 20.1,34.3 21.1,29.9 17.7,27.0 22.2,26.6\" fill=\"#fff8dc\"/>"
  },
  {
    "id": "gradcap",
    "name": "قبعة التخرج",
    "group": "najah",
    "svg": "<path d=\"M6 20L24 11l18 9-18 9z\" fill=\"#0e2f55\"/><path d=\"M13 25v8c4 4 18 4 22 0v-8\" fill=\"#16406f\"/><path d=\"M42 20v11\" stroke=\"#c8a233\" stroke-width=\"2.2\"/><circle cx=\"42\" cy=\"33\" r=\"2.4\" fill=\"#c8a233\"/>"
  },
  {
    "id": "crown",
    "name": "تاج ملكي",
    "group": "taj",
    "svg": "<path d=\"M8 34l-2-18 10 7 8-12 8 12 10-7-2 18z\" fill=\"#f4b400\" stroke=\"#b98700\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><rect x=\"8\" y=\"34\" width=\"32\" height=\"5\" rx=\"2\" fill=\"#d99a00\"/><circle cx=\"8\" cy=\"15\" r=\"2.6\" fill=\"#ef476f\"/><circle cx=\"24\" cy=\"9\" r=\"2.8\" fill=\"#3a86ff\"/><circle cx=\"40\" cy=\"15\" r=\"2.6\" fill=\"#2a9d8f\"/><circle cx=\"18\" cy=\"37\" r=\"1.6\" fill=\"#fff3bf\"/><circle cx=\"24\" cy=\"37\" r=\"1.6\" fill=\"#fff3bf\"/><circle cx=\"30\" cy=\"37\" r=\"1.6\" fill=\"#fff3bf\"/>"
  },
  {
    "id": "tiara",
    "name": "تاج ألماس",
    "group": "taj",
    "svg": "<path d=\"M8 34c4-10 8-16 16-20 8 4 12 10 16 20z\" fill=\"#cfe8ff\" stroke=\"#7fb3e0\" stroke-width=\"1.4\"/><circle cx=\"24\" cy=\"17\" r=\"3.4\" fill=\"#fff\"/><circle cx=\"16\" cy=\"28\" r=\"2.2\" fill=\"#7fb3e0\"/><circle cx=\"32\" cy=\"28\" r=\"2.2\" fill=\"#7fb3e0\"/><circle cx=\"24\" cy=\"27\" r=\"2.6\" fill=\"#bde0fe\"/><rect x=\"8\" y=\"34\" width=\"32\" height=\"5\" rx=\"2.4\" fill=\"#9ec9ec\"/>"
  },
  {
    "id": "crown-jewel",
    "name": "تاج مرصع بالجواهر",
    "group": "taj",
    "svg": "<path d=\"M8 35l-3-19 12 8 7-13 7 13 12-8-3 19z\" fill=\"#ffd166\" stroke=\"#b98700\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><rect x=\"8\" y=\"35\" width=\"32\" height=\"6\" rx=\"2\" fill=\"#c8a233\"/><circle cx=\"24\" cy=\"22\" r=\"2.5\" fill=\"#3a86ff\"/><circle cx=\"14\" cy=\"29\" r=\"2\" fill=\"#ef476f\"/><circle cx=\"34\" cy=\"29\" r=\"2\" fill=\"#2a9d8f\"/>"
  },
  {
    "id": "crown-laurel",
    "name": "إكليل الغار مع التاج",
    "group": "taj",
    "svg": "<path d=\"M10 34c0-10 6-18 14-22 8 4 14 12 14 22z\" fill=\"#e8f4ff\" stroke=\"#8dbbdf\" stroke-width=\"1.5\"/><circle cx=\"24\" cy=\"18\" r=\"3.2\" fill=\"#fff\" stroke=\"#8dbbdf\"/><circle cx=\"17\" cy=\"27\" r=\"2.2\" fill=\"#bde0fe\"/><circle cx=\"31\" cy=\"27\" r=\"2.2\" fill=\"#bde0fe\"/><path d=\"M8 38c4-3 9-4 16-4s12 1 16 4\" fill=\"none\" stroke=\"#2a9d8f\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>"
  },
  {
    "id": "sun",
    "name": "شمس",
    "group": "tabia",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"9\" fill=\"#ffd166\"/><g stroke=\"#ffb703\" stroke-width=\"3\" stroke-linecap=\"round\"><path d=\"M24 6v5M24 37v5M6 24h5M37 24h5M11 11l3.6 3.6M33.4 33.4L37 37M37 11l-3.6 3.6M14.6 33.4L11 37\"/></g>"
  },
  {
    "id": "mountain",
    "name": "جبل",
    "group": "tabia",
    "svg": "<path d=\"M4 38l12-20 8 11 6-8 14 17z\" fill=\"#2a9d8f\"/><path d=\"M16 18l5 8-5 3-4-3z\" fill=\"#fff\"/><path d=\"M30 21l4 6-4 2-3-3z\" fill=\"#e9f5f3\"/><circle cx=\"37\" cy=\"12\" r=\"5\" fill=\"#ffd166\"/>"
  },
  {
    "id": "wave",
    "name": "موجة",
    "group": "tabia",
    "svg": "<path d=\"M4 20c5-6 10-6 15 0s10 6 15 0 6-4 10-1\" fill=\"none\" stroke=\"#3a86ff\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><path d=\"M4 30c5-6 10-6 15 0s10 6 15 0 6-4 10-1\" fill=\"none\" stroke=\"#56cbf9\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><path d=\"M4 40c5-6 10-6 15 0s10 6 15 0 6-4 10-1\" fill=\"none\" stroke=\"#bde0fe\" stroke-width=\"3.4\" stroke-linecap=\"round\"/>"
  },
  {
    "id": "tree",
    "name": "شجرة خضراء",
    "group": "tabia",
    "svg": "<rect x=\"22\" y=\"30\" width=\"4\" height=\"12\" fill=\"#7a5230\"/><circle cx=\"24\" cy=\"20\" r=\"11\" fill=\"#2a9d8f\"/><circle cx=\"15\" cy=\"25\" r=\"7\" fill=\"#3cb371\"/><circle cx=\"33\" cy=\"25\" r=\"7\" fill=\"#3cb371\"/><circle cx=\"24\" cy=\"25\" r=\"8\" fill=\"#3cb371\"/><path d=\"M17 38h14\" stroke=\"#2a9d8f\" stroke-width=\"2\" stroke-linecap=\"round\"/>"
  },
  {
    "id": "rain",
    "name": "مطر",
    "group": "taqs",
    "svg": "<path d=\"M13 29a7 7 0 0 1 1-14 9.4 9.4 0 0 1 18-2 7.4 7.4 0 0 1 2 14.4z\" fill=\"#9fb3c8\"/><g stroke=\"#3a86ff\" stroke-width=\"2.8\" stroke-linecap=\"round\"><path d=\"M16 34l-2 6M24 34l-2 6M32 34l-2 6\"/></g>"
  },
  {
    "id": "snow",
    "name": "ثلج",
    "group": "taqs",
    "svg": "<g stroke=\"#56cbf9\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M24 6v36M8 15l32 18M40 15L8 33\"/><path d=\"M19 9l5 4 5-4M19 39l5-4 5 4\"/></g><circle cx=\"24\" cy=\"24\" r=\"3.4\" fill=\"#bde0fe\"/>"
  },
  {
    "id": "bolt",
    "name": "برق",
    "group": "taqs",
    "svg": "<path d=\"M28 5L12 26h9l-3 17 20-24h-9z\" fill=\"#ffd166\" stroke=\"#f4a900\" stroke-width=\"1.4\"/><path d=\"M20 27h9l-4 8z\" fill=\"#fff3bf\" opacity=\".7\"/>"
  },
  {
    "id": "cloud",
    "name": "سحابة وريح",
    "group": "taqs",
    "svg": "<path d=\"M14 27a7 7 0 0 1 1-13.8 9 9 0 0 1 17-1A6.5 6.5 0 0 1 33 27z\" fill=\"#e8eef7\" stroke=\"#9fb3c8\" stroke-width=\"1.8\"/><path d=\"M8 33h18M14 38h20\" stroke=\"#7fb3e0\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>"
  },
  {
    "id": "crescent",
    "name": "هلال ونجمة",
    "group": "din",
    "svg": "<path d=\"M30 8a17 17 0 1 0 0 32 13.6 13.6 0 1 1 0-32z\" fill=\"#f4b400\"/><polygon points=\"33.0,16.4 34.9,21.4 40.2,21.7 36.0,25.0 37.5,30.1 33.0,27.2 28.5,30.1 30.0,25.0 25.8,21.7 31.1,21.4\" fill=\"#f4b400\"/>"
  },
  {
    "id": "dome",
    "name": "قبة",
    "group": "din",
    "svg": "<path d=\"M10 34c0-9 6-15 14-19 8 4 14 10 14 19z\" fill=\"#2a9d8f\"/><rect x=\"10\" y=\"34\" width=\"28\" height=\"7\" rx=\"1.6\" fill=\"#1f7a70\"/><path d=\"M24 15V8\" stroke=\"#c8a233\" stroke-width=\"2.2\"/><circle cx=\"24\" cy=\"6.4\" r=\"2\" fill=\"#c8a233\"/><path d=\"M20 41v-6a4 4 0 0 1 8 0v6z\" fill=\"#0e2f55\"/>"
  },
  {
    "id": "tasbih",
    "name": "مسبحة",
    "group": "din",
    "svg": "<g fill=\"#2a9d8f\"><circle cx=\"12\" cy=\"20\" r=\"3\"/><circle cx=\"16\" cy=\"14\" r=\"3\"/><circle cx=\"22\" cy=\"11\" r=\"3\"/><circle cx=\"28\" cy=\"12\" r=\"3\"/><circle cx=\"34\" cy=\"16\" r=\"3\"/><circle cx=\"37\" cy=\"22\" r=\"3\"/><circle cx=\"33\" cy=\"28\" r=\"3\"/><circle cx=\"27\" cy=\"30\" r=\"3\"/><circle cx=\"21\" cy=\"29\" r=\"3\"/><circle cx=\"16\" cy=\"26\" r=\"3\"/></g><path d=\"M27 30l3 8\" stroke=\"#c8a233\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"31\" cy=\"40\" r=\"4\" fill=\"#c8a233\"/>"
  },
  {
    "id": "mihrab",
    "name": "محراب المسجد",
    "group": "din",
    "svg": "<path d=\"M11 40V22c0-9 6-15 13-15s13 6 13 15v18z\" fill=\"#f4f1ea\" stroke=\"#0e2f55\" stroke-width=\"2.2\"/><path d=\"M16 40V23c0-6 3.6-10 8-10s8 4 8 10v17z\" fill=\"#c8a233\" opacity=\".35\"/><path d=\"M24 20v12\" stroke=\"#2a9d8f\" stroke-width=\"2\"/><circle cx=\"24\" cy=\"17\" r=\"2\" fill=\"#7c1229\"/>"
  },
  {
    "id": "palette",
    "name": "لوحة فنان",
    "group": "thaqafa",
    "svg": "<path d=\"M24 8c-9 0-16 6-16 15 0 9 7 15 15 15 3 0 4-2 3.4-4-.8-3 1-5 4-5h3c4 0 6.6-2.6 6.6-7C40 14 33 8 24 8z\" fill=\"#f2e2c4\" stroke=\"#b98700\" stroke-width=\"1.4\"/><circle cx=\"16\" cy=\"18\" r=\"3\" fill=\"#ef476f\"/><circle cx=\"25\" cy=\"14\" r=\"3\" fill=\"#3a86ff\"/><circle cx=\"33\" cy=\"19\" r=\"3\" fill=\"#2a9d8f\"/><circle cx=\"14\" cy=\"27\" r=\"3\" fill=\"#f4b400\"/>"
  },
  {
    "id": "theatre",
    "name": "قناع مسرح",
    "group": "thaqafa",
    "svg": "<path d=\"M8 12h15v12a7.5 7.5 0 0 1-15 0z\" fill=\"#3a86ff\"/><path d=\"M25 22h15v12a7.5 7.5 0 0 1-15 0z\" fill=\"#f4b400\"/><circle cx=\"13\" cy=\"19\" r=\"1.8\" fill=\"#fff\"/><circle cx=\"18\" cy=\"19\" r=\"1.8\" fill=\"#fff\"/><path d=\"M12 26c2 2.4 5 2.4 7 0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"29\" cy=\"29\" r=\"1.8\" fill=\"#7a4b00\"/><circle cx=\"34\" cy=\"29\" r=\"1.8\" fill=\"#7a4b00\"/><path d=\"M28 35c2 1.6 5 1.6 7 0\" fill=\"none\" stroke=\"#7a4b00\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>"
  },
  {
    "id": "scroll",
    "name": "لفيفة ومخطوطة",
    "group": "thaqafa",
    "svg": "<rect x=\"12\" y=\"9\" width=\"24\" height=\"30\" rx=\"2\" fill=\"#f4e6c3\" stroke=\"#b98700\" stroke-width=\"1.6\"/><path d=\"M8 12h8v6H8zM32 30h8v6h-8z\" fill=\"#d9b36c\" stroke=\"#b98700\" stroke-width=\"1.4\"/><path d=\"M16 17h16M16 22h16M16 27h12\" stroke=\"#7c5a2a\" stroke-width=\"1.6\"/>"
  },
  {
    "id": "amphora",
    "name": "جرة خزفية",
    "group": "thaqafa",
    "svg": "<path d=\"M18 10h12M20 13c-5 5-7 11-6 17 1 5 4 8 10 8s9-3 10-8c1-6-1-12-6-17z\" fill=\"#c87137\" stroke=\"#7c3f1d\" stroke-width=\"1.6\"/><path d=\"M14 21c-3 0-4 2-4 4s2 3 5 3M34 21c3 0 4 2 4 4s-2 3-5 3\" fill=\"none\" stroke=\"#7c3f1d\" stroke-width=\"2\"/><path d=\"M16 31h16\" stroke=\"#ffd166\" stroke-width=\"2\"/>"
  },
  {
    "id": "bookopen",
    "name": "كتاب مفتوح",
    "group": "kutub",
    "svg": "<path d=\"M24 13c-5-3-11-3-17-2v25c6-1 12-1 17 2 5-3 11-3 17-2V11c-6-1-12-1-17 2z\" fill=\"#fff\" stroke=\"#0e2f55\" stroke-width=\"2\"/><path d=\"M24 13v25\" stroke=\"#0e2f55\" stroke-width=\"1.8\"/><path d=\"M11 18c3-.4 6-.3 9 .6M11 23c3-.4 6-.3 9 .6M11 28c3-.4 6-.3 9 .6M28 18.6c3-.9 6-1 9-.6M28 23.6c3-.9 6-1 9-.6M28 28.6c3-.9 6-1 9-.6\" fill=\"none\" stroke=\"#9fb3c8\" stroke-width=\"1.4\"/>"
  },
  {
    "id": "bookshelf",
    "name": "رف كتب",
    "group": "kutub",
    "svg": "<rect x=\"8\" y=\"34\" width=\"32\" height=\"4\" rx=\"1.4\" fill=\"#8d6e63\"/><rect x=\"10\" y=\"12\" width=\"6\" height=\"22\" rx=\"1.4\" fill=\"#ef476f\"/><rect x=\"17\" y=\"9\" width=\"5\" height=\"25\" rx=\"1.4\" fill=\"#3a86ff\"/><rect x=\"23\" y=\"14\" width=\"6\" height=\"20\" rx=\"1.4\" fill=\"#f4b400\"/><rect x=\"30\" y=\"11\" width=\"5\" height=\"23\" rx=\"1.4\" fill=\"#2a9d8f\"/><path d=\"M37 13l4 20\" stroke=\"#8d6e63\" stroke-width=\"4\" stroke-linecap=\"round\"/>"
  },
  {
    "id": "bookclosed",
    "name": "كتاب مغلق",
    "group": "kutub",
    "svg": "<rect x=\"11\" y=\"8\" width=\"26\" height=\"32\" rx=\"3\" fill=\"#7c1229\" stroke=\"#4d0a19\" stroke-width=\"1.8\"/><rect x=\"15\" y=\"8\" width=\"4\" height=\"32\" fill=\"#4d0a19\"/><rect x=\"20\" y=\"14\" width=\"12\" height=\"4\" rx=\"1\" fill=\"#ffd166\"/><path d=\"M20 24h14M20 29h10\" stroke=\"#f4f1ea\" stroke-width=\"1.6\"/>"
  },
  {
    "id": "quill",
    "name": "قلم ريشة ومحبرة",
    "group": "kutub",
    "svg": "<path d=\"M39 7C27 9 17 18 13 32l-2 8 8-2c14-4 23-14 20-31z\" fill=\"#e8eef7\" stroke=\"#5b6b80\" stroke-width=\"1.6\"/><path d=\"M13 38L33 16\" stroke=\"#5b6b80\" stroke-width=\"1.8\"/><path d=\"M22 30l7 6\" stroke=\"#5b6b80\" stroke-width=\"1.4\"/><rect x=\"7\" y=\"36\" width=\"14\" height=\"6\" rx=\"1.6\" fill=\"#0e2f55\"/>"
  },
  {
    "id": "briefcase",
    "name": "حقيبة عمل",
    "group": "mihan",
    "svg": "<rect x=\"7\" y=\"15\" width=\"34\" height=\"23\" rx=\"4\" fill=\"#0e2f55\"/><path d=\"M18 15v-3a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3\" fill=\"none\" stroke=\"#0e2f55\" stroke-width=\"3\"/><rect x=\"7\" y=\"24\" width=\"34\" height=\"3\" fill=\"#c8a233\"/><rect x=\"21\" y=\"22.6\" width=\"6\" height=\"6\" rx=\"1.4\" fill=\"#c8a233\"/>"
  },
  {
    "id": "helmet",
    "name": "خوذة مهندس",
    "group": "mihan",
    "svg": "<path d=\"M9 30c0-9 7-15 15-15s15 6 15 15z\" fill=\"#f4b400\"/><rect x=\"6\" y=\"30\" width=\"36\" height=\"5\" rx=\"2.4\" fill=\"#e09f00\"/><path d=\"M24 15v15\" stroke=\"#e09f00\" stroke-width=\"2\"/><path d=\"M18 19c2-2 5-2.6 8-2.2\" fill=\"none\" stroke=\"#fff8dc\" stroke-width=\"2\" stroke-linecap=\"round\"/>"
  },
  {
    "id": "blueprint",
    "name": "مخطط هندسي",
    "group": "mihan",
    "svg": "<rect x=\"8\" y=\"12\" width=\"32\" height=\"25\" rx=\"2\" fill=\"#dbeafe\" stroke=\"#0e2f55\" stroke-width=\"1.8\"/><path d=\"M14 18h20M14 24h12M14 30h16\" stroke=\"#3a86ff\" stroke-width=\"1.6\"/><path d=\"M34 12v25\" stroke=\"#0e2f55\" stroke-width=\"1.4\" stroke-dasharray=\"3 2\"/><circle cx=\"34\" cy=\"12\" r=\"3\" fill=\"#0e2f55\"/>"
  },
  {
    "id": "network",
    "name": "شبكة مهنية",
    "group": "mihan",
    "svg": "<circle cx=\"24\" cy=\"11\" r=\"4.4\" fill=\"#0e2f55\"/><circle cx=\"10\" cy=\"35\" r=\"4.4\" fill=\"#7c1229\"/><circle cx=\"38\" cy=\"35\" r=\"4.4\" fill=\"#c8a233\"/><path d=\"M21 15L12 31M27 15l9 16M14 35h20\" stroke=\"#0e2f55\" stroke-width=\"2\"/>"
  },
  {
    "id": "wrench",
    "name": "مفتاح ربط",
    "group": "adawat",
    "svg": "<path d=\"M33 8a8 8 0 0 0-7 12L11 35a4 4 0 1 0 6 6l15-15a8 8 0 0 0 9-11l-5 5-5-1-1-5z\" fill=\"#9ca3af\" stroke=\"#6b7280\" stroke-width=\"1.4\"/>"
  },
  {
    "id": "gear",
    "name": "ترس",
    "group": "adawat",
    "svg": "<g fill=\"#0e2f55\"><circle cx=\"24\" cy=\"24\" r=\"11\"/><rect x=\"21.6\" y=\"6\" width=\"4.8\" height=\"9\" rx=\"1.6\"/><rect x=\"21.6\" y=\"33\" width=\"4.8\" height=\"9\" rx=\"1.6\"/><rect x=\"6\" y=\"21.6\" width=\"9\" height=\"4.8\" rx=\"1.6\"/><rect x=\"33\" y=\"21.6\" width=\"9\" height=\"4.8\" rx=\"1.6\"/></g><circle cx=\"24\" cy=\"24\" r=\"5\" fill=\"#c8a233\"/>"
  },
  {
    "id": "screwdriver",
    "name": "مفك براغي",
    "group": "adawat",
    "svg": "<rect x=\"21\" y=\"6\" width=\"6\" height=\"14\" rx=\"2\" fill=\"#ef476f\"/><path d=\"M24 20v18\" stroke=\"#9fb3c8\" stroke-width=\"3\"/><path d=\"M21 38h6l-2 5h-2z\" fill=\"#5b6b80\"/><path d=\"M21 10h6\" stroke=\"#b3122b\" stroke-width=\"1.4\"/>"
  },
  {
    "id": "hammer",
    "name": "مطرقة",
    "group": "adawat",
    "svg": "<rect x=\"12\" y=\"15\" width=\"24\" height=\"9\" rx=\"2\" fill=\"#9fb3c8\" stroke=\"#5b6b80\" stroke-width=\"1.4\"/><path d=\"M24 24v17\" stroke=\"#b98700\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M30 15l5 4-5 5\" fill=\"#5b6b80\"/>"
  },
  {
    "id": "apple",
    "name": "تفاحة",
    "group": "taghdiya",
    "svg": "<path d=\"M24 15c4-3 11-2 12 6 1 8-4 18-9 18-2 0-2-1-3-1s-1 1-3 1c-5 0-10-10-9-18 1-8 8-9 12-6z\" fill=\"#e63946\"/><path d=\"M24 15c0-4 2-7 6-8-1 4-2 6-6 8z\" fill=\"#2a9d8f\"/><path d=\"M20 19c-2 2-3 5-2 8\" fill=\"none\" stroke=\"#ffb3b8\" stroke-width=\"2\" stroke-linecap=\"round\"/>"
  },
  {
    "id": "carrot",
    "name": "جزر",
    "group": "taghdiya",
    "svg": "<path d=\"M14 30c6-12 14-17 24-19-1 10-6 18-18 24-2 1-4-1-6-5z\" fill=\"#f77f00\"/><path d=\"M34 10c1-4 4-6 8-6-1 4-3 7-8 8zM32 11c-3-2-4-4-4-7 3 1 5 3 6 6z\" fill=\"#2a9d8f\"/><path d=\"M22 27l4 4M26 22l3 3M19 32l3 3\" stroke=\"#c95f00\" stroke-width=\"1.6\"/>"
  },
  {
    "id": "honey",
    "name": "جرة عسل",
    "group": "taghdiya",
    "svg": "<rect x=\"13\" y=\"16\" width=\"22\" height=\"24\" rx=\"6\" fill=\"#ffb703\"/><rect x=\"15\" y=\"11\" width=\"18\" height=\"6\" rx=\"2.4\" fill=\"#8d6e63\"/><path d=\"M13 26c6 2 16 2 22 0v4H13z\" fill=\"#e09f00\"/><path d=\"M24 28c2 3 3 5 3 6.4a3 3 0 0 1-6 0c0-1.4 1-3.4 3-6.4z\" fill=\"#fff3bf\"/>"
  },
  {
    "id": "bread",
    "name": "رغيف خبز",
    "group": "taghdiya",
    "svg": "<path d=\"M8 29c0-7 7-13 16-13s16 6 16 13c0 5-4 7-8 7H16c-4 0-8-2-8-7z\" fill=\"#d99a4e\" stroke=\"#8a5a1f\" stroke-width=\"1.6\"/><path d=\"M15 23l5 7M23 21l5 9M31 23l4 6\" stroke=\"#8a5a1f\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>"
  },
  {
    "id": "pulse",
    "name": "نبض القلب",
    "group": "sihha",
    "svg": "<path d=\"M24 39S8 29.6 8 19.6C8 14 12 10 17 10c3 0 5.4 1.6 7 4 1.6-2.4 4-4 7-4 5 0 9 4 9 9.6C40 29.6 24 39 24 39z\" fill=\"#ef476f\"/><path d=\"M12 24h6l2.4-5 3.4 9 2.6-4H36\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  },
  {
    "id": "pill",
    "name": "كبسولة",
    "group": "sihha",
    "svg": "<g transform=\"rotate(-40 24 24)\"><rect x=\"8\" y=\"17\" width=\"32\" height=\"14\" rx=\"7\" fill=\"#f8f9fa\" stroke=\"#9fb3c8\" stroke-width=\"1.6\"/><path d=\"M24 17h9a7 7 0 0 1 0 14h-9z\" fill=\"#3a86ff\"/></g>"
  },
  {
    "id": "stethoscope",
    "name": "سماعة الطبيب",
    "group": "sihha",
    "svg": "<path d=\"M16 8v10c0 6 4 10 8 10s8-4 8-10V8\" fill=\"none\" stroke=\"#0e2f55\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"16\" cy=\"8\" r=\"2\" fill=\"#0e2f55\"/><circle cx=\"32\" cy=\"8\" r=\"2\" fill=\"#0e2f55\"/><path d=\"M24 28v4c0 5 5 8 9 6\" fill=\"none\" stroke=\"#0e2f55\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><circle cx=\"35\" cy=\"36\" r=\"5\" fill=\"#9fb3c8\" stroke=\"#0e2f55\" stroke-width=\"1.8\"/><circle cx=\"35\" cy=\"36\" r=\"2\" fill=\"#ef476f\"/>"
  },
  {
    "id": "firstaid",
    "name": "صيدلية الإسعاف",
    "group": "sihha",
    "svg": "<rect x=\"7\" y=\"14\" width=\"34\" height=\"26\" rx=\"3\" fill=\"#fff\" stroke=\"#b3122b\" stroke-width=\"2\"/><rect x=\"19\" y=\"10\" width=\"10\" height=\"5\" rx=\"1.6\" fill=\"#9fb3c8\"/><path d=\"M24 20v14M17 27h14\" stroke=\"#e63946\" stroke-width=\"4\" stroke-linecap=\"round\"/>"
  },
  {
    "id": "football",
    "name": "كرة قدم",
    "group": "riyada",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"16\" fill=\"#fff\" stroke=\"#1b2430\" stroke-width=\"2\"/><polygon points=\"24.0,17.0 26.0,21.2 30.7,21.8 27.2,25.1 28.1,29.7 24.0,27.4 19.9,29.7 20.8,25.1 17.3,21.8 22.0,21.2\" fill=\"#1b2430\"/><path d=\"M24 8v9M9 19l7 2M39 19l-7 2M14 36l5-7M34 36l-5-7\" stroke=\"#1b2430\" stroke-width=\"1.8\"/>"
  },
  {
    "id": "dumbbell",
    "name": "دمبل",
    "group": "riyada",
    "svg": "<g fill=\"#0e2f55\"><rect x=\"18\" y=\"21\" width=\"12\" height=\"6\" rx=\"2\"/><rect x=\"11\" y=\"14\" width=\"7\" height=\"20\" rx=\"3\"/><rect x=\"30\" y=\"14\" width=\"7\" height=\"20\" rx=\"3\"/><rect x=\"5\" y=\"18\" width=\"5\" height=\"12\" rx=\"2.4\"/><rect x=\"38\" y=\"18\" width=\"5\" height=\"12\" rx=\"2.4\"/></g>"
  },
  {
    "id": "basketball",
    "name": "كرة السلة",
    "group": "riyada",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"16\" fill=\"#f77f00\" stroke=\"#b35400\" stroke-width=\"1.8\"/><path d=\"M8 24h32M24 8v32M12 13c6 6 6 16 0 22M36 13c-6 6-6 16 0 22\" fill=\"none\" stroke=\"#7a3b00\" stroke-width=\"1.6\"/>"
  },
  {
    "id": "sneaker",
    "name": "حذاء رياضي",
    "group": "riyada",
    "svg": "<path d=\"M7 30c6-1 8-8 14-8 4 0 5 3 9 4 5 1 10 3 11 8v4H7z\" fill=\"#fff\" stroke=\"#0e2f55\" stroke-width=\"1.8\"/><path d=\"M7 34h34\" stroke=\"#0e2f55\" stroke-width=\"2.4\"/><path d=\"M19 22l4 5M23 21l4 5\" stroke=\"#7c1229\" stroke-width=\"1.6\"/><circle cx=\"34\" cy=\"31\" r=\"2\" fill=\"#c8a233\"/>"
  },
  {
    "id": "musicnote",
    "name": "نوتة",
    "group": "musiqa",
    "svg": "<path d=\"M20 10l18-4v6l-18 4z\" fill=\"#8338ec\"/><rect x=\"16\" y=\"12\" width=\"4\" height=\"26\" rx=\"2\" fill=\"#8338ec\"/><rect x=\"34\" y=\"8\" width=\"4\" height=\"26\" rx=\"2\" fill=\"#8338ec\"/><ellipse cx=\"13\" cy=\"38\" rx=\"6\" ry=\"4.6\" fill=\"#8338ec\"/><ellipse cx=\"31\" cy=\"34\" rx=\"6\" ry=\"4.6\" fill=\"#8338ec\"/>"
  },
  {
    "id": "headphones",
    "name": "سماعات",
    "group": "musiqa",
    "svg": "<path d=\"M10 30v-6a14 14 0 0 1 28 0v6\" fill=\"none\" stroke=\"#0e2f55\" stroke-width=\"4\"/><rect x=\"6\" y=\"27\" width=\"9\" height=\"14\" rx=\"4\" fill=\"#ef476f\"/><rect x=\"33\" y=\"27\" width=\"9\" height=\"14\" rx=\"4\" fill=\"#ef476f\"/>"
  },
  {
    "id": "guitar",
    "name": "جيتار",
    "group": "musiqa",
    "svg": "<ellipse cx=\"19\" cy=\"30\" rx=\"11\" ry=\"10\" fill=\"#c87137\" stroke=\"#7c3f1d\" stroke-width=\"1.6\"/><circle cx=\"19\" cy=\"30\" r=\"4\" fill=\"#4d0a19\"/><rect x=\"27\" y=\"8\" width=\"5\" height=\"22\" rx=\"2\" transform=\"rotate(24 29 19)\" fill=\"#7a5230\"/><rect x=\"34\" y=\"6\" width=\"7\" height=\"5\" rx=\"1.4\" transform=\"rotate(24 37 8)\" fill=\"#0e2f55\"/>"
  },
  {
    "id": "drum",
    "name": "طبلة وعصوان",
    "group": "musiqa",
    "svg": "<ellipse cx=\"24\" cy=\"16\" rx=\"14\" ry=\"6\" fill=\"#f4f1ea\" stroke=\"#0e2f55\" stroke-width=\"1.6\"/><path d=\"M10 16v14c0 4 6 7 14 7s14-3 14-7V16\" fill=\"#b3122b\" stroke=\"#5c0c1d\" stroke-width=\"1.8\"/><path d=\"M13 20l7 14M35 20l-7 14\" stroke=\"#c8a233\" stroke-width=\"2\"/><path d=\"M18 8L8 4M30 8l10-4\" stroke=\"#7a5230\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>"
  },
  {
    "id": "clapper",
    "name": "كلاكيت",
    "group": "cinema",
    "svg": "<rect x=\"7\" y=\"20\" width=\"34\" height=\"20\" rx=\"3\" fill=\"#1b2430\"/><path d=\"M8 12l33 5-1.4 6L7 18z\" fill=\"#fff\" stroke=\"#1b2430\" stroke-width=\"1.6\"/><path d=\"M14 13l4 7M22 14l4 7M30 16l4 7\" stroke=\"#1b2430\" stroke-width=\"3\"/><path d=\"M14 28h20M14 33h12\" stroke=\"#c8a233\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>"
  },
  {
    "id": "filmreel",
    "name": "بكرة فيلم",
    "group": "cinema",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"16\" fill=\"#1b2430\"/><circle cx=\"24\" cy=\"24\" r=\"4\" fill=\"#c8a233\"/><g fill=\"#e9ecef\"><circle cx=\"24\" cy=\"13\" r=\"4\"/><circle cx=\"33\" cy=\"29\" r=\"4\"/><circle cx=\"15\" cy=\"29\" r=\"4\"/></g>"
  },
  {
    "id": "projector",
    "name": "بروجيكتور سينما",
    "group": "cinema",
    "svg": "<rect x=\"7\" y=\"17\" width=\"24\" height=\"16\" rx=\"3\" fill=\"#1b2430\"/><rect x=\"31\" y=\"21\" width=\"10\" height=\"8\" rx=\"2\" fill=\"#9fb3c8\"/><circle cx=\"17\" cy=\"25\" r=\"5\" fill=\"#3a86ff\"/><circle cx=\"17\" cy=\"25\" r=\"2\" fill=\"#fff\"/><path d=\"M41 20l4-3v14l-4-3z\" fill=\"#ffd166\"/><path d=\"M13 33v5M25 33v5\" stroke=\"#1b2430\" stroke-width=\"2.4\"/>"
  },
  {
    "id": "ticket",
    "name": "تذكرة سينما",
    "group": "cinema",
    "svg": "<path d=\"M7 15h34v7a4 4 0 0 0 0 8v3H7v-3a4 4 0 0 0 0-8z\" fill=\"#ffd166\" stroke=\"#b98700\" stroke-width=\"1.6\"/><path d=\"M15 15v18\" stroke=\"#b98700\" stroke-width=\"1.4\" stroke-dasharray=\"2.4 2.4\"/><path d=\"M21 21h14M21 26h9\" stroke=\"#7c1229\" stroke-width=\"2\"/>"
  },
  {
    "id": "tv",
    "name": "تلفاز",
    "group": "musalsalat",
    "svg": "<rect x=\"6\" y=\"12\" width=\"36\" height=\"24\" rx=\"4\" fill=\"#0e2f55\"/><rect x=\"10\" y=\"16\" width=\"28\" height=\"16\" rx=\"2\" fill=\"#56cbf9\"/><path d=\"M21 20l8 4-8 4z\" fill=\"#fff\"/><path d=\"M16 40h16\" stroke=\"#0e2f55\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M18 9l6 4 6-4\" fill=\"none\" stroke=\"#0e2f55\" stroke-width=\"2.4\"/>"
  },
  {
    "id": "remote",
    "name": "جهاز تحكم",
    "group": "musalsalat",
    "svg": "<rect x=\"15\" y=\"6\" width=\"18\" height=\"36\" rx=\"7\" fill=\"#1b2430\"/><circle cx=\"24\" cy=\"16\" r=\"4\" fill=\"#ef476f\"/><g fill=\"#9fb3c8\"><circle cx=\"20\" cy=\"26\" r=\"1.8\"/><circle cx=\"28\" cy=\"26\" r=\"1.8\"/><circle cx=\"20\" cy=\"31\" r=\"1.8\"/><circle cx=\"28\" cy=\"31\" r=\"1.8\"/><circle cx=\"24\" cy=\"36\" r=\"1.8\"/></g>"
  },
  {
    "id": "screen",
    "name": "شاشة عرض",
    "group": "musalsalat",
    "svg": "<rect x=\"8\" y=\"10\" width=\"32\" height=\"22\" rx=\"3\" fill=\"#0e2f55\"/><path d=\"M24 17l7 5-7 5z\" fill=\"#ffd166\"/><path d=\"M12 26h24\" stroke=\"#56cbf9\" stroke-width=\"1.6\"/><path d=\"M15 36h18l2 5H13z\" fill=\"#9fb3c8\"/>"
  },
  {
    "id": "live",
    "name": "بث مباشر",
    "group": "musalsalat",
    "svg": "<circle cx=\"24\" cy=\"10\" r=\"3\" fill=\"#ef476f\"/><path d=\"M14 18c3-4 6-6 10-7M34 18c-3-4-6-6-10-7\" fill=\"none\" stroke=\"#3a86ff\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M24 13l-7 29h14z\" fill=\"#0e2f55\"/><path d=\"M18 28h12M19 34h10\" stroke=\"#c8a233\" stroke-width=\"2\"/>"
  },
  {
    "id": "lang-a",
    "name": "حرف A",
    "group": "lughat",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"16\" fill=\"#3a86ff\"/><text x=\"24\" y=\"32\" text-anchor=\"middle\" font-family=\"Segoe UI,Arial,sans-serif\" font-weight=\"800\" font-size=\"22\" fill=\"#fff\">A</text><path d=\"M8 34c6 3 14 3 20 0\" fill=\"none\" stroke=\"#bde0fe\" stroke-width=\"2\"/>"
  },
  {
    "id": "lang-dad",
    "name": "حرف الضاد",
    "group": "lughat",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"16\" fill=\"#2a9d8f\"/><text x=\"24\" y=\"32\" text-anchor=\"middle\" font-family=\"Segoe UI,Arial,sans-serif\" font-weight=\"800\" font-size=\"24\" fill=\"#fff\">ض</text>"
  },
  {
    "id": "lang-b",
    "name": "حرف B",
    "group": "lughat",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"17\" fill=\"#2a9d8f\"/><circle cx=\"24\" cy=\"24\" r=\"13.4\" fill=\"none\" stroke=\"#fff3bf\" stroke-width=\"1.6\"/><text x=\"24\" y=\"32\" text-anchor=\"middle\" font-family=\"Segoe UI,Arial,sans-serif\" font-weight=\"800\" font-size=\"22\" fill=\"#fff\">B</text>"
  },
  {
    "id": "globe",
    "name": "كرة أرضية",
    "group": "lughat",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"16\" fill=\"#3a86ff\"/><ellipse cx=\"24\" cy=\"24\" rx=\"7\" ry=\"16\" fill=\"none\" stroke=\"#bde0fe\" stroke-width=\"1.6\"/><path d=\"M8 24h32M11 15h26M11 33h26\" fill=\"none\" stroke=\"#bde0fe\" stroke-width=\"1.4\"/><path d=\"M16 17c3 2 6 2 9 0s7-2 9 0M15 31c3-2 7-2 10 0s6 2 8 0\" fill=\"none\" stroke=\"#fff3bf\" stroke-width=\"1.8\"/>"
  },
  {
    "id": "joy",
    "name": "فرح",
    "group": "mashair",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"16\" fill=\"#ffd166\"/><circle cx=\"18\" cy=\"20\" r=\"2.2\" fill=\"#1b2430\"/><circle cx=\"30\" cy=\"20\" r=\"2.2\" fill=\"#1b2430\"/><path d=\"M14 27c3 7 17 7 20 0z\" fill=\"#1b2430\"/><path d=\"M15 28c3 4 15 4 18 0z\" fill=\"#fff\"/>"
  },
  {
    "id": "sad",
    "name": "حزن",
    "group": "mashair",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"16\" fill=\"#9fb3c8\"/><circle cx=\"18\" cy=\"20\" r=\"2.2\" fill=\"#1b2430\"/><circle cx=\"30\" cy=\"20\" r=\"2.2\" fill=\"#1b2430\"/><path d=\"M15 33c3-6 15-6 18 0\" fill=\"none\" stroke=\"#1b2430\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M31 24c1.6 2.4 2.6 4 2.6 5.4a2.6 2.6 0 0 1-5.2 0c0-1.4 1-3 2.6-5.4z\" fill=\"#3a86ff\"/>"
  },
  {
    "id": "anger",
    "name": "غضب",
    "group": "mashair",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"16\" fill=\"#e63946\"/><path d=\"M13 17l7 4M35 17l-7 4\" stroke=\"#7a0b17\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><circle cx=\"17\" cy=\"24\" r=\"2\" fill=\"#fff\"/><circle cx=\"31\" cy=\"24\" r=\"2\" fill=\"#fff\"/><path d=\"M16 34c5-5 11-5 16 0\" fill=\"none\" stroke=\"#7a0b17\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M9 8l3 4M39 8l-3 4\" stroke=\"#e63946\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>"
  },
  {
    "id": "calm",
    "name": "هدوء",
    "group": "mashair",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"16\" fill=\"#8ecae6\"/><path d=\"M15 20c2-2 5-2 7 0M26 20c2-2 5-2 7 0\" fill=\"none\" stroke=\"#0e2f55\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M17 30c4 4 10 4 14 0\" fill=\"none\" stroke=\"#0e2f55\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M24 8c5 3 7 7 6 11-4-1-7-4-6-11z\" fill=\"#2a9d8f\"/>"
  },
  {
    "id": "smile",
    "name": "وجه مبتسم",
    "group": "wujuh",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"17\" fill=\"#ffe066\"/><circle cx=\"18\" cy=\"20\" r=\"2.4\" fill=\"#5c4300\"/><circle cx=\"30\" cy=\"20\" r=\"2.4\" fill=\"#5c4300\"/><path d=\"M15 28c3 5 15 5 18 0\" fill=\"none\" stroke=\"#5c4300\" stroke-width=\"2.8\" stroke-linecap=\"round\"/>"
  },
  {
    "id": "surprised",
    "name": "وجه متفاجئ",
    "group": "wujuh",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"17\" fill=\"#ffe066\"/><circle cx=\"18\" cy=\"19\" r=\"3\" fill=\"#fff\" stroke=\"#5c4300\" stroke-width=\"1.6\"/><circle cx=\"30\" cy=\"19\" r=\"3\" fill=\"#fff\" stroke=\"#5c4300\" stroke-width=\"1.6\"/><circle cx=\"18\" cy=\"19\" r=\"1.2\" fill=\"#5c4300\"/><circle cx=\"30\" cy=\"19\" r=\"1.2\" fill=\"#5c4300\"/><ellipse cx=\"24\" cy=\"31\" rx=\"4\" ry=\"5\" fill=\"#5c4300\"/><ellipse cx=\"24\" cy=\"32.4\" rx=\"2\" ry=\"2.6\" fill=\"#ef476f\"/>"
  },
  {
    "id": "wink",
    "name": "وجه غامز",
    "group": "wujuh",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"17\" fill=\"#ffe066\"/><circle cx=\"18\" cy=\"20\" r=\"2.4\" fill=\"#5c4300\"/><path d=\"M26 20h7\" stroke=\"#5c4300\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M15 28c3 6 15 6 18 0\" fill=\"none\" stroke=\"#5c4300\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M9 14c3-3 6-3 8-1\" fill=\"none\" stroke=\"#5c4300\" stroke-width=\"2\" stroke-linecap=\"round\"/>"
  },
  {
    "id": "neutral",
    "name": "وجه محايد",
    "group": "wujuh",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"16\" fill=\"#ffd166\"/><circle cx=\"17.5\" cy=\"21\" r=\"2\" fill=\"#1b2430\"/><circle cx=\"30.5\" cy=\"21\" r=\"2\" fill=\"#1b2430\"/><path d=\"M17 31h14\" stroke=\"#1b2430\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>"
  },
  {
    "id": "heart",
    "name": "قلب أحمر",
    "group": "qalbhob",
    "svg": "<path d=\"M24 40S7 30 7 19.6C7 13.6 11.4 9 17 9c3 0 5.4 1.6 7 4 1.6-2.4 4-4 7-4 5.6 0 10 4.6 10 10.6C41 30 24 40 24 40z\" fill=\"#e63946\"/><path d=\"M13 19c0-3 2-5.4 5-6\" fill=\"none\" stroke=\"#ffb3b8\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>"
  },
  {
    "id": "heartbroken",
    "name": "قلب مكسور",
    "group": "qalbhob",
    "svg": "<path d=\"M24 40S7 30 7 19.6C7 13.6 11.4 9 17 9c3 0 5.4 1.6 7 4 1.6-2.4 4-4 7-4 5.6 0 10 4.6 10 10.6C41 30 24 40 24 40z\" fill=\"#8d99ae\"/><path d=\"M24 13l-4 8 7 4-5 7 2 6\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/>"
  },
  {
    "id": "loveletter",
    "name": "رسالة حب",
    "group": "qalbhob",
    "svg": "<rect x=\"8\" y=\"14\" width=\"32\" height=\"22\" rx=\"3\" fill=\"#fff\" stroke=\"#e63946\" stroke-width=\"2\"/><path d=\"M8 16l16 12 16-12\" fill=\"none\" stroke=\"#e63946\" stroke-width=\"2.2\"/><path d=\"M24 28s-5-3-5-6a2.8 2.8 0 0 1 5-1.6A2.8 2.8 0 0 1 29 22c0 3-5 6-5 6z\" fill=\"#e63946\"/>"
  },
  {
    "id": "cupid",
    "name": "سهم كيوبيد",
    "group": "qalbhob",
    "svg": "<path d=\"M10 38L38 10\" stroke=\"#8d6e63\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M31 10h7v7\" fill=\"none\" stroke=\"#c8a233\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M24 24s-5.6-3.2-5.6-6.6A3.2 3.2 0 0 1 24 15.4a3.2 3.2 0 0 1 5.6 2c0 3.4-5.6 6.6-5.6 6.6z\" fill=\"#e63946\" transform=\"rotate(42 24 20)\"/><path d=\"M10 38l4-1.4-2.6-2.6z\" fill=\"#e63946\"/>"
  },
  {
    "id": "cat",
    "name": "قطة",
    "group": "hayawanat",
    "svg": "<path d=\"M12 28l-3-12 9 5h12l9-5-3 12c2 8-3 14-12 14s-14-6-12-14z\" fill=\"#f4a261\"/><circle cx=\"19\" cy=\"26\" r=\"2\" fill=\"#1b2430\"/><circle cx=\"29\" cy=\"26\" r=\"2\" fill=\"#1b2430\"/><path d=\"M22 31h4l-2 2.6z\" fill=\"#e76f51\"/><path d=\"M13 17l3 5-5-2zM35 17l-3 5 5-2z\" fill=\"#e76f51\"/><path d=\"M8 28h5M35 28h5\" stroke=\"#8d6e63\" stroke-width=\"1.6\"/>"
  },
  {
    "id": "butterfly",
    "name": "فراشة",
    "group": "hayawanat",
    "svg": "<path d=\"M24 26c-6-8-16-10-17-3-1 6 8 9 12 6-3 3-7 8-2 9 4 1 6-5 7-8 1 3 3 9 7 8 5-1 1-6-2-9 4 3 13 0 12-6-1-7-11-5-17 3z\" fill=\"#8338ec\"/><circle cx=\"19\" cy=\"22\" r=\"2.6\" fill=\"#ffd166\"/><circle cx=\"29\" cy=\"22\" r=\"2.6\" fill=\"#ffd166\"/><path d=\"M24 22v18\" stroke=\"#1b2430\" stroke-width=\"2\"/><path d=\"M24 22l-4-8M24 22l4-8\" stroke=\"#1b2430\" stroke-width=\"1.6\"/>"
  },
  {
    "id": "horse",
    "name": "حصان",
    "group": "hayawanat",
    "svg": "<path d=\"M14 40c0-10 3-15 8-19l-3-9 7 5 4-1 9-8-2 9c4 3 5 7 5 11l-4 12h-6l1-9-7 3-3 6z\" fill=\"#fff\" stroke=\"#9fb3c8\" stroke-width=\"1.6\"/><circle cx=\"32\" cy=\"15.4\" r=\"1.6\" fill=\"#1b2430\"/><path d=\"M22 22c4-2 8-2 12 0\" fill=\"none\" stroke=\"#c8a233\" stroke-width=\"2\"/>"
  },
  {
    "id": "dove",
    "name": "حمامة السلام",
    "group": "hayawanat",
    "svg": "<path d=\"M9 27c5-1 8-4 11-8 4-5 12-6 15-1l8-4-3 7c-1 6-6 11-13 12-6 1-11-1-14-4z\" fill=\"#ffffff\" stroke=\"#9fb3c8\" stroke-width=\"1.5\"/><path d=\"M18 20c4 1 7 4 8 8\" fill=\"none\" stroke=\"#c3d3e2\" stroke-width=\"1.6\"/><circle cx=\"32\" cy=\"21\" r=\"1.3\" fill=\"#1b2430\"/><path d=\"M40 22l4-1-3 3z\" fill=\"#e09f3e\"/><path d=\"M12 35c4 3 10 4 15 2\" fill=\"none\" stroke=\"#2a9d8f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M14 34c1 2 2 3 3 4M18 37c1 2 2 3 2 4\" fill=\"none\" stroke=\"#2a9d8f\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>"
  },
  {
    "id": "flower",
    "name": "زهرة",
    "group": "nabat",
    "svg": "<g fill=\"#ef476f\"><ellipse cx=\"24\" cy=\"12\" rx=\"5\" ry=\"7\"/><ellipse cx=\"24\" cy=\"34\" rx=\"5\" ry=\"7\"/><ellipse cx=\"13\" cy=\"23\" rx=\"7\" ry=\"5\"/><ellipse cx=\"35\" cy=\"23\" rx=\"7\" ry=\"5\"/></g><circle cx=\"24\" cy=\"23\" r=\"5.4\" fill=\"#ffd166\"/><path d=\"M24 28v13\" stroke=\"#2a9d8f\" stroke-width=\"2.6\"/><path d=\"M24 34c-4 0-6-2-7-4 4 0 6 1 7 4z\" fill=\"#2a9d8f\"/>"
  },
  {
    "id": "cactus",
    "name": "صبار",
    "group": "nabat",
    "svg": "<rect x=\"17\" y=\"14\" width=\"14\" height=\"28\" rx=\"7\" fill=\"#2a9d8f\"/><path d=\"M17 26h-5a4 4 0 0 1-4-4v-4\" fill=\"none\" stroke=\"#2a9d8f\" stroke-width=\"4.6\" stroke-linecap=\"round\"/><path d=\"M31 22h5a4 4 0 0 0 4-4v-3\" fill=\"none\" stroke=\"#2a9d8f\" stroke-width=\"4.6\" stroke-linecap=\"round\"/><circle cx=\"24\" cy=\"12\" r=\"4\" fill=\"#ef476f\"/>"
  },
  {
    "id": "rose",
    "name": "وردة",
    "group": "nabat",
    "svg": "<path d=\"M24 34V16\" stroke=\"#2a9d8f\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M24 26c-5 0-8-2-9-6 4 0 8 2 9 6zM24 22c5 0 8-2 9-6-4 0-8 2-9 6z\" fill=\"#2a9d8f\"/><circle cx=\"24\" cy=\"13\" r=\"7.4\" fill=\"#e63946\"/><path d=\"M20 12c2-3 6-3 8 0-2 4-6 4-8 0z\" fill=\"#ff758f\"/><path d=\"M18 11c2 5 10 5 12 0\" fill=\"none\" stroke=\"#b3122b\" stroke-width=\"1.6\"/>"
  },
  {
    "id": "leaf",
    "name": "ورقة خضراء",
    "group": "nabat",
    "svg": "<path d=\"M38 8C22 8 10 17 10 32c0 4 2 7 5 9 9-2 24-9 23-33z\" fill=\"#2a9d8f\"/><path d=\"M13 39c6-10 13-17 23-24\" fill=\"none\" stroke=\"#fff3bf\" stroke-width=\"1.8\"/><path d=\"M19 29l-2-8M25 24l-1-8M31 19l-1-7\" stroke=\"#fff3bf\" stroke-width=\"1.4\"/>"
  },
  {
    "id": "plane",
    "name": "طائرة",
    "group": "safar",
    "svg": "<path d=\"M6 26l36-16-9 34-11-11-7 6 1-9z\" fill=\"#3a86ff\"/><path d=\"M42 10L22 33\" stroke=\"#bde0fe\" stroke-width=\"1.6\"/>"
  },
  {
    "id": "suitcase",
    "name": "حقيبة سفر",
    "group": "safar",
    "svg": "<rect x=\"8\" y=\"16\" width=\"32\" height=\"24\" rx=\"4\" fill=\"#f77f00\"/><path d=\"M18 16v-4a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4\" fill=\"none\" stroke=\"#c95f00\" stroke-width=\"2.8\"/><path d=\"M18 16v24M30 16v24\" stroke=\"#c95f00\" stroke-width=\"1.8\"/><rect x=\"12\" y=\"40\" width=\"4\" height=\"3\" rx=\"1.6\" fill=\"#1b2430\"/><rect x=\"32\" y=\"40\" width=\"4\" height=\"3\" rx=\"1.6\" fill=\"#1b2430\"/>"
  },
  {
    "id": "compass",
    "name": "بوصلة",
    "group": "safar",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"17\" fill=\"#fff\" stroke=\"#0e2f55\" stroke-width=\"3\"/><polygon points=\"24.0,12.0 26.5,21.5 36.0,24.0 26.5,26.5 24.0,36.0 21.5,26.5 12.0,24.0 21.5,21.5\" fill=\"#ef476f\"/><polygon points=\"24,16 27.6,24 24,24\" fill=\"#0e2f55\"/><circle cx=\"24\" cy=\"24\" r=\"2\" fill=\"#0e2f55\"/>"
  },
  {
    "id": "map",
    "name": "خريطة السفر",
    "group": "safar",
    "svg": "<path d=\"M7 13l11-4 12 4 11-4v26l-11 4-12-4-11 4z\" fill=\"#f4e6c3\" stroke=\"#0e2f55\" stroke-width=\"1.6\"/><path d=\"M18 9v26M30 13v26\" stroke=\"#0e2f55\" stroke-width=\"1.2\" opacity=\".5\"/><path d=\"M24 18c-4 0-7 3-7 7 0 5 7 11 7 11s7-6 7-11c0-4-3-7-7-7z\" fill=\"#e63946\"/><circle cx=\"24\" cy=\"25\" r=\"2.4\" fill=\"#fff\"/>"
  },
  {
    "id": "house",
    "name": "بيت",
    "group": "amakin",
    "svg": "<path d=\"M6 24L24 9l18 15\" fill=\"none\" stroke=\"#b3122b\" stroke-width=\"3.4\" stroke-linejoin=\"round\"/><rect x=\"11\" y=\"24\" width=\"26\" height=\"17\" rx=\"2\" fill=\"#f4f1ea\" stroke=\"#0e2f55\" stroke-width=\"2\"/><rect x=\"21\" y=\"30\" width=\"6\" height=\"11\" fill=\"#0e2f55\"/><rect x=\"14\" y=\"28\" width=\"5\" height=\"5\" fill=\"#56cbf9\"/>"
  },
  {
    "id": "city",
    "name": "مدينة",
    "group": "amakin",
    "svg": "<g fill=\"#0e2f55\"><rect x=\"6\" y=\"24\" width=\"9\" height=\"17\"/><rect x=\"17\" y=\"14\" width=\"10\" height=\"27\"/><rect x=\"29\" y=\"20\" width=\"8\" height=\"21\"/><rect x=\"39\" y=\"10\" width=\"5\" height=\"31\"/></g><g fill=\"#ffd166\"><rect x=\"8\" y=\"27\" width=\"2.6\" height=\"3\"/><rect x=\"11\" y=\"32\" width=\"2.6\" height=\"3\"/><rect x=\"19\" y=\"17\" width=\"2.6\" height=\"3\"/><rect x=\"23\" y=\"23\" width=\"2.6\" height=\"3\"/><rect x=\"19\" y=\"29\" width=\"2.6\" height=\"3\"/><rect x=\"31\" y=\"23\" width=\"2.6\" height=\"3\"/><rect x=\"33\" y=\"30\" width=\"2.6\" height=\"3\"/><rect x=\"40.6\" y=\"13\" width=\"2.6\" height=\"3\"/><rect x=\"40.6\" y=\"21\" width=\"2.6\" height=\"3\"/></g>"
  },
  {
    "id": "bridge",
    "name": "جسر معلق",
    "group": "amakin",
    "svg": "<path d=\"M5 36h38\" stroke=\"#0e2f55\" stroke-width=\"3\"/><path d=\"M8 36c4-12 11-18 16-18s12 6 16 18\" fill=\"none\" stroke=\"#7c1229\" stroke-width=\"2.4\"/><path d=\"M14 14v22M34 14v22\" stroke=\"#7c1229\" stroke-width=\"2.4\"/><path d=\"M14 18h20\" stroke=\"#c8a233\" stroke-width=\"1.6\"/><path d=\"M10 42c3-3 6-3 9 0M29 42c3-3 6-3 9 0\" fill=\"none\" stroke=\"#3a86ff\" stroke-width=\"1.8\"/>"
  },
  {
    "id": "island",
    "name": "جزيرة ونخلة",
    "group": "amakin",
    "svg": "<ellipse cx=\"24\" cy=\"37\" rx=\"16\" ry=\"5\" fill=\"#c8a233\"/><path d=\"M24 36V17\" stroke=\"#7a5230\" stroke-width=\"3\"/><path d=\"M24 17c-6-5-12-4-15 0 5-1 10 0 15 3M24 17c6-5 12-4 15 0-5-1-10 0-15 3M24 17c-3-6-2-11 1-13 1 4 1 9-1 13M24 17c3-6 7-8 11-7-3 3-6 6-11 7\" fill=\"#2a9d8f\"/><path d=\"M8 41c4-2 8-2 12 0s8 2 12 0 6-2 8 0\" fill=\"none\" stroke=\"#3a86ff\" stroke-width=\"1.8\"/>"
  },
  {
    "id": "robot",
    "name": "روبوت",
    "group": "tech",
    "svg": "<rect x=\"11\" y=\"15\" width=\"26\" height=\"22\" rx=\"6\" fill=\"#9fb3c8\"/><circle cx=\"19\" cy=\"25\" r=\"3\" fill=\"#0e2f55\"/><circle cx=\"29\" cy=\"25\" r=\"3\" fill=\"#0e2f55\"/><circle cx=\"19\" cy=\"24.2\" r=\"1\" fill=\"#56cbf9\"/><circle cx=\"29\" cy=\"24.2\" r=\"1\" fill=\"#56cbf9\"/><path d=\"M19 32h10\" stroke=\"#0e2f55\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M24 15V9\" stroke=\"#0e2f55\" stroke-width=\"2.4\"/><circle cx=\"24\" cy=\"7.4\" r=\"2.8\" fill=\"#ef476f\"/><rect x=\"6\" y=\"21\" width=\"4\" height=\"9\" rx=\"2\" fill=\"#0e2f55\"/><rect x=\"38\" y=\"21\" width=\"4\" height=\"9\" rx=\"2\" fill=\"#0e2f55\"/>"
  },
  {
    "id": "wifi",
    "name": "واي فاي",
    "group": "tech",
    "svg": "<g fill=\"none\" stroke=\"#3a86ff\" stroke-width=\"4\" stroke-linecap=\"round\"><path d=\"M9 21c8-8 22-8 30 0\"/><path d=\"M15 27c5-5 13-5 18 0\"/><path d=\"M20 33c2.4-2.4 5.6-2.4 8 0\"/></g><circle cx=\"24\" cy=\"39\" r=\"2.8\" fill=\"#3a86ff\"/>"
  },
  {
    "id": "smartphone",
    "name": "هاتف ذكي",
    "group": "tech",
    "svg": "<rect x=\"14\" y=\"5\" width=\"20\" height=\"38\" rx=\"4\" fill=\"#0e2f55\" stroke=\"#9fb3c8\" stroke-width=\"1.6\"/><rect x=\"17\" y=\"10\" width=\"14\" height=\"24\" rx=\"1.6\" fill=\"#3a86ff\"/><circle cx=\"24\" cy=\"38.5\" r=\"1.8\" fill=\"#fff\"/><path d=\"M20 8h8\" stroke=\"#9fb3c8\" stroke-width=\"1.4\"/>"
  },
  {
    "id": "laptop",
    "name": "حاسوب محمول",
    "group": "tech",
    "svg": "<rect x=\"10\" y=\"10\" width=\"28\" height=\"20\" rx=\"2\" fill=\"#0e2f55\"/><rect x=\"13\" y=\"13\" width=\"22\" height=\"14\" rx=\"1\" fill=\"#56cbf9\"/><path d=\"M6 32h36l-4 6H10z\" fill=\"#9fb3c8\" stroke=\"#5b6b80\" stroke-width=\"1.4\"/><path d=\"M19 35h10\" stroke=\"#5b6b80\" stroke-width=\"1.6\"/>"
  },
  {
    "id": "moneybag",
    "name": "كيس نقود",
    "group": "malashum",
    "svg": "<path d=\"M17 18c-5 3-8 8-8 13 0 7 6 11 15 11s15-4 15-11c0-5-3-10-8-13z\" fill=\"#c8a233\"/><path d=\"M18 18c-2-4-2-7 1-8l4 3h2l4-3c3 1 3 4 1 8z\" fill=\"#a4821f\"/><text x=\"24\" y=\"36\" text-anchor=\"middle\" font-family=\"Segoe UI,Arial,sans-serif\" font-weight=\"800\" font-size=\"18\" fill=\"#fff8dc\">$</text>"
  },
  {
    "id": "piggy",
    "name": "حصالة",
    "group": "malashum",
    "svg": "<ellipse cx=\"23\" cy=\"27\" rx=\"14\" ry=\"11\" fill=\"#ffb3c6\"/><path d=\"M13 20l-3-4 5 1zM30 17c3-2 5-3 8-3-1 3-3 5-5 6z\" fill=\"#ff8fab\"/><rect x=\"14\" y=\"16\" width=\"9\" height=\"2.6\" rx=\"1.3\" fill=\"#8d3b4e\"/><circle cx=\"32\" cy=\"25\" r=\"1.8\" fill=\"#1b2430\"/><rect x=\"15\" y=\"36\" width=\"5\" height=\"5\" rx=\"2\" fill=\"#ff8fab\"/><rect x=\"27\" y=\"36\" width=\"5\" height=\"5\" rx=\"2\" fill=\"#ff8fab\"/><ellipse cx=\"37\" cy=\"28\" rx=\"3\" ry=\"2.4\" fill=\"#ff8fab\"/>"
  },
  {
    "id": "arrowup",
    "name": "سهم صاعد",
    "group": "malashum",
    "svg": "<path d=\"M8 36l9-12 7 5 14-17\" fill=\"none\" stroke=\"#2a9d8f\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M30 12h9v9\" fill=\"none\" stroke=\"#2a9d8f\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M8 41h32\" stroke=\"#9fb3c8\" stroke-width=\"2\"/>"
  },
  {
    "id": "piechart",
    "name": "مخطط دائري",
    "group": "malashum",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"16\" fill=\"#e9ecef\"/><path d=\"M24 24V8a16 16 0 0 1 14 8z\" fill=\"#ef476f\"/><path d=\"M24 24l14-8a16 16 0 0 1-6 22z\" fill=\"#3a86ff\"/><path d=\"M24 24l8 14a16 16 0 0 1-14-3z\" fill=\"#f4b400\"/>"
  },
  {
    "id": "star",
    "name": "نجمة",
    "group": "ashkal",
    "svg": "<polygon points=\"24.0,6.0 28.5,17.9 41.1,18.4 31.2,26.3 34.6,38.6 24.0,31.6 13.4,38.6 16.8,26.3 6.9,18.4 19.5,17.9\" fill=\"#f4b400\" stroke=\"#b98700\" stroke-width=\"1.6\"/>"
  },
  {
    "id": "check",
    "name": "علامة صح",
    "group": "ashkal",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"17\" fill=\"#2a9d8f\"/><path d=\"M15 24.6l6 6 12-13\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  },
  {
    "id": "diamond",
    "name": "معين",
    "group": "ashkal",
    "svg": "<polygon points=\"24,6 42,24 24,42 6,24\" fill=\"#8338ec\"/><polygon points=\"24,14 34,24 24,34 14,24\" fill=\"#e0c3fc\"/>"
  },
  {
    "id": "sparkle",
    "name": "بريق",
    "group": "ashkal",
    "svg": "<path d=\"M24 6l4 12 12 4-12 4-4 12-4-12-12-4 12-4z\" fill=\"#ffd166\"/><path d=\"M38 30l1.6 5 5 1.6-5 1.6-1.6 5-1.6-5-5-1.6 5-1.6z\" fill=\"#fff3bf\"/>"
  },
  {
    "id": "num-1",
    "name": "رقم 1",
    "group": "arqam",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"17\" fill=\"#0e2f55\"/><circle cx=\"24\" cy=\"24\" r=\"13.4\" fill=\"none\" stroke=\"#c8a233\" stroke-width=\"1.6\"/><text x=\"24\" y=\"32\" text-anchor=\"middle\" font-family=\"Segoe UI,Arial,sans-serif\" font-weight=\"800\" font-size=\"24\" fill=\"#fff\">1</text>"
  },
  {
    "id": "num-2",
    "name": "رقم 2",
    "group": "arqam",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"17\" fill=\"#7c1229\"/><circle cx=\"24\" cy=\"24\" r=\"13.4\" fill=\"none\" stroke=\"#ffd166\" stroke-width=\"1.6\"/><text x=\"24\" y=\"32\" text-anchor=\"middle\" font-family=\"Segoe UI,Arial,sans-serif\" font-weight=\"800\" font-size=\"24\" fill=\"#fff\">2</text>"
  },
  {
    "id": "num-3",
    "name": "رقم 3",
    "group": "arqam",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"17\" fill=\"#2a9d8f\"/><circle cx=\"24\" cy=\"24\" r=\"13.4\" fill=\"none\" stroke=\"#fff3bf\" stroke-width=\"1.6\"/><text x=\"24\" y=\"32\" text-anchor=\"middle\" font-family=\"Segoe UI,Arial,sans-serif\" font-weight=\"800\" font-size=\"24\" fill=\"#fff\">3</text>"
  },
  {
    "id": "num-4",
    "name": "رقم 4",
    "group": "arqam",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"17\" fill=\"#c8a233\"/><circle cx=\"24\" cy=\"24\" r=\"13.4\" fill=\"none\" stroke=\"#0e2f55\" stroke-width=\"1.6\"/><text x=\"24\" y=\"32\" text-anchor=\"middle\" font-family=\"Segoe UI,Arial,sans-serif\" font-weight=\"800\" font-size=\"24\" fill=\"#1b2430\">4</text>"
  },
  {
    "id": "ar-dad",
    "name": "ض مزخرفة",
    "group": "huruf",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"17\" fill=\"#b3122b\"/><text x=\"24\" y=\"32\" text-anchor=\"middle\" font-family=\"Segoe UI,Arial,sans-serif\" font-weight=\"800\" font-size=\"23\" fill=\"#ffd166\">ض</text>"
  },
  {
    "id": "ar-ain",
    "name": "ع مزخرفة",
    "group": "huruf",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"17\" fill=\"#0e2f55\"/><text x=\"24\" y=\"32\" text-anchor=\"middle\" font-family=\"Segoe UI,Arial,sans-serif\" font-weight=\"800\" font-size=\"23\" fill=\"#ffd166\">ع</text>"
  },
  {
    "id": "ar-qaf",
    "name": "ق مزخرفة",
    "group": "huruf",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"17\" fill=\"#2a9d8f\"/><text x=\"24\" y=\"32\" text-anchor=\"middle\" font-family=\"Segoe UI,Arial,sans-serif\" font-weight=\"800\" font-size=\"23\" fill=\"#fff3bf\">ق</text>"
  },
  {
    "id": "ar-kaf",
    "name": "ك مزخرفة",
    "group": "huruf",
    "svg": "<circle cx=\"24\" cy=\"24\" r=\"17\" fill=\"#8338ec\"/><text x=\"24\" y=\"32\" text-anchor=\"middle\" font-family=\"Segoe UI,Arial,sans-serif\" font-weight=\"800\" font-size=\"23\" fill=\"#fff3bf\">ك</text>"
  }
];
  window.AZ = window.AZ || {};
  window.AZ.SYM_GROUPS = GROUPS.map(function (g) { return { id: g[0], name: g[1] }; });
  window.AZ.SYMBOLS = SYMBOLS;
  window.AZ.SYM_BASIC = [
  "rainbow-0",
  "qe",
  "lantern-1",
  "turntable-1",
  "success"
];
  window.AZ.symSvg = function (id, cls) {
    var all = SYMBOLS.concat(window.AZ.SYM_USED || []);
    for (var i = 0; i < all.length; i++) if (all[i].id === id) {
      return '<svg class="' + (cls || "sym") + '" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' + all[i].svg + "</svg>";
    }
    return "";
  };
})();
