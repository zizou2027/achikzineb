/* مربع المئة موقع: 100 موقع بالضبط، أيقونات SVG مرسومة بالكود، للعرض فقط (ليست روابط ولا أزرار) */
(function () {
  var G = {};
  G.f = function () { return '<path d="M27 15h-3c-1.6 0-2 1-2 2.3V20h5l-.7 5H22v14h-5.4V25H13v-5h3.6v-3.4C16.6 12.4 19 10 23.4 10H27z"/>'; };
  G.ig = function () {
    return '<rect x="11" y="11" width="26" height="26" rx="8" fill="none" stroke="currentColor" stroke-width="3"/>' +
      '<circle cx="24" cy="24" r="6.2" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="32.6" cy="15.6" r="2.1"/>';
  };
  G.note = function () {
    return '<path d="M28 10v18.5a7 7 0 1 1-4-6.3" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path d="M28 10c1.6 3.4 4 5 7 5.4" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>';
  };
  G.tiktok = function (fg) {
    return '<g fill="none" stroke="#25F4EE" stroke-width="3.4" stroke-linecap="round" transform="translate(-1.6 -1.4)"><path d="M28 11v17.5a7 7 0 1 1-4-6.3"/><path d="M28 11c1.6 3.4 4 5 7 5.4"/></g>' +
      '<g fill="none" stroke="#FE2C55" stroke-width="3.4" stroke-linecap="round" transform="translate(1.6 1.4)"><path d="M28 11v17.5a7 7 0 1 1-4-6.3"/><path d="M28 11c1.6 3.4 4 5 7 5.4"/></g>' +
      '<g fill="none" stroke="' + fg + '" stroke-width="3.4" stroke-linecap="round"><path d="M28 11v17.5a7 7 0 1 1-4-6.3"/><path d="M28 11c1.6 3.4 4 5 7 5.4"/></g>';
  };
  G.play = function () { return '<rect x="9" y="14" width="30" height="20" rx="6" fill="currentColor"/><path d="M21 19l9 5-9 5z" fill="#FF0000"/>'; };
  G.wa = function () {
    return '<path d="M24 11a12.6 12.6 0 0 0-10.8 19.2L11 36l6-1.7A12.6 12.6 0 1 0 24 11z" fill="none" stroke="currentColor" stroke-width="2.8"/>' +
      '<path d="M18.5 19.5c1 5 4.6 8.6 9.4 9.8l2-2.4-3.4-1.9-1.6 1.4c-1.9-1-3.4-2.6-4.3-4.5l1.4-1.6-1.9-3.4z" fill="currentColor"/>';
  };
  G.plane = function () { return '<path d="M11 22.6l25-9.6-6.6 22-6.6-7.6-5.2 4.6v-6.8z" fill="currentColor"/>'; };
  G.xmark = function () { return '<path d="M14 12l20 24M34 12L14 36" fill="none" stroke="currentColor" stroke-width="4.6" stroke-linecap="round"/>'; };
  G.ghost = function (fg) {
    return '<path d="M24 10c-7 0-11 5-11 12v11l4-3 3.5 3 3.5-3 3.5 3 3.5-3 4 3V22c0-7-4-12-11-12z" fill="#FFF" stroke="#111" stroke-width="1.6"/>' +
      '<circle cx="20" cy="23" r="1.7" fill="#111"/><circle cx="28" cy="23" r="1.7" fill="#111"/>';
  };
  G.bolt = function () { return '<path d="M25 10c-7 0-12 5-12 12 0 4 2 7 5 9l-1 6 7-2h1c7 0 12-5 12-12s-5-13-12-13zm-3 6l8 5-4 1 3 2-8 2 2-4-3-1z" fill="currentColor"/>'; };
  G.threads = function () {
    return '<path d="M24 12c-7 0-11 5-11 12s4 12 11 12c5.4 0 9-3 9-7 0-3.4-2.6-5.4-7-5.8-3.6-.3-6 1.2-6 3.6 0 1.8 1.6 3 3.8 3 2.6 0 4.2-1.8 4.2-5.2 0-4-2.6-6.6-6.4-6.6-3 0-5.4 1.4-6.6 3.8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>';
  };
  G.twitch = function () { return '<path d="M13 11h22v17l-5 5h-5l-4 4h-4v-4h-4zm5 5v11h3V16zm7 0v11h3V16z" fill="currentColor" fill-rule="evenodd"/>'; };
  G.discord = function () {
    return '<path d="M14 30c2 3 6 5 10 5s8-2 10-5l2-12c-3-3-7-4.4-12-4.4S15 15 12 18z" fill="none" stroke="currentColor" stroke-width="2.8"/>' +
      '<circle cx="20" cy="24" r="2.4" fill="currentColor"/><circle cx="28" cy="24" r="2.4" fill="currentColor"/>';
  };
  G.reddit = function () {
    return '<circle cx="24" cy="26" r="11" fill="none" stroke="currentColor" stroke-width="2.8"/><circle cx="20" cy="25" r="2.2" fill="currentColor"/><circle cx="28" cy="25" r="2.2" fill="currentColor"/>' +
      '<path d="M19 31h10M24 15v-4l7-1.6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="33" cy="9.4" r="2.4" fill="currentColor"/>';
  };
  G.chat = function () {
    return '<path d="M10 16c0-3 2-5 5-5h9c3 0 5 2 5 5s-2 5-5 5h-9l-5 3z" fill="currentColor"/>' +
      '<path d="M22 24c0-3 2-5 5-5h6c3 0 5 2 5 5s-2 5-5 5h-6l-5 3z" fill="currentColor" opacity=".72"/>' +
      '<circle cx="15.4" cy="16" r="1.2" fill="#07C160"/><circle cx="19" cy="16" r="1.2" fill="#07C160"/><circle cx="25.6" cy="24" r="1.1" fill="#07C160"/><circle cx="29" cy="24" r="1.1" fill="#07C160"/><circle cx="32.4" cy="24" r="1.1" fill="#07C160"/>';
  };
  G.line = function () { return '<path d="M24 11c-7.6 0-13 4.6-13 10.4 0 5.2 4.6 9.6 11 10.3v4.2l5.4-4.5c5.6-1 9.6-5 9.6-10C37 15.6 31.6 11 24 11z" fill="currentColor"/><path d="M18 19v6M24 19v6M30 19v6" stroke="#06C755" stroke-width="2.2" stroke-linecap="round"/>'; };
  G.phone = function () { return '<path d="M16 10c2 0 4 5 4 7l-3 3c2 4 5 7 9 9l3-3c2 0 7 2 7 4s-2 6-6 6C19 36 12 29 12 18c0-4 2-8 4-8z" fill="currentColor"/>'; };
  G.cam = function () { return '<rect x="9" y="15" width="22" height="18" rx="5" fill="currentColor"/><path d="M32 22l8-5v14l-8-5z" fill="currentColor"/>'; };
  G.spot = function () { return '<circle cx="24" cy="24" r="13" fill="currentColor" opacity=".22"/><path d="M15 20c6-2 13-1.6 19 1.4M16.4 25.4c5-1.6 10.6-1.2 15.6 1.2M18 30.4c4-1.2 8.4-.8 12.4 1" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'; };
  G.bars = function () { return '<rect x="12" y="26" width="5" height="10" rx="2" fill="currentColor"/><rect x="19" y="17" width="5" height="19" rx="2" fill="currentColor"/><rect x="26" y="11" width="5" height="25" rx="2" fill="currentColor"/><rect x="33" y="21" width="4" height="15" rx="2" fill="currentColor" opacity=".7"/>'; };
  G.cloud = function () { return '<path d="M16 32a6 6 0 0 1 .6-12A8.6 8.6 0 0 1 33 19.4 6.4 6.4 0 0 1 33.4 32z" fill="currentColor"/>'; };
  G.shazam = function () { return '<path d="M24 11a13 13 0 1 0 0 26 13 13 0 0 0 0-26zm-4.4 5.4l10 4a2.6 2.6 0 0 1 0 4.8l-10 4M28.4 32.6l-10-4a2.6 2.6 0 0 1 0-4.8l10-4" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'; };
  G.flame = function () { return '<path d="M24 10c1 6-5 8-5 14a6 6 0 0 0 12 0c0-2-1-3-1-5 4 2 6 6 6 10a12 12 0 1 1-24 0c0-9 9-12 12-19z" fill="currentColor"/>'; };
  G.capcut = function () { return '<rect x="11" y="11" width="26" height="26" rx="4" fill="none" stroke="currentColor" stroke-width="3"/><path d="M17 17l14 14M31 17L17 31" stroke="currentColor" stroke-width="3.4"/>'; };
  G.dots = function () { return '<circle cx="16" cy="24" r="4" fill="currentColor"/><circle cx="32" cy="24" r="4" fill="currentColor"/>'; };
  G.butterfly = function () { return '<path d="M24 24l-9-8c-3-2-5 2-2 4 2 2 5 2 5 4s-3 2-5 4c-3 2-1 6 2 4l9-8zm0 0l9-8c3-2 5 2 2 4-2 2-5 2-5 4s3 2 5 4c3 2 1 6-2 4l-9-8z" fill="currentColor"/>'; };
  G.bubble = function () { return '<path d="M24 11c-8.6 0-14 5-14 11 0 3.4 1.8 6.4 4.8 8.4L14 36l6.6-2.8c1 .2 2.2.4 3.4.4 8.6 0 14-5 14-11s-5.4-11.6-14-11.6z" fill="currentColor"/>'; };

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  /* [الاسم، لون الخلفية أو [تدرج]، لون الرمز، الرمز] */
  var S = [
    ["Facebook", "#1877F2", "#fff", "f"],
    ["Instagram", ["#FEDA75", "#FA7E1E", "#D62976", "#962FBF", "#4F5BD5"], "#fff", "ig"],
    ["TikTok", "#0B0B10", "#fff", "tiktok"],
    ["YouTube", "#FF0000", "#fff", "play"],
    ["WhatsApp", "#25D366", "#fff", "wa"],
    ["Telegram", "#229ED9", "#fff", "plane"],
    ["X Twitter", "#0B0B0B", "#fff", "xmark"],
    ["Snapchat", "#FFFC00", "#111", "ghost"],
    ["Pinterest", "#E60023", "#fff", "P"],
    ["LinkedIn", "#0A66C2", "#fff", "in"],
    ["Messenger", ["#00B2FF", "#006AFF", "#8A3FFC"], "#fff", "bolt"],
    ["Threads", "#0B0B0B", "#fff", "threads"],
    ["Kwai", "#FF5000", "#fff", "K"],
    ["Likee", "#FF2D55", "#fff", "L"],
    ["Helo", "#F2C200", "#1a1a1a", "H"],
    ["Bigo Live", "#00C2CB", "#fff", "BL"],
    ["Bigo", "#0E9EA6", "#fff", "B"],
    ["Twitch", "#9146FF", "#fff", "twitch"],
    ["Kick", "#53FC18", "#0a1a05", "K"],
    ["Discord", "#5865F2", "#fff", "discord"],
    ["Reddit", "#FF4500", "#fff", "reddit"],
    ["Tumblr", "#36465D", "#fff", "t"],
    ["WeChat", "#07C160", "#fff", "chat"],
    ["QQ", "#12B7F5", "#fff", "QQ"],
    ["Weibo", "#E6162D", "#fff", "W"],
    ["Douyin", "#161823", "#fff", "tiktok"],
    ["Kuaishou", "#FF4906", "#fff", "K"],
    ["Line", "#06C755", "#fff", "line"],
    ["Viber", "#7360F2", "#fff", "phone"],
    ["Imo", "#2AB7CA", "#fff", "imo"],
    ["Signal", "#3A76F0", "#fff", "bubble"],
    ["Skype", "#00AFF0", "#fff", "S"],
    ["Zoom", "#2D8CFF", "#fff", "cam"],
    ["Google Meet", "#00897B", "#fff", "cam"],
    ["Teams", "#6264A7", "#fff", "T"],
    ["Clubhouse", "#F4EDE4", "#6515DD", "C"],
    ["Spaces", "#1D9BF0", "#fff", "S"],
    ["Spotify", "#1DB954", "#fff", "spot"],
    ["Apple Music", ["#FA5C7C", "#B23A8B", "#F4386B"], "#fff", "note"],
    ["Deezer", "#A238FF", "#fff", "bars"],
    ["SoundCloud", "#FF5500", "#fff", "cloud"],
    ["Audiomack", "#FFA200", "#111", "A"],
    ["Anghami", "#7B2FF7", "#fff", "A"],
    ["Shazam", "#0088FF", "#fff", "shazam"],
    ["Dailymotion", "#0D0D0D", "#fff", "D"],
    ["Vimeo", "#1AB7EA", "#fff", "V"],
    ["Rumble", "#85C742", "#0d1a05", "R"],
    ["Odysee", "#EF1970", "#fff", "O"],
    ["Trovo", "#00E701", "#08210a", "T"],
    ["Nimo TV", "#00C4FF", "#fff", "N"],
    ["LiveMe", "#FF4D6D", "#fff", "LM"],
    ["Streamkar", "#F5A623", "#1a1a1a", "SK"],
    ["Chamet", "#FF5C8A", "#fff", "C"],
    ["Azar", "#00D5FF", "#093545", "A"],
    ["Hago", "#FF3B30", "#fff", "H"],
    ["Yalla", "#FFB300", "#1a1a1a", "Y"],
    ["Tango", "#FF2E63", "#fff", "T"],
    ["Badoo", "#783BF9", "#fff", "B"],
    ["Tinder", ["#FD267A", "#FF6036"], "#fff", "flame"],
    ["Bumble", "#FFC629", "#1a1a1a", "B"],
    ["Hinge", "#0B0B0B", "#fff", "H"],
    ["Grindr", "#FFCF00", "#111", "G"],
    ["MeetMe", "#FF6B00", "#fff", "M"],
    ["Tagged", "#E91E63", "#fff", "T"],
    ["Skout", "#FF8C00", "#fff", "S"],
    ["Yubo", "#FFD600", "#111", "Y"],
    ["BeReal", "#0B0B0B", "#fff", "BR"],
    ["Lemon8", "#FFE600", "#111", "L8"],
    ["CapCut", "#0B0B0B", "#fff", "capcut"],
    ["Canva", "#00C4CC", "#fff", "C"],
    ["PicsArt", ["#C209C1", "#FF4E8E"], "#fff", "P"],
    ["Snapseed", "#2E7D32", "#fff", "S"],
    ["VSCO", "#0B0B0B", "#fff", "V"],
    ["Lightroom", "#001E36", "#31A8FF", "Lr"],
    ["Behance", "#1769FF", "#fff", "Bē"],
    ["Dribbble", "#EA4C89", "#fff", "D"],
    ["Flickr", "#0B0B0B", "#fff", "dots"],
    ["500px", "#0099E5", "#fff", "500"],
    ["DeviantArt", "#05CC47", "#08210a", "DA"],
    ["Medium", "#0B0B0B", "#fff", "M"],
    ["Quora", "#B92B27", "#fff", "Q"],
    ["Substack", "#FF6719", "#fff", "S"],
    ["WordPress", "#21759B", "#fff", "W"],
    ["Blogger", "#FF5722", "#fff", "B"],
    ["Wattpad", "#FF500A", "#fff", "W"],
    ["Goodreads", "#372213", "#F4F1EA", "g"],
    ["Letterboxd", "#00E054", "#14181C", "L"],
    ["IMDb", "#F5C518", "#111", "IMDb"],
    ["Rotten Tomatoes", "#FA320A", "#fff", "RT"],
    ["Mix", "#0B0B0B", "#fff", "Mx"],
    ["Flipboard", "#E12828", "#fff", "F"],
    ["NewsBreak", "#FF4D4F", "#fff", "N"],
    ["Google News", "#4285F4", "#fff", "GN"],
    ["Yahoo", "#6001D2", "#fff", "Y!"],
    ["Bing", "#008373", "#fff", "b"],
    ["Mastodon", "#6364FF", "#fff", "m"],
    ["Bluesky", "#1185FE", "#fff", "butterfly"],
    ["VK", "#0077FF", "#fff", "VK"],
    ["Xiaohongshu", "#FF2442", "#fff", "XHS"],
    ["Baidu Tieba", "#2932E1", "#fff", "T"]
  ];

  var uid = 0;
  function iconSVG(entry) {
    var name = entry[0], bg = entry[1], fg = entry[2], g = entry[3];
    var id = "sg" + (++uid);
    var fill = bg, defs = "";
    if (Array.isArray(bg)) {
      var stops = bg.map(function (c, i) {
        return '<stop offset="' + Math.round((i / (bg.length - 1)) * 100) + '%" stop-color="' + c + '"/>';
      }).join("");
      defs = '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' + stops + "</linearGradient></defs>";
      fill = "url(#" + id + ")";
    }
    var inner;
    if (G[g]) {
      inner = '<g color="' + fg + '" style="color:' + fg + '">' + G[g](fg) + "</g>";
    } else {
      var size = g.length >= 4 ? 13 : g.length === 3 ? 16 : g.length === 2 ? 19 : 24;
      inner = '<text x="24" y="' + (24 + size * 0.36) + '" text-anchor="middle" font-family="Segoe UI,Helvetica,Arial,sans-serif" font-weight="800" font-size="' + size + '" fill="' + fg + '">' + esc(g) + "</text>";
    }
    return '<svg class="sicon" viewBox="0 0 48 48" width="34" height="34" role="img" aria-label="' + esc(name) + '" focusable="false">' +
      defs + '<rect width="48" height="48" rx="12" fill="' + fill + '"/>' + inner + "</svg>";
  }

  window.AZ = window.AZ || {};
  window.AZ.SITES = S.map(function (e) { return { name: e[0], svg: iconSVG(e) }; });
})();
