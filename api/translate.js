/* ترجمة آلية من الخادم: يمنع حجب المتصفح ويحفظ حدود الطلبات. المصدر عربي دائما. */
const SEP = "\n|||\n";

function cleanLang(v) {
  const s = String(v || "").trim();
  return /^[a-zA-Z]{2,3}(-[a-zA-Z]{2,4})?$/.test(s) ? s : "";
}

async function fetchGoogle(q, lang) {
  const url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=ar&tl=" +
    encodeURIComponent(lang) + "&dt=t&q=" + encodeURIComponent(q);
  const ctrl = new AbortController();
  const tm = setTimeout(function () { ctrl.abort(); }, 12000);
  try {
    const r = await fetch(url, {
      signal: ctrl.signal,
      headers: { "User-Agent": "Mozilla/5.0 (compatible; AchikZineb/1.0)", "Accept": "application/json" }
    });
    if (!r.ok) throw new Error("TR_HTTP_" + r.status);
    const d = await r.json();
    return (d && d[0]) ? d[0].map(function (x) { return (x && x[0]) || ""; }).join("") : "";
  } finally {
    clearTimeout(tm);
  }
}

async function translateTexts(texts, lang) {
  const joined = texts.join(SEP);
  if (joined.length > 4500) throw new Error("TR_TOO_LONG");
  const out = await fetchGoogle(joined, lang);
  let parts = out.split(SEP);
  if (parts.length !== texts.length) parts = out.split(/\s*\|\|\|\s*/);
  if (parts.length === texts.length) return parts;
  /* احتياط: ترجمة كل نص وحده عند تغير الفاصل */
  const res = [];
  for (let i = 0; i < texts.length; i++) res.push(await fetchGoogle(texts[i], lang));
  return res;
}

module.exports = async function handler(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.end(JSON.stringify({ error: "POST only" }));
    return;
  }
  try {
    let body = req.body;
    if (!body || typeof body === "string") {
      if (typeof body !== "string") {
        const chunks = [];
        for await (const c of req) chunks.push(c);
        body = Buffer.concat(chunks).toString("utf8");
      }
      body = JSON.parse(body || "{}");
    }
    const lang = cleanLang(body.lang);
    const texts = Array.isArray(body.texts) ? body.texts.map(function (t) { return String(t == null ? "" : t); }) : [];
    const total = texts.join("").length;
    if (!lang || !texts.length || texts.length > 80 || total > 4500) {
      res.statusCode = 400;
      res.end(JSON.stringify({ error: "BAD_REQUEST" }));
      return;
    }
    const translated = await translateTexts(texts, lang);
    res.statusCode = 200;
    res.end(JSON.stringify({ texts: translated }));
  } catch (e) {
    res.statusCode = 502;
    res.end(JSON.stringify({ error: String((e && e.message) || e) }));
  }
};
